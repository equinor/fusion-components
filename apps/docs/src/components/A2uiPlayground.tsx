import { A2uiSurface, FUSION_A2UI_CATALOG_ID } from '@equinor/fusion-components-react/a2ui';
import type { ActionPayload, ProcessableMessage } from '@equinor/fusion-components-web-a2ui';
import { useEffect, useMemo, useState } from 'react';
import { copyText } from '../utils/clipboard.js';
import { CodeTabs } from './CodeTabs.tsx';
import type { LoggedEvent } from './EventLogStrip.tsx';

interface A2uiPreset {
  id: string;
  label: string;
  messages: ProcessableMessage[];
}

const PRESETS: A2uiPreset[] = [
  {
    id: 'release-gate',
    label: 'Release Gate',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'release-gate',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            service: 'Fusion Portal Telemetry',
            status: 'Ready for Production',
            version: 'v2.4.0',
            changeNote: 'Validated EDS v2 color tokens across all 44 components.',
            confirmed: true,
          },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['header_row', 'sep1', 'note_field', 'confirm_box', 'actions_row'],
            },
            {
              id: 'header_row',
              component: 'Row',
              children: ['hdr_icon', 'hdr_title', 'hdr_badge'],
            },
            { id: 'hdr_icon', component: 'Icon', name: 'checkCircle' },
            { id: 'hdr_title', component: 'Text', text: { '@path': '/service' }, variant: 'body' },
            {
              id: 'hdr_badge',
              component: 'Badge',
              text: { '@path': '/status' },
              tone: 'success',
              emphasis: 'subtle',
            },
            { id: 'sep1', component: 'Divider', axis: 'horizontal' },
            {
              id: 'note_field',
              component: 'TextField',
              label: 'Release summary',
              variant: 'longText',
              value: { '@path': '/changeNote' },
            },
            {
              id: 'confirm_box',
              component: 'CheckBox',
              label: 'All quality gates passed',
              value: { '@path': '/confirmed' },
            },
            {
              id: 'actions_row',
              component: 'Row',
              children: ['approve_btn', 'hold_btn'],
            },
            { id: 'approve_txt', component: 'Text', text: 'Approve release' },
            {
              id: 'approve_btn',
              component: 'Button',
              variant: 'primary',
              child: 'approve_txt',
              action: {
                event: {
                  name: 'approve_release',
                  context: {
                    version: { '@path': '/version' },
                    confirmed: { '@path': '/confirmed' },
                  },
                },
              },
            },
            { id: 'hold_txt', component: 'Text', text: 'Hold deployment' },
            {
              id: 'hold_btn',
              component: 'Button',
              variant: 'danger',
              child: 'hold_txt',
              action: {
                event: {
                  name: 'hold_deployment',
                  context: { version: { '@path': '/version' } },
                },
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'support-ticket',
    label: 'Support Ticket',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'support-ticket',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            summary: 'Subsea sensor latency spike',
            priority: ['high'],
            notifyTeam: true,
          },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['title', 'summary_field', 'priority_picker', 'notify_check', 'submit_btn'],
            },
            {
              id: 'title',
              component: 'Text',
              text: '**Create Operational Ticket**',
              variant: 'body',
            },
            {
              id: 'summary_field',
              component: 'TextField',
              label: 'Incident summary',
              value: { '@path': '/summary' },
            },
            {
              id: 'priority_picker',
              component: 'ChoicePicker',
              label: 'Severity',
              variant: 'mutuallyExclusive',
              value: { '@path': '/priority' },
              options: [
                { label: 'Low', value: 'low' },
                { label: 'Medium', value: 'medium' },
                { label: 'High', value: 'high' },
              ],
            },
            {
              id: 'notify_check',
              component: 'CheckBox',
              label: 'Notify on-call channel',
              value: { '@path': '/notifyTeam' },
            },
            { id: 'submit_lbl', component: 'Text', text: 'Submit ticket' },
            {
              id: 'submit_btn',
              component: 'Button',
              variant: 'primary',
              child: 'submit_lbl',
              action: {
                event: {
                  name: 'create_ticket',
                  context: {
                    summary: { '@path': '/summary' },
                    priority: { '@path': '/priority' },
                  },
                },
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'service-health',
    label: 'Service Health',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'service-health',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: { region: 'Norway East' },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['heading', 'badges', 'sep', 'refresh_btn'],
            },
            {
              id: 'heading',
              component: 'Text',
              text: '**Platform Health — Norway East**',
              variant: 'body',
            },
            {
              id: 'badges',
              component: 'Row',
              children: ['b1', 'b2', 'b3', 'b4'],
            },
            {
              id: 'b1',
              component: 'Badge',
              text: 'API: Healthy',
              tone: 'success',
              emphasis: 'subtle',
            },
            {
              id: 'b2',
              component: 'Badge',
              text: 'Ingest: 180ms',
              tone: 'info',
              emphasis: 'subtle',
            },
            {
              id: 'b3',
              component: 'Badge',
              text: 'Queue: Elevated',
              tone: 'warning',
              emphasis: 'subtle',
            },
            {
              id: 'b4',
              component: 'Badge',
              text: 'Legacy Sync: Paused',
              tone: 'danger',
              emphasis: 'subtle',
            },
            { id: 'sep', component: 'Divider', axis: 'horizontal' },
            { id: 'ref_lbl', component: 'Text', text: 'Run diagnostics' },
            {
              id: 'refresh_btn',
              component: 'Button',
              variant: 'secondary',
              child: 'ref_lbl',
              action: {
                event: { name: 'run_diagnostics', context: { region: { '@path': '/region' } } },
              },
            },
          ],
        },
      },
    ],
  },
  {
    id: 'alert-banner',
    label: 'Alert Banner',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'alert-banner',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: { cluster: 'aks-fusion-prod-01' },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['top', 'msg', 'ack_btn'],
            },
            { id: 'top', component: 'Row', children: ['warn_icon', 'warn_badge'] },
            { id: 'warn_icon', component: 'Icon', name: 'warning' },
            {
              id: 'warn_badge',
              component: 'Badge',
              text: 'Maintenance Window',
              tone: 'warning',
              emphasis: 'strong',
            },
            {
              id: 'msg',
              component: 'Text',
              text: 'Cluster aks-fusion-prod-01 will rotate ingress certificates at 02:00 UTC.',
            },
            { id: 'ack_lbl', component: 'Text', text: 'Acknowledge alert' },
            {
              id: 'ack_btn',
              component: 'Button',
              variant: 'primary',
              child: 'ack_lbl',
              action: {
                event: { name: 'acknowledge_alert', context: { cluster: { '@path': '/cluster' } } },
              },
            },
          ],
        },
      },
    ],
  },
];

const OVERRIDES = ['Button', 'Badge', 'CheckBox', 'ChoicePicker', 'TextField', 'Divider', 'Icon'];
type QuickAddKind = 'Badge' | 'TextField' | 'ChoicePicker' | 'CheckBox' | 'Button' | 'Divider';

export function A2uiPlayground() {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [jsonText, setJsonText] = useState(() => JSON.stringify(PRESETS[0].messages, null, 2));
  const [surfaceTheme, setSurfaceTheme] = useState<'inherit' | 'light' | 'dark'>('inherit');
  const [inspectorTab, setInspectorTab] = useState<'events' | 'data'>('events');
  const [events, setEvents] = useState<LoggedEvent[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const presetParam = new URLSearchParams(window.location.search).get('preset');
    const found = presetParam ? PRESETS.find((p) => p.id === presetParam) : undefined;
    if (found) {
      setPresetId(found.id);
      setJsonText(JSON.stringify(found.messages, null, 2));
    }
  }, []);

  const parsed = useMemo(() => {
    try {
      const value = JSON.parse(jsonText) as ProcessableMessage[];
      if (!Array.isArray(value)) {
        return { ok: false as const, error: 'Payload must be a JSON array of A2UI v1.0 messages.' };
      }
      const firstSurface = (
        value[0] as
          | { createSurface?: { components?: unknown[]; dataModel?: Record<string, unknown> } }
          | undefined
      )?.createSurface;
      return {
        ok: true as const,
        messages: value,
        componentCount: Array.isArray(firstSurface?.components)
          ? firstSurface.components.length
          : 0,
        dataModel: firstSurface?.dataModel ?? {},
      };
    } catch (err) {
      return {
        ok: false as const,
        error: err instanceof Error ? err.message : 'Invalid JSON payload.',
      };
    }
  }, [jsonText]);

  const selectPreset = (id: string) => {
    const preset = PRESETS.find((p) => p.id === id);
    if (!preset) {
      return;
    }
    setPresetId(id);
    setJsonText(JSON.stringify(preset.messages, null, 2));
    if (typeof window !== 'undefined') {
      const nextUrl = `${window.location.pathname}?preset=${encodeURIComponent(id)}`;
      window.history.replaceState(null, '', nextUrl);
    }
  };

  const quickAddWidget = (kind: QuickAddKind) => {
    if (!parsed.ok) {
      return;
    }
    const clone = JSON.parse(JSON.stringify(parsed.messages)) as Array<{
      createSurface?: {
        components?: Array<Record<string, unknown>>;
        dataModel?: Record<string, unknown>;
      };
    }>;
    const surface = clone[0]?.createSurface;
    if (!surface || !Array.isArray(surface.components)) {
      return;
    }
    const suffix = String(surface.components.length + 1);
    const id = `${kind.toLowerCase()}_${suffix}`;
    const root = surface.components.find((c) => c.id === 'root') as
      | { children?: string[] }
      | undefined;

    if (kind === 'Badge') {
      surface.components.push({
        id,
        component: 'Badge',
        text: 'New Badge',
        tone: 'info',
        emphasis: 'subtle',
      });
    } else if (kind === 'TextField') {
      surface.dataModel = { ...(surface.dataModel ?? {}), [`field_${suffix}`]: '' };
      surface.components.push({
        id,
        component: 'TextField',
        label: `Field ${suffix}`,
        value: { '@path': `/field_${suffix}` },
      });
    } else if (kind === 'ChoicePicker') {
      surface.dataModel = { ...(surface.dataModel ?? {}), [`choice_${suffix}`]: ['opt1'] };
      surface.components.push({
        id,
        component: 'ChoicePicker',
        label: `Choice ${suffix}`,
        variant: 'mutuallyExclusive',
        value: { '@path': `/choice_${suffix}` },
        options: [
          { label: 'Option 1', value: 'opt1' },
          { label: 'Option 2', value: 'opt2' },
        ],
      });
    } else if (kind === 'CheckBox') {
      surface.dataModel = { ...(surface.dataModel ?? {}), [`flag_${suffix}`]: false };
      surface.components.push({
        id,
        component: 'CheckBox',
        label: `Confirm item ${suffix}`,
        value: { '@path': `/flag_${suffix}` },
      });
    } else if (kind === 'Divider') {
      surface.components.push({ id, component: 'Divider', axis: 'horizontal' });
    } else if (kind === 'Button') {
      const labelId = `${id}_label`;
      surface.components.push({ id: labelId, component: 'Text', text: `Action ${suffix}` });
      surface.components.push({
        id,
        component: 'Button',
        variant: 'primary',
        child: labelId,
        action: { event: { name: `custom_action_${suffix}` } },
      });
    }

    if (root && Array.isArray(root.children)) {
      root.children.push(id);
    }
    setJsonText(JSON.stringify(clone, null, 2));
  };

  const handleAction = (payload: ActionPayload) => {
    const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
    setEvents((prev) =>
      [
        {
          id: Date.now() + Math.random(),
          time,
          name: payload.name,
          detail: JSON.stringify(payload.context ?? {}),
        },
        ...prev,
      ].slice(0, 20),
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div
        className="doc-card"
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <div className="doc-segmented" role="tablist" aria-label="A2UI Presets">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              className="doc-segmented__btn"
              aria-selected={presetId === p.id}
              onClick={() => selectPreset(p.id)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--doc-text-muted)', fontWeight: 600 }}>
            Catalog overrides:
          </span>
          {OVERRIDES.map((name) => (
            <span key={name} className="doc-pill doc-pill--accent">
              {name}
            </span>
          ))}
        </div>
      </div>

      <div className="doc-studio-grid">
        <div className="doc-studio-pane">
          <div className="doc-studio-pane__head">
            <span>A2UI v1.0 Payload</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <span
                className="doc-pill"
                style={
                  parsed.ok
                    ? { color: 'var(--eds-color-text-success-subtle, #20691f)' }
                    : { color: 'var(--eds-color-text-danger-subtle, #a50827)' }
                }
              >
                {parsed.ok ? `Valid v1.0 · ${parsed.componentCount} nodes` : 'Syntax Error'}
              </span>
              <button
                type="button"
                className="doc-segmented__btn"
                onClick={() => {
                  if (parsed.ok) {
                    setJsonText(JSON.stringify(parsed.messages, null, 2));
                  }
                }}
              >
                Format
              </button>
              <button
                type="button"
                className="doc-segmented__btn"
                onClick={() => selectPreset(presetId)}
              >
                Reset
              </button>
              <button
                type="button"
                className="doc-segmented__btn"
                onClick={async () => {
                  const ok = await copyText(jsonText);
                  if (ok) {
                    setCopied(true);
                    setTimeout(() => setCopied(false), 1500);
                  }
                }}
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="doc-presets">
            <span className="doc-presets__label">Quick Add</span>
            {(
              [
                'Badge',
                'TextField',
                'ChoicePicker',
                'CheckBox',
                'Button',
                'Divider',
              ] as QuickAddKind[]
            ).map((kind) => (
              <button
                key={kind}
                type="button"
                className="doc-preset-chip"
                disabled={!parsed.ok}
                onClick={() => quickAddWidget(kind)}
              >
                + {kind}
              </button>
            ))}
          </div>

          {!parsed.ok && (
            <div
              style={{ padding: '10px 14px', borderBottom: '1px solid var(--doc-border-subtle)' }}
            >
              <div className="doc-alert-error" role="alert">
                {parsed.error}
              </div>
            </div>
          )}
          <textarea
            aria-label="A2UI JSON messages"
            className="doc-json-editor"
            spellCheck={false}
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          <div className="doc-studio-pane doc-studio-pane--accent">
            <div className="doc-studio-pane__head">
              <span>
                Live Surface — <code>&lt;fwc-a2ui-surface&gt;</code>
              </span>
              <fieldset
                className="doc-segmented"
                style={{ margin: 0 }}
                aria-label="Surface color scheme"
              >
                {(['inherit', 'light', 'dark'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    className="doc-segmented__btn"
                    aria-pressed={surfaceTheme === mode}
                    onClick={() => setSurfaceTheme(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </fieldset>
            </div>
            <div
              className="doc-studio-pane__body"
              data-color-scheme={surfaceTheme === 'inherit' ? undefined : surfaceTheme}
              style={{
                backgroundColor:
                  surfaceTheme === 'dark'
                    ? '#12181d'
                    : surfaceTheme === 'light'
                      ? '#ffffff'
                      : 'var(--doc-bg-stage)',
              }}
            >
              {parsed.ok ? (
                <A2uiSurface messages={parsed.messages} onAction={(e) => handleAction(e.detail)} />
              ) : (
                <div className="doc-alert-error">
                  Fix JSON syntax on the left to render surface.
                </div>
              )}
            </div>
          </div>

          <div className="doc-events">
            <div className="doc-events__head">
              <div className="doc-segmented" role="tablist" aria-label="Surface inspector">
                <button
                  type="button"
                  role="tab"
                  className="doc-segmented__btn"
                  aria-selected={inspectorTab === 'events'}
                  onClick={() => setInspectorTab('events')}
                >
                  Action Events ({events.length})
                </button>
                <button
                  type="button"
                  role="tab"
                  className="doc-segmented__btn"
                  aria-selected={inspectorTab === 'data'}
                  onClick={() => setInspectorTab('data')}
                >
                  Data Model
                </button>
              </div>
              {inspectorTab === 'events' && events.length > 0 && (
                <button type="button" className="doc-segmented__btn" onClick={() => setEvents([])}>
                  Clear
                </button>
              )}
            </div>
            {inspectorTab === 'events' ? (
              <div className="doc-events__body" aria-live="polite">
                {events.length === 0 ? (
                  <span style={{ color: 'var(--doc-text-muted)' }}>
                    Click an A2UI button above to inspect dispatched action payloads.
                  </span>
                ) : (
                  events.map((ev) => (
                    <div key={ev.id} className="doc-events__row">
                      <span className="doc-events__time">{ev.time}</span>
                      <span className="doc-events__name">{ev.name}</span>
                      {ev.detail && <span>{ev.detail}</span>}
                    </div>
                  ))
                )}
              </div>
            ) : (
              <pre
                className="doc-code-panel__pre"
                style={{
                  backgroundColor: 'var(--doc-bg-code)',
                  maxHeight: '200px',
                  fontSize: '0.78125rem',
                }}
              >
                <code>{JSON.stringify(parsed.ok ? parsed.dataModel : {}, null, 2)}</code>
              </pre>
            )}
          </div>
        </div>
      </div>

      <CodeTabs
        standalone
        tabs={[
          {
            id: 'react',
            label: 'React (@equinor/fusion-components-react/a2ui)',
            language: 'tsx',
            code: `import { A2uiSurface, FUSION_A2UI_CATALOG_ID } from '@equinor/fusion-components-react/a2ui';\n\nexport function AgentPanel({ messages }) {\n  return (\n    <A2uiSurface\n      messages={messages}\n      onAction={(e) => console.log('A2UI action:', e.detail)}\n    />\n  );\n}`,
          },
          {
            id: 'web',
            label: 'Web Component (<fwc-a2ui-surface>)',
            language: 'html',
            code: `import '@equinor/fusion-components-web-a2ui';\n\nconst surface = document.createElement('fwc-a2ui-surface');\nsurface.messages = messages;\nsurface.addEventListener('fusion-a2ui-action', (e) => console.log(e.detail));\ndocument.body.append(surface);`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/a2ui/surface.js"></script>\n\n<fwc-theme>\n  <fwc-a2ui-surface></fwc-a2ui-surface>\n</fwc-theme>`,
          },
        ]}
      />
    </div>
  );
}
