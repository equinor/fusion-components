import { FUSION_A2UI_CATALOG_ID, type ProcessableMessage } from '@equinor/fusion-components-a2ui';
import {
  A2uiSurface,
  Badge,
  Button,
  type FusionBadgeEmphasis,
  type FusionBadgeSize,
  type FusionBadgeTone,
  type FusionButtonSize,
  type FusionButtonVariant,
} from '@equinor/fusion-components-react';
import {
  FUSION_BADGE_TAG,
  FUSION_BUTTON_TAG,
  type FusionBadge,
  type FusionButton,
  type FusionButtonClickDetail,
} from '@equinor/fusion-components-web';
import { useEffect, useMemo, useRef, useState } from 'react';

type LogEntry = {
  id: number;
  text: string;
};

type TabId = 'web' | 'react' | 'a2ui';

const A2UI_PRESETS: Record<string, readonly ProcessableMessage[]> = {
  releaseGate: [
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'playground_release_gate',
        catalogId: FUSION_A2UI_CATALOG_ID,
        dataModel: {
          status: 'Ready for production',
          version: 'v0.1.0',
          environment: 'prod-weu',
        },
        components: [
          {
            id: 'root',
            component: 'Column',
            children: ['header_row', 'summary_text', 'actions_row'],
          },
          {
            id: 'header_row',
            component: 'Row',
            children: ['title_text', 'status_badge'],
          },
          {
            id: 'title_text',
            component: 'Text',
            text: 'Fusion Components Release Gate',
          },
          {
            id: 'status_badge',
            component: 'Badge',
            text: { '@path': '/status' },
            tone: 'success',
            emphasis: 'strong',
          },
          {
            id: 'summary_text',
            component: 'Text',
            text: 'All Lit 3, React wrapper, and A2UI catalog checks passed.',
            variant: 'caption',
          },
          {
            id: 'actions_row',
            component: 'Row',
            children: ['approve_btn', 'rollback_btn'],
          },
          {
            id: 'approve_label',
            component: 'Text',
            text: 'Approve release',
          },
          {
            id: 'approve_btn',
            component: 'Button',
            variant: 'primary',
            child: 'approve_label',
            action: {
              event: {
                name: 'approve_release',
                context: {
                  version: { '@path': '/version' },
                  environment: { '@path': '/environment' },
                },
              },
            },
          },
          {
            id: 'rollback_label',
            component: 'Text',
            text: 'Hold deployment',
          },
          {
            id: 'rollback_btn',
            component: 'Button',
            variant: 'danger',
            child: 'rollback_label',
            action: {
              event: {
                name: 'hold_deployment',
                context: {
                  version: { '@path': '/version' },
                },
              },
            },
          },
        ],
      },
    },
  ],
  alertBanner: [
    {
      version: '1.0',
      createSurface: {
        surfaceId: 'playground_alert',
        catalogId: FUSION_A2UI_CATALOG_ID,
        dataModel: {
          severity: 'Degraded latency',
          service: 'fusion-context-api',
        },
        components: [
          {
            id: 'root',
            component: 'Column',
            children: ['alert_badge', 'alert_message', 'inspect_btn'],
          },
          {
            id: 'alert_badge',
            component: 'Badge',
            text: { '@path': '/severity' },
            tone: 'warning',
            emphasis: 'subtle',
          },
          {
            id: 'alert_message',
            component: 'Text',
            text: 'P95 response time exceeded 400ms on North Europe cluster.',
          },
          {
            id: 'inspect_label',
            component: 'Text',
            text: 'Open telemetry',
          },
          {
            id: 'inspect_btn',
            component: 'Button',
            variant: 'secondary',
            child: 'inspect_label',
            action: {
              event: {
                name: 'inspect_telemetry',
                context: {
                  service: { '@path': '/service' },
                },
              },
            },
          },
        ],
      },
    },
  ],
};

function NativeWebComponentsStage(props: {
  buttonLabel: string;
  buttonVariant: FusionButtonVariant;
  buttonSize: FusionButtonSize;
  buttonDisabled: boolean;
  badgeLabel: string;
  badgeTone: FusionBadgeTone;
  badgeEmphasis: FusionBadgeEmphasis;
  badgeSize: FusionBadgeSize;
  onLog: (entry: string) => void;
}) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const onLogRef = useRef(props.onLog);
  onLogRef.current = props.onLog;

  useEffect(() => {
    const container = hostRef.current;
    if (!container) {
      return;
    }

    container.innerHTML = '';

    const buttonEl = document.createElement(FUSION_BUTTON_TAG) as FusionButton;
    buttonEl.variant = props.buttonVariant;
    buttonEl.size = props.buttonSize;
    buttonEl.disabled = props.buttonDisabled;
    buttonEl.textContent = props.buttonLabel;

    const handleClick = (event: Event) => {
      const detail = (event as CustomEvent<FusionButtonClickDetail>).detail;
      onLogRef.current(`[web] <fusion-button> fusion-click (variant=${detail.variant})`);
    };
    buttonEl.addEventListener('fusion-click', handleClick);

    const badgeEl = document.createElement(FUSION_BADGE_TAG) as FusionBadge;
    badgeEl.tone = props.badgeTone;
    badgeEl.emphasis = props.badgeEmphasis;
    badgeEl.size = props.badgeSize;
    badgeEl.textContent = props.badgeLabel;

    container.append(buttonEl, badgeEl);

    return () => {
      buttonEl.removeEventListener('fusion-click', handleClick);
    };
  }, [
    props.buttonLabel,
    props.buttonVariant,
    props.buttonSize,
    props.buttonDisabled,
    props.badgeLabel,
    props.badgeTone,
    props.badgeEmphasis,
    props.badgeSize,
  ]);

  return <div ref={hostRef} className="preview-box" />;
}

export function Playground() {
  const [activeTab, setActiveTab] = useState<TabId>('web');

  const [buttonLabel, setButtonLabel] = useState('Deploy component');
  const [buttonVariant, setButtonVariant] = useState<FusionButtonVariant>('primary');
  const [buttonSize, setButtonSize] = useState<FusionButtonSize>('md');
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const [badgeLabel, setBadgeLabel] = useState('Operational');
  const [badgeTone, setBadgeTone] = useState<FusionBadgeTone>('success');
  const [badgeEmphasis, setBadgeEmphasis] = useState<FusionBadgeEmphasis>('subtle');
  const [badgeSize, setBadgeSize] = useState<FusionBadgeSize>('md');

  const [a2uiJson, setA2uiJson] = useState(() => JSON.stringify(A2UI_PRESETS.releaseGate, null, 2));
  const nextLogId = useRef(1);
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 0,
      text: 'Playground ready. Interact with any component to inspect live events.',
    },
  ]);

  const appendLog = (entry: string) => {
    const stamp = new Date().toLocaleTimeString();
    const id = nextLogId.current++;
    setLogs((prev) => [{ id, text: `${stamp}  ${entry}` }, ...prev].slice(0, 12));
  };

  const parsedA2ui = useMemo(() => {
    try {
      const value = JSON.parse(a2uiJson) as readonly ProcessableMessage[];
      if (!Array.isArray(value)) {
        return {
          messages: undefined,
          parseError: 'A2UI payload must be a JSON array of protocol messages.',
        };
      }
      return { messages: value, parseError: undefined };
    } catch (error) {
      return {
        messages: undefined,
        parseError: error instanceof Error ? error.message : 'Invalid JSON payload.',
      };
    }
  }, [a2uiJson]);

  return (
    <section id="playground" className="playground" aria-label="Interactive component playground">
      <div className="playground-tabs" role="tablist" aria-label="Target runtime">
        <button
          type="button"
          role="tab"
          className="tab-button"
          aria-selected={activeTab === 'web'}
          onClick={() => setActiveTab('web')}
        >
          Web Components (Lit 3)
        </button>
        <button
          type="button"
          role="tab"
          className="tab-button"
          aria-selected={activeTab === 'react'}
          onClick={() => setActiveTab('react')}
        >
          React (@lit/react)
        </button>
        <button
          type="button"
          role="tab"
          className="tab-button"
          aria-selected={activeTab === 'a2ui'}
          onClick={() => setActiveTab('a2ui')}
        >
          A2UI Surface (&lt;fusion-a2ui-surface&gt;)
        </button>
      </div>

      {activeTab !== 'a2ui' ? (
        <div className="playground-grid">
          <div className="card controls">
            <h3>Component props</h3>
            <label className="field">
              Button label
              <input
                type="text"
                value={buttonLabel}
                onChange={(e) => setButtonLabel(e.target.value)}
              />
            </label>
            <label className="field">
              Button variant
              <select
                value={buttonVariant}
                onChange={(e) => setButtonVariant(e.target.value as FusionButtonVariant)}
              >
                <option value="primary">primary</option>
                <option value="secondary">secondary</option>
                <option value="ghost">ghost</option>
                <option value="danger">danger</option>
              </select>
            </label>
            <label className="field">
              Button size
              <select
                value={buttonSize}
                onChange={(e) => setButtonSize(e.target.value as FusionButtonSize)}
              >
                <option value="sm">sm</option>
                <option value="md">md</option>
                <option value="lg">lg</option>
              </select>
            </label>
            <label className="field-checkbox">
              <input
                type="checkbox"
                checked={buttonDisabled}
                onChange={(e) => setButtonDisabled(e.target.checked)}
              />
              Button disabled
            </label>

            <label className="field">
              Badge text
              <input
                type="text"
                value={badgeLabel}
                onChange={(e) => setBadgeLabel(e.target.value)}
              />
            </label>
            <label className="field">
              Badge tone
              <select
                value={badgeTone}
                onChange={(e) => setBadgeTone(e.target.value as FusionBadgeTone)}
              >
                <option value="neutral">neutral</option>
                <option value="accent">accent</option>
                <option value="info">info</option>
                <option value="success">success</option>
                <option value="warning">warning</option>
                <option value="danger">danger</option>
              </select>
            </label>
            <label className="field">
              Badge emphasis
              <select
                value={badgeEmphasis}
                onChange={(e) => setBadgeEmphasis(e.target.value as FusionBadgeEmphasis)}
              >
                <option value="subtle">subtle</option>
                <option value="strong">strong</option>
              </select>
            </label>
            <label className="field">
              Badge size
              <select
                value={badgeSize}
                onChange={(e) => setBadgeSize(e.target.value as FusionBadgeSize)}
              >
                <option value="sm">sm</option>
                <option value="md">md</option>
              </select>
            </label>
          </div>

          <div className="stage">
            {activeTab === 'web' ? (
              <>
                <NativeWebComponentsStage
                  buttonLabel={buttonLabel}
                  buttonVariant={buttonVariant}
                  buttonSize={buttonSize}
                  buttonDisabled={buttonDisabled}
                  badgeLabel={badgeLabel}
                  badgeTone={badgeTone}
                  badgeEmphasis={badgeEmphasis}
                  badgeSize={badgeSize}
                  onLog={appendLog}
                />
                <pre className="code-block">
                  <code>{`import '@equinor/fusion-components-web/button';
import '@equinor/fusion-components-web/badge';

<fusion-button variant="${buttonVariant}" size="${buttonSize}"${buttonDisabled ? ' disabled' : ''}>
  ${buttonLabel}
</fusion-button>
<fusion-badge tone="${badgeTone}" emphasis="${badgeEmphasis}" size="${badgeSize}">
  ${badgeLabel}
</fusion-badge>`}</code>
                </pre>
              </>
            ) : (
              <>
                <div className="preview-box">
                  <Button
                    variant={buttonVariant}
                    size={buttonSize}
                    disabled={buttonDisabled}
                    onFusionClick={(event) => {
                      appendLog(`[react] <Button> onFusionClick (variant=${event.detail.variant})`);
                    }}
                  >
                    {buttonLabel}
                  </Button>
                  <Badge tone={badgeTone} emphasis={badgeEmphasis} size={badgeSize}>
                    {badgeLabel}
                  </Badge>
                </div>
                <pre className="code-block">
                  <code>{`import { Button } from '@equinor/fusion-components-react/button';
import { Badge } from '@equinor/fusion-components-react/badge';

<Button variant="${buttonVariant}" size="${buttonSize}"${buttonDisabled ? ' disabled' : ''} onFusionClick={handleClick}>
  ${buttonLabel}
</Button>
<Badge tone="${badgeTone}" emphasis="${badgeEmphasis}" size="${badgeSize}">
  ${badgeLabel}
</Badge>`}</code>
                </pre>
              </>
            )}

            <div className="card">
              <h3>Live event log</h3>
              <ul className="event-log">
                {logs.map((entry) => (
                  <li key={entry.id}>{entry.text}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="playground-grid">
          <div className="card controls">
            <h3>A2UI v1.0 messages</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="tab-button"
                onClick={() => setA2uiJson(JSON.stringify(A2UI_PRESETS.releaseGate, null, 2))}
              >
                Release Gate preset
              </button>
              <button
                type="button"
                className="tab-button"
                onClick={() => setA2uiJson(JSON.stringify(A2UI_PRESETS.alertBanner, null, 2))}
              >
                Alert Banner preset
              </button>
            </div>
            <label className="field">
              JSON payload (live-evaluated)
              <textarea
                className="json-editor"
                value={a2uiJson}
                onChange={(e) => setA2uiJson(e.target.value)}
                spellCheck={false}
              />
            </label>
            {parsedA2ui.parseError ? (
              <div className="parse-error" role="alert">
                JSON parse error: {parsedA2ui.parseError}
              </div>
            ) : null}
          </div>

          <div className="stage">
            <div className="card">
              <h3>Rendered &lt;fusion-a2ui-surface&gt;</h3>
              <A2uiSurface
                messages={parsedA2ui.messages}
                onAction={(event) => {
                  appendLog(
                    `[a2ui] action=${event.detail.name} context=${JSON.stringify(event.detail.context)}`,
                  );
                }}
                onError={(event) => {
                  appendLog(`[a2ui] error=${JSON.stringify(event.detail.errors[0])}`);
                }}
              />
            </div>

            <div className="card">
              <h3>Live A2UI action log</h3>
              <ul className="event-log">
                {logs.map((entry) => (
                  <li key={entry.id}>{entry.text}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
