import type { ApiSpec } from '../components/ApiReference.tsx';

export type WorkbenchSlug =
  | 'button'
  | 'icon-button'
  | 'selection-controls'
  | 'text-inputs'
  | 'select'
  | 'badge-chip'
  | 'avatar'
  | 'progress'
  | 'utilities'
  | 'list'
  | 'overlays'
  | 'layout-page'
  | 'dates';

export interface ComponentModuleMeta {
  slug: WorkbenchSlug;
  title: string;
  category: string;
  description: string;
  tags: string[];
  webSubpath: string;
  reactSubpath: string;
  a2uiComponent?: string;
  tallStage?: boolean;
  stretchStage?: boolean;
  api: ApiSpec;
}

export const COMPONENT_MODULES: ComponentModuleMeta[] = [
  {
    slug: 'button',
    title: 'Button & LinkButton',
    category: 'Form Controls',
    description:
      'Primary, secondary, and danger action triggers plus semantic anchor links styled with EDS v2 step-9 emphasis and outline tokens.',
    tags: ['fusion-button', 'fusion-link-button'],
    webSubpath: '@equinor/fusion-components-web/button',
    reactSubpath: '@equinor/fusion-components-react/button',
    a2uiComponent: 'Button',
    api: {
      props: [
        {
          prop: 'variant',
          attr: 'variant',
          type: "'contained' | 'outlined' | 'ghost'",
          defaultValue: "'contained'",
          description:
            'Visual emphasis variant (also accepts primary/secondary/danger shorthands).',
        },
        {
          prop: 'color',
          attr: 'color',
          type: "'primary' | 'secondary' | 'danger'",
          defaultValue: "'primary'",
          description: 'EDS v2 semantic palette color.',
        },
        {
          prop: 'size',
          attr: 'size',
          type: "'sm' | 'md' | 'lg'",
          defaultValue: "'md'",
          description: 'Control height and horizontal padding.',
        },
        {
          prop: 'dense',
          attr: 'dense',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Compact 24px toolbar density.',
        },
        {
          prop: 'icon',
          attr: 'icon',
          type: 'string',
          description: 'Optional registered EDS icon name.',
        },
        {
          prop: 'trailingIcon',
          attr: 'trailing-icon',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Render icon after label text.',
        },
        {
          prop: 'disabled',
          attr: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disable interaction and apply disabled EDS styling.',
        },
      ],
      events: [
        {
          event: 'fusion-click',
          reactProp: 'onFusionClick',
          payload: '{ variant, color, originalEvent }',
          description: 'Dispatched when an enabled button is activated.',
        },
      ],
      slots: [
        { slot: 'default', description: 'Button label text (falls back to label property).' },
        { slot: 'icon / trailingIcon', description: 'Custom icon slots on LinkButton.' },
      ],
    },
  },
  {
    slug: 'icon-button',
    title: 'Icon Button & Toggle',
    category: 'Form Controls',
    description:
      'Compact icon-only actions and stateful two-icon toggles with full EDS v2 palette colors, 5 sizes, and optional rounded frames.',
    tags: ['fusion-icon-button', 'fusion-icon-button-toggle'],
    webSubpath: '@equinor/fusion-components-web/icon-button',
    reactSubpath: '@equinor/fusion-components-react/icon-button',
    api: {
      props: [
        {
          prop: 'icon',
          attr: 'icon',
          type: 'string',
          description: 'EDS icon name for <fusion-icon-button>.',
        },
        {
          prop: 'onIcon / offIcon',
          attr: 'on-icon / off-icon',
          type: 'string',
          description: 'Active and inactive icon names on <fusion-icon-button-toggle>.',
        },
        {
          prop: 'color',
          attr: 'color',
          type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'",
          defaultValue: "'primary'",
          description: 'EDS v2 step-9 interactive icon color.',
        },
        {
          prop: 'size',
          attr: 'size',
          type: "'x-small' | 'small' | 'medium' | 'large' | 'x-large'",
          defaultValue: "'medium'",
          description: 'Icon and touch target scale.',
        },
        {
          prop: 'rounded',
          attr: 'rounded',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Render circular surface ring around the icon button.',
        },
        {
          prop: 'on',
          attr: 'on',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Toggle state on <fusion-icon-button-toggle>.',
        },
      ],
      events: [
        {
          event: 'fusion-click',
          reactProp: 'onFusionClick',
          payload: '{ icon }',
          description: 'Fired by <fusion-icon-button> on click.',
        },
        {
          event: 'change',
          reactProp: 'onChange',
          payload: '{ isOn: boolean }',
          description: 'Fired by <fusion-icon-button-toggle> when toggled.',
        },
      ],
    },
  },
  {
    slug: 'selection-controls',
    title: 'Checkbox, Radio & Switch',
    category: 'Form Controls',
    description:
      'Accessible EDS v2 binary and mutually exclusive selection primitives with keyboard navigation and indeterminate support.',
    tags: ['fusion-checkbox', 'fusion-radio', 'fusion-switch'],
    webSubpath: '@equinor/fusion-components-web/checkbox',
    reactSubpath: '@equinor/fusion-components-react/checkbox',
    a2uiComponent: 'CheckBox',
    api: {
      props: [
        {
          prop: 'checked',
          attr: 'checked',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Checked state on Checkbox and Radio.',
        },
        {
          prop: 'indeterminate',
          attr: 'indeterminate',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Mixed state indicator on Checkbox.',
        },
        {
          prop: 'selected',
          attr: 'selected',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Active state on Switch.',
        },
        {
          prop: 'disabled',
          attr: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disable user interaction.',
        },
        {
          prop: 'name',
          attr: 'name',
          type: 'string',
          description: 'Radio group name for automatic mutual exclusion.',
        },
      ],
      events: [
        {
          event: 'fusion-change',
          reactProp: 'onFusionChange',
          payload: '{ checked | selected, value }',
          description: 'Typed change event dispatched on user toggle.',
        },
      ],
    },
  },
  {
    slug: 'text-inputs',
    title: 'Text Input, Area & FormField',
    category: 'Form Controls',
    description:
      'Single-line text fields, multiline text areas, and accessible formfield wrappers with filled/outlined variants, validation errors, and character counters.',
    tags: ['fusion-textinput', 'fusion-textarea', 'fusion-formfield'],
    webSubpath: '@equinor/fusion-components-web/textinput',
    reactSubpath: '@equinor/fusion-components-react/textinput',
    a2uiComponent: 'TextField',
    api: {
      props: [
        {
          prop: 'label',
          attr: 'label',
          type: 'string',
          description: 'Field label displayed above the control.',
        },
        {
          prop: 'value',
          attr: 'value',
          type: 'string',
          defaultValue: "''",
          description: 'Current text value.',
        },
        {
          prop: 'outlined',
          attr: 'outlined',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Use crisp outlined container instead of filled canvas.',
        },
        {
          prop: 'errorMessage',
          attr: 'error-message',
          type: 'string',
          description: 'Validation error message rendered in EDS danger-subtle ink.',
        },
        {
          prop: 'charCounter',
          attr: 'char-counter',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Show live length / maxLength counter.',
        },
        {
          prop: 'maxLength',
          attr: 'max-length',
          type: 'number',
          description: 'Maximum permitted character count.',
        },
        {
          prop: 'rows',
          attr: 'rows',
          type: 'number',
          defaultValue: '3',
          description: 'Visible row height on <fusion-textarea>.',
        },
      ],
      events: [
        {
          event: 'fusion-input',
          reactProp: 'onFusionInput',
          payload: '{ value: string }',
          description: 'Fired continuously as text changes.',
        },
        {
          event: 'fusion-change',
          reactProp: 'onFusionChange',
          payload: '{ value: string }',
          description: 'Fired on commit/blur.',
        },
      ],
    },
  },
  {
    slug: 'select',
    title: 'Select & Searchable Dropdown',
    category: 'Form Controls',
    description:
      'Accessible combobox selection and provider-driven async searchable dropdowns built on @floating-ui/dom.',
    tags: ['fusion-select', 'fusion-searchable-dropdown', 'fusion-searchable-dropdown-provider'],
    webSubpath: '@equinor/fusion-components-web/select',
    reactSubpath: '@equinor/fusion-components-react/select',
    a2uiComponent: 'ChoicePicker',
    tallStage: true,
    api: {
      props: [
        {
          prop: 'label',
          attr: 'label',
          type: 'string',
          description: 'Field label above the trigger.',
        },
        {
          prop: 'value',
          attr: 'value',
          type: 'string',
          description: 'Selected option value or search input text.',
        },
        {
          prop: 'outlined',
          attr: 'outlined',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Render outlined border variant.',
        },
        {
          prop: 'leadingIcon',
          attr: 'leading-icon',
          type: 'string',
          defaultValue: "'search'",
          description: 'Leading EDS icon on <fusion-searchable-dropdown>.',
        },
        {
          prop: 'multiple',
          attr: 'multiple',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Enable multi-select in SearchableDropdown.',
        },
      ],
      events: [
        {
          event: 'change',
          reactProp: 'onChange',
          payload: '{ value, index }',
          description: 'Fired when a <fusion-select> option is chosen.',
        },
        {
          event: 'select',
          reactProp: 'onSelect',
          payload: '{ selected: SearchableDropdownResult }',
          description: 'Fired when a <fusion-searchable-dropdown> item is chosen.',
        },
      ],
    },
  },
  {
    slug: 'badge-chip',
    title: 'Badge & Chip',
    category: 'Display & Feedback',
    description:
      'Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.',
    tags: ['fusion-badge', 'fusion-chip'],
    webSubpath: '@equinor/fusion-components-web/badge',
    reactSubpath: '@equinor/fusion-components-react/badge',
    a2uiComponent: 'Badge',
    api: {
      props: [
        {
          prop: 'tone',
          attr: 'tone',
          type: "'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'",
          defaultValue: "'neutral'",
          description: 'Semantic tone for pill-mode <fusion-badge>.',
        },
        {
          prop: 'emphasis',
          attr: 'emphasis',
          type: "'subtle' | 'strong'",
          defaultValue: "'subtle'",
          description: 'Muted surface vs solid emphasis pill.',
        },
        {
          prop: 'circular',
          attr: 'circular',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Enable circular overlay mode for anchoring to avatars/icons.',
        },
        {
          prop: 'variant',
          attr: 'variant',
          type: "'filled' | 'outlined'",
          defaultValue: "'filled'",
          description: 'Surface variant on <fusion-chip>.',
        },
        {
          prop: 'color',
          attr: 'color',
          type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'",
          defaultValue: "'primary'",
          description: 'EDS v2 color palette on Chip and circular Badge.',
        },
        {
          prop: 'removable',
          attr: 'removable',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Show close button on <fusion-chip>.',
        },
      ],
      events: [
        {
          event: 'fusion-remove',
          reactProp: 'onFusionRemove',
          payload: '{ value: string }',
          description: 'Fired when a removable chip close button is clicked.',
        },
      ],
    },
  },
  {
    slug: 'avatar',
    title: 'Avatar & Picture',
    category: 'Display & Feedback',
    description:
      'Identity avatars with initials, photos, borders, and corner badge slots alongside responsive picture frames.',
    tags: ['fusion-avatar', 'fusion-picture'],
    webSubpath: '@equinor/fusion-components-web/avatar',
    reactSubpath: '@equinor/fusion-components-react/avatar',
    api: {
      props: [
        {
          prop: 'value',
          attr: 'value',
          type: 'string',
          description: 'Initials or character shown when no image src is provided.',
        },
        {
          prop: 'src',
          attr: 'src',
          type: 'string',
          description: 'Image URL for Avatar or Picture.',
        },
        {
          prop: 'color',
          attr: 'color',
          type: "'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'",
          defaultValue: "'primary'",
          description: 'Solid fill or ring border color.',
        },
        {
          prop: 'size',
          attr: 'size',
          type: "'x-small' | 'small' | 'medium' | 'large'",
          defaultValue: "'medium'",
          description: 'Avatar diameter scale.',
        },
        {
          prop: 'border',
          attr: 'border',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Render colored ring border around canvas interior.',
        },
      ],
      slots: [
        {
          slot: 'badge',
          description: 'Anchor a circular <fusion-badge slot="badge"> around the avatar perimeter.',
        },
      ],
    },
  },
  {
    slug: 'progress',
    title: 'Progress & Skeleton',
    category: 'Display & Feedback',
    description:
      'Circular, pulsing dots, and Equinor star progress indicators plus animated skeleton loading placeholders.',
    tags: [
      'fusion-circular-progress',
      'fusion-dots-progress',
      'fusion-star-progress',
      'fusion-skeleton',
    ],
    webSubpath: '@equinor/fusion-components-web/progress-indicator',
    reactSubpath: '@equinor/fusion-components-react/progress-indicator',
    api: {
      props: [
        {
          prop: 'color',
          attr: 'color',
          type: "'primary' | 'neutral' | 'success' | 'warning' | 'danger'",
          defaultValue: "'primary'",
          description: 'EDS v2 step-9 indicator color (Star defaults to Equinor Energy Red).',
        },
        {
          prop: 'size',
          attr: 'size',
          type: "'x-small' | 'small' | 'medium' | 'large' | 'x-large' | number",
          defaultValue: "'medium'",
          description: 'Named scale or pixel size on StarProgress.',
        },
        {
          prop: 'variant',
          attr: 'variant',
          type: "'text' | 'circle' | 'rectangle' | 'square'",
          description: 'Geometry shape on <fusion-skeleton>.',
        },
        {
          prop: 'inactive',
          attr: 'inactive',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Pause shimmer animation on <fusion-skeleton>.',
        },
      ],
      tokens: [
        {
          token: '--fwc-skeleton-fill-color',
          defaultValue: 'var(--eds-color-bg-disabled)',
          description: 'Custom skeleton fill background.',
        },
        {
          token: '--fwc-star-progress-color',
          defaultValue: '#ff1243',
          description: 'Override Equinor Energy Red star fill.',
        },
      ],
    },
  },
  {
    slug: 'utilities',
    title: 'Divider, Ripple & Intersection',
    category: 'Display & Feedback',
    description:
      'Horizontal and vertical dividers, lightweight CSS interaction ripples, and viewport intersection observers.',
    tags: ['fusion-divider', 'fusion-ripple', 'fusion-intersection'],
    webSubpath: '@equinor/fusion-components-web/divider',
    reactSubpath: '@equinor/fusion-components-react/divider',
    a2uiComponent: 'Divider',
    api: {
      props: [
        {
          prop: 'orientation',
          attr: 'orientation',
          type: "'horizontal' | 'vertical'",
          defaultValue: "'horizontal'",
          description: 'Divider axis.',
        },
        {
          prop: 'spacing',
          attr: 'spacing',
          type: "'small' | 'medium' | 'large'",
          defaultValue: "'medium'",
          description: 'Margin around the divider rule.',
        },
        {
          prop: 'variant',
          attr: 'variant',
          type: "'full' | 'list' | 'inset'",
          defaultValue: "'full'",
          description: 'Inset rule style.',
        },
        {
          prop: 'primary',
          attr: 'primary',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Accent tint on <fusion-ripple>.',
        },
      ],
    },
  },
  {
    slug: 'list',
    title: 'List & List Items',
    category: 'Overlays & Lists',
    description:
      'Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.',
    tags: ['fusion-list', 'fusion-list-item', 'fusion-check-list-item', 'fusion-radio-list-item'],
    webSubpath: '@equinor/fusion-components-web/list',
    reactSubpath: '@equinor/fusion-components-react/list',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'activatable',
          attr: 'activatable',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Highlight active selected row.',
        },
        {
          prop: 'multi',
          attr: 'multi',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Allow selecting multiple rows simultaneously.',
        },
        {
          prop: 'twoline',
          attr: 'twoline',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Enable secondary text line slot on list items.',
        },
        {
          prop: 'hasMeta',
          attr: 'has-meta',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Render trailing metadata slot.',
        },
      ],
      events: [
        {
          event: 'selected',
          reactProp: 'onSelected',
          payload: '{ index, diff }',
          description: 'Fired when list selection updates.',
        },
      ],
      slots: [
        { slot: 'graphic', description: 'Leading icon or avatar.' },
        { slot: 'secondary', description: 'Second line text when twoline is enabled.' },
        { slot: 'meta', description: 'Trailing metadata or icon when has-meta is enabled.' },
      ],
    },
  },
  {
    slug: 'overlays',
    title: 'Popover & Menu',
    category: 'Overlays & Lists',
    description:
      'Floating UI anchored popovers and dropdown menus with automatic flip/shift collision handling and zero Popper.js.',
    tags: ['fusion-popover', 'fusion-menu'],
    webSubpath: '@equinor/fusion-components-web/popover',
    reactSubpath: '@equinor/fusion-components-react/popover',
    tallStage: true,
    api: {
      props: [
        {
          prop: 'placement',
          attr: 'placement',
          type: "'top' | 'bottom' | 'left' | 'right' | 'bottom-start'",
          defaultValue: "'bottom'",
          description: 'Floating UI anchor placement.',
        },
        {
          prop: 'show',
          attr: 'show',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Controlled visibility of <fusion-popover>.',
        },
        {
          prop: 'open',
          attr: 'open',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Controlled visibility of <fusion-menu>.',
        },
        {
          prop: 'fullwidth',
          attr: 'fullwidth',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Stretch menu surface width to match container.',
        },
      ],
      slots: [
        {
          slot: 'default',
          description: 'Trigger element on <fusion-popover>; list items on <fusion-menu>.',
        },
        { slot: 'popover', description: 'Floating popover content (hidden cleanly until opened).' },
      ],
    },
  },
  {
    slug: 'layout-page',
    title: 'Layout & Page',
    category: 'Fusion Domain',
    description:
      'Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.',
    tags: ['fusion-layout', 'fusion-page', 'fusion-page-header'],
    webSubpath: '@equinor/fusion-components-web/layout',
    reactSubpath: '@equinor/fusion-components-react/layout',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'sidebar',
          attr: 'sidebar',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Show the left sidebar column on <fusion-layout>.',
        },
        {
          prop: 'title',
          attr: 'title',
          type: 'string',
          description: 'Primary page title on <fusion-page-header>.',
        },
        {
          prop: 'subtitle',
          attr: 'subtitle',
          type: 'string',
          description: 'Secondary description on <fusion-page-header>.',
        },
      ],
      slots: [
        { slot: 'sidebar / content', description: 'Named layout regions on <fusion-layout>.' },
        { slot: 'header / main / footer', description: 'Named page regions on <fusion-page>.' },
      ],
    },
  },
  {
    slug: 'dates',
    title: 'Date & DateRange',
    category: 'Fusion Domain',
    description:
      'Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.',
    tags: ['fusion-datetime', 'fusion-daterange'],
    webSubpath: '@equinor/fusion-components-web/date',
    reactSubpath: '@equinor/fusion-components-react/date',
    api: {
      props: [
        {
          prop: 'date',
          attr: 'date',
          type: 'string | Date',
          description: 'ISO timestamp or Date rendered by <fusion-datetime>.',
        },
        {
          prop: 'from / to',
          attr: 'from / to',
          type: 'string | Date',
          description: 'Start and end timestamps for <fusion-daterange>.',
        },
        {
          prop: 'variant',
          attr: 'variant',
          type: "'default' | 'distance' | 'relative'",
          defaultValue: "'default'",
          description: 'Range formatting mode.',
        },
        {
          prop: 'format',
          attr: 'format',
          type: 'string',
          description: 'Custom display format pattern.',
        },
      ],
    },
  },
];

export const MODULE_BY_SLUG = new Map<WorkbenchSlug, ComponentModuleMeta>(
  COMPONENT_MODULES.map((m) => [m.slug, m]),
);
