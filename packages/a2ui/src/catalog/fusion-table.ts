import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { DataBindingSchema, DynamicStringSchema, FunctionCallSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/table';
import type {
  FusionTableAlign,
  FusionTableSortDetail,
  FusionTableSortDirection,
} from '@equinor/fusion-components-web/table';
import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { z } from 'zod';

const FusionA2uiTableColumnSchema = z
  .object({
    key: z.string(),
    label: z.string(),
    align: z.enum(['left', 'center', 'right']).default('left').optional(),
    numeric: z.boolean().default(false).optional(),
    sortable: z.boolean().default(false).optional(),
  })
  .strict();

export type FusionA2uiTableColumn = z.infer<typeof FusionA2uiTableColumnSchema>;

const FusionA2uiTableSchema = z
  .object({
    columns: z.union([z.array(FusionA2uiTableColumnSchema), DataBindingSchema, FunctionCallSchema]),
    rows: z.union([
      z.array(z.record(z.string(), z.unknown())),
      DataBindingSchema,
      FunctionCallSchema,
    ]),
    dense: z.boolean().default(false).optional(),
    striped: z.boolean().default(false).optional(),
    bordered: z.boolean().default(false).optional(),
    caption: DynamicStringSchema.optional(),
    weight: WeightSchema.optional(),
  })
  .strict();

export const FusionA2uiTableApi = {
  name: 'Table',
  schema: FusionA2uiTableSchema,
};

function normalizeColumns(raw: unknown): FusionA2uiTableColumn[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.filter((item): item is FusionA2uiTableColumn => {
    if (typeof item !== 'object' || item === null) {
      return false;
    }
    const candidate = item as Record<string, unknown>;
    return typeof candidate.key === 'string' && typeof candidate.label === 'string';
  });
}

function normalizeRows(raw: unknown): Record<string, unknown>[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw.filter(
    (item): item is Record<string, unknown> =>
      typeof item === 'object' && item !== null && !Array.isArray(item),
  );
}

function compareCellValues(a: unknown, b: unknown): number {
  if (a === b) {
    return 0;
  }
  if (a === null || a === undefined) {
    return -1;
  }
  if (b === null || b === undefined) {
    return 1;
  }
  if (typeof a === 'number' && typeof b === 'number' && Number.isFinite(a) && Number.isFinite(b)) {
    return a - b;
  }
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: 'base' });
}

function formatCellValue(value: unknown): string {
  if (value === null || value === undefined) {
    return '';
  }
  return String(value);
}

export class FusionA2uiTableElement extends A2uiLitElement<typeof FusionA2uiTableApi> {
  static readonly tagName = 'fwc-a2ui-table';

  static override styles = css`
    :host {
      display: block;
      width: 100%;
    }
  `;

  protected override readonly api = FusionA2uiTableApi;

  @state()
  private sortColumn?: string;

  @state()
  private sortDirection: FusionTableSortDirection = 'none';

  private readonly handleSort = (event: CustomEvent<FusionTableSortDetail>): void => {
    this.sortColumn = event.detail.column;
    this.sortDirection = event.detail.direction;
  };

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const columns = normalizeColumns(props.columns);
    const rawRows = normalizeRows(props.rows);

    const sortCol = this.sortColumn;
    const rows =
      sortCol && this.sortDirection !== 'none'
        ? [...rawRows].sort((left, right) => {
            const cmp = compareCellValues(left[sortCol], right[sortCol]);
            return this.sortDirection === 'descending' ? -cmp : cmp;
          })
        : rawRows;

    return html`
      <fwc-table
        ?dense=${Boolean(props.dense)}
        ?striped=${Boolean(props.striped)}
        ?bordered=${Boolean(props.bordered)}
        caption=${props.caption ?? ''}
      >
        <fwc-table-head>
          <fwc-table-row>
            ${columns.map((col) => {
              const align: FusionTableAlign = col.align ?? (col.numeric ? 'right' : 'left');
              const dir: FusionTableSortDirection =
                this.sortColumn === col.key ? this.sortDirection : 'none';
              return html`
                <fwc-table-header-cell
                  column=${col.key}
                  align=${align}
                  ?sortable=${Boolean(col.sortable)}
                  sort-direction=${dir}
                  @sort=${this.handleSort}
                >
                  ${col.label}
                </fwc-table-header-cell>
              `;
            })}
          </fwc-table-row>
        </fwc-table-head>
        <fwc-table-body>
          ${rows.map(
            (row) => html`
              <fwc-table-row>
                ${columns.map((col) => {
                  const align: FusionTableAlign = col.align ?? (col.numeric ? 'right' : 'left');
                  return html`
                    <fwc-table-cell align=${align} ?numeric=${Boolean(col.numeric)}>
                      ${formatCellValue(row[col.key])}
                    </fwc-table-cell>
                  `;
                })}
              </fwc-table-row>
            `,
          )}
        </fwc-table-body>
      </fwc-table>
    `;
  }
}

export const FusionA2uiTable: WebComponentImplementation<typeof FusionA2uiTableSchema> = {
  ...FusionA2uiTableApi,
  tagName: FusionA2uiTableElement.tagName,
  element: FusionA2uiTableElement,
};
