/**
 * Creates an AG Grid column comparator that sorts person cell values via a string accessor.
 */
export const personSortComparator =
  <T>(accessor: (data: T) => string | undefined) =>
  (valueA: T | null | undefined, valueB: T | null | undefined): number => {
    const a = valueA !== undefined && valueA !== null ? accessor(valueA) : undefined;
    const b = valueB !== undefined && valueB !== null ? accessor(valueB) : undefined;
    if (!a && !b) {
      return 0;
    }
    if (!a) {
      return -1;
    }
    if (!b) {
      return 1;
    }
    return a.localeCompare(b);
  };

export const personSort = personSortComparator;

export default personSortComparator;
