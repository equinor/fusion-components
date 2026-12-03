import type { ReactiveControllerHost } from 'lit';
import type { FusionIcon } from '../../lib/icon/fusion-icon.js';
import type { FusionList } from '../../lib/list/fusion-list.js';
import type { FusionTextInput } from '../../lib/textinput/fusion-textinput.js';

export type SearchableDropdownIconType = 'eds' | 'inline-svg' | 'inline-html' | string;

export interface SearchableDropdownProps {
  autofocus?: boolean;
  selectTextOnFocus?: boolean;
  disabled?: boolean;
  dropdownHeight?: string;
  graphic?: string;
  initialText?: string;
  label?: string;
  leadingIcon?: string;
  meta?: string;
  multiple?: boolean;
  placeholder?: string;
  selectedId?: string;
  textInputElement?: FusionTextInput;
  listElement?: FusionList;
  value?: string;
  variant?: string;
}

export type SearchableDropdownResult = Array<SearchableDropdownResultItem>;

export interface SearchableDropdownResultItem {
  children?: SearchableDropdownResult;
  graphic?: string;
  graphicType?: SearchableDropdownIconType;
  id: string;
  isDisabled?: boolean;
  isError?: boolean;
  isSelected?: boolean;
  meta?: string;
  metaType?: SearchableDropdownIconType;
  subTitle?: string;
  title?: string;
  type?: 'section' | 'divider' | 'item' | null;
}

export interface SearchableDropdownResolver {
  closeHandler?: (e: MouseEvent | KeyboardEvent) => void;
  initialResult?: SearchableDropdownResult;
  searchQuery: (
    queryString: string,
  ) => Promise<SearchableDropdownResult> | SearchableDropdownResult;
}

export interface SearchableDropdownControllerHost
  extends SearchableDropdownProps,
    ReactiveControllerHost,
    EventTarget {
  dispatchEvent(event: Event): boolean;
  nodeName: string;
  renderRoot: HTMLElement | DocumentFragment;
  trailingIcon: string;
  trailingIconElement?: FusionIcon;
  selectedItems: Set<SearchableDropdownResultItem['id']>;
  noContentText: string;
  id: string;
}

export interface ExplicitEventTarget extends Event {
  readonly detail: {
    index: number;
  };
  readonly explicitOriginalTarget?: HTMLInputElement;
}

export interface SearchableDropdownSelectEventDetail {
  selected: SearchableDropdownResult;
}

export class SearchableDropdownSelectEvent extends CustomEvent<SearchableDropdownSelectEventDetail> {
  static readonly eventName = 'select';
  constructor(args: CustomEventInit<SearchableDropdownSelectEventDetail>) {
    super(SearchableDropdownSelectEvent.eventName, args);
  }
}

export interface SearchableDropdownConnectDetail {
  disconnectedCallback: (callback: VoidFunction) => void;
  updateResolver: (resolver?: SearchableDropdownResolver) => void;
}

export const SEARCHABLE_DROPDOWN_CONNECT_EVENT = 'fusion-searchable-dropdown-connect';

export class SearchableDropdownConnectEvent extends CustomEvent<SearchableDropdownConnectDetail> {
  static readonly eventName = SEARCHABLE_DROPDOWN_CONNECT_EVENT;
  constructor(args: CustomEventInit<SearchableDropdownConnectDetail>) {
    super(SearchableDropdownConnectEvent.eventName, args);
  }
}

declare global {
  interface HTMLElementEventMap {
    [SEARCHABLE_DROPDOWN_CONNECT_EVENT]: SearchableDropdownConnectEvent;
  }
}
