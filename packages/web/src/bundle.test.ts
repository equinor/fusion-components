import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const bundleDir = resolve(packageRoot, 'dist/bundle');

const BUNDLE_FILES = [
  'index.js',
  'avatar.js',
  'badge.js',
  'button.js',
  'checkbox.js',
  'chip.js',
  'divider.js',
  'formfield.js',
  'icon.js',
  'icon-button.js',
  'progress-indicator.js',
  'radio.js',
  'skeleton.js',
  'switch.js',
  'textarea.js',
  'textinput.js',
] as const;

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
    expect(mod.FUSION_CHECKBOX_TAG).toBe('fusion-checkbox');
    expect(mod.FUSION_TEXTINPUT_TAG).toBe('fusion-textinput');
    expect(mod.FUSION_STAR_PROGRESS_TAG).toBe('fusion-star-progress');

    const expectedTags = [
      'fusion-avatar',
      'fusion-badge',
      'fusion-button',
      'fusion-checkbox',
      'fusion-chip',
      'fusion-circular-progress',
      'fusion-divider',
      'fusion-dots-progress',
      'fusion-formfield',
      'fusion-icon',
      'fusion-icon-button',
      'fusion-radio',
      'fusion-skeleton',
      'fusion-star-progress',
      'fusion-switch',
      'fusion-textarea',
      'fusion-textinput',
    ];
    for (const tag of expectedTags) {
      expect(customElements.get(tag), `${tag} should be registered`).toBeDefined();
    }

    const button = document.createElement('fusion-button');
    button.textContent = 'Direct DOM';
    document.body.append(button);
    await (button as unknown as { updateComplete: Promise<boolean> }).updateComplete;
    expect(button.shadowRoot?.querySelector('button')).not.toBeNull();
    button.remove();

    const checkbox = document.createElement('fusion-checkbox');
    document.body.append(checkbox);
    await (checkbox as unknown as { updateComplete: Promise<boolean> }).updateComplete;
    expect(checkbox.shadowRoot?.querySelector('input[type="checkbox"]')).not.toBeNull();
    checkbox.remove();

    const buttonBundle = await import(pathToFileURL(resolve(bundleDir, 'button.js')).href);
    const checkboxBundle = await import(pathToFileURL(resolve(bundleDir, 'checkbox.js')).href);
    expect(buttonBundle.FUSION_BUTTON_TAG).toBe('fusion-button');
    expect(checkboxBundle.FUSION_CHECKBOX_TAG).toBe('fusion-checkbox');
  });
});
