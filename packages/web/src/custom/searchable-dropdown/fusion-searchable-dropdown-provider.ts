import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import type { SearchableDropdownResolver } from './types.js';

export const FUSION_SEARCHABLE_DROPDOWN_PROVIDER_TAG = 'fusion-searchable-dropdown-provider';
export const SEARCHABLE_DROPDOWN_CONNECT_EVENT = 'fusion-searchable-dropdown-connect';

export interface SearchableDropdownConnectDetail {
  callback: (resolver: SearchableDropdownResolver) => void;
}

/**
 * Context provider element supplying a `SearchableDropdownResolver` to descendant
 * `<fusion-searchable-dropdown>` elements.
 *
 * @element fusion-searchable-dropdown-provider
 */
export class FusionSearchableDropdownProvider extends LitElement {
  @property({ attribute: false })
  resolver?: SearchableDropdownResolver;

  constructor() {
    super();
    this.addEventListener(SEARCHABLE_DROPDOWN_CONNECT_EVENT, this.handleConnect as EventListener);
  }

  private readonly handleConnect = (event: CustomEvent<SearchableDropdownConnectDetail>): void => {
    if (!this.resolver) {
      return;
    }
    event.stopPropagation();
    event.detail.callback(this.resolver);
  };

  override render() {
    return html`<slot></slot>`;
  }
}

export function defineFusionSearchableDropdownProvider(): void {
  if (
    typeof customElements !== 'undefined' &&
    !customElements.get(FUSION_SEARCHABLE_DROPDOWN_PROVIDER_TAG)
  ) {
    customElements.define(
      FUSION_SEARCHABLE_DROPDOWN_PROVIDER_TAG,
      FusionSearchableDropdownProvider,
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SEARCHABLE_DROPDOWN_PROVIDER_TAG]: FusionSearchableDropdownProvider;
  }
}
