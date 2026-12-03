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
    index: resolve(pkgRoot, 'dist/index.js'),
    framework: resolve(pkgRoot, 'dist/framework/index.js'),
    http: resolve(pkgRoot, 'dist/modules/fwc-framework-http.js'),
    app: resolve(pkgRoot, 'dist/app/index.js'),
    'person-provider': resolve(pkgRoot, 'dist/providers/fwc-framework-person-provider.js'),
    'a2ui-host': resolve(pkgRoot, 'dist/a2ui/fwc-framework-a2ui-host.js'),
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
