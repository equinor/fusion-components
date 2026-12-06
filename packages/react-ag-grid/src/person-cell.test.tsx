import type { ICellRendererParams } from 'ag-grid-community';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import * as rootExports from './index.js';
import {
  agGridPersonCell,
  type PersonCellData,
  PersonCellRender,
  PersonTooltip,
  personSort,
  personSortComparator,
  usePersonCellData,
} from './person-cell/index.js';

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ADA: PersonCellData = {
  azureId: '11111111-1111-4111-8111-111111111111',
  name: 'Ada Lovelace',
  jobTitle: 'Principal Engineer',
  department: 'Digital & IT',
  mail: 'ada@equinor.com',
  upn: 'ada@equinor.com',
  accountType: 'Employee',
};

const ODIN: PersonCellData = {
  azureId: '22222222-2222-4222-8222-222222222222',
  name: 'Odin Solberg',
  jobTitle: 'Staff Architect',
  department: 'Fusion Core',
  mail: 'odin@equinor.com',
  upn: 'odin@equinor.com',
  accountType: 'Employee',
};

let activeUnmount: (() => void) | undefined;

afterEach(() => {
  activeUnmount?.();
  activeUnmount = undefined;
  document.body.innerHTML = '';
  vi.useRealTimers();
});

function createCellParams<T>(value: T): ICellRendererParams<unknown, T> {
  return {
    value,
    data: { owner: value },
  } as ICellRendererParams<unknown, T>;
}

describe('agGridPersonCell', () => {
  it('builds a ColDef with PersonCellRender, comparator, and stripped custom props', () => {
    const colDef = agGridPersonCell<PersonCellData>({
      field: 'owner',
      headerName: 'Owner',
      dataSource: (person) => person,
      dataToSort: (person) => person.name,
      showAvatar: true,
      size: 'medium',
    });

    expect(colDef.field).toBe('owner');
    expect(colDef.headerName).toBe('Owner');
    expect(colDef.cellRenderer).toBe(PersonCellRender);
    expect(colDef.cellClass).toBe('person-table-cell');
    expect(colDef.cellStyle).toEqual({ display: 'flex', alignItems: 'center' });
    expect(colDef.comparator).toBeTypeOf('function');
    expect(colDef.cellRendererParams).toMatchObject({
      showAvatar: true,
      size: 'medium',
    });
    expect('dataSource' in colDef).toBe(false);
    expect('dataToSort' in colDef).toBe(false);
    expect('showAvatar' in colDef).toBe(false);
  });

  it('merges custom cellStyle and respects explicit colDef overrides', () => {
    const colDef = agGridPersonCell<PersonCellData>({
      field: 'owner',
      cellClass: 'custom-cell',
      cellStyle: { paddingLeft: '8px' },
    });

    expect(colDef.cellClass).toBe('custom-cell');
    expect(colDef.cellStyle).toEqual({
      display: 'flex',
      alignItems: 'center',
      paddingLeft: '8px',
    });
  });
});

describe('personSort / personSortComparator', () => {
  it('sorts names deterministically and handles missing/null values', () => {
    expect(personSort).toBe(personSortComparator);
    const compare = personSort<{ name?: string }>((row) => row.name);

    expect(compare({ name: 'Ada' }, { name: 'Odin' })).toBeLessThan(0);
    expect(compare({ name: 'Odin' }, { name: 'Ada' })).toBeGreaterThan(0);
    expect(compare({ name: 'Ada' }, { name: 'Ada' })).toBe(0);
    expect(compare(undefined, { name: 'Ada' })).toBe(-1);
    expect(compare({ name: 'Ada' }, null)).toBe(1);
    expect(compare(undefined, null)).toBe(0);
  });
});

describe('usePersonCellData', () => {
  it('normalizes single and array inputs across azureId, upn, and dataSource', () => {
    expect(usePersonCellData('id-1', undefined, undefined)).toEqual({
      isArray: false,
      single: { azureId: 'id-1', upn: undefined, dataSource: undefined },
    });

    expect(usePersonCellData(['id-1', 'id-2'])).toEqual({
      isArray: true,
      items: [{ azureId: 'id-1' }, { azureId: 'id-2' }],
    });

    expect(usePersonCellData(undefined, ['a@equinor.com'])).toEqual({
      isArray: true,
      items: [{ upn: 'a@equinor.com' }],
    });

    expect(usePersonCellData(undefined, undefined, [ADA, ODIN])).toEqual({
      isArray: true,
      items: [{ dataSource: ADA }, { dataSource: ODIN }],
    });
  });
});

describe('PersonCellRender & PersonTooltip', () => {
  it('returns null when no selector resolves a person value', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <PersonCellRender<PersonCellData | null>
          {...createCellParams<PersonCellData | null>(null)}
          dataSource={(person) => person ?? undefined}
        />,
      );
    });

    expect(container.innerHTML).toBe('');
  });

  it('renders PersonTableCell inside Popover for a single person and mounts PersonCard on hover', async () => {
    vi.useFakeTimers();
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <PersonCellRender<PersonCellData>
          {...createCellParams(ADA)}
          dataSource={(person) => person}
          showAvatar
          size="small"
          heading={(person) => person.name}
          subHeading={(person) => person.jobTitle}
        />,
      );
    });

    const popover = container.querySelector('fwc-popover');
    const cell = container.querySelector('fwc-person-table-cell');
    expect(popover).not.toBeNull();
    expect(cell).not.toBeNull();
    expect(container.querySelector('fwc-person-card')).toBeNull();

    const triggerWrapper = popover?.parentElement;
    expect(triggerWrapper).not.toBeNull();

    await act(async () => {
      triggerWrapper?.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
      vi.advanceTimersByTime(250);
    });

    const card = container.querySelector('fwc-person-card');
    expect(card).not.toBeNull();
    expect((card as unknown as { dataSource?: PersonCellData }).dataSource).toEqual(ADA);
  });

  it('renders PersonAvatar badges when value is an array of people', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => act(() => root.unmount());

    await act(async () => {
      root.render(
        <PersonCellRender<PersonCellData>
          {...createCellParams([ADA, ODIN] as unknown as PersonCellData)}
          dataSource={(person) => person}
          showAvatar
        />,
      );
    });

    const avatars = container.querySelectorAll('fwc-person-avatar');
    expect(avatars).toHaveLength(2);
    expect(avatars[0]?.getAttribute('trigger')).toBe('none');
  });

  it('renders PersonTooltip with a medium PersonCard', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => act(() => root.unmount());

    await act(async () => {
      root.render(<PersonTooltip<PersonCellData> value={ODIN} dataSource={(p) => p} />);
    });

    const card = container.querySelector('fwc-person-card');
    expect(card).not.toBeNull();
    expect(card?.getAttribute('size')).toBe('medium');
    expect((card as unknown as { dataSource?: PersonCellData }).dataSource).toEqual(ODIN);
  });

  it('re-exports person-cell and utils symbols from the root entrypoint', () => {
    expect(rootExports.agGridPersonCell).toBe(agGridPersonCell);
    expect(rootExports.PersonCellRender).toBe(PersonCellRender);
    expect(rootExports.PersonTooltip).toBe(PersonTooltip);
    expect(rootExports.personSort).toBe(personSort);
    expect(rootExports.usePersonCellData).toBe(usePersonCellData);
    expect(typeof rootExports.StatusComponent).toBe('function');
    expect(typeof rootExports.StatusIcon).toBe('function');
    expect(typeof rootExports.addInitialProps).toBe('function');
    expect(typeof rootExports.createStatusField).toBe('function');
  });
});
