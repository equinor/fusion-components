export type FilterFn<TData, TSelection> = (
  data: TData[],
  selection: TSelection,
  allData?: TData[],
) => TData[];

export interface Filter<TData = Record<string, unknown>, TSelection = unknown> {
  /** Unique identifier for this filter within the FilterProvider. */
  key: string;
  /** Human-readable label displayed in headers and selection chips. */
  title?: string;
  /** Pure predicate applying the current selection to a dataset. */
  filterFn: FilterFn<TData, TSelection>;
  /** Optional initial selection value. */
  initial?: TSelection;
  /** Optional custom comparator determining whether this filter has active changes. */
  hasChanged?: (selection: TSelection | undefined, initial: TSelection | undefined) => boolean;
}

export interface FilterOptionEntry {
  key: string;
  label?: string;
}

export type FilterOptionSelector<TData> = (
  item: TData,
) => FilterOptionEntry | FilterOptionEntry[] | null | undefined;

export interface CheckboxFilterOptionItem {
  key: string;
  label: string;
  count: number;
  totalCount: number;
  inactive: boolean;
}

export interface FilterContextValue<TData = Record<string, unknown>> {
  /** Original unfiltered dataset supplied to `FilterProvider`. */
  source: TData[];
  /** Filtered dataset after applying all active filters. */
  data: TData[];
  /** Map of currently registered filter definitions. */
  filters: Record<string, Filter<TData, unknown>>;
  /** Map of current selections keyed by filter key. */
  selections: Record<string, unknown>;
  /** Registers or updates a filter definition. */
  registerFilter: <TSelection>(filter: Filter<TData, TSelection>) => void;
  /** Removes a filter definition on unmount. */
  unregisterFilter: (key: string) => void;
  /** Replaces the selection value for a filter key. */
  setSelection: <TSelection>(key: string, value: TSelection) => void;
  /** Removes a single item from a Set selection, or clears the entire filter key. */
  removeSelection: (key: string, value?: string) => void;
  /** Clears all active filter selections. */
  clearSelections: () => void;
}
