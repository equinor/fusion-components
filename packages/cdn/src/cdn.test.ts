import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import {
  _setImporterForTesting,
  discover,
  getBasePath,
  setBasePath,
  TAG_MODULE_MAP,
} from './autoloader.js';

const pkgRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(pkgRoot, 'dist');
const packagesDir = resolve(pkgRoot, '..');

function listJsFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...listJsFiles(full));
    } else if (entry.endsWith('.js')) {
      results.push(full);
    }
  }
  return results;
}

function findBareSpecifiers(code: string): string[] {
  const specs: string[] = [];
  const regex = /(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"]([^'"]+)['"]/g;
  for (const match of code.matchAll(regex)) {
    const spec = match[1];
    if (spec && !spec.startsWith('./') && !spec.startsWith('../') && !spec.startsWith('/')) {
      specs.push(spec);
    }
  }
  return specs;
}

function collectDefinedTags(dir: string): string[] {
  const tags: string[] = [];
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'dist' || entry === 'cdn') continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      tags.push(...collectDefinedTags(full));
    } else if (entry.endsWith('.ts') && !entry.endsWith('.test.ts') && !entry.endsWith('.d.ts')) {
      const content = readFileSync(full, 'utf8');
      for (const match of content.matchAll(/_TAG\s*=\s*'(fwc-[a-z0-9-]+)'/g)) {
        if (match[1]) tags.push(match[1]);
      }
    }
  }
  return [...new Set(tags)].sort();
}

afterEach(() => {
  document.body.replaceChildren();
  _setImporterForTesting(undefined);
});

describe('@equinor/fusion-components CDN distribution', () => {
  it('emits zero bare specifiers across all dist/**/*.js files and produces shared chunks', () => {
    const jsFiles = listJsFiles(distDir);
    expect(jsFiles.length).toBeGreaterThan(35);

    const chunkFiles = jsFiles.filter((f) => f.includes('/chunks/'));
    expect(chunkFiles.length).toBeGreaterThan(0);

    const bareHits: Record<string, string[]> = {};
    for (const file of jsFiles) {
      const bare = findBareSpecifiers(readFileSync(file, 'utf8'));
      if (bare.length > 0) {
        bareHits[file] = bare;
      }
    }
    expect(bareHits).toEqual({});

    // Autoloader stays lean (no bundled component runtimes).
    const autoloaderBytes = statSync(resolve(distDir, 'autoloader.js')).size;
    expect(autoloaderBytes).toBeLessThan(6000);
  });

  it('maps every fwc-*, fwc-a2ui-*, and fwc-framework-* tag to an existing dist module', () => {
    const allRepoTags = collectDefinedTags(packagesDir);
    expect(allRepoTags.length).toBeGreaterThanOrEqual(60);

    for (const tag of allRepoTags) {
      const mapped = TAG_MODULE_MAP[tag];
      expect(mapped, `Missing TAG_MODULE_MAP entry for <${tag}>`).toBeDefined();
      if (mapped) {
        const targetFile = resolve(distDir, mapped);
        expect(statSync(targetFile).isFile()).toBe(true);
      }
    }
  });

  it('lazy-loads only undefined Fusion tags actually present in the DOM', async () => {
    const imported: string[] = [];
    setBasePath('https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/');
    expect(getBasePath()).toBe('https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/');

    _setImporterForTesting(async (url) => {
      imported.push(url);
    });

    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-theme color-scheme="dark">
        <fwc-button>Deploy</fwc-button>
        <fwc-badge>Ready</fwc-badge>
        <unknown-third-party-widget></unknown-third-party-widget>
      </fwc-theme>
    `;
    document.body.appendChild(container);

    await discover(container);

    expect(imported.sort()).toEqual([
      'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js',
      'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js',
      'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js',
    ]);
  });
});
