import { MarkdownEditor, MarkdownViewer } from '@equinor/fusion-components-markdown/react';
import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  DateRange,
  DateTime,
  Divider,
  DotsProgress,
  FormField,
  type FusionBadgeEmphasis,
  type FusionBadgeSize,
  type FusionBadgeTone,
  type FusionButtonSize,
  type FusionButtonVariant,
  Icon,
  IconButton,
  IconButtonToggle,
  LinkButton,
  List,
  ListItem,
  PeoplePicker,
  PeopleViewer,
  PersonAvatar,
  PersonCard,
  type PersonInfo,
  PersonListItem,
  PersonProvider,
  type PersonResolver,
  PersonSelect,
  Popover,
  Radio,
  Select,
  Skeleton,
  StarProgress,
  Switch,
  TextArea,
  TextInput,
} from '@equinor/fusion-components-react';
import {
  A2uiSurface,
  FUSION_A2UI_CATALOG_ID,
  type ProcessableMessage,
} from '@equinor/fusion-components-react/a2ui';
import {
  FUSION_AVATAR_TAG,
  FUSION_BADGE_TAG,
  FUSION_BUTTON_TAG,
  FUSION_CHECKBOX_TAG,
  FUSION_CHIP_TAG,
  FUSION_CIRCULAR_PROGRESS_TAG,
  FUSION_DIVIDER_TAG,
  FUSION_DOTS_PROGRESS_TAG,
  FUSION_FORMFIELD_TAG,
  FUSION_ICON_BUTTON_TAG,
  FUSION_ICON_TAG,
  FUSION_RADIO_TAG,
  FUSION_SKELETON_TAG,
  FUSION_STAR_PROGRESS_TAG,
  FUSION_SWITCH_TAG,
  FUSION_TEXTAREA_TAG,
  FUSION_TEXTINPUT_TAG,
  type FusionAvatar,
  type FusionBadge,
  type FusionButton,
  type FusionButtonClickDetail,
  type FusionCheckbox,
  type FusionCheckboxChangeDetail,
  type FusionChip,
  type FusionCircularProgress,
  type FusionDivider,
  type FusionFormField,
  type FusionIcon,
  type FusionIconButton,
  type FusionRadio,
  type FusionSkeleton,
  type FusionStarProgress,
  type FusionSwitch,
  type FusionSwitchChangeDetail,
  type FusionTextArea,
  type FusionTextInput,
} from '@equinor/fusion-components-web';
import { useEffect, useMemo, useRef, useState } from 'react';

type LogEntry = {
  id: number;
  text: string;
};

type TabId = 'web' | 'react' | 'wave2' | 'markdown' | 'a2ui';

const DEMO_ADA: PersonInfo = {
  azureId: 'demo-ada',
  name: 'Ada Lovelace',
  jobTitle: 'Principal Engineer',
  department: 'Fusion Core',
  mail: 'ada@equinor.com',
  upn: 'ada@equinor.com',
  accountType: 'Employee',
};

const DEMO_PEOPLE: PersonInfo[] = [
  DEMO_ADA,
  {
    azureId: 'demo-grace',
    name: 'Grace Hopper',
    jobTitle: 'Staff Architect',
    department: 'Platform Engineering',
    mail: 'grace@equinor.com',
    upn: 'grace@equinor.com',
    accountType: 'Consultant',
  },
  {
    azureId: 'demo-alan',
    name: 'Alan Turing',
    jobTitle: 'Lead Security Researcher',
    department: 'Cyber Defense',
    mail: 'alan@equinor.com',
    upn: 'alan@equinor.com',
    accountType: 'External',
  },
];

const DEMO_PERSON_RESOLVER: PersonResolver = {
  getInfo: ({ azureId, upn }) =>
    DEMO_PEOPLE.find((p) => p.azureId === azureId || p.upn === upn) ?? DEMO_ADA,
  getDetails: ({ azureId, upn }) =>
    DEMO_PEOPLE.find((p) => p.azureId === azureId || p.upn === upn) ?? DEMO_ADA,
  search: ({ search }) => {
    const q = search.toLowerCase();
    return DEMO_PEOPLE.filter(
      (p) =>
        (p.name ?? '').toLowerCase().includes(q) ||
        (p.department ?? '').toLowerCase().includes(q) ||
        (p.jobTitle ?? '').toLowerCase().includes(q),
    );
  },
  suggest: ({ search }) => {
    const q = search.toLowerCase();
    const matches = DEMO_PEOPLE.filter((p) => (p.name ?? '').toLowerCase().includes(q));
    return {
      totalCount: matches.length,
      count: matches.length,
      value: matches,
    };
  },
};

const INITIAL_MARKDOWN = `# Fusion Markdown Package

Dedicated **ProseMirror** + **Marked** + **Prism** package isolated from \`@equinor/fusion-components-web\`.

- Pure Lit 3 custom elements (\`fusion-markdown-editor\` & \`fusion-markdown-viewer\`)
- Zero bare specifiers in browser bundles
- Tree-shakeable React wrappers via \`@equinor/fusion-components-markdown/react\`

\`\`\`ts
import '@equinor/fusion-components-markdown/viewer';
\`\`\`
`;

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
          releaseTitle: 'Wave 1 EDS v2 primitives',
          notes: 'All MWC dependencies removed; Lit 3 + EDS v2 verified.',
          approved: false,
        },
        components: [
          {
            id: 'root',
            component: 'Column',
            children: [
              'header_row',
              'divider_top',
              'title_input',
              'notes_input',
              'approve_check',
              'actions_row',
            ],
          },
          {
            id: 'header_row',
            component: 'Row',
            children: ['header_icon', 'title_text', 'status_badge'],
          },
          {
            id: 'header_icon',
            component: 'Icon',
            name: 'checkCircle',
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
            id: 'divider_top',
            component: 'Divider',
            axis: 'horizontal',
          },
          {
            id: 'title_input',
            component: 'TextField',
            label: 'Release summary',
            value: { '@path': '/releaseTitle' },
            placeholder: 'Short release title',
          },
          {
            id: 'notes_input',
            component: 'TextField',
            label: 'Release notes',
            variant: 'longText',
            value: { '@path': '/notes' },
          },
          {
            id: 'approve_check',
            component: 'CheckBox',
            label: 'Confirm EDS v2 & zero-MWC validation',
            value: { '@path': '/approved' },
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
                  releaseTitle: { '@path': '/releaseTitle' },
                  approved: { '@path': '/approved' },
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
            children: ['alert_row', 'alert_message', 'inspect_btn'],
          },
          {
            id: 'alert_row',
            component: 'Row',
            children: ['alert_icon', 'alert_badge'],
          },
          {
            id: 'alert_icon',
            component: 'Icon',
            name: 'warning',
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

    const actionsRow = document.createElement('div');
    actionsRow.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;';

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

    const iconBtn = document.createElement(FUSION_ICON_BUTTON_TAG) as FusionIconButton;
    iconBtn.icon = 'settings';
    iconBtn.label = 'Configure';
    const handleIconClick = () => {
      onLogRef.current('[web] <fusion-icon-button> fusion-click (icon=settings)');
    };
    iconBtn.addEventListener('fusion-click', handleIconClick);

    const badgeEl = document.createElement(FUSION_BADGE_TAG) as FusionBadge;
    badgeEl.tone = props.badgeTone;
    badgeEl.emphasis = props.badgeEmphasis;
    badgeEl.size = props.badgeSize;
    badgeEl.textContent = props.badgeLabel;

    actionsRow.append(buttonEl, iconBtn, badgeEl);

    const divider = document.createElement(FUSION_DIVIDER_TAG) as FusionDivider;

    const formRow = document.createElement('div');
    formRow.style.cssText = 'display:flex;flex-wrap:wrap;align-items:flex-start;gap:1rem;';

    const checkboxField = document.createElement(FUSION_FORMFIELD_TAG) as FusionFormField;
    checkboxField.label = 'Enable EDS tokens';
    const checkboxEl = document.createElement(FUSION_CHECKBOX_TAG) as FusionCheckbox;
    checkboxEl.checked = true;
    const handleCheckbox = (event: Event) => {
      const detail = (event as CustomEvent<FusionCheckboxChangeDetail>).detail;
      onLogRef.current(`[web] <fusion-checkbox> checked=${detail.checked}`);
    };
    checkboxEl.addEventListener('fusion-change', handleCheckbox);
    checkboxField.append(checkboxEl);

    const switchField = document.createElement(FUSION_FORMFIELD_TAG) as FusionFormField;
    switchField.label = 'Auto-deploy';
    const switchEl = document.createElement(FUSION_SWITCH_TAG) as FusionSwitch;
    switchEl.selected = true;
    const handleSwitch = (event: Event) => {
      const detail = (event as CustomEvent<FusionSwitchChangeDetail>).detail;
      onLogRef.current(`[web] <fusion-switch> selected=${detail.selected}`);
    };
    switchEl.addEventListener('fusion-change', handleSwitch);
    switchField.append(switchEl);

    const radioFieldA = document.createElement(FUSION_FORMFIELD_TAG) as FusionFormField;
    radioFieldA.label = 'North Sea';
    const radioA = document.createElement(FUSION_RADIO_TAG) as FusionRadio;
    radioA.name = 'web_region';
    radioA.value = 'north-sea';
    radioA.checked = true;
    radioFieldA.append(radioA);

    const radioFieldB = document.createElement(FUSION_FORMFIELD_TAG) as FusionFormField;
    radioFieldB.label = 'Barents';
    const radioB = document.createElement(FUSION_RADIO_TAG) as FusionRadio;
    radioB.name = 'web_region';
    radioB.value = 'barents';
    radioFieldB.append(radioB);

    const textInput = document.createElement(FUSION_TEXTINPUT_TAG) as FusionTextInput;
    textInput.label = 'Facility';
    textInput.variant = 'outlined';
    textInput.value = 'Johan Sverdrup';
    textInput.icon = 'search';

    const textArea = document.createElement(FUSION_TEXTAREA_TAG) as FusionTextArea;
    textArea.label = 'Operational note';
    textArea.variant = 'outlined';
    textArea.rows = 2;
    textArea.value = 'Zero MWC dependencies.';

    formRow.append(checkboxField, switchField, radioFieldA, radioFieldB, textInput, textArea);

    const displayRow = document.createElement('div');
    displayRow.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:1rem;';

    const avatar = document.createElement(FUSION_AVATAR_TAG) as FusionAvatar;
    avatar.value = 'OR';
    avatar.color = 'accent';

    const chip = document.createElement(FUSION_CHIP_TAG) as FusionChip;
    chip.value = 'lit-3';
    chip.color = 'info';
    chip.removable = true;
    chip.textContent = 'Lit 3';
    const handleChipRemove = () => {
      onLogRef.current('[web] <fusion-chip> remove (value=lit-3)');
    };
    chip.addEventListener('fusion-remove', handleChipRemove);

    const icon = document.createElement(FUSION_ICON_TAG) as FusionIcon;
    icon.name = 'check_circle_outlined';

    const skeleton = document.createElement(FUSION_SKELETON_TAG) as FusionSkeleton;
    skeleton.variant = 'text';
    skeleton.size = 'small';

    const circular = document.createElement(FUSION_CIRCULAR_PROGRESS_TAG) as FusionCircularProgress;
    circular.size = 'small';
    circular.value = 72;

    const dots = document.createElement(FUSION_DOTS_PROGRESS_TAG);
    const star = document.createElement(FUSION_STAR_PROGRESS_TAG) as FusionStarProgress;
    star.size = 'small';

    displayRow.append(avatar, chip, icon, skeleton, circular, dots, star);

    container.append(actionsRow, divider, formRow, displayRow);

    return () => {
      buttonEl.removeEventListener('fusion-click', handleClick);
      iconBtn.removeEventListener('fusion-click', handleIconClick);
      checkboxEl.removeEventListener('fusion-change', handleCheckbox);
      switchEl.removeEventListener('fusion-change', handleSwitch);
      chip.removeEventListener('fusion-remove', handleChipRemove);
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

  return (
    <div
      ref={hostRef}
      className="preview-box"
      style={{ flexDirection: 'column', alignItems: 'stretch' }}
    />
  );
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
  const [markdownValue, setMarkdownValue] = useState(INITIAL_MARKDOWN);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [selectedEnv, setSelectedEnv] = useState('prod');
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
          aria-selected={activeTab === 'wave2'}
          onClick={() => setActiveTab('wave2')}
        >
          Overlays, Dates &amp; People
        </button>
        <button
          type="button"
          role="tab"
          className="tab-button"
          aria-selected={activeTab === 'markdown'}
          onClick={() => setActiveTab('markdown')}
        >
          Markdown Package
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

      {activeTab === 'wave2' ? (
        <div className="stage">
          <div
            className="preview-box"
            style={{ flexDirection: 'column', alignItems: 'stretch', gap: '1.25rem' }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
              <Select
                label="Target environment"
                value={selectedEnv}
                onChange={(e) => {
                  setSelectedEnv(e.detail.value);
                  appendLog(`[wave2] <Select> value=${e.detail.value}`);
                }}
              >
                <ListItem value="dev">Development</ListItem>
                <ListItem value="qa">Staging / QA</ListItem>
                <ListItem value="prod">Production</ListItem>
              </Select>
              <LinkButton href="#playground" variant="outlined">
                LinkButton
              </LinkButton>
              <IconButtonToggle
                onIcon="star_filled"
                offIcon="star_outlined"
                ariaLabelOn="Remove favorite"
                ariaLabelOff="Add favorite"
                onChange={(e) => appendLog(`[wave2] <IconButtonToggle> isOn=${e.detail.isOn}`)}
              />
              <div
                style={{
                  position: 'relative',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Button variant="secondary" onFusionClick={() => setPopoverOpen((prev) => !prev)}>
                  {popoverOpen ? 'Close popover' : 'Open popover'}
                </Button>
                <Popover
                  show={popoverOpen}
                  placement="bottom"
                  onClose={() => setPopoverOpen(false)}
                >
                  <div style={{ padding: '0.25rem' }}>
                    <strong>@floating-ui/dom</strong> popover (zero Popper.js)
                  </div>
                </Popover>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.25rem',
                  fontSize: '0.875rem',
                }}
              >
                <span>
                  DateTime: <DateTime date="2026-06-15T10:30:00Z" format="datetime" />
                </span>
                <span>
                  DateRange: <DateRange from="2026-06-01" to="2026-06-30" variant="datetime" />
                </span>
              </div>
            </div>

            <Divider />

            <List
              multi
              onAction={(e) => appendLog(`[wave2] <List> action index=${e.detail.index}`)}
            >
              <ListItem value="a" selected>
                EDS v2 Tokens &amp; Lit 3
              </ListItem>
              <ListItem value="b">Zero @material/mwc-* dependencies</ListItem>
              <ListItem value="c">Direct-DOM zero-bare-specifier bundles</ListItem>
            </List>

            <Divider />

            <PersonProvider resolver={DEMO_PERSON_RESOLVER}>
              <div
                style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}
              >
                <PersonAvatar azureId="demo-ada" size="large" />
                <PersonCard azureId="demo-ada" />
                <div style={{ minWidth: '240px', flex: '1 1 240px' }}>
                  <PersonListItem azureId="demo-grace" />
                  <PersonSelect
                    label="Assign owner"
                    placeholder="Search demo people..."
                    onSelect={(e) =>
                      appendLog(
                        `[wave2] <PersonSelect> selected=${e.detail.selected?.name ?? 'none'}`,
                      )
                    }
                  />
                </div>
              </div>
              <div style={{ marginTop: '1rem', display: 'grid', gap: '1rem' }}>
                <PeopleViewer people={DEMO_PEOPLE} display="table" />
                <PeoplePicker
                  people={[DEMO_ADA]}
                  onSelectionChanged={(e) =>
                    appendLog(`[wave2] <PeoplePicker> count=${e.detail.people.length}`)
                  }
                />
              </div>
            </PersonProvider>
          </div>
          <div className="card">
            <h3>Live event log</h3>
            <ul className="event-log">
              {logs.map((entry) => (
                <li key={entry.id}>{entry.text}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : activeTab === 'markdown' ? (
        <div className="playground-grid">
          <div className="card">
            <h3>@equinor/fusion-components-markdown — Editor</h3>
            <MarkdownEditor
              value={markdownValue}
              minHeight="220px"
              onChange={(e) => {
                setMarkdownValue(e.detail.value);
                appendLog(`[markdown] editor updated (${e.detail.value.length} chars)`);
              }}
            />
          </div>
          <div className="card">
            <h3>Live Preview (&lt;fusion-markdown-viewer&gt;)</h3>
            <MarkdownViewer value={markdownValue} />
          </div>
        </div>
      ) : activeTab !== 'a2ui' ? (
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
                <div
                  className="preview-box"
                  style={{ flexDirection: 'column', alignItems: 'stretch' }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '0.75rem',
                    }}
                  >
                    <Button
                      variant={buttonVariant}
                      size={buttonSize}
                      disabled={buttonDisabled}
                      onFusionClick={(event) => {
                        appendLog(
                          `[react] <Button> onFusionClick (variant=${event.detail.variant})`,
                        );
                      }}
                    >
                      {buttonLabel}
                    </Button>
                    <IconButton
                      icon="settings"
                      label="Settings"
                      onFusionClick={() => appendLog('[react] <IconButton> onFusionClick')}
                    />
                    <Badge tone={badgeTone} emphasis={badgeEmphasis} size={badgeSize}>
                      {badgeLabel}
                    </Badge>
                  </div>

                  <Divider />

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'flex-start',
                      gap: '1rem',
                    }}
                  >
                    <FormField label="Enable EDS tokens">
                      <Checkbox
                        checked
                        onFusionChange={(event) =>
                          appendLog(`[react] <Checkbox> checked=${event.detail.checked}`)
                        }
                      />
                    </FormField>
                    <FormField label="Auto-deploy">
                      <Switch
                        selected
                        onFusionChange={(event) =>
                          appendLog(`[react] <Switch> selected=${event.detail.selected}`)
                        }
                      />
                    </FormField>
                    <FormField label="North Sea">
                      <Radio name="react_region" value="north-sea" checked />
                    </FormField>
                    <FormField label="Barents">
                      <Radio name="react_region" value="barents" />
                    </FormField>
                    <TextInput
                      label="Facility"
                      variant="outlined"
                      value="Johan Sverdrup"
                      icon="search"
                      onFusionInput={(event) =>
                        appendLog(`[react] <TextInput> value=${event.detail.value}`)
                      }
                    />
                    <TextArea
                      label="Operational note"
                      variant="outlined"
                      rows={2}
                      value="Typed @lit/react wrapper."
                    />
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      gap: '1rem',
                    }}
                  >
                    <Avatar value="OR" color="accent" />
                    <Chip
                      value="eds-v2"
                      color="info"
                      removable
                      onFusionRemove={(event) =>
                        appendLog(`[react] <Chip> removed=${event.detail.value}`)
                      }
                    >
                      EDS v2
                    </Chip>
                    <Icon name="check_circle_outlined" />
                    <Skeleton variant="text" size="small" />
                    <CircularProgress size="small" value={72} />
                    <DotsProgress />
                    <StarProgress size="small" />
                  </div>
                </div>
                <pre className="code-block">
                  <code>{`import { Button, Badge, Checkbox, Switch, TextInput, Avatar, Chip, StarProgress } from '@equinor/fusion-components-react';
import { A2uiSurface } from '@equinor/fusion-components-react/a2ui';

<Button variant="${buttonVariant}" size="${buttonSize}"${buttonDisabled ? ' disabled' : ''}>${buttonLabel}</Button>
<Badge tone="${badgeTone}" emphasis="${badgeEmphasis}" size="${badgeSize}">${badgeLabel}</Badge>`}</code>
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
