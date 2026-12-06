import {
  A2uiSurface,
  type ActionPayload,
  FUSION_A2UI_CATALOG_ID,
  type ProcessableMessage,
} from '@equinor/fusion-components-react-a2ui';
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
    id: 'release-readiness',
    label: 'Release Readiness',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'release-readiness',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            service: 'Fusion Portal Telemetry',
            status: 'Ready for Production',
            version: 'v2.4.0',
            bannerMessage: 'All automated EDS v2 light/dark visual gates passed for v2.4.0.',
            changeNote:
              'Expanded A2UI v1.0 catalog with Card, Tabs, Modal, Slider, Banner, Switch, Table, and EmptyState.',
            canaryPercent: 25,
            autoRollback: true,
            confirmed: true,
            services: [
              { service: 'Portal API', region: 'Norway East', p95Ms: 42, status: 'Healthy' },
              { service: 'Telemetry Ingest', region: 'Norway East', p95Ms: 88, status: 'Healthy' },
              { service: 'People Search', region: 'West Europe', p95Ms: 64, status: 'Healthy' },
              { service: 'Context Registry', region: 'Norway East', p95Ms: 31, status: 'Healthy' },
            ],
          },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['status_banner', 'summary_card'],
            },
            {
              id: 'status_banner',
              component: 'Banner',
              variant: 'success',
              icon: 'checkCircle',
              message: { '@path': '/bannerMessage' },
            },
            {
              id: 'summary_card',
              component: 'Card',
              elevation: 'raised',
              child: 'card_body',
            },
            {
              id: 'card_body',
              component: 'Column',
              children: ['header_row', 'subtitle_txt', 'sep1', 'release_tabs'],
            },
            {
              id: 'header_row',
              component: 'Row',
              align: 'center',
              children: ['hdr_icon', 'hdr_title', 'hdr_badge'],
            },
            { id: 'hdr_icon', component: 'Icon', name: 'checkCircle' },
            { id: 'hdr_title', component: 'Text', text: { '@path': '/service' }, variant: 'h4' },
            {
              id: 'hdr_badge',
              component: 'Badge',
              text: { '@path': '/status' },
              tone: 'success',
              emphasis: 'subtle',
            },
            {
              id: 'subtitle_txt',
              component: 'Text',
              variant: 'caption',
              text: 'Release candidate v2.4.0 · Norway East',
            },
            { id: 'sep1', component: 'Divider', axis: 'horizontal' },
            {
              id: 'release_tabs',
              component: 'Tabs',
              tabs: [
                { title: 'Rollout Controls', child: 'tab_controls' },
                { title: 'Services', child: 'tab_services' },
                { title: 'Incidents', child: 'tab_incidents' },
              ],
            },
            {
              id: 'tab_controls',
              component: 'Column',
              children: [
                'canary_slider',
                'rollback_switch',
                'note_field',
                'confirm_box',
                'actions_row',
              ],
            },
            {
              id: 'canary_slider',
              component: 'Slider',
              label: 'Canary rollout traffic (%)',
              min: 0,
              max: 100,
              steps: 20,
              value: { '@path': '/canaryPercent' },
            },
            {
              id: 'rollback_switch',
              component: 'Switch',
              label: 'Enable automatic SLO rollback',
              value: { '@path': '/autoRollback' },
            },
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
              label: 'All quality gates verified',
              value: { '@path': '/confirmed' },
            },
            {
              id: 'actions_row',
              component: 'Row',
              children: ['approve_btn', 'checklist_modal', 'hold_btn'],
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
                    canaryPercent: { '@path': '/canaryPercent' },
                    autoRollback: { '@path': '/autoRollback' },
                    confirmed: { '@path': '/confirmed' },
                  },
                },
              },
            },
            { id: 'modal_trigger_txt', component: 'Text', text: 'Inspect checklist' },
            {
              id: 'modal_trigger_btn',
              component: 'Button',
              variant: 'secondary',
              child: 'modal_trigger_txt',
              action: { event: { name: 'open_checklist' } },
            },
            {
              id: 'modal_content',
              component: 'Column',
              children: ['modal_banner', 'modal_desc'],
            },
            {
              id: 'modal_banner',
              component: 'Banner',
              variant: 'info',
              message: 'Pre-flight checks verified across 4 cluster services.',
            },
            {
              id: 'modal_desc',
              component: 'Text',
              variant: 'body',
              text: 'Canary pods will monitor error budgets for 15 minutes before promoting to 100% traffic.',
            },
            {
              id: 'checklist_modal',
              component: 'Modal',
              heading: 'Release Verification Checklist',
              trigger: 'modal_trigger_btn',
              content: 'modal_content',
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
            {
              id: 'tab_services',
              component: 'Table',
              caption: 'Production Service Latencies',
              dense: true,
              striped: true,
              columns: [
                { key: 'service', label: 'Service', sortable: true },
                { key: 'region', label: 'Region', sortable: true },
                { key: 'p95Ms', label: 'p95 (ms)', numeric: true, sortable: true },
                { key: 'status', label: 'Status' },
              ],
              rows: { '@path': '/services' },
            },
            {
              id: 'tab_incidents',
              component: 'EmptyState',
              heading: 'No active incidents',
              description: 'All production services are operating within error budget targets.',
              icon: 'checkCircle',
              variant: 'info',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'tabbed-dashboard',
    label: 'Tabbed Dashboard',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'tabbed-dashboard',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            region: 'Norway East',
            nodes: [
              { node: 'aks-prod-01', cpuPct: 48, memoryPct: 62, state: 'Ready' },
              { node: 'aks-prod-02', cpuPct: 71, memoryPct: 78, state: 'Busy' },
              { node: 'aks-prod-03', cpuPct: 35, memoryPct: 54, state: 'Ready' },
            ],
          },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['dash_heading', 'dash_banner', 'dash_tabs'],
            },
            {
              id: 'dash_heading',
              component: 'Text',
              variant: 'h3',
              text: 'Platform Operations — Norway East',
            },
            {
              id: 'dash_banner',
              component: 'Banner',
              variant: 'warning',
              message: 'Ingress certificate rotation scheduled for 02:00 UTC.',
            },
            {
              id: 'dash_tabs',
              component: 'Tabs',
              tabs: [
                { title: 'Cluster Nodes', child: 'nodes_table' },
                { title: 'Health Badges', child: 'health_card' },
                { title: 'Pending Alerts', child: 'alerts_empty' },
              ],
            },
            {
              id: 'nodes_table',
              component: 'Table',
              caption: 'AKS Worker Pool',
              striped: true,
              columns: [
                { key: 'node', label: 'Node', sortable: true },
                { key: 'cpuPct', label: 'CPU (%)', numeric: true, sortable: true },
                { key: 'memoryPct', label: 'Memory (%)', numeric: true, sortable: true },
                { key: 'state', label: 'State' },
              ],
              rows: { '@path': '/nodes' },
            },
            {
              id: 'health_card',
              component: 'Card',
              variant: 'info',
              heading: 'Subsystem Status',
              child: 'badges_row',
            },
            {
              id: 'badges_row',
              component: 'Row',
              children: ['b1', 'b2', 'b3', 'b4'],
            },
            { id: 'b1', component: 'Badge', text: 'API: Healthy', tone: 'success' },
            { id: 'b2', component: 'Badge', text: 'Ingest: 180ms', tone: 'info' },
            { id: 'b3', component: 'Badge', text: 'Queue: Elevated', tone: 'warning' },
            { id: 'b4', component: 'Badge', text: 'Legacy Sync: Paused', tone: 'danger' },
            {
              id: 'alerts_empty',
              component: 'EmptyState',
              heading: 'No unacknowledged alerts',
              description: 'You are caught up on all cluster alerts in Norway East.',
              variant: 'neutral',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'interactive-form',
    label: 'Interactive Form',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'interactive-form',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            summary: 'Subsea sensor latency spike',
            priority: ['high'],
            thresholdMs: 250,
            escalate: true,
            notifyTeam: true,
          },
          components: [
            {
              id: 'root',
              component: 'Card',
              heading: 'Create Operational Ticket',
              subheading: 'All bindings update the A2UI dataModel reactively',
              child: 'form_col',
            },
            {
              id: 'form_col',
              component: 'Column',
              children: [
                'summary_field',
                'priority_picker',
                'threshold_slider',
                'escalate_switch',
                'notify_check',
                'submit_btn',
              ],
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
              id: 'threshold_slider',
              component: 'Slider',
              label: 'Alert latency threshold (ms)',
              min: 50,
              max: 500,
              steps: 9,
              value: { '@path': '/thresholdMs' },
            },
            {
              id: 'escalate_switch',
              component: 'Switch',
              label: 'Auto-escalate if unresolved in 30m',
              value: { '@path': '/escalate' },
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
                    thresholdMs: { '@path': '/thresholdMs' },
                    escalate: { '@path': '/escalate' },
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
    id: 'status-states',
    label: 'Banners & Empty States',
    messages: [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'status-states',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: { cluster: 'aks-fusion-prod-01' },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['b_info', 'b_warn', 'b_danger', 'empty_err', 'ack_btn'],
            },
            {
              id: 'b_info',
              component: 'Banner',
              variant: 'info',
              message: 'Telemetry retention window is set to 90 days.',
            },
            {
              id: 'b_warn',
              component: 'Banner',
              variant: 'warning',
              message: 'Cluster aks-fusion-prod-01 will rotate ingress certificates at 02:00 UTC.',
            },
            {
              id: 'b_danger',
              component: 'Banner',
              variant: 'danger',
              message: 'Secondary replica lag exceeded 15 seconds.',
            },
            {
              id: 'empty_err',
              component: 'EmptyState',
              heading: 'Replication stream paused',
              description: 'Resume sync after verifying certificate chain integrity.',
              variant: 'danger',
              compact: true,
            },
            { id: 'ack_lbl', component: 'Text', text: 'Acknowledge alert' },
            {
              id: 'ack_btn',
              component: 'Button',
              variant: 'primary',
              child: 'ack_lbl',
              action: {
                event: {
                  name: 'acknowledge_alert',
                  context: { cluster: { '@path': '/cluster' } },
                },
              },
            },
          ],
        },
      },
    ],
  },
];

const OVERRIDES = [
  'Text',
  'Card',
  'Tabs',
  'Modal',
  'Slider',
  'Button',
  'CheckBox',
  'ChoicePicker',
  'TextField',
  'Divider',
  'Icon',
];
const EXTENSIONS = ['Badge', 'Banner', 'EmptyState', 'Switch', 'Table'];
type QuickAddKind =
  | 'Banner'
  | 'Card'
  | 'Text'
  | 'Tabs'
  | 'Modal'
  | 'Slider'
  | 'Switch'
  | 'Table'
  | 'EmptyState'
  | 'Badge'
  | 'TextField'
  | 'ChoicePicker'
  | 'CheckBox'
  | 'Button'
  | 'Divider';

export function A2uiPlayground() {
  const [presetId, setPresetId] = useState(PRESETS[0].id);
  const [jsonText, setJsonText] = useState(() => JSON.stringify(PRESETS[0].messages, null, 2));
  const [surfaceTheme, setSurfaceTheme] = useState<'inherit' | 'light' | 'dark'>('inherit');
  const [inspectorTab, setInspectorTab] = useState<'events' | 'data'>('events');
  const [events, setEvents] = useState<LoggedEvent[]>([]);
  const [liveDataModel, setLiveDataModel] = useState<Record<string, unknown>>(() => {
    const firstSurface = (
      PRESETS[0].messages[0] as
        | { createSurface?: { dataModel?: Record<string, unknown> } }
        | undefined
    )?.createSurface;
    return firstSurface?.dataModel ?? {};
  });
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

  useEffect(() => {
    setLiveDataModel(parsed.ok ? parsed.dataModel : {});
  }, [parsed]);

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
      | { children?: string[]; child?: string }
      | undefined;
    const container =
      root && Array.isArray(root.children)
        ? root
        : root?.child
          ? (surface.components.find((c) => c.id === root.child) as
              | { children?: string[] }
              | undefined)
          : undefined;

    if (kind === 'Banner') {
      surface.components.push({
        id,
        component: 'Banner',
        variant: 'info',
        message: `Status update ${suffix}`,
      });
    } else if (kind === 'Card') {
      const bodyId = `${id}_body`;
      surface.components.push({
        id: bodyId,
        component: 'Text',
        variant: 'body',
        text: `Card content ${suffix}`,
      });
      surface.components.push({
        id,
        component: 'Card',
        heading: `Card ${suffix}`,
        elevation: 'raised',
        child: bodyId,
      });
    } else if (kind === 'Text') {
      surface.components.push({
        id,
        component: 'Text',
        variant: 'h4',
        text: `Heading ${suffix}`,
      });
    } else if (kind === 'Tabs') {
      const p1 = `${id}_p1`;
      const p2 = `${id}_p2`;
      surface.components.push(
        { id: p1, component: 'Text', text: `First tab content (${suffix})` },
        { id: p2, component: 'Text', text: `Second tab content (${suffix})` },
        {
          id,
          component: 'Tabs',
          tabs: [
            { title: 'Tab A', child: p1 },
            { title: 'Tab B', child: p2 },
          ],
        },
      );
    } else if (kind === 'Modal') {
      const triggerLbl = `${id}_trigger_lbl`;
      const triggerBtn = `${id}_trigger`;
      const contentTxt = `${id}_content`;
      surface.components.push(
        { id: triggerLbl, component: 'Text', text: `Open modal ${suffix}` },
        {
          id: triggerBtn,
          component: 'Button',
          variant: 'secondary',
          child: triggerLbl,
          action: { event: { name: `open_modal_${suffix}` } },
        },
        { id: contentTxt, component: 'Text', text: `Modal body content ${suffix}.` },
        {
          id,
          component: 'Modal',
          heading: `Dialog ${suffix}`,
          trigger: triggerBtn,
          content: contentTxt,
        },
      );
    } else if (kind === 'Slider') {
      surface.dataModel = { ...(surface.dataModel ?? {}), [`slider_${suffix}`]: 50 };
      surface.components.push({
        id,
        component: 'Slider',
        label: `Threshold ${suffix}`,
        min: 0,
        max: 100,
        steps: 10,
        value: { '@path': `/slider_${suffix}` },
      });
    } else if (kind === 'Switch') {
      surface.dataModel = { ...(surface.dataModel ?? {}), [`switch_${suffix}`]: true };
      surface.components.push({
        id,
        component: 'Switch',
        label: `Feature toggle ${suffix}`,
        value: { '@path': `/switch_${suffix}` },
      });
    } else if (kind === 'Table') {
      const dataKey = `table_rows_${suffix}`;
      surface.dataModel = {
        ...(surface.dataModel ?? {}),
        [dataKey]: [
          { item: 'Alpha', score: 94 },
          { item: 'Beta', score: 87 },
        ],
      };
      surface.components.push({
        id,
        component: 'Table',
        caption: `Metrics ${suffix}`,
        dense: true,
        striped: true,
        columns: [
          { key: 'item', label: 'Item', sortable: true },
          { key: 'score', label: 'Score', numeric: true, sortable: true },
        ],
        rows: { '@path': `/${dataKey}` },
      });
    } else if (kind === 'EmptyState') {
      surface.components.push({
        id,
        component: 'EmptyState',
        heading: `No records yet (${suffix})`,
        description: 'Connect a data source to populate this panel.',
        variant: 'neutral',
        compact: true,
      });
    } else if (kind === 'Badge') {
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

    if (container && Array.isArray(container.children)) {
      container.children.push(id);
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
            EDS v2 overrides:
          </span>
          {OVERRIDES.map((name) => (
            <span key={name} className="doc-pill doc-pill--accent">
              {name}
            </span>
          ))}
          <span
            style={{
              fontSize: '0.75rem',
              color: 'var(--doc-text-muted)',
              fontWeight: 600,
              marginLeft: '6px',
            }}
          >
            Extensions:
          </span>
          {EXTENSIONS.map((name) => (
            <span key={name} className="doc-pill">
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
                'Banner',
                'Card',
                'Text',
                'Tabs',
                'Modal',
                'Slider',
                'Switch',
                'Table',
                'EmptyState',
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
                <A2uiSurface
                  messages={parsed.messages}
                  onAction={(e) => handleAction(e.detail)}
                  onDataChange={(e) => setLiveDataModel(e.detail.dataModel)}
                />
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
                <code>{JSON.stringify(parsed.ok ? liveDataModel : {}, null, 2)}</code>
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
            label: 'React (@equinor/fusion-components-react-a2ui)',
            language: 'tsx',
            code: `import { A2uiSurface, FUSION_A2UI_CATALOG_ID } from '@equinor/fusion-components-react-a2ui';\n\nexport function AgentPanel({ messages }) {\n  return (\n    <A2uiSurface\n      messages={messages}\n      onAction={(e) => console.log('A2UI action:', e.detail)}\n    />\n  );\n}`,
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
