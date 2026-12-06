import {
  CONTEXT_CLEAR_EVENT,
  ContextClearEvent,
  type ContextClearEventDetail,
  type ContextResolver,
  type ContextResult,
  type ContextResultItem,
  type ContextSelectEvent,
  DEFAULT_CONTEXT_PREVIEW_ITEM,
  FUSION_CONTEXT_SELECTOR_TAG,
  FusionContextSelector,
} from '@equinor/fusion-components-web/context-selector';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';
import { SearchableDropdown, SearchableDropdownProvider } from '../searchable-dropdown/index.js';

export interface ContextProviderProps {
  /** Async or sync resolver supplying context search results to descendant selectors. */
  resolver?: ContextResolver;
  children?: React.ReactNode;
}

/**
 * Provides a `ContextResolver` to descendant `ContextSelector` and `ContextSearch` components
 * via `<fwc-searchable-dropdown-provider>`.
 */
export function ContextProvider({ resolver, children }: ContextProviderProps): React.ReactElement {
  return <SearchableDropdownProvider resolver={resolver}>{children}</SearchableDropdownProvider>;
}

export type ContextSelectorProps = React.ComponentProps<typeof SearchableDropdown>;

/**
 * Direct searchable dropdown for context selection (upstream-compatible wrapper over `<fwc-searchable-dropdown>`).
 */
export function ContextSelector(props: ContextSelectorProps): React.ReactElement {
  return <SearchableDropdown {...props} />;
}

/**
 * Preview-and-search context selector backed by `<fwc-context-selector>`.
 * Displays the active context item with a clear action (`onClearContext` / `ctx-selector-clear`)
 * and opens an inline searchable dropdown when activated.
 */
export const ContextSearch = /* @__PURE__ */ createComponent({
  tagName: FUSION_CONTEXT_SELECTOR_TAG,
  elementClass: FusionContextSelector,
  react: React,
  events: {
    // EventName casts are required by @lit/react to type custom element event handlers.
    onSelect: 'select' as EventName<ContextSelectEvent>,
    // EventName casts are required by @lit/react to type custom element event handlers.
    onClearContext: CONTEXT_CLEAR_EVENT as EventName<ContextClearEvent>,
    // EventName casts are required by @lit/react to type custom element event handlers.
    onDropdownClosed: 'dropdownClosed' as EventName<CustomEvent<{ date: number }>>,
  },
});

export type ContextSearchProps = React.ComponentProps<typeof ContextSearch>;

export {
  CONTEXT_CLEAR_EVENT,
  ContextClearEvent,
  type ContextClearEventDetail,
  type ContextResolver,
  type ContextResult,
  type ContextResultItem,
  type ContextSelectEvent,
  DEFAULT_CONTEXT_PREVIEW_ITEM,
};
