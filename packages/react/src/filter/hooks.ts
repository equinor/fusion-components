import * as React from 'react';
import { applyFilters, isSelectionActive, useFilterContext } from './FilterProvider.js';
import type { Filter } from './types.js';

/**
 * Registers a filter in the nearest `<FilterProvider>` and returns a setter
 * for updating that filter's selection.
 */
export function useFilter<TData = Record<string, unknown>, TSelection = unknown>(
  filter: Filter<TData, TSelection>,
): (value: TSelection) => void {
  const { registerFilter, unregisterFilter, setSelection } = useFilterContext<TData>();
  const { key } = filter;

  React.useLayoutEffect(() => {
    registerFilter(filter);
  }, [registerFilter, filter]);

  React.useLayoutEffect(() => {
    return () => {
      unregisterFilter(key);
    };
  }, [unregisterFilter, key]);

  return React.useCallback(
    (value: TSelection) => {
      setSelection(key, value);
    },
    [setSelection, key],
  );
}

export interface UseFilterDataOptions {
  /** Filter keys to exclude when computing the filtered dataset (useful for faceted counts). */
  exclude?: readonly string[];
}

/**
 * Returns the live filtered dataset from `<FilterProvider>`.
 * Pass `{ exclude: ['status'] }` to inspect the dataset filtered by all *other* facets.
 */
export function useFilterData<TData = Record<string, unknown>>(
  options?: UseFilterDataOptions,
): TData[] {
  const { source, data, filters, selections } = useFilterContext<TData>();
  const excludeKey = options?.exclude?.join('\0') ?? '';

  return React.useMemo(() => {
    if (!excludeKey) {
      return data;
    }
    return applyFilters(source, filters, selections, options?.exclude);
  }, [data, excludeKey, filters, options?.exclude, selections, source]);
}

/**
 * Returns the current selection value for `filterKey`.
 */
export function useFilterSelection<TSelection = unknown>(
  filterKey: string,
): TSelection | undefined {
  const { selections } = useFilterContext();
  return selections[filterKey] as TSelection | undefined;
}

export interface UseClearFilterResult {
  /** Clears all active filter selections. */
  clear: () => void;
  /** True when at least one filter has an active selection. */
  hasChanges: boolean;
  /** Map of active filter keys to their current selections. */
  changed: Record<string, unknown>;
}

/**
 * Returns a `clear` action and live change summary across all registered filters.
 */
export function useClearFilter(): UseClearFilterResult {
  const { filters, selections, clearSelections } = useFilterContext();

  const changed = React.useMemo(() => {
    const active: Record<string, unknown> = {};
    for (const filter of Object.values(filters)) {
      const selection = selections[filter.key];
      const isChanged = filter.hasChanged
        ? filter.hasChanged(selection, filter.initial)
        : isSelectionActive(selection);
      if (isChanged) {
        active[filter.key] = selection;
      }
    }
    return active;
  }, [filters, selections]);

  const hasChanges = Object.keys(changed).length > 0;

  return {
    clear: clearSelections,
    hasChanges,
    changed,
  };
}
