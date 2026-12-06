import type { ColDef } from 'ag-grid-community';
import { PersonCellRender } from './PersonCellRender.js';
import { personSortComparator } from './personSort.js';
import type { AgGridPersonCellProps } from './types.js';

/**
 * Builds an AG Grid column definition configured with `<PersonCellRender>`, hover `<PersonCard>`
 * popover, and optional person sorting comparator.
 */
export const agGridPersonCell = <
  // biome-ignore lint/suspicious/noExplicitAny: matches AG Grid ColDef<TData = any, TValue = any> defaults
  T = any,
  // biome-ignore lint/suspicious/noExplicitAny: matches AG Grid ColDef<TData = any, TValue = any> defaults
  TData = any,
>(
  col: AgGridPersonCellProps<T, TData>,
): ColDef<TData, T> => {
  const {
    azureId,
    upn,
    dataSource,
    dataToSort,
    heading,
    subHeading,
    showAvatar,
    size,
    cellRendererParams,
    cellStyle,
    ...colDef
  } = col;

  return {
    cellRenderer: PersonCellRender,
    comparator: dataToSort ? personSortComparator(dataToSort) : undefined,
    cellClass: Array.isArray(colDef.field) ? 'personnel-table-cell' : 'person-table-cell',
    ...colDef,
    cellRendererParams: {
      azureId,
      upn,
      dataSource,
      heading,
      subHeading,
      showAvatar,
      size,
      ...(typeof cellRendererParams === 'object' && cellRendererParams !== null
        ? cellRendererParams
        : undefined),
    },
    cellStyle:
      typeof cellStyle === 'function'
        ? cellStyle
        : {
            display: 'flex',
            alignItems: 'center',
            ...cellStyle,
          },
  };
};

export default agGridPersonCell;
