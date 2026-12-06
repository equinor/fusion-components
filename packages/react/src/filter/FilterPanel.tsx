import * as React from 'react';
import { Button } from '../button/index.js';
import { Checkbox } from '../checkbox/index.js';
import { Divider } from '../divider/index.js';
import { FormField } from '../formfield/index.js';
import { Popover } from '../popover/index.js';
import { ClearFilterButton } from './ClearFilterButton.js';
import { FilterContainer } from './FilterContainer.js';
import { SearchFilter } from './SearchFilter.js';
import { SelectionChips } from './SelectionChips.js';
import type { FilterFn } from './types.js';

interface FilterChildProps {
  filterKey?: string;
  title?: string;
}

export interface FilterPanelProps<TData = Record<string, unknown>>
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Show the top toolbar with search, clear action, and collapse toggle. */
  readonly showBar?: boolean;
  /** Show a popover selector allowing users to toggle visible facet columns. */
  readonly showSelector?: boolean;
  /** Initial expanded/collapsed state of the facet panel. */
  readonly showFilters?: boolean;
  /**
   * Show active selection chips (`true` always when selections exist, `'collapsed'` only when panel is collapsed, `false` to hide).
   */
  readonly showSelection?: boolean | 'collapsed';
  /** Optional initial list of visible facet `filterKey` values (defaults to all children). */
  readonly selectedFilters?: string[];
  /** Filter key used by the built-in toolbar `SearchFilter` (defaults to `'search'`). */
  readonly searchKey?: string;
  /** Placeholder text for the built-in toolbar `SearchFilter`. */
  readonly searchPlaceholder?: string;
  /** Custom search matcher for the built-in toolbar `SearchFilter`. */
  readonly searchFn?: FilterFn<TData, string>;
}

/**
 * Collapsible multi-facet filter panel combining a toolbar (`SearchFilter`,
 * `ClearFilterButton`, optional facet selector `Popover`, and show/hide toggle),
 * a `FilterContainer` of child facet filters, and dismissible `SelectionChips`.
 */
export function FilterPanel<TData = Record<string, unknown>>({
  showBar = true,
  showSelector = false,
  showFilters = true,
  showSelection = true,
  selectedFilters,
  searchKey = 'search',
  searchPlaceholder = 'Search...',
  searchFn,
  className,
  style,
  children,
  ...rest
}: FilterPanelProps<TData>): React.ReactElement {
  const [filtersOpen, setFiltersOpen] = React.useState(showFilters);
  const [selectorOpen, setSelectorOpen] = React.useState(false);

  React.useEffect(() => {
    setFiltersOpen(showFilters);
  }, [showFilters]);

  const filterChildren = React.useMemo(() => {
    const items: Array<{ key: string; title: string; element: React.ReactElement }> = [];
    React.Children.forEach(children, (child) => {
      if (React.isValidElement<FilterChildProps>(child) && child.props.filterKey) {
        items.push({
          key: child.props.filterKey,
          title: child.props.title ?? child.props.filterKey,
          element: child,
        });
      }
    });
    return items;
  }, [children]);

  const [visibleKeys, setVisibleKeys] = React.useState<Set<string>>(
    () => new Set(selectedFilters ?? filterChildren.map((c) => c.key)),
  );

  // Ensure newly added child filters become visible if no explicit selectedFilters subset was passed.
  React.useEffect(() => {
    if (selectedFilters) {
      setVisibleKeys(new Set(selectedFilters));
      return;
    }
    setVisibleKeys((prev) => {
      const next = new Set(prev);
      let changed = false;
      for (const child of filterChildren) {
        if (!next.has(child.key)) {
          next.add(child.key);
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [filterChildren, selectedFilters]);

  const toggleFacetVisibility = React.useCallback((key: string, visible: boolean) => {
    setVisibleKeys((prev) => {
      const next = new Set(prev);
      if (visible) {
        next.add(key);
      } else {
        next.delete(key);
      }
      return next;
    });
  }, []);

  const visibleElements = React.useMemo(
    () => filterChildren.filter((item) => visibleKeys.has(item.key)).map((item) => item.element),
    [filterChildren, visibleKeys],
  );

  const shouldShowChips = showSelection === true || (showSelection === 'collapsed' && !filtersOpen);

  return (
    <div
      {...rest}
      className={className}
      data-filter-panel=""
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--eds-spacing-vertical-sm, 0.75rem)',
        padding: 'var(--eds-spacing-inset-md-vertical-squared, 1rem)',
        borderRadius: 'var(--eds-spacing-border-radius-rounded, 0.5rem)',
        border: '1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)',
        backgroundColor: 'var(--eds-color-bg-neutral-surface, #ffffff)',
        color: 'var(--eds-color-text-neutral-strong, #3d3d3d)',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {showBar && (
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 'var(--eds-spacing-horizontal-sm, 0.75rem)',
          }}
        >
          <SearchFilter<TData>
            filterKey={searchKey}
            title="Search"
            placeholder={searchPlaceholder}
            filterFn={searchFn}
            style={{ flex: '1 1 220px', maxWidth: '340px' }}
          />
          <div
            style={{
              marginLeft: 'auto',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 'var(--eds-spacing-horizontal-xs, 0.5rem)',
            }}
          >
            <ClearFilterButton />
            {showSelector && filterChildren.length > 0 && (
              <Popover
                placement="bottom-end"
                show={selectorOpen}
                onClose={() => setSelectorOpen(false)}
              >
                <Button
                  variant="outlined"
                  size="sm"
                  icon="filter_alt"
                  onFusionClick={() => setSelectorOpen((open) => !open)}
                >
                  Facets
                </Button>
                <div
                  slot="popover"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    minWidth: '170px',
                  }}
                >
                  {filterChildren.map((item) => (
                    <FormField key={item.key} label={item.title} nowrap>
                      <Checkbox
                        checked={visibleKeys.has(item.key)}
                        reducedTouchTarget
                        onFusionChange={(e) => toggleFacetVisibility(item.key, e.detail.checked)}
                      />
                    </FormField>
                  ))}
                </div>
              </Popover>
            )}
            {filterChildren.length > 0 && (
              <Button
                variant="outlined"
                size="sm"
                icon={filtersOpen ? 'chevron_up' : 'chevron_down'}
                trailingIcon
                data-filter-toggle=""
                onFusionClick={() => setFiltersOpen((prev) => !prev)}
              >
                {filtersOpen ? 'Hide filters' : 'Show filters'}
              </Button>
            )}
          </div>
        </div>
      )}

      {shouldShowChips && <SelectionChips />}

      {filterChildren.length > 0 && (
        <div
          data-filter-facets=""
          data-open={filtersOpen ? 'true' : 'false'}
          style={{
            display: filtersOpen ? 'flex' : 'none',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
        >
          {showBar && <Divider color="subtle" spacing="small" />}
          <div
            style={{
              padding: 'var(--eds-spacing-inset-sm-vertical-squared, 0.75rem)',
              borderRadius: 'var(--eds-spacing-border-radius-rounded, 0.25rem)',
              backgroundColor: 'var(--eds-color-bg-neutral-canvas, #f7f7f7)',
            }}
          >
            <FilterContainer>{visibleElements}</FilterContainer>
          </div>
        </div>
      )}
    </div>
  );
}
