import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const bundleDir = resolve(packageRoot, 'dist/bundle');

const BUNDLE_FILES = ['index.js', 'button.js', 'badge.js'] as const;

/** Matches static import/export module specifiers and dynamic import() string literals. */
const MODULE_SPECIFIER_RE =
  /(?:^|[^\w$])(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"]([^'"]+)['"]|import\s*\(\s*['"]([^'"]+)['"]\s*\)/g;

describe('direct-DOM browser ESM bundles', () => {
  it.each(BUNDLE_FILES)(
    'emits self-contained %s with zero bare or external specifiers',
    async (file) => {
      const content = await readFile(resolve(bundleDir, file), 'utf8');
      expect(content.length).toBeGreaterThan(0);

      const specifiers: string[] = [];
      for (const match of content.matchAll(MODULE_SPECIFIER_RE)) {
        const specifier = match[1] ?? match[2];
        if (specifier) {
          specifiers.push(specifier);
        }
      }

      expect(specifiers).toEqual([]);
    },
  );

  it('emits self-contained tokens.css with inlined EDS v2 custom properties', async () => {
    const css = await readFile(resolve(bundleDir, 'tokens.css'), 'utf8');
    expect(css).not.toMatch(/@import\b/);
    expect(css).toContain('--eds-color-bg-accent-fill-emphasis-default');
  });

  it('registers and renders custom elements directly from dist/bundle/index.js', async () => {
    const mod = await import(pathToFileURL(resolve(bundleDir, 'index.js')).href);
    expect(mod.FUSION_BUTTON_TAG).toBe('fusion-button');
    expect(mod.FUSION_BADGE_TAG).toBe('fusion-badge');
    expect(customElements.get('fusion-button')).toBeDefined();
    expect(customElements.get('fusion-badge')).toBeDefined();

    const button = document.createElement('fusion-button');
    button.textContent = 'Direct DOM';
    document.body.append(button);
    await (button as unknown as { updateComplete: Promise<boolean> }).updateComplete;
    expect(button.shadowRoot?.querySelector('button')).not.toBeNull();
    button.remove();

    const badge = document.createElement('fusion-badge');
    badge.textContent = 'Live';
    document.body.append(badge);
    await (badge as unknown as { updateComplete: Promise<boolean> }).updateComplete;
    expect(badge.shadowRoot?.querySelector('span[part="badge"]')).not.toBeNull();
    badge.remove();

    const buttonBundle = await import(pathToFileURL(resolve(bundleDir, 'button.js')).href);
    const badgeBundle = await import(pathToFileURL(resolve(bundleDir, 'badge.js')).href);
    expect(buttonBundle.FUSION_BUTTON_TAG).toBe('fusion-button');
    expect(badgeBundle.FUSION_BADGE_TAG).toBe('fusion-badge');
  });
});
