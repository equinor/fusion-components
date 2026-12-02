import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(rootDir, 'dist/bundle');

await mkdir(outDir, { recursive: true });

await build({
  entryPoints: {
    index: resolve(rootDir, 'dist/index.js'),
    button: resolve(rootDir, 'dist/button/index.js'),
    badge: resolve(rootDir, 'dist/badge/index.js'),
  },
  outdir: outDir,
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  splitting: false,
  minify: true,
  sourcemap: true,
  treeShaking: true,
  legalComments: 'none',
});

await build({
  entryPoints: {
    tokens: resolve(rootDir, 'src/tokens.css'),
  },
  outdir: outDir,
  bundle: true,
  minify: true,
  sourcemap: true,
});
