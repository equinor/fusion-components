import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const distDir = dirname(fileURLToPath(import.meta.url));
const cockpitEntry = resolve(distDir, 'cockpit/index.js');
const assetsOutDir = resolve(distDir, 'cockpit-assets');

const INDEX_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Visual &amp; Interactive Review — Fusion Components</title>
    <style>
      html,
      body {
        margin: 0;
        padding: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        font-family:
          'Equinor', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      visual-review-cockpit {
        display: block;
        width: 100%;
        height: 100%;
      }
    </style>
  </head>
  <body>
    <visual-review-cockpit></visual-review-cockpit>
    <script type="module" src="./cockpit.js"></script>
  </body>
</html>
`;

rmSync(assetsOutDir, { recursive: true, force: true });
mkdirSync(assetsOutDir, { recursive: true });

await build({
  entryPoints: [cockpitEntry],
  outfile: resolve(assetsOutDir, 'cockpit.js'),
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  minify: true,
  sourcemap: true,
  treeShaking: true,
  legalComments: 'none',
});

writeFileSync(resolve(assetsOutDir, 'index.html'), INDEX_HTML, 'utf8');
