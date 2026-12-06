import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  ContextClearEvent,
  ContextProvider,
  type ContextResolver,
  type ContextResultItem,
  ContextSearch,
  ContextSelector,
} from './index.js';

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ASSETS: ContextResultItem[] = [
  { id: 'js', title: 'Johan Sverdrup Phase 2', subTitle: 'PDP Subsea · Stavanger' },
  { id: 'troll', title: 'Troll A Platform', subTitle: 'EPI Operations · Bergen' },
  { id: 'dogger', title: 'Dogger Bank Wind Farm', subTitle: 'REN Offshore · UK' },
];

function makeResolver(): ContextResolver {
  return {
    initialResult: ASSETS,
    searchQuery: async (query: string) => {
      const q = query.trim().toLowerCase();
      return ASSETS.filter(
        (item) => item.title?.toLowerCase().includes(q) || item.subTitle?.toLowerCase().includes(q),
      );
    },
  };
}

let cleanup: (() => void) | undefined;

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.innerHTML = '';
});

describe('React ContextSelector suite', () => {
  it('renders ContextProvider + ContextSearch, selects an asset, and fires onClearContext', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    cleanup = () => act(() => root.unmount());

    const onSelect = vi.fn();
    const onClearContext = vi.fn();

    await act(async () => {
      root.render(
        <ContextProvider resolver={makeResolver()}>
          <ContextSearch
            previewItem={ASSETS[0]}
            onSelect={onSelect}
            onClearContext={onClearContext}
          />
        </ContextProvider>,
      );
    });

    const el = container.querySelector('fwc-context-selector');
    expect(el).not.toBeNull();
    await el?.updateComplete;
    expect(el?.shadowRoot?.querySelector('.title')?.textContent?.trim()).toBe(
      'Johan Sverdrup Phase 2',
    );

    // Clear context via clear button
    await act(async () => {
      el?.shadowRoot?.querySelector<HTMLButtonElement>('[part="clear-button"]')?.click();
      await el?.updateComplete;
    });
    expect(onClearContext).toHaveBeenCalledTimes(1);
    expect(onClearContext.mock.calls[0]?.[0]).toBeInstanceOf(ContextClearEvent);
    expect(el?.shadowRoot?.querySelector('.title')?.textContent?.trim()).toBe('Select Context');
  });

  it('renders ContextSelector directly inside ContextProvider', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    cleanup = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <ContextProvider resolver={makeResolver()}>
          <ContextSelector placeholder="Find Equinor context" />
        </ContextProvider>,
      );
    });

    const sdd = container.querySelector('fwc-searchable-dropdown');
    expect(sdd).not.toBeNull();
    await sdd?.updateComplete;
    expect(sdd?.placeholder).toBe('Find Equinor context');
  });
});
