import {
  Avatar,
  Badge,
  Banner,
  Button,
  Card,
  Checkbox,
  CheckboxFilter,
  CheckListItem,
  Chip,
  CircularProgress,
  ContextProvider,
  type ContextResolver,
  type ContextResultItem,
  ContextSearch,
  DateRange,
  DateTime,
  Dialog,
  Divider,
  DotsProgress,
  EmptyState,
  FilterPanel,
  FilterProvider,
  FormField,
  type FusionAvatarColor,
  type FusionAvatarSize,
  type FusionBadgeEmphasis,
  type FusionBadgeSize,
  type FusionBadgeTone,
  type FusionBannerTone,
  type FusionButtonSize,
  type FusionButtonVariant,
  type FusionCardElevation,
  type FusionCardPadding,
  type FusionCardVariant,
  type FusionChipColor,
  type FusionChipSize,
  type FusionChipVariant,
  type FusionDialogSize,
  type FusionEmptyStateVariant,
  type FusionIconButtonColor,
  type FusionIconButtonSize,
  type FusionPopoverPlacement,
  type FusionProgressColor,
  type FusionProgressSize,
  type FusionSegmentedControlSize,
  type FusionSplitPanelOrientation,
  type FusionTableSortDetail,
  type FusionTableSortDirection,
  type FusionTabsVariant,
  type FusionTooltipPlacement,
  type FusionTypographyTone,
  type FusionTypographyVariant,
  Icon,
  IconButton,
  IconButtonToggle,
  ImageCompare,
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
  SegmentedControl,
  Select,
  SideSheet,
  Skeleton,
  Slider,
  SplitPanel,
  StarProgress,
  Step,
  Stepper,
  Switch,
  Tab,
  Table,
  Tabs,
  TextArea,
  TextInput,
  Tooltip,
  Typography,
  useFilterData,
} from '@equinor/fusion-components-react';
import { createMockSearchableDropdownResolver } from '@equinor/fusion-components-web/searchable-dropdown/mock';
import { type CSSProperties, useCallback, useEffect, useMemo, useState } from 'react';
import { MODULE_BY_SLUG, type WorkbenchSlug } from '../data/component-catalog.js';
import { copyText } from '../utils/clipboard.js';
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

const COMPARE_BEFORE_SVG =
  'data:image/svg+xml;base64,' +
  btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><defs><linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8eff2"/><stop offset="100%" stop-color="#c5d6de"/></linearGradient></defs><rect x="8" y="8" width="624" height="304" rx="10" fill="url(#skyB)"/><rect x="36" y="48" width="240" height="24" rx="6" fill="#243746" opacity="0.9"/><rect x="36" y="88" width="568" height="176" rx="10" fill="#ffffff" stroke="#c5d6de" stroke-width="2"/><path d="M56 226 L146 186 L236 204 L326 150 L416 172 L506 132 L584 148" fill="none" stroke="#637b8a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="150" r="8" fill="#637b8a"/><circle cx="506" cy="132" r="8" fill="#637b8a"/><text x="56" y="122" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#243746">Baseline Telemetry (EDS v1)</text></svg>',
  );

const COMPARE_AFTER_SVG =
  'data:image/svg+xml;base64,' +
  btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><defs><linearGradient id="skyA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#132634"/><stop offset="100%" stop-color="#0b1720"/></linearGradient></defs><rect x="8" y="8" width="624" height="304" rx="10" fill="url(#skyA)"/><rect x="36" y="48" width="240" height="24" rx="6" fill="#007079"/><rect x="36" y="88" width="568" height="176" rx="10" fill="#1a2c38" stroke="#2d4f60" stroke-width="2"/><path d="M56 226 L146 172 L236 186 L326 124 L416 140 L506 104 L584 118" fill="none" stroke="#3ea8a8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="124" r="8" fill="#ff1243"/><circle cx="506" cy="104" r="8" fill="#4bb748"/><text x="56" y="122" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#f5fdff">Updated Telemetry (EDS v2 Dark)</text></svg>',
  );

const CONTEXT_DEMO_ITEMS: ContextResultItem[] = [
  {
    id: 'johan-sverdrup',
    title: 'Johan Sverdrup Phase 2',
    subTitle: 'PDP Subsea · Stavanger',
    graphic: 'list',
  },
  {
    id: 'troll-elec',
    title: 'Troll Field Electrification',
    subTitle: 'EPI Operations · Bergen',
    graphic: 'list',
  },
  {
    id: 'dogger-bank',
    title: 'Dogger Bank Wind Farm',
    subTitle: 'REN Offshore · UK',
    graphic: 'list',
  },
  {
    id: 'northern-lights',
    title: 'Northern Lights CCS',
    subTitle: 'MMP Low Carbon · Oslo',
    graphic: 'list',
  },
  {
    id: 'snohvit-future',
    title: 'Snøhvit Future',
    subTitle: 'EPI North · Hammerfest',
    graphic: 'list',
  },
  {
    id: 'fusion-core',
    title: 'Fusion Core Platform',
    subTitle: 'TDI IT FUS · Stavanger',
    graphic: 'apps',
  },
];

function createMockContextResolver(): ContextResolver {
  return {
    initialResult: [
      {
        id: 'sec-recent',
        title: 'Equinor Assets & Projects',
        type: 'section',
        children: CONTEXT_DEMO_ITEMS,
      },
    ],
    searchQuery: async (query: string) => {
      const term = query.trim().toLowerCase();
      if (!term) {
        return CONTEXT_DEMO_ITEMS;
      }
      return CONTEXT_DEMO_ITEMS.filter(
        (item) =>
          item.title?.toLowerCase().includes(term) || item.subTitle?.toLowerCase().includes(term),
      );
    },
  };
}

interface DemoAssetRow {
  id: string;
  name: string;
  status: 'Active' | 'Planned' | 'Maintenance';
  discipline: 'Subsea' | 'Operations' | 'Renewables' | 'Low Carbon';
  location: 'Stavanger' | 'Bergen' | 'Oslo' | 'Hammerfest' | 'UK';
}

const FILTER_DEMO_ASSETS: DemoAssetRow[] = [
  {
    id: 'js-p2',
    name: 'Johan Sverdrup Phase 2',
    status: 'Active',
    discipline: 'Subsea',
    location: 'Stavanger',
  },
  {
    id: 'troll-a',
    name: 'Troll A Electrification',
    status: 'Active',
    discipline: 'Operations',
    location: 'Bergen',
  },
  {
    id: 'hywind',
    name: 'Hywind Tampen Floating Wind',
    status: 'Active',
    discipline: 'Renewables',
    location: 'Bergen',
  },
  {
    id: 'dogger',
    name: 'Dogger Bank Wind Farm',
    status: 'Planned',
    discipline: 'Renewables',
    location: 'UK',
  },
  {
    id: 'nl-ccs',
    name: 'Northern Lights CO2 Terminal',
    status: 'Active',
    discipline: 'Low Carbon',
    location: 'Oslo',
  },
  {
    id: 'snohvit',
    name: 'Snøhvit Future Compression',
    status: 'Maintenance',
    discipline: 'Operations',
    location: 'Hammerfest',
  },
  {
    id: 'rosebank',
    name: 'Rosebank Subsea Tieback',
    status: 'Planned',
    discipline: 'Subsea',
    location: 'UK',
  },
  {
    id: 'krafla',
    name: 'Krafla Unmanned Platform',
    status: 'Maintenance',
    discipline: 'Subsea',
    location: 'Stavanger',
  },
];

const STATUS_BADGE_TONE: Record<DemoAssetRow['status'], FusionBadgeTone> = {
  Active: 'success',
  Planned: 'info',
  Maintenance: 'warning',
};

function FilterDemoResults() {
  const filtered = useFilterData<DemoAssetRow>();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.8125rem',
          color: 'var(--eds-color-text-neutral-subtle, var(--doc-text-secondary))',
        }}
      >
        <strong data-testid="filter-result-count">
          Showing {filtered.length} of {FILTER_DEMO_ASSETS.length} assets
        </strong>
        <span>Live multi-facet filtering</span>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
          gap: '8px',
        }}
      >
        {filtered.map((asset) => (
          <div
            key={asset.id}
            data-testid={`filter-row-${asset.id}`}
            style={{
              padding: '10px 12px',
              borderRadius: '6px',
              border: '1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))',
              backgroundColor: 'var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <strong style={{ fontSize: '0.84375rem' }}>{asset.name}</strong>
              <Badge tone={STATUS_BADGE_TONE[asset.status]} emphasis="subtle" size="sm">
                {asset.status}
              </Badge>
            </div>
            <div
              style={{
                fontSize: '0.75rem',
                color: 'var(--eds-color-text-neutral-subtle, var(--doc-text-muted))',
              }}
            >
              {asset.discipline} · {asset.location}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div
            style={{
              gridColumn: '1 / -1',
              padding: '16px',
              textAlign: 'center',
              fontSize: '0.84375rem',
              color: 'var(--eds-color-text-neutral-subtle, var(--doc-text-muted))',
            }}
          >
            No Equinor assets match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}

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
  const [stageBg, setStageBg] = useState<StageBg>('grid');
  const [localTheme, setLocalTheme] = useState<LocalTheme>('inherit');
  const [inspectorTab, setInspectorTab] = useState<'props' | 'tokens'>('props');
  const [activePreset, setActivePreset] = useState<string>('');
  const [shareCopied, setShareCopied] = useState(false);
  const [events, setEvents] = useState<LoggedEvent[]>([]);

  // Live CSS custom property overrides
  const [tokenAccent, setTokenAccent] = useState('');
  const [tokenRadius, setTokenRadius] = useState('');
  const [tokenStarColor, setTokenStarColor] = useState('');
  const [tokenSkeletonBg, setTokenSkeletonBg] = useState('');
  const [tokenAvatarSize, setTokenAvatarSize] = useState('');
  const [tokenCheckboxSize, setTokenCheckboxSize] = useState('');
  const [tokenChipSize, setTokenChipSize] = useState('');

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

  // Typography
  const [typoVariant, setTypoVariant] = useState<FusionTypographyVariant>('h3');
  const [typoTone, setTypoTone] = useState<FusionTypographyTone>('default');
  const [typoBold, setTypoBold] = useState(false);
  const [typoItalic, setTypoItalic] = useState(false);
  const [typoNoWrap, setTypoNoWrap] = useState(false);
  const [typoText, setTypoText] = useState('Johan Sverdrup Phase 2 Operations');

  // Banner
  const [bannerTone, setBannerTone] = useState<FusionBannerTone>('info');
  const [bannerDismissible, setBannerDismissible] = useState(true);
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const [bannerMessage, setBannerMessage] = useState(
    'Telemetry pipeline synced 14 assets with zero warnings.',
  );

  // Card
  const [cardVariant, setCardVariant] = useState<FusionCardVariant>('default');
  const [cardElevation, setCardElevation] = useState<FusionCardElevation>('raised');
  const [cardPadding, setCardPadding] = useState<FusionCardPadding>('md');
  const [cardInteractive, setCardInteractive] = useState(true);
  const [cardHeading, setCardHeading] = useState('Johan Sverdrup');
  const [cardSubheading, setCardSubheading] = useState('North Sea · Production Active');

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

  // EmptyState
  const [esHeading, setEsHeading] = useState('No matching assets');
  const [esDescription, setEsDescription] = useState(
    'Try clearing your active filters or widening the selected facility scope.',
  );
  const [esIcon, setEsIcon] = useState('search');
  const [esVariant, setEsVariant] = useState<FusionEmptyStateVariant>('neutral');
  const [esCompact, setEsCompact] = useState(false);

  // ImageCompare
  const [icPosition, setIcPosition] = useState(50);
  const [icBeforeLabel, setIcBeforeLabel] = useState('Before');
  const [icAfterLabel, setIcAfterLabel] = useState('After');
  const [icCheckerboard, setIcCheckerboard] = useState(true);
  const [icDisabled, setIcDisabled] = useState(false);

  // Tooltip
  const [ttContent, setTtContent] = useState('Deploy release to Johan Sverdrup cluster');
  const [ttPlacement, setTtPlacement] = useState<FusionTooltipPlacement>('top');
  const [ttEnterDelay, setTtEnterDelay] = useState(250);
  const [ttDisabled, setTtDisabled] = useState(false);

  // List
  const [listMulti, setListMulti] = useState(false);
  const [listActivatable, setListActivatable] = useState(true);

  // Overlays
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [popoverPlacement, setPopoverPlacement] = useState<FusionPopoverPlacement>('bottom-start');
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLDivElement | null>(null);

  // Dialog
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogSize, setDialogSize] = useState<FusionDialogSize>('md');
  const [dialogDismissible, setDialogDismissible] = useState(true);
  const [dialogClosable, setDialogClosable] = useState(true);

  // SideSheet
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetDismissible, setSheetDismissible] = useState(true);
  const [sheetModal, setSheetModal] = useState(true);
  const [sheetFullscreen, setSheetFullscreen] = useState(true);
  const [sheetAnimate, setSheetAnimate] = useState(true);
  const [sheetMinWidth, setSheetMinWidth] = useState(480);
  const [sheetIndicator, setSheetIndicator] = useState('#007079');
  const [sheetLastWidth, setSheetLastWidth] = useState<number | null>(null);

  // ContextSelector
  const ctxResolver = useMemo(() => createMockContextResolver(), []);
  const [ctxVariant, setCtxVariant] = useState<'header' | 'page' | 'page-outlined'>('header');
  const [ctxPlaceholder, setCtxPlaceholder] = useState('Search Equinor assets & projects...');
  const [ctxDisabled, setCtxDisabled] = useState(false);
  const [ctxSelected, setCtxSelected] = useState<ContextResultItem | undefined>(
    CONTEXT_DEMO_ITEMS[0],
  );

  // Filter
  const [filterShowBar, setFilterShowBar] = useState(true);
  const [filterShowFacets, setFilterShowFacets] = useState(true);
  const [filterShowSelection, setFilterShowSelection] = useState(true);
  const [filterShowSelector, setFilterShowSelector] = useState(true);
  const [filterEnableAll, setFilterEnableAll] = useState(true);

  // Tabs
  const [tabsVariant, setTabsVariant] = useState<FusionTabsVariant>('default');
  const [tabsDisplayLine, setTabsDisplayLine] = useState(true);
  const [tabsScrollable, setTabsScrollable] = useState(false);
  const [tabsRightAligned, setTabsRightAligned] = useState(true);
  const [tabsFixedHeight, setTabsFixedHeight] = useState(false);
  const [tabsHasDisabled, setTabsHasDisabled] = useState(false);

  // Stepper
  const [stepperForceOrder, setStepperForceOrder] = useState(false);
  const [stepperHideNav, setStepperHideNav] = useState(false);
  const [stepperVertical, setStepperVertical] = useState(false);
  const [stepperHorizontalTitle, setStepperHorizontalTitle] = useState(false);
  const [stepperDivider, setStepperDivider] = useState(true);
  const [stepperFirstDone, setStepperFirstDone] = useState(true);

  // Table
  const [tableDense, setTableDense] = useState(false);
  const [tableStriped, setTableStriped] = useState(true);
  const [tableStickyHeader, setTableStickyHeader] = useState(true);
  const [tableBordered, setTableBordered] = useState(false);
  const [tableSortable, setTableSortable] = useState(true);
  const [tableCaption, setTableCaption] = useState(true);
  const [tableSortColumn, setTableSortColumn] = useState<'asset' | 'region' | 'status' | 'output'>(
    'asset',
  );
  const [tableSortDirection, setTableSortDirection] = useState<'ascending' | 'descending'>(
    'ascending',
  );
  const [tableSelectedAsset, setTableSelectedAsset] = useState<string>('Johan Sverdrup');

  // Layout & Page
  const [layoutSidebar, setLayoutSidebar] = useState(true);

  // Dates
  const [rangeVariant, setRangeVariant] = useState<'datetime' | 'distance' | 'relative'>(
    'datetime',
  );

  // SplitPanel
  const [splitOrientation, setSplitOrientation] =
    useState<FusionSplitPanelOrientation>('horizontal');
  const [splitPosition, setSplitPosition] = useState(40);
  const [splitSnap, setSplitSnap] = useState(false);
  const [splitDisabled, setSplitDisabled] = useState(false);

  // SegmentedControl
  const [segValue, setSegValue] = useState('list');
  const [segSize, setSegSize] = useState<FusionSegmentedControlSize>('md');
  const [segFullWidth, setSegFullWidth] = useState(false);
  const [segDisabled, setSegDisabled] = useState(false);

  // Slider
  const [sliderValue, setSliderValue] = useState(65);
  const [sliderMin, setSliderMin] = useState(0);
  const [sliderMax, setSliderMax] = useState(100);
  const [sliderStep, setSliderStep] = useState(1);
  const [sliderShowValue, setSliderShowValue] = useState(true);
  const [sliderUnit, setSliderUnit] = useState('%');
  const [sliderDisabled, setSliderDisabled] = useState(false);

  const pushEvent = useCallback((name: string, detail?: unknown) => {
    const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
    const serialized = detail === undefined ? undefined : JSON.stringify(detail);
    setEvents((prev) =>
      [{ id: Date.now() + Math.random(), time, name, detail: serialized }, ...prev].slice(0, 20),
    );
  }, []);

  const resetTokens = () => {
    setTokenAccent('');
    setTokenRadius('');
    setTokenStarColor('');
    setTokenSkeletonBg('');
    setTokenAvatarSize('');
    setTokenCheckboxSize('');
    setTokenChipSize('');
  };

  const resetSlugDefaults = () => {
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
    setTypoVariant('h3');
    setTypoTone('default');
    setTypoBold(false);
    setTypoItalic(false);
    setTypoNoWrap(false);
    setTypoText('Johan Sverdrup Phase 2 Operations');
    setBannerTone('info');
    setBannerDismissible(true);
    setBannerDismissed(false);
    setBannerMessage('Telemetry pipeline synced 14 assets with zero warnings.');
    setCardVariant('default');
    setCardElevation('raised');
    setCardPadding('md');
    setCardInteractive(true);
    setCardHeading('Johan Sverdrup');
    setCardSubheading('North Sea · Production Active');
    setBadgeTone('success');
    setBadgeEmphasis('subtle');
    setBadgeSize('md');
    setChipVariant('filled');
    setChipColor('primary');
    setChipSize('medium');
    setChipRemovable(true);
    setAvColor('primary');
    setAvSize('medium');
    setAvBorder(false);
    setAvBadge(true);
    setProgColor('primary');
    setProgSize('medium');
    setSkelInactive(false);
    setDivOrientation('horizontal');
    setDivSpacing('medium');
    setEsHeading('No matching assets');
    setEsDescription('Try clearing your active filters or widening the selected facility scope.');
    setEsIcon('search');
    setEsVariant('neutral');
    setEsCompact(false);
    setIcPosition(50);
    setIcBeforeLabel('Before');
    setIcAfterLabel('After');
    setIcCheckerboard(true);
    setIcDisabled(false);
    setTtContent('Deploy release to Johan Sverdrup cluster');
    setTtPlacement('top');
    setTtEnterDelay(250);
    setTtDisabled(false);
    setListMulti(false);
    setListActivatable(true);
    setPopoverOpen(false);
    setPopoverPlacement('bottom-start');
    setMenuOpen(false);
    setTabsVariant('default');
    setTabsDisplayLine(true);
    setTabsScrollable(false);
    setTabsRightAligned(true);
    setTabsFixedHeight(false);
    setTabsHasDisabled(false);
    setStepperForceOrder(false);
    setStepperHideNav(false);
    setStepperVertical(false);
    setStepperHorizontalTitle(false);
    setStepperDivider(true);
    setStepperFirstDone(true);
    setLayoutSidebar(true);
    setRangeVariant('datetime');
    setSplitOrientation('horizontal');
    setSplitPosition(40);
    setSplitSnap(false);
    setSplitDisabled(false);
    setSegValue('list');
    setSegSize('md');
    setSegFullWidth(false);
    setSegDisabled(false);
    setSliderValue(65);
    setSliderMin(0);
    setSliderMax(100);
    setSliderStep(1);
    setSliderShowValue(true);
    setSliderUnit('%');
    setSliderDisabled(false);
  };

  const resetCurrent = () => {
    setActivePreset('');
    setStageBg('grid');
    setLocalTheme('inherit');
    resetTokens();
    resetSlugDefaults();
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  };

  // Hydrate whitelisted query params on mount across all workbench slugs
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const th = params.get('theme');
    if (th === 'light' || th === 'dark' || th === 'inherit') setLocalTheme(th);
    const bg = params.get('bg');
    if (bg === 'surface' || bg === 'canvas' || bg === 'grid') setStageBg(bg);

    if (slug === 'button') {
      const v = params.get('variant');
      if (v === 'contained' || v === 'outlined' || v === 'ghost') setBtnVariant(v);
      const c = params.get('color');
      if (c === 'primary' || c === 'secondary' || c === 'danger') setBtnColor(c);
      const s = params.get('size');
      if (s === 'sm' || s === 'md' || s === 'lg') setBtnSize(s);
      if (params.get('dense') === '1') setBtnDense(true);
      if (params.get('disabled') === '1') setBtnDisabled(true);
    } else if (slug === 'icon-button') {
      const c = params.get('color');
      if (
        c === 'primary' ||
        c === 'secondary' ||
        c === 'success' ||
        c === 'danger' ||
        c === 'warning' ||
        c === 'disabled'
      ) {
        setIbColor(c);
      }
      const s = params.get('size');
      if (s === 'x-small' || s === 'small' || s === 'medium' || s === 'large' || s === 'x-large') {
        setIbSize(s);
      }
      if (params.get('rounded') === '1') setIbRounded(true);
      if (params.get('disabled') === '1') setIbDisabled(true);
      if (params.get('toggle') === '0') setIbToggleOn(false);
    } else if (slug === 'selection-controls') {
      if (params.get('checked') === '0') setCbChecked(false);
      if (params.get('indeterminate') === '1') setCbIndeterminate(true);
      if (params.get('switch') === '0') setSwSelected(false);
      if (params.get('disabled') === '1') setSelDisabled(true);
    } else if (slug === 'text-inputs') {
      if (params.get('outlined') === '1') setTiOutlined(true);
      if (params.get('error') === '1') setTiError(true);
    } else if (slug === 'select') {
      if (params.get('outlined') === '1') setSelectOutlined(true);
      if (params.get('disabled') === '1') setSelectDisabled(true);
    } else if (slug === 'badge-chip') {
      const tone = params.get('tone');
      if (
        tone === 'neutral' ||
        tone === 'accent' ||
        tone === 'info' ||
        tone === 'success' ||
        tone === 'warning' ||
        tone === 'danger'
      ) {
        setBadgeTone(tone);
      }
      const emp = params.get('emphasis');
      if (emp === 'subtle' || emp === 'strong') setBadgeEmphasis(emp);
      const cv = params.get('chipVariant');
      if (cv === 'filled' || cv === 'outlined') setChipVariant(cv);
    } else if (slug === 'avatar') {
      const c = params.get('color');
      if (
        c === 'primary' ||
        c === 'secondary' ||
        c === 'success' ||
        c === 'danger' ||
        c === 'warning' ||
        c === 'disabled'
      ) {
        setAvColor(c);
      }
      const s = params.get('size');
      if (s === 'x-small' || s === 'small' || s === 'medium' || s === 'large') setAvSize(s);
      if (params.get('border') === '1') setAvBorder(true);
      if (params.get('badge') === '0') setAvBadge(false);
    } else if (slug === 'progress') {
      const c = params.get('color');
      if (
        c === 'primary' ||
        c === 'neutral' ||
        c === 'success' ||
        c === 'warning' ||
        c === 'danger'
      ) {
        setProgColor(c);
      }
      const s = params.get('size');
      if (s === 'x-small' || s === 'small' || s === 'medium' || s === 'large' || s === 'x-large') {
        setProgSize(s);
      }
      if (params.get('inactive') === '1') setSkelInactive(true);
    } else if (slug === 'overlays') {
      const pl = params.get('placement');
      if (
        pl === 'top' ||
        pl === 'bottom' ||
        pl === 'left' ||
        pl === 'right' ||
        pl === 'bottom-start' ||
        pl === 'bottom-end' ||
        pl === 'top-start' ||
        pl === 'top-end'
      ) {
        setPopoverPlacement(pl);
      }
      if (params.get('popover') === '1') setPopoverOpen(true);
      if (params.get('menu') === '1') setMenuOpen(true);
    } else if (slug === 'dates') {
      const rv = params.get('range');
      if (rv === 'datetime' || rv === 'distance' || rv === 'relative') setRangeVariant(rv);
    }
    setHydrated(true);
  }, [slug]);

  // Sync non-default workbench state to URL via replaceState (never breaks Back)
  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') {
      return;
    }
    const params = new URLSearchParams();
    if (localTheme !== 'inherit') params.set('theme', localTheme);
    if (stageBg !== 'grid') params.set('bg', stageBg);
    if (slug === 'button') {
      if (btnVariant !== 'contained') params.set('variant', btnVariant);
      if (btnColor !== 'primary') params.set('color', btnColor);
      if (btnSize !== 'md') params.set('size', btnSize);
      if (btnDense) params.set('dense', '1');
      if (btnDisabled) params.set('disabled', '1');
    } else if (slug === 'icon-button') {
      if (ibColor !== 'primary') params.set('color', ibColor);
      if (ibSize !== 'medium') params.set('size', ibSize);
      if (ibRounded) params.set('rounded', '1');
      if (ibDisabled) params.set('disabled', '1');
      if (!ibToggleOn) params.set('toggle', '0');
    } else if (slug === 'selection-controls') {
      if (!cbChecked) params.set('checked', '0');
      if (cbIndeterminate) params.set('indeterminate', '1');
      if (!swSelected) params.set('switch', '0');
      if (selDisabled) params.set('disabled', '1');
    } else if (slug === 'text-inputs') {
      if (tiOutlined) params.set('outlined', '1');
      if (tiError) params.set('error', '1');
    } else if (slug === 'select') {
      if (selectOutlined) params.set('outlined', '1');
      if (selectDisabled) params.set('disabled', '1');
    } else if (slug === 'badge-chip') {
      if (badgeTone !== 'success') params.set('tone', badgeTone);
      if (badgeEmphasis !== 'subtle') params.set('emphasis', badgeEmphasis);
      if (chipVariant !== 'filled') params.set('chipVariant', chipVariant);
    } else if (slug === 'avatar') {
      if (avColor !== 'primary') params.set('color', avColor);
      if (avSize !== 'medium') params.set('size', avSize);
      if (avBorder) params.set('border', '1');
      if (!avBadge) params.set('badge', '0');
    } else if (slug === 'progress') {
      if (progColor !== 'primary') params.set('color', progColor);
      if (progSize !== 'medium') params.set('size', progSize);
      if (skelInactive) params.set('inactive', '1');
    } else if (slug === 'overlays') {
      if (popoverPlacement !== 'bottom-start') params.set('placement', popoverPlacement);
      if (popoverOpen) params.set('popover', '1');
      if (menuOpen) params.set('menu', '1');
    } else if (slug === 'dates') {
      if (rangeVariant !== 'datetime') params.set('range', rangeVariant);
    }
    const nextSearch = params.toString();
    const nextUrl = nextSearch
      ? `${window.location.pathname}?${nextSearch}`
      : window.location.pathname;
    if (nextUrl !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, '', nextUrl);
    }
  }, [
    hydrated,
    slug,
    localTheme,
    stageBg,
    btnVariant,
    btnColor,
    btnSize,
    btnDense,
    btnDisabled,
    ibColor,
    ibSize,
    ibRounded,
    ibDisabled,
    ibToggleOn,
    cbChecked,
    cbIndeterminate,
    swSelected,
    selDisabled,
    tiOutlined,
    tiError,
    selectOutlined,
    selectDisabled,
    badgeTone,
    badgeEmphasis,
    chipVariant,
    avColor,
    avSize,
    avBorder,
    avBadge,
    progColor,
    progSize,
    skelInactive,
    popoverPlacement,
    popoverOpen,
    menuOpen,
    rangeVariant,
  ]);

  const presets: { id: string; label: string; apply: () => void }[] = (() => {
    switch (slug) {
      case 'button':
        return [
          {
            id: 'primary',
            label: 'Primary CTA',
            apply: () => {
              setBtnVariant('contained');
              setBtnColor('primary');
              setBtnSize('md');
              setBtnDense(false);
              setBtnDisabled(false);
              setBtnIcon(true);
            },
          },
          {
            id: 'danger',
            label: 'Danger + Icon',
            apply: () => {
              setBtnVariant('contained');
              setBtnColor('danger');
              setBtnSize('md');
              setBtnDense(false);
              setBtnDisabled(false);
              setBtnIcon(true);
            },
          },
          {
            id: 'outlined',
            label: 'Outlined Secondary',
            apply: () => {
              setBtnVariant('outlined');
              setBtnColor('secondary');
              setBtnDense(false);
              setBtnDisabled(false);
            },
          },
          {
            id: 'dense',
            label: 'Dense Toolbar',
            apply: () => {
              setBtnVariant('ghost');
              setBtnColor('primary');
              setBtnSize('sm');
              setBtnDense(true);
              setBtnDisabled(false);
            },
          },
          {
            id: 'disabled',
            label: 'Disabled',
            apply: () => {
              setBtnVariant('contained');
              setBtnDisabled(true);
            },
          },
        ];
      case 'icon-button':
        return [
          {
            id: 'primary',
            label: 'Primary Action',
            apply: () => {
              setIbColor('primary');
              setIbSize('medium');
              setIbRounded(false);
              setIbDisabled(false);
              setIbToggleOn(true);
            },
          },
          {
            id: 'danger-round',
            label: 'Danger Rounded',
            apply: () => {
              setIbColor('danger');
              setIbRounded(true);
              setIbDisabled(false);
            },
          },
          {
            id: 'toggle-off',
            label: 'Toggle Off',
            apply: () => {
              setIbToggleOn(false);
              setIbDisabled(false);
            },
          },
          {
            id: 'disabled',
            label: 'Disabled',
            apply: () => setIbDisabled(true),
          },
        ];
      case 'selection-controls':
        return [
          {
            id: 'active',
            label: 'All Active',
            apply: () => {
              setCbChecked(true);
              setCbIndeterminate(false);
              setSwSelected(true);
              setSelDisabled(false);
            },
          },
          {
            id: 'indeterminate',
            label: 'Indeterminate',
            apply: () => {
              setCbIndeterminate(true);
              setSelDisabled(false);
            },
          },
          {
            id: 'disabled',
            label: 'Disabled Group',
            apply: () => setSelDisabled(true),
          },
        ];
      case 'text-inputs':
        return [
          {
            id: 'filled',
            label: 'Default Filled',
            apply: () => {
              setTiOutlined(false);
              setTiError(false);
              setTiCounter(true);
            },
          },
          {
            id: 'outlined',
            label: 'Outlined + Counter',
            apply: () => {
              setTiOutlined(true);
              setTiError(false);
              setTiCounter(true);
            },
          },
          {
            id: 'error',
            label: 'Error State',
            apply: () => {
              setTiError(true);
            },
          },
        ];
      case 'select':
        return [
          {
            id: 'std',
            label: 'Standard',
            apply: () => {
              setSelectOutlined(false);
              setSelectDisabled(false);
              setSddIcon('search');
            },
          },
          {
            id: 'outlined',
            label: 'Outlined + List Icon',
            apply: () => {
              setSelectOutlined(true);
              setSelectDisabled(false);
              setSddIcon('list');
            },
          },
          {
            id: 'disabled',
            label: 'Disabled',
            apply: () => setSelectDisabled(true),
          },
        ];
      case 'typography':
        return [
          {
            id: 'heading',
            label: 'Section Heading',
            apply: () => {
              setTypoVariant('h3');
              setTypoTone('default');
              setTypoBold(false);
              setTypoItalic(false);
              setTypoNoWrap(false);
            },
          },
          {
            id: 'accent-overline',
            label: 'Accent Overline',
            apply: () => {
              setTypoVariant('overline');
              setTypoTone('accent');
              setTypoBold(false);
              setTypoItalic(false);
              setTypoNoWrap(false);
            },
          },
          {
            id: 'danger-caption',
            label: 'Danger Caption',
            apply: () => {
              setTypoVariant('caption');
              setTypoTone('danger');
              setTypoBold(false);
              setTypoItalic(false);
              setTypoNoWrap(false);
            },
          },
        ];
      case 'banner':
        return [
          {
            id: 'info',
            label: 'Info Notice',
            apply: () => {
              setBannerTone('info');
              setBannerDismissible(true);
              setBannerDismissed(false);
            },
          },
          {
            id: 'warning',
            label: 'Warning Alert',
            apply: () => {
              setBannerTone('warning');
              setBannerDismissible(true);
              setBannerDismissed(false);
            },
          },
          {
            id: 'danger',
            label: 'Danger Alert',
            apply: () => {
              setBannerTone('danger');
              setBannerDismissible(true);
              setBannerDismissed(false);
            },
          },
          {
            id: 'success',
            label: 'Success Confirmation',
            apply: () => {
              setBannerTone('success');
              setBannerDismissible(false);
              setBannerDismissed(false);
            },
          },
        ];
      case 'card':
        return [
          {
            id: 'raised',
            label: 'Raised Interactive',
            apply: () => {
              setCardVariant('default');
              setCardElevation('raised');
              setCardPadding('md');
              setCardInteractive(true);
            },
          },
          {
            id: 'info',
            label: 'Info Surface',
            apply: () => {
              setCardVariant('info');
              setCardElevation('none');
              setCardPadding('md');
              setCardInteractive(false);
            },
          },
          {
            id: 'overlay',
            label: 'Overlay Large',
            apply: () => {
              setCardVariant('default');
              setCardElevation('overlay');
              setCardPadding('lg');
              setCardInteractive(true);
            },
          },
        ];
      case 'badge-chip':
        return [
          {
            id: 'operational',
            label: 'Operational',
            apply: () => {
              setBadgeTone('success');
              setBadgeEmphasis('subtle');
              setBadgeText('Operational');
              setChipVariant('filled');
              setChipColor('primary');
            },
          },
          {
            id: 'warning',
            label: 'Warning Strong',
            apply: () => {
              setBadgeTone('warning');
              setBadgeEmphasis('strong');
              setBadgeText('Degraded');
              setChipVariant('filled');
              setChipColor('warning');
            },
          },
          {
            id: 'danger',
            label: 'Danger Alert',
            apply: () => {
              setBadgeTone('danger');
              setBadgeEmphasis('strong');
              setBadgeText('Incident');
              setChipVariant('outlined');
              setChipColor('danger');
            },
          },
        ];
      case 'avatar':
        return [
          {
            id: 'badge',
            label: 'With Status Badge',
            apply: () => {
              setAvColor('primary');
              setAvSize('medium');
              setAvBorder(false);
              setAvBadge(true);
            },
          },
          {
            id: 'bordered',
            label: 'Bordered Large',
            apply: () => {
              setAvColor('primary');
              setAvSize('large');
              setAvBorder(true);
              setAvBadge(true);
            },
          },
          {
            id: 'danger',
            label: 'Danger Accent',
            apply: () => {
              setAvColor('danger');
              setAvBorder(false);
            },
          },
        ];
      case 'progress':
        return [
          {
            id: 'primary',
            label: 'Primary Loaders',
            apply: () => {
              setProgColor('primary');
              setProgSize('medium');
              setSkelInactive(false);
            },
          },
          {
            id: 'large',
            label: 'Large Scale',
            apply: () => {
              setProgColor('primary');
              setProgSize('large');
              setSkelInactive(false);
            },
          },
          {
            id: 'paused',
            label: 'Paused Skeletons',
            apply: () => setSkelInactive(true),
          },
        ];
      case 'overlays':
        return [
          {
            id: 'pop-bottom',
            label: 'Open Popover (Bottom)',
            apply: () => {
              setPopoverPlacement('bottom-start');
              setPopoverOpen(true);
              setMenuOpen(false);
            },
          },
          {
            id: 'pop-top',
            label: 'Popover (Top)',
            apply: () => {
              setPopoverPlacement('top');
              setPopoverOpen(true);
              setMenuOpen(false);
            },
          },
          {
            id: 'menu',
            label: 'Open Menu',
            apply: () => {
              setPopoverOpen(false);
              setMenuOpen(true);
            },
          },
        ];
      case 'tooltip':
        return [
          {
            id: 'tt-top',
            label: 'Top (Default)',
            apply: () => {
              setTtPlacement('top');
              setTtEnterDelay(250);
              setTtDisabled(false);
            },
          },
          {
            id: 'tt-instant',
            label: 'Bottom Instant (0ms)',
            apply: () => {
              setTtPlacement('bottom');
              setTtEnterDelay(0);
              setTtDisabled(false);
            },
          },
          {
            id: 'tt-disabled',
            label: 'Disabled',
            apply: () => {
              setTtDisabled(true);
            },
          },
        ];
      case 'empty-state':
        return [
          {
            id: 'es-search',
            label: 'Zero Results',
            apply: () => {
              setEsVariant('neutral');
              setEsIcon('search');
              setEsHeading('No matching assets');
              setEsCompact(false);
            },
          },
          {
            id: 'es-warning',
            label: 'Warning Compact',
            apply: () => {
              setEsVariant('warning');
              setEsIcon('');
              setEsHeading('Partial telemetry coverage');
              setEsCompact(true);
            },
          },
          {
            id: 'es-danger',
            label: 'Error State',
            apply: () => {
              setEsVariant('danger');
              setEsIcon('');
              setEsHeading('Unable to load facility metrics');
              setEsCompact(false);
            },
          },
        ];
      case 'image-compare':
        return [
          {
            id: 'ic-half',
            label: '50 / 50 Split',
            apply: () => {
              setIcPosition(50);
              setIcCheckerboard(true);
              setIcDisabled(false);
            },
          },
          {
            id: 'ic-left',
            label: 'Focus After (25%)',
            apply: () => {
              setIcPosition(25);
              setIcCheckerboard(true);
              setIcDisabled(false);
            },
          },
          {
            id: 'ic-right',
            label: 'Focus Before (75%)',
            apply: () => {
              setIcPosition(75);
              setIcCheckerboard(false);
              setIcDisabled(false);
            },
          },
        ];
      case 'dialog':
        return [
          {
            id: 'dlg-md',
            label: 'Medium (560px)',
            apply: () => {
              setDialogSize('md');
              setDialogDismissible(true);
              setDialogClosable(true);
              setDialogOpen(true);
            },
          },
          {
            id: 'dlg-lg',
            label: 'Large Form (780px)',
            apply: () => {
              setDialogSize('lg');
              setDialogDismissible(true);
              setDialogClosable(true);
              setDialogOpen(true);
            },
          },
          {
            id: 'dlg-blocking',
            label: 'Non-dismissible',
            apply: () => {
              setDialogSize('sm');
              setDialogDismissible(false);
              setDialogClosable(false);
              setDialogOpen(true);
            },
          },
        ];
      case 'side-sheet':
        return [
          {
            id: 'ss-default',
            label: 'Default (480px + Fullscreen)',
            apply: () => {
              setSheetMinWidth(480);
              setSheetModal(true);
              setSheetDismissible(true);
              setSheetFullscreen(true);
              setSheetIndicator('#007079');
              setSheetOpen(true);
            },
          },
          {
            id: 'ss-wide',
            label: 'Wide Inspector (640px)',
            apply: () => {
              setSheetMinWidth(640);
              setSheetModal(true);
              setSheetFullscreen(true);
              setSheetIndicator('#243746');
              setSheetOpen(true);
            },
          },
          {
            id: 'ss-nonblocking',
            label: 'Non-blocking Docked',
            apply: () => {
              setSheetMinWidth(420);
              setSheetModal(false);
              setSheetDismissible(true);
              setSheetIndicator('#eb0000');
              setSheetOpen(true);
            },
          },
        ];
      case 'dates':
        return [
          { id: 'dt', label: 'DateTime', apply: () => setRangeVariant('datetime') },
          { id: 'dist', label: 'Distance', apply: () => setRangeVariant('distance') },
          { id: 'rel', label: 'Relative', apply: () => setRangeVariant('relative') },
        ];
      case 'split-panel':
        return [
          {
            id: 'sidebar-stage',
            label: 'Sidebar + Stage',
            apply: () => {
              setSplitOrientation('horizontal');
              setSplitPosition(32);
              setSplitSnap(false);
              setSplitDisabled(false);
            },
          },
          {
            id: 'vertical-split',
            label: 'Vertical 50/50',
            apply: () => {
              setSplitOrientation('vertical');
              setSplitPosition(50);
              setSplitSnap(true);
              setSplitDisabled(false);
            },
          },
        ];
      case 'segmented-control':
        return [
          {
            id: 'theme-switch',
            label: 'Compact Full-Width',
            apply: () => {
              setSegSize('sm');
              setSegFullWidth(true);
              setSegDisabled(false);
            },
          },
          {
            id: 'default',
            label: 'Medium Inline',
            apply: () => {
              setSegSize('md');
              setSegFullWidth(false);
              setSegDisabled(false);
            },
          },
        ];
      case 'slider':
        return [
          {
            id: 'opacity',
            label: 'Opacity (%)',
            apply: () => {
              setSliderMin(0);
              setSliderMax(100);
              setSliderStep(1);
              setSliderValue(65);
              setSliderUnit('%');
              setSliderShowValue(true);
              setSliderDisabled(false);
            },
          },
          {
            id: 'stepped',
            label: 'Stepped (10)',
            apply: () => {
              setSliderMin(0);
              setSliderMax(100);
              setSliderStep(10);
              setSliderValue(40);
              setSliderUnit('%');
              setSliderShowValue(true);
              setSliderDisabled(false);
            },
          },
        ];
      default:
        return [];
    }
  })();

  const tokenStyleVars: Record<string, string> = {};
  if (tokenAccent) tokenStyleVars['--eds-color-bg-accent-fill-emphasis-default'] = tokenAccent;
  if (tokenRadius) tokenStyleVars['--eds-spacing-border-radius-rounded'] = tokenRadius;
  if (tokenStarColor) tokenStyleVars['--fwc-star-progress-color'] = tokenStarColor;
  if (tokenSkeletonBg) tokenStyleVars['--fwc-skeleton-fill-color'] = tokenSkeletonBg;
  if (tokenAvatarSize) tokenStyleVars['--fwc-avatar-size'] = tokenAvatarSize;
  if (tokenCheckboxSize) tokenStyleVars['--fwc-checkbox-size'] = tokenCheckboxSize;
  if (tokenChipSize) tokenStyleVars['--fwc-chip-size'] = tokenChipSize;

  const hasTokenOverrides = Object.keys(tokenStyleVars).length > 0;

  if (!meta) {
    return null;
  }

  // ── Code tabs generator per module ───────────────────────────────────
  const rawCodeTabs: CodeTab[] = (() => {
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
            code: `import '@equinor/fusion-components-web/button';\n\n<fwc-button ${attrs}>${btnLabel}</fwc-button>`,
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
            code: `<!-- Option A: One-script autoloader + scoped <fwc-theme> -->\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n<!-- Option B: One-by-one code-split entries (shared Lit chunk) -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script> -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"></script> -->\n\n<fwc-theme color-scheme="light">\n  <fwc-button ${attrs}>${btnLabel}</fwc-button>\n</fwc-theme>`,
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
            code: `import '@equinor/fusion-components-web/icon-button';\n\n<fwc-icon-button icon="notifications" color="${ibColor}" size="${ibSize}"${ibRounded ? ' rounded' : ''}${ibDisabled ? ' disabled' : ''}></fwc-icon-button>\n<fwc-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${ibSize}"${ibRounded ? ' rounded' : ''}${ibToggleOn ? ' on' : ''}></fwc-icon-button-toggle>`,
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
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon-button.js"></script>\n\n<fwc-theme>\n  <fwc-icon-button icon="notifications" color="${ibColor}" size="${ibSize}"></fwc-icon-button>\n</fwc-theme>`,
          },
        ];

      case 'selection-controls':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fwc-checkbox${cbChecked ? ' checked' : ''}${cbIndeterminate ? ' indeterminate' : ''}${selDisabled ? ' disabled' : ''}></fwc-checkbox>\n<fwc-switch${swSelected ? ' selected' : ''}${selDisabled ? ' disabled' : ''}></fwc-switch>\n<fwc-radio name="basin" value="north"${radioVal === 'north' ? ' checked' : ''}></fwc-radio>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${cbChecked}} indeterminate={${cbIndeterminate}} disabled={${selDisabled}} />\n<Switch selected={${swSelected}} disabled={${selDisabled}} />\n<Radio name="basin" value="north" checked={${radioVal === 'north'}} />`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-checkbox${cbChecked ? ' checked' : ''}></fwc-checkbox>\n  <fwc-switch${swSelected ? ' selected' : ''}></fwc-switch>\n</fwc-theme>`,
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
            code: `import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fwc-textinput label="${tiLabel}" value="${tiValue}"${tiOutlined ? ' outlined' : ''}${tiError ? ' error-message="Required field"' : ''}${tiCounter ? ' char-counter max-length="40"' : ''}></fwc-textinput>\n<fwc-textarea label="Notes" rows="${taRows}"${tiOutlined ? ' outlined' : ''}></fwc-textarea>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${tiLabel}"\n  value="${tiValue}"${tiOutlined ? '\n  outlined' : ''}${tiError ? '\n  errorMessage="Required field"' : ''}${tiCounter ? '\n  charCounter\n  maxLength={40}' : ''}\n/>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/textinput.js"></script>\n\n<fwc-theme>\n  <fwc-textinput label="${tiLabel}" value="${tiValue}"${tiOutlined ? ' outlined' : ''}></fwc-textinput>\n</fwc-theme>`,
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
            code: `import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-select label="Environment"${selectOutlined ? ' outlined' : ''}${selectDisabled ? ' disabled' : ''}>\n  <fwc-list-item value="prod" selected>Production</fwc-list-item>\n  <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  <fwc-list-item value="ci">Continuous Integration</fwc-list-item>\n</fwc-select>`,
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
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/select.js"></script>\n\n<fwc-theme>\n  <fwc-select label="Environment"${selectOutlined ? ' outlined' : ''}${selectDisabled ? ' disabled' : ''}>\n    <fwc-list-item value="prod" selected>Production</fwc-list-item>\n    <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  </fwc-select>\n</fwc-theme>`,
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

      case 'typography':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/typography';\n\n<fwc-typography variant="${typoVariant}"${typoTone !== 'default' ? ` tone="${typoTone}"` : ''}${typoBold ? ' bold' : ''}${typoItalic ? ' italic' : ''}${typoNoWrap ? ' no-wrap' : ''}>${typoText}</fwc-typography>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Typography } from '@equinor/fusion-components-react/typography';\n\n<Typography variant="${typoVariant}"${typoTone !== 'default' ? ` tone="${typoTone}"` : ''}${typoBold ? ' bold' : ''}${typoItalic ? ' italic' : ''}${typoNoWrap ? ' noWrap' : ''}>\n  ${typoText}\n</Typography>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/typography.js"></script>\n\n<fwc-theme>\n  <fwc-typography variant="${typoVariant}">${typoText}</fwc-typography>\n</fwc-theme>`,
          },
        ];

      case 'banner':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/banner';\n\n<fwc-banner tone="${bannerTone}"${bannerDismissible ? ' dismissible' : ''}>\n  ${bannerMessage}\n  <fwc-button slot="actions" variant="outlined" size="sm">Inspect</fwc-button>\n</fwc-banner>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Banner } from '@equinor/fusion-components-react/banner';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Banner tone="${bannerTone}"${bannerDismissible ? ' dismissible onClose={(e) => console.log(e.detail)}' : ''}>\n  <Banner.Message>${bannerMessage}</Banner.Message>\n  <Banner.Actions>\n    <Button variant="outlined" size="sm">Inspect</Button>\n  </Banner.Actions>\n</Banner>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/banner.js"></script>\n\n<fwc-theme>\n  <fwc-banner tone="${bannerTone}"${bannerDismissible ? ' dismissible' : ''}>${bannerMessage}</fwc-banner>\n</fwc-theme>`,
          },
        ];

      case 'card':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/card';\n\n<fwc-card variant="${cardVariant}" elevation="${cardElevation}" padding="${cardPadding}"${cardInteractive ? ' interactive' : ''} heading="${cardHeading}" subheading="${cardSubheading}">\n  <p>Structured EDS v2 card surface with slots for media, header, body, and actions.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined" size="sm">Open</fwc-button>\n  </div>\n</fwc-card>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Card } from '@equinor/fusion-components-react/card';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Card variant="${cardVariant}" elevation="${cardElevation}" padding="${cardPadding}"${cardInteractive ? ' interactive onFusionClick={(e) => console.log(e.detail)}' : ''} heading="${cardHeading}" subheading="${cardSubheading}">\n  <Card.Content>Structured EDS v2 card surface.</Card.Content>\n  <Card.Actions>\n    <Button variant="outlined" size="sm">Open</Button>\n  </Card.Actions>\n</Card>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/card.js"></script>\n\n<fwc-theme>\n  <fwc-card variant="${cardVariant}" elevation="${cardElevation}" heading="${cardHeading}">Card body</fwc-card>\n</fwc-theme>`,
          },
        ];

      case 'badge-chip':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fwc-badge tone="${badgeTone}" emphasis="${badgeEmphasis}" size="${badgeSize}">${badgeText}</fwc-badge>\n<fwc-chip variant="${chipVariant}" color="${chipColor}" size="${chipSize}" value="North Sea"${chipRemovable ? ' removable' : ''}></fwc-chip>`,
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
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/chip.js"></script>\n\n<fwc-theme>\n  <fwc-badge tone="${badgeTone}" emphasis="${badgeEmphasis}">${badgeText}</fwc-badge>\n</fwc-theme>`,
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
            code: `import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fwc-popover placement="${popoverPlacement}"${popoverOpen ? ' show' : ''}>\n  <fwc-button variant="outlined">Toggle popover</fwc-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fwc-popover>`,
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
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/popover.js"></script>\n\n<fwc-theme>\n  <fwc-popover placement="${popoverPlacement}">\n    <fwc-button variant="outlined">Toggle popover</fwc-button>\n    <div slot="popover">Anchored via @floating-ui/dom</div>\n  </fwc-popover>\n</fwc-theme>`,
          },
        ];

      case 'dialog':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/dialog';\nimport '@equinor/fusion-components-web/button';\n\n<fwc-dialog\n  size="${dialogSize}"${dialogOpen ? '\n  open' : ''}${dialogDismissible ? '' : '\n  dismissible="false"'}${dialogClosable ? '' : '\n  closable="false"'}\n  heading="Publish delivery plan"\n>\n  <p>Confirm the changes before publishing to GitHub.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined">Cancel</fwc-button>\n    <fwc-button variant="contained">Publish</fwc-button>\n  </div>\n</fwc-dialog>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Dialog } from '@equinor/fusion-components-react/dialog';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Dialog\n  open={open}\n  size="${dialogSize}"\n  isDismissable={${dialogDismissible}}\n  closable={${dialogClosable}}\n  onClose={() => setOpen(false)}\n>\n  <Dialog.Header>\n    <Dialog.Title>Publish delivery plan</Dialog.Title>\n  </Dialog.Header>\n  <Dialog.CustomContent>\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </Dialog.CustomContent>\n  <Dialog.Actions>\n    <Button variant="outlined" onFusionClick={() => setOpen(false)}>Cancel</Button>\n    <Button variant="contained" onFusionClick={() => setOpen(false)}>Publish</Button>\n  </Dialog.Actions>\n</Dialog>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-dialog open size="${dialogSize}" heading="Publish delivery plan">\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </fwc-dialog>\n</fwc-theme>`,
          },
        ];

      case 'side-sheet':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/side-sheet';\n\n<fwc-side-sheet${sheetOpen ? '\n  open' : ''}\n  min-width="${sheetMinWidth}"${sheetDismissible ? '' : '\n  dismissible="false"'}${sheetModal ? '' : '\n  modal="false"'}${sheetFullscreen ? '\n  enable-fullscreen' : ''}${sheetAnimate ? '' : '\n  animate="false"'}\n  indicator-color="${sheetIndicator}"\n  heading="Artifact Inspector"\n  sub-heading="Drag the left edge to resize"\n>\n  <p>Inspect details without leaving the main workspace.</p>\n</fwc-side-sheet>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { SideSheet } from '@equinor/fusion-components-react/side-sheet';\n\n<SideSheet\n  isOpen={open}\n  isDismissable={${sheetDismissible}}\n  modal={${sheetModal}}\n  minWidth={${sheetMinWidth}}\n  enableFullscreen={${sheetFullscreen}}\n  animate={${sheetAnimate}}\n  onClose={() => setOpen(false)}\n>\n  <SideSheet.Indicator color="${sheetIndicator}" />\n  <SideSheet.Title title="Artifact Inspector" />\n  <SideSheet.SubTitle subTitle="Drag the left edge to resize" />\n  <SideSheet.Content>\n    <p>Inspect details without leaving the main workspace.</p>\n  </SideSheet.Content>\n</SideSheet>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-side-sheet open min-width="${sheetMinWidth}" enable-fullscreen heading="Artifact Inspector">\n    <p>Drag the left edge handle to resize.</p>\n  </fwc-side-sheet>\n</fwc-theme>`,
          },
        ];

      case 'context-selector':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/context-selector';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-searchable-dropdown-provider>\n  <fwc-context-selector\n    variant="${ctxVariant}"\n    placeholder="${ctxPlaceholder}"${ctxDisabled ? '\n    disabled' : ''}\n  ></fwc-context-selector>\n</fwc-searchable-dropdown-provider>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import {\n  ContextProvider,\n  ContextSearch,\n} from '@equinor/fusion-components-react/context-selector';\n\n<ContextProvider resolver={resolver}>\n  <ContextSearch\n    variant="${ctxVariant}"\n    placeholder="${ctxPlaceholder}"${ctxDisabled ? '\n    disabled' : ''}\n    previewItem={selected}\n    onSelect={(e) => setSelected(e.detail.selected[0])}\n    onClearContext={() => setSelected(undefined)}\n  />\n</ContextProvider>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-context-selector variant="${ctxVariant}" placeholder="${ctxPlaceholder}"></fwc-context-selector>\n</fwc-theme>`,
          },
        ];

      case 'split-panel':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/split-panel';\n\n<fwc-split-panel\n  orientation="${splitOrientation}"\n  position="${Math.round(splitPosition)}"${splitSnap ? '\n  snap="25% 50% 75%"' : ''}${splitDisabled ? '\n  disabled' : ''}\n>\n  <div slot="start">Start pane</div>\n  <div slot="end">End pane</div>\n</fwc-split-panel>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { SplitPanel } from '@equinor/fusion-components-react/split-panel';\n\n<SplitPanel\n  orientation="${splitOrientation}"\n  position={${Math.round(splitPosition)}}${splitSnap ? '\n  snap="25% 50% 75%"' : ''}${splitDisabled ? '\n  disabled' : ''}\n  onReposition={(e) => setPosition(e.detail.position)}\n>\n  <div slot="start">Start pane</div>\n  <div slot="end">End pane</div>\n</SplitPanel>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-split-panel orientation="${splitOrientation}" position="${Math.round(splitPosition)}">\n    <div slot="start">Start pane</div>\n    <div slot="end">End pane</div>\n  </fwc-split-panel>\n</fwc-theme>`,
          },
        ];

      case 'segmented-control':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/segmented-control';\n\n<fwc-segmented-control\n  label="View mode"\n  value="${segValue}"\n  size="${segSize}"${segFullWidth ? '\n  full-width' : ''}${segDisabled ? '\n  disabled' : ''}\n>\n  <fwc-segmented-control-item value="list">List</fwc-segmented-control-item>\n  <fwc-segmented-control-item value="grid">Grid</fwc-segmented-control-item>\n  <fwc-segmented-control-item value="table">Table</fwc-segmented-control-item>\n</fwc-segmented-control>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { SegmentedControl } from '@equinor/fusion-components-react/segmented-control';\n\n<SegmentedControl\n  label="View mode"\n  value="${segValue}"\n  size="${segSize}"${segFullWidth ? '\n  fullWidth' : ''}${segDisabled ? '\n  disabled' : ''}\n  onChange={(e) => setValue(e.detail.value)}\n>\n  <SegmentedControl.Item value="list">List</SegmentedControl.Item>\n  <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>\n  <SegmentedControl.Item value="table">Table</SegmentedControl.Item>\n</SegmentedControl>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-segmented-control value="${segValue}" size="${segSize}">\n    <fwc-segmented-control-item value="list">List</fwc-segmented-control-item>\n    <fwc-segmented-control-item value="grid">Grid</fwc-segmented-control-item>\n    <fwc-segmented-control-item value="table">Table</fwc-segmented-control-item>\n  </fwc-segmented-control>\n</fwc-theme>`,
          },
        ];

      case 'slider':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/slider';\n\n<fwc-slider\n  label="Opacity"\n  min="${sliderMin}"\n  max="${sliderMax}"\n  step="${sliderStep}"\n  value="${sliderValue}"${sliderShowValue ? '\n  show-value' : ''}${sliderUnit ? `\n  unit="${sliderUnit}"` : ''}${sliderDisabled ? '\n  disabled' : ''}\n></fwc-slider>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Slider } from '@equinor/fusion-components-react/slider';\n\n<Slider\n  label="Opacity"\n  min={${sliderMin}}\n  max={${sliderMax}}\n  step={${sliderStep}}\n  value={${sliderValue}}${sliderShowValue ? '\n  showValue' : ''}${sliderUnit ? `\n  unit="${sliderUnit}"` : ''}${sliderDisabled ? '\n  disabled' : ''}\n  onInput={(e) => setValue(e.detail.value)}\n  onChange={(e) => setValue(e.detail.value)}\n/>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-slider label="Opacity" value="${sliderValue}" show-value unit="${sliderUnit}"></fwc-slider>\n</fwc-theme>`,
          },
        ];

      case 'filter':
        return [
          {
            id: 'react',
            label: 'React Filter Suite',
            language: 'tsx',
            code: `import {\n  FilterProvider,\n  FilterPanel,\n  CheckboxFilter,\n  useFilterData,\n} from '@equinor/fusion-components-react/filter';\n\n<FilterProvider data={assets} initialSelection={{ status: new Set(['Active']) }}>\n  <FilterPanel\n    showBar={${filterShowBar}}\n    showFilters={${filterShowFacets}}\n    showSelection={${filterShowSelection}}\n    showSelector={${filterShowSelector}}\n  >\n    <CheckboxFilter filterKey="status" title="Status" enableAll={${filterEnableAll}} />\n    <CheckboxFilter filterKey="discipline" title="Discipline" enableAll={${filterEnableAll}} />\n    <CheckboxFilter filterKey="location" title="Location" />\n  </FilterPanel>\n  <FilteredAssetGrid />\n</FilterProvider>`,
          },
          {
            id: 'html',
            label: 'Hooks API',
            language: 'tsx',
            code: `import {\n  useFilterData,\n  useFilterSelection,\n  useClearFilter,\n} from '@equinor/fusion-components-react/filter';\n\nfunction FilteredAssetGrid() {\n  const items = useFilterData<Asset>();\n  const { clear, hasChanges } = useClearFilter();\n  return <div>{items.length} matching assets</div>;\n}`,
          },
        ];

      case 'tabs':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/tabs';\n\n<fwc-tabs variant="${tabsVariant}"${tabsScrollable ? ' scrollable' : ''}${tabsDisplayLine ? '' : ' display-line="false"'}${tabsFixedHeight ? ' panel-height="140px"' : ''}>\n  <fwc-tab tab-key="overview">Overview</fwc-tab>\n  <fwc-tab tab-key="telemetry">Telemetry</fwc-tab>\n  <fwc-tab tab-key="audit"${tabsHasDisabled ? ' disabled' : ''}>Audit Log</fwc-tab>\n  <fwc-tab tab-key="settings"${tabsRightAligned ? ' align="right"' : ''}>Settings</fwc-tab>\n  <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="telemetry">Telemetry content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="audit">Audit log content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n</fwc-tabs>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Tabs, Tab } from '@equinor/fusion-components-react/tabs';\n\n<Tabs variant="${tabsVariant}"${tabsScrollable ? ' scrollable' : ''}${tabsDisplayLine ? '' : ' displayLine={false}'}${tabsFixedHeight ? ' panelHeight="140px"' : ''} onChange={(e) => console.log(e.detail)}>\n  <Tab tabKey="overview" title="Overview">Overview content</Tab>\n  <Tab tabKey="telemetry" title="Telemetry">Telemetry content</Tab>\n  <Tab tabKey="audit" title="Audit Log"${tabsHasDisabled ? ' disabled' : ''}>Audit log content</Tab>\n  <Tab tabKey="settings" title="Settings"${tabsRightAligned ? ' right' : ''}>Settings content</Tab>\n</Tabs>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-tabs variant="${tabsVariant}">\n    <fwc-tab tab-key="overview">Overview</fwc-tab>\n    <fwc-tab tab-key="settings" align="right">Settings</fwc-tab>\n    <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n    <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n  </fwc-tabs>\n</fwc-theme>`,
          },
        ];

      case 'stepper':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/stepper';\n\n<fwc-stepper initial-step-key="config"${stepperForceOrder ? ' force-order' : ''}${stepperHideNav ? ' hide-nav-buttons' : ''}${stepperVertical ? ' vertical-steps' : ''}${stepperHorizontalTitle ? ' horizontal-title' : ''}${stepperDivider ? ' divider' : ''}>\n  <fwc-step step-key="config" title="Configure" description="Select target environment"${stepperFirstDone ? ' done' : ''}>\n    <p>Configure deployment parameters and target cluster.</p>\n  </fwc-step>\n  <fwc-step step-key="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts and telemetry checks.</p>\n  </fwc-step>\n  <fwc-step step-key="release" title="Release" description="Publish to Fusion Portal">\n    <p>Review release notes and publish to production.</p>\n  </fwc-step>\n</fwc-stepper>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Stepper, Step } from '@equinor/fusion-components-react/stepper';\n\n<Stepper\n  initialStepKey="config"${stepperForceOrder ? '\n  forceOrder' : ''}${stepperHideNav ? '\n  hideNavButtons' : ''}${stepperVertical ? '\n  verticalSteps' : ''}${stepperHorizontalTitle ? '\n  horizontalTitle' : ''}${stepperDivider ? '\n  divider' : ''}\n  onChange={(stepKey, allSteps) => console.log(stepKey, allSteps)}\n>\n  <Step stepKey="config" title="Configure" description="Select target environment"${stepperFirstDone ? ' done' : ''}>\n    <p>Configure deployment parameters.</p>\n  </Step>\n  <Step stepKey="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts.</p>\n  </Step>\n  <Step stepKey="release" title="Release" description="Publish to Fusion Portal">\n    <p>Publish to production.</p>\n  </Step>\n</Stepper>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-stepper initial-step-key="config"${stepperDivider ? ' divider' : ''}>\n    <fwc-step step-key="config" title="Configure">Step 1 content</fwc-step>\n    <fwc-step step-key="validate" title="Validate">Step 2 content</fwc-step>\n  </fwc-stepper>\n</fwc-theme>`,
          },
        ];

      case 'table':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/table';\n\n<fwc-table${tableDense ? ' dense' : ''}${tableStriped ? ' striped' : ''}${tableStickyHeader ? ' sticky-header' : ''}${tableBordered ? ' bordered' : ''}${tableCaption ? ' caption="North Sea Production Overview"' : ''}>\n  <fwc-table-head>\n    <fwc-table-row>\n      <fwc-table-header-cell${tableSortable ? ` sortable column="asset" sort-direction="${tableSortColumn === 'asset' ? tableSortDirection : 'none'}"` : ''}>Asset</fwc-table-header-cell>\n      <fwc-table-header-cell${tableSortable ? ` sortable column="region" sort-direction="${tableSortColumn === 'region' ? tableSortDirection : 'none'}"` : ''}>Region</fwc-table-header-cell>\n      <fwc-table-header-cell>Status</fwc-table-header-cell>\n      <fwc-table-header-cell align="right"${tableSortable ? ` sortable column="output" sort-direction="${tableSortColumn === 'output' ? tableSortDirection : 'none'}"` : ''}>Output (kboe/d)</fwc-table-header-cell>\n    </fwc-table-row>\n  </fwc-table-head>\n  <fwc-table-body>\n    <fwc-table-row interactive selected>\n      <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n      <fwc-table-cell>North Sea</fwc-table-cell>\n      <fwc-table-cell>Operational</fwc-table-cell>\n      <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n    </fwc-table-row>\n  </fwc-table-body>\n</fwc-table>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Table } from '@equinor/fusion-components-react/table';\n\n<Table${tableDense ? '\n  dense' : ''}${tableStriped ? '\n  striped' : ''}${tableStickyHeader ? '\n  stickyHeader' : ''}${tableBordered ? '\n  bordered' : ''}${tableCaption ? '\n  caption="North Sea Production Overview"' : ''}\n  onSort={(e) => console.log(e.detail)}\n>\n  <Table.Head>\n    <Table.Row>\n      <Table.HeaderCell${tableSortable ? ` sortable column="asset" sortDirection="${tableSortColumn === 'asset' ? tableSortDirection : 'none'}"` : ''}>Asset</Table.HeaderCell>\n      <Table.HeaderCell${tableSortable ? ` sortable column="region" sortDirection="${tableSortColumn === 'region' ? tableSortDirection : 'none'}"` : ''}>Region</Table.HeaderCell>\n      <Table.HeaderCell>Status</Table.HeaderCell>\n      <Table.HeaderCell align="right"${tableSortable ? ` sortable column="output" sortDirection="${tableSortColumn === 'output' ? tableSortDirection : 'none'}"` : ''}>Output (kboe/d)</Table.HeaderCell>\n    </Table.Row>\n  </Table.Head>\n  <Table.Body>\n    <Table.Row interactive selected>\n      <Table.Cell>Johan Sverdrup</Table.Cell>\n      <Table.Cell>North Sea</Table.Cell>\n      <Table.Cell>Operational</Table.Cell>\n      <Table.Cell align="right" numeric>755</Table.Cell>\n    </Table.Row>\n  </Table.Body>\n</Table>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-table${tableDense ? ' dense' : ''}${tableStriped ? ' striped' : ''}${tableBordered ? ' bordered' : ''}>\n    <fwc-table-head>\n      <fwc-table-row>\n        <fwc-table-header-cell sortable column="asset">Asset</fwc-table-header-cell>\n        <fwc-table-header-cell align="right">Output (kboe/d)</fwc-table-header-cell>\n      </fwc-table-row>\n    </fwc-table-head>\n    <fwc-table-body>\n      <fwc-table-row>\n        <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n        <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n      </fwc-table-row>\n    </fwc-table-body>\n  </fwc-table>\n</fwc-theme>`,
          },
        ];

      case 'tooltip':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/tooltip';\n\n<fwc-tooltip content="${ttContent}" placement="${ttPlacement}" enter-delay="${ttEnterDelay}"${ttDisabled ? ' disabled' : ''}>\n  <fwc-button variant="outlined">Hover or focus me</fwc-button>\n</fwc-tooltip>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { Tooltip } from '@equinor/fusion-components-react/tooltip';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Tooltip\n  content="${ttContent}"\n  placement="${ttPlacement}"\n  enterDelay={${ttEnterDelay}}${ttDisabled ? '\n  disabled' : ''}\n>\n  <Button variant="outlined">Hover or focus me</Button>\n</Tooltip>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-tooltip content="${ttContent}" placement="${ttPlacement}">\n    <fwc-button variant="outlined">Hover or focus me</fwc-button>\n  </fwc-tooltip>\n</fwc-theme>`,
          },
        ];

      case 'empty-state':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/empty-state';\n\n<fwc-empty-state\n  heading="${esHeading}"\n  description="${esDescription}"${esIcon ? `\n  icon="${esIcon}"` : ''}\n  variant="${esVariant}"${esCompact ? '\n  compact' : ''}\n>\n  <fwc-button slot="actions" variant="outlined">Reset filters</fwc-button>\n</fwc-empty-state>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { EmptyState } from '@equinor/fusion-components-react/empty-state';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<EmptyState\n  heading="${esHeading}"\n  description="${esDescription}"${esIcon ? `\n  icon="${esIcon}"` : ''}\n  variant="${esVariant}"${esCompact ? '\n  compact' : ''}\n>\n  <Button slot="actions" variant="outlined">Reset filters</Button>\n</EmptyState>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-empty-state heading="${esHeading}" description="${esDescription}" variant="${esVariant}">\n    <fwc-button slot="actions" variant="outlined">Reset filters</fwc-button>\n  </fwc-empty-state>\n</fwc-theme>`,
          },
        ];

      case 'image-compare':
        return [
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-web/image-compare';\n\n<fwc-image-compare\n  before-src="/baseline.png"\n  after-src="/current.png"\n  before-label="${icBeforeLabel}"\n  after-label="${icAfterLabel}"\n  position="${icPosition}"${!icCheckerboard ? '\n  checkerboard="false"' : ''}${icDisabled ? '\n  disabled' : ''}\n></fwc-image-compare>`,
          },
          {
            id: 'react',
            label: 'React (@lit/react)',
            language: 'tsx',
            code: `import { ImageCompare } from '@equinor/fusion-components-react/image-compare';\n\n<ImageCompare\n  beforeSrc="/baseline.png"\n  afterSrc="/current.png"\n  beforeLabel="${icBeforeLabel}"\n  afterLabel="${icAfterLabel}"\n  position={${icPosition}}\n  checkerboard={${icCheckerboard}}${icDisabled ? '\n  disabled' : ''}\n  onChange={(e) => console.log(e.detail.position)}\n/>`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"></script>\n\n<fwc-theme>\n  <fwc-image-compare before-src="/baseline.png" after-src="/current.png" position="${icPosition}"></fwc-image-compare>\n</fwc-theme>`,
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
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/${meta.webSubpath.split('/').pop()}.js"></script>\n\n<fwc-theme>\n  <${meta.tags[0]}></${meta.tags[0]}>\n</fwc-theme>`,
          },
        ];
    }
  })();

  // Emit active CSS token overrides directly into HTML / Lit and React code snippets.
  const codeTabs: CodeTab[] = hasTokenOverrides
    ? rawCodeTabs.map((tab) => {
        const entries = Object.entries(tokenStyleVars);
        if (tab.id === 'html' || tab.id === 'bundle') {
          const cssBlock = `<style>\n  .demo-host {\n${entries
            .map(([k, v]) => `    ${k}: ${v};`)
            .join('\n')}\n  }\n</style>\n\n`;
          return { ...tab, code: `${cssBlock}${tab.code}` };
        }
        if (tab.id === 'react') {
          const objEntries = entries.map(([k, v]) => `  '${k}': '${v}',`).join('\n');
          const styleBlock = `const tokenOverrides = {\n${objEntries}\n} as React.CSSProperties;\n\n`;
          return { ...tab, code: `${styleBlock}${tab.code}` };
        }
        return tab;
      })
    : rawCodeTabs;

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

      case 'typography':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              width: '100%',
              maxWidth: '560px',
            }}
          >
            <Typography
              variant={typoVariant}
              tone={typoTone}
              bold={typoBold}
              italic={typoItalic}
              noWrap={typoNoWrap}
            >
              {typoText}
            </Typography>
            <Typography variant="body_short" tone="subtle">
              EDS v2 semantic tokens adapt automatically between Light and Dark color schemes.
            </Typography>
          </div>
        );

      case 'banner':
        return (
          <div style={{ width: '100%', maxWidth: '640px' }}>
            {bannerDismissed ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Typography variant="body_short" tone="subtle">
                  Banner dismissed.
                </Typography>
                <Button
                  variant="outlined"
                  size="sm"
                  onFusionClick={() => {
                    setBannerDismissed(false);
                    pushEvent('banner:restore', { tone: bannerTone });
                  }}
                >
                  Restore banner
                </Button>
              </div>
            ) : (
              <Banner
                tone={bannerTone}
                dismissible={bannerDismissible}
                onClose={(e) => {
                  setBannerDismissed(true);
                  pushEvent('banner:close', e.detail);
                }}
              >
                <Banner.Message>{bannerMessage}</Banner.Message>
                <Banner.Actions>
                  <Button
                    variant="outlined"
                    size="sm"
                    onFusionClick={() => pushEvent('banner:action', { tone: bannerTone })}
                  >
                    Inspect
                  </Button>
                </Banner.Actions>
              </Banner>
            )}
          </div>
        );

      case 'card':
        return (
          <div style={{ width: '100%', maxWidth: '420px' }}>
            <Card
              variant={cardVariant}
              elevation={cardElevation}
              padding={cardPadding}
              interactive={cardInteractive}
              heading={cardHeading}
              subheading={cardSubheading}
              onFusionClick={(e) => pushEvent('card:fusion-click', { variant: e.detail?.variant })}
            >
              <Card.Content>
                <Typography variant="body_long" tone="subtle">
                  Structured EDS v2 card container supporting semantic surfaces, elevation tokens,
                  and keyboard-accessible interactions.
                </Typography>
              </Card.Content>
              <Card.Actions>
                <Button variant="outlined" size="sm">
                  Details
                </Button>
                <Button variant="ghost" size="sm">
                  Share
                </Button>
              </Card.Actions>
            </Card>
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
              style={
                tokenChipSize ? ({ '--fwc-chip-size': tokenChipSize } as CSSProperties) : undefined
              }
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
            <Avatar
              value={avValue}
              color={avColor}
              size={avSize}
              border={avBorder}
              style={
                tokenAvatarSize
                  ? ({ '--fwc-avatar-size': tokenAvatarSize } as CSSProperties)
                  : undefined
              }
            >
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

      case 'dialog':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <Button
              variant="contained"
              onFusionClick={() => {
                setDialogOpen(true);
                pushEvent('dialog:open', { size: dialogSize });
              }}
            >
              Open {dialogSize.toUpperCase()} dialog
            </Button>
            <Dialog
              open={dialogOpen}
              size={dialogSize}
              isDismissable={dialogDismissible}
              closable={dialogClosable}
              onClose={(e) => {
                setDialogOpen(false);
                pushEvent('dialog:close', e.detail);
              }}
            >
              <Dialog.Header>
                <Dialog.Title>Publish delivery plan</Dialog.Title>
              </Dialog.Header>
              <Dialog.CustomContent>
                <p style={{ marginTop: 0 }}>
                  <code>&lt;fwc-dialog&gt;</code> uses the native HTML <code>&lt;dialog&gt;</code>{' '}
                  element for top-layer stacking, focus trapping, and EDS v2 Light/Dark styling.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <TextInput label="Release title" value="Fusion Components v0.2" outlined />
                  <TextArea
                    label="Summary notes"
                    value="Added responsive Dialog and resizable SideSheet components."
                    outlined
                    rows={3}
                  />
                </div>
              </Dialog.CustomContent>
              <Dialog.Actions>
                <Button
                  variant="outlined"
                  onFusionClick={() => {
                    setDialogOpen(false);
                    pushEvent('dialog:action', { action: 'cancel' });
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  onFusionClick={() => {
                    setDialogOpen(false);
                    pushEvent('dialog:action', { action: 'publish' });
                  }}
                >
                  Publish
                </Button>
              </Dialog.Actions>
            </Dialog>
          </div>
        );

      case 'side-sheet':
        return (
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' }}>
            <Button
              variant="contained"
              onFusionClick={() => {
                setSheetOpen(true);
                pushEvent('side-sheet:open', { minWidth: sheetMinWidth });
              }}
            >
              Open SideSheet
            </Button>
            {sheetLastWidth !== null && (
              <Badge tone="info" emphasis="subtle">
                Resized: {sheetLastWidth}px
              </Badge>
            )}
            <SideSheet
              isOpen={sheetOpen}
              isDismissable={sheetDismissible}
              modal={sheetModal}
              minWidth={sheetMinWidth}
              enableFullscreen={sheetFullscreen}
              animate={sheetAnimate}
              onClose={(e) => {
                setSheetOpen(false);
                pushEvent('side-sheet:close', e.detail);
              }}
              onResize={(e) => {
                setSheetLastWidth(e.detail.width);
                pushEvent('side-sheet:resize', e.detail);
              }}
            >
              <SideSheet.Indicator color={sheetIndicator} />
              <SideSheet.Title title="Artifact Inspector" />
              <SideSheet.SubTitle subTitle="Drag the left edge handle to resize" />
              <SideSheet.Actions>
                <IconButton
                  icon="refresh"
                  size="small"
                  color="neutral"
                  label="Refresh"
                  onFusionClick={() => pushEvent('side-sheet:action', { action: 'refresh' })}
                />
              </SideSheet.Actions>
              <SideSheet.Content>
                <p style={{ marginTop: 0 }}>
                  Ported from <code>@equinor/fusion-react-side-sheet</code> with native Pointer
                  Events resizing, fullscreen toggle, and EDS v2 Light &amp; Dark surface tokens.
                </p>
                <Divider />
                <p>
                  Try dragging the double-bar handle along the left edge or toggling fullscreen from
                  the header bar.
                </p>
              </SideSheet.Content>
            </SideSheet>
          </div>
        );

      case 'context-selector':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              width: '100%',
              maxWidth: '420px',
            }}
          >
            <ContextProvider resolver={ctxResolver}>
              <ContextSearch
                variant={ctxVariant}
                placeholder={ctxPlaceholder}
                disabled={ctxDisabled}
                previewItem={ctxSelected}
                onSelect={(e) => {
                  const chosen = e.detail?.selected?.[0];
                  setCtxSelected(chosen);
                  pushEvent('select', chosen ? { id: chosen.id, title: chosen.title } : {});
                }}
                onClearContext={(e) => {
                  setCtxSelected(undefined);
                  pushEvent('ctx-selector-clear', e.detail);
                }}
              />
            </ContextProvider>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <Badge tone={ctxSelected ? 'success' : 'neutral'} emphasis="subtle" size="sm">
                {ctxSelected ? `Active: ${ctxSelected.title}` : 'No context selected'}
              </Badge>
              {!ctxSelected && (
                <Button
                  variant="ghost"
                  size="sm"
                  onFusionClick={() => {
                    setCtxSelected(CONTEXT_DEMO_ITEMS[0]);
                    pushEvent('preset:restore', { id: CONTEXT_DEMO_ITEMS[0]?.id });
                  }}
                >
                  Restore default
                </Button>
              )}
            </div>
          </div>
        );

      case 'filter':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
            <FilterProvider
              data={FILTER_DEMO_ASSETS}
              initialSelection={{ status: new Set(['Active']) }}
            >
              <FilterPanel<DemoAssetRow>
                showBar={filterShowBar}
                showFilters={filterShowFacets}
                showSelection={filterShowSelection}
                showSelector={filterShowSelector}
                searchPlaceholder="Search Equinor assets..."
              >
                <CheckboxFilter<DemoAssetRow>
                  filterKey="status"
                  title="Status"
                  enableAll={filterEnableAll}
                />
                <CheckboxFilter<DemoAssetRow>
                  filterKey="discipline"
                  title="Discipline"
                  enableAll={filterEnableAll}
                />
                <CheckboxFilter<DemoAssetRow> filterKey="location" title="Location" />
              </FilterPanel>
              <FilterDemoResults />
            </FilterProvider>
          </div>
        );

      case 'tabs':
        return (
          <div style={{ width: '100%' }}>
            <Tabs
              variant={tabsVariant}
              scrollable={tabsScrollable}
              displayLine={tabsDisplayLine}
              panelHeight={tabsFixedHeight ? '140px' : undefined}
              onChange={(e) => pushEvent('tabs:change', e.detail)}
            >
              <Tab tabKey="overview" title="Overview">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Typography variant="h6">Asset Overview</Typography>
                  <Typography variant="body_long" tone="subtle">
                    Johan Sverdrup Phase 2 operations summary styled with EDS v2 Light &amp; Dark
                    semantic tokens. Use ArrowLeft, ArrowRight, Home, and End keys to navigate tabs.
                  </Typography>
                </div>
              </Tab>
              <Tab tabKey="telemetry" title="Telemetry">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Typography variant="h6">Live Telemetry</Typography>
                  <Typography variant="body_long" tone="subtle">
                    14 active sensors streaming at 99.98% uptime across North Sea clusters.
                  </Typography>
                </div>
              </Tab>
              <Tab tabKey="audit" title="Audit Log" disabled={tabsHasDisabled}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Typography variant="h6">Audit Trail</Typography>
                  <Typography variant="body_long" tone="subtle">
                    Latest deployment verified with zero policy warnings.
                  </Typography>
                </div>
              </Tab>
              <Tab tabKey="settings" title="Settings" right={tabsRightAligned}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Typography variant="h6">Workspace Settings</Typography>
                  <Typography variant="body_long" tone="subtle">
                    Right-aligned tabs separate utility views from primary navigation tabs.
                  </Typography>
                </div>
              </Tab>
            </Tabs>
          </div>
        );

      case 'stepper':
        return (
          <div style={{ width: '100%' }}>
            <Stepper
              initialStepKey="config"
              forceOrder={stepperForceOrder}
              hideNavButtons={stepperHideNav}
              verticalSteps={stepperVertical}
              horizontalTitle={stepperHorizontalTitle}
              divider={stepperDivider}
              onChange={(stepKey, allSteps) =>
                pushEvent('stepper:change', {
                  stepKey,
                  done: allSteps.filter((s) => s.done).map((s) => s.key),
                })
              }
            >
              <Step
                stepKey="config"
                title="Configure"
                description="Target environment"
                done={stepperFirstDone}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <Typography variant="h6">Step 1: Configuration</Typography>
                  <Typography variant="body_long" tone="subtle">
                    Select target environment, region, and EDS v2 token profile before validation.
                  </Typography>
                </div>
              </Step>
              <Step stepKey="validate" title="Validate" description="Automated checks">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <Typography variant="h6">Step 2: Validation</Typography>
                  <Typography variant="body_long" tone="subtle">
                    Verify contract schemas, accessibility roles, and Light/Dark visual snapshots.
                  </Typography>
                </div>
              </Step>
              <Step stepKey="release" title="Release" description="Publish package">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <Typography variant="h6">Step 3: Release</Typography>
                  <Typography variant="body_long" tone="subtle">
                    Approve the changeset and publish to the Equinor Fusion Portal CDN.
                  </Typography>
                </div>
              </Step>
            </Stepper>
          </div>
        );

      case 'table': {
        const rawRows = [
          {
            asset: 'Johan Sverdrup',
            region: 'North Sea',
            status: 'Operational',
            tone: 'success' as const,
            output: 755,
          },
          {
            asset: 'Troll A',
            region: 'North Sea',
            status: 'Operational',
            tone: 'success' as const,
            output: 420,
          },
          {
            asset: 'Snorre B',
            region: 'Tampen',
            status: 'Maintenance',
            tone: 'warning' as const,
            output: 185,
          },
          {
            asset: 'Dogger Bank A',
            region: 'UK Offshore',
            status: 'Commissioning',
            tone: 'info' as const,
            output: 310,
          },
          {
            asset: 'Northern Lights',
            region: 'Øygarden',
            status: 'Operational',
            tone: 'success' as const,
            output: 95,
          },
          {
            asset: 'Hywind Tampen',
            region: 'Tampen',
            status: 'Operational',
            tone: 'success' as const,
            output: 88,
          },
        ];

        const sortedRows = [...rawRows].sort((a, b) => {
          const factor = tableSortDirection === 'ascending' ? 1 : -1;
          if (tableSortColumn === 'output') {
            return (a.output - b.output) * factor;
          }
          return a[tableSortColumn].localeCompare(b[tableSortColumn]) * factor;
        });

        const getSortDir = (
          col: 'asset' | 'region' | 'status' | 'output',
        ): FusionTableSortDirection =>
          tableSortable && tableSortColumn === col ? tableSortDirection : 'none';

        const handleTableSort = (e: CustomEvent<FusionTableSortDetail>) => {
          const col = e.detail.column as 'asset' | 'region' | 'status' | 'output';
          setTableSortColumn(col);
          setTableSortDirection(e.detail.direction);
          pushEvent('table:sort', e.detail);
        };

        return (
          <div style={{ width: '100%' }}>
            <Table
              dense={tableDense}
              striped={tableStriped}
              stickyHeader={tableStickyHeader}
              bordered={tableBordered}
              caption={tableCaption ? 'North Sea & Low-Carbon Operational Assets' : ''}
              style={tableStickyHeader ? { maxHeight: '260px' } : undefined}
              onSort={handleTableSort}
            >
              <Table.Head>
                <Table.Row>
                  <Table.HeaderCell
                    sortable={tableSortable}
                    column="asset"
                    sortDirection={getSortDir('asset')}
                  >
                    Asset
                  </Table.HeaderCell>
                  <Table.HeaderCell
                    sortable={tableSortable}
                    column="region"
                    sortDirection={getSortDir('region')}
                  >
                    Region
                  </Table.HeaderCell>
                  <Table.HeaderCell
                    sortable={tableSortable}
                    column="status"
                    sortDirection={getSortDir('status')}
                  >
                    Status
                  </Table.HeaderCell>
                  <Table.HeaderCell
                    align="right"
                    sortable={tableSortable}
                    column="output"
                    sortDirection={getSortDir('output')}
                  >
                    Output (kboe/d)
                  </Table.HeaderCell>
                </Table.Row>
              </Table.Head>
              <Table.Body>
                {sortedRows.map((row) => (
                  <Table.Row
                    key={row.asset}
                    interactive
                    selected={tableSelectedAsset === row.asset}
                    onClick={() => {
                      setTableSelectedAsset(row.asset);
                      pushEvent('table:row-select', { asset: row.asset });
                    }}
                  >
                    <Table.Cell>{row.asset}</Table.Cell>
                    <Table.Cell>{row.region}</Table.Cell>
                    <Table.Cell>
                      <Badge tone={row.tone} size="sm">
                        {row.status}
                      </Badge>
                    </Table.Cell>
                    <Table.Cell align="right" numeric>
                      {row.output.toLocaleString('en-US')}
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </div>
        );
      }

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
                    Scrollable main region inside <code>&lt;fwc-page&gt;</code>.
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

      case 'split-panel':
        return (
          <div
            style={{
              width: '100%',
              height: '280px',
              border: '1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: 'var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))',
            }}
          >
            <SplitPanel
              orientation={splitOrientation}
              position={splitPosition}
              snap={splitSnap ? '25% 50% 75%' : undefined}
              disabled={splitDisabled}
              onReposition={(e) => {
                setSplitPosition(e.detail.position);
                pushEvent('reposition', e.detail);
              }}
            >
              <div
                slot="start"
                style={{
                  padding: '16px',
                  height: '100%',
                  boxSizing: 'border-box',
                  backgroundColor: 'var(--eds-color-bg-neutral-canvas, var(--doc-bg-subtle))',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <strong style={{ fontSize: '0.875rem' }}>
                  Start pane ({Math.round(splitPosition)}%)
                </strong>
                <span style={{ fontSize: '0.8125rem', color: 'var(--doc-text-secondary)' }}>
                  Drag the divider handle or focus it and press Arrow keys, Shift+Arrow, Home, or
                  End.
                </span>
              </div>
              <div
                slot="end"
                style={{
                  padding: '16px',
                  height: '100%',
                  boxSizing: 'border-box',
                  backgroundColor: 'var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <strong style={{ fontSize: '0.875rem' }}>
                  End pane ({Math.round(100 - splitPosition)}%)
                </strong>
                <span style={{ fontSize: '0.8125rem', color: 'var(--doc-text-secondary)' }}>
                  Embedded iframes are shielded from stealing pointer events while dragging.
                </span>
              </div>
            </SplitPanel>
          </div>
        );

      case 'segmented-control':
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: segFullWidth ? 'stretch' : 'center',
              gap: '14px',
              width: segFullWidth ? '100%' : 'auto',
              maxWidth: '420px',
            }}
          >
            <SegmentedControl
              label="View mode"
              value={segValue}
              size={segSize}
              fullWidth={segFullWidth}
              disabled={segDisabled}
              onChange={(e) => {
                setSegValue(e.detail.value);
                pushEvent('change', e.detail);
              }}
            >
              <SegmentedControl.Item value="list">
                <Icon slot="icon" name="list" />
                List
              </SegmentedControl.Item>
              <SegmentedControl.Item value="grid">
                <Icon slot="icon" name="apps" />
                Grid
              </SegmentedControl.Item>
              <SegmentedControl.Item value="table">
                <Icon slot="icon" name="table_chart" />
                Table
              </SegmentedControl.Item>
            </SegmentedControl>
            <span
              style={{
                fontSize: '0.8125rem',
                color: 'var(--doc-text-secondary)',
                textAlign: 'center',
              }}
            >
              Active view: <strong>{segValue}</strong>
            </span>
          </div>
        );

      case 'slider':
        return (
          <div style={{ width: '100%', maxWidth: '360px' }}>
            <Slider
              label="Overlay opacity"
              min={sliderMin}
              max={sliderMax}
              step={sliderStep}
              value={sliderValue}
              showValue={sliderShowValue}
              unit={sliderUnit}
              disabled={sliderDisabled}
              onInput={(e) => {
                setSliderValue(e.detail.value);
                pushEvent('input', e.detail);
              }}
              onChange={(e) => {
                setSliderValue(e.detail.value);
                pushEvent('change', e.detail);
              }}
            />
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

      case 'tooltip':
        return (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              padding: '32px 16px',
            }}
          >
            <Tooltip
              content={ttContent}
              placement={ttPlacement}
              enterDelay={ttEnterDelay}
              disabled={ttDisabled}
              onToggle={(e) => pushEvent('tooltip:toggle', e.detail)}
            >
              <Button variant="outlined" icon="info_circle">
                Hover or focus me
              </Button>
            </Tooltip>

            <Tooltip
              title="Keyboard shortcut: Cmd+K (uses title fallback without native OS tooltip)"
              placement="bottom"
              enterDelay={0}
              disabled={ttDisabled}
              onToggle={(e) => pushEvent('tooltip:toggle', e.detail)}
            >
              <IconButton icon="settings" label="Settings" rounded />
            </Tooltip>
          </div>
        );

      case 'empty-state':
        return (
          <div style={{ width: '100%', maxWidth: '520px', margin: '0 auto' }}>
            <EmptyState
              heading={esHeading}
              description={esDescription}
              icon={esIcon || undefined}
              variant={esVariant}
              compact={esCompact}
            >
              <Button
                slot="actions"
                variant="outlined"
                onFusionClick={() => pushEvent('empty-state:reset', { variant: esVariant })}
              >
                Reset filters
              </Button>
              <Button
                slot="actions"
                variant="contained"
                onFusionClick={() => pushEvent('empty-state:create', { variant: esVariant })}
              >
                Create asset
              </Button>
            </EmptyState>
          </div>
        );

      case 'image-compare':
        return (
          <div style={{ width: '100%', maxWidth: '640px', margin: '0 auto' }}>
            <ImageCompare
              beforeSrc={COMPARE_BEFORE_SVG}
              afterSrc={COMPARE_AFTER_SVG}
              beforeAlt="Baseline EDS v1 telemetry panel"
              afterAlt="Updated EDS v2 dark telemetry panel"
              beforeLabel={icBeforeLabel}
              afterLabel={icAfterLabel}
              position={icPosition}
              checkerboard={icCheckerboard}
              disabled={icDisabled}
              onChange={(e) => {
                const pos = e.detail?.position;
                if (typeof pos === 'number') {
                  setIcPosition(pos);
                  pushEvent('image-compare:change', { position: pos });
                }
              }}
            />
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

      case 'typography':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="typo-text">
                Text
              </label>
              <input
                id="typo-text"
                className="doc-knob__input"
                value={typoText}
                onChange={(e) => setTypoText(e.target.value)}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="typo-variant">
                Variant
              </label>
              <select
                id="typo-variant"
                className="doc-knob__select"
                value={typoVariant}
                onChange={(e) => {
                  // Select options strictly match FusionTypographyVariant literals
                  setTypoVariant(e.target.value as FusionTypographyVariant);
                }}
              >
                {(
                  [
                    'h1',
                    'h2',
                    'h3',
                    'h4',
                    'h5',
                    'h6',
                    'ingress',
                    'body_short',
                    'body_long',
                    'caption',
                    'overline',
                    'meta',
                    'body_short_bold',
                    'body_short_italic',
                    'body_short_link',
                    'body_long_bold',
                    'body_long_italic',
                    'body_long_link',
                  ] as const
                ).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="typo-tone">
                Tone / Color
              </label>
              <select
                id="typo-tone"
                className="doc-knob__select"
                value={typoTone}
                onChange={(e) => {
                  // Select options strictly match FusionTypographyTone literals
                  setTypoTone(e.target.value as FusionTypographyTone);
                }}
              >
                {(
                  [
                    'default',
                    'strong',
                    'subtle',
                    'primary',
                    'accent',
                    'danger',
                    'warning',
                    'success',
                    'disabled',
                  ] as const
                ).map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <ToggleKnob label="Bold" checked={typoBold} onChange={setTypoBold} />
            <ToggleKnob label="Italic" checked={typoItalic} onChange={setTypoItalic} />
            <ToggleKnob label="No wrap" checked={typoNoWrap} onChange={setTypoNoWrap} />
          </>
        );

      case 'banner':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="banner-msg">
                Message
              </label>
              <input
                id="banner-msg"
                className="doc-knob__input"
                value={bannerMessage}
                onChange={(e) => {
                  setBannerMessage(e.target.value);
                  setBannerDismissed(false);
                }}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="banner-tone">
                Tone
              </label>
              <select
                id="banner-tone"
                className="doc-knob__select"
                value={bannerTone}
                onChange={(e) => {
                  // Select options strictly match FusionBannerTone literals
                  setBannerTone(e.target.value as FusionBannerTone);
                  setBannerDismissed(false);
                }}
              >
                {(['info', 'warning', 'danger', 'success', 'neutral'] as const).map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <ToggleKnob
              label="Dismissible"
              checked={bannerDismissible}
              onChange={(checked) => {
                setBannerDismissible(checked);
                setBannerDismissed(false);
              }}
            />
          </>
        );

      case 'card':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="card-heading">
                Heading
              </label>
              <input
                id="card-heading"
                className="doc-knob__input"
                value={cardHeading}
                onChange={(e) => setCardHeading(e.target.value)}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="card-sub">
                Subheading
              </label>
              <input
                id="card-sub"
                className="doc-knob__input"
                value={cardSubheading}
                onChange={(e) => setCardSubheading(e.target.value)}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="card-variant">
                Variant
              </label>
              <select
                id="card-variant"
                className="doc-knob__select"
                value={cardVariant}
                onChange={(e) => {
                  // Select options strictly match FusionCardVariant literals
                  setCardVariant(e.target.value as FusionCardVariant);
                }}
              >
                {(['default', 'info', 'warning', 'danger', 'success'] as const).map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <SegmentedKnob
              label="Elevation"
              value={cardElevation}
              options={['none', 'raised', 'overlay'] as const}
              onChange={setCardElevation}
            />
            <SegmentedKnob
              label="Padding"
              value={cardPadding}
              options={['none', 'sm', 'md', 'lg'] as const}
              onChange={setCardPadding}
            />
            <ToggleKnob
              label="Interactive"
              checked={cardInteractive}
              onChange={setCardInteractive}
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

      case 'dialog':
        return (
          <>
            <ToggleKnob label="Open" checked={dialogOpen} onChange={setDialogOpen} />
            <SegmentedKnob
              label="Size"
              value={dialogSize}
              options={['sm', 'md', 'lg', 'full'] as const}
              onChange={setDialogSize}
            />
            <ToggleKnob
              label="Dismissible (Escape/backdrop)"
              checked={dialogDismissible}
              onChange={setDialogDismissible}
            />
            <ToggleKnob
              label="Show close button"
              checked={dialogClosable}
              onChange={setDialogClosable}
            />
          </>
        );

      case 'side-sheet':
        return (
          <>
            <ToggleKnob label="Open" checked={sheetOpen} onChange={setSheetOpen} />
            <ToggleKnob
              label="Dismissible (Escape/scrim)"
              checked={sheetDismissible}
              onChange={setSheetDismissible}
            />
            <ToggleKnob label="Modal scrim" checked={sheetModal} onChange={setSheetModal} />
            <ToggleKnob
              label="Enable fullscreen"
              checked={sheetFullscreen}
              onChange={setSheetFullscreen}
            />
            <ToggleKnob label="Animate" checked={sheetAnimate} onChange={setSheetAnimate} />
            <SegmentedKnob
              label="Min width"
              value={String(sheetMinWidth)}
              options={['360', '480', '640'] as const}
              onChange={(v) => setSheetMinWidth(Number(v))}
            />
            <SegmentedKnob
              label="Indicator"
              value={sheetIndicator}
              options={['#007079', '#243746', '#eb0000'] as const}
              onChange={setSheetIndicator}
            />
          </>
        );

      case 'context-selector':
        return (
          <>
            <SegmentedKnob
              label="Variant"
              value={ctxVariant}
              options={['header', 'page', 'page-outlined'] as const}
              onChange={setCtxVariant}
            />
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="ctx-placeholder">
                Placeholder
              </label>
              <input
                id="ctx-placeholder"
                className="doc-knob__input"
                value={ctxPlaceholder}
                onChange={(e) => setCtxPlaceholder(e.target.value)}
              />
            </div>
            <ToggleKnob label="Disabled" checked={ctxDisabled} onChange={setCtxDisabled} />
          </>
        );

      case 'filter':
        return (
          <>
            <ToggleKnob label="Show toolbar" checked={filterShowBar} onChange={setFilterShowBar} />
            <ToggleKnob
              label="Show facet panel"
              checked={filterShowFacets}
              onChange={setFilterShowFacets}
            />
            <ToggleKnob
              label="Show selection chips"
              checked={filterShowSelection}
              onChange={setFilterShowSelection}
            />
            <ToggleKnob
              label="Facet selector popover"
              checked={filterShowSelector}
              onChange={setFilterShowSelector}
            />
            <ToggleKnob
              label='Enable "Select all"'
              checked={filterEnableAll}
              onChange={setFilterEnableAll}
            />
          </>
        );

      case 'tabs':
        return (
          <>
            <SegmentedKnob
              label="Variant"
              value={tabsVariant}
              options={['default', 'fullWidth', 'minWidth'] as const}
              onChange={setTabsVariant}
            />
            <ToggleKnob
              label="Display line"
              checked={tabsDisplayLine}
              onChange={setTabsDisplayLine}
            />
            <ToggleKnob label="Scrollable" checked={tabsScrollable} onChange={setTabsScrollable} />
            <ToggleKnob
              label="Right-aligned tab"
              checked={tabsRightAligned}
              onChange={setTabsRightAligned}
            />
            <ToggleKnob
              label="Fixed panel height"
              checked={tabsFixedHeight}
              onChange={setTabsFixedHeight}
            />
            <ToggleKnob
              label="Disable 3rd tab"
              checked={tabsHasDisabled}
              onChange={setTabsHasDisabled}
            />
          </>
        );

      case 'stepper':
        return (
          <>
            <ToggleKnob
              label="Force order"
              checked={stepperForceOrder}
              onChange={setStepperForceOrder}
            />
            <ToggleKnob
              label="Vertical steps"
              checked={stepperVertical}
              onChange={setStepperVertical}
            />
            <ToggleKnob
              label="Horizontal title"
              checked={stepperHorizontalTitle}
              onChange={setStepperHorizontalTitle}
            />
            <ToggleKnob label="Divider" checked={stepperDivider} onChange={setStepperDivider} />
            <ToggleKnob
              label="Hide nav buttons"
              checked={stepperHideNav}
              onChange={setStepperHideNav}
            />
            <ToggleKnob
              label="Mark step 1 done"
              checked={stepperFirstDone}
              onChange={setStepperFirstDone}
            />
          </>
        );

      case 'table':
        return (
          <>
            <ToggleKnob label="Dense" checked={tableDense} onChange={setTableDense} />
            <ToggleKnob label="Striped" checked={tableStriped} onChange={setTableStriped} />
            <ToggleKnob
              label="Sticky header"
              checked={tableStickyHeader}
              onChange={setTableStickyHeader}
            />
            <ToggleKnob label="Bordered" checked={tableBordered} onChange={setTableBordered} />
            <ToggleKnob label="Sortable" checked={tableSortable} onChange={setTableSortable} />
            <ToggleKnob label="Caption" checked={tableCaption} onChange={setTableCaption} />
          </>
        );

      case 'layout-page':
        return (
          <ToggleKnob label="Show sidebar" checked={layoutSidebar} onChange={setLayoutSidebar} />
        );

      case 'split-panel':
        return (
          <>
            <SegmentedKnob
              label="Orientation"
              value={splitOrientation}
              options={['horizontal', 'vertical'] as const}
              onChange={setSplitOrientation}
            />
            <ToggleKnob label="Snap (25/50/75%)" checked={splitSnap} onChange={setSplitSnap} />
            <ToggleKnob label="Disabled" checked={splitDisabled} onChange={setSplitDisabled} />
          </>
        );

      case 'segmented-control':
        return (
          <>
            <SegmentedKnob
              label="Size"
              value={segSize}
              options={['sm', 'md'] as const}
              onChange={setSegSize}
            />
            <ToggleKnob label="Full width" checked={segFullWidth} onChange={setSegFullWidth} />
            <ToggleKnob label="Disabled" checked={segDisabled} onChange={setSegDisabled} />
          </>
        );

      case 'slider':
        return (
          <>
            <ToggleKnob
              label="Show value"
              checked={sliderShowValue}
              onChange={setSliderShowValue}
            />
            <SegmentedKnob
              label="Step"
              value={String(sliderStep)}
              options={['1', '5', '10'] as const}
              onChange={(v) => setSliderStep(Number(v))}
            />
            <ToggleKnob label="Disabled" checked={sliderDisabled} onChange={setSliderDisabled} />
          </>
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

      case 'tooltip':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="tt-content">
                Content
              </label>
              <input
                id="tt-content"
                className="doc-knob__input"
                value={ttContent}
                onChange={(e) => setTtContent(e.target.value)}
              />
            </div>
            <SegmentedKnob
              label="Placement"
              value={ttPlacement}
              options={['top', 'bottom', 'left', 'right'] as const}
              onChange={setTtPlacement}
            />
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="tt-delay">
                Enter delay ({ttEnterDelay} ms)
              </label>
              <input
                id="tt-delay"
                type="range"
                min={0}
                max={600}
                step={50}
                value={ttEnterDelay}
                onChange={(e) => setTtEnterDelay(Number(e.target.value))}
              />
            </div>
            <ToggleKnob label="Disabled" checked={ttDisabled} onChange={setTtDisabled} />
          </>
        );

      case 'empty-state':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="es-heading">
                Heading
              </label>
              <input
                id="es-heading"
                className="doc-knob__input"
                value={esHeading}
                onChange={(e) => setEsHeading(e.target.value)}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="es-desc">
                Description
              </label>
              <input
                id="es-desc"
                className="doc-knob__input"
                value={esDescription}
                onChange={(e) => setEsDescription(e.target.value)}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="es-icon">
                Icon
              </label>
              <select
                id="es-icon"
                className="doc-knob__select"
                value={esIcon}
                onChange={(e) => setEsIcon(e.target.value)}
              >
                <option value="search">search</option>
                <option value="info_circle">info_circle</option>
                <option value="warning_outlined">warning_outlined</option>
                <option value="error_outlined">error_outlined</option>
                <option value="">(variant default / none)</option>
              </select>
            </div>
            <SegmentedKnob
              label="Variant"
              value={esVariant}
              options={['neutral', 'info', 'warning', 'danger'] as const}
              onChange={setEsVariant}
            />
            <ToggleKnob label="Compact" checked={esCompact} onChange={setEsCompact} />
          </>
        );

      case 'image-compare':
        return (
          <>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="ic-pos">
                Position ({Math.round(icPosition)}%)
              </label>
              <input
                id="ic-pos"
                type="range"
                min={0}
                max={100}
                step={1}
                value={icPosition}
                onChange={(e) => setIcPosition(Number(e.target.value))}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="ic-before">
                Before label
              </label>
              <input
                id="ic-before"
                className="doc-knob__input"
                value={icBeforeLabel}
                onChange={(e) => setIcBeforeLabel(e.target.value)}
              />
            </div>
            <div className="doc-knob">
              <label className="doc-knob__label" htmlFor="ic-after">
                After label
              </label>
              <input
                id="ic-after"
                className="doc-knob__input"
                value={icAfterLabel}
                onChange={(e) => setIcAfterLabel(e.target.value)}
              />
            </div>
            <ToggleKnob
              label="Checkerboard"
              checked={icCheckerboard}
              onChange={setIcCheckerboard}
            />
            <ToggleKnob label="Disabled" checked={icDisabled} onChange={setIcDisabled} />
          </>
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
                  onClick={async () => {
                    const ok = await copyText(window.location.href);
                    if (ok) {
                      setShareCopied(true);
                      setTimeout(() => setShareCopied(false), 1500);
                    }
                  }}
                  title="Copy shareable URL with current workbench state"
                >
                  {shareCopied ? 'Link copied ✓' : 'Share'}
                </button>
              </div>
            </div>

            {presets.length > 0 && (
              <div className="doc-presets">
                <span className="doc-presets__label">Presets</span>
                {presets.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className="doc-preset-chip"
                    aria-pressed={activePreset === p.id}
                    onClick={() => {
                      resetSlugDefaults();
                      setActivePreset(p.id);
                      p.apply();
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            <div
              className={canvasClass}
              data-color-scheme={localTheme === 'inherit' ? undefined : localTheme}
              style={
                {
                  ...(localTheme === 'dark'
                    ? { backgroundColor: '#12181d', color: '#f2f7fa' }
                    : localTheme === 'light'
                      ? { backgroundColor: '#ffffff', color: '#1d1d1d' }
                      : {}),
                  ...tokenStyleVars,
                } as CSSProperties
              }
            >
              {renderStage()}
            </div>
          </div>

          <div className="doc-inspector">
            <div className="doc-inspector__head">
              <div className="doc-segmented" role="tablist" aria-label="Inspector tabs">
                <button
                  type="button"
                  role="tab"
                  className="doc-segmented__btn"
                  aria-selected={inspectorTab === 'props'}
                  onClick={() => setInspectorTab('props')}
                >
                  Props
                </button>
                <button
                  type="button"
                  role="tab"
                  className="doc-segmented__btn"
                  aria-selected={inspectorTab === 'tokens'}
                  onClick={() => setInspectorTab('tokens')}
                >
                  CSS Tokens{hasTokenOverrides ? ' •' : ''}
                </button>
              </div>
              <button
                type="button"
                className="doc-segmented__btn"
                onClick={inspectorTab === 'tokens' ? resetTokens : resetCurrent}
                title="Reset"
              >
                Reset
              </button>
            </div>
            <div className="doc-inspector__body">
              {inspectorTab === 'props' ? (
                renderKnobs()
              ) : (
                <>
                  <div className="doc-knob">
                    <label
                      className="doc-knob__label"
                      htmlFor="tok-accent"
                      style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '3px' }}
                    >
                      <span>Accent emphasis</span>
                      <code style={{ fontSize: '0.68rem', color: 'var(--doc-text-muted)' }}>
                        --eds-color-bg-accent-fill-emphasis-default
                      </code>
                    </label>
                    <select
                      id="tok-accent"
                      className="doc-knob__select"
                      value={tokenAccent}
                      onChange={(e) => setTokenAccent(e.target.value)}
                    >
                      <option value="">EDS Default (#206f77)</option>
                      <option value="#243746">Equinor Slate (#243746)</option>
                      <option value="#0084c4">Info Blue (#0084c4)</option>
                      <option value="#207720">Success Green (#207720)</option>
                      <option value="#bc002a">Danger Crimson (#bc002a)</option>
                    </select>
                  </div>

                  <SegmentedKnob
                    label="Border radius (--eds-spacing-border-radius-rounded)"
                    value={(tokenRadius || '4px') as '0px' | '4px' | '12px' | '9999px'}
                    options={['0px', '4px', '12px', '9999px'] as const}
                    onChange={(v) => setTokenRadius(v === '4px' ? '' : v)}
                  />

                  {slug === 'progress' && (
                    <>
                      <div className="doc-knob">
                        <label className="doc-knob__label" htmlFor="tok-star">
                          <span>--fwc-star-progress-color</span>
                        </label>
                        <input
                          id="tok-star"
                          type="color"
                          className="doc-knob__input"
                          value={tokenStarColor || '#ff1243'}
                          onChange={(e) => setTokenStarColor(e.target.value)}
                        />
                      </div>
                      <div className="doc-knob">
                        <label className="doc-knob__label" htmlFor="tok-skel">
                          <span>--fwc-skeleton-fill-color</span>
                        </label>
                        <input
                          id="tok-skel"
                          type="color"
                          className="doc-knob__input"
                          value={tokenSkeletonBg || '#eaeaea'}
                          onChange={(e) => setTokenSkeletonBg(e.target.value)}
                        />
                      </div>
                    </>
                  )}

                  {slug === 'avatar' && (
                    <SegmentedKnob
                      label="--fwc-avatar-size"
                      value={(tokenAvatarSize || '3.5rem') as '2rem' | '3.5rem' | '5rem'}
                      options={['2rem', '3.5rem', '5rem'] as const}
                      onChange={(v) => setTokenAvatarSize(v === '3.5rem' ? '' : v)}
                    />
                  )}

                  {slug === 'selection-controls' && (
                    <SegmentedKnob
                      label="--fwc-checkbox-size"
                      value={(tokenCheckboxSize || '18px') as '14px' | '18px' | '26px'}
                      options={['14px', '18px', '26px'] as const}
                      onChange={(v) => setTokenCheckboxSize(v === '18px' ? '' : v)}
                    />
                  )}

                  {slug === 'badge-chip' && (
                    <SegmentedKnob
                      label="--fwc-chip-size"
                      value={(tokenChipSize || '1.75rem') as '1.25rem' | '1.75rem' | '2.5rem'}
                      options={['1.25rem', '1.75rem', '2.5rem'] as const}
                      onChange={(v) => setTokenChipSize(v === '1.75rem' ? '' : v)}
                    />
                  )}

                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--doc-text-muted)' }}>
                    Overrides cascade directly into Shadow DOM via CSS custom properties.
                  </p>
                </>
              )}
            </div>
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
