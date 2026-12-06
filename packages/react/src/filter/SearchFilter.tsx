import * as React from 'react';
import { TextInput } from '../textinput/index.js';
import { useFilter, useFilterSelection } from './hooks.js';
import type { Filter, FilterFn } from './types.js';

function stringifyValues(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
    return String(value);
  }
  if (Array.isArray(value)) {
    return value.map(stringifyValues).join(' ');
  }
  if (typeof value === 'object') {
    return Object.values(value as Record<string, unknown>)
      .map(stringifyValues)
      .join(' ');
  }
  return '';
}

function defaultSearchMatcher<TData>(data: TData[], query: string): TData[] {
  const term = query.trim().toLowerCase();
  if (!term) {
    return data;
  }
  return data.filter((item) => stringifyValues(item).toLowerCase().includes(term));
}

export interface SearchFilterProps<TData = Record<string, unknown>> {
  /** Unique filter key registered in `<FilterProvider>`. */
  readonly filterKey: string;
  /** Label shown in selection chips (defaults to `label` or `'Search'`). */
  readonly title?: string;
  /** Optional visible field label. */
  readonly label?: string;
  /** Placeholder text for the search input. */
  readonly placeholder?: string;
  /** Optional initial search string. */
  readonly initial?: string;
  /** Custom matcher function; defaults to case-insensitive substring search across fields. */
  readonly filterFn?: FilterFn<TData, string>;
  /** Disabled state. */
  readonly disabled?: boolean;
  /** Input visual style. */
  readonly variant?: 'filled' | 'outlined';
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

/**
 * Live text search filter backed by `<fwc-textinput>` and EDS v2 tokens.
 */
export function SearchFilter<TData = Record<string, unknown>>({
  filterKey,
  title,
  label,
  placeholder = 'Search...',
  initial = '',
  filterFn,
  disabled = false,
  variant = 'outlined',
  className,
  style,
}: SearchFilterProps<TData>): React.ReactElement {
  const matcher = filterFn ?? defaultSearchMatcher;

  const filter = React.useMemo<Filter<TData, string>>(
    () => ({
      key: filterKey,
      title: title ?? label ?? 'Search',
      initial,
      filterFn: matcher,
      hasChanged: (selection) => Boolean(selection && selection.trim().length > 0),
    }),
    [filterKey, title, label, initial, matcher],
  );

  const setSelection = useFilter(filter);
  const currentValue = useFilterSelection<string>(filterKey) ?? '';

  return (
    <div
      className={className}
      data-filter-key={filterKey}
      style={{ display: 'flex', flexDirection: 'column', minWidth: '200px', ...style }}
    >
      <TextInput
        type="search"
        icon="search"
        dense
        variant={variant}
        label={label}
        placeholder={placeholder}
        disabled={disabled}
        value={currentValue}
        onFusionInput={(e) => setSelection(e.detail.value)}
        style={{ width: '100%' }}
      />
    </div>
  );
}
