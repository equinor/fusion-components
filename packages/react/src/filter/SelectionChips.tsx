import * as React from 'react';
import {
  Chip,
  type FusionChipColor,
  type FusionChipSize,
  type FusionChipVariant,
} from '../chip/index.js';
import { useFilterContext } from './FilterProvider.js';

interface SelectionChipEntry {
  id: string;
  filterKey: string;
  filterTitle: string;
  value?: string;
  label: string;
}

export interface SelectionChipsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Visual variant for rendered `<fwc-chip>` items. */
  readonly variant?: FusionChipVariant;
  /** Semantic EDS color for rendered chips. */
  readonly color?: FusionChipColor;
  /** Chip size. */
  readonly size?: FusionChipSize;
  /** Upstream-compatible chip styling shorthand. */
  readonly chips?: { variant?: FusionChipVariant; color?: FusionChipColor; size?: FusionChipSize };
  /**
   * `'value'` renders one removable chip per active value (default).
   * `'group'` renders one chip per active filter group with its count.
   */
  readonly mode?: 'value' | 'group';
}

function extractValues(selection: unknown): string[] {
  if (selection === undefined || selection === null) {
    return [];
  }
  if (typeof selection === 'string') {
    const trimmed = selection.trim();
    return trimmed ? [trimmed] : [];
  }
  if (selection instanceof Set) {
    return Array.from(selection, (v) => String(v));
  }
  if (Array.isArray(selection)) {
    return selection.map((v) => String(v));
  }
  return [];
}

/**
 * Displays active filter selections as individually dismissible `<fwc-chip>` elements.
 */
export function SelectionChips({
  variant,
  color,
  size,
  chips,
  mode = 'value',
  className,
  style,
  ...rest
}: SelectionChipsProps): React.ReactElement | null {
  const { filters, selections, removeSelection } = useFilterContext();

  const resolvedVariant = variant ?? chips?.variant ?? 'outlined';
  const resolvedColor = color ?? chips?.color ?? 'primary';
  const resolvedSize = size ?? chips?.size ?? 'medium';

  const entries = React.useMemo<SelectionChipEntry[]>(() => {
    const list: SelectionChipEntry[] = [];
    for (const filter of Object.values(filters)) {
      const values = extractValues(selections[filter.key]);
      if (values.length === 0) {
        continue;
      }
      const filterTitle = filter.title ?? filter.key;
      if (mode === 'group') {
        list.push({
          id: filter.key,
          filterKey: filter.key,
          filterTitle,
          label: `${filterTitle} (${values.length})`,
        });
      } else {
        for (const val of values) {
          list.push({
            id: `${filter.key}:${val}`,
            filterKey: filter.key,
            filterTitle,
            value: typeof selections[filter.key] === 'string' ? undefined : val,
            label: `${filterTitle}: ${val}`,
          });
        }
      }
    }
    return list;
  }, [filters, selections, mode]);

  if (entries.length === 0) {
    return null;
  }

  return (
    <div
      {...rest}
      className={className}
      data-filter-selection-chips=""
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 'var(--eds-spacing-horizontal-xs, 0.5rem)',
        ...style,
      }}
    >
      {entries.map((entry) => (
        <Chip
          key={entry.id}
          value={entry.id}
          removable
          variant={resolvedVariant}
          color={resolvedColor}
          size={resolvedSize}
          onFusionRemove={() => removeSelection(entry.filterKey, entry.value)}
        >
          {entry.label}
        </Chip>
      ))}
    </div>
  );
}
