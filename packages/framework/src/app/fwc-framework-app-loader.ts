import type { Fusion } from '@equinor/fusion-framework';
import type {
  AppConfig,
  AppEnv,
  AppManifest,
  AppModuleProvider,
  AppScriptModule,
} from '@equinor/fusion-framework-module-app';
import { css, html, LitElement, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { Subscription } from 'rxjs';
import { FusionFrameworkController } from '../context.js';

export const FWC_FRAMEWORK_APP_LOADER_TAG = 'fwc-framework-app-loader';

export interface FwcAppLoadedDetail {
  appKey: string;
  manifest: AppManifest;
  config: AppConfig;
}

export interface FwcAppErrorDetail {
  appKey: string;
  error: unknown;
}

type AppLoaderState = 'idle' | 'loading' | 'ready' | 'error';

type FusionWithApp = Fusion & {
  modules: Fusion['modules'] & {
    app?: AppModuleProvider;
  };
};

/**
 * Loads, mounts, and manages the lifecycle of a Fusion application resolved from
 * the ancestor `<fwc-framework>`'s `app` module (`<fwc-framework-app-module>`).
 *
 * Mounts the application into an isolated light-DOM container element so CSS and
 * framework portals behave predictably, and runs the app's teardown callback
 * whenever `app-key` or `tag` changes or the element disconnects.
 *
 * @element fwc-framework-app-loader
 * @slot loading - Custom loading state UI.
 * @slot error - Custom error state UI.
 * @fires fwc-app-loaded - Dispatched with `{ appKey, manifest, config }` after mount.
 * @fires fwc-app-error - Dispatched with `{ appKey, error }` if loading or rendering fails.
 */
export class FwcFrameworkAppLoaderElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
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

    .mount-host[hidden] {
      display: none;
    }
  `;

  /** Unique Fusion application key to load and mount. */
  @property({ type: String, attribute: 'app-key', reflect: true })
  appKey = '';

  /** Optional application build/version tag (defaults to latest). */
  @property({ type: String, reflect: true })
  tag?: string;

  /** Optional router basename forwarded to the application via `env.basename`. */
  @property({ type: String })
  basename?: string;

  /** Optional custom props forwarded to the application via `env.props`. */
  @property({ attribute: false })
  appProps?: unknown;

  /** Optional explicit Fusion instance overriding `@lit/context` / `window.Fusion`. */
  @property({ attribute: false })
  framework?: Fusion;

  @state()
  private loaderState: AppLoaderState = 'idle';

  @state()
  private errorMessage = '';

  readonly #frameworkCtrl = new FusionFrameworkController(this, {
    onChange: () => {
      this.#scheduleLoad();
    },
  });

  #subscription?: Subscription;
  #teardown?: VoidFunction;
  #mountContainer?: HTMLDivElement;
  #loadGeneration = 0;

  override connectedCallback(): void {
    super.connectedCallback();
    this.#ensureMountContainer();
    this.#scheduleLoad();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (
      changed.has('appKey') ||
      changed.has('tag') ||
      changed.has('framework') ||
      changed.has('basename') ||
      changed.has('appProps')
    ) {
      this.#scheduleLoad();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#loadGeneration++;
    this.#cleanupMountedApp();
  }

  #resolveFusion(): FusionWithApp | undefined {
    return (this.framework ?? this.#frameworkCtrl.value) as FusionWithApp | undefined;
  }

  #ensureMountContainer(): HTMLDivElement {
    if (!this.#mountContainer) {
      const container = document.createElement('div');
      container.className = 'fwc-app-mount';
      container.setAttribute('data-fwc-app-mount', '');
      this.#mountContainer = container;
      this.appendChild(container);
    } else if (this.#mountContainer.parentNode !== this) {
      this.appendChild(this.#mountContainer);
    }
    return this.#mountContainer;
  }

  #cleanupMountedApp(): void {
    this.#subscription?.unsubscribe();
    this.#subscription = undefined;

    const teardown = this.#teardown;
    this.#teardown = undefined;
    if (typeof teardown === 'function') {
      try {
        teardown();
      } catch {
        // Ignore app teardown exceptions during unmount.
      }
    }

    if (this.#mountContainer) {
      this.#mountContainer.replaceChildren();
    }
  }

  #scheduleLoad(): void {
    if (!this.isConnected) {
      return;
    }

    const appKey = this.appKey.trim();
    const fusion = this.#resolveFusion();

    this.#cleanupMountedApp();
    const generation = ++this.#loadGeneration;

    if (!appKey || !fusion) {
      this.loaderState = 'idle';
      this.errorMessage = '';
      return;
    }

    const appProvider = fusion.modules?.app;
    if (!appProvider) {
      this.#fail(
        appKey,
        new Error(
          'fwc-framework-app-loader: app module is not registered on the Fusion Framework instance. Add <fwc-framework-app-module slot="modules"> inside <fwc-framework>.',
        ),
      );
      return;
    }

    this.loaderState = 'loading';
    this.errorMessage = '';

    try {
      appProvider.setCurrentApp(this.tag ? { appKey, tag: this.tag } : appKey);
      const currentApp = appProvider.current;
      if (!currentApp) {
        throw new Error(`fwc-framework-app-loader: unable to resolve app "${appKey}".`);
      }

      this.#subscription = currentApp.initialize().subscribe({
        next: ({ manifest, script, config }) => {
          if (generation !== this.#loadGeneration) {
            return;
          }
          this.#mountApp(fusion, appKey, manifest, script, config);
        },
        error: (error) => {
          if (generation !== this.#loadGeneration) {
            return;
          }
          this.#fail(appKey, error);
        },
      });
    } catch (error) {
      this.#fail(appKey, error);
    }
  }

  #mountApp(
    fusion: FusionWithApp,
    appKey: string,
    manifest: AppManifest,
    script: AppScriptModule,
    config: AppConfig,
  ): void {
    try {
      const renderFn =
        typeof script.renderApp === 'function'
          ? script.renderApp
          : typeof script.default === 'function'
            ? script.default
            : undefined;

      if (!renderFn) {
        throw new Error(
          `fwc-framework-app-loader: script module for "${appKey}" exports neither renderApp nor default.`,
        );
      }

      const mountEl = this.#ensureMountContainer();
      mountEl.replaceChildren();

      const env: AppEnv = {
        basename: this.basename,
        manifest,
        config,
        props: this.appProps,
      };

      const maybeTeardown = renderFn(mountEl, {
        fusion,
        env,
        onError: (err) => this.#fail(appKey, err),
      });

      if (typeof maybeTeardown === 'function') {
        this.#teardown = maybeTeardown;
      }

      this.loaderState = 'ready';
      this.dispatchEvent(
        new CustomEvent<FwcAppLoadedDetail>('fwc-app-loaded', {
          detail: { appKey, manifest, config },
          bubbles: true,
          composed: true,
        }),
      );
    } catch (error) {
      this.#fail(appKey, error);
    }
  }

  #fail(appKey: string, error: unknown): void {
    this.loaderState = 'error';
    this.errorMessage = error instanceof Error ? error.message : String(error);
    this.dispatchEvent(
      new CustomEvent<FwcAppErrorDetail>('fwc-app-error', {
        detail: { appKey, error },
        bubbles: true,
        composed: true,
      }),
    );
  }

  protected override render() {
    return html`
      ${
        this.loaderState === 'loading'
          ? html`<slot name="loading">
              <div class="status-box" role="status" aria-live="polite">
                Loading application ${this.appKey}…
              </div>
            </slot>`
          : this.loaderState === 'error'
            ? html`<slot name="error">
                <div class="status-box status-box--error" role="alert">
                  Failed to load application "${this.appKey}": ${this.errorMessage}
                </div>
              </slot>`
            : null
      }
      <div class="mount-host" ?hidden=${this.loaderState !== 'ready'}>
        <slot></slot>
      </div>
    `;
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(FWC_FRAMEWORK_APP_LOADER_TAG)) {
  customElements.define(FWC_FRAMEWORK_APP_LOADER_TAG, FwcFrameworkAppLoaderElement);
}

declare global {
  interface HTMLElementTagNameMap {
    [FWC_FRAMEWORK_APP_LOADER_TAG]: FwcFrameworkAppLoaderElement;
  }
}
