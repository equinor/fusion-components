import type { ApiSpec } from '../components/ApiReference.tsx';

export type WorkbenchSlug =
  | 'button'
  | 'icon-button'
  | 'selection-controls'
  | 'text-inputs'
  | 'select'
  | 'segmented-control'
  | 'slider'
  | 'typography'
  | 'banner'
  | 'card'
  | 'table'
  | 'badge-chip'
  | 'avatar'
  | 'progress'
  | 'utilities'
  | 'empty-state'
  | 'image-compare'
  | 'list'
  | 'overlays'
  | 'tooltip'
  | 'dialog'
  | 'side-sheet'
  | 'split-panel'
  | 'tabs'
  | 'stepper'
  | 'context-selector'
  | 'filter'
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
    tags: ['fwc-button', 'fwc-link-button'],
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
    tags: ['fwc-icon-button', 'fwc-icon-button-toggle'],
    webSubpath: '@equinor/fusion-components-web/icon-button',
    reactSubpath: '@equinor/fusion-components-react/icon-button',
    api: {
      props: [
        {
          prop: 'icon',
          attr: 'icon',
          type: 'string',
          description: 'EDS icon name for <fwc-icon-button>.',
        },
        {
          prop: 'onIcon / offIcon',
          attr: 'on-icon / off-icon',
          type: 'string',
          description: 'Active and inactive icon names on <fwc-icon-button-toggle>.',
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
          description: 'Toggle state on <fwc-icon-button-toggle>.',
        },
      ],
      events: [
        {
          event: 'fusion-click',
          reactProp: 'onFusionClick',
          payload: '{ icon }',
          description: 'Fired by <fwc-icon-button> on click.',
        },
        {
          event: 'change',
          reactProp: 'onChange',
          payload: '{ isOn: boolean }',
          description: 'Fired by <fwc-icon-button-toggle> when toggled.',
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
    tags: ['fwc-checkbox', 'fwc-radio', 'fwc-switch'],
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
    tags: ['fwc-textinput', 'fwc-textarea', 'fwc-formfield'],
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
          description: 'Visible row height on <fwc-textarea>.',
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
    tags: ['fwc-select', 'fwc-searchable-dropdown', 'fwc-searchable-dropdown-provider'],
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
          description: 'Leading EDS icon on <fwc-searchable-dropdown>.',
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
          description: 'Fired when a <fwc-select> option is chosen.',
        },
        {
          event: 'select',
          reactProp: 'onSelect',
          payload: '{ selected: SearchableDropdownResult }',
          description: 'Fired when a <fwc-searchable-dropdown> item is chosen.',
        },
      ],
    },
  },
  {
    slug: 'typography',
    title: 'Typography',
    category: 'Display & Feedback',
    description:
      'EDS v2 typography scale covering headings, ingress, body variants, captions, overlines, semantic colors, and line clamping.',
    tags: ['fwc-typography'],
    webSubpath: '@equinor/fusion-components-web/typography',
    reactSubpath: '@equinor/fusion-components-react/typography',
    a2uiComponent: 'Text',
    api: {
      props: [
        {
          prop: 'variant',
          attr: 'variant',
          type: "'h1'–'h6' | 'ingress' | 'body_short' | 'body_long' | 'caption' | 'overline' | 'meta' | '*_bold' | '*_italic' | '*_link'",
          defaultValue: "'body_short'",
          description: 'EDS v2 typographic preset.',
        },
        {
          prop: 'as',
          attr: 'as',
          type: "'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'",
          description: 'Optional semantic HTML element override.',
        },
        {
          prop: 'tone / color',
          attr: 'tone / color',
          type: "'default' | 'strong' | 'subtle' | 'primary' | 'accent' | 'danger' | 'warning' | 'success' | 'disabled'",
          defaultValue: "'default'",
          description: 'EDS v2 semantic ink color.',
        },
        {
          prop: 'bold / italic',
          attr: 'bold / italic',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Force bold weight or italic style.',
        },
        {
          prop: 'lines',
          attr: 'lines',
          type: 'number',
          description: 'Clamp text to a maximum number of lines with ellipsis.',
        },
        {
          prop: 'noWrap / nowrap',
          attr: 'no-wrap / nowrap',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Single-line truncation with ellipsis.',
        },
      ],
      slots: [
        { slot: 'default', description: 'Text content rendered inside the semantic element.' },
      ],
    },
  },
  {
    slug: 'banner',
    title: 'Banner',
    category: 'Display & Feedback',
    description:
      'Accessible status and alert banners with EDS v2 semantic surfaces, default per-tone icons, actions slot, and optional dismiss control.',
    tags: ['fwc-banner'],
    webSubpath: '@equinor/fusion-components-web/banner',
    reactSubpath: '@equinor/fusion-components-react/banner',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'tone / variant',
          attr: 'tone / variant',
          type: "'info' | 'warning' | 'danger' | 'success' | 'neutral'",
          defaultValue: "'info'",
          description: 'Semantic tone controlling surface, border, icon, and ARIA role.',
        },
        {
          prop: 'icon',
          attr: 'icon',
          type: 'string',
          description: 'Optional EDS icon name override (auto-defaults per tone).',
        },
        {
          prop: 'message',
          attr: 'message',
          type: 'string',
          description: 'Fallback message text when no default slot content is supplied.',
        },
        {
          prop: 'dismissible',
          attr: 'dismissible',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Render a dismiss icon button.',
        },
      ],
      events: [
        {
          event: 'close / fusion-close',
          reactProp: 'onClose / onFusionClose',
          payload: '{ tone }',
          description: 'Fired when the dismiss button is clicked.',
        },
      ],
      slots: [
        { slot: 'icon', description: 'Custom leading icon (Banner.Icon in React).' },
        { slot: 'default', description: 'Banner message content (Banner.Message in React).' },
        { slot: 'actions', description: 'Trailing action buttons (Banner.Actions in React).' },
      ],
    },
  },
  {
    slug: 'card',
    title: 'Card',
    category: 'Display & Feedback',
    description:
      'Structured EDS v2 surface container with semantic variants, elevation levels, inset padding, interactive keyboard/hover affordance, and header/media/actions slots.',
    tags: ['fwc-card'],
    webSubpath: '@equinor/fusion-components-web/card',
    reactSubpath: '@equinor/fusion-components-react/card',
    a2uiComponent: 'Card',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'variant',
          attr: 'variant',
          type: "'default' | 'info' | 'warning' | 'danger' | 'success'",
          defaultValue: "'default'",
          description: 'EDS v2 surface and border palette.',
        },
        {
          prop: 'elevation',
          attr: 'elevation',
          type: "'none' | 'raised' | 'overlay'",
          defaultValue: "'none'",
          description: 'Surface shadow elevation level.',
        },
        {
          prop: 'padding',
          attr: 'padding',
          type: "'none' | 'sm' | 'md' | 'lg'",
          defaultValue: "'md'",
          description: 'Internal inset padding scale.',
        },
        {
          prop: 'interactive / clickable',
          attr: 'interactive / clickable',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Enable hover border highlight, focus ring, and Enter/Space activation.',
        },
        {
          prop: 'heading / subheading',
          attr: 'heading / subheading',
          type: 'string',
          description: 'Built-in header title and subtitle when slot="header" is omitted.',
        },
      ],
      events: [
        {
          event: 'fusion-click',
          reactProp: 'onFusionClick',
          payload: '{ variant, originalEvent }',
          description: 'Fired when an interactive card is clicked or activated via keyboard.',
        },
      ],
      slots: [
        { slot: 'media', description: 'Full-bleed top media region (Card.Media).' },
        { slot: 'header', description: 'Header row (Card.Header / Card.HeaderTitle).' },
        { slot: 'default', description: 'Body content (Card.Content).' },
        { slot: 'actions', description: 'Footer actions row (Card.Actions).' },
      ],
    },
  },
  {
    slug: 'badge-chip',
    title: 'Badge & Chip',
    category: 'Display & Feedback',
    description:
      'Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.',
    tags: ['fwc-badge', 'fwc-chip'],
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
          description: 'Semantic tone for pill-mode <fwc-badge>.',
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
          description: 'Surface variant on <fwc-chip>.',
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
          description: 'Show close button on <fwc-chip>.',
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
    tags: ['fwc-avatar', 'fwc-picture'],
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
          description: 'Anchor a circular <fwc-badge slot="badge"> around the avatar perimeter.',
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
    tags: ['fwc-circular-progress', 'fwc-dots-progress', 'fwc-star-progress', 'fwc-skeleton'],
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
          description: 'Geometry shape on <fwc-skeleton>.',
        },
        {
          prop: 'inactive',
          attr: 'inactive',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Pause shimmer animation on <fwc-skeleton>.',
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
    tags: ['fwc-divider', 'fwc-ripple', 'fwc-intersection'],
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
          description: 'Accent tint on <fwc-ripple>.',
        },
      ],
    },
  },
  {
    slug: 'empty-state',
    title: 'EmptyState',
    category: 'Display & Feedback',
    description:
      'Structured zero-results, empty workspace, and error state card with EDS v2 Light/Dark surface tokens, semantic icon tints, compact mode, and flexible slots.',
    tags: ['fwc-empty-state'],
    webSubpath: '@equinor/fusion-components-web/empty-state',
    reactSubpath: '@equinor/fusion-components-react/empty-state',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'heading',
          attr: 'heading',
          type: 'string',
          defaultValue: "''",
          description: 'Primary empty-state title.',
        },
        {
          prop: 'description',
          attr: 'description',
          type: 'string',
          defaultValue: "''",
          description: 'Secondary explanatory message.',
        },
        {
          prop: 'icon',
          attr: 'icon',
          type: 'string',
          description: 'Optional EDS icon name rendered inside <fwc-icon>.',
        },
        {
          prop: 'variant',
          attr: 'variant',
          type: "'neutral' | 'info' | 'warning' | 'danger'",
          defaultValue: "'neutral'",
          description: 'Semantic border and icon medallion tint.',
        },
        {
          prop: 'compact',
          attr: 'compact',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Tighter padding, spacing, and medallion scale for inline panels.',
        },
      ],
      slots: [
        { slot: 'icon', description: 'Custom leading icon or illustration.' },
        { slot: '(default)', description: 'Optional extra body copy below description.' },
        { slot: 'actions', description: 'Buttons or links row rendered below the message.' },
      ],
    },
  },
  {
    slug: 'image-compare',
    title: 'ImageCompare',
    category: 'Display & Feedback',
    description:
      'Interactive before/after visual comparison curtain with Pointer Events dragging, keyboard slider navigation, optional transparency checkerboard, and property or slot content.',
    tags: ['fwc-image-compare'],
    webSubpath: '@equinor/fusion-components-web/image-compare',
    reactSubpath: '@equinor/fusion-components-react/image-compare',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'beforeSrc / afterSrc',
          attr: 'before-src / after-src',
          type: 'string',
          description: 'Image URLs for left and right comparison layers (when slots are unused).',
        },
        {
          prop: 'beforeAlt / afterAlt',
          attr: 'before-alt / after-alt',
          type: 'string',
          defaultValue: "'Before' / 'After'",
          description: 'Accessible image alt text for beforeSrc / afterSrc.',
        },
        {
          prop: 'beforeLabel / afterLabel',
          attr: 'before-label / after-label',
          type: 'string',
          defaultValue: "'Before' / 'After'",
          description: 'Corner badge labels overlaid on top-left and top-right corners.',
        },
        {
          prop: 'position',
          attr: 'position',
          type: 'number',
          defaultValue: '50',
          description: 'Curtain split percentage from 0 to 100.',
        },
        {
          prop: 'checkerboard',
          attr: 'checkerboard',
          type: 'boolean',
          defaultValue: 'true',
          description: 'Displays a subtle EDS neutral transparency grid behind images.',
        },
        {
          prop: 'disabled',
          attr: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disables pointer dragging and keyboard stepping.',
        },
      ],
      events: [
        {
          event: 'change',
          reactProp: 'onChange',
          payload: '{ position: number }',
          description: 'Dispatched whenever the user drags or keyboard-steps the divider.',
        },
      ],
      slots: [
        { slot: 'before', description: 'Custom visual content for the left layer.' },
        { slot: 'after', description: 'Custom visual content for the right layer.' },
      ],
    },
  },
  {
    slug: 'list',
    title: 'List & List Items',
    category: 'Overlays & Lists',
    description:
      'Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.',
    tags: ['fwc-list', 'fwc-list-item', 'fwc-check-list-item', 'fwc-radio-list-item'],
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
    tags: ['fwc-popover', 'fwc-menu'],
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
          description: 'Controlled visibility of <fwc-popover>.',
        },
        {
          prop: 'open',
          attr: 'open',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Controlled visibility of <fwc-menu>.',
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
          description: 'Trigger element on <fwc-popover>; list items on <fwc-menu>.',
        },
        { slot: 'popover', description: 'Floating popover content (hidden cleanly until opened).' },
      ],
    },
  },
  {
    slug: 'tooltip',
    title: 'Tooltip',
    category: 'Overlays & Lists',
    description:
      'Accessible hover and keyboard focus tooltip powered by Floating UI (offset, flip, shift, arrow) with high-contrast EDS v2 Light/Dark tokens and zero native browser title tooltips.',
    tags: ['fwc-tooltip'],
    webSubpath: '@equinor/fusion-components-web/tooltip',
    reactSubpath: '@equinor/fusion-components-react/tooltip',
    api: {
      props: [
        {
          prop: 'content',
          attr: 'content',
          type: 'string',
          defaultValue: "''",
          description: 'Primary tooltip text.',
        },
        {
          prop: 'title',
          attr: 'title',
          type: 'string',
          defaultValue: "''",
          description:
            'Fallback tooltip text (strips native title DOM attribute to prevent duplicate OS tooltips).',
        },
        {
          prop: 'placement',
          attr: 'placement',
          type: "'top' | 'bottom' | 'left' | 'right'",
          defaultValue: "'top'",
          description: 'Preferred Floating UI side with automatic flip/shift.',
        },
        {
          prop: 'enterDelay',
          attr: 'enter-delay',
          type: 'number',
          defaultValue: '250',
          description: 'Hover open delay in milliseconds.',
        },
        {
          prop: 'disabled',
          attr: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disables opening on hover or focus.',
        },
        {
          prop: 'open',
          attr: 'open',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Reflected open state.',
        },
      ],
      events: [
        {
          event: 'toggle',
          reactProp: 'onToggle',
          payload: '{ open: boolean }',
          description: 'Dispatched when user interaction opens or dismisses the tooltip.',
        },
      ],
      slots: [
        { slot: '(default)', description: 'Trigger element wrapped by the tooltip.' },
        { slot: 'content', description: 'Optional rich tooltip content.' },
      ],
    },
  },
  {
    slug: 'dialog',
    title: 'Dialog',
    category: 'Overlays & Lists',
    description:
      'Native HTML <dialog> modal with comfortable responsive sizing (sm/md/lg/full), Escape & backdrop dismissal, EDS v2 Light/Dark tokens, and compound React helpers.',
    tags: ['fwc-dialog'],
    webSubpath: '@equinor/fusion-components-web/dialog',
    reactSubpath: '@equinor/fusion-components-react/dialog',
    api: {
      props: [
        {
          prop: 'open',
          attr: 'open',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Controls whether the modal dialog is open.',
        },
        {
          prop: 'size',
          attr: 'size',
          type: "'sm' | 'md' | 'lg' | 'full'",
          defaultValue: "'md'",
          description:
            'Responsive width preset (sm: 420px, md: 560px, lg: 780px, full: calc(100vw - 3rem)).',
        },
        {
          prop: 'dismissible / isDismissable',
          attr: 'dismissible / is-dismissable',
          type: 'boolean',
          defaultValue: 'true',
          description: 'Allows closing via backdrop click and Escape key.',
        },
        {
          prop: 'closable / showClose',
          attr: 'closable / show-close',
          type: 'boolean',
          defaultValue: 'true',
          description: 'Renders the built-in top-right close icon button.',
        },
        {
          prop: 'heading',
          attr: 'heading',
          type: 'string',
          defaultValue: 'undefined',
          description: 'Heading text shown when slot="header" is not provided.',
        },
      ],
      events: [
        {
          event: 'close / fusion-close',
          reactProp: 'onClose / onFusionClose',
          payload: "{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }",
          description: 'Emitted whenever the dialog closes.',
        },
        {
          event: 'cancel',
          reactProp: 'onCancel',
          payload: 'void',
          description: 'Cancelable event dispatched before Escape dismissal.',
        },
      ],
      slots: [
        { slot: 'header', description: 'Custom header content (or Dialog.Header / Dialog.Title).' },
        { slot: '(default)', description: 'Scrollable main dialog body content.' },
        { slot: 'actions', description: 'Right-aligned footer action buttons (Dialog.Actions).' },
      ],
      tokens: [
        {
          token: '--fwc-dialog-width',
          defaultValue: 'min(560px, calc(100vw - 2rem))',
          description: 'Override dialog panel width.',
        },
        {
          token: '--fwc-dialog-max-width',
          defaultValue: 'calc(100vw - 2rem)',
          description: 'Maximum dialog panel width.',
        },
        {
          token: '--fwc-dialog-backdrop',
          defaultValue: 'rgba(0, 0, 0, 0.48)',
          description: 'Native ::backdrop scrim color.',
        },
      ],
    },
  },
  {
    slug: 'side-sheet',
    title: 'SideSheet',
    category: 'Overlays & Lists',
    description:
      'Slide-over right-anchored panel ported from @equinor/fusion-react-side-sheet with native Pointer Events drag resizing, fullscreen toggle, portal header offset, and full EDS v2 Light/Dark support.',
    tags: ['fwc-side-sheet'],
    webSubpath: '@equinor/fusion-components-web/side-sheet',
    reactSubpath: '@equinor/fusion-components-react/side-sheet',
    api: {
      props: [
        {
          prop: 'open / isOpen',
          attr: 'open / is-open',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Controls visibility of the side sheet.',
        },
        {
          prop: 'dismissible / isDismissable',
          attr: 'dismissible / is-dismissable',
          type: 'boolean',
          defaultValue: 'true',
          description: 'Allows closing via scrim click and Escape key.',
        },
        {
          prop: 'modal',
          attr: 'modal',
          type: 'boolean',
          defaultValue: 'true',
          description: 'Renders backdrop scrim behind the side sheet when true.',
        },
        {
          prop: 'minWidth',
          attr: 'min-width',
          type: 'number',
          defaultValue: '480',
          description: 'Minimum panel width in pixels.',
        },
        {
          prop: 'width / maxWidth',
          attr: 'width / max-width',
          type: 'number',
          defaultValue: 'minWidth / viewport',
          description: 'Optional initial width and upper resize bound in pixels.',
        },
        {
          prop: 'enableFullscreen',
          attr: 'enable-fullscreen',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Shows the built-in fullscreen toggle button in the header.',
        },
        {
          prop: 'animated (React: animate)',
          attr: 'animate',
          type: 'boolean',
          defaultValue: 'true',
          description: 'Enables slide-in and scrim fade animations.',
        },
        {
          prop: 'heading / subHeading / indicatorColor',
          attr: 'heading / sub-heading / indicator-color',
          type: 'string',
          defaultValue: 'undefined',
          description: 'Convenience header title, subtitle, and indicator accent bar color.',
        },
      ],
      events: [
        {
          event: 'close / fusion-close',
          reactProp: 'onClose / onFusionClose',
          payload: "{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }",
          description: 'Emitted when the side sheet closes.',
        },
        {
          event: 'resize / fusion-resize',
          reactProp: 'onResize / onFusionResize',
          payload: '{ width: number }',
          description: 'Emitted when left-edge pointer or keyboard resizing completes.',
        },
      ],
      slots: [
        { slot: 'indicator', description: 'Vertical colored accent bar (SideSheet.Indicator).' },
        { slot: 'title', description: 'Header title (SideSheet.Title).' },
        { slot: 'subtitle', description: 'Header subtitle (SideSheet.SubTitle).' },
        {
          slot: 'actions',
          description: 'Header actions left of fullscreen/close (SideSheet.Actions).',
        },
        { slot: '(default)', description: 'Scrollable content body (SideSheet.Content).' },
      ],
      tokens: [
        {
          token: '--fwc-side-sheet-top',
          defaultValue: 'var(--header-height, 0px)',
          description: 'Top offset below a Fusion Portal header.',
        },
        {
          token: '--fwc-side-sheet-backdrop',
          defaultValue: 'rgba(0, 0, 0, 0.48)',
          description: 'Backdrop scrim color in modal mode.',
        },
      ],
    },
  },
  {
    slug: 'tabs',
    title: 'Tabs',
    category: 'Overlays & Lists',
    description:
      'Accessible EDS v2 tabs (<fwc-tabs>, <fwc-tab>, <fwc-tab-panel>) supporting left/right alignment, scrollable strips, fullWidth/minWidth variants, WAI-ARIA keyboard navigation, optional URL query-param sync, and React TabProvider / useActiveTab.',
    tags: ['fwc-tabs', 'fwc-tab', 'fwc-tab-panel'],
    webSubpath: '@equinor/fusion-components-web/tabs',
    reactSubpath: '@equinor/fusion-components-react/tabs',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'activeIndex',
          attr: 'active-index',
          type: 'number',
          defaultValue: '0',
          description: 'Zero-based index of the currently active tab.',
        },
        {
          prop: 'activeTab',
          attr: 'active-tab',
          type: 'string | number',
          description: 'Active tab key or numeric index.',
        },
        {
          prop: 'variant',
          attr: 'variant',
          type: "'default' | 'fullWidth' | 'minWidth'",
          defaultValue: "'default'",
          description: 'Tab strip width distribution mode.',
        },
        {
          prop: 'scrollable',
          attr: 'scrollable',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Allow horizontal scrolling when tabs overflow.',
        },
        {
          prop: 'displayLine',
          attr: 'display-line',
          type: 'boolean',
          defaultValue: 'true',
          description: 'Display bottom divider line beneath the tab strip.',
        },
        {
          prop: 'panelHeight',
          attr: 'panel-height',
          type: 'string',
          description: 'Optional fixed CSS height enabling vertical scrolling on tab panels.',
        },
        {
          prop: 'urlParam',
          attr: 'url-param',
          type: 'string',
          description: 'Optional URL query parameter name to sync active tab state.',
        },
      ],
      events: [
        {
          event: 'change',
          reactProp: 'onChange',
          payload: '{ index: number; tabKey?: string }',
          description: 'Dispatched when the active tab changes.',
        },
      ],
      slots: [
        { slot: 'tab', description: 'Left-aligned <fwc-tab> triggers (assigned automatically).' },
        {
          slot: 'tab-right',
          description: 'Right-aligned <fwc-tab align="right"> triggers (assigned automatically).',
        },
        { slot: 'panel', description: '<fwc-tab-panel> content panels (assigned automatically).' },
      ],
    },
  },
  {
    slug: 'stepper',
    title: 'Stepper',
    category: 'Overlays & Lists',
    description:
      'Multi-step workflow stepper (<fwc-stepper>, <fwc-step>) ported from @equinor/fusion-react-stepper with controlled/uncontrolled navigation, forceOrder sequential enforcement, horizontal and vertical layouts, custom step badges, and EDS v2 Light/Dark styling.',
    tags: ['fwc-stepper', 'fwc-step'],
    webSubpath: '@equinor/fusion-components-web/stepper',
    reactSubpath: '@equinor/fusion-components-react/stepper',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'stepKey',
          attr: 'step-key',
          type: 'string',
          description: 'Controlled active step key.',
        },
        {
          prop: 'initialStepKey',
          attr: 'initial-step-key',
          type: 'string',
          description: 'Initial active step key for uncontrolled usage.',
        },
        {
          prop: 'forceOrder',
          attr: 'force-order',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disable direct step clicks and auto-complete prior steps.',
        },
        {
          prop: 'hideNavButtons',
          attr: 'hide-nav-buttons',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Hide built-in Previous and Next navigation buttons.',
        },
        {
          prop: 'verticalSteps',
          attr: 'vertical-steps',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Render step indicators vertically beside the content pane.',
        },
        {
          prop: 'horizontalTitle',
          attr: 'horizontal-title',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Place each step title inline beside its badge in horizontal layout.',
        },
        {
          prop: 'divider',
          attr: 'divider',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Render a border divider between the step bar and step content.',
        },
      ],
      events: [
        {
          event: 'change',
          reactProp: 'onChange',
          payload: '{ stepKey: string; allSteps: StepKey[] }',
          description: 'Dispatched when the active step changes.',
        },
      ],
      slots: [
        { slot: 'default', description: '<fwc-step> elements defining each step and its content.' },
        { slot: 'badge', description: 'Optional custom badge slot on <fwc-step>.' },
      ],
    },
  },
  {
    slug: 'context-selector',
    title: 'ContextSelector',
    category: 'Fusion Domain',
    description:
      'Fusion context picker combining a compact selected-context preview trigger, clear action (ctx-selector-clear), and async searchable dropdown styled with EDS v2 Light/Dark tokens.',
    tags: ['fwc-context-selector', 'fwc-searchable-dropdown-provider'],
    webSubpath: '@equinor/fusion-components-web/context-selector',
    reactSubpath: '@equinor/fusion-components-react/context-selector',
    tallStage: true,
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'previewItem',
          attr: '(property)',
          type: 'ContextResultItem | undefined',
          description: 'Currently active context item displayed in the preview trigger.',
        },
        {
          prop: 'resolver',
          attr: '(property)',
          type: 'ContextResolver | undefined',
          description:
            'Async/sync resolver (alternatively supplied via ancestor ContextProvider / <fwc-searchable-dropdown-provider>).',
        },
        {
          prop: 'placeholder',
          attr: 'placeholder',
          type: 'string',
          defaultValue: "'Search context...'",
          description: 'Placeholder text displayed in the search input when open.',
        },
        {
          prop: 'variant',
          attr: 'variant',
          type: "'header' | 'page' | 'page-outlined' | 'page-dense'",
          defaultValue: "'header'",
          description: 'Visual style forwarded to the inner <fwc-searchable-dropdown>.',
        },
        {
          prop: 'disabled',
          attr: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disables opening and clearing the context selector.',
        },
      ],
      events: [
        {
          event: 'select',
          reactProp: 'onSelect',
          payload: '{ selected: ContextResult }',
          description: 'Dispatched when a user selects a context item from the dropdown.',
        },
        {
          event: 'ctx-selector-clear',
          reactProp: 'onClearContext',
          payload: '{ date?: number }',
          description:
            'Dispatched when the active context is cleared via the clear button or clear().',
        },
        {
          event: 'dropdownClosed',
          reactProp: 'onDropdownClosed',
          payload: '{ date: number }',
          description: 'Dispatched when the inner searchable dropdown closes.',
        },
      ],
    },
  },
  {
    slug: 'filter',
    title: 'Filter',
    category: 'Fusion Domain',
    description:
      'Modernized multi-facet React filter suite (FilterProvider, FilterPanel, CheckboxFilter, SearchFilter, SelectionChips, ClearFilterButton, and hooks) built on Fusion Web Components and EDS v2 tokens.',
    tags: ['fwc-textinput', 'fwc-checkbox', 'fwc-chip', 'fwc-button'],
    webSubpath: '@equinor/fusion-components-web/checkbox',
    reactSubpath: '@equinor/fusion-components-react/filter',
    tallStage: true,
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'data',
          attr: '(FilterProvider)',
          type: 'TData[]',
          description: 'Source dataset managed by FilterProvider.',
        },
        {
          prop: 'initialSelection',
          attr: '(FilterProvider)',
          type: 'Partial<Record<string, unknown>>',
          description: 'Optional initial active selections keyed by filterKey.',
        },
        {
          prop: 'showBar / showFilters / showSelection / showSelector',
          attr: '(FilterPanel)',
          type: 'boolean',
          defaultValue: 'true / true / true / false',
          description:
            'Controls visibility of the toolbar, facet panel, active selection chips, and facet visibility popover.',
        },
        {
          prop: 'filterKey / title / selector / enableAll',
          attr: '(CheckboxFilter)',
          type: 'string / string / keyof TData | fn / boolean',
          description:
            'Configures a multi-select facet group with cross-filtered counts and optional Select all checkbox.',
        },
      ],
      events: [
        {
          event: 'useFilterData({ exclude })',
          reactProp: 'Hook',
          payload: 'TData[]',
          description: 'Returns the live filtered dataset (optionally excluding specified facets).',
        },
        {
          event: 'useClearFilter()',
          reactProp: 'Hook',
          payload: '{ clear, hasChanges, changed }',
          description: 'Clears all active selections and reports active filter state.',
        },
      ],
    },
  },
  {
    slug: 'layout-page',
    title: 'Layout & Page',
    category: 'Fusion Domain',
    description:
      'Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.',
    tags: ['fwc-layout', 'fwc-page', 'fwc-page-header'],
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
          description: 'Show the left sidebar column on <fwc-layout>.',
        },
        {
          prop: 'title',
          attr: 'title',
          type: 'string',
          description: 'Primary page title on <fwc-page-header>.',
        },
        {
          prop: 'subtitle',
          attr: 'subtitle',
          type: 'string',
          description: 'Secondary description on <fwc-page-header>.',
        },
      ],
      slots: [
        { slot: 'sidebar / content', description: 'Named layout regions on <fwc-layout>.' },
        { slot: 'header / main / footer', description: 'Named page regions on <fwc-page>.' },
      ],
    },
  },
  {
    slug: 'dates',
    title: 'Date & DateRange',
    category: 'Fusion Domain',
    description:
      'Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.',
    tags: ['fwc-datetime', 'fwc-daterange'],
    webSubpath: '@equinor/fusion-components-web/date',
    reactSubpath: '@equinor/fusion-components-react/date',
    api: {
      props: [
        {
          prop: 'date',
          attr: 'date',
          type: 'string | Date',
          description: 'ISO timestamp or Date rendered by <fwc-datetime>.',
        },
        {
          prop: 'from / to',
          attr: 'from / to',
          type: 'string | Date',
          description: 'Start and end timestamps for <fwc-daterange>.',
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
  {
    slug: 'table',
    title: 'Table',
    category: 'Display & Feedback',
    description:
      'Lightweight Lit 3 + EDS v2 structured table family with CSS table layout alignment, sticky headers, striping, dense mode, and keyboard-accessible column sorting.',
    tags: [
      'fwc-table',
      'fwc-table-head',
      'fwc-table-body',
      'fwc-table-row',
      'fwc-table-header-cell',
      'fwc-table-cell',
    ],
    webSubpath: '@equinor/fusion-components-web/table',
    reactSubpath: '@equinor/fusion-components-react/table',
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'dense',
          attr: 'dense',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Reduces cell padding and typography size for compact tables.',
        },
        {
          prop: 'striped',
          attr: 'striped',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Applies subtle EDS v2 neutral canvas striping to even body rows.',
        },
        {
          prop: 'stickyHeader',
          attr: 'sticky-header',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Pins header cells to the top of the table scroll container.',
        },
        {
          prop: 'bordered',
          attr: 'bordered',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Renders subtle vertical column dividers between cells.',
        },
        {
          prop: 'caption',
          attr: 'caption',
          type: 'string',
          description: 'Visible accessible table caption wired via aria-labelledby.',
        },
        {
          prop: 'sortable',
          attr: 'sortable',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Enables interactive sort button and aria-sort on <fwc-table-header-cell>.',
        },
        {
          prop: 'sortDirection',
          attr: 'sort-direction',
          type: "'none' | 'ascending' | 'descending'",
          defaultValue: "'none'",
          description: 'Active sort state reflected to aria-sort on <fwc-table-header-cell>.',
        },
        {
          prop: 'align',
          attr: 'align',
          type: "'left' | 'center' | 'right'",
          defaultValue: "'left'",
          description: 'Horizontal text alignment on header and body cells.',
        },
        {
          prop: 'numeric',
          attr: 'numeric',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Enables tabular-nums formatting on <fwc-table-cell>.',
        },
        {
          prop: 'selected / interactive',
          attr: 'selected / interactive',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Row highlight (aria-selected) and hover cursor states on <fwc-table-row>.',
        },
      ],
      events: [
        {
          event: 'sort',
          reactProp: 'onSort',
          payload: "{ column: string; direction: 'ascending' | 'descending' }",
          description:
            'Emitted by sortable <fwc-table-header-cell> on click, Enter, or Space (bubbles and composed).',
        },
      ],
    },
  },
  {
    slug: 'split-panel',
    title: 'SplitPanel',
    category: 'Overlays & Lists',
    description:
      'Resizable two-pane layout supporting horizontal and vertical orientations, percentage or pixel sizing, snap points, iframe drag shield, and keyboard navigation.',
    tags: ['fwc-split-panel'],
    webSubpath: '@equinor/fusion-components-web/split-panel',
    reactSubpath: '@equinor/fusion-components-react/split-panel',
    tallStage: true,
    stretchStage: true,
    api: {
      props: [
        {
          prop: 'orientation',
          attr: 'orientation',
          type: "'horizontal' | 'vertical'",
          defaultValue: "'horizontal'",
          description: 'Layout axis separating start and end panes.',
        },
        {
          prop: 'position',
          attr: 'position',
          type: 'number',
          defaultValue: '50',
          description: 'Start pane size as a percentage (0–100).',
        },
        {
          prop: 'positionInPixels',
          attr: 'position-in-pixels',
          type: 'number | undefined',
          description: 'Optional fixed pixel size for the start pane.',
        },
        {
          prop: 'min / max',
          attr: 'min / max',
          type: 'number',
          defaultValue: '15–85 (%) or 160–600 (px)',
          description: 'Clamped resize bounds for the start pane.',
        },
        {
          prop: 'snap',
          attr: 'snap',
          type: 'string',
          description: 'Space-separated snap positions (e.g. "25% 50% 75%").',
        },
        {
          prop: 'disabled',
          attr: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disables pointer and keyboard resizing.',
        },
      ],
      events: [
        {
          event: 'reposition',
          reactProp: 'onReposition',
          payload: '{ position: number; positionInPixels: number }',
          description: 'Dispatched whenever the split divider moves.',
        },
      ],
      slots: [
        { slot: 'start', description: 'Primary (left or top) pane content.' },
        { slot: 'end', description: 'Secondary (right or bottom) pane content.' },
        { slot: 'divider', description: 'Optional custom divider handle.' },
      ],
      tokens: [
        {
          token: '--fwc-split-panel-divider-width',
          defaultValue: '6px',
          description: 'Visual thickness of the divider track.',
        },
        {
          token: '--fwc-split-panel-divider-active-color',
          defaultValue: 'var(--eds-color-bg-accent-fill-emphasis-default)',
          description: 'Divider accent highlight on hover, focus, and drag.',
        },
      ],
    },
  },
  {
    slug: 'segmented-control',
    title: 'Segmented Control',
    category: 'Form Controls',
    description:
      'Compact, mutually exclusive option group styled with EDS v2 Light & Dark tokens, WAI-ARIA radiogroup semantics, and roving keyboard navigation.',
    tags: ['fwc-segmented-control', 'fwc-segmented-control-item'],
    webSubpath: '@equinor/fusion-components-web/segmented-control',
    reactSubpath: '@equinor/fusion-components-react/segmented-control',
    api: {
      props: [
        {
          prop: 'value',
          attr: 'value',
          type: 'string',
          defaultValue: "''",
          description: 'Currently selected item value.',
        },
        {
          prop: 'size',
          attr: 'size',
          type: "'sm' | 'md'",
          defaultValue: "'md'",
          description: 'Compact or medium control height.',
        },
        {
          prop: 'fullWidth',
          attr: 'full-width',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Stretches all segments equally across full container width.',
        },
        {
          prop: 'disabled',
          attr: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disables selection across the group or an individual item.',
        },
        {
          prop: 'label',
          attr: 'label',
          type: 'string',
          description: 'Accessible aria-label for the radiogroup container.',
        },
      ],
      events: [
        {
          event: 'change',
          reactProp: 'onChange',
          payload: '{ value: string }',
          description: 'Dispatched when the selected segment changes.',
        },
      ],
      slots: [
        { slot: '(default)', description: '<fwc-segmented-control-item> children.' },
        { slot: 'icon', description: 'Optional leading icon slot on each item.' },
      ],
    },
  },
  {
    slug: 'slider',
    title: 'Slider',
    category: 'Form Controls',
    description:
      'Accessible native range slider input with EDS v2 accent track fill, crisp focus ring, unit formatting, and typed input/change events.',
    tags: ['fwc-slider'],
    webSubpath: '@equinor/fusion-components-web/slider',
    reactSubpath: '@equinor/fusion-components-react/slider',
    api: {
      props: [
        {
          prop: 'min / max / step',
          attr: 'min / max / step',
          type: 'number',
          defaultValue: '0 / 100 / 1',
          description: 'Range bounds and increment granularity.',
        },
        {
          prop: 'value',
          attr: 'value',
          type: 'number',
          defaultValue: '50',
          description: 'Current numeric slider value.',
        },
        {
          prop: 'label',
          attr: 'label',
          type: 'string',
          description: 'Visible label and accessible range name.',
        },
        {
          prop: 'showValue',
          attr: 'show-value',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Displays a live <output> value readout.',
        },
        {
          prop: 'unit',
          attr: 'unit',
          type: 'string',
          description: 'Optional suffix unit appended to the displayed value (e.g. "%").',
        },
        {
          prop: 'outputFormatter',
          attr: '(property)',
          type: '(value: number) => string',
          description: 'Optional custom formatter for value readout and aria-valuetext.',
        },
        {
          prop: 'disabled',
          attr: 'disabled',
          type: 'boolean',
          defaultValue: 'false',
          description: 'Disables interaction and applies disabled EDS styling.',
        },
      ],
      events: [
        {
          event: 'input',
          reactProp: 'onInput',
          payload: '{ value: number }',
          description: 'Fired continuously while adjusting the slider.',
        },
        {
          event: 'change',
          reactProp: 'onChange',
          payload: '{ value: number }',
          description: 'Fired when the slider commits a new value.',
        },
      ],
    },
  },
];

export const MODULE_BY_SLUG = new Map<WorkbenchSlug, ComponentModuleMeta>(
  COMPONENT_MODULES.map((m) => [m.slug, m]),
);
