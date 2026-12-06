import type {
  ColDef,
  GetRowIdParams,
  ValueGetterParams,
  ValueSetterParams,
} from 'ag-grid-community';
import { AGGridDataStatus } from './constants.js';
import { checkForChanges } from './dataManipulators.js';
import { StatusComponent } from './StatusComponent.js';

/**
 * AG Grid `valueGetter` reading the column field from `params.data.current`.
 */
export const defaultValueGetter = (params: ValueGetterParams): unknown => {
  const field = params.colDef.field;
  if (!field) {
    throw new Error('Missing field in column def');
  }
  return params.data?.current?.[field];
};

/**
 * AG Grid `valueSetter` writing to `params.data.current` and updating row `status`
 * between `FETCHED` and `PATCHED` (preserving `NEW` rows).
 */
export const defaultValueSetter = (params: ValueSetterParams): boolean => {
  const field = params.colDef.field;
  if (!field) {
    throw new Error('Missing field in column def');
  }
  params.data.current[field] = params.newValue;
  if (params.data.status !== AGGridDataStatus.NEW) {
    params.data.status = checkForChanges(params.data)
      ? AGGridDataStatus.PATCHED
      : AGGridDataStatus.FETCHED;
  }
  return true;
};

/**
 * Builds an AG Grid `getRowId` callback reading the unique identifier from `data.current`.
 */
export const getDefaultId =
  (idProp: string) =>
  (param: GetRowIdParams): string =>
    String(param.data.current[idProp]);

/**
 * Creates an AG Grid status column definition that renders `<StatusComponent>` and
 * refreshes when `data.status` changes.
 */
export const createStatusField = (customDefs?: ColDef): ColDef => ({
  headerName: 'Status',
  floatingFilter: false,
  editable: false,
  maxWidth: 100,
  cellRenderer: StatusComponent,
  valueGetter: (params: ValueGetterParams) => params.data?.status,
  enableCellChangeFlash: false,
  ...customDefs,
});
