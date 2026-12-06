import type {
  SearchableDropdownProps,
  SearchableDropdownResolver,
  SearchableDropdownResult,
  SearchableDropdownResultItem,
  SearchableDropdownSelectEvent,
} from '../searchable-dropdown/types.js';

export const CONTEXT_CLEAR_EVENT = 'ctx-selector-clear';

export interface ContextClearEventDetail {
  date?: number;
}

/**
 * Custom event dispatched when the active context selection is cleared,
 * or dispatched on `document` to programmatically clear mounted context selectors.
 */
export class ContextClearEvent extends CustomEvent<ContextClearEventDetail> {
  static readonly eventName = CONTEXT_CLEAR_EVENT;

  constructor(detail: ContextClearEventDetail = { date: Date.now() }) {
    super(ContextClearEvent.eventName, {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail,
    });
  }
}

export type ContextResultItem = SearchableDropdownResultItem;
export type ContextResult = SearchableDropdownResult;
export type ContextSelectEvent = SearchableDropdownSelectEvent;
export type ContextSelectorProps = SearchableDropdownProps;
export type ContextResolver = SearchableDropdownResolver;

export const DEFAULT_CONTEXT_PREVIEW_ITEM: ContextResultItem = {
  id: 'default-context-placeholder',
  title: 'Select Context',
  subTitle: 'Context',
  graphic: 'list',
  isDisabled: true,
};

declare global {
  interface HTMLElementEventMap {
    [CONTEXT_CLEAR_EVENT]: ContextClearEvent;
  }
}
