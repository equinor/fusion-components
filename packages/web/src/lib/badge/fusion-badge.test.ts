import { afterEach, describe, expect, it } from 'vitest';
import { FUSION_BADGE_TAG, type FusionBadge } from './index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('FusionBadge', () => {
  it('registers the custom element and renders defaults', async () => {
    const el = document.createElement(FUSION_BADGE_TAG) as FusionBadge;
    el.textContent = 'Ready';
    document.body.append(el);
    await el.updateComplete;

    const span = el.shadowRoot?.querySelector('span');
    expect(span).not.toBeNull();
    expect(span?.dataset.tone).toBe('neutral');
    expect(span?.dataset.emphasis).toBe('subtle');
    expect(span?.dataset.size).toBe('md');
  });

  it('reflects semantic tone, emphasis, and size attributes', async () => {
    const el = document.createElement(FUSION_BADGE_TAG) as FusionBadge;
    el.tone = 'success';
    el.emphasis = 'strong';
    el.size = 'sm';
    el.textContent = 'Operational';
    document.body.append(el);
    await el.updateComplete;

    const span = el.shadowRoot?.querySelector('span');
    expect(el.getAttribute('tone')).toBe('success');
    expect(el.getAttribute('emphasis')).toBe('strong');
    expect(span?.dataset.tone).toBe('success');
    expect(span?.dataset.emphasis).toBe('strong');
    expect(span?.dataset.size).toBe('sm');
  });

  it('supports upstream circular badge props: color, size, position, value, icon, and disabled', async () => {
    const el = document.createElement(FUSION_BADGE_TAG) as FusionBadge;
    el.setAttribute('circular', '');
    el.setAttribute('color', 'success');
    el.setAttribute('size', 'large');
    el.setAttribute('position', 'bottom-left');
    el.setAttribute('value', 'F');
    document.body.append(el);
    await el.updateComplete;

    const container = el.shadowRoot?.querySelector('#container');
    expect(el.getAttribute('data-mode')).toBe('circular');
    expect(container?.getAttribute('data-mode')).toBe('circular');
    expect(el.shadowRoot?.querySelector('slot[name="value"]')?.textContent).toBe('F');

    el.removeAttribute('value');
    el.value = undefined;
    el.setAttribute('icon', 'car');
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('fusion-icon')?.getAttribute('name')).toBe('car');

    el.disabled = true;
    await el.updateComplete;
    expect(el.color).toBe('disabled');
  });
});
