import type { FrameworkConfigurator } from '@equinor/fusion-framework';
import {
  AppConfig,
  type AppManifest,
  enableAppModule,
  type IAppConfigurator,
} from '@equinor/fusion-framework-module-app';
import { MockAppClient } from '@equinor/fusion-framework-module-app/mock';
import type { IHttpClient } from '@equinor/fusion-framework-module-http';
import { LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import type { FusionFrameworkModuleElement } from '../context.js';

export const FWC_FRAMEWORK_APP_MODULE_TAG = 'fwc-framework-app-module';

export type AppModuleConfigureFn = (builder: IAppConfigurator) => void;

/**
 * Declarative module element that enables `@equinor/fusion-framework-module-app`
 * on an ancestor `<fwc-framework>`'s `FrameworkConfigurator`.
 *
 * Place inside `<fwc-framework>` with `slot="modules"`.
 *
 * @element fwc-framework-app-module
 */
export class FwcFrameworkAppModuleElement
  extends LitElement
  implements FusionFrameworkModuleElement
{
  /** Optional base URI prepended to app bundle paths (e.g. `"/apps-proxy"`). */
  @property({ type: String, attribute: 'asset-uri', reflect: true })
  assetUri?: string;

  /** Enables offline mock app resolution using `MockAppClient` when `mockManifest` is provided. */
  @property({ type: Boolean, reflect: true })
  mock = false;

  /** Offline app manifest used when `mock` is true or provided explicitly. */
  @property({ attribute: false })
  mockManifest?: AppManifest;

  /** Optional offline app runtime config paired with `mockManifest`. */
  @property({ attribute: false })
  mockConfig?: AppConfig;

  /** Optional programmatic callback for full `IAppConfigurator` customization. */
  @property({ attribute: false })
  configureApp?: AppModuleConfigureFn;

  public configure(configurator: FrameworkConfigurator): void {
    enableAppModule(configurator, (builder) => {
      if (this.assetUri !== undefined) {
        builder.setAssetUri(this.assetUri);
      }

      if (this.mock && this.mockManifest) {
        const manifest = this.mockManifest;
        const config = this.mockConfig ?? new AppConfig({ environment: {}, endpoints: {} });
        builder.setClient(async ({ requireInstance }) => {
          const http = await requireInstance('http');
          const client: IHttpClient = http.hasClient('apps')
            ? http.createClient('apps')
            : http.createClient({ baseUri: 'http://localhost' });
          return new MockAppClient(client, manifest, config);
        });
      }

      this.configureApp?.(builder);
    });
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(FWC_FRAMEWORK_APP_MODULE_TAG)) {
  customElements.define(FWC_FRAMEWORK_APP_MODULE_TAG, FwcFrameworkAppModuleElement);
}

declare global {
  interface HTMLElementTagNameMap {
    [FWC_FRAMEWORK_APP_MODULE_TAG]: FwcFrameworkAppModuleElement;
  }
}
