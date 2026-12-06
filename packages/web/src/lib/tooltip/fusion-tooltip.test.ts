import { afterEach, describe, expect, it, vi } from 'vitest';
import { FUSION_TOOLTIP_TAG, type FusionTooltip } from './index.js';

describe('fwc-tooltip', () => {
  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = '';
  });

  it('wires role="tooltip" and aria-describedby, and strips native title attribute', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_TOOLTIP_TAG) as FusionTooltip;
    el.setAttribute('title', 'Deploy to production');
    el.innerHTML = '<button type="button">Deploy</button>';
    document.body.append(el);
    await el.updateComplete;

    expect(el.title).toBe('Deploy to production');
    expect(el.hasAttribute('title')).toBe(false);

    const tooltip = el.shadowRoot?.querySelector('[role="tooltip"]');
    const trigger = el.shadowRoot?.querySelector('.trigger');
    expect(tooltip).not.toBeNull();
    expect(tooltip?.id).toBeTruthy();
    expect(trigger?.getAttribute('aria-describedby')).toBe(tooltip?.id);
    expect(tooltip?.textContent?.trim()).toBe('Deploy to production');
  });

  it('opens on pointerenter after enterDelay, closes on pointerleave and Escape', async () => {
    vi.useFakeTimers();
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_TOOLTIP_TAG) as FusionTooltip;
    el.content = 'Helpful hint';
    el.enterDelay = 200;
    el.innerHTML = '<button type="button">Hover me</button>';
    document.body.append(el);
    await el.updateComplete;

    const trigger = el.shadowRoot?.querySelector<HTMLElement>('.trigger');
    trigger?.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true }));
    expect(el.open).toBe(false);

    vi.advanceTimersByTime(200);
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(el.shadowRoot?.querySelector('.tooltip')?.classList.contains('open')).toBe(true);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBe(false);

    trigger?.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true }));
    vi.advanceTimersByTime(100);
    trigger?.dispatchEvent(new PointerEvent('pointerleave', { bubbles: true }));
    vi.advanceTimersByTime(200);
    await el.updateComplete;
    expect(el.open).toBe(false);
  });

  it('opens immediately on focusin, closes on focusout, and respects disabled', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_TOOLTIP_TAG) as FusionTooltip;
    el.content = 'Keyboard shortcut: Ctrl+K';
    el.innerHTML = '<button type="button">Search</button>';
    document.body.append(el);
    await el.updateComplete;

    const trigger = el.shadowRoot?.querySelector<HTMLElement>('.trigger');
    trigger?.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBe(true);

    trigger?.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBe(false);

    el.disabled = true;
    await el.updateComplete;
    trigger?.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBe(false);
  });

  it('supports rich content slot when content/title props are omitted', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_TOOLTIP_TAG) as FusionTooltip;
    el.innerHTML =
      '<button type="button">Info</button><span slot="content"><strong>Rich</strong> tip</span>';
    document.body.append(el);
    await el.updateComplete;

    const trigger = el.shadowRoot?.querySelector<HTMLElement>('.trigger');
    trigger?.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    await el.updateComplete;
    expect(el.open).toBe(true);
    expect(el.shadowRoot?.querySelector('.tooltip')?.getAttribute('aria-hidden')).toBe('false');
  });

  it('mirrors tooltip text onto slotted trigger via aria-description and cleans up on disabled/disconnect', async () => {
    const el = document.createElement(FUSION_TOOLTIP_TAG) as FusionTooltip;
    el.content = 'Initial tooltip hint';
    el.innerHTML = '<button type="button">Save</button>';
    document.body.append(el);
    await el.updateComplete;

    const btn = el.querySelector('button');
    expect(btn?.getAttribute('aria-description')).toBe('Initial tooltip hint');

    // Dynamic content update syncs aria-description
    el.content = 'Updated tooltip hint';
    await el.updateComplete;
    expect(btn?.getAttribute('aria-description')).toBe('Updated tooltip hint');

    // Disabling cleans up managed aria-description
    el.disabled = true;
    await el.updateComplete;
    expect(btn?.hasAttribute('aria-description')).toBe(false);

    // Re-enabling restores aria-description
    el.disabled = false;
    await el.updateComplete;
    expect(btn?.getAttribute('aria-description')).toBe('Updated tooltip hint');

    // Disconnecting removes managed aria-description
    el.remove();
    expect(btn?.hasAttribute('aria-description')).toBe(false);

    // Preserves author-defined aria-description on slotted trigger
    const customEl = document.createElement(FUSION_TOOLTIP_TAG) as FusionTooltip;
    customEl.content = 'Should not clobber';
    customEl.innerHTML =
      '<button type="button" aria-description="Author description">Custom</button>';
    document.body.append(customEl);
    await customEl.updateComplete;

    const customBtn = customEl.querySelector('button');
    expect(customBtn?.getAttribute('aria-description')).toBe('Author description');
    customEl.disabled = true;
    await customEl.updateComplete;
    expect(customBtn?.getAttribute('aria-description')).toBe('Author description');
  });
});
