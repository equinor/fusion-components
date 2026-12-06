import { PersonProvider } from '@equinor/fusion-components-react/person';
import {
  type AGGridData,
  AGGridDataStatus,
  addInitialProps,
  defaultValueSetter,
  type PersonCellData,
  PersonCellRender,
  type PersonItemSize,
  StatusComponent,
} from '@equinor/fusion-components-react-ag-grid';
import { createInitialsAvatarUrl } from '@equinor/fusion-components-web/person';
import { createMockPersonResolver } from '@equinor/fusion-components-web/person/mock';
import { useMemo, useState } from 'react';
import { ApiReference, type ApiSpec } from './ApiReference.tsx';
import { CodeTabs } from './CodeTabs.tsx';

interface DemoRow extends Record<string, unknown> {
  id: string;
  asset: string;
  owner: PersonCellData;
  reviewers: PersonCellData[];
  notes: string;
}

const DEMO_PEOPLE: Record<string, PersonCellData> = {
  ada: {
    azureId: '11111111-1111-4111-8111-111111111111',
    name: 'Ada Lovelace',
    jobTitle: 'Principal Engineer',
    department: 'Digital & IT',
    mail: 'ada@equinor.com',
    upn: 'ada@equinor.com',
    accountType: 'Employee',
    avatarColor: '#007079',
    avatarUrl: createInitialsAvatarUrl('Ada Lovelace', '#007079'),
  },
  odin: {
    azureId: '22222222-2222-4222-8222-222222222222',
    name: 'Odin Solberg',
    jobTitle: 'Staff Architect',
    department: 'Fusion Core',
    mail: 'odin@equinor.com',
    upn: 'odin@equinor.com',
    accountType: 'Employee',
    avatarColor: '#243746',
    avatarUrl: createInitialsAvatarUrl('Odin Solberg', '#243746'),
  },
  ingrid: {
    azureId: '33333333-3333-4333-8333-333333333333',
    name: 'Ingrid Lindqvist',
    jobTitle: 'Subsea Lead',
    department: 'Marine Operations',
    mail: 'ingrid@equinor.com',
    upn: 'ingrid@equinor.com',
    accountType: 'Consultant',
    avatarColor: '#7d0023',
    avatarUrl: createInitialsAvatarUrl('Ingrid Lindqvist', '#7d0023'),
  },
};

const DEMO_PEOPLE_LIST = Object.values(DEMO_PEOPLE);

function createInitialRows(): AGGridData<DemoRow>[] {
  return [
    addInitialProps<DemoRow>(
      {
        id: 'js-1',
        asset: 'Johan Sverdrup',
        owner: DEMO_PEOPLE.ada as PersonCellData,
        reviewers: [DEMO_PEOPLE.odin as PersonCellData, DEMO_PEOPLE.ingrid as PersonCellData],
        notes: 'Production nominal',
      },
      AGGridDataStatus.FETCHED,
    ),
    addInitialProps<DemoRow>(
      {
        id: 'tr-2',
        asset: 'Troll A',
        owner: DEMO_PEOPLE.odin as PersonCellData,
        reviewers: [DEMO_PEOPLE.ada as PersonCellData],
        notes: 'Scheduled inspection',
      },
      AGGridDataStatus.PATCHED,
    ),
    addInitialProps<DemoRow>(
      {
        id: 'sn-3',
        asset: 'Snorre B',
        owner: DEMO_PEOPLE.ingrid as PersonCellData,
        reviewers: [DEMO_PEOPLE.ada as PersonCellData, DEMO_PEOPLE.odin as PersonCellData],
        notes: 'New draft entry',
      },
      AGGridDataStatus.NEW,
    ),
  ];
}

const PERSON_CELL_SNIPPET = `import type { ColDef } from 'ag-grid-community';
import {
  agGridPersonCell,
  type PersonCellData,
} from '@equinor/fusion-components-react-ag-grid/person-cell';

interface ProjectRow {
  owner: PersonCellData;
  reviewers: PersonCellData[];
}

export const columnDefs: ColDef<ProjectRow>[] = [
  agGridPersonCell<PersonCellData, ProjectRow>({
    field: 'owner',
    headerName: 'Owner',
    dataSource: (person) => person,
    dataToSort: (person) => person.name,
    heading: (person) => person.name,
    subHeading: (person) => person.jobTitle,
    showAvatar: true,
    size: 'small',
  }),
  agGridPersonCell<PersonCellData, ProjectRow>({
    field: 'reviewers',
    headerName: 'Reviewers',
    dataSource: (person) => person,
    showAvatar: true,
  }),
];`;

const CHANGE_HANDLER_SNIPPET = `import type { ColDef } from 'ag-grid-community';
import {
  AGGridDataStatus,
  addInitialProps,
  createStatusField,
  defaultValueGetter,
  defaultValueSetter,
  getDefaultId,
} from '@equinor/fusion-components-react-ag-grid/utils';

const rowData = fetchedRows.map((row) =>
  addInitialProps(row, AGGridDataStatus.FETCHED),
);

const columnDefs: ColDef[] = [
  createStatusField({ pinned: 'left' }),
  {
    field: 'asset',
    headerName: 'Asset',
    editable: true,
    valueGetter: defaultValueGetter,
    valueSetter: defaultValueSetter,
  },
];

// Pass getDefaultId('id') to <AgGridReact getRowId={getDefaultId('id')} ... />`;

const INSTALL_SNIPPET = `pnpm add @equinor/fusion-components-react-ag-grid ag-grid-community`;

const AG_GRID_API: ApiSpec = {
  props: [
    {
      prop: 'agGridPersonCell(col)',
      type: '(col: AgGridPersonCellProps<T, TData>) => ColDef<TData, T>',
      description:
        'Builds an AG Grid ColDef wired to PersonCellRender, hover PersonCard popover, and optional personSort comparator.',
    },
    {
      prop: 'PersonCellRender',
      type: 'FC<PersonCellRenderParams<T, TData>>',
      description:
        'Renders <PersonTableCell> for single values or a row of <PersonAvatar> badges for arrays, wrapped in <PersonPopover>.',
    },
    {
      prop: 'PersonTooltip',
      type: 'FC<PersonTooltipProps<T>>',
      description: 'AG Grid tooltip component displaying a medium <PersonCard>.',
    },
    {
      prop: 'personSort(accessor)',
      type: '(accessor: (data: T) => string | undefined) => Comparator',
      description: 'Null-safe localeCompare comparator for sorting person columns.',
    },
    {
      prop: 'addInitialProps(row, status?, compare?)',
      type: 'AGGridData<T>',
      description:
        'Wraps raw row objects with initial, current, status, and a reactive hasChanged getter.',
    },
    {
      prop: 'createStatusField(customDefs?)',
      type: 'ColDef',
      description: 'Creates a status column definition using StatusComponent and StatusIcon.',
    },
    {
      prop: 'defaultValueGetter / defaultValueSetter',
      type: 'ValueGetterFunc / ValueSetterFunc',
      description:
        'Reads/writes data.current[field] and automatically transitions FETCHED <-> PATCHED while keeping NEW rows intact.',
    },
    {
      prop: 'getDefaultId(idProp)',
      type: '(param: GetRowIdParams) => string',
      description: 'AG Grid getRowId helper reading the identifier from data.current.',
    },
  ],
  tokens: [
    {
      token: '--eds-color-text-success-subtle',
      defaultValue: '#206b2e',
      description: 'Color token applied to NEW and FETCHED StatusIcon states (Light & Dark aware).',
    },
    {
      token: '--eds-color-text-warning-subtle',
      defaultValue: '#9b4900',
      description: 'Color token applied to PATCHED StatusIcon state (Light & Dark aware).',
    },
    {
      token: '--eds-spacing-horizontal-xs',
      defaultValue: '4px',
      description: 'Gap between stacked PersonAvatar elements in array person cells.',
    },
  ],
};

const STATUS_LABELS: Record<AGGridDataStatus, string> = {
  [AGGridDataStatus.NEW]: 'NEW',
  [AGGridDataStatus.FETCHED]: 'FETCHED',
  [AGGridDataStatus.PATCHED]: 'PATCHED',
};

export function AgGridPlayground() {
  const [rows, setRows] = useState<AGGridData<DemoRow>[]>(() => createInitialRows());
  const [showAvatar, setShowAvatar] = useState(true);
  const [size, setSize] = useState<PersonItemSize>('small');
  const resolver = useMemo(
    () => createMockPersonResolver({ delayMs: 0, people: DEMO_PEOPLE_LIST }),
    [],
  );

  const handleNotesChange = (rowId: string, nextValue: string) => {
    setRows((prev) =>
      prev.map((row) => {
        if (row.current.id !== rowId) {
          return row;
        }
        const clone = addInitialProps(row.initial, row.status);
        clone.current = { ...row.current };
        defaultValueSetter({
          colDef: { field: 'notes' },
          data: clone,
          newValue: nextValue,
        } as Parameters<typeof defaultValueSetter>[0]);
        return clone;
      }),
    );
  };

  return (
    <PersonProvider resolver={resolver}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        <section
          className="doc-card"
          style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <div>
              <h2 className="doc-section-title" style={{ margin: 0 }}>
                Live Cell Renderer &amp; Change-Tracking Preview
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: '0.875rem', opacity: 0.8 }}>
                Hover a person cell to open the <code>&lt;PersonCard&gt;</code> popover. Edit any
                Notes input to watch <code>defaultValueSetter</code> + <code>StatusComponent</code>{' '}
                update row status live.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={showAvatar}
                  onChange={(e) => setShowAvatar(e.target.checked)}
                />
                <code>showAvatar</code>
              </label>
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.875rem',
                }}
              >
                <span>Size:</span>
                <select
                  value={size}
                  onChange={(e) => setSize(e.target.value as PersonItemSize)}
                  style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    border: '1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)',
                    background: 'var(--eds-color-bg-neutral-surface, transparent)',
                    color: 'inherit',
                  }}
                >
                  <option value="small">small</option>
                  <option value="medium">medium</option>
                  <option value="large">large</option>
                </select>
              </label>
              <button
                type="button"
                className="doc-btn doc-btn--secondary"
                style={{ padding: '4px 10px', fontSize: '0.8rem' }}
                onClick={() => setRows(createInitialRows())}
              >
                Reset rows
              </button>
            </div>
          </div>

          <div className="doc-table-wrap">
            <table className="doc-table">
              <thead>
                <tr>
                  <th style={{ width: '90px', textAlign: 'center' }}>Status</th>
                  <th>Asset</th>
                  <th>Owner (Single)</th>
                  <th>Reviewers (Array)</th>
                  <th>Notes (Editable)</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.current.id}>
                    <td style={{ textAlign: 'center' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                        }}
                      >
                        <StatusComponent
                          {...({
                            node: { group: false },
                            data: row,
                          } as Parameters<typeof StatusComponent>[0])}
                        />
                        <code style={{ fontSize: '0.72rem' }}>{STATUS_LABELS[row.status]}</code>
                      </div>
                    </td>
                    <td>
                      <strong>{row.current.asset}</strong>
                    </td>
                    <td>
                      <PersonCellRender<PersonCellData>
                        {...({
                          value: row.current.owner,
                          data: row,
                        } as Parameters<typeof PersonCellRender<PersonCellData>>[0])}
                        dataSource={(person) => person}
                        heading={(person) => person.name}
                        subHeading={(person) => person.jobTitle}
                        showAvatar={showAvatar}
                        size={size}
                      />
                    </td>
                    <td>
                      <PersonCellRender<PersonCellData>
                        {...({
                          value: row.current.reviewers,
                          data: row,
                        } as unknown as Parameters<typeof PersonCellRender<PersonCellData>>[0])}
                        dataSource={(person) => person}
                        showAvatar={showAvatar}
                        size={size}
                      />
                    </td>
                    <td>
                      <input
                        type="text"
                        value={row.current.notes}
                        aria-label={`Notes for ${row.current.asset}`}
                        onChange={(e) => handleNotesChange(row.current.id, e.target.value)}
                        style={{
                          width: '100%',
                          minWidth: '180px',
                          padding: '6px 8px',
                          borderRadius: '4px',
                          border: '1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)',
                          background: 'var(--eds-color-bg-neutral-surface, transparent)',
                          color: 'inherit',
                          fontSize: '0.85rem',
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <CodeTabs
          standalone
          tabs={[
            {
              id: 'person-cell',
              label: 'Person Cell ColDef',
              language: 'tsx',
              code: PERSON_CELL_SNIPPET,
            },
            {
              id: 'change-handler',
              label: 'Change Tracking Utils',
              language: 'tsx',
              code: CHANGE_HANDLER_SNIPPET,
            },
            {
              id: 'install',
              label: 'Install',
              language: 'bash',
              code: INSTALL_SNIPPET,
            },
          ]}
        />

        <ApiReference api={AG_GRID_API} />
      </div>
    </PersonProvider>
  );
}
