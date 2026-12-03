import type { Fusion } from '@equinor/fusion-framework';
import '@equinor/fusion-components-web/person';
import type {
  PersonDetails,
  PersonInfo,
  PersonResolveResults,
  PersonResolver,
  PersonSearchResult,
  PersonSuggestResults,
} from '@equinor/fusion-components-web/person';
import { createMockPersonResolver } from '@equinor/fusion-components-web/person/mock';
import type { IHttpClient } from '@equinor/fusion-framework-module-http';
import { css, html, LitElement, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { FusionFrameworkController } from '../context.js';

export const FWC_FRAMEWORK_PERSON_PROVIDER_TAG = 'fwc-framework-person-provider';

interface RawApiPerson {
  azureUniqueId?: string;
  azureId?: string;
  name?: string;
  jobTitle?: string;
  department?: string;
  mail?: string;
  upn?: string;
  mobilePhone?: string;
  accountType?: string;
  accountClassification?: 'Internal' | 'External';
  officeLocation?: string;
  isExpired?: boolean;
}

function mapPerson(raw: RawApiPerson): PersonInfo {
  return {
    azureId: raw.azureUniqueId ?? raw.azureId ?? '',
    name: raw.name,
    jobTitle: raw.jobTitle,
    department: raw.department,
    mail: raw.mail,
    upn: raw.upn,
    mobilePhone: raw.mobilePhone,
    accountType: raw.accountType,
    accountClassification: raw.accountClassification,
    officeLocation: raw.officeLocation,
    isExpired: raw.isExpired,
  };
}

/**
 * Builds a {@link PersonResolver} backed by a Fusion `people` HTTP client.
 */
export function createFusionPersonResolver(client: IHttpClient): PersonResolver {
  const apiVersion = 'api-version=4.0';

  return {
    async getDetails({ azureId, upn, signal }) {
      const id = encodeURIComponent(azureId ?? upn ?? '');
      const data = await client.json<RawApiPerson>(`/persons/${id}?${apiVersion}`, { signal });
      return mapPerson(data) as PersonDetails;
    },
    async getInfo({ azureId, upn, signal }) {
      const id = encodeURIComponent(azureId ?? upn ?? '');
      const data = await client.json<RawApiPerson>(`/persons/${id}?${apiVersion}`, { signal });
      return mapPerson(data);
    },
    async getPhoto({ azureId, upn, signal }) {
      const id = encodeURIComponent(azureId ?? upn ?? '');
      const response = await client.fetch(`/persons/${id}/photo?${apiVersion}`, { signal });
      if (!response.ok) {
        return '';
      }
      const blob = await response.blob();
      return URL.createObjectURL(blob);
    },
    async search({ search, signal }) {
      const query = encodeURIComponent(search);
      const data = await client.json<RawApiPerson[]>(`/persons?search=${query}&${apiVersion}`, {
        signal,
      });
      return (Array.isArray(data) ? data : []).map(mapPerson) as PersonSearchResult;
    },
    async suggest({ search, systemAccounts, signal }) {
      const query = encodeURIComponent(search);
      const accountType = systemAccounts ? '' : '&accountType=Person';
      return client.json<PersonSuggestResults>(
        `/persons/suggest?search=${query}${accountType}&${apiVersion}`,
        { signal },
      );
    },
    async resolve({ resolveIds, signal }) {
      return client.json<PersonResolveResults>(`/persons/resolve?${apiVersion}`, {
        method: 'POST',
        body: JSON.stringify(resolveIds),
        signal,
      });
    },
  };
}

/**
 * Fusion Framework-connected wrapper around `<fwc-person-provider>`.
 *
 * Consumes `fusionFrameworkContext` (with `.framework` / `window.Fusion`
 * fallback), resolves the `people` service client via `serviceDiscovery`, and
 * wires a `PersonResolver` into an inner `<fwc-person-provider>`. Automatically
 * falls back to `@equinor/fusion-components-web/person/mock` when `mock` is set
 * or when running against a mock service discovery instance without a live
 * `people` service.
 *
 * @element fwc-framework-person-provider
 */
export class FwcFrameworkPersonProviderElement extends LitElement {
  static override styles = css`
    :host {
      display: contents;
    }
  `;

  /** Force offline mock person data (useful in playgrounds and unit tests). */
  @property({ type: Boolean, reflect: true })
  mock = false;

  /** Optional explicit Fusion instance overriding `@lit/context` / `window.Fusion`. */
  @property({ attribute: false })
  framework?: Fusion;

  /** Optional explicit resolver override. */
  @property({ attribute: false })
  resolver?: PersonResolver;

  @state()
  private activeResolver?: PersonResolver;

  readonly #frameworkCtrl = new FusionFrameworkController(this, {
    onChange: () => {
      void this.#syncResolver();
    },
  });

  #syncGeneration = 0;

  override connectedCallback(): void {
    super.connectedCallback();
    void this.#syncResolver();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('mock') || changed.has('framework') || changed.has('resolver')) {
      void this.#syncResolver();
    }
  }

  async #syncResolver(): Promise<void> {
    const generation = ++this.#syncGeneration;

    if (this.resolver) {
      this.activeResolver = this.resolver;
      return;
    }

    if (this.mock) {
      this.activeResolver = createMockPersonResolver({ delayMs: 0 });
      return;
    }

    const fusion = this.framework ?? this.#frameworkCtrl.value;
    if (!fusion?.modules) {
      return;
    }

    try {
      const disco = fusion.modules.serviceDiscovery;
      // Detect mock serviceDiscovery clients (no real people endpoint reachable offline)
      const isMockClient =
        disco &&
        typeof disco === 'object' &&
        'constructor' in disco &&
        disco.constructor?.name?.toLowerCase().includes('mock');

      if (isMockClient) {
        if (generation === this.#syncGeneration) {
          this.activeResolver = createMockPersonResolver({ delayMs: 0 });
        }
        return;
      }

      const client = await disco.createClient('people');
      if (generation === this.#syncGeneration) {
        this.activeResolver = createFusionPersonResolver(client);
      }
    } catch {
      if (generation === this.#syncGeneration) {
        this.activeResolver = createMockPersonResolver({ delayMs: 0 });
      }
    }
  }

  protected override render() {
    return html`
      <fwc-person-provider .resolver=${this.activeResolver}>
        <slot></slot>
      </fwc-person-provider>
    `;
  }
}

if (
  typeof customElements !== 'undefined' &&
  !customElements.get(FWC_FRAMEWORK_PERSON_PROVIDER_TAG)
) {
  customElements.define(FWC_FRAMEWORK_PERSON_PROVIDER_TAG, FwcFrameworkPersonProviderElement);
}

declare global {
  interface HTMLElementTagNameMap {
    [FWC_FRAMEWORK_PERSON_PROVIDER_TAG]: FwcFrameworkPersonProviderElement;
  }
}
