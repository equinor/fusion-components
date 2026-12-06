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
  'banner.js',
  'button.js',
  'card.js',
  'checkbox.js',
  'chip.js',
  'context-selector.js',
  'date.js',
  'dialog.js',
  'divider.js',
  'empty-state.js',
  'formfield.js',
  'icon.js',
  'icon-button.js',
  'image-compare.js',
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
  'segmented-control.js',
  'select.js',
  'side-sheet.js',
  'skeleton.js',
  'slider.js',
  'split-panel.js',
  'stepper.js',
  'switch.js',
  'table.js',
  'tabs.js',
  'textarea.js',
  'textinput.js',
  'tooltip.js',
  'typography.js',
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
    expect(mod.FUSION_BUTTON_TAG).toBe('fwc-button');
    expect(mod.FUSION_BADGE_TAG).toBe('fwc-badge');
    expect(mod.FUSION_CHECKBOX_TAG).toBe('fwc-checkbox');
    expect(mod.FUSION_TEXTINPUT_TAG).toBe('fwc-textinput');
    expect(mod.FUSION_STAR_PROGRESS_TAG).toBe('fwc-star-progress');

    const expectedTags = [
      'fwc-avatar',
      'fwc-badge',
      'fwc-banner',
      'fwc-button',
      'fwc-card',
      'fwc-check-list-item',
      'fwc-checkbox',
      'fwc-chip',
      'fwc-circular-progress',
      'fwc-context-selector',
      'fwc-daterange',
      'fwc-datetime',
      'fwc-dialog',
      'fwc-divider',
      'fwc-dots-progress',
      'fwc-empty-state',
      'fwc-formfield',
      'fwc-icon',
      'fwc-icon-button',
      'fwc-icon-button-toggle',
      'fwc-image-compare',
      'fwc-intersection',
      'fwc-layout',
      'fwc-link-button',
      'fwc-list',
      'fwc-list-item',
      'fwc-menu',
      'fwc-page',
      'fwc-page-header',
      'fwc-people-picker',
      'fwc-people-viewer',
      'fwc-person-avatar',
      'fwc-person-card',
      'fwc-person-list-item',
      'fwc-person-provider',
      'fwc-person-select',
      'fwc-person-table-cell',
      'fwc-picture',
      'fwc-popover',
      'fwc-radio',
      'fwc-radio-list-item',
      'fwc-ripple',
      'fwc-searchable-dropdown',
      'fwc-searchable-dropdown-provider',
      'fwc-segmented-control',
      'fwc-segmented-control-item',
      'fwc-select',
      'fwc-side-sheet',
      'fwc-skeleton',
      'fwc-slider',
      'fwc-split-panel',
      'fwc-star-progress',
      'fwc-step',
      'fwc-stepper',
      'fwc-switch',
      'fwc-tab',
      'fwc-tab-panel',
      'fwc-table',
      'fwc-table-body',
      'fwc-table-cell',
      'fwc-table-head',
      'fwc-table-header-cell',
      'fwc-table-row',
      'fwc-tabs',
      'fwc-textarea',
      'fwc-textinput',
      'fwc-tooltip',
      'fwc-typography',
    ];
    for (const tag of expectedTags) {
      expect(customElements.get(tag), `${tag} should be registered`).toBeDefined();
    }

    const button = document.createElement('fwc-button');
    button.textContent = 'Direct DOM';
    document.body.append(button);
    // Bundle test dynamically imports the element at runtime without importing LitElement types
    const buttonLit = button as unknown as { updateComplete: Promise<boolean> };
    await buttonLit.updateComplete;
    expect(button.shadowRoot?.querySelector('button')).not.toBeNull();
    button.remove();

    const checkbox = document.createElement('fwc-checkbox');
    document.body.append(checkbox);
    // Bundle test dynamically imports the element at runtime without importing LitElement types
    const checkboxLit = checkbox as unknown as { updateComplete: Promise<boolean> };
    await checkboxLit.updateComplete;
    expect(checkbox.shadowRoot?.querySelector('input[type="checkbox"]')).not.toBeNull();
    checkbox.remove();

    const buttonBundle = await import(pathToFileURL(resolve(bundleDir, 'button.js')).href);
    const checkboxBundle = await import(pathToFileURL(resolve(bundleDir, 'checkbox.js')).href);
    expect(buttonBundle.FUSION_BUTTON_TAG).toBe('fwc-button');
    expect(checkboxBundle.FUSION_CHECKBOX_TAG).toBe('fwc-checkbox');
  });
});
