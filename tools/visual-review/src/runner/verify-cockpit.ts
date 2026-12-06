import { existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { PNG } from 'pngjs';
import type { ReviewManifest } from '../shared/types.js';
import { MANIFEST_SCHEMA_VERSION } from '../shared/types.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const COCKPIT_ASSETS_DIR = resolve(__dirname, '../cockpit-assets');

const MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) {
    throw new Error(message);
  }
}

function createSyntheticPng(variant: 'baseline' | 'current' | 'diff'): Buffer {
  const width = 860;
  const height = 340;
  const png = new PNG({ width, height });

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (width * y + x) << 2;
      // Clean card surface with header bar and accent button block
      let r = 247;
      let g = 249;
      let b = 250;

      // Outer border
      if (x < 2 || x >= width - 2 || y < 2 || y >= height - 2) {
        r = 211;
        g = 219;
        b = 224;
      } else if (y < 52) {
        // Header strip
        r = variant === 'diff' ? 235 : 238;
        g = variant === 'diff' ? 239 : 243;
        b = variant === 'diff' ? 242 : 246;
      } else if (x >= 260 && x < 600 && y >= 96 && y < 166) {
        // Primary action bar straddling the 50% curtain split (teal on baseline -> navy on PR)
        if (variant === 'baseline') {
          r = 0;
          g = 112;
          b = 121;
        } else if (variant === 'current') {
          r = 36;
          g = 55;
          b = 70;
        } else {
          r = 255;
          g = 18;
          b = 67;
        }
      } else if (x >= 48 && x < 232 && y >= 96 && y < 166) {
        // Unchanged outlined button on the left
        const border = x < 50 || x >= 230 || y < 98 || y >= 164;
        if (border) {
          r = 32;
          g = 111;
          b = 119;
        } else {
          r = 255;
          g = 255;
          b = 255;
        }
      } else if (x >= 48 && x < 812 && y >= 198 && y < 296) {
        // Content card strip with highlight bar straddling center
        r = 255;
        g = 255;
        b = 255;
        if (x >= 260 && x < 600 && y >= 230 && y < 264) {
          if (variant === 'baseline') {
            r = 222;
            g = 237;
            b = 238;
          } else if (variant === 'current') {
            r = 255;
            g = 231;
            b = 214;
          } else {
            r = 255;
            g = 18;
            b = 67;
          }
        }
      }

      png.data[idx] = r;
      png.data[idx + 1] = g;
      png.data[idx + 2] = b;
      png.data[idx + 3] = 255;
    }
  }

  return PNG.sync.write(png);
}

function makeManifest({
  prNumber,
  changed,
}: {
  prNumber: number;
  changed: number;
}): ReviewManifest {
  return {
    schemaVersion: MANIFEST_SCHEMA_VERSION,
    generatedAt: '2026-12-06T18:00:00.000Z',
    repo: 'equinor/fusion-components',
    prNumber,
    headSha: 'abc1234567890def',
    baseSha: '0000000000000000',
    prPreviewBaseUrl: '..',
    mainPreviewBaseUrl: '../../..',
    summary: {
      total: 3,
      changed,
      added: 0,
      removed: 0,
      unchanged: 3 - changed,
      interactionsPassed: 7,
      interactionsFailed: 0,
    },
    entries: [
      {
        slug: 'button',
        title: 'Button & LinkButton',
        route: 'components/button',
        group: 'Form Controls',
        interactions: [
          {
            name: 'custom-elements: upgraded with non-zero bounding box',
            status: 'passed',
            durationMs: 14,
            detail: 'Upgraded and rendered: fwc-button, fwc-link-button.',
          },
          {
            name: 'button: click emits fusion-click event',
            status: 'passed',
            durationMs: 28,
            detail: 'Clicked <fwc-button> and observed fusion-click in live event log.',
          },
          {
            name: 'button: disabled state prevents click events',
            status: 'passed',
            durationMs: 145,
            detail: 'Verified disabled <fwc-button> suppresses click events.',
          },
        ],
        snapshots: {
          light: {
            status: changed > 0 ? 'changed' : 'unchanged',
            diffRatio: changed > 0 ? 0.0584 : 0,
            diffPixels: changed > 0 ? 17080 : 0,
            totalPixels: 292400,
            baseline: 'snapshots/baseline/button-light.png',
            current: 'snapshots/current/button-light.png',
            diff: changed > 0 ? 'snapshots/diff/button-light.png' : null,
          },
          dark: {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 292400,
            baseline: 'snapshots/baseline/button-light.png',
            current: 'snapshots/baseline/button-light.png',
            diff: null,
          },
        },
      },
      {
        slug: 'card',
        title: 'Card',
        route: 'components/card',
        group: 'Display & Feedback',
        interactions: [
          {
            name: 'card: renders heading, content, and actions slots',
            status: 'passed',
            durationMs: 12,
            detail: 'Verified <fwc-card> heading and 2 action buttons.',
          },
        ],
        snapshots: {
          light: {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 292400,
            baseline: 'snapshots/baseline/button-light.png',
            current: 'snapshots/baseline/button-light.png',
            diff: null,
          },
          dark: {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 292400,
            baseline: 'snapshots/baseline/button-light.png',
            current: 'snapshots/baseline/button-light.png',
            diff: null,
          },
        },
      },
      {
        slug: 'split-panel',
        title: 'SplitPanel',
        route: 'components/split-panel',
        group: 'Layout & Navigation',
        interactions: [
          {
            name: 'split-panel: keyboard ArrowRight and pointer drag reposition divider',
            status: 'passed',
            durationMs: 64,
            detail: 'Repositioned <fwc-split-panel> cleanly.',
          },
        ],
        snapshots: {
          light: {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 292400,
            baseline: 'snapshots/baseline/button-light.png',
            current: 'snapshots/baseline/button-light.png',
            diff: null,
          },
          dark: {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 292400,
            baseline: 'snapshots/baseline/button-light.png',
            current: 'snapshots/baseline/button-light.png',
            diff: null,
          },
        },
      },
    ],
  };
}

export async function verifyCockpit(options?: { screenshotPath?: string }): Promise<void> {
  assert(
    existsSync(join(COCKPIT_ASSETS_DIR, 'index.html')) &&
      existsSync(join(COCKPIT_ASSETS_DIR, 'cockpit.js')),
    `Built cockpit assets not found at ${COCKPIT_ASSETS_DIR}. Run "pnpm build:visual-review" first.`,
  );

  const syntheticPngs: Record<string, Buffer> = {
    '/review/snapshots/baseline/button-light.png': createSyntheticPng('baseline'),
    '/review/snapshots/current/button-light.png': createSyntheticPng('current'),
    '/review/snapshots/diff/button-light.png': createSyntheticPng('diff'),
  };

  let currentManifest = makeManifest({ prNumber: 42, changed: 0 });

  const server = createServer((req, res) => {
    const pathname = decodeURIComponent((req.url || '/').split('?')[0] ?? '/');
    if (pathname === '/review/manifest.json') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(currentManifest));
      return;
    }

    const synthetic = syntheticPngs[pathname];
    if (synthetic) {
      res.writeHead(200, { 'Content-Type': 'image/png' });
      res.end(synthetic);
      return;
    }

    if (pathname.startsWith('/review/')) {
      const rel = pathname.slice('/review/'.length) || 'index.html';
      const safe = normalize(rel).replace(/^(\.\.(\/|\\|$))+/, '');
      let fp = join(COCKPIT_ASSETS_DIR, safe);
      if (existsSync(fp) && statSync(fp).isDirectory()) {
        fp = join(fp, 'index.html');
      }
      if (existsSync(fp) && fp.startsWith(COCKPIT_ASSETS_DIR)) {
        res.writeHead(200, {
          'Content-Type': MIME_TYPES[extname(fp)] || 'application/octet-stream',
        });
        res.end(readFileSync(fp));
        return;
      }
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(
      '<!doctype html><html><body style="font-family:sans-serif;padding:20px;color:#1d1d1d;"><h3>Stub Component Preview</h3><p>Interactive preview loaded.</p></body></html>',
    );
  });

  await new Promise<void>((resolveReady) => server.listen(0, '127.0.0.1', resolveReady));
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;
  const baseUrl = `http://127.0.0.1:${port}/review/`;

  const browser = await chromium.launch({ headless: true });

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const errors: string[] = [];

    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

    // Case 1: Clean PR (0 changes) -> <fwc-banner> & review buttons must NOT be rendered in DOM
    currentManifest = makeManifest({ prNumber: 42, changed: 0 });
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.locator('[data-testid="overall-status"]', { hasText: 'All checks clean' }).waitFor();

    const cleanState = await page.evaluate(() => {
      const cockpit = document.querySelector('visual-review-cockpit');
      const root = cockpit?.shadowRoot;
      const requiredCustomElements = [
        'visual-review-cockpit',
        'visual-review-sidebar',
        'visual-review-diff-view',
        'visual-review-checks-table',
        'fwc-theme',
        'fwc-page',
        'fwc-page-header',
        'fwc-split-panel',
        'fwc-banner',
        'fwc-tabs',
        'fwc-tab',
        'fwc-segmented-control',
        'fwc-segmented-control-item',
        'fwc-image-compare',
        'fwc-slider',
        'fwc-table',
        'fwc-empty-state',
        'fwc-tooltip',
        'fwc-textinput',
        'fwc-button',
        'fwc-link-button',
        'fwc-chip',
        'fwc-badge',
        'fwc-card',
        'fwc-list',
        'fwc-list-item',
        'fwc-typography',
      ];
      const missingDefinitions = requiredCustomElements.filter((tag) => !customElements.get(tag));

      return {
        missingDefinitions,
        bannerPresent: Boolean(root?.querySelector('[data-testid="approval-banner"]')),
        markBtnPresent: Boolean(root?.querySelector('[data-testid="mark-reviewed-btn"]')),
        nextBtnPresent: Boolean(root?.querySelector('[data-testid="next-unreviewed-btn"]')),
        headerPrHref: root?.querySelector('[data-testid="header-pr-link"]')?.getAttribute('href'),
      };
    });

    assert(
      cleanState.missingDefinitions.length === 0,
      `Missing custom element definitions: ${cleanState.missingDefinitions.join(', ')}`,
    );
    assert(!cleanState.bannerPresent, 'Expected no <fwc-banner> in DOM on clean PR (0 changes)');
    assert(!cleanState.markBtnPresent, 'Expected no mark-reviewed button on clean PR');
    assert(!cleanState.nextBtnPresent, 'Expected no next-unreviewed button on clean PR');
    assert(
      cleanState.headerPrHref?.endsWith('/pull/42'),
      `Expected header PR link to end with /pull/42, got ${cleanState.headerPrHref}`,
    );
    console.log(
      '✓ Clean PR (0 changes): zero banner rendered, all fwc-* upgraded, PR #42 link set',
    );

    // Case 2: Changed PR (#99, 1 changed component)
    currentManifest = makeManifest({ prNumber: 99, changed: 1 });
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page
      .locator('[data-testid="review-progress-pill"]', { hasText: '0 / 1 reviewed' })
      .waitFor();

    const changedLinks = await page.evaluate(() => {
      const root = document.querySelector('visual-review-cockpit')?.shadowRoot;
      const banner = root?.querySelector('[data-testid="approval-banner"]');
      const approve = root?.querySelector('[data-testid="approve-pr-link"]') as
        | (HTMLElement & { href?: string })
        | null;
      const conversation = root?.querySelector('[data-testid="pr-conversation-link"]') as
        | (HTMLElement & { href?: string })
        | null;
      const markBtn = root?.querySelector('[data-testid="mark-reviewed-btn"]');
      return {
        bannerVisible: Boolean(banner && banner.getBoundingClientRect().height > 0),
        approveHref: approve?.href ?? approve?.getAttribute('href') ?? null,
        conversationHref: conversation?.href ?? conversation?.getAttribute('href') ?? null,
        markBtnVisible: Boolean(markBtn && markBtn.getBoundingClientRect().height > 0),
      };
    });

    assert(changedLinks.bannerVisible, 'Expected <fwc-banner> visible when visual diffs exist');
    assert(
      changedLinks.approveHref?.endsWith('/pull/99/files#submit-review'),
      `Expected approve link to point to PR #99 review drawer, got ${changedLinks.approveHref}`,
    );
    assert(
      changedLinks.conversationHref?.endsWith('/pull/99'),
      `Expected PR conversation link to point to PR #99, got ${changedLinks.conversationHref}`,
    );
    assert(
      changedLinks.markBtnVisible,
      'Expected Mark reviewed button visible for changed component',
    );
    console.log('✓ Changed PR (#99): <fwc-banner> visible with valid Approve & Conversation links');

    // Switch to Visual Diff tab -> Curtain Slider mode -> verify <fwc-image-compare> + <fwc-slider> sync
    await page.locator('fwc-tab[tab-key="diff"]').click();
    await page.locator('visual-review-diff-view').waitFor({ state: 'visible' });
    await page.locator('fwc-segmented-control-item[value="curtain"] button').click();
    await page.locator('fwc-image-compare').waitFor({ state: 'visible' });
    await page.locator('fwc-slider').waitFor({ state: 'visible' });

    // Move slider and verify <fwc-image-compare> position updates in lockstep
    const sliderInput = page.locator('fwc-slider input[type="range"]').first();
    await sliderInput.focus();
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.waitForFunction(() => {
      const cockpit = document.querySelector('visual-review-cockpit');
      const diffView = cockpit?.shadowRoot?.querySelector('visual-review-diff-view');
      const cmp = diffView?.shadowRoot?.querySelector('fwc-image-compare') as
        | (HTMLElement & { position?: number })
        | null;
      return typeof cmp?.position === 'number' && cmp.position > 50;
    });
    console.log('✓ Visual Diff Curtain Slider: <fwc-image-compare> synced with <fwc-slider>');

    // Capture screenshot of the Lit Review Cockpit showing all major dogfooded fwc-* components
    await page.waitForFunction(() => {
      const diffView = document
        .querySelector('visual-review-cockpit')
        ?.shadowRoot?.querySelector('visual-review-diff-view');
      const curtainItem = diffView?.shadowRoot?.querySelector(
        'fwc-segmented-control-item[value="curtain"]',
      );
      const sideItem = diffView?.shadowRoot?.querySelector(
        'fwc-segmented-control-item[value="side-by-side"]',
      );
      return Boolean(curtainItem?.hasAttribute('selected') && !sideItem?.hasAttribute('selected'));
    });
    await page.waitForTimeout(180);

    if (options?.screenshotPath) {
      const absShot = resolve(options.screenshotPath);
      mkdirSync(dirname(absShot), { recursive: true });
      await page.screenshot({ path: absShot, type: 'png', animations: 'disabled' });
      console.log(`✓ Saved cockpit screenshot to ${absShot}`);
    }

    // Switch to Interaction Checks tab -> verify <fwc-table>
    await page.locator('fwc-tab[tab-key="checks"]').click();
    await page.locator('visual-review-checks-table fwc-table').waitFor({ state: 'visible' });
    const rowCount = await page
      .locator('visual-review-checks-table fwc-table-body fwc-table-row')
      .count();
    assert(rowCount === 3, `Expected 3 interaction check rows in <fwc-table>, got ${rowCount}`);
    console.log('✓ Interaction Checks tab: <fwc-table> renders all check rows');

    // Switch to Live Main vs PR tab -> verify nested <fwc-split-panel>
    await page.locator('fwc-tab[tab-key="side-by-side"]').click();
    await page.locator('fwc-split-panel.live-compare-split').waitFor({ state: 'visible' });
    console.log('✓ Live Main vs PR tab: nested <fwc-split-panel> renders live panes');

    // Switch sidebar filter to Failed -> verify <fwc-empty-state>
    await page
      .locator('visual-review-sidebar fwc-segmented-control-item[value="failed"] button')
      .click();
    await page.locator('visual-review-sidebar fwc-empty-state').waitFor({ state: 'visible' });
    console.log('✓ Empty filter state: <fwc-empty-state> renders cleanly');

    // Mark component reviewed -> verify banner flips to Ready to approve
    await page.locator('[data-testid="mark-reviewed-btn"]').click();
    await page
      .locator('[data-testid="review-progress-pill"]', { hasText: '✓ 1 / 1 reviewed' })
      .waitFor();
    await page.locator('[data-testid="overall-status"]', { hasText: 'Ready to approve' }).waitFor();
    console.log('✓ Mark reviewed: progress pill and banner transition to Ready to approve');

    // Toggle Dark mode -> verify <fwc-theme color-scheme="dark">
    await page.locator('[data-testid="theme-toggle"]').click();
    await page.waitForFunction(() => {
      const themeEl = document
        .querySelector('visual-review-cockpit')
        ?.shadowRoot?.querySelector('fwc-theme');
      return themeEl?.getAttribute('color-scheme') === 'dark';
    });
    console.log('✓ Theme toggle: <fwc-theme> switches cleanly to dark scheme');

    assert(errors.length === 0, `Unexpected console/page errors:\n${errors.join('\n')}`);
    console.log('✓ Zero console/page errors!');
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
  const args = process.argv.slice(2);
  const idx = args.indexOf('--screenshot');
  const screenshotPath = idx >= 0 ? args[idx + 1] : undefined;
  await verifyCockpit(screenshotPath ? { screenshotPath } : undefined);
}
