import { html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import type { PersonResolver } from './types.js';

export const FUSION_PERSON_PROVIDER_TAG = 'fusion-person-provider';
export const PERSON_RESOLVER_CONNECT_EVENT = 'fusion-person-resolver-connect';

export interface PersonResolverConnectDetail {
  callback: (resolver: PersonResolver) => void;
}

/**
 * Context provider element supplying a `PersonResolver` to all descendant
 * `fusion-person-*` and `fusion-people-*` components.
 *
 * @element fusion-person-provider
 */
export class FusionPersonProvider extends LitElement {
  @property({ attribute: false })
  resolver?: PersonResolver;

  constructor() {
    super();
    this.addEventListener(PERSON_RESOLVER_CONNECT_EVENT, this.handleConnect as EventListener);
  }

  private readonly handleConnect = (event: CustomEvent<PersonResolverConnectDetail>): void => {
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

export function requestPersonResolver(
  host: EventTarget,
  callback: (resolver: PersonResolver) => void,
): void {
  host.dispatchEvent(
    new CustomEvent<PersonResolverConnectDetail>(PERSON_RESOLVER_CONNECT_EVENT, {
      detail: { callback },
      bubbles: true,
      composed: true,
    }),
  );
}

export function defineFusionPersonProvider(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_PROVIDER_TAG)) {
    customElements.define(FUSION_PERSON_PROVIDER_TAG, FusionPersonProvider);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_PROVIDER_TAG]: FusionPersonProvider;
  }
}
