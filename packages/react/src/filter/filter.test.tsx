import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import {
  CheckboxFilter,
  ClearFilterButton,
  FilterPanel,
  FilterProvider,
  SearchFilter,
  SelectionChips,
  useClearFilter,
  useFilterData,
  useFilterSelection,
} from './index.js';

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

interface AssetItem {
  id: string;
  name: string;
  status: 'Active' | 'Planned' | 'Maintenance';
  discipline: 'Subsea' | 'Operations' | 'Renewables';
}

const DATASET: AssetItem[] = [
  { id: '1', name: 'Johan Sverdrup Phase 2', status: 'Active', discipline: 'Subsea' },
  { id: '2', name: 'Troll A Electrification', status: 'Active', discipline: 'Operations' },
  { id: '3', name: 'Dogger Bank Wind Farm', status: 'Planned', discipline: 'Renewables' },
  { id: '4', name: 'Snøhvit Future', status: 'Maintenance', discipline: 'Operations' },
  { id: '5', name: 'Rosebank Development', status: 'Planned', discipline: 'Subsea' },
];

let cleanup: (() => void) | undefined;

afterEach(() => {
  cleanup?.();
  cleanup = undefined;
  document.body.innerHTML = '';
});

function FilteredList() {
  const data = useFilterData<AssetItem>();
  const statusSelection = useFilterSelection<Set<string>>('status');
  const { hasChanges } = useClearFilter();
  return (
    <div>
      <span data-testid="count">{data.length}</span>
      <span data-testid="names">{data.map((d) => d.name).join('|')}</span>
      <span data-testid="status-count">{statusSelection?.size ?? 0}</span>
      <span data-testid="has-changes">{String(hasChanges)}</span>
    </div>
  );
}

describe('Modernized Filter suite', () => {
  it('filters dataset via SearchFilter + CheckboxFilter, dismisses individual SelectionChips, and clears all', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    cleanup = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <FilterProvider data={DATASET}>
          <FilterPanel showBar showFilters showSelection>
            <CheckboxFilter<AssetItem> filterKey="status" title="Status" enableAll />
            <CheckboxFilter<AssetItem> filterKey="discipline" title="Discipline" />
          </FilterPanel>
          <FilteredList />
        </FilterProvider>,
      );
    });

    const getCount = () => container.querySelector('[data-testid="count"]')?.textContent;
    const getNames = () => container.querySelector('[data-testid="names"]')?.textContent;
    expect(getCount()).toBe('5');
    expect(container.querySelectorAll('fwc-chip').length).toBe(0);

    // 1. Toggle Status -> Active checkbox
    const activeCb = container.querySelector<HTMLElement>(
      '[data-filter-key="status"] [data-filter-option="Active"] fwc-checkbox',
    );
    expect(activeCb).not.toBeNull();
    await act(async () => {
      activeCb?.dispatchEvent(
        new CustomEvent('fusion-change', {
          detail: { checked: true, indeterminate: false, value: 'Active' },
          bubbles: true,
        }),
      );
    });
    expect(getCount()).toBe('2');
    expect(getNames()).toContain('Johan Sverdrup Phase 2');
    expect(getNames()).toContain('Troll A Electrification');
    expect(container.querySelectorAll('fwc-chip').length).toBe(1);

    // 2. Narrow further with SearchFilter
    const searchInput = container.querySelector<HTMLElement>(
      '[data-filter-key="search"] fwc-textinput',
    );
    expect(searchInput).not.toBeNull();
    await act(async () => {
      searchInput?.dispatchEvent(
        new CustomEvent('fusion-input', { detail: { value: 'Troll' }, bubbles: true }),
      );
    });
    expect(getCount()).toBe('1');
    expect(getNames()).toBe('Troll A Electrification');
    expect(container.querySelectorAll('fwc-chip').length).toBe(2);

    // 3. Dismiss the Search chip individually
    const chips = Array.from(container.querySelectorAll('fwc-chip'));
    const searchChip = chips.find((chip) => chip.textContent?.includes('Search: Troll'));
    expect(searchChip).toBeDefined();
    await act(async () => {
      searchChip?.dispatchEvent(
        new CustomEvent('fusion-remove', { detail: { value: 'search:Troll' }, bubbles: true }),
      );
    });
    expect(getCount()).toBe('2');
    expect(container.querySelectorAll('fwc-chip').length).toBe(1);

    // 4. Clear all via ClearFilterButton
    const clearBtn = container.querySelector<HTMLElement>('[data-filter-clear]');
    expect(clearBtn).not.toBeNull();
    await act(async () => {
      clearBtn?.dispatchEvent(
        new CustomEvent('fusion-click', { detail: { variant: 'ghost' }, bubbles: true }),
      );
    });
    expect(getCount()).toBe('5');
    expect(container.querySelectorAll('fwc-chip').length).toBe(0);
    expect(container.querySelector('[data-testid="has-changes"]')?.textContent).toBe('false');
  });

  it('supports Select all toggle and collapsing FilterPanel while preserving active filters', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    cleanup = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <FilterProvider data={DATASET}>
          <FilterPanel showBar showFilters showSelection>
            <CheckboxFilter<AssetItem> filterKey="discipline" title="Discipline" enableAll />
          </FilterPanel>
          <FilteredList />
        </FilterProvider>,
      );
    });

    // Click "Select all" checkbox
    const allCb = container.querySelector<HTMLElement>(
      '[data-filter-key="discipline"] [data-filter-option="all"] fwc-checkbox',
    );
    await act(async () => {
      allCb?.dispatchEvent(
        new CustomEvent('fusion-change', {
          detail: { checked: true, indeterminate: false, value: 'on' },
          bubbles: true,
        }),
      );
    });
    expect(container.querySelectorAll('fwc-chip').length).toBe(3);

    // Collapse the filter panel
    const toggleBtn = container.querySelector<HTMLElement>('[data-filter-toggle]');
    await act(async () => {
      toggleBtn?.dispatchEvent(new CustomEvent('fusion-click', { bubbles: true }));
    });
    expect(container.querySelector('[data-filter-facets]')?.getAttribute('data-open')).toBe(
      'false',
    );
    // Chips and registered filter state remain intact when collapsed
    expect(container.querySelectorAll('fwc-chip').length).toBe(3);
  });

  it('supports standalone SearchFilter, SelectionChips, and ClearFilterButton outside FilterPanel', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    cleanup = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <FilterProvider data={DATASET} initialSelection={{ q: 'Rosebank' }}>
          <SearchFilter<AssetItem> filterKey="q" title="Query" />
          <SelectionChips />
          <ClearFilterButton />
          <FilteredList />
        </FilterProvider>,
      );
    });

    expect(container.querySelector('[data-testid="count"]')?.textContent).toBe('1');
    expect(container.querySelectorAll('fwc-chip').length).toBe(1);
  });
});
