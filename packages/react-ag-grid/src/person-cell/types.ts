import type { PersonInfo, PersonItemSize } from '@equinor/fusion-components-react/person';
import type { ColDef, ICellRendererParams } from 'ag-grid-community';

export type PersonCellData = PersonInfo;

export type CustomRenderParams<T = unknown> = {
  azureId?: (data: T) => string | string[] | undefined;
  upn?: (data: T) => string | string[] | undefined;
  dataSource?: (data: T) => PersonCellData | PersonCellData[] | undefined;
  heading?: <P extends PersonCellData>(person: P) => string | undefined;
  subHeading?: <P extends PersonCellData>(person: P) => string | undefined;
  showAvatar?: boolean;
  size?: PersonItemSize;
};

export type PersonColDef<T = unknown> = CustomRenderParams<T> & {
  dataToSort?: (data: T) => string | undefined;
};

// biome-ignore lint/suspicious/noExplicitAny: matches AG Grid ColDef<TData = any> default so field strings typecheck without specifying row type
export type AgGridPersonCellProps<T = any, TData = any> = ColDef<TData, T> & PersonColDef<T>;

// biome-ignore lint/suspicious/noExplicitAny: matches AG Grid ICellRendererParams<TData = any> default
export type PersonCellRenderParams<T = any, TData = any> = ICellRendererParams<TData, T> &
  CustomRenderParams<T>;

export type { PersonInfo, PersonItemSize };
