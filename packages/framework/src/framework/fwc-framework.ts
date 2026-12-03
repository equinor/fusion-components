import { FrameworkConfigurator, type Fusion, type FusionModules } from '@equinor/fusion-framework';
import {
  enableServiceDiscoveryMock,
  FrameworkMockConfigurator,
} from '@equinor/fusion-framework/mock';
import type { AccountInfo } from '@equinor/fusion-framework-module-msal';
import { ContextConsumer, ContextProvider } from '@lit/context';
import { css, html, LitElement, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  fusionFrameworkContext,
  getWindowFusion,
  isFusionFrameworkModuleElement,
} from '../context.js';
import { createTokenMsalProvider, type TokenProviderFn } from '../token-provider.js';

export const FWC_FRAMEWORK_TAG = 'fwc-framework';

export type FrameworkAuthMode = 'inherit' | 'msal' | 'popup' | 'token-provider' | 'mock';

export type FrameworkConfigureFn = (configurator: FrameworkConfigurator) => void | Promise<void>;

export interface DeclarativeFrameworkJsonConfig {
  auth?: {
    mode?: FrameworkAuthMode;
    clientId?: string;
    tenantId?: string;
    callbackUrl?: string;
    code?: string;
    loginHint?: string;
    requiresAuth?: boolean;
  };
  discovery?: {
    url?: string;
    scopes?: string[];
  };
  httpClients?: Record<string, { baseUri: string; defaultScopes?: string[] }>;
}

export interface FwcFrameworkReadyDetail {
  fusion: Fusion;
}

export interface FwcFrameworkErrorDetail {
  error: unknown;
}

type FrameworkLifecycleState = 'idle' | 'loading' | 'unauthenticated' | 'ready' | 'error';

function parseCommaList(value?: string): string[] | undefined {
  if (!value) {
    return undefined;
  }
  const items = value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return items.length > 0 ? items : undefined;
}

/**
 * Declarative Fusion Framework host element.
 *
 * Configures `FrameworkConfigurator`'s 7 default core modules (`event`, `auth`,
 * `http`, `serviceDiscovery`, `services`, `context`, `telemetry`) directly via
 * attributes/properties, composes optional additional `<fwc-framework-*>` module
 * elements placed in `slot="modules"`, and distributes the initialized `Fusion`
 * instance to descendants via `@lit/context`.
 *
 * @element fwc-framework
 * @slot - Default content rendered once the framework is initialized and ready.
 * @slot modules - Hidden slot for optional `<fwc-framework-*>` module loader elements.
 * @slot config - Optional `<script type="application/json" slot="config">` declarative JSON config.
 * @slot loading - Custom loading state UI (defaults to EDS-styled loading indicator).
 * @slot unauthenticated - Custom sign-in UI when interactive authentication is required.
 * @slot error - Custom error UI when framework initialization fails.
 * @fires fwc-framework-ready - Dispatched with `{ fusion }` once initialized.
 * @fires fwc-framework-error - Dispatched with `{ error }` on initialization failure.
 */
export class FwcFrameworkElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }

    .hidden-slot {
      display: none;
    }

    .status-box {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm, 0.75rem);
      padding: var(--eds-spacing-vertical-sm, 0.75rem) var(--eds-spacing-horizontal-md, 1rem);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      font-family: inherit;
      font-size: 0.875rem;
    }

    .status-box--error {
      border-color: var(--eds-color-border-danger-medium, #eb0037);
      background-color: var(--eds-color-bg-danger-surface, #fff5f5);
      color: var(--eds-color-text-danger-strong, #2e1414);
    }

    .sign-in-btn {
      appearance: none;
      border: 0;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      padding: 0.45rem 0.9rem;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
    }

    .sign-in-btn:hover {
      background-color: var(--eds-color-bg-accent-fill-emphasis-hover, #195960);
    }
  `;

  /** Authentication mode for the built-in `auth` (MSAL) module. */
  @property({ type: String, attribute: 'auth-mode', reflect: true })
  authMode: FrameworkAuthMode = 'inherit';

  /** Entra ID / MSAL application client ID. */
  @property({ type: String, attribute: 'auth-client-id' })
  authClientId?: string;

  /** Entra ID / MSAL tenant ID. */
  @property({ type: String, attribute: 'auth-tenant-id' })
  authTenantId?: string;

  /** Optional redirect / callback URL for MSAL browser flows. */
  @property({ type: String, attribute: 'auth-callback-url' })
  authCallbackUrl?: string;

  /** Optional backend-issued SPA authorization code for MSAL exchange. */
  @property({ type: String, attribute: 'auth-code' })
  authCode?: string;

  /** Optional preferred username/UPN login hint for SSO. */
  @property({ type: String, attribute: 'auth-login-hint' })
  authLoginHint?: string;

  /** Whether authentication is required during bootstrap (defaults to `true`). */
  @property({ type: Boolean, attribute: 'requires-auth' })
  requiresAuth = true;

  /** Base URI of the Fusion service discovery registry. */
  @property({ type: String, attribute: 'discovery-url' })
  discoveryUrl?: string;

  /** Comma-separated default OAuth scopes for service discovery. */
  @property({ type: String, attribute: 'discovery-scopes' })
  discoveryScopes?: string;

  /** When true, holds bootstrap until `defer` is removed or `.start()` is called. */
  @property({ type: Boolean, reflect: true })
  defer = false;

  /** Pre-initialized Fusion instance to attach without creating or disposing one. */
  @property({ attribute: false })
  framework?: Fusion;

  /** Optional programmatic configurator hook executed before module initialization. */
  @property({ attribute: false })
  configure?: FrameworkConfigureFn;

  /** Host-supplied token callback used when `auth-mode="token-provider"`. */
  @property({ attribute: false })
  tokenProvider?: TokenProviderFn;

  /** Optional account info associated with `tokenProvider`. */
  @property({ attribute: false })
  tokenAccount?: AccountInfo | null;

  @state()
  private lifecycleState: FrameworkLifecycleState = 'idle';

  @state()
  private errorMessage = '';

  readonly #provider = new ContextProvider(this, {
    context: fusionFrameworkContext,
    initialValue: undefined,
  });

  #parentFusion: Fusion | undefined;
  #ownedFusion: Fusion | undefined;
  #bootGeneration = 0;
  #initialized = false;

  constructor() {
    super();
    new ContextConsumer(this, {
      context: fusionFrameworkContext,
      subscribe: false,
      callback: (parent) => {
        if (parent && parent !== this.#ownedFusion && parent !== this.framework) {
          this.#parentFusion = parent;
        }
      },
    });
  }

  /** Currently active `Fusion` instance provided by this host. */
  public get instance(): Fusion | undefined {
    return this.#provider.value;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.defer && !this.#initialized) {
      void this.start();
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('framework') && this.framework) {
      this.#disposeOwned();
      this.#initialized = true;
      this.#setReady(this.framework);
      return;
    }

    if (changed.has('defer') && !this.defer && !this.#initialized) {
      void this.start();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#bootGeneration++;
    this.#disposeOwned();
    this.#initialized = false;
  }

  /**
   * Starts framework initialization if not already running or ready.
   * Safe to invoke manually when using the `defer` attribute.
   */
  public async start(): Promise<Fusion | undefined> {
    if (this.framework) {
      this.#initialized = true;
      this.#setReady(this.framework);
      return this.framework;
    }

    if (this.#initialized && this.#provider.value) {
      return this.#provider.value;
    }

    const generation = ++this.#bootGeneration;
    this.lifecycleState = 'loading';
    this.errorMessage = '';

    try {
      const jsonConfig = this.#readDeclarativeJsonConfig();
      const effectiveMode = this.authMode || jsonConfig?.auth?.mode || 'inherit';

      // Pure inherit shortcut: if no extra modules, no configure hook, and no custom discovery
      // are requested and a parent/window Fusion already exists, re-expose it without cloning.
      const moduleEls = this.#collectModuleElements();
      const parentRef = this.#parentFusion ?? getWindowFusion();

      const configurator =
        effectiveMode === 'mock'
          ? new FrameworkMockConfigurator()
          : new FrameworkConfigurator({ httpTelemetry: false });

      this.#applyCoreConfig(configurator, effectiveMode, jsonConfig, Boolean(parentRef));

      // Wait for any custom elements placed in `slot="modules"` to finish upgrading.
      if (moduleEls.length > 0) {
        const tagNames = new Set(
          moduleEls.map((el) => el.localName).filter((name) => name.includes('-')),
        );
        await Promise.all([...tagNames].map((name) => customElements.whenDefined(name)));

        if (generation !== this.#bootGeneration) {
          return undefined;
        }

        for (const el of moduleEls) {
          if (isFusionFrameworkModuleElement(el)) {
            await el.configure(configurator);
          }
        }
      }

      if (this.configure) {
        await this.configure(configurator);
      }

      if (generation !== this.#bootGeneration) {
        return undefined;
      }

      const modules = await configurator.initialize<FusionModules>(parentRef?.modules);

      if (generation !== this.#bootGeneration) {
        await this.#safeDisposeModules(modules);
        return undefined;
      }

      const fusion: Fusion = { modules };
      this.#ownedFusion = fusion;
      this.#initialized = true;

      if (effectiveMode === 'popup' && this.requiresAuth && !modules.auth?.account) {
        this.#provider.setValue(fusion);
        this.lifecycleState = 'unauthenticated';
        return fusion;
      }

      this.#setReady(fusion);
      return fusion;
    } catch (error) {
      if (generation !== this.#bootGeneration) {
        return undefined;
      }
      this.lifecycleState = 'error';
      this.errorMessage = error instanceof Error ? error.message : String(error);
      this.dispatchEvent(
        new CustomEvent<FwcFrameworkErrorDetail>('fwc-framework-error', {
          detail: { error },
          bubbles: true,
          composed: true,
        }),
      );
      return undefined;
    }
  }

  /**
   * Disposes any owned `Fusion` instance and re-runs full module configuration
   * and initialization from current attributes, slots, and callbacks.
   */
  public async reinitialize(): Promise<Fusion | undefined> {
    this.#disposeOwned();
    this.#initialized = false;
    this.#provider.setValue(undefined);
    return this.start();
  }

  #setReady(fusion: Fusion): void {
    this.#provider.setValue(fusion);
    this.lifecycleState = 'ready';
    this.dispatchEvent(
      new CustomEvent<FwcFrameworkReadyDetail>('fwc-framework-ready', {
        detail: { fusion },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #collectModuleElements(): HTMLElement[] {
    return Array.from(this.children).filter(
      (child): child is HTMLElement =>
        child instanceof HTMLElement && child.getAttribute('slot') === 'modules',
    );
  }

  #readDeclarativeJsonConfig(): DeclarativeFrameworkJsonConfig | undefined {
    const script = Array.from(this.children).find(
      (child): child is HTMLScriptElement =>
        child.tagName === 'SCRIPT' &&
        child.getAttribute('slot') === 'config' &&
        (child.getAttribute('type') === 'application/json' || !child.getAttribute('type')),
    );
    if (!script?.textContent?.trim()) {
      return undefined;
    }
    return JSON.parse(script.textContent) as DeclarativeFrameworkJsonConfig;
  }

  #applyCoreConfig(
    configurator: FrameworkConfigurator,
    mode: FrameworkAuthMode,
    jsonConfig?: DeclarativeFrameworkJsonConfig,
    hasParentRef = false,
  ): void {
    const authCfg = jsonConfig?.auth;
    const clientId = this.authClientId ?? authCfg?.clientId;
    const tenantId = this.authTenantId ?? authCfg?.tenantId;
    const callbackUrl = this.authCallbackUrl ?? authCfg?.callbackUrl;
    const authCode = this.authCode ?? authCfg?.code;
    const loginHint = this.authLoginHint ?? authCfg?.loginHint;
    const requiresAuth = authCfg?.requiresAuth ?? this.requiresAuth;

    if (mode === 'token-provider') {
      if (!this.tokenProvider) {
        throw new Error(
          'fwc-framework: auth-mode="token-provider" requires a `.tokenProvider` callback.',
        );
      }
      const provider = createTokenMsalProvider(this.tokenProvider, this.tokenAccount ?? null);
      configurator.configureMsal((builder) => {
        builder.setProvider(provider);
        builder.setRequiresAuth(false);
      }, false);
    } else if (mode === 'msal' || mode === 'popup') {
      configurator.configureMsal(
        (builder) => {
          if (clientId && tenantId) {
            builder.setClientConfig({
              auth: {
                clientId,
                tenantId,
                ...(callbackUrl ? { redirectUri: callbackUrl } : {}),
              },
            });
          }
          if (authCode) {
            builder.setAuthCode(authCode);
          }
          if (loginHint) {
            builder.setLoginHint(loginHint);
          }
          // In popup mode, defer interactive login to an explicit user click gesture so
          // browser popup blockers do not reject login during initial bootstrap.
          builder.setRequiresAuth(mode === 'popup' ? false : requiresAuth);
        },
        mode === 'popup' ? false : requiresAuth,
      );
    } else if (mode === 'inherit') {
      // No explicit client config: module-msal Priority 2 hoists init.ref.auth if present.
      if (authCode || loginHint) {
        configurator.configureMsal((builder) => {
          if (authCode) {
            builder.setAuthCode(authCode);
          }
          if (loginHint) {
            builder.setLoginHint(loginHint);
          }
        }, requiresAuth);
      }
    }

    const discoveryUrl = this.discoveryUrl ?? jsonConfig?.discovery?.url;
    const discoveryScopes = parseCommaList(this.discoveryScopes) ?? jsonConfig?.discovery?.scopes;

    if (discoveryUrl) {
      configurator.configureServiceDiscovery({
        client: {
          baseUri: discoveryUrl,
          ...(discoveryScopes ? { defaultScopes: discoveryScopes } : {}),
        },
      });
    } else if (mode !== 'mock' && !hasParentRef) {
      // Allow minimal standalone/embedded hosts (e.g. token-provider + named HTTP clients)
      // to boot without requiring a live service-discovery registry URL.
      enableServiceDiscoveryMock(configurator);
    }

    if (jsonConfig?.httpClients) {
      for (const [name, opts] of Object.entries(jsonConfig.httpClients)) {
        configurator.configureHttpClient(name, opts);
      }
    }
  }

  async #handleInteractiveSignIn(): Promise<void> {
    const fusion = this.#ownedFusion ?? this.#provider.value;
    if (!fusion?.modules?.auth) {
      return;
    }
    try {
      await fusion.modules.auth.login({
        request: { scopes: ['User.Read'] },
        behavior: 'popup',
      });
      this.#setReady(fusion);
    } catch (error) {
      this.lifecycleState = 'error';
      this.errorMessage = error instanceof Error ? error.message : String(error);
      this.dispatchEvent(
        new CustomEvent<FwcFrameworkErrorDetail>('fwc-framework-error', {
          detail: { error },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  #disposeOwned(): void {
    const owned = this.#ownedFusion;
    this.#ownedFusion = undefined;
    if (owned?.modules) {
      void this.#safeDisposeModules(owned.modules);
    }
  }

  async #safeDisposeModules(modules: unknown): Promise<void> {
    if (
      modules &&
      typeof modules === 'object' &&
      'dispose' in modules &&
      typeof (modules as { dispose?: () => unknown }).dispose === 'function'
    ) {
      try {
        await (modules as { dispose: () => unknown }).dispose();
      } catch {
        // Ignore best-effort teardown errors during element disconnect.
      }
    }
  }

  protected override render() {
    return html`
      <div class="hidden-slot">
        <slot name="modules"></slot>
        <slot name="config"></slot>
      </div>
      ${
        this.lifecycleState === 'loading' || this.lifecycleState === 'idle'
          ? html`<slot name="loading">
              <div class="status-box" role="status" aria-live="polite">
                Initializing Fusion Framework…
              </div>
            </slot>`
          : this.lifecycleState === 'unauthenticated'
            ? html`<slot name="unauthenticated">
                <div class="status-box">
                  <span>Sign in to continue</span>
                  <button
                    type="button"
                    class="sign-in-btn"
                    @click=${this.#handleInteractiveSignIn}
                  >
                    Sign in
                  </button>
                </div>
              </slot>`
            : this.lifecycleState === 'error'
              ? html`<slot name="error">
                  <div class="status-box status-box--error" role="alert">
                    Failed to initialize Fusion Framework: ${this.errorMessage}
                  </div>
                </slot>`
              : html`<slot></slot>`
      }
    `;
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(FWC_FRAMEWORK_TAG)) {
  customElements.define(FWC_FRAMEWORK_TAG, FwcFrameworkElement);
}

declare global {
  interface HTMLElementTagNameMap {
    [FWC_FRAMEWORK_TAG]: FwcFrameworkElement;
  }
}
