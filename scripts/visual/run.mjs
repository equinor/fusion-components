import { execSync } from 'node:child_process';
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import pixelmatch from 'pixelmatch';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import { runTargetInteractions } from './interactions.mjs';
import {
  buildManifestSummary,
  LocalDirectoryStorage,
  MANIFEST_SCHEMA_VERSION,
} from './storage.mjs';
import { discoverVisualTargets } from './targets.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(__dirname, '../..');

const VIEWPORT = { width: 1280, height: 900 };
const THEMES = /** @type {const} */ (['light', 'dark']);

const MIME_TYPES = {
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

function parseArgs(argv) {
  const opts = {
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
        opts.docsDir = next;
        i++;
        break;
      case '--base-path':
        opts.basePath = next;
        i++;
        break;
      case '--out-dir':
        opts.outDir = next;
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
        opts.repo = next;
        i++;
        break;
      case '--pr-number':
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
        opts.prPreviewBaseUrl = next;
        i++;
        break;
      case '--main-preview-base-url':
        opts.mainPreviewBaseUrl = next;
        i++;
        break;
      case '--threshold':
        opts.threshold = Number.parseFloat(next);
        i++;
        break;
      case '--diff-tolerance':
        opts.diffTolerance = Number.parseFloat(next);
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
        opts.jsonSummary = next;
        i++;
        break;
      default:
        break;
    }
  }

  return opts;
}

function getGitSha() {
  try {
    return execSync('git rev-parse HEAD', { cwd: REPO_ROOT, encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
}

function normalizeBasePath(basePath) {
  if (!basePath || basePath === '/') {
    return '';
  }
  const trimmed = basePath.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

/**
 * Starts a minimal static HTTP server for built Astro docs, supporting any configured base path.
 *
 * @param {string} rootDir
 * @param {string} basePath
 * @returns {Promise<{ server: import('node:http').Server, baseUrl: string }>}
 */
async function startStaticServer(rootDir, basePath) {
  const absRoot = resolve(rootDir);
  if (!existsSync(absRoot)) {
    throw new Error(`Docs dist directory does not exist: ${absRoot}. Run "pnpm build:docs" first.`);
  }
  const normalizedBase = normalizeBasePath(basePath);

  const server = createServer((req, res) => {
    const rawUrl = req.url ?? '/';
    const pathname = decodeURIComponent(rawUrl.split('?')[0]);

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

  await new Promise((resolveReady) => server.listen(0, '127.0.0.1', resolveReady));
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;
  return { server, baseUrl: `http://127.0.0.1:${port}${normalizedBase}` };
}

/**
 * Pads two PNGs onto a shared bounding box if dimensions differ so pixelmatch
 * can diff resized components cleanly instead of throwing.
 *
 * @param {PNG} imgA
 * @param {PNG} imgB
 */
function alignPngDimensions(imgA, imgB) {
  if (imgA.width === imgB.width && imgA.height === imgB.height) {
    return { a: imgA, b: imgB, width: imgA.width, height: imgA.height };
  }
  const width = Math.max(imgA.width, imgB.width);
  const height = Math.max(imgA.height, imgB.height);
  const pad = (src) => {
    const canvas = new PNG({ width, height, fill: true });
    canvas.data.fill(0);
    PNG.bitblt(src, canvas, 0, 0, src.width, src.height, 0, 0);
    return canvas;
  };
  return { a: pad(imgA), b: pad(imgB), width, height };
}

/**
 * Diffs a baseline PNG buffer against a current PNG buffer using pixelmatch.
 *
 * @param {Buffer} baselineBuf
 * @param {Buffer} currentBuf
 * @param {{ threshold: number, diffTolerance: number }} config
 */
function diffSnapshots(baselineBuf, currentBuf, { threshold, diffTolerance }) {
  const basePng = PNG.sync.read(baselineBuf);
  const currPng = PNG.sync.read(currentBuf);
  const { a, b, width, height } = alignPngDimensions(basePng, currPng);
  const diffPng = new PNG({ width, height });

  const diffPixels = pixelmatch(a.data, b.data, diffPng.data, width, height, {
    threshold,
    includeAA: false,
    diffColor: [255, 18, 67],
    alpha: 0.25,
  });

  const totalPixels = width * height;
  const diffRatio = totalPixels > 0 ? diffPixels / totalPixels : 0;
  const changed = diffRatio > diffTolerance;

  return {
    status: changed ? 'changed' : 'unchanged',
    diffPixels: changed ? diffPixels : 0,
    totalPixels,
    diffRatio: changed ? Number(diffRatio.toFixed(6)) : 0,
    diffBuffer: changed ? PNG.sync.write(diffPng) : null,
  };
}

/**
 * Waits for Astro client islands, custom elements, fonts, and layout to settle.
 *
 * @param {import('playwright').Page} page
 * @param {{ tags: string[], captureSelector: string }} target
 */
async function waitForPageReady(page, target) {
  await page
    .waitForSelector(target.captureSelector, { state: 'visible', timeout: 15000 })
    .catch(() => {});

  await page.evaluate(async (tags) => {
    await Promise.all(
      tags.map((tag) =>
        Promise.race([customElements.whenDefined(tag), new Promise((r) => setTimeout(r, 4000))]),
      ),
    );
    const elements = tags.length > 0 ? Array.from(document.querySelectorAll(tags.join(','))) : [];
    await Promise.all(
      elements.map((el) =>
        'updateComplete' in el ? el.updateComplete.catch(() => {}) : undefined,
      ),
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

/**
 * Captures a crisp PNG of the target workbench/studio element (falling back to viewport).
 *
 * @param {import('playwright').Page} page
 * @param {{ captureSelector: string }} target
 * @returns {Promise<Buffer>}
 */
async function captureTargetPng(page, target) {
  const locator = page.locator(target.captureSelector).first();
  if ((await locator.count()) > 0 && (await locator.isVisible())) {
    const box = await locator.boundingBox();
    if (box && box.width > 0 && box.height > 0 && box.height <= 2400) {
      return await locator.screenshot({ animations: 'disabled', type: 'png' });
    }
  }
  return await page.screenshot({ animations: 'disabled', type: 'png' });
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const headSha = opts.headSha || getGitSha();

  const allTargets = discoverVisualTargets(REPO_ROOT);
  const targets = opts.targetsFilter
    ? allTargets.filter((t) => opts.targetsFilter.has(t.slug))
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

  const entries = [];

  try {
    for (const target of targets) {
      const snapshots = {};
      let interactions = [];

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
        const runtimeErrors = { consoleErrors: [], pageErrors: [] };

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

        // Run interactive behavioral smoke suite in light theme (after clean visual capture)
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

    // Track removed components present in baseline manifest but absent in current build
    if (opts.mode === 'review' && Array.isArray(baselineManifest?.entries)) {
      const currentSlugs = new Set(entries.map((e) => e.slug));
      for (const prev of baselineManifest.entries) {
        if (!prev?.slug || currentSlugs.has(prev.slug)) {
          continue;
        }
        if (opts.targetsFilter && !opts.targetsFilter.has(prev.slug)) {
          continue;
        }
        const removedSnapshots = {};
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
    const manifest = {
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
      const cockpitDir = join(__dirname, 'cockpit');
      if (existsSync(cockpitDir)) {
        storage.writeCockpitAssets(cockpitDir);
      }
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
  } finally {
    await browser.close();
    server.close();
  }
}

await main();
