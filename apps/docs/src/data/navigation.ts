export interface NavItem {
  label: string;
  href: string;
  category: string;
  description: string;
  tags?: string[];
  badge?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    title: 'Getting Started',
    items: [
      {
        label: 'Overview & Catalog',
        href: '/',
        category: 'Getting Started',
        description: 'Monorepo architecture, 4 packages, and component directory.',
      },
      {
        label: 'Installation & Setup',
        href: '/guides/getting-started',
        category: 'Getting Started',
        description: 'Install Web Components, React wrappers, and EDS v2 tokens.',
      },
      {
        label: 'Migration (fusion-web-components)',
        href: '/guides/migration',
        category: 'Getting Started',
        description:
          'Consolidating @equinor/fusion-wc-* packages while keeping fwc-* HTML tags intact.',
      },
      {
        label: 'EDS v2 Tokens & Theme',
        href: '/guides/tokens',
        category: 'Getting Started',
        description:
          'Live Light, Dark, and Side-by-Side Equinor EDS v2 color, spacing, radius, and elevation tokens.',
      },
      {
        label: 'Direct-DOM Bundles',
        href: '/guides/bundles',
        category: 'Getting Started',
        description: 'Zero-compile standalone ESM bundles with zero bare specifiers.',
      },
    ],
  },
  {
    title: 'Form Controls',
    items: [
      {
        label: 'Button & LinkButton',
        href: '/components/button',
        category: 'Form Controls',
        description: 'Action buttons and anchor links with EDS v2 variants and colors.',
        tags: ['fwc-button', 'fwc-link-button'],
        badge: 'A2UI',
      },
      {
        label: 'Icon Button & Toggle',
        href: '/components/icon-button',
        category: 'Form Controls',
        description: 'Compact icon actions and stateful on/off icon toggles.',
        tags: ['fwc-icon-button', 'fwc-icon-button-toggle'],
      },
      {
        label: 'Checkbox, Radio & Switch',
        href: '/components/selection-controls',
        category: 'Form Controls',
        description: 'Binary and mutually exclusive selection controls.',
        tags: ['fwc-checkbox', 'fwc-radio', 'fwc-switch'],
        badge: 'A2UI',
      },
      {
        label: 'Text Input, Area & FormField',
        href: '/components/text-inputs',
        category: 'Form Controls',
        description: 'Single-line inputs, multiline text areas, and label wrappers.',
        tags: ['fwc-textinput', 'fwc-textarea', 'fwc-formfield'],
        badge: 'A2UI',
      },
      {
        label: 'Select & Searchable Dropdown',
        href: '/components/select',
        category: 'Form Controls',
        description: 'Accessible comboboxes and async provider-backed search dropdowns.',
        tags: ['fwc-select', 'fwc-searchable-dropdown', 'fwc-searchable-dropdown-provider'],
        badge: 'A2UI',
      },
      {
        label: 'Segmented Control',
        href: '/components/segmented-control',
        category: 'Form Controls',
        description:
          'Compact, mutually exclusive pill option group with radiogroup keyboard navigation.',
        tags: ['fwc-segmented-control', 'fwc-segmented-control-item'],
      },
      {
        label: 'Slider',
        href: '/components/slider',
        category: 'Form Controls',
        description:
          'Accessible native range slider with accent track fill, units, and EDS v2 tokens.',
        tags: ['fwc-slider'],
      },
    ],
  },
  {
    title: 'Display & Feedback',
    items: [
      {
        label: 'Typography',
        href: '/components/typography',
        category: 'Display & Feedback',
        description: 'EDS v2 type scale headings, body copy, captions, and semantic tones.',
        tags: ['fwc-typography'],
        badge: 'A2UI',
      },
      {
        label: 'Banner',
        href: '/components/banner',
        category: 'Display & Feedback',
        description: 'Semantic status and alert banners with icons, actions, and dismiss.',
        tags: ['fwc-banner'],
      },
      {
        label: 'Card',
        href: '/components/card',
        category: 'Display & Feedback',
        description: 'Structured EDS v2 surface cards with header, media, actions, and elevation.',
        tags: ['fwc-card'],
        badge: 'A2UI',
      },
      {
        label: 'Table',
        href: '/components/table',
        category: 'Display & Feedback',
        description:
          'Lightweight EDS v2 structured table with dense, striped, bordered, sticky header, and sortable columns.',
        tags: [
          'fwc-table',
          'fwc-table-head',
          'fwc-table-body',
          'fwc-table-row',
          'fwc-table-header-cell',
          'fwc-table-cell',
        ],
      },
      {
        label: 'Badge & Chip',
        href: '/components/badge-chip',
        category: 'Display & Feedback',
        description: 'Semantic status pills, circular overlay badges, and removable chips.',
        tags: ['fwc-badge', 'fwc-chip'],
        badge: 'A2UI',
      },
      {
        label: 'Avatar & Picture',
        href: '/components/avatar',
        category: 'Display & Feedback',
        description: 'Identity avatars with badge slots and responsive pictures.',
        tags: ['fwc-avatar', 'fwc-picture'],
      },
      {
        label: 'Icon Browser',
        href: '/components/icon',
        category: 'Display & Feedback',
        description: 'Searchable EDS icon registry with click-to-copy snippets.',
        tags: ['fwc-icon'],
        badge: 'A2UI',
      },
      {
        label: 'Progress & Skeleton',
        href: '/components/progress',
        category: 'Display & Feedback',
        description: 'Circular, dots, and Equinor star loaders plus skeleton placeholders.',
        tags: [
          'fwc-circular-progress',
          'fwc-dots-progress',
          'fwc-star-progress',
          'fwc-skeleton',
          'fwc-skeleton-wrapper',
        ],
      },
      {
        label: 'Divider, Ripple & Intersection',
        href: '/components/utilities',
        category: 'Display & Feedback',
        description: 'Structural dividers, touch ripples, and viewport observers.',
        tags: ['fwc-divider', 'fwc-ripple', 'fwc-intersection'],
        badge: 'A2UI',
      },
      {
        label: 'EmptyState',
        href: '/components/empty-state',
        category: 'Display & Feedback',
        description:
          'Structured zero-results, empty, and error state cards with EDS v2 semantic icon tints and action slots.',
        tags: ['fwc-empty-state'],
      },
      {
        label: 'ImageCompare',
        href: '/components/image-compare',
        category: 'Display & Feedback',
        description:
          'Interactive before/after image comparison curtain with Pointer Events dragging and keyboard slider semantics.',
        tags: ['fwc-image-compare'],
      },
    ],
  },
  {
    title: 'Overlays & Lists',
    items: [
      {
        label: 'List & List Items',
        href: '/components/list',
        category: 'Overlays & Lists',
        description: 'Interactive lists with checkable, radio, and two-line rows.',
        tags: ['fwc-list', 'fwc-list-item', 'fwc-check-list-item', 'fwc-radio-list-item'],
      },
      {
        label: 'Popover & Menu',
        href: '/components/overlays',
        category: 'Overlays & Lists',
        description: 'Floating UI anchored popovers and dropdown menus.',
        tags: ['fwc-popover', 'fwc-menu'],
      },
      {
        label: 'Tooltip',
        href: '/components/tooltip',
        category: 'Overlays & Lists',
        description:
          'Accessible hover and keyboard focus tooltip powered by Floating UI with high-contrast EDS v2 tokens.',
        tags: ['fwc-tooltip'],
      },
      {
        label: 'Dialog',
        href: '/components/dialog',
        category: 'Overlays & Lists',
        description:
          'Native <dialog> modal with responsive sizes, EDS v2 Light/Dark tokens, and compound React helpers.',
        tags: ['fwc-dialog'],
      },
      {
        label: 'SideSheet',
        href: '/components/side-sheet',
        category: 'Overlays & Lists',
        description:
          'Resizable slide-over panel with pointer-event drag handle, fullscreen toggle, and EDS v2 tokens.',
        tags: ['fwc-side-sheet'],
      },
      {
        label: 'SplitPanel',
        href: '/components/split-panel',
        category: 'Overlays & Lists',
        description:
          'Resizable two-pane horizontal and vertical split layout with drag, snap, and keyboard support.',
        tags: ['fwc-split-panel'],
      },
      {
        label: 'Tabs',
        href: '/components/tabs',
        category: 'Overlays & Lists',
        description:
          'Accessible EDS v2 tabs with left/right alignment, scrollable strips, keyboard navigation, and URL sync.',
        tags: ['fwc-tabs', 'fwc-tab', 'fwc-tab-panel'],
      },
      {
        label: 'Stepper',
        href: '/components/stepper',
        category: 'Overlays & Lists',
        description:
          'Multi-step workflow stepper with horizontal/vertical layouts, forceOrder enforcement, badges, and navigation controls.',
        tags: ['fwc-stepper', 'fwc-step'],
      },
    ],
  },
  {
    title: 'Fusion Domain',
    items: [
      {
        label: 'ContextSelector',
        href: '/components/context-selector',
        category: 'Fusion Domain',
        description:
          'Async searchable context picker with preview trigger and clear-context event.',
        tags: ['fwc-context-selector', 'fwc-searchable-dropdown-provider'],
      },
      {
        label: 'Filter',
        href: '/components/filter',
        category: 'Fusion Domain',
        description:
          'Multi-facet React filtering suite with search, checkbox facets, selection chips, and clear action.',
        tags: ['fwc-textinput', 'fwc-checkbox', 'fwc-chip', 'fwc-button'],
      },
      {
        label: 'Person & People Showcase',
        href: '/components/people',
        category: 'Fusion Domain',
        description: 'Interactive people picker, viewer, cards, avatars, and mock provider.',
        tags: [
          'fwc-person-provider',
          'fwc-person-avatar',
          'fwc-person-card',
          'fwc-person-list-item',
          'fwc-person-table-cell',
          'fwc-person-select',
          'fwc-people-picker',
          'fwc-people-viewer',
          'fwc-people-pill',
          'fwc-people-view-mode',
          'fwc-people-picker-list',
          'fwc-people-picker-list-item',
          'fwc-people-picker-search',
        ],
      },
      {
        label: 'Layout & Page',
        href: '/components/layout-page',
        category: 'Fusion Domain',
        description: 'Two-column application shell with sidebar, page header, and footer.',
        tags: ['fwc-layout', 'fwc-page', 'fwc-page-header'],
      },
      {
        label: 'Date & DateRange',
        href: '/components/dates',
        category: 'Fusion Domain',
        description: 'Locale-aware dates, relative timestamps, and duration ranges.',
        tags: ['fwc-datetime', 'fwc-daterange'],
      },
    ],
  },
  {
    title: 'Dedicated Packages',
    items: [
      {
        label: 'Markdown Editor & Viewer',
        href: '/packages/markdown',
        category: 'Dedicated Packages',
        description: 'Isolated ProseMirror editor and Marked/Prism viewer studio.',
        tags: ['fwc-markdown-editor', 'fwc-markdown-viewer'],
        badge: 'Studio',
      },
      {
        label: 'A2UI v1.0 Surface',
        href: '/packages/a2ui',
        category: 'Dedicated Packages',
        description: 'Live JSON-to-UI A2UI v1.0 catalog playground and action inspector.',
        tags: ['fwc-a2ui-surface'],
        badge: 'Studio',
      },
      {
        label: 'AG Grid (React)',
        href: '/packages/ag-grid',
        category: 'Dedicated Packages',
        description:
          'Optional React AG Grid person cell renderer, hover PersonCard popover, sorting, and row change-tracking utilities.',
        tags: ['agGridPersonCell', 'PersonCellRender', 'StatusComponent'],
        badge: 'React',
      },
    ],
  },
];

export const ORDERED_PAGES: NavItem[] = NAV_GROUPS.flatMap((group) => group.items);

export interface SearchEntry {
  title: string;
  subtitle: string;
  href: string;
  category: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchEntry[] = NAV_GROUPS.flatMap((group) =>
  group.items.flatMap((item) => {
    const base: SearchEntry = {
      title: item.label,
      subtitle: item.description,
      href: item.href,
      category: group.title,
      keywords: [item.label, item.description, group.title, ...(item.tags ?? [])]
        .join(' ')
        .toLowerCase(),
    };
    const tagEntries: SearchEntry[] = (item.tags ?? []).map((tag) => ({
      title: `<${tag}>`,
      subtitle: `${item.label} — ${item.description}`,
      href: item.href,
      category: group.title,
      keywords: `${tag} ${item.label} ${group.title}`.toLowerCase(),
    }));
    return [base, ...tagEntries];
  }),
);
