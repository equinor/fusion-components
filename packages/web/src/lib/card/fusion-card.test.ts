import { afterEach, describe, expect, it, vi } from 'vitest';
import { FUSION_CARD_TAG, type FusionCard, type FusionCardClickDetail } from './index.js';

describe('fwc-card', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders variant, elevation, padding, heading/subheading, and hides empty slots', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_CARD_TAG) as FusionCard;
    el.variant = 'info';
    el.elevation = 'raised';
    el.padding = 'lg';
    el.heading = 'Johan Sverdrup';
    el.subheading = 'North Sea · Active';
    el.textContent = 'Production nominal.';
    document.body.append(el);
    await el.updateComplete;

    const card = el.shadowRoot?.querySelector('.card');
    expect(card?.getAttribute('data-variant')).toBe('info');
    expect(card?.getAttribute('data-elevation')).toBe('raised');
    expect(card?.getAttribute('role')).toBeNull();
    expect(el.shadowRoot?.querySelector('.heading')?.textContent).toBe('Johan Sverdrup');
    expect(el.shadowRoot?.querySelector('.subheading')?.textContent).toBe('North Sea · Active');
    expect(el.shadowRoot?.querySelector('.media')?.hasAttribute('hidden')).toBe(true);
    expect(el.shadowRoot?.querySelector('.actions')?.hasAttribute('hidden')).toBe(true);
  });

  it('reveals slotted header, media, and actions sections when assigned', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_CARD_TAG) as FusionCard;
    el.innerHTML = `
      <div slot="media">Media</div>
      <div slot="header">Custom header</div>
      <p>Body copy</p>
      <div slot="actions"><button type="button">Inspect</button></div>
    `;
    document.body.append(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.media')?.hasAttribute('hidden')).toBe(false);
    expect(el.shadowRoot?.querySelector('.header')?.hasAttribute('hidden')).toBe(false);
    expect(el.shadowRoot?.querySelector('.actions')?.hasAttribute('hidden')).toBe(false);
  });

  it('supports interactive/clickable pointer and keyboard activation', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_CARD_TAG) as FusionCard;
    el.clickable = true;
    el.variant = 'success';
    el.textContent = 'Open report';
    document.body.append(el);
    await el.updateComplete;

    const card = el.shadowRoot?.querySelector<HTMLElement>('.card');
    expect(card?.getAttribute('role')).toBe('button');
    expect(card?.getAttribute('tabindex')).toBe('0');

    const onFusionClick = vi.fn();
    el.addEventListener('fusion-click', (event) => {
      // CustomEvent detail carries the card variant and triggering event
      onFusionClick((event as CustomEvent<FusionCardClickDetail>).detail.variant);
    });

    card?.click();
    card?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    card?.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));

    expect(onFusionClick).toHaveBeenCalledTimes(3);
    expect(onFusionClick).toHaveBeenNthCalledWith(1, 'success');
  });
});
