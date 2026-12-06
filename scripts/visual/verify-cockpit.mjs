import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = dirname(fileURLToPath(import.meta.url));
const COCKPIT_DIR = resolve(__dirname, 'cockpit');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
};

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function makeManifest({ prNumber, changed }) {
  return {
    schemaVersion: 1,
    generatedAt: '2026-12-06T18:00:00.000Z',
    repo: 'equinor/fusion-components',
    prNumber,
    headSha: 'abc1234567890def',
    baseSha: '0000000000000000',
    prPreviewBaseUrl: '..',
    mainPreviewBaseUrl: '../../..',
    summary: {
      total: 2,
      changed,
      added: 0,
      removed: 0,
      unchanged: 2 - changed,
      interactionsPassed: 6,
      interactionsFailed: 0,
    },
    entries: [
      {
        slug: 'button',
        title: 'Button & LinkButton',
        route: 'components/button',
        group: 'Form Controls',
        interactions: [{ name: 'button: click', status: 'passed', durationMs: 12 }],
        snapshots: {
          light: {
            status: changed > 0 ? 'changed' : 'unchanged',
            diffRatio: changed > 0 ? 0.02 : 0,
            diffPixels: changed > 0 ? 400 : 0,
            totalPixels: 20000,
            baseline: null,
            current: null,
            diff: null,
          },
          dark: {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 20000,
            baseline: null,
            current: null,
            diff: null,
          },
        },
      },
      {
        slug: 'card',
        title: 'Card',
        route: 'components/card',
        group: 'Display & Feedback',
        interactions: [{ name: 'card: slots', status: 'passed', durationMs: 10 }],
        snapshots: {
          light: {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 20000,
            baseline: null,
            current: null,
            diff: null,
          },
          dark: {
            status: 'unchanged',
            diffRatio: 0,
            diffPixels: 0,
            totalPixels: 20000,
            baseline: null,
            current: null,
            diff: null,
          },
        },
      },
    ],
  };
}

async function run() {
  let currentManifest = makeManifest({ prNumber: 42, changed: 0 });

  const server = createServer((req, res) => {
    const pathname = decodeURIComponent((req.url || '/').split('?')[0]);
    if (pathname === '/review/manifest.json') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(currentManifest));
      return;
    }
    if (pathname.startsWith('/review/')) {
      const rel = pathname.slice('/review/'.length) || 'index.html';
      const safe = normalize(rel).replace(/^(\.\.(\/|\\|$))+/, '');
      let fp = join(COCKPIT_DIR, safe);
      if (existsSync(fp) && statSync(fp).isDirectory()) fp = join(fp, 'index.html');
      if (existsSync(fp) && fp.startsWith(COCKPIT_DIR)) {
        res.writeHead(200, {
          'Content-Type': MIME_TYPES[extname(fp)] || 'application/octet-stream',
        });
        res.end(readFileSync(fp));
        return;
      }
    }
    // Stub embedded component routes so live iframe loads cleanly with zero network errors
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<!doctype html><html><body>stub preview</body></html>');
  });

  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}/review/`;

  const browser = await chromium.launch({ headless: true });

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`console.error: ${m.text()}`);
    });
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));

    // Case 1: Clean PR with 0 visual changes -> banner & review buttons must be hidden (display: none)
    currentManifest = makeManifest({ prNumber: 42, changed: 0 });
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForSelector('#overall-status:has-text("All checks clean")');

    const cleanState = await page.evaluate(() => ({
      bannerDisplay: getComputedStyle(document.getElementById('approval-banner')).display,
      markBtnDisplay: getComputedStyle(document.getElementById('mark-reviewed-btn')).display,
      nextBtnDisplay: getComputedStyle(document.getElementById('next-unreviewed-btn')).display,
      approveHref: document.getElementById('approve-pr-link')?.getAttribute('href') ?? null,
      prHref: document.getElementById('pr-conversation-link')?.getAttribute('href') ?? null,
    }));

    assert(
      cleanState.bannerDisplay === 'none',
      `Expected #approval-banner display:none on clean PR, got ${cleanState.bannerDisplay}`,
    );
    assert(
      cleanState.markBtnDisplay === 'none',
      `Expected #mark-reviewed-btn display:none on clean PR, got ${cleanState.markBtnDisplay}`,
    );
    assert(
      cleanState.nextBtnDisplay === 'none',
      `Expected #next-unreviewed-btn display:none on clean PR, got ${cleanState.nextBtnDisplay}`,
    );
    assert(
      cleanState.approveHref?.endsWith('/pull/42/files#submit-review'),
      `Expected #approve-pr-link href to point to PR #42 review drawer, got ${cleanState.approveHref}`,
    );
    assert(
      cleanState.prHref?.endsWith('/pull/42'),
      `Expected #pr-conversation-link href to point to PR #42, got ${cleanState.prHref}`,
    );
    console.log('✓ Clean PR (0 changes): approval banner & review buttons hidden, PR links set');

    // Case 2: PR with visual changes -> banner visible, approve link points to /pull/99/files#submit-review
    currentManifest = makeManifest({ prNumber: 99, changed: 1 });
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForSelector('#review-progress-pill:has-text("0 / 1 reviewed")');

    const changedState = await page.evaluate(() => ({
      bannerDisplay: getComputedStyle(document.getElementById('approval-banner')).display,
      approveDisplay: getComputedStyle(document.getElementById('approve-pr-link')).display,
      approveHref: document.getElementById('approve-pr-link')?.getAttribute('href') ?? null,
      markBtnDisplay: getComputedStyle(document.getElementById('mark-reviewed-btn')).display,
    }));

    assert(
      changedState.bannerDisplay === 'flex',
      `Expected #approval-banner display:flex when diffs exist, got ${changedState.bannerDisplay}`,
    );
    assert(
      changedState.approveDisplay !== 'none',
      `Expected #approve-pr-link visible when diffs exist, got ${changedState.approveDisplay}`,
    );
    assert(
      changedState.approveHref?.endsWith('/pull/99/files#submit-review'),
      `Expected #approve-pr-link href to end with /pull/99/files#submit-review, got ${changedState.approveHref}`,
    );
    assert(
      changedState.markBtnDisplay !== 'none',
      `Expected #mark-reviewed-btn visible for changed component, got ${changedState.markBtnDisplay}`,
    );
    console.log('✓ Changed PR (1 change): approval banner & PR #99 approve link visible');

    assert(errors.length === 0, `Unexpected console/page errors:\n${errors.join('\n')}`);
    console.log('✓ Zero console/page errors!');
  } finally {
    await browser.close();
    server.close();
  }
}

await run();
