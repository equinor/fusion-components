import type { FrameworkConfigurator } from '@equinor/fusion-framework';
import { LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import type { FusionFrameworkModuleElement } from '../context.js';

export const FWC_FRAMEWORK_HTTP_TAG = 'fwc-framework-http';

/**
 * Declarative module element that registers a named HTTP client on an ancestor
 * `<fwc-framework>`'s `FrameworkConfigurator`.
 *
 * Place inside `<fwc-framework>` with `slot="modules"`.
 *
 * @element fwc-framework-http
 */
export class FwcFrameworkHttpElement extends LitElement implements FusionFrameworkModuleElement {
  /** Logical HTTP client name (used via `fusion.modules.http.createClient(name)`). */
  @property({ type: String, reflect: true })
  name = '';

  /** Base URI of the target HTTP API. */
  @property({ type: String, attribute: 'base-uri', reflect: true })
  baseUri = '';

  /** Comma-separated OAuth scopes automatically attached to outgoing requests. */
  @property({ type: String, reflect: true })
  scopes = '';

  public configure(configurator: FrameworkConfigurator): void {
    const clientName = this.name.trim();
    const baseUri = this.baseUri.trim();
    if (!clientName || !baseUri) {
      throw new Error('fwc-framework-http: both "name" and "base-uri" attributes are required.');
    }

    const defaultScopes = this.scopes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    configurator.configureHttpClient(clientName, {
      baseUri,
      ...(defaultScopes.length > 0 ? { defaultScopes } : {}),
    });
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(FWC_FRAMEWORK_HTTP_TAG)) {
  customElements.define(FWC_FRAMEWORK_HTTP_TAG, FwcFrameworkHttpElement);
}

declare global {
  interface HTMLElementTagNameMap {
    [FWC_FRAMEWORK_HTTP_TAG]: FwcFrameworkHttpElement;
  }
}
