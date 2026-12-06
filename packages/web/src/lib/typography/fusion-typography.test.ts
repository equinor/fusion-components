import { afterEach, describe, expect, it } from 'vitest';
import { FUSION_TYPOGRAPHY_TAG, type FusionTypography } from './index.js';

describe('fwc-typography', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('defaults to body_short rendered as a paragraph with default tone', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_TYPOGRAPHY_TAG) as FusionTypography;
    el.textContent = 'Operational summary';
    document.body.append(el);
    await el.updateComplete;

    const inner = el.shadowRoot?.querySelector('p.text');
    expect(inner).not.toBeNull();
    expect(inner?.getAttribute('data-variant')).toBe('body_short');
    expect(inner?.getAttribute('data-tone')).toBe('default');
  });

  it('maps variants automatically to semantic elements and honors explicit as override', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_TYPOGRAPHY_TAG) as FusionTypography;
    el.variant = 'h2';
    el.textContent = 'Platform Overview';
    document.body.append(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('h2.text')).not.toBeNull();

    el.variant = 'caption';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('span.text')).not.toBeNull();
    expect(el.hasAttribute('data-inline')).toBe(true);

    el.as = 'div';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('div.text')).not.toBeNull();
    expect(el.hasAttribute('data-inline')).toBe(false);
  });

  it('supports color/tone aliases, link variants, line clamping, and no-wrap/nowrap', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_TYPOGRAPHY_TAG) as FusionTypography;
    el.variant = 'body_short_link';
    document.body.append(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.text')?.getAttribute('data-tone')).toBe('');

    el.color = 'danger';
    el.bold = true;
    el.italic = true;
    el.lines = 2;
    await el.updateComplete;

    const text = el.shadowRoot?.querySelector('.text');
    expect(text?.getAttribute('data-tone')).toBe('danger');
    expect(text?.hasAttribute('data-clamped')).toBe(true);
    expect(text?.getAttribute('style')).toContain('--_fwc-lines: 2;');

    el.tone = 'subtle';
    el.noWrap = true;
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.text')?.getAttribute('data-tone')).toBe('subtle');
    expect(el.hasAttribute('no-wrap')).toBe(true);
  });
});
