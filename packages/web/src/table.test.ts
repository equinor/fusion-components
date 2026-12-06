import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FUSION_TABLE_BODY_TAG,
  FUSION_TABLE_CELL_TAG,
  FUSION_TABLE_HEAD_TAG,
  FUSION_TABLE_HEADER_CELL_TAG,
  FUSION_TABLE_ROW_TAG,
  FUSION_TABLE_TAG,
  type FusionTable,
  type FusionTableBody,
  type FusionTableCell,
  type FusionTableHead,
  type FusionTableHeaderCell,
  type FusionTableRow,
  type FusionTableSortDetail,
} from './lib/table/index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

function mustFind<T extends Element>(root: ParentNode | null | undefined, selector: string): T {
  const el = root?.querySelector<T>(selector);
  if (!el) {
    throw new Error(`Expected element matching "${selector}"`);
  }
  return el;
}

describe('FusionTable (<fwc-table> family)', () => {
  it('assigns semantic ARIA roles, reflects table modifiers, and wires caption aria-labelledby', async () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-table dense striped sticky-header bordered caption="North Sea Assets">
        <fwc-table-head>
          <fwc-table-row>
            <fwc-table-header-cell>Asset</fwc-table-header-cell>
            <fwc-table-header-cell align="right">Output</fwc-table-header-cell>
          </fwc-table-row>
        </fwc-table-head>
        <fwc-table-body>
          <fwc-table-row selected interactive>
            <fwc-table-cell>Johan Sverdrup</fwc-table-cell>
            <fwc-table-cell align="right" numeric>755,000</fwc-table-cell>
          </fwc-table-row>
          <fwc-table-row>
            <fwc-table-cell>Troll A</fwc-table-cell>
            <fwc-table-cell align="right" numeric>420,000</fwc-table-cell>
          </fwc-table-row>
        </fwc-table-body>
      </fwc-table>
    `;
    document.body.append(container);

    const table = mustFind<FusionTable>(container, FUSION_TABLE_TAG);
    const head = mustFind<FusionTableHead>(container, FUSION_TABLE_HEAD_TAG);
    const body = mustFind<FusionTableBody>(container, FUSION_TABLE_BODY_TAG);
    const rows = Array.from(container.querySelectorAll<FusionTableRow>(FUSION_TABLE_ROW_TAG));
    const headers = Array.from(
      container.querySelectorAll<FusionTableHeaderCell>(FUSION_TABLE_HEADER_CELL_TAG),
    );
    const cells = Array.from(container.querySelectorAll<FusionTableCell>(FUSION_TABLE_CELL_TAG));

    await Promise.all([
      table.updateComplete,
      head.updateComplete,
      body.updateComplete,
      ...rows.map((r) => r.updateComplete),
      ...headers.map((h) => h.updateComplete),
      ...cells.map((c) => c.updateComplete),
    ]);

    expect(table.dense).toBe(true);
    expect(table.striped).toBe(true);
    expect(table.stickyHeader).toBe(true);
    expect(table.bordered).toBe(true);
    expect(table.caption).toBe('North Sea Assets');

    const captionEl = mustFind<HTMLElement>(table.shadowRoot, '[part="caption"]');
    const tableEl = mustFind<HTMLElement>(table.shadowRoot, '[role="table"]');
    expect(captionEl.textContent?.trim()).toBe('North Sea Assets');
    expect(tableEl.getAttribute('aria-labelledby')).toBe(captionEl.id);

    expect(head.getAttribute('role')).toBe('rowgroup');
    expect(body.getAttribute('role')).toBe('rowgroup');
    expect(rows[0]?.getAttribute('role')).toBe('row');
    expect(rows[1]?.getAttribute('aria-selected')).toBe('true');
    expect(rows[2]?.hasAttribute('aria-selected')).toBe(false);

    expect(headers[0]?.getAttribute('role')).toBe('columnheader');
    expect(headers[0]?.hasAttribute('aria-sort')).toBe(false);
    expect(headers[0]?.shadowRoot?.querySelector('button')).toBeNull();
    expect(headers[1]?.align).toBe('right');

    expect(cells[0]?.getAttribute('role')).toBe('cell');
    expect(cells[1]?.align).toBe('right');
    expect(cells[1]?.numeric).toBe(true);

    // Clearing caption removes the caption element and aria-labelledby
    table.caption = '';
    await table.updateComplete;
    expect(table.shadowRoot?.querySelector('[part="caption"]')).toBeNull();
    expect(tableEl.hasAttribute('aria-labelledby')).toBe(false);

    // Toggling selected removes aria-selected
    const selectedRow = rows[1];
    if (!selectedRow) throw new Error('Expected second row');
    selectedRow.selected = false;
    await selectedRow.updateComplete;
    expect(selectedRow.hasAttribute('aria-selected')).toBe(false);
  });

  it('cycles sort direction and emits sort CustomEvent on click, Enter, and Space', async () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-table>
        <fwc-table-head>
          <fwc-table-row>
            <fwc-table-header-cell sortable column="asset">Asset Name</fwc-table-header-cell>
            <fwc-table-header-cell sortable>Region</fwc-table-header-cell>
          </fwc-table-row>
        </fwc-table-head>
        <fwc-table-body>
          <fwc-table-row>
            <fwc-table-cell>Johan Sverdrup</fwc-table-cell>
            <fwc-table-cell>North Sea</fwc-table-cell>
          </fwc-table-row>
        </fwc-table-body>
      </fwc-table>
    `;
    document.body.append(container);

    const table = mustFind<FusionTable>(container, FUSION_TABLE_TAG);
    const headers = Array.from(
      container.querySelectorAll<FusionTableHeaderCell>(FUSION_TABLE_HEADER_CELL_TAG),
    );
    await Promise.all([table.updateComplete, ...headers.map((h) => h.updateComplete)]);

    const assetHeader = headers[0];
    const regionHeader = headers[1];
    if (!assetHeader || !regionHeader) throw new Error('Expected two sortable header cells');
    expect(assetHeader.getAttribute('aria-sort')).toBe('none');

    const sortEvents: FusionTableSortDetail[] = [];
    table.addEventListener('sort', (e) => {
      sortEvents.push((e as CustomEvent<FusionTableSortDetail>).detail);
    });

    const assetBtn = mustFind<HTMLButtonElement>(assetHeader.shadowRoot, '[part="sort-button"]');
    const regionBtn = mustFind<HTMLButtonElement>(regionHeader.shadowRoot, '[part="sort-button"]');

    // Click cycles none -> ascending -> descending -> ascending
    assetBtn.click();
    await assetHeader.updateComplete;
    expect(assetHeader.sortDirection).toBe('ascending');
    expect(assetHeader.getAttribute('aria-sort')).toBe('ascending');
    expect(sortEvents[0]).toEqual({ column: 'asset', direction: 'ascending' });

    assetBtn.click();
    await assetHeader.updateComplete;
    expect(assetHeader.sortDirection).toBe('descending');
    expect(assetHeader.getAttribute('aria-sort')).toBe('descending');
    expect(sortEvents[1]).toEqual({ column: 'asset', direction: 'descending' });

    // Keyboard Enter activates sort with textContent fallback when column attribute is omitted
    regionBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await regionHeader.updateComplete;
    expect(regionHeader.sortDirection).toBe('ascending');
    expect(sortEvents[2]).toEqual({ column: 'Region', direction: 'ascending' });

    // Keyboard Space cycles ascending -> descending
    regionBtn.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    await regionHeader.updateComplete;
    expect(regionHeader.sortDirection).toBe('descending');
    expect(sortEvents[3]).toEqual({ column: 'Region', direction: 'descending' });

    // Unrelated keys do not emit sort
    const spy = vi.fn();
    table.addEventListener('sort', spy);
    regionBtn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    expect(spy).not.toHaveBeenCalled();
  });
});
