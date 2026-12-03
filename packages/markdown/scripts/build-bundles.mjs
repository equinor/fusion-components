import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const __dirname = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(__dirname, '..');
const outDir = resolve(pkgRoot, 'dist/bundle');

mkdirSync(outDir, { recursive: true });

await build({
  entryPoints: {
    index: resolve(pkgRoot, 'src/index.ts'),
    viewer: resolve(pkgRoot, 'src/viewer/index.ts'),
    editor: resolve(pkgRoot, 'src/editor/index.ts'),
  },
  outdir: outDir,
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  minify: true,
  sourcemap: true,
  splitting: false,
  legalComments: 'none',
});
