import { execSync } from 'node:child_process';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer, type Server } from 'node:http';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import pixelmatch from 'pixelmatch';
import { chromium, type Page } from 'playwright';
import { PNG } from 'pngjs';
import type {
  InteractionCheckResult,
  ReviewEntry,
  ReviewManifest,
  ReviewMode,
  SnapshotResult,
  ThemeScheme,
  VisualTarget,
} from '../shared/types.js';
import { type RuntimeErrors, runTargetInteractions } from './interactions.js';
import { buildManifestSummary, LocalDirectoryStorage, MANIFEST_SCHEMA_VERSION } from './storage.js';
import { discoverVisualTargets } from './targets.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '../../../..');
const COCKPIT_ASSETS_DIR = resolve(__dirname, '../cockpit-assets');

const VIEWPORT = { width: 1280, height: 900 };
const THEMES: readonly ThemeScheme[] = ['light', 'dark'];

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

const FREEZE_ANIMATIONS_CSS = `
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    animation-delay: 0ms !important;
    transition-duration: 0.001ms !important;
    transition-delay: 0ms !important;
    caret-color: transparent !important;
  }
`;

export interface RunnerOptions {
  docsDir: string;
  basePath: string;
  outDir: string;
  baselineDir: string | null;
  mode: ReviewMode;
  repo: string;
  prNumber: number | null;
  headSha: string | null;
  baseSha: string | null;
  prPreviewBaseUrl: string;
  mainPreviewBaseUrl: string;
  threshold: number;
  diffTolerance: number;
  targetsFilter: Set<string> | null;
  jsonSummary: string | null;
}

export function parseArgs(argv: readonly string[]): RunnerOptions {
  const opts: RunnerOptions = {
    docsDir: 'apps/docs/dist',
    basePath: '/',
    outDir: '.visual-review/review',
    baselineDir: null,
    mode: 'review',
    repo: 'equinor/fusion-components',
    prNumber: null,
    headSha: null,
    baseSha: null,
    prPreviewBaseUrl: '..',
    mainPreviewBaseUrl: '../../..',
    threshold: 0.15,
    diffTolerance: 0.0005,
    targetsFilter: null,
    jsonSummary: null,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = argv[i + 1];
    switch (arg) {
      case '--docs-dir':
        if (next) opts.docsDir = next;
        i++;
        break;
      case '--base-path':
        if (next) opts.basePath = next;
        i++;
        break;
      case '--out-dir':
        if (next) opts.outDir = next;
        i++;
        break;
      case '--baseline-dir':
        opts.baselineDir = next || null;
        i++;
        break;
      case '--mode':
        opts.mode = next === 'baseline' ? 'baseline' : 'review';
        i++;
        break;
      case '--repo':
        if (next) opts.repo = next;
        i++;
        break;
      case '--pr-number':
      case '--pr':
        opts.prNumber = next ? Number.parseInt(next, 10) : null;
        i++;
        break;
      case '--head-sha':
        opts.headSha = next || null;
        i++;
        break;
      case '--base-sha':
        opts.baseSha = next || null;
        i++;
        break;
      case '--pr-preview-base-url':
        if (next) opts.prPreviewBaseUrl = next;
        i++;
        break;
      case '--main-preview-base-url':
        if (next) opts.mainPreviewBaseUrl = next;
        i++;
        break;
      case '--threshold':
        if (next) opts.threshold = Number.parseFloat(next);
        i++;
        break;
      case '--diff-tolerance':
        if (next) opts.diffTolerance = Number.parseFloat(next);
        i++;
        break;
      case '--targets':
        opts.targetsFilter = next
          ? new Set(
              next
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
            )
          : null;
        i++;
        break;
      case '--json-summary':
        opts.jsonSummary = next || null;
        i++;
        break;
      default:
        break;
    }
  }

  return opts;
}

function getGitSha(): string {
  try {
    return execSync('git rev-parse HEAD', { cwd: REPO_ROOT, encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

function normalizeBasePath(basePath: string): string {
  if (!basePath || basePath === '/') {
    return '';
  }
  const trimmed = basePath.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

async function startStaticServer(
  rootDir: string,
  basePath: string,
): Promise<{ server: Server; baseUrl: string }> {
  const absRoot = resolve(rootDir);
  if (!existsSync(absRoot)) {
    throw new Error(`Docs dist directory does not exist: ${absRoot}. Run "pnpm build:docs" first.`);
  }
  const normalizedBase = normalizeBasePath(basePath);

  const server = createServer((req, res) => {
    const rawUrl = req.url ?? '/';
    const pathname = decodeURIComponent(rawUrl.split('?')[0] ?? '/');

    let relPath = pathname;
    if (normalizedBase) {
      if (pathname === normalizedBase || pathname === `${normalizedBase}/`) {
        relPath = '/';
      } else if (pathname.startsWith(`${normalizedBase}/`)) {
        relPath = pathname.slice(normalizedBase.length);
      }
    }

    const safeRel = normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, '');
    let filePath = join(absRoot, safeRel);

    if (existsSync(filePath) && statSync(filePath).isDirectory()) {
      filePath = join(filePath, 'index.html');
    } else if (!existsSync(filePath) && existsSync(`${filePath}.html`)) {
      filePath = `${filePath}.html`;
    } else if (!existsSync(filePath) && existsSync(join(filePath, 'index.html'))) {
      filePath = join(filePath, 'index.html');
    }

    if (!existsSync(filePath) || !filePath.startsWith(absRoot)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`Not found: ${pathname}`);
      return;
    }

    const ext = extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] ?? 'application/octet-stream' });
    res.end(readFileSync(filePath));
  });

  await new Promise<void>((resolveReady) => server.listen(0, '127.0.0.1', resolveReady));
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;
  return { server, baseUrl: `http://127.0.0.1:${port}${normalizedBase}` };
}

function alignPngDimensions(
  imgA: PNG,
  imgB: PNG,
): { a: PNG; b: PNG; width: number; height: number } {
  if (imgA.width === imgB.width && imgA.height === imgB.height) {
    return { a: imgA, b: imgB, width: imgA.width, height: imgA.height };
  }
  const width = Math.max(imgA.width, imgB.width);
  const height = Math.max(imgA.height, imgB.height);
  const pad = (src: PNG): PNG => {
    const canvas = new PNG({ width, height, fill: true });
    canvas.data.fill(0);
    PNG.bitblt(src, canvas, 0, 0, src.width, src.height, 0, 0);
    return canvas;
  };
  return { a: pad(imgA), b: pad(imgB), width, height };
}

export interface SnapshotDiffResult {
  status: 'changed' | 'unchanged';
  diffPixels: number;
  totalPixels: number;
  diffRatio: number;
  diffBuffer: Buffer | null;
}

export function diffSnapshots(
  baselineBuf: Buffer,
  currentBuf: Buffer,
  config: { threshold: number; diffTolerance: number },
): SnapshotDiffResult {
  const basePng = PNG.sync.read(baselineBuf);
  const currPng = PNG.sync.read(currentBuf);
  const { a, b, width, height } = alignPngDimensions(basePng, currPng);
  const diffPng = new PNG({ width, height });

  const diffPixels = pixelmatch(a.data, b.data, diffPng.data, width, height, {
    threshold: config.threshold,
    includeAA: false,
    diffColor: [255, 18, 67],
    alpha: 0.25,
  });

  const totalPixels = width * height;
  const diffRatio = totalPixels > 0 ? diffPixels / totalPixels : 0;
  const changed = diffRatio > config.diffTolerance;

  return {
    status: changed ? 'changed' : 'unchanged',
    diffPixels: changed ? diffPixels : 0,
    totalPixels,
    diffRatio: changed ? Number(diffRatio.toFixed(6)) : 0,
    diffBuffer: changed ? PNG.sync.write(diffPng) : null,
  };
}

async function waitForPageReady(
  page: Page,
  target: Pick<VisualTarget, 'tags' | 'captureSelector'>,
): Promise<void> {
  await page
    .waitForSelector(target.captureSelector, { state: 'visible', timeout: 15000 })
    .catch(() => {});

  await page.evaluate(async (tags: string[]) => {
    await Promise.all(
      tags.map((tag) =>
        Promise.race([customElements.whenDefined(tag), new Promise((r) => setTimeout(r, 4000))]),
      ),
    );
    const elements = tags.length > 0 ? Array.from(document.querySelectorAll(tags.join(','))) : [];
    await Promise.all(
      elements.map((el) => {
        const litEl = el as HTMLElement & { updateComplete?: Promise<unknown> };
        return litEl.updateComplete ? litEl.updateComplete.catch(() => {}) : undefined;
      }),
    );
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  }, target.tags);

  await page.addStyleTag({ content: FREEZE_ANIMATIONS_CSS });
  await page.evaluate(
    () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
  );
}

async function captureTargetPng(
  page: Page,
  target: Pick<VisualTarget, 'captureSelector'>,
): Promise<Buffer> {
  const locator = page.locator(target.captureSelector).first();
  if ((await locator.count()) > 0 && (await locator.isVisible())) {
    const box = await locator.boundingBox();
    if (box && box.width > 0 && box.height > 0 && box.height <= 2400) {
      return await locator.screenshot({ animations: 'disabled', type: 'png' });
    }
  }
  return await page.screenshot({ animations: 'disabled', type: 'png' });
}

export async function runVisualReview(opts: RunnerOptions): Promise<ReviewManifest> {
  const headSha = opts.headSha || getGitSha();

  const allTargets = discoverVisualTargets(REPO_ROOT);
  const targets = opts.targetsFilter
    ? allTargets.filter((t) => opts.targetsFilter?.has(t.slug))
    : allTargets;

  if (targets.length === 0) {
    throw new Error('No visual targets matched the provided --targets filter.');
  }

  const storage = new LocalDirectoryStorage({
    outDir: opts.outDir,
    baselineDir: opts.baselineDir,
    mode: opts.mode,
  });
  storage.prepare();

  const baselineManifest = storage.readBaselineManifest();
  const baseSha = opts.baseSha || baselineManifest?.headSha || '';

  const { server, baseUrl } = await startStaticServer(opts.docsDir, opts.basePath);
  const browser = await chromium.launch({
    headless: true,
    args: ['--font-render-hinting=none', '--disable-gpu-vsync'],
  });

  const entries: ReviewEntry[] = [];

  try {
    for (const target of targets) {
      const snapshots = {} as Record<ThemeScheme, SnapshotResult>;
      let interactions: InteractionCheckResult[] = [];

      for (const theme of THEMES) {
        const context = await browser.newContext({
          viewport: VIEWPORT,
          deviceScaleFactor: 1,
          reducedMotion: 'reduce',
          colorScheme: theme,
          locale: 'en-US',
          timezoneId: 'UTC',
        });

        const page = await context.newPage();
        const runtimeErrors: RuntimeErrors = { consoleErrors: [], pageErrors: [] };

        page.on('console', (msg) => {
          if (msg.type() === 'error') {
            runtimeErrors.consoleErrors.push(msg.text());
          }
        });
        page.on('pageerror', (err) => {
          runtimeErrors.pageErrors.push(err instanceof Error ? err.message : String(err));
        });

        const pageUrl = `${baseUrl}/${target.route}?embed=1&theme=${theme}`;
        await page.goto(pageUrl, { waitUntil: 'networkidle', timeout: 30000 });
        await waitForPageReady(page, target);

        const pngBuffer = await captureTargetPng(page, target);
        const currentRel = storage.writeCurrent(target.slug, theme, pngBuffer);

        if (opts.mode === 'baseline') {
          snapshots[theme] = {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 0,
            baseline: null,
            current: currentRel,
            diff: null,
          };
        } else {
          const baselineBuf = storage.readBaseline(target.slug, theme);
          if (!baselineBuf) {
            snapshots[theme] = {
              status: 'added',
              diffRatio: 1,
              diffPixels: 0,
              totalPixels: 0,
              baseline: null,
              current: currentRel,
              diff: null,
            };
          } else {
            const baselineRel = storage.writeBaselineCopy(target.slug, theme, baselineBuf);
            const result = diffSnapshots(baselineBuf, pngBuffer, {
              threshold: opts.threshold,
              diffTolerance: opts.diffTolerance,
            });
            const diffRel = result.diffBuffer
              ? storage.writeDiff(target.slug, theme, result.diffBuffer)
              : null;
            snapshots[theme] = {
              status: result.status,
              diffRatio: result.diffRatio,
              diffPixels: result.diffPixels,
              totalPixels: result.totalPixels,
              baseline: baselineRel,
              current: currentRel,
              diff: diffRel,
            };
          }
        }

        if (theme === 'light') {
          interactions = await runTargetInteractions(page, target, runtimeErrors);
        } else if (runtimeErrors.consoleErrors.length > 0 || runtimeErrors.pageErrors.length > 0) {
          interactions.push({
            name: 'runtime (dark): zero console/page errors',
            status: 'failed',
            durationMs: 0,
            detail: [...runtimeErrors.consoleErrors, ...runtimeErrors.pageErrors].join(' | '),
          });
        }

        await context.close();
      }

      const failedCount = interactions.filter((c) => c.status === 'failed').length;
      const lightStatus = snapshots.light.status;
      const darkStatus = snapshots.dark.status;
      console.log(
        `[visual] ${target.slug.padEnd(20)} light=${lightStatus.padEnd(9)} dark=${darkStatus.padEnd(9)} checks=${interactions.length - failedCount}/${interactions.length}`,
      );

      entries.push({
        slug: target.slug,
        title: target.title,
        route: target.route,
        group: target.group,
        interactions,
        snapshots,
      });
    }

    if (opts.mode === 'review' && Array.isArray(baselineManifest?.entries)) {
      const currentSlugs = new Set(entries.map((e) => e.slug));
      for (const prev of baselineManifest.entries) {
        if (!prev?.slug || currentSlugs.has(prev.slug)) {
          continue;
        }
        if (opts.targetsFilter && !opts.targetsFilter.has(prev.slug)) {
          continue;
        }
        const removedSnapshots = {} as Record<ThemeScheme, SnapshotResult>;
        for (const theme of THEMES) {
          const baseBuf = storage.readBaseline(prev.slug, theme);
          const baselineRel = baseBuf ? storage.writeBaselineCopy(prev.slug, theme, baseBuf) : null;
          removedSnapshots[theme] = {
            status: 'removed',
            diffRatio: 1,
            diffPixels: 0,
            totalPixels: 0,
            baseline: baselineRel,
            current: null,
            diff: null,
          };
        }
        entries.push({
          slug: prev.slug,
          title: prev.title ?? prev.slug,
          route: prev.route ?? `components/${prev.slug}`,
          group: prev.group ?? 'Removed',
          interactions: [],
          snapshots: removedSnapshots,
        });
      }
    }

    const summary = buildManifestSummary(entries);
    const manifest: ReviewManifest = {
      schemaVersion: MANIFEST_SCHEMA_VERSION,
      generatedAt: new Date().toISOString(),
      repo: opts.repo,
      prNumber: opts.prNumber,
      headSha,
      baseSha,
      prPreviewBaseUrl: opts.prPreviewBaseUrl,
      mainPreviewBaseUrl: opts.mainPreviewBaseUrl,
      summary,
      entries,
    };

    const manifestPath = storage.writeManifest(manifest);

    if (opts.mode === 'review') {
      if (!existsSync(COCKPIT_ASSETS_DIR)) {
        throw new Error(
          `Built Review Cockpit assets not found at ${COCKPIT_ASSETS_DIR}. Run "pnpm build:visual-review" first.`,
        );
      }
      storage.writeCockpitAssets(COCKPIT_ASSETS_DIR);
    }

    if (opts.jsonSummary) {
      writeFileSync(resolve(opts.jsonSummary), `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
    }

    console.log(
      `\n[visual] Completed (${opts.mode}): ${summary.total} targets | changed=${summary.changed} added=${summary.added} removed=${summary.removed} unchanged=${summary.unchanged} | checks=${summary.interactionsPassed} passed, ${summary.interactionsFailed} failed`,
    );
    console.log(`[visual] Manifest written to ${manifestPath}`);

    if (summary.interactionsFailed > 0) {
      process.exitCode = 1;
    }

    return manifest;
  } finally {
    await browser.close();
    server.close();
  }
}

function isMainModule(): boolean {
  const entry = process.argv[1];
  return Boolean(entry && import.meta.url === pathToFileURL(resolve(entry)).href);
}

if (isMainModule()) {
  const opts = parseArgs(process.argv.slice(2));
  await runVisualReview(opts);
}
