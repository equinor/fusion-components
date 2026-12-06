import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  defineFusionSearchableDropdownProvider,
  type FusionSearchableDropdownProvider,
} from '../searchable-dropdown/fusion-searchable-dropdown-provider.js';
import {
  CONTEXT_CLEAR_EVENT,
  ContextClearEvent,
  type ContextResolver,
  type ContextResultItem,
  defineFusionContextSelector,
  FUSION_CONTEXT_SELECTOR_TAG,
  type FusionContextSelector,
} from './index.js';

defineFusionSearchableDropdownProvider();
defineFusionContextSelector();

const MOCK_ITEMS: ContextResultItem[] = [
  { id: 'js-p2', title: 'Johan Sverdrup Phase 2', subTitle: 'PDP Subsea · Stavanger' },
  { id: 'troll-a', title: 'Troll A Platform', subTitle: 'EPI Operations · Bergen' },
  { id: 'nl-ccs', title: 'Northern Lights CCS', subTitle: 'MMP Low Carbon · Oslo' },
];

function createResolver(): ContextResolver {
  return {
    initialResult: MOCK_ITEMS,
    searchQuery: (q: string) => {
      const term = q.trim().toLowerCase();
      return MOCK_ITEMS.filter(
        (item) =>
          item.title?.toLowerCase().includes(term) || item.subTitle?.toLowerCase().includes(term),
      );
    },
  };
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<fwc-context-selector>', () => {
  it('renders default placeholder and previewItem cleanly', async () => {
    const el = document.createElement(FUSION_CONTEXT_SELECTOR_TAG) as FusionContextSelector;
    document.body.append(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.title')?.textContent?.trim()).toBe('Select Context');
    expect(el.shadowRoot?.querySelector('[part="clear-button"]')).toBeNull();

    el.previewItem = MOCK_ITEMS[0];
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.title')?.textContent?.trim()).toBe(
      'Johan Sverdrup Phase 2',
    );
    expect(el.shadowRoot?.querySelector('.subtitle')?.textContent?.trim()).toBe(
      'PDP Subsea · Stavanger',
    );
    expect(el.shadowRoot?.querySelector('[part="clear-button"]')).not.toBeNull();
  });

  it('opens searchable dropdown with ancestor provider, selects an item, and clears with ctx-selector-clear', async () => {
    const provider = document.createElement(
      'fwc-searchable-dropdown-provider',
    ) as FusionSearchableDropdownProvider;
    provider.resolver = createResolver();

    const el = document.createElement(FUSION_CONTEXT_SELECTOR_TAG) as FusionContextSelector;
    provider.append(el);
    document.body.append(provider);
    await el.updateComplete;

    const onSelect = vi.fn();
    const onClear = vi.fn();
    el.addEventListener('select', onSelect);
    el.addEventListener(CONTEXT_CLEAR_EVENT, onClear);

    // Click trigger to open dropdown mode
    el.shadowRoot?.querySelector<HTMLButtonElement>('[part="trigger"]')?.click();
    await el.updateComplete;

    const sdd = el.shadowRoot?.querySelector('fwc-searchable-dropdown');
    expect(sdd).not.toBeNull();
    await sdd?.controller.search('troll');
    await sdd?.updateComplete;

    // Select the first filtered item via the list action event
    const list = sdd?.shadowRoot?.querySelector('fwc-list');
    list?.dispatchEvent(new CustomEvent('action', { detail: { index: 0 }, bubbles: true }));
    await el.updateComplete;

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0]?.[0].detail.selected[0]?.id).toBe('troll-a');
    expect(el.open).toBe(false);
    expect(el.shadowRoot?.querySelector('.title')?.textContent?.trim()).toBe('Troll A Platform');

    // Clear selection via clear button
    el.shadowRoot?.querySelector<HTMLButtonElement>('[part="clear-button"]')?.click();
    await el.updateComplete;

    expect(onClear).toHaveBeenCalledTimes(1);
    expect(el.shadowRoot?.querySelector('.title')?.textContent?.trim()).toBe('Select Context');
    expect(el.shadowRoot?.querySelector('[part="clear-button"]')).toBeNull();
  });

  it('clears active selection on external document ContextClearEvent without re-emitting', async () => {
    const el = document.createElement(FUSION_CONTEXT_SELECTOR_TAG) as FusionContextSelector;
    el.previewItem = MOCK_ITEMS[1];
    document.body.append(el);
    await el.updateComplete;

    const onClear = vi.fn();
    el.addEventListener(CONTEXT_CLEAR_EVENT, onClear);

    document.dispatchEvent(new ContextClearEvent({ date: Date.now() }));
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('.title')?.textContent?.trim()).toBe('Select Context');
    expect(onClear).not.toHaveBeenCalled();
  });
});
