import { afterEach, describe, expect, it } from 'vitest';
import { FUSION_THEME_TAG, type FusionTheme } from './index.js';
import { themeTokensCss } from './theme-tokens.generated.js';

describe('fwc-theme', () => {
  afterEach(() => {
    document.body.innerHTML = '';
    document.getElementById('fwc-equinor-font-css')?.remove();
  });

  it('provides scoped EDS v2 light, dark, auto, and comfortable styles without global :root rules', async () => {
    const cssText = themeTokensCss.cssText;
    expect(cssText).not.toContain(':root');
    expect(cssText).toContain(':host{');
    expect(cssText).toContain(':host([color-scheme="dark"])');
    expect(cssText).toMatch(/--eds-color-neutral-1:\s*#0b0b0b;/);
    expect(cssText).toMatch(/--eds-color-bg-neutral-canvas:\s*var\(--eds-color-neutral-1\);/);
    expect(cssText).toContain('@media (prefers-color-scheme: dark)');
    expect(cssText).toContain(':host([density="comfortable"])');
  });

  it('defaults to light scheme, reflects data attributes, and supports nested dark inside light', async () => {
    const light = document.createElement(FUSION_THEME_TAG) as FusionTheme;
    const dark = document.createElement(FUSION_THEME_TAG) as FusionTheme;
    dark.colorScheme = 'dark';
    dark.density = 'comfortable';

    const child = document.createElement('span');
    child.textContent = 'Scoped child';
    dark.append(child);
    light.append(dark);
    document.body.append(light);

    await light.updateComplete;
    await dark.updateComplete;

    expect(light.getAttribute('color-scheme')).toBe('light');
    expect(light.getAttribute('data-color-scheme')).toBe('light');
    expect(light.getAttribute('data-density')).toBe('spacious');

    expect(dark.getAttribute('color-scheme')).toBe('dark');
    expect(dark.getAttribute('data-color-scheme')).toBe('dark');
    expect(dark.getAttribute('data-density')).toBe('comfortable');

    // No external font stylesheet injected unless explicitly opted in.
    expect(document.getElementById('fwc-equinor-font-css')).toBeNull();

    light.loadFont = true;
    await light.updateComplete;
    expect(document.getElementById('fwc-equinor-font-css')).not.toBeNull();
  });
});
