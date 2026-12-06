import type {
  GetRowIdParams,
  ICellRendererParams,
  ValueGetterParams,
  ValueSetterParams,
} from 'ag-grid-community';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import {
  AGGridDataStatus,
  addInitialProps,
  checkForChanges,
  createStatusField,
  defaultValueGetter,
  defaultValueSetter,
  getDefaultId,
  StatusComponent,
  StatusIcon,
} from './utils/index.js';

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

let activeUnmount: (() => void) | undefined;

afterEach(() => {
  activeUnmount?.();
  activeUnmount = undefined;
  document.body.innerHTML = '';
});

describe('changeHandlerUtils dataManipulators', () => {
  it('wraps row data and tracks changes reactively via hasChanged', () => {
    const row = addInitialProps({ id: '1', name: 'Johan Sverdrup', budget: 100 });

    expect(row.status).toBe(AGGridDataStatus.FETCHED);
    expect(row.hasChanged).toBe(false);
    expect(row.current).toEqual(row.initial);
    expect(row.current).not.toBe(row.initial);

    row.current.budget = 125;
    expect(row.hasChanged).toBe(true);
    expect(checkForChanges(row)).toBe(true);

    row.current.budget = 100;
    expect(row.hasChanged).toBe(false);
  });

  it('supports custom status and custom rowCompareFunc', () => {
    const caseInsensitiveDiff = (a: unknown, b: unknown) =>
      String(a).toLowerCase() !== String(b).toLowerCase();

    const row = addInitialProps(
      { id: '2', code: 'NOR' },
      AGGridDataStatus.NEW,
      caseInsensitiveDiff,
    );

    expect(row.status).toBe(AGGridDataStatus.NEW);
    row.current.code = 'nor';
    expect(row.hasChanged).toBe(false);

    row.current.code = 'UK';
    expect(row.hasChanged).toBe(true);
  });
});

describe('changeHandlerUtils defaultOptions', () => {
  it('reads and updates current values while transitioning FETCHED <-> PATCHED', () => {
    const row = addInitialProps({ id: '42', title: 'Initial' });

    const value = defaultValueGetter({
      colDef: { field: 'title' },
      data: row,
    } as ValueGetterParams);
    expect(value).toBe('Initial');

    const updated = defaultValueSetter({
      colDef: { field: 'title' },
      data: row,
      newValue: 'Edited',
    } as ValueSetterParams);
    expect(updated).toBe(true);
    expect(row.current.title).toBe('Edited');
    expect(row.status).toBe(AGGridDataStatus.PATCHED);

    defaultValueSetter({
      colDef: { field: 'title' },
      data: row,
      newValue: 'Initial',
    } as ValueSetterParams);
    expect(row.status).toBe(AGGridDataStatus.FETCHED);
  });

  it('preserves NEW status when editing a new row and throws if colDef.field is missing', () => {
    const newRow = addInitialProps({ id: 'new-1', title: '' }, AGGridDataStatus.NEW);

    defaultValueSetter({
      colDef: { field: 'title' },
      data: newRow,
      newValue: 'Draft',
    } as ValueSetterParams);
    expect(newRow.status).toBe(AGGridDataStatus.NEW);

    expect(() => defaultValueGetter({ colDef: {}, data: newRow } as ValueGetterParams)).toThrow(
      'Missing field in column def',
    );
    expect(() =>
      defaultValueSetter({ colDef: {}, data: newRow, newValue: 'x' } as ValueSetterParams),
    ).toThrow('Missing field in column def');
  });

  it('extracts string row IDs and creates status column definitions', () => {
    const row = addInitialProps({ id: 99, title: 'Row' });
    const getRowId = getDefaultId('id');
    expect(getRowId({ data: row } as GetRowIdParams)).toBe('99');

    const statusCol = createStatusField({ pinned: 'left' });
    expect(statusCol.headerName).toBe('Status');
    expect(statusCol.pinned).toBe('left');
    expect(statusCol.cellRenderer).toBe(StatusComponent);
    expect(statusCol.editable).toBe(false);
    expect(typeof statusCol.valueGetter).toBe('function');
    expect(
      (statusCol.valueGetter as (p: ValueGetterParams) => unknown)({
        data: row,
      } as ValueGetterParams),
    ).toBe(AGGridDataStatus.FETCHED);
  });
});

describe('StatusComponent & StatusIcon', () => {
  it('renders EDS v2 icons for NEW, PATCHED, and FETCHED states and null for unknown', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <div>
          <StatusIcon status={AGGridDataStatus.NEW} />
          <StatusIcon status={AGGridDataStatus.PATCHED} />
          <StatusIcon status={AGGridDataStatus.FETCHED} />
          <StatusIcon status={undefined} />
        </div>,
      );
    });

    const icons = container.querySelectorAll('fwc-icon');
    expect(icons).toHaveLength(3);

    expect(icons[0]?.style.color).toContain('--eds-color-text-success-subtle');
    expect((icons[0] as unknown as { data?: { name?: string } }).data?.name).toBe('new_label');

    expect(icons[1]?.getAttribute('name')).toBe('check_circle_outlined');
    expect(icons[1]?.style.color).toContain('--eds-color-text-warning-subtle');

    expect(icons[2]?.getAttribute('name')).toBe('check');
    expect(icons[2]?.style.color).toContain('--eds-color-text-success-subtle');
  });

  it('returns null for group rows and renders StatusIcon for data rows', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <StatusComponent
          {...({
            node: { group: true },
            data: { status: AGGridDataStatus.PATCHED },
          } as unknown as ICellRendererParams)}
        />,
      );
    });
    expect(container.querySelector('fwc-icon')).toBeNull();

    await act(async () => {
      root.render(
        <StatusComponent
          {...({
            node: { group: false },
            data: { status: AGGridDataStatus.PATCHED },
          } as unknown as ICellRendererParams)}
        />,
      );
    });
    const icon = container.querySelector('fwc-icon');
    expect(icon).not.toBeNull();
    expect(icon?.getAttribute('name')).toBe('check_circle_outlined');
  });
});
