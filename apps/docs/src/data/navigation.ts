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
        description: 'Mapping fwc-* custom elements and MWC props to fusion-*.',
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
        tags: ['fusion-button', 'fusion-link-button'],
        badge: 'A2UI',
      },
      {
        label: 'Icon Button & Toggle',
        href: '/components/icon-button',
        category: 'Form Controls',
        description: 'Compact icon actions and stateful on/off icon toggles.',
        tags: ['fusion-icon-button', 'fusion-icon-button-toggle'],
      },
      {
        label: 'Checkbox, Radio & Switch',
        href: '/components/selection-controls',
        category: 'Form Controls',
        description: 'Binary and mutually exclusive selection controls.',
        tags: ['fusion-checkbox', 'fusion-radio', 'fusion-switch'],
        badge: 'A2UI',
      },
      {
        label: 'Text Input, Area & FormField',
        href: '/components/text-inputs',
        category: 'Form Controls',
        description: 'Single-line inputs, multiline text areas, and label wrappers.',
        tags: ['fusion-textinput', 'fusion-textarea', 'fusion-formfield'],
        badge: 'A2UI',
      },
      {
        label: 'Select & Searchable Dropdown',
        href: '/components/select',
        category: 'Form Controls',
        description: 'Accessible comboboxes and async provider-backed search dropdowns.',
        tags: [
          'fusion-select',
          'fusion-searchable-dropdown',
          'fusion-searchable-dropdown-provider',
        ],
        badge: 'A2UI',
      },
    ],
  },
  {
    title: 'Display & Feedback',
    items: [
      {
        label: 'Badge & Chip',
        href: '/components/badge-chip',
        category: 'Display & Feedback',
        description: 'Semantic status pills, circular overlay badges, and removable chips.',
        tags: ['fusion-badge', 'fusion-chip'],
        badge: 'A2UI',
      },
      {
        label: 'Avatar & Picture',
        href: '/components/avatar',
        category: 'Display & Feedback',
        description: 'Identity avatars with badge slots and responsive pictures.',
        tags: ['fusion-avatar', 'fusion-picture'],
      },
      {
        label: 'Icon Browser',
        href: '/components/icon',
        category: 'Display & Feedback',
        description: 'Searchable EDS icon registry with click-to-copy snippets.',
        tags: ['fusion-icon'],
        badge: 'A2UI',
      },
      {
        label: 'Progress & Skeleton',
        href: '/components/progress',
        category: 'Display & Feedback',
        description: 'Circular, dots, and Equinor star loaders plus skeleton placeholders.',
        tags: [
          'fusion-circular-progress',
          'fusion-dots-progress',
          'fusion-star-progress',
          'fusion-skeleton',
          'fusion-skeleton-wrapper',
        ],
      },
      {
        label: 'Divider, Ripple & Intersection',
        href: '/components/utilities',
        category: 'Display & Feedback',
        description: 'Structural dividers, touch ripples, and viewport observers.',
        tags: ['fusion-divider', 'fusion-ripple', 'fusion-intersection'],
        badge: 'A2UI',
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
        tags: [
          'fusion-list',
          'fusion-list-item',
          'fusion-check-list-item',
          'fusion-radio-list-item',
        ],
      },
      {
        label: 'Popover & Menu',
        href: '/components/overlays',
        category: 'Overlays & Lists',
        description: 'Floating UI anchored popovers and dropdown menus.',
        tags: ['fusion-popover', 'fusion-menu'],
      },
    ],
  },
  {
    title: 'Fusion Domain',
    items: [
      {
        label: 'Person & People Showcase',
        href: '/components/people',
        category: 'Fusion Domain',
        description: 'Interactive people picker, viewer, cards, avatars, and mock provider.',
        tags: [
          'fusion-person-provider',
          'fusion-person-avatar',
          'fusion-person-card',
          'fusion-person-list-item',
          'fusion-person-table-cell',
          'fusion-person-select',
          'fusion-people-picker',
          'fusion-people-viewer',
          'fusion-people-pill',
          'fusion-people-view-mode',
          'fusion-people-picker-list',
          'fusion-people-picker-list-item',
          'fusion-people-picker-search',
        ],
      },
      {
        label: 'Layout & Page',
        href: '/components/layout-page',
        category: 'Fusion Domain',
        description: 'Two-column application shell with sidebar, page header, and footer.',
        tags: ['fusion-layout', 'fusion-page', 'fusion-page-header'],
      },
      {
        label: 'Date & DateRange',
        href: '/components/dates',
        category: 'Fusion Domain',
        description: 'Locale-aware dates, relative timestamps, and duration ranges.',
        tags: ['fusion-datetime', 'fusion-daterange'],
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
        tags: ['fusion-markdown-editor', 'fusion-markdown-viewer'],
        badge: 'Studio',
      },
      {
        label: 'A2UI v1.0 Surface',
        href: '/packages/a2ui',
        category: 'Dedicated Packages',
        description: 'Live JSON-to-UI A2UI v1.0 catalog playground and action inspector.',
        tags: ['fusion-a2ui-surface'],
        badge: 'Studio',
      },
    ],
  },
];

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
