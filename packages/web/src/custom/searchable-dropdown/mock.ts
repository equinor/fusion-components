import type {
  SearchableDropdownResolver,
  SearchableDropdownResult,
  SearchableDropdownResultItem,
} from './types.js';

/** Inline SVG icon template used in the backported Storybook searchable-dropdown fixture. */
export const MOCK_APP_ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>`;

const MOCK_SEARCHABLE_ITEMS: SearchableDropdownResultItem[] = [
  {
    id: 'ctx-1',
    title: 'Johan Sverdrup Phase 2',
    subTitle: 'PDP Subsea · Stavanger',
    graphic: 'list',
  },
  {
    id: 'ctx-2',
    title: 'Troll Field Electrification',
    subTitle: 'EPI Operations · Bergen',
    graphic: 'list',
  },
  { id: 'ctx-3', title: 'Dogger Bank Wind Farm', subTitle: 'REN Offshore · UK', graphic: 'list' },
  { id: 'ctx-4', title: 'Northern Lights CCS', subTitle: 'MMP Low Carbon · Oslo', graphic: 'list' },
  {
    id: 'ctx-5',
    title: 'Fusion Core Platform',
    subTitle: 'TDI IT FUS · Stavanger',
    graphic: 'apps',
  },
  {
    id: 'ctx-6',
    title: 'Rosebank Development',
    subTitle: 'PDP International · Aberdeen',
    graphic: 'list',
  },
  { id: 'ctx-7', title: 'Snøhvit Future', subTitle: 'EPI North · Hammerfest', graphic: 'list' },
];

/** Default initial sections backported from upstream `searchable-dropdown-provider.ts`. */
export const MOCK_SEARCHABLE_DROPDOWN_INITIAL_RESULT: SearchableDropdownResult = [
  {
    id: 'section-context',
    title: 'Context',
    type: 'section',
    children: [
      {
        id: 'custom-svg',
        title: 'custom svg',
        subTitle: 'foo bar baz',
        graphic: MOCK_APP_ICON_SVG,
        graphicType: 'inline-svg',
        meta: '<fusion-chip disabled variant="outlined" value="Custom meta"></fusion-chip>',
        metaType: 'inline-html',
      },
      {
        id: 'custom-content',
        title: 'custom content',
        subTitle: 'foo bar baz',
        graphic: `<div style="background: #eb0037; color: #fff; padding: .35rem; border-radius: 4px; display: inline-flex;">${MOCK_APP_ICON_SVG}</div>`,
        graphicType: 'inline-html',
        meta: '<fusion-chip disabled variant="outlined" value="Custom meta"></fusion-chip>',
        metaType: 'inline-html',
      },
      { id: 'context-1', title: 'Context 1', graphic: 'list', meta: 'alarm' },
      { id: 'context-2', title: 'Context 2', graphic: 'list', isDisabled: true },
      { id: 'context-3', title: 'Context 3', subTitle: 'sub title 3', graphic: 'list' },
      {
        id: 'context-4',
        title: 'Context 4',
        subTitle: 'sub title 4',
        graphic: 'list',
        isError: true,
      },
      { id: 'context-5', title: 'Context 5', graphic: 'list' },
    ],
  },
  {
    id: 'section-favourites',
    title: 'Favourites',
    type: 'section',
    children: [
      { id: 'fav-1', title: 'Favourite 1', meta: 'check' },
      { id: 'fav-2', title: 'Favourite 2', meta: 'check' },
      { id: 'fav-3', title: 'Favourite 3', meta: 'check' },
      { id: 'fav-4', title: 'Favourite 4', meta: 'check' },
    ],
  },
];

export interface MockSearchableDropdownResolverOptions {
  initialResult?: SearchableDropdownResult;
  items?: SearchableDropdownResultItem[];
  closeHandler?: (e: KeyboardEvent | MouseEvent) => void;
}

/**
 * Creates a deterministic, offline-safe `SearchableDropdownResolver` backported from
 * `fusion-web-components/storybook/stories/input/searchable-dropdown-provider.ts`.
 */
export function createMockSearchableDropdownResolver(
  options: MockSearchableDropdownResolverOptions = {},
): SearchableDropdownResolver {
  const {
    initialResult = MOCK_SEARCHABLE_DROPDOWN_INITIAL_RESULT,
    items = MOCK_SEARCHABLE_ITEMS,
    closeHandler,
  } = options;

  return {
    initialResult,
    searchQuery: (query: string) => {
      const q = query.trim().toLowerCase();
      if (!q) {
        return initialResult;
      }
      const matches = items.filter(
        (item) => item.title?.toLowerCase().includes(q) || item.subTitle?.toLowerCase().includes(q),
      );
      if (matches.length > 0) {
        return matches;
      }
      return [
        {
          id: 'no-results',
          title: 'No results found',
          subTitle: `No matches for "${query}"`,
          isDisabled: true,
        },
      ];
    },
    ...(closeHandler ? { closeHandler } : {}),
  };
}

/** Ready-to-use deterministic mock `SearchableDropdownResolver` instance. */
export const mockSearchableDropdownResolver: SearchableDropdownResolver =
  createMockSearchableDropdownResolver();
