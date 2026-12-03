import {
  PeoplePicker,
  PeopleViewer,
  PersonAvatar,
  PersonCard,
  type PersonInfo,
  type PersonItemSize,
  PersonListItem,
  PersonProvider,
  PersonSelect,
  PersonTableCell,
} from '@equinor/fusion-components-react';
import { createMockPersonResolver, MOCK_PEOPLE } from '@equinor/fusion-components-web/person/mock';
import { useCallback, useMemo, useState } from 'react';
import { ApiReference, type ApiSpec } from './ApiReference.tsx';
import { CodeTabs } from './CodeTabs.tsx';
import { EventLogStrip, type LoggedEvent } from './EventLogStrip.tsx';

const PEOPLE_API: ApiSpec = {
  props: [
    {
      prop: 'resolver',
      type: 'PersonResolver',
      description: 'Supplied by <fwc-person-provider> or directly on people components.',
    },
    {
      prop: 'multiple',
      attr: 'multiple',
      type: 'boolean',
      defaultValue: 'true',
      description: 'Allow selecting multiple people in <fwc-people-picker>.',
    },
    {
      prop: 'display',
      attr: 'display',
      type: "'list' | 'table'",
      defaultValue: "'list'",
      description: 'Switch selected people view between pill list and sortable table.',
    },
    {
      prop: 'resolveIds',
      attr: 'resolve-ids',
      type: 'string[] | string',
      description: 'Comma-separated Azure IDs or UPNs resolved on initial render.',
    },
    {
      prop: 'people',
      attr: 'people',
      type: 'PersonInfo[]',
      description: 'Controlled array of selected or displayed PersonInfo records.',
    },
    {
      prop: 'size',
      attr: 'size',
      type: "'small' | 'medium' | 'large'",
      defaultValue: "'medium'",
      description: 'Sizing scale for avatar, card, list item, and table cell.',
    },
  ],
  events: [
    {
      event: 'selection-changed',
      reactProp: 'onSelectionChanged',
      payload: 'PersonInfo[]',
      description: 'Fired whenever the selected people set changes.',
    },
    {
      event: 'person-added',
      reactProp: 'onPersonAdded',
      payload: 'PersonInfo',
      description: 'Fired when a person is added via picker search.',
    },
    {
      event: 'person-removed',
      reactProp: 'onPersonRemoved',
      payload: 'PersonInfo',
      description: 'Fired when a person pill or row is removed.',
    },
    {
      event: 'select',
      reactProp: 'onSelect',
      payload: '{ selected: PersonInfo | null }',
      description: 'Fired by <fwc-person-select> on selection or clear.',
    },
  ],
};

export function PeopleShowcase() {
  const [delayMs, setDelayMs] = useState<0 | 600>(0);
  const [size, setSize] = useState<PersonItemSize>('medium');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPeople, setSelectedPeople] = useState<PersonInfo[]>(() => MOCK_PEOPLE.slice(0, 3));
  const [events, setEvents] = useState<LoggedEvent[]>([]);

  const resolver = useMemo(() => createMockPersonResolver({ delayMs }), [delayMs]);
  const activePerson = MOCK_PEOPLE[activeIndex] ?? MOCK_PEOPLE[0];

  const pushEvent = useCallback((name: string, detail?: unknown) => {
    const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
    const serialized = detail === undefined ? undefined : JSON.stringify(detail);
    setEvents((prev) =>
      [{ id: Date.now() + Math.random(), time, name, detail: serialized }, ...prev].slice(0, 20),
    );
  }, []);

  return (
    <PersonProvider resolver={resolver}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div
          className="doc-card"
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <span
              style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--doc-text-secondary)' }}
            >
              Active person:
            </span>
            <select
              aria-label="Active mock person"
              className="doc-knob__select"
              style={{ width: 'auto', minWidth: '210px' }}
              value={activeIndex}
              onChange={(e) => setActiveIndex(Number(e.target.value))}
            >
              {MOCK_PEOPLE.map((p, idx) => (
                <option key={p.azureId} value={idx}>
                  {p.name} ({p.accountType})
                </option>
              ))}
            </select>

            <fieldset className="doc-segmented" style={{ margin: 0 }} aria-label="Item size">
              {(['small', 'medium', 'large'] as PersonItemSize[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  className="doc-segmented__btn"
                  aria-pressed={size === s}
                  onClick={() => setSize(s)}
                >
                  {s}
                </button>
              ))}
            </fieldset>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '0.8125rem', color: 'var(--doc-text-muted)' }}>
              Mock latency:
            </span>
            <fieldset className="doc-segmented" style={{ margin: 0 }} aria-label="Mock latency">
              <button
                type="button"
                className="doc-segmented__btn"
                aria-pressed={delayMs === 0}
                onClick={() => setDelayMs(0)}
              >
                0ms (Instant)
              </button>
              <button
                type="button"
                className="doc-segmented__btn"
                aria-pressed={delayMs === 600}
                onClick={() => setDelayMs(600)}
              >
                600ms (Skeletons)
              </button>
            </fieldset>
          </div>
        </div>

        {/* 1. Interactive People Picker + Connected Viewer */}
        <section className="doc-grid-2">
          <div className="doc-card" style={{ overflow: 'visible' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3>People Picker</h3>
              <code>&lt;fwc-people-picker&gt;</code>
            </div>
            <p>
              Search by name, department, or email (try <code>ada</code>, <code>ingrid</code>, or{' '}
              <code>henrik</code>). Press Enter to add or click pills to remove.
            </p>
            <PeoplePicker
              multiple
              people={selectedPeople}
              onSelectionChanged={(e) => {
                const next = Array.isArray(e.detail) ? (e.detail as PersonInfo[]) : [];
                setSelectedPeople(next);
                pushEvent('selection-changed', {
                  count: next.length,
                  names: next.map((p) => p.name),
                });
              }}
              onPersonAdded={(e) =>
                pushEvent('person-added', { name: (e.detail as PersonInfo)?.name })
              }
              onPersonRemoved={(e) =>
                pushEvent('person-removed', { name: (e.detail as PersonInfo)?.name })
              }
            />
          </div>

          <div className="doc-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3>People Viewer (Connected)</h3>
              <code>&lt;fwc-people-viewer&gt;</code>
            </div>
            <p>
              Displays the {selectedPeople.length} people selected in the picker with list/table
              view switching and column controls.
            </p>
            <PeopleViewer
              people={selectedPeople}
              editable
              onPersonRemoved={(e) => {
                const removed = e.detail as PersonInfo;
                setSelectedPeople((prev) => prev.filter((p) => p.azureId !== removed?.azureId));
                pushEvent('viewer:person-removed', { name: removed?.name });
              }}
            />
          </div>
        </section>

        {/* 2. Person Primitives Showcase (immediate dataSource + resolver above fold) */}
        <section className="doc-grid-2">
          <div className="doc-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3>Person Avatar &amp; List Item</h3>
              <code>&lt;fwc-person-avatar&gt;</code>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
              <PersonAvatar
                key={`av-${activePerson.azureId}-${delayMs}`}
                azureId={activePerson.azureId}
                dataSource={delayMs === 0 ? activePerson : undefined}
                size={size}
                trigger="click"
              />
              <PersonListItem
                key={`li-${activePerson.azureId}-${delayMs}`}
                azureId={activePerson.azureId}
                dataSource={delayMs === 0 ? activePerson : undefined}
                size={size}
              />
            </div>

            <div style={{ paddingTop: '12px', borderTop: '1px solid var(--doc-border-subtle)' }}>
              <div
                style={{
                  fontSize: '0.78125rem',
                  fontWeight: 600,
                  marginBottom: '8px',
                  color: 'var(--doc-text-muted)',
                }}
              >
                Person Table Cell
              </div>
              <PersonTableCell
                key={`tc-${activePerson.azureId}-${delayMs}`}
                azureId={activePerson.azureId}
                dataSource={delayMs === 0 ? activePerson : undefined}
                size={size}
                showAvatar
                heading={(p) => p.name}
                subHeading={(p) => p.jobTitle}
              />
            </div>
          </div>

          <div className="doc-card" style={{ overflow: 'visible' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3>Person Card &amp; Person Select</h3>
              <code>&lt;fwc-person-card&gt;</code>
            </div>
            <PersonCard
              key={`card-${activePerson.azureId}-${delayMs}`}
              azureId={activePerson.azureId}
              dataSource={delayMs === 0 ? activePerson : undefined}
              size={size}
            />
            <div style={{ paddingTop: '12px', borderTop: '1px solid var(--doc-border-subtle)' }}>
              <div
                style={{
                  fontSize: '0.78125rem',
                  fontWeight: 600,
                  marginBottom: '8px',
                  color: 'var(--doc-text-muted)',
                }}
              >
                Single Person Select
              </div>
              <PersonSelect
                placeholder="Search person by name or UPN…"
                selectedPerson={activePerson}
                onSelect={(e) => {
                  const selected = (e.detail as { selected?: PersonInfo | null })?.selected;
                  pushEvent(
                    'person-select',
                    selected
                      ? {
                          name: selected.name,
                          upn: selected.upn,
                          accountType: selected.accountType,
                        }
                      : { selected: null },
                  );
                }}
              />
            </div>
          </div>
        </section>

        <div className="doc-events">
          <div className="doc-events__head">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>Selected People State JSON (Sanitized)</span>
              <span className="doc-pill doc-pill--accent">{selectedPeople.length} selected</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <button
                type="button"
                className="doc-segmented__btn"
                onClick={() => setSelectedPeople(MOCK_PEOPLE.slice(0, 3))}
              >
                Reset to 3 demo people
              </button>
              <button
                type="button"
                className="doc-segmented__btn"
                onClick={() => setSelectedPeople([])}
              >
                Clear all
              </button>
            </div>
          </div>
          <pre
            className="doc-code-panel__pre"
            style={{
              backgroundColor: 'var(--doc-bg-code)',
              maxHeight: '170px',
              fontSize: '0.78125rem',
            }}
          >
            <code>
              {JSON.stringify(
                selectedPeople.map((p) => ({
                  azureId: p.azureId,
                  name: p.name,
                  upn: p.upn,
                  jobTitle: p.jobTitle,
                  accountType: p.accountType,
                  avatarUrl: p.avatarUrl ? '[svg-data-uri]' : undefined,
                })),
                null,
                2,
              )}
            </code>
          </pre>
        </div>

        <EventLogStrip events={events} onClear={() => setEvents([])} />

        <CodeTabs
          standalone
          tabs={[
            {
              id: 'react',
              label: 'React (@lit/react)',
              language: 'tsx',
              code: `import { PeoplePicker, PersonAvatar, PersonProvider } from '@equinor/fusion-components-react';\nimport { createMockPersonResolver } from '@equinor/fusion-components-web/person/mock';\n\nconst resolver = createMockPersonResolver({ delayMs: ${delayMs} });\n\nexport function TeamSelector() {\n  return (\n    <PersonProvider resolver={resolver}>\n      <PersonAvatar azureId="${activePerson.azureId}" size="${size}" />\n      <PeoplePicker\n        multiple\n        resolveIds={[${selectedPeople.map((p) => `'${p.azureId}'`).join(', ')}]}\n        onSelectionChanged={(e) => console.log(e.detail)}\n      />\n    </PersonProvider>\n  );\n}`,
            },
            {
              id: 'html',
              label: 'HTML / Lit',
              language: 'html',
              code: `import '@equinor/fusion-components-web/person';\nimport '@equinor/fusion-components-web/people';\nimport { createMockPersonResolver } from '@equinor/fusion-components-web/person/mock';\n\n<fwc-person-provider>\n  <fwc-person-avatar azure-id="${activePerson.azureId}" size="${size}"></fwc-person-avatar>\n  <fwc-people-picker multiple resolve-ids="${selectedPeople.map((p) => p.azureId).join(',')}"></fwc-people-picker>\n</fwc-person-provider>\n\n<script type="module">\n  document.querySelector('fwc-person-provider').resolver = createMockPersonResolver({ delayMs: ${delayMs} });\n</script>`,
            },
            {
              id: 'bundle',
              label: 'Zero-Compile HTML',
              language: 'html',
              code: `<script type="module">\n  import 'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js';\n  import 'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/people.js';\n  import { createMockPersonResolver } from 'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/person-mock.js';\n  document.querySelector('fwc-person-provider').resolver = createMockPersonResolver({ delayMs: ${delayMs} });\n</script>\n\n<fwc-theme>\n  <fwc-person-provider>\n    <fwc-people-picker multiple></fwc-people-picker>\n  </fwc-person-provider>\n</fwc-theme>`,
            },
          ]}
        />

        <ApiReference api={PEOPLE_API} />
      </div>
    </PersonProvider>
  );
}
