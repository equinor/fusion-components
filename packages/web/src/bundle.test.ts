import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';

const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const bundleDir = resolve(packageRoot, 'dist/bundle');

const BUNDLE_FILES = [
  'index.js',
  'lib.js',
  'custom.js',
  'avatar.js',
  'badge.js',
  'button.js',
  'checkbox.js',
  'chip.js',
  'date.js',
  'divider.js',
  'formfield.js',
  'icon.js',
  'icon-button.js',
  'intersection.js',
  'layout.js',
  'list.js',
  'menu.js',
  'page.js',
  'people.js',
  'person.js',
  'picture.js',
  'popover.js',
  'progress-indicator.js',
  'radio.js',
  'ripple.js',
  'searchable-dropdown.js',
  'select.js',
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
      'fusion-check-list-item',
      'fusion-checkbox',
      'fusion-chip',
      'fusion-circular-progress',
      'fusion-daterange',
      'fusion-datetime',
      'fusion-divider',
      'fusion-dots-progress',
      'fusion-formfield',
      'fusion-icon',
      'fusion-icon-button',
      'fusion-icon-button-toggle',
      'fusion-intersection',
      'fusion-layout',
      'fusion-link-button',
      'fusion-list',
      'fusion-list-item',
      'fusion-menu',
      'fusion-page',
      'fusion-page-header',
      'fusion-people-picker',
      'fusion-people-viewer',
      'fusion-person-avatar',
      'fusion-person-card',
      'fusion-person-list-item',
      'fusion-person-provider',
      'fusion-person-select',
      'fusion-person-table-cell',
      'fusion-picture',
      'fusion-popover',
      'fusion-radio',
      'fusion-radio-list-item',
      'fusion-ripple',
      'fusion-searchable-dropdown',
      'fusion-searchable-dropdown-provider',
      'fusion-select',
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
    // Bundle test dynamically imports the element at runtime without importing LitElement types
    const buttonLit = button as unknown as { updateComplete: Promise<boolean> };
    await buttonLit.updateComplete;
    expect(button.shadowRoot?.querySelector('button')).not.toBeNull();
    button.remove();

    const checkbox = document.createElement('fusion-checkbox');
    document.body.append(checkbox);
    // Bundle test dynamically imports the element at runtime without importing LitElement types
    const checkboxLit = checkbox as unknown as { updateComplete: Promise<boolean> };
    await checkboxLit.updateComplete;
    expect(checkbox.shadowRoot?.querySelector('input[type="checkbox"]')).not.toBeNull();
    checkbox.remove();

    const buttonBundle = await import(pathToFileURL(resolve(bundleDir, 'button.js')).href);
    const checkboxBundle = await import(pathToFileURL(resolve(bundleDir, 'checkbox.js')).href);
    expect(buttonBundle.FUSION_BUTTON_TAG).toBe('fusion-button');
    expect(checkboxBundle.FUSION_CHECKBOX_TAG).toBe('fusion-checkbox');
  });
});
