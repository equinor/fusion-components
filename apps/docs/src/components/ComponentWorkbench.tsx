import {
  Avatar,
  Badge,
  Button,
  Checkbox,
  CheckListItem,
  Chip,
  CircularProgress,
  DateRange,
  DateTime,
  Divider,
  DotsProgress,
  FormField,
  type FusionAvatarColor,
  type FusionAvatarSize,
  type FusionBadgeEmphasis,
  type FusionBadgeSize,
  type FusionBadgeTone,
  type FusionButtonSize,
  type FusionButtonVariant,
  type FusionChipColor,
  type FusionChipSize,
  type FusionChipVariant,
  type FusionIconButtonColor,
  type FusionIconButtonSize,
  type FusionPopoverPlacement,
  type FusionProgressColor,
  type FusionProgressSize,
  Icon,
  IconButton,
  IconButtonToggle,
  Intersection,
  Layout,
  LinkButton,
  List,
  ListItem,
  Menu,
  Page,
  PageHeader,
  Picture,
  Popover,
  Radio,
  RadioListItem,
  Ripple,
  SearchableDropdown,
  SearchableDropdownProvider,
  Select,
  Skeleton,
  StarProgress,
  Switch,
  TextArea,
  TextInput,
} from '@equinor/fusion-components-react';
import { createMockSearchableDropdownResolver } from '@equinor/fusion-components-web/searchable-dropdown/mock';
import { useCallback, useMemo, useState } from 'react';
import { MODULE_BY_SLUG, type WorkbenchSlug } from '../data/component-catalog.js';
import { ApiReference } from './ApiReference.tsx';
import { type CodeTab, CodeTabs } from './CodeTabs.tsx';
import { EventLogStrip, type LoggedEvent } from './EventLogStrip.tsx';

type StageBg = 'surface' | 'canvas' | 'grid';
type LocalTheme = 'inherit' | 'light' | 'dark';

const DEMO_PHOTO =
  'data:image/svg+xml;base64,' +
  btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#206f77"/><stop offset="100%" stop-color="#243746"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="380" cy="70" r="32" fill="#ff1243" opacity="0.9"/><path d="M0 190 Q120 135 240 175 T480 155 L480 240 L0 240 Z" fill="#12212c" opacity="0.75"/></svg>',
  );

function ToggleKnob({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <div className="doc-knob doc-knob--row">
      <span className="doc-knob__label">{label}</span>
      <button
        type="button"
        role="switch"
        className="doc-toggle"
        aria-label={label}
        aria-checked={checked}
        onClick={() => onChange(!checked)}
      />
    </div>
  );
}

function SegmentedKnob<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly T[];
  onChange: (next: T) => void;
}) {
  return (
    <div className="doc-knob">
      <span className="doc-knob__label">{label}</span>
      <fieldset className="doc-segmented" style={{ margin: 0 }} aria-label={label}>
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className="doc-segmented__btn"
            aria-pressed={value === opt}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        ))}
      </fieldset>
    </div>
  );
}

export function ComponentWorkbench({ slug }: { slug: WorkbenchSlug }) {
  const meta = MODULE_BY_SLUG.get(slug);
  const [stageBg, setStageBg] = useState<StageBg>('surface');
  const [localTheme, setLocalTheme] = useState<LocalTheme>('inherit');
  const [events, setEvents] = useState<LoggedEvent[]>([]);

  // ── Per-module interactive state ──────────────────────────────────────
  // Button
  const [btnLabel, setBtnLabel] = useState('Deploy release');
  const [btnVariant, setBtnVariant] = useState<FusionButtonVariant>('contained');
  const [btnColor, setBtnColor] = useState<'primary' | 'secondary' | 'danger'>('primary');
  const [btnSize, setBtnSize] = useState<FusionButtonSize>('md');
  const [btnDense, setBtnDense] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const [btnIcon, setBtnIcon] = useState(true);
  const [btnTrailing, setBtnTrailing] = useState(false);

  // Icon Button
  const [ibColor, setIbColor] = useState<FusionIconButtonColor>('primary');
  const [ibSize, setIbSize] = useState<FusionIconButtonSize>('medium');
  const [ibRounded, setIbRounded] = useState(false);
  const [ibDisabled, setIbDisabled] = useState(false);
  const [ibToggleOn, setIbToggleOn] = useState(true);

  // Selection Controls
  const [cbChecked, setCbChecked] = useState(true);
  const [cbIndeterminate, setCbIndeterminate] = useState(false);
  const [swSelected, setSwSelected] = useState(true);
  const [radioVal, setRadioVal] = useState<'north' | 'barents'>('north');
  const [selDisabled, setSelDisabled] = useState(false);

  // Text Inputs
  const [tiLabel, setTiLabel] = useState('Facility name');
  const [tiValue, setTiValue] = useState('Johan Sverdrup');
  const [tiOutlined, setTiOutlined] = useState(false);
  const [tiError, setTiError] = useState(false);
  const [tiCounter, setTiCounter] = useState(true);
  const [taValue, setTaValue] = useState('EDS v2 tokenized field with live counter.');
  const [taRows, setTaRows] = useState(3);

  // Select & Searchable Dropdown
  const [selectOutlined, setSelectOutlined] = useState(false);
  const [selectDisabled, setSelectDisabled] = useState(false);
  const [sddIcon, setSddIcon] = useState<'search' | 'list'>('search');
  const sddResolver = useMemo(() => createMockSearchableDropdownResolver(), []);

  // Badge & Chip
  const [badgeTone, setBadgeTone] = useState<FusionBadgeTone>('success');
  const [badgeEmphasis, setBadgeEmphasis] = useState<FusionBadgeEmphasis>('subtle');
  const [badgeSize, setBadgeSize] = useState<FusionBadgeSize>('md');
  const [badgeText, setBadgeText] = useState('Operational');
  const [chipVariant, setChipVariant] = useState<FusionChipVariant>('filled');
  const [chipColor, setChipColor] = useState<FusionChipColor>('primary');
  const [chipSize, setChipSize] = useState<FusionChipSize>('medium');
  const [chipRemovable, setChipRemovable] = useState(true);

  // Avatar & Picture
  const [avValue, setAvValue] = useState('OR');
  const [avColor, setAvColor] = useState<FusionAvatarColor>('primary');
  const [avSize, setAvSize] = useState<FusionAvatarSize>('medium');
  const [avBorder, setAvBorder] = useState(false);
  const [avBadge, setAvBadge] = useState(true);

  // Progress & Skeleton
  const [progColor, setProgColor] = useState<FusionProgressColor>('primary');
  const [progSize, setProgSize] = useState<FusionProgressSize>('medium');
  const [skelInactive, setSkelInactive] = useState(false);

  // Utilities
  const [divOrientation, setDivOrientation] = useState<'horizontal' | 'vertical'>('horizontal');
  const [divSpacing, setDivSpacing] = useState<'small' | 'medium' | 'large'>('medium');

  // List
  const [listMulti, setListMulti] = useState(false);
  const [listActivatable, setListActivatable] = useState(true);

  // Overlays
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [popoverPlacement, setPopoverPlacement] = useState<FusionPopoverPlacement>('bottom-start');
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLDivElement | null>(null);

  // Layout & Page
  const [layoutSidebar, setLayoutSidebar] = useState(true);

  // Dates
  const [rangeVariant, setRangeVariant] = useState<'datetime' | 'distance' | 'relative'>(
    'datetime',
  );

  const pushEvent = useCallback((name: string, detail?: unknown) => {
    const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
    const serialized = detail === undefined ? undefined : JSON.stringify(detail);
    setEvents((prev) =>
      [{ id: Date.now() + Math.random(), time, name, detail: serialized }, ...prev].slice(0, 20),
    );
  }, []);

  const resetCurrent = () => {
    setBtnLabel('Deploy release');
    setBtnVariant('contained');
    setBtnColor('primary');
    setBtnSize('md');
    setBtnDense(false);
    setBtnDisabled(false);
    setBtnIcon(true);
    setBtnTrailing(false);
    setIbColor('primary');
    setIbSize('medium');
    setIbRounded(false);
    setIbDisabled(false);
    setIbToggleOn(true);
    setCbChecked(true);
    setCbIndeterminate(false);
    setSwSelected(true);
    setRadioVal('north');
    setSelDisabled(false);
    setTiOutlined(false);
    setTiError(false);
    setTiCounter(true);
    setSelectOutlined(false);
    setSelectDisabled(false);
    setBadgeTone('success');
    setBadgeEmphasis('subtle');
    setBadgeSize('md');
    setChipVariant('filled');
    setChipColor('primary');
    setChipRemovable(true);
    setAvColor('primary');
    setAvSize('medium');
    setAvBorder(false);
    setProgColor('primary');
    setProgSize('medium');
    setSkelInactive(false);
    setPopoverOpen(false);
    setMenuOpen(false);
    setLayoutSidebar(true);
  };

  if (!meta) {
    return null;
  }

  // ── Code tabs generator per module ───────────────────────────────────
  const codeTabs: CodeTab[] = (() => {
    switch (slug) {
      case 'button': {
        const attrs = [
          `variant="${btnVariant}"`,
          `color="${btnColor}"`,
          btnSize !== 'md' ? `size="${btnSize}"` : '',
          btnDense ? 'dense' : '',
          btnIcon ? 'icon="notifications"' : '',
          btnIcon && btnTrailing ? 'trailing-icon' : '',
          btnDisabled ? 'disabled' : '',
        ]
          .filter(Boolean)
          .join(' ');
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/button';\n\n<fusion-button ${attrs}>${btnLabel}</fusion-button>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Button } from '@equinor/fusion-components-react/button';\n\n<Button\n  variant="${btnVariant}"\n  color="${btnColor}"\n  size="${btnSize}"${btnDense ? '\n  dense' : ''}${btnIcon ? '\n  icon="notifications"' : ''}${btnIcon && btnTrailing ? '\n  trailingIcon' : ''}${btnDisabled ? '\n  disabled' : ''}\n  onFusionClick={(e) => console.log(e.detail)}\n>\n  ${btnLabel}\n</Button>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<link rel="stylesheet" href="/bundle/tokens.css" />\n<script type="module" src="/bundle/button.js"></script>\n<fusion-button ${attrs}>${btnLabel}</fusion-button>`,
          },
          {
            id: 'a2ui',
            label: 'A2UI JSON',
            language: 'json',
            code: JSON.stringify(
              {
                id: 'cta_btn',
                component: 'Button',
                variant:
                  btnVariant === 'ghost'
                    ? 'ghost'
                    : btnColor === 'danger'
                      ? 'danger'
                      : btnColor === 'secondary'
                        ? 'secondary'
                        : 'primary',
                size: btnSize,
                child: 'cta_label',
                action: { event: { name: 'deploy_release' } },
              },
              null,
              2,
            ),
          },
        ];
      }

      case 'icon-button':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/icon-button';\n\n<fusion-icon-button icon="notifications" color="${ibColor}" size="${ibSize}"${ibRounded ? ' rounded' : ''}${ibDisabled ? ' disabled' : ''}></fusion-icon-button>\n<fusion-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${ibSize}"${ibRounded ? ' rounded' : ''}${ibToggleOn ? ' on' : ''}></fusion-icon-button-toggle>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { IconButton, IconButtonToggle } from '@equinor/fusion-components-react/icon-button';\n\n<IconButton icon="notifications" color="${ibColor}" size="${ibSize}"${ibRounded ? ' rounded' : ''}${ibDisabled ? ' disabled' : ''} />\n<IconButtonToggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="${ibSize}"${ibRounded ? ' rounded' : ''}${ibToggleOn ? ' on' : ''} />`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="/bundle/icon-button.js"></script>\n<fusion-icon-button icon="notifications" color="${ibColor}" size="${ibSize}"></fusion-icon-button>`,
          },
        ];

      case 'selection-controls':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fusion-checkbox${cbChecked ? ' checked' : ''}${cbIndeterminate ? ' indeterminate' : ''}${selDisabled ? ' disabled' : ''}></fusion-checkbox>\n<fusion-switch${swSelected ? ' selected' : ''}${selDisabled ? ' disabled' : ''}></fusion-switch>\n<fusion-radio name="basin" value="north"${radioVal === 'north' ? ' checked' : ''}></fusion-radio>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${cbChecked}} indeterminate={${cbIndeterminate}} disabled={${selDisabled}} />\n<Switch selected={${swSelected}} disabled={${selDisabled}} />\n<Radio name="basin" value="north" checked={${radioVal === 'north'}} />`,
          },
          {
            id: 'a2ui',
            label: 'A2UI JSON',
            language: 'json',
            code: JSON.stringify(
              {
                id: 'confirm',
                component: 'CheckBox',
                label: 'Enable strict EDS v2 tokens',
                value: { '@path': '/enabled' },
              },
              null,
              2,
            ),
          },
        ];

      case 'text-inputs':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fusion-textinput label="${tiLabel}" value="${tiValue}"${tiOutlined ? ' outlined' : ''}${tiError ? ' error-message="Required field"' : ''}${tiCounter ? ' char-counter max-length="40"' : ''}></fusion-textinput>\n<fusion-textarea label="Notes" rows="${taRows}"${tiOutlined ? ' outlined' : ''}></fusion-textarea>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${tiLabel}"\n  value="${tiValue}"${tiOutlined ? '\n  outlined' : ''}${tiError ? '\n  errorMessage="Required field"' : ''}${tiCounter ? '\n  charCounter\n  maxLength={40}' : ''}\n/>`,
          },
          {
            id: 'a2ui',
            label: 'A2UI JSON',
            language: 'json',
            code: JSON.stringify(
              {
                id: 'facility',
                component: 'TextField',
                label: tiLabel,
                variant: 'shortText',
                value: { '@path': '/facility' },
              },
              null,
              2,
            ),
          },
        ];

      case 'select':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fusion-select label="Environment"${selectOutlined ? ' outlined' : ''}${selectDisabled ? ' disabled' : ''}>\n  <fusion-list-item value="prod" selected>Production</fusion-list-item>\n  <fusion-list-item value="qa">Quality Assurance</fusion-list-item>\n  <fusion-list-item value="ci">Continuous Integration</fusion-list-item>\n</fusion-select>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Select, ListItem } from '@equinor/fusion-components-react';\n\n<Select label="Environment"${selectOutlined ? ' outlined' : ''}${selectDisabled ? ' disabled' : ''}>\n  <ListItem value="prod" selected>Production</ListItem>\n  <ListItem value="qa">Quality Assurance</ListItem>\n</Select>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<link rel="stylesheet" href="/bundle/tokens.css" />\n<script type="module" src="/bundle/select.js"></script>\n<fusion-select label="Environment"${selectOutlined ? ' outlined' : ''}${selectDisabled ? ' disabled' : ''}>\n  <fusion-list-item value="prod" selected>Production</fusion-list-item>\n  <fusion-list-item value="qa">Quality Assurance</fusion-list-item>\n</fusion-select>`,
          },
          {
            id: 'a2ui',
            label: 'A2UI JSON',
            language: 'json',
            code: JSON.stringify(
              {
                id: 'env_picker',
                component: 'ChoicePicker',
                label: 'Environment',
                variant: 'mutuallyExclusive',
                value: { '@path': '/env' },
                options: [
                  { label: 'Production', value: 'prod' },
                  { label: 'QA', value: 'qa' },
                ],
              },
              null,
              2,
            ),
          },
        ];

      case 'badge-chip':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fusion-badge tone="${badgeTone}" emphasis="${badgeEmphasis}" size="${badgeSize}">${badgeText}</fusion-badge>\n<fusion-chip variant="${chipVariant}" color="${chipColor}" size="${chipSize}" value="North Sea"${chipRemovable ? ' removable' : ''}></fusion-chip>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Badge, Chip } from '@equinor/fusion-components-react';\n\n<Badge tone="${badgeTone}" emphasis="${badgeEmphasis}" size="${badgeSize}">${badgeText}</Badge>\n<Chip variant="${chipVariant}" color="${chipColor}" size="${chipSize}" value="North Sea"${chipRemovable ? ' removable' : ''} />`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<link rel="stylesheet" href="/bundle/tokens.css" />\n<script type="module" src="/bundle/badge.js"></script>\n<script type="module" src="/bundle/chip.js"></script>\n<fusion-badge tone="${badgeTone}" emphasis="${badgeEmphasis}">${badgeText}</fusion-badge>`,
          },
          {
            id: 'a2ui',
            label: 'A2UI JSON',
            language: 'json',
            code: JSON.stringify(
              {
                id: 'status',
                component: 'Badge',
                text: badgeText,
                tone: badgeTone,
                emphasis: badgeEmphasis,
              },
              null,
              2,
            ),
          },
        ];

      case 'overlays':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fusion-popover placement="${popoverPlacement}"${popoverOpen ? ' show' : ''}>\n  <fusion-button variant="outlined">Toggle popover</fusion-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fusion-popover>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Popover, Button } from '@equinor/fusion-components-react';\n\n<Popover placement="${popoverPlacement}" show={open}>\n  <Button variant="outlined" onFusionClick={() => setOpen(!open)}>Toggle popover</Button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</Popover>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<link rel="stylesheet" href="/bundle/tokens.css" />\n<script type="module" src="/bundle/popover.js"></script>\n<fusion-popover placement="${popoverPlacement}">\n  <fusion-button variant="outlined">Toggle popover</fusion-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fusion-popover>`,
          },
        ];

      default:
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '${meta.webSubpath}';\n\n<${meta.tags[0]}></${meta.tags[0]}>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { ... } from '${meta.reactSubpath}';`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<link rel="stylesheet" href="/bundle/tokens.css" />\n<script type="module" src="/bundle/${meta.webSubpath.split('/').pop()}.js"></script>\n<${meta.tags[0]}></${meta.tags[0]}>`,
          },
        ];
    }
  })();

  // ── Render live stage content ────────────────────────────────────────
  const renderStage = () => {
    switch (slug) {
      case 'button':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
            <Button
              variant={btnVariant}
              color={btnColor}
              size={btnSize}
              dense={btnDense}
              disabled={btnDisabled}
              icon={btnIcon ? 'notifications' : undefined}
              trailingIcon={btnTrailing}
              onFusionClick={(e) =>
                pushEvent('fusion-click', { variant: e.detail?.variant, color: btnColor })
              }
            >
              {btnLabel}
            </Button>
            <LinkButton
              href="#api"
              variant={
                btnVariant === 'contained' || btnVariant === 'outlined' || btnVariant === 'ghost'
                  ? btnVariant
                  : 'outlined'
              }
              color={btnColor}
              dense={btnDense}
              disabled={btnDisabled}
              icon={btnIcon ? 'external_link' : undefined}
              trailingIcon={btnTrailing}
              label="API docs link"
            />
          </div>
        );

      case 'icon-button':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
            <IconButton
              icon="notifications"
              color={ibColor}
              size={ibSize}
              rounded={ibRounded}
              disabled={ibDisabled}
              label="Notifications"
              onFusionClick={(e) => pushEvent('fusion-click', e.detail)}
            />
            <IconButtonToggle
              onIcon="wifi"
              offIcon="wifi_off"
              onColor="success"
              offColor="danger"
              size={ibSize}
              rounded={ibRounded}
              disabled={ibDisabled}
              on={ibToggleOn}
              onChange={(e) => {
                const detail = (e as unknown as CustomEvent<{ isOn: boolean }>).detail;
                if (typeof detail?.isOn === 'boolean') {
                  setIbToggleOn(detail.isOn);
                  pushEvent('toggle-change', detail);
                }
              }}
            />
          </div>
        );

      case 'selection-controls':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px' }}>
            <FormField label="Strict tokens">
              <Checkbox
                checked={cbChecked}
                indeterminate={cbIndeterminate}
                disabled={selDisabled}
                onFusionChange={(e) => {
                  setCbChecked(Boolean(e.detail?.checked));
                  setCbIndeterminate(false);
                  pushEvent('checkbox:fusion-change', e.detail);
                }}
              />
            </FormField>
            <FormField label="Auto-deploy">
              <Switch
                selected={swSelected}
                disabled={selDisabled}
                onFusionChange={(e) => {
                  setSwSelected(Boolean(e.detail?.selected));
                  pushEvent('switch:fusion-change', e.detail);
                }}
              />
            </FormField>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
              <FormField label="North Sea">
                <Radio
                  name="basin-demo"
                  value="north"
                  checked={radioVal === 'north'}
                  disabled={selDisabled}
                  onFusionChange={() => {
                    setRadioVal('north');
                    pushEvent('radio:fusion-change', { value: 'north' });
                  }}
                />
              </FormField>
              <FormField label="Barents">
                <Radio
                  name="basin-demo"
                  value="barents"
                  checked={radioVal === 'barents'}
                  disabled={selDisabled}
                  onFusionChange={() => {
                    setRadioVal('barents');
                    pushEvent('radio:fusion-change', { value: 'barents' });
                  }}
                />
              </FormField>
            </div>
          </div>
        );

      case 'text-inputs':
        return (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-start',
              gap: '20px',
              width: '100%',
              maxWidth: '640px',
            }}
          >
            <TextInput
              label={tiLabel}
              value={tiValue}
              icon="search"
              outlined={tiOutlined}
              errorMessage={tiError ? 'Field requires a valid facility code' : ''}
              charCounter={tiCounter}
              maxLength={40}
              helper="Equinor asset identifier"
              helperPersistent
              onFusionInput={(e) => {
                setTiValue(e.detail?.value ?? '');
                pushEvent('textinput:fusion-input', e.detail);
              }}
            />
            <TextArea
              label="Operational note"
              value={taValue}
              rows={taRows}
              outlined={tiOutlined}
              errorMessage={tiError ? 'Description is required' : ''}
              charCounter={tiCounter}
              maxLength={140}
              onFusionInput={(e) => {
                setTaValue(e.detail?.value ?? '');
                pushEvent('textarea:fusion-input', e.detail);
              }}
            />
          </div>
        );

      case 'select':
        return (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              gap: '24px',
              width: '100%',
              maxWidth: '680px',
            }}
          >
            <Select
              label="Target environment"
              outlined={selectOutlined}
              disabled={selectDisabled}
              onChange={(e) => pushEvent('select:change', (e as unknown as CustomEvent).detail)}
            >
              <ListItem value="prod" selected>
                Production
              </ListItem>
              <ListItem value="qa">Quality Assurance</ListItem>
              <ListItem value="ci">Continuous Integration</ListItem>
            </Select>

            <div style={{ flex: '1 1 260px', minWidth: '240px' }}>
              <SearchableDropdownProvider resolver={sddResolver}>
                <SearchableDropdown
                  label="Search Fusion apps"
                  placeholder="Type to search (e.g. fusion, portal)…"
                  leadingIcon={sddIcon}
                  disabled={selectDisabled}
                  onSelect={(e) =>
                    pushEvent('searchable-dropdown:select', (e as unknown as CustomEvent).detail)
                  }
                />
              </SearchableDropdownProvider>
            </div>
          </div>
        );

      case 'badge-chip':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '20px' }}>
            <Badge tone={badgeTone} emphasis={badgeEmphasis} size={badgeSize}>
              {badgeText}
            </Badge>
            <Chip
              variant={chipVariant}
              color={chipColor}
              size={chipSize}
              value="North Sea"
              removable={chipRemovable}
              onFusionRemove={(e) => pushEvent('chip:fusion-remove', e.detail)}
            />
            <div style={{ position: 'relative', display: 'inline-flex' }}>
              <Avatar value="FC" color="primary" size="medium">
                <Badge slot="badge" circular color="success" icon="check" size="small" />
              </Avatar>
            </div>
          </div>
        );

      case 'avatar':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '24px' }}>
            <Avatar value={avValue} color={avColor} size={avSize} border={avBorder}>
              {avBadge && (
                <Badge slot="badge" circular color="success" icon="person" size="small" />
              )}
            </Avatar>
            <Picture
              src={DEMO_PHOTO}
              alt="Equinor offshore illustration"
              style={{ width: '220px', height: '110px', borderRadius: '6px', overflow: 'hidden' }}
            />
          </div>
        );

      case 'progress':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '24px',
              width: '100%',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '28px' }}>
              <CircularProgress color={progColor} size={progSize} />
              <DotsProgress color={progColor} size={progSize} />
              <StarProgress color={progColor} size={progSize} />
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
                width: '100%',
                maxWidth: '420px',
              }}
            >
              <Skeleton fluid inactive={skelInactive} />
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Skeleton variant="circle" size="medium" inactive={skelInactive} />
                <Skeleton variant="rectangle" size="small" fluid inactive={skelInactive} />
              </div>
            </div>
          </div>
        );

      case 'utilities':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              width: '100%',
              maxWidth: '520px',
            }}
          >
            {divOrientation === 'horizontal' ? (
              <div>
                <div style={{ fontSize: '0.875rem' }}>Section A</div>
                <Divider orientation="horizontal" spacing={divSpacing} />
                <div style={{ fontSize: '0.875rem' }}>Section B</div>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', height: '48px', gap: '12px' }}>
                <span>Left</span>
                <Divider orientation="vertical" spacing={divSpacing} />
                <span>Right</span>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div
                style={{
                  position: 'relative',
                  padding: '12px 20px',
                  borderRadius: '6px',
                  border: '1px solid var(--doc-border-default)',
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
              >
                Click for Ripple
                <Ripple primary />
              </div>
              <Intersection onIntersect={(e) => pushEvent('intersection', e.detail)}>
                <span className="doc-pill doc-pill--accent">Observed in viewport</span>
              </Intersection>
            </div>
          </div>
        );

      case 'list':
        return (
          <div
            style={{
              maxWidth: '420px',
              border: '1px solid var(--doc-border-subtle)',
              borderRadius: '6px',
            }}
          >
            <List
              activatable={listActivatable}
              multi={listMulti}
              onSelected={(e) => pushEvent('list:selected', (e as unknown as CustomEvent).detail)}
            >
              <ListItem graphic="icon" hasMeta>
                <Icon slot="graphic" name="home" />
                <span>Overview Dashboard</span>
                <Icon slot="meta" name="chevron_right" />
              </ListItem>
              <ListItem twoline graphic="icon">
                <Icon slot="graphic" name="settings" />
                <span>Workspace Policies</span>
                <span slot="secondary">EDS v2 tokens &amp; permissions</span>
              </ListItem>
              <CheckListItem>Enable automatic telemetry</CheckListItem>
              <RadioListItem>Norway East cluster</RadioListItem>
            </List>
          </div>
        );

      case 'overlays':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '32px' }}>
            <Popover
              placement={popoverPlacement}
              show={popoverOpen}
              onToggle={(e) => {
                const detail = (e as unknown as CustomEvent<{ show?: boolean }>).detail;
                if (typeof detail?.show === 'boolean') {
                  setPopoverOpen(detail.show);
                  pushEvent('popover:toggle', detail);
                }
              }}
            >
              <Button
                variant="outlined"
                onFusionClick={() => {
                  const next = !popoverOpen;
                  setPopoverOpen(next);
                  pushEvent('popover:click', { show: next });
                }}
              >
                {popoverOpen ? 'Close popover' : 'Open popover'}
              </Button>
              <div slot="popover" style={{ maxWidth: '240px', fontSize: '0.84375rem' }}>
                <strong>Floating UI Popover</strong>
                <p style={{ margin: '6px 0 0', color: 'var(--doc-text-secondary)' }}>
                  Properly placed in <code>slot="popover"</code> so it stays completely hidden until
                  opened.
                </p>
              </div>
            </Popover>

            <div ref={setMenuAnchor} style={{ position: 'relative', display: 'inline-block' }}>
              <Button
                variant="contained"
                icon="chevron_down"
                trailingIcon
                onFusionClick={() => {
                  const next = !menuOpen;
                  setMenuOpen(next);
                  pushEvent('menu:toggle', { open: next });
                }}
              >
                Actions menu
              </Button>
              <Menu
                open={menuOpen}
                anchor={menuAnchor}
                onAction={(e) => {
                  pushEvent('menu:action', (e as unknown as CustomEvent).detail);
                  setMenuOpen(false);
                }}
                onClosed={() => setMenuOpen(false)}
              >
                <ListItem value="inspect">Inspect tokens</ListItem>
                <ListItem value="export">Export manifest</ListItem>
                <ListItem value="archive">Archive item</ListItem>
              </Menu>
            </div>
          </div>
        );

      case 'layout-page':
        return (
          <div
            style={{
              height: '280px',
              border: '1px solid var(--doc-border-default)',
              borderRadius: '6px',
              overflow: 'hidden',
            }}
          >
            <Layout sidebar={layoutSidebar}>
              <div
                slot="sidebar"
                style={{
                  width: '180px',
                  padding: '14px',
                  borderRight: '1px solid var(--doc-border-subtle)',
                  backgroundColor: 'var(--doc-bg-subtle)',
                  fontSize: '0.84375rem',
                }}
              >
                <strong>Sidebar</strong>
                <p style={{ margin: '8px 0 0', color: 'var(--doc-text-secondary)' }}>
                  Collapsible navigation column.
                </p>
              </div>
              <div slot="content" style={{ height: '100%' }}>
                <Page>
                  <PageHeader slot="header">
                    <span slot="breadcrumbs" style={{ fontSize: '0.75rem' }}>
                      Johan Sverdrup / Phase 2
                    </span>
                    <strong slot="title">Asset Telemetry</strong>
                  </PageHeader>
                  <div slot="main" style={{ padding: '16px', fontSize: '0.875rem' }}>
                    Scrollable main region inside <code>&lt;fusion-page&gt;</code>.
                  </div>
                  <div
                    slot="footer"
                    style={{
                      padding: '8px 16px',
                      borderTop: '1px solid var(--doc-border-subtle)',
                      fontSize: '0.78125rem',
                      color: 'var(--doc-text-muted)',
                    }}
                  >
                    Footer status bar
                  </div>
                </Page>
              </div>
            </Layout>
          </div>
        );

      case 'dates':
        return (
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9375rem' }}
          >
            <div>
              <strong>DateTime:</strong> <DateTime date="2026-12-03T09:30:00Z" />
            </div>
            <div>
              <strong>DateRange ({rangeVariant}):</strong>{' '}
              <DateRange from="2026-01-15" to="2026-12-03" variant={rangeVariant} />
            </div>
          </div>
        );
    }
  };

  // ── Render matched prop knobs ────────────────────────────────────────
  const renderKnobs = () => {
    switch (slug) {
      case 'button':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="btn-label">
                Label
              </label>
              <input
                id="btn-label"
                className="doc-knob__input"
                value={btnLabel}
                onChange={(e) => setBtnLabel(e.target.value)}
              />
            </div>
            <SegmentedKnob
              label="Variant"
              value={btnVariant as 'contained' | 'outlined' | 'ghost'}
              options={['contained', 'outlined', 'ghost'] as const}
              onChange={(v) => setBtnVariant(v)}
            />
            <SegmentedKnob
              label="Color"
              value={btnColor}
              options={['primary', 'secondary', 'danger'] as const}
              onChange={setBtnColor}
            />
            <SegmentedKnob
              label="Size"
              value={btnSize}
              options={['sm', 'md', 'lg'] as const}
              onChange={setBtnSize}
            />
            <ToggleKnob label="Dense" checked={btnDense} onChange={setBtnDense} />
            <ToggleKnob label="Icon" checked={btnIcon} onChange={setBtnIcon} />
            <ToggleKnob label="Trailing icon" checked={btnTrailing} onChange={setBtnTrailing} />
            <ToggleKnob label="Disabled" checked={btnDisabled} onChange={setBtnDisabled} />
          </>
        );

      case 'icon-button':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="ib-color">
                Color
              </label>
              <select
                id="ib-color"
                className="doc-knob__select"
                value={ibColor}
                onChange={(e) => setIbColor(e.target.value as FusionIconButtonColor)}
              >
                {(
                  ['primary', 'secondary', 'success', 'danger', 'warning', 'disabled'] as const
                ).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="ib-size">
                Size
              </label>
              <select
                id="ib-size"
                className="doc-knob__select"
                value={ibSize}
                onChange={(e) => setIbSize(e.target.value as FusionIconButtonSize)}
              >
                {(['x-small', 'small', 'medium', 'large', 'x-large'] as const).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <ToggleKnob label="Rounded" checked={ibRounded} onChange={setIbRounded} />
            <ToggleKnob label="Toggle on" checked={ibToggleOn} onChange={setIbToggleOn} />
            <ToggleKnob label="Disabled" checked={ibDisabled} onChange={setIbDisabled} />
          </>
        );

      case 'selection-controls':
        return (
          <>
            <ToggleKnob label="Checkbox checked" checked={cbChecked} onChange={setCbChecked} />
            <ToggleKnob
              label="Indeterminate"
              checked={cbIndeterminate}
              onChange={setCbIndeterminate}
            />
            <ToggleKnob label="Switch selected" checked={swSelected} onChange={setSwSelected} />
            <ToggleKnob label="Disabled" checked={selDisabled} onChange={setSelDisabled} />
          </>
        );

      case 'text-inputs':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="ti-label">
                Label
              </label>
              <input
                id="ti-label"
                className="doc-knob__input"
                value={tiLabel}
                onChange={(e) => setTiLabel(e.target.value)}
              />
            </div>
            <ToggleKnob label="Outlined" checked={tiOutlined} onChange={setTiOutlined} />
            <ToggleKnob label="Error state" checked={tiError} onChange={setTiError} />
            <ToggleKnob label="Char counter" checked={tiCounter} onChange={setTiCounter} />
            <SegmentedKnob
              label="TextArea rows"
              value={String(taRows) as '2' | '3' | '5'}
              options={['2', '3', '5'] as const}
              onChange={(v) => setTaRows(Number(v))}
            />
          </>
        );

      case 'select':
        return (
          <>
            <ToggleKnob label="Outlined" checked={selectOutlined} onChange={setSelectOutlined} />
            <ToggleKnob label="Disabled" checked={selectDisabled} onChange={setSelectDisabled} />
            <SegmentedKnob
              label="Dropdown icon"
              value={sddIcon}
              options={['search', 'list'] as const}
              onChange={setSddIcon}
            />
          </>
        );

      case 'badge-chip':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="bg-txt">
                Badge text
              </label>
              <input
                id="bg-txt"
                className="doc-knob__input"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="bg-tone">
                Badge tone
              </label>
              <select
                id="bg-tone"
                className="doc-knob__select"
                value={badgeTone}
                onChange={(e) => setBadgeTone(e.target.value as FusionBadgeTone)}
              >
                {(['neutral', 'accent', 'info', 'success', 'warning', 'danger'] as const).map(
                  (t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ),
                )}
              </select>
            </div>
            <SegmentedKnob
              label="Badge emphasis"
              value={badgeEmphasis}
              options={['subtle', 'strong'] as const}
              onChange={setBadgeEmphasis}
            />
            <SegmentedKnob
              label="Chip variant"
              value={chipVariant}
              options={['filled', 'outlined'] as const}
              onChange={setChipVariant}
            />
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="ch-col">
                Chip color
              </label>
              <select
                id="ch-col"
                className="doc-knob__select"
                value={chipColor}
                onChange={(e) => setChipColor(e.target.value as FusionChipColor)}
              >
                {(
                  ['primary', 'secondary', 'success', 'danger', 'warning', 'disabled'] as const
                ).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <SegmentedKnob
              label="Chip size"
              value={chipSize}
              options={['small', 'medium', 'large'] as const}
              onChange={setChipSize}
            />
            <ToggleKnob
              label="Chip removable"
              checked={chipRemovable}
              onChange={setChipRemovable}
            />
          </>
        );

      case 'avatar':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="av-val">
                Initials
              </label>
              <input
                id="av-val"
                className="doc-knob__input"
                value={avValue}
                onChange={(e) => setAvValue(e.target.value)}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="av-col">
                Color
              </label>
              <select
                id="av-col"
                className="doc-knob__select"
                value={avColor}
                onChange={(e) => setAvColor(e.target.value as FusionAvatarColor)}
              >
                {(
                  ['primary', 'secondary', 'success', 'danger', 'warning', 'disabled'] as const
                ).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <SegmentedKnob
              label="Size"
              value={avSize as 'x-small' | 'small' | 'medium' | 'large'}
              options={['x-small', 'small', 'medium', 'large'] as const}
              onChange={setAvSize}
            />
            <ToggleKnob label="Border ring" checked={avBorder} onChange={setAvBorder} />
            <ToggleKnob label="Corner badge" checked={avBadge} onChange={setAvBadge} />
          </>
        );

      case 'progress':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="pr-col">
                Color
              </label>
              <select
                id="pr-col"
                className="doc-knob__select"
                value={progColor}
                onChange={(e) => setProgColor(e.target.value as FusionProgressColor)}
              >
                {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="pr-sz">
                Size
              </label>
              <select
                id="pr-sz"
                className="doc-knob__select"
                value={progSize}
                onChange={(e) => setProgSize(e.target.value as FusionProgressSize)}
              >
                {(['x-small', 'small', 'medium', 'large', 'x-large'] as const).map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <ToggleKnob
              label="Skeleton inactive"
              checked={skelInactive}
              onChange={setSkelInactive}
            />
          </>
        );

      case 'utilities':
        return (
          <>
            <SegmentedKnob
              label="Orientation"
              value={divOrientation}
              options={['horizontal', 'vertical'] as const}
              onChange={setDivOrientation}
            />
            <SegmentedKnob
              label="Spacing"
              value={divSpacing}
              options={['small', 'medium', 'large'] as const}
              onChange={setDivSpacing}
            />
          </>
        );

      case 'list':
        return (
          <>
            <ToggleKnob
              label="Activatable"
              checked={listActivatable}
              onChange={setListActivatable}
            />
            <ToggleKnob label="Multi-select" checked={listMulti} onChange={setListMulti} />
          </>
        );

      case 'overlays':
        return (
          <>
            <ToggleKnob label="Popover open" checked={popoverOpen} onChange={setPopoverOpen} />
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="pop-pl">
                Placement
              </label>
              <select
                id="pop-pl"
                className="doc-knob__select"
                value={popoverPlacement}
                onChange={(e) => setPopoverPlacement(e.target.value as FusionPopoverPlacement)}
              >
                {(['top', 'bottom', 'bottom-start', 'left', 'right'] as const).map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <ToggleKnob label="Menu open" checked={menuOpen} onChange={setMenuOpen} />
          </>
        );

      case 'layout-page':
        return (
          <ToggleKnob label="Show sidebar" checked={layoutSidebar} onChange={setLayoutSidebar} />
        );

      case 'dates':
        return (
          <SegmentedKnob
            label="Range variant"
            value={rangeVariant}
            options={['datetime', 'distance', 'relative'] as const}
            onChange={setRangeVariant}
          />
        );
    }
  };

  const canvasClass = [
    'doc-stage__canvas',
    meta.tallStage ? 'doc-stage__canvas--tall' : '',
    meta.stretchStage ? 'doc-stage__canvas--stretch' : '',
    stageBg === 'canvas' ? 'doc-stage__canvas--canvas' : '',
    stageBg === 'grid' ? 'doc-stage__canvas--grid' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="doc-workbench">
        <div className="doc-workbench__top">
          <div className="doc-stage">
            <div className="doc-stage__toolbar">
              <fieldset
                className="doc-segmented"
                style={{ margin: 0 }}
                aria-label="Stage background"
              >
                {(['surface', 'canvas', 'grid'] as const).map((bg) => (
                  <button
                    key={bg}
                    type="button"
                    className="doc-segmented__btn"
                    aria-pressed={stageBg === bg}
                    onClick={() => setStageBg(bg)}
                  >
                    {bg}
                  </button>
                ))}
              </fieldset>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <fieldset
                  className="doc-segmented"
                  style={{ margin: 0 }}
                  aria-label="Local stage theme"
                >
                  {(['inherit', 'light', 'dark'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      className="doc-segmented__btn"
                      aria-pressed={localTheme === t}
                      onClick={() => setLocalTheme(t)}
                    >
                      {t}
                    </button>
                  ))}
                </fieldset>
                <button
                  type="button"
                  className="doc-segmented__btn"
                  onClick={resetCurrent}
                  title="Reset properties"
                >
                  Reset
                </button>
              </div>
            </div>

            <div
              className={canvasClass}
              data-color-scheme={localTheme === 'inherit' ? undefined : localTheme}
              style={
                localTheme === 'dark'
                  ? { backgroundColor: '#181c1f', color: '#f5fdff' }
                  : localTheme === 'light'
                    ? { backgroundColor: '#ffffff', color: '#1d1d1d' }
                    : undefined
              }
            >
              {renderStage()}
            </div>
          </div>

          <div className="doc-inspector">
            <div className="doc-inspector__head">
              <span>Properties</span>
            </div>
            <div className="doc-inspector__body">{renderKnobs()}</div>
          </div>
        </div>

        <CodeTabs tabs={codeTabs} />
      </div>

      <EventLogStrip events={events} onClear={() => setEvents([])} />

      <div id="api">
        <ApiReference api={meta.api} />
      </div>
    </div>
  );
}
