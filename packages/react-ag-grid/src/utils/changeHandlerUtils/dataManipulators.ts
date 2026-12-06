import { AGGridDataStatus } from './constants.js';
import type { AGGridData, RowCompareFunc } from './types.js';

/**
 * Default compare function used to compare row values.
 * @returns `true` when the two values differ.
 */
export const defaultCompareFunc: RowCompareFunc = (value1, value2) => value1 !== value2;

/**
 * Checks whether any field in `dataRow.current` differs from `dataRow.initial`.
 */
export const checkForChanges = (dataRow: AGGridData, rowCompareFunc?: RowCompareFunc): boolean => {
  const compareFunction = rowCompareFunc ?? defaultCompareFunc;
  const keys = new Set([...Object.keys(dataRow.initial), ...Object.keys(dataRow.current)]);
  for (const key of keys) {
    if (compareFunction(dataRow.current[key], dataRow.initial[key])) {
      return true;
    }
  }
  return false;
};

/**
 * Wraps a raw row object with `initial`, `current`, `status`, and a live `hasChanged` getter.
 */
export const addInitialProps = <T extends Record<string, unknown>>(
  dataRow: T,
  status: AGGridDataStatus = AGGridDataStatus.FETCHED,
  rowCompareFunc?: RowCompareFunc,
): AGGridData<T> => ({
  initial: dataRow,
  current: { ...dataRow },
  status,
  get hasChanged() {
    return checkForChanges(this, rowCompareFunc);
  },
});
