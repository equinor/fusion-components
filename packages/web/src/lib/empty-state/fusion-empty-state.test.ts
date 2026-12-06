import { afterEach, describe, expect, it } from 'vitest';
import { FUSION_EMPTY_STATE_TAG, type FusionEmptyState } from './index.js';

describe('fwc-empty-state', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders heading, description, and icon prop cleanly', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_EMPTY_STATE_TAG) as FusionEmptyState;
    el.heading = 'No matching wells';
    el.description = 'Try clearing your active filters or widening the date range.';
    el.icon = 'search';
    document.body.append(el);
    await el.updateComplete;

    const container = el.shadowRoot?.querySelector('.container');
    expect(container?.getAttribute('data-variant')).toBe('neutral');
    expect(container?.getAttribute('role')).toBe('status');
    expect(el.shadowRoot?.querySelector('.heading')?.textContent).toBe('No matching wells');
    expect(el.shadowRoot?.querySelector('.description')?.textContent).toContain(
      'Try clearing your active filters',
    );
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe('search');
    expect(el.shadowRoot?.querySelector('.icon-wrap')?.hasAttribute('hidden')).toBe(false);
    expect(el.shadowRoot?.querySelector('.actions')?.hasAttribute('hidden')).toBe(true);
  });

  it('applies semantic default icons, danger alert role, and compact mode', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_EMPTY_STATE_TAG) as FusionEmptyState;
    el.heading = 'Failed to load data';
    el.variant = 'danger';
    el.compact = true;
    document.body.append(el);
    await el.updateComplete;

    const container = el.shadowRoot?.querySelector('.container');
    expect(container?.getAttribute('data-variant')).toBe('danger');
    expect(container?.hasAttribute('data-compact')).toBe(true);
    expect(container?.getAttribute('role')).toBe('alert');
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe('error_outlined');

    el.variant = 'warning';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe('warning_outlined');

    el.variant = 'info';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe('info_circle');
  });

  it('reveals icon, default body, and actions slots when populated', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_EMPTY_STATE_TAG) as FusionEmptyState;
    el.heading = 'Empty workspace';
    el.innerHTML =
      '<span slot="icon">Custom</span><p>Extra details here.</p><button slot="actions" type="button">Create item</button>';
    document.body.append(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.icon-wrap')?.hasAttribute('hidden')).toBe(false);
    expect(el.shadowRoot?.querySelector('.body')?.hasAttribute('hidden')).toBe(false);
    expect(el.shadowRoot?.querySelector('.actions')?.hasAttribute('hidden')).toBe(false);
  });
});
