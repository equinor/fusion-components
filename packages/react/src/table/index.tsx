import {
  FUSION_TABLE_BODY_TAG,
  FUSION_TABLE_CELL_TAG,
  FUSION_TABLE_HEAD_TAG,
  FUSION_TABLE_HEADER_CELL_TAG,
  FUSION_TABLE_ROW_TAG,
  FUSION_TABLE_TAG,
  FusionTable,
  type FusionTableAlign,
  FusionTableBody,
  FusionTableCell,
  FusionTableHead,
  FusionTableHeaderCell,
  FusionTableRow,
  type FusionTableSortDetail,
  type FusionTableSortDirection,
} from '@equinor/fusion-components-web/table';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

const TableBase = /* @__PURE__ */ createComponent({
  tagName: FUSION_TABLE_TAG,
  elementClass: FusionTable,
  react: React,
  events: {
    // @lit/react requires branded EventName casts for typed CustomEvent handlers
    onSort: 'sort' as EventName<CustomEvent<FusionTableSortDetail>>,
  },
});

export const TableHead = /* @__PURE__ */ createComponent({
  tagName: FUSION_TABLE_HEAD_TAG,
  elementClass: FusionTableHead,
  react: React,
});

export const TableBody = /* @__PURE__ */ createComponent({
  tagName: FUSION_TABLE_BODY_TAG,
  elementClass: FusionTableBody,
  react: React,
});

export const TableRow = /* @__PURE__ */ createComponent({
  tagName: FUSION_TABLE_ROW_TAG,
  elementClass: FusionTableRow,
  react: React,
});

export const TableHeaderCell = /* @__PURE__ */ createComponent({
  tagName: FUSION_TABLE_HEADER_CELL_TAG,
  elementClass: FusionTableHeaderCell,
  react: React,
  events: {
    // @lit/react requires branded EventName casts for typed CustomEvent handlers
    onSort: 'sort' as EventName<CustomEvent<FusionTableSortDetail>>,
  },
});

export const TableCell = /* @__PURE__ */ createComponent({
  tagName: FUSION_TABLE_CELL_TAG,
  elementClass: FusionTableCell,
  react: React,
});

export const Table = Object.assign(TableBase, {
  Head: TableHead,
  Body: TableBody,
  Row: TableRow,
  HeaderCell: TableHeaderCell,
  Cell: TableCell,
});

export type TableProps = React.ComponentProps<typeof TableBase>;
export type TableHeadProps = React.ComponentProps<typeof TableHead>;
export type TableBodyProps = React.ComponentProps<typeof TableBody>;
export type TableRowProps = React.ComponentProps<typeof TableRow>;
export type TableHeaderCellProps = React.ComponentProps<typeof TableHeaderCell>;
export type TableCellProps = React.ComponentProps<typeof TableCell>;

export type { FusionTableAlign, FusionTableSortDetail, FusionTableSortDirection };
