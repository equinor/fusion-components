import * as React from 'react';
import type { Filter, FilterContextValue } from './types.js';

interface FilterState<TData> {
  filters: Record<string, Filter<TData, unknown>>;
  selections: Record<string, unknown>;
}

type FilterAction<TData> =
  | { type: 'REGISTER_FILTER'; filter: Filter<TData, unknown> }
  | { type: 'UNREGISTER_FILTER'; key: string }
  | { type: 'SET_SELECTION'; key: string; value: unknown }
  | { type: 'REMOVE_SELECTION'; key: string; value?: string }
  | { type: 'CLEAR_SELECTIONS' };

export function isSelectionActive(selection: unknown): boolean {
  if (selection === undefined || selection === null) {
    return false;
  }
  if (typeof selection === 'string') {
    return selection.trim().length > 0;
  }
  if (selection instanceof Set) {
    return selection.size > 0;
  }
  if (Array.isArray(selection)) {
    return selection.length > 0;
  }
  return Boolean(selection);
}

export function applyFilters<TData>(
  source: TData[],
  filters: Record<string, Filter<TData, unknown>>,
  selections: Record<string, unknown>,
  exclude?: readonly string[],
): TData[] {
  let result = source;
  for (const filter of Object.values(filters)) {
    if (exclude?.includes(filter.key)) {
      continue;
    }
    const selection = selections[filter.key];
    if (selection !== undefined) {
      result = filter.filterFn(result, selection, source);
    }
  }
  return result;
}

function filterReducer<TData>(
  state: FilterState<TData>,
  action: FilterAction<TData>,
): FilterState<TData> {
  switch (action.type) {
    case 'REGISTER_FILTER': {
      const { filter } = action;
      const existing = state.filters[filter.key];
      const sameFilter =
        existing &&
        existing.title === filter.title &&
        existing.filterFn === filter.filterFn &&
        existing.initial === filter.initial &&
        existing.hasChanged === filter.hasChanged;
      const hasExistingSelection = Object.hasOwn(state.selections, filter.key);

      if (sameFilter && (hasExistingSelection || filter.initial === undefined)) {
        return state;
      }

      const nextSelections =
        !hasExistingSelection && filter.initial !== undefined
          ? { ...state.selections, [filter.key]: filter.initial }
          : state.selections;

      return {
        filters: sameFilter ? state.filters : { ...state.filters, [filter.key]: filter },
        selections: nextSelections,
      };
    }

    case 'UNREGISTER_FILTER': {
      if (!Object.hasOwn(state.filters, action.key)) {
        return state;
      }
      const nextFilters = { ...state.filters };
      delete nextFilters[action.key];
      return { ...state, filters: nextFilters };
    }

    case 'SET_SELECTION': {
      if (Object.is(state.selections[action.key], action.value)) {
        return state;
      }
      return {
        ...state,
        selections: {
          ...state.selections,
          [action.key]: action.value,
        },
      };
    }

    case 'REMOVE_SELECTION': {
      const current = state.selections[action.key];
      if (current === undefined) {
        return state;
      }
      if (action.value !== undefined && current instanceof Set) {
        const nextSet = new Set(current);
        nextSet.delete(action.value);
        return {
          ...state,
          selections: {
            ...state.selections,
            [action.key]: nextSet,
          },
        };
      }
      const nextSelections = { ...state.selections };
      if (typeof current === 'string') {
        nextSelections[action.key] = '';
      } else if (current instanceof Set) {
        nextSelections[action.key] = new Set<string>();
      } else {
        delete nextSelections[action.key];
      }
      return { ...state, selections: nextSelections };
    }

    case 'CLEAR_SELECTIONS': {
      const nextSelections: Record<string, unknown> = {};
      for (const [key, value] of Object.entries(state.selections)) {
        if (typeof value === 'string') {
          nextSelections[key] = '';
        } else if (value instanceof Set) {
          nextSelections[key] = new Set<string>();
        }
      }
      return { ...state, selections: nextSelections };
    }

    default:
      return state;
  }
}

// React Context stores erased generic state and is narrowed via useFilterContext<TData>().
const FilterContext = React.createContext<FilterContextValue<unknown> | null>(null);

export function useFilterContext<TData = Record<string, unknown>>(): FilterContextValue<TData> {
  const ctx = React.useContext(FilterContext);
  if (!ctx) {
    throw new Error('useFilterContext must be used within a <FilterProvider>.');
  }
  return ctx as FilterContextValue<TData>;
}

export interface FilterProviderProps<
  TData = Record<string, unknown>,
  TSelections extends Record<string, unknown> = Record<string, unknown>,
> {
  /** Source dataset to filter. */
  data: TData[];
  /** Optional initial selections keyed by filter key. */
  initialSelection?: Partial<TSelections>;
  /** Optional pre-registered filter definitions. */
  initialFilters?: Record<string, Filter<TData, unknown>>;
  children?: React.ReactNode;
}

/**
 * State provider coordinating multi-facet filtering across `SearchFilter`,
 * `CheckboxFilter`, `SelectionChips`, `ClearFilterButton`, and filter hooks.
 */
export function FilterProvider<
  TData = Record<string, unknown>,
  TSelections extends Record<string, unknown> = Record<string, unknown>,
>({
  data,
  initialSelection,
  initialFilters,
  children,
}: FilterProviderProps<TData, TSelections>): React.ReactElement {
  const [state, dispatch] = React.useReducer(filterReducer<TData>, undefined, () => ({
    filters: { ...(initialFilters ?? {}) },
    selections: { ...(initialSelection ?? {}) },
  }));

  const registerFilter = React.useCallback(<TSelection,>(filter: Filter<TData, TSelection>) => {
    dispatch({
      type: 'REGISTER_FILTER',
      filter: filter as Filter<TData, unknown>,
    });
  }, []);

  const unregisterFilter = React.useCallback((key: string) => {
    dispatch({ type: 'UNREGISTER_FILTER', key });
  }, []);

  const setSelection = React.useCallback(<TSelection,>(key: string, value: TSelection) => {
    dispatch({ type: 'SET_SELECTION', key, value });
  }, []);

  const removeSelection = React.useCallback((key: string, value?: string) => {
    dispatch({ type: 'REMOVE_SELECTION', key, value });
  }, []);

  const clearSelections = React.useCallback(() => {
    dispatch({ type: 'CLEAR_SELECTIONS' });
  }, []);

  const filteredData = React.useMemo(
    () => applyFilters(data, state.filters, state.selections),
    [data, state.filters, state.selections],
  );

  const contextValue = React.useMemo<FilterContextValue<TData>>(
    () => ({
      source: data,
      data: filteredData,
      filters: state.filters,
      selections: state.selections,
      registerFilter,
      unregisterFilter,
      setSelection,
      removeSelection,
      clearSelections,
    }),
    [
      data,
      filteredData,
      state.filters,
      state.selections,
      registerFilter,
      unregisterFilter,
      setSelection,
      removeSelection,
      clearSelections,
    ],
  );

  return (
    <FilterContext.Provider value={contextValue as FilterContextValue<unknown>}>
      {children}
    </FilterContext.Provider>
  );
}
