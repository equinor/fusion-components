import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(rootDir, 'dist/bundle');

await mkdir(outDir, { recursive: true });

const COMPONENTS = [
  'avatar',
  'badge',
  'button',
  'checkbox',
  'chip',
  'divider',
  'formfield',
  'icon',
  'icon-button',
  'progress-indicator',
  'radio',
  'skeleton',
  'switch',
  'textarea',
  'textinput',
];

const entryPoints = {
  index: resolve(rootDir, 'dist/index.js'),
  ...Object.fromEntries(
    COMPONENTS.map((name) => [name, resolve(rootDir, `dist/${name}/index.js`)]),
  ),
};

await build({
  entryPoints,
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
