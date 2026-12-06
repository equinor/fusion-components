import * as React from 'react';
import { Checkbox } from '../checkbox/index.js';
import { FormField } from '../formfield/index.js';
import { useFilterContext } from './FilterProvider.js';
import { useFilter, useFilterData, useFilterSelection } from './hooks.js';
import type {
  CheckboxFilterOptionItem,
  Filter,
  FilterFn,
  FilterOptionEntry,
  FilterOptionSelector,
} from './types.js';

function resolvePath(item: unknown, path: string): unknown {
  if (!item || typeof item !== 'object') {
    return undefined;
  }
  return path.split('.').reduce<unknown>((acc, segment) => {
    if (acc && typeof acc === 'object' && segment in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[segment];
    }
    return undefined;
  }, item);
}

function toEntries<TData>(
  item: TData,
  selector: string | FilterOptionSelector<TData>,
): FilterOptionEntry[] {
  if (typeof selector === 'function') {
    const result = selector(item);
    if (!result) {
      return [];
    }
    return Array.isArray(result) ? result : [result];
  }
  const raw = resolvePath(item, selector);
  if (raw === undefined || raw === null || raw === '') {
    return [];
  }
  if (Array.isArray(raw)) {
    return raw
      .filter((v) => v !== undefined && v !== null && v !== '')
      .map((v) => ({ key: String(v), label: String(v) }));
  }
  const str = String(raw);
  return [{ key: str, label: str }];
}

const defaultSort = (a: CheckboxFilterOptionItem, b: CheckboxFilterOptionItem): number =>
  a.label.localeCompare(b.label);

export interface CheckboxFilterProps<TData = Record<string, unknown>> {
  /** Unique filter key registered in `<FilterProvider>`. */
  readonly filterKey: string;
  /** Visible facet group heading. */
  readonly title?: string;
  /** Property name (or dot path) or extractor function used to derive option keys/labels. Defaults to `filterKey`. */
  readonly selector?: Extract<keyof TData, string> | string | FilterOptionSelector<TData>;
  /** Render a "Select all" checkbox with indeterminate state and total count. */
  readonly enableAll?: boolean;
  /** Optional initial selected option keys. */
  readonly initial?: Set<string>;
  /** Optional custom filter predicate overriding the default set-membership check. */
  readonly filterFn?: FilterFn<TData, Set<string>>;
  /** Optional comparator for sorting rendered checkbox options. */
  readonly sortFn?: (a: CheckboxFilterOptionItem, b: CheckboxFilterOptionItem) => number;
  /** Hide options whose cross-filtered count is 0. */
  readonly hideEmpty?: boolean;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

/**
 * Multi-select facet filter with live cross-filtered counts, optional "Select all"
 * indeterminate checkbox, and EDS v2 Light & Dark semantic styling.
 */
export function CheckboxFilter<TData = Record<string, unknown>>({
  filterKey,
  title,
  selector = filterKey,
  enableAll = false,
  initial,
  filterFn,
  sortFn = defaultSort,
  hideEmpty = false,
  className,
  style,
}: CheckboxFilterProps<TData>): React.ReactElement {
  const { source } = useFilterContext<TData>();
  const excludeSelf = React.useMemo(() => [filterKey], [filterKey]);
  const crossFiltered = useFilterData<TData>({ exclude: excludeSelf });

  const resolvedFilterFn = React.useMemo<FilterFn<TData, Set<string>>>(() => {
    if (filterFn) {
      return filterFn;
    }
    return (items, selected) => {
      if (!selected || selected.size === 0) {
        return items;
      }
      return items.filter((item) =>
        toEntries(item, selector).some((entry) => selected.has(entry.key)),
      );
    };
  }, [filterFn, selector]);

  const filter = React.useMemo<Filter<TData, Set<string>>>(
    () => ({
      key: filterKey,
      title: title ?? filterKey,
      initial,
      filterFn: resolvedFilterFn,
      hasChanged: (sel) => Boolean(sel && sel.size > 0),
    }),
    [filterKey, title, initial, resolvedFilterFn],
  );

  const setSelection = useFilter(filter);
  const selected = useFilterSelection<Set<string>>(filterKey);
  const selectedSet = React.useMemo(() => selected ?? new Set<string>(), [selected]);

  const options = React.useMemo<CheckboxFilterOptionItem[]>(() => {
    const totals = new Map<string, { label: string; totalCount: number; count: number }>();
    for (const item of source) {
      const seen = new Set<string>();
      for (const entry of toEntries(item, selector)) {
        if (seen.has(entry.key)) continue;
        seen.add(entry.key);
        const existing = totals.get(entry.key);
        if (existing) {
          existing.totalCount += 1;
        } else {
          totals.set(entry.key, {
            label: entry.label ?? entry.key,
            totalCount: 1,
            count: 0,
          });
        }
      }
    }

    for (const item of crossFiltered) {
      const seen = new Set<string>();
      for (const entry of toEntries(item, selector)) {
        if (seen.has(entry.key)) continue;
        seen.add(entry.key);
        const existing = totals.get(entry.key);
        if (existing) {
          existing.count += 1;
        }
      }
    }

    const list: CheckboxFilterOptionItem[] = [];
    for (const [key, meta] of totals.entries()) {
      const inactive = meta.count === 0 && !selectedSet.has(key);
      if (hideEmpty && inactive) {
        continue;
      }
      list.push({
        key,
        label: meta.label,
        count: meta.count,
        totalCount: meta.totalCount,
        inactive,
      });
    }

    return list.sort(sortFn);
  }, [source, crossFiltered, selector, selectedSet, hideEmpty, sortFn]);

  const optionKeys = React.useMemo(() => options.map((opt) => opt.key), [options]);
  const allChecked = optionKeys.length > 0 && optionKeys.every((key) => selectedSet.has(key));
  const isIndeterminate = selectedSet.size > 0 && !allChecked;

  const toggleOption = React.useCallback(
    (key: string, checked: boolean) => {
      const next = new Set(selectedSet);
      if (checked) {
        next.add(key);
      } else {
        next.delete(key);
      }
      setSelection(next);
    },
    [selectedSet, setSelection],
  );

  const toggleAll = React.useCallback(
    (checked: boolean) => {
      setSelection(checked ? new Set(optionKeys) : new Set<string>());
    },
    [optionKeys, setSelection],
  );

  return (
    <div
      className={className}
      data-filter-key={filterKey}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--eds-spacing-vertical-3xs, 0.25rem)',
        minWidth: '180px',
        color: 'var(--eds-color-text-neutral-strong, #3d3d3d)',
        ...style,
      }}
    >
      {title && (
        <div
          style={{
            fontSize: '0.8125rem',
            fontWeight: 600,
            letterSpacing: '0.01em',
            color: 'var(--eds-color-text-neutral-strong, #3d3d3d)',
            paddingBottom: 'var(--eds-spacing-vertical-3xs, 0.25rem)',
            borderBottom: '1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)',
          }}
        >
          {title}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '2px',
          maxHeight: '220px',
          overflowY: 'auto',
          paddingRight: '2px',
        }}
      >
        {enableAll && (
          <div
            data-filter-option="all"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--eds-spacing-horizontal-xs, 0.5rem)',
              paddingBlock: '2px',
            }}
          >
            <FormField label="Select all" nowrap style={{ flex: '1 1 auto', minWidth: 0 }}>
              <Checkbox
                name={`${filterKey}-all`}
                checked={allChecked}
                indeterminate={isIndeterminate}
                reducedTouchTarget
                onFusionChange={(e) => toggleAll(e.detail.checked)}
              />
            </FormField>
            <span
              style={{
                fontSize: '0.75rem',
                fontVariantNumeric: 'tabular-nums',
                color: 'var(--eds-color-text-neutral-subtle, #6f6f6f)',
                flex: '0 0 auto',
              }}
            >
              {crossFiltered.length}
            </span>
          </div>
        )}

        {options.map((opt) => {
          const checked = selectedSet.has(opt.key);
          return (
            <div
              key={opt.key}
              data-filter-option={opt.key}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 'var(--eds-spacing-horizontal-xs, 0.5rem)',
                paddingBlock: '2px',
                opacity: opt.inactive ? 0.5 : 1,
              }}
            >
              <FormField label={opt.label} nowrap style={{ flex: '1 1 auto', minWidth: 0 }}>
                <Checkbox
                  name={opt.key}
                  value={opt.key}
                  checked={checked}
                  reducedTouchTarget
                  onFusionChange={(e) => toggleOption(opt.key, e.detail.checked)}
                />
              </FormField>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontVariantNumeric: 'tabular-nums',
                  color: 'var(--eds-color-text-neutral-subtle, #6f6f6f)',
                  flex: '0 0 auto',
                }}
              >
                {opt.count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
