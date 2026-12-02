import { html, LitElement, type TemplateResult } from 'lit';
import {
  SEARCHABLE_DROPDOWN_CONNECT_EVENT,
  type SearchableDropdownConnectDetail,
  type SearchableDropdownConnectEvent,
  type SearchableDropdownResolver,
} from './types.js';

export const FUSION_SEARCHABLE_DROPDOWN_PROVIDER_TAG = 'fusion-searchable-dropdown-provider';

export { SEARCHABLE_DROPDOWN_CONNECT_EVENT, type SearchableDropdownConnectDetail };

/**
 * Context provider element supplying a `SearchableDropdownResolver` to descendant
 * `<fusion-searchable-dropdown>` elements.
 *
 * @element fusion-searchable-dropdown-provider
 */
export class FusionSearchableDropdownProvider extends LitElement {
  #resolver?: SearchableDropdownResolver;
  #resolvers = new Set<SearchableDropdownConnectDetail['updateResolver']>();

  public get resolver(): SearchableDropdownResolver | undefined {
    return this.#resolver;
  }

  public set resolver(resolver: SearchableDropdownResolver | undefined) {
    this.#resolver = resolver;
    this.connectResolver(resolver);
  }

  constructor() {
    super();
    this.addEventListener(SEARCHABLE_DROPDOWN_CONNECT_EVENT, this.handleConnect as EventListener);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener(SEARCHABLE_DROPDOWN_CONNECT_EVENT, this.handleConnect as EventListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener(
      SEARCHABLE_DROPDOWN_CONNECT_EVENT,
      this.handleConnect as EventListener,
    );
  }

  private readonly handleConnect = (e: SearchableDropdownConnectEvent): void => {
    e.stopPropagation();
    const { updateResolver, disconnectedCallback } = e.detail;
    this.#resolvers.add(updateResolver);
    disconnectedCallback(() => {
      this.#resolvers.delete(updateResolver);
    });
    updateResolver(this.#resolver);
  };

  public connectResolver(resolver?: SearchableDropdownResolver): void {
    this.#resolver = resolver;
    for (const update of this.#resolvers) {
      update(resolver);
    }
  }

  protected override render(): TemplateResult {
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
