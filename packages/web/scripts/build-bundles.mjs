import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(rootDir, 'dist/bundle');

await mkdir(outDir, { recursive: true });

const LIB_COMPONENTS = [
  'avatar',
  'badge',
  'banner',
  'button',
  'card',
  'checkbox',
  'chip',
  'dialog',
  'divider',
  'empty-state',
  'formfield',
  'icon',
  'icon-button',
  'image-compare',
  'list',
  'menu',
  'popover',
  'progress-indicator',
  'radio',
  'ripple',
  'segmented-control',
  'select',
  'side-sheet',
  'skeleton',
  'slider',
  'split-panel',
  'stepper',
  'switch',
  'table',
  'tabs',
  'textarea',
  'textinput',
  'theme',
  'tooltip',
  'typography',
];

const CUSTOM_COMPONENTS = [
  'context-selector',
  'date',
  'intersection',
  'layout',
  'page',
  'people',
  'person',
  'picture',
  'searchable-dropdown',
];

const entryPoints = {
  index: resolve(rootDir, 'dist/index.js'),
  lib: resolve(rootDir, 'dist/lib/index.js'),
  custom: resolve(rootDir, 'dist/custom/index.js'),
  ...Object.fromEntries(
    LIB_COMPONENTS.map((name) => [name, resolve(rootDir, `dist/lib/${name}/index.js`)]),
  ),
  ...Object.fromEntries(
    CUSTOM_COMPONENTS.map((name) => [name, resolve(rootDir, `dist/custom/${name}/index.js`)]),
  ),
  'person-mock': resolve(rootDir, 'dist/custom/person/mock.js'),
  'searchable-dropdown-mock': resolve(rootDir, 'dist/custom/searchable-dropdown/mock.js'),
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
