import { mkdir, rm } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packagesDir = resolve(rootDir, '..');
const outDir = resolve(rootDir, 'dist');

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });

const WEB_LIB_MODULES = [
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

const WEB_CUSTOM_MODULES = [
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
  all: resolve(packagesDir, 'web/dist/index.js'),
  ...Object.fromEntries(
    WEB_LIB_MODULES.map((name) => [name, resolve(packagesDir, `web/dist/lib/${name}/index.js`)]),
  ),
  ...Object.fromEntries(
    WEB_CUSTOM_MODULES.map((name) => [
      name,
      resolve(packagesDir, `web/dist/custom/${name}/index.js`),
    ]),
  ),
  'person-mock': resolve(packagesDir, 'web/dist/custom/person/mock.js'),
  'searchable-dropdown-mock': resolve(packagesDir, 'web/dist/custom/searchable-dropdown/mock.js'),
  'markdown/editor': resolve(packagesDir, 'markdown/dist/editor/index.js'),
  'markdown/viewer': resolve(packagesDir, 'markdown/dist/viewer/index.js'),
  'a2ui/surface': resolve(packagesDir, 'a2ui/dist/surface/index.js'),
  'framework/index': resolve(packagesDir, 'framework/dist/framework/index.js'),
  'framework/http': resolve(packagesDir, 'framework/dist/modules/fwc-framework-http.js'),
  'framework/app': resolve(packagesDir, 'framework/dist/app/index.js'),
  'framework/person-provider': resolve(
    packagesDir,
    'framework/dist/providers/fwc-framework-person-provider.js',
  ),
  'framework/a2ui-host': resolve(packagesDir, 'framework/dist/a2ui/fwc-framework-a2ui-host.js'),
};

// 1. Code-split ESM distribution with shared chunks (Lit, Floating UI, EDS icons, etc.)
await build({
  entryPoints,
  outdir: outDir,
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  splitting: true,
  chunkNames: 'chunks/[name]-[hash]',
  minify: true,
  sourcemap: true,
  treeShaking: true,
  legalComments: 'none',
});

// 2. Standalone ~2 KB autoloader (zero shared runtime chunk dependency)
await build({
  entryPoints: {
    autoloader: resolve(rootDir, 'src/autoloader.ts'),
  },
  outdir: outDir,
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: ['es2022'],
  splitting: false,
  minify: true,
  sourcemap: true,
  legalComments: 'none',
});

// 3. Optional static EDS v2 tokens stylesheet for zero-FOUC <link> opt-in
await build({
  entryPoints: {
    tokens: resolve(packagesDir, 'web/src/tokens.css'),
  },
  outdir: outDir,
  bundle: true,
  minify: true,
  sourcemap: true,
});
