import '@equinor/fusion-components-web-a2ui/surface';
import type {
  ActionPayload,
  FusionA2uiErrorDetail,
  FusionA2uiSurface,
  ProcessableMessage,
} from '@equinor/fusion-components-web-a2ui';
import type { Fusion } from '@equinor/fusion-framework';
import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { FusionFrameworkController } from '../context.js';
import '../providers/fwc-framework-person-provider.js';

export const FWC_FRAMEWORK_A2UI_HOST_TAG = 'fwc-framework-a2ui-host';

/**
 * Fusion Framework-connected A2UI surface host.
 *
 * Consumes `fusionFrameworkContext`, wraps `<fwc-framework-person-provider>` and
 * `<fwc-a2ui-surface>`, forwards A2UI surface inputs, and relays
 * `fusion-a2ui-action` and `fusion-a2ui-error` events.
 *
 * Security invariant: `<fwc-framework-*>` module loader elements are never
 * exposed inside the A2UI catalog rendered by `<fwc-a2ui-surface>`.
 *
 * @element fwc-framework-a2ui-host
 * @fires fusion-a2ui-action - Relayed when a component in the surface dispatches an A2UI action.
 * @fires fusion-a2ui-error - Relayed when A2UI message processing reports errors.
 */
export class FwcFrameworkA2uiHostElement extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
  `;

  /** Optional externally managed A2UI SurfaceModel. */
  @property({ attribute: false })
  surface?: FusionA2uiSurface['surface'];

  /** Declarative A2UI v1.0 messages to render inside `<fwc-a2ui-surface>`. */
  @property({ attribute: false })
  messages?: readonly ProcessableMessage[];

  /** Optional surface ID when `messages` contains multiple surfaces. */
  @property({ type: String, attribute: 'surface-id', reflect: true })
  surfaceId?: string;

  /** Optional allowlisted A2UI catalogs (defaults to Fusion's standard UI catalog). */
  @property({ attribute: false })
  catalogs?: FusionA2uiSurface['catalogs'];

  /** Force mock person resolution on the wrapped `<fwc-framework-person-provider>`. */
  @property({ type: Boolean, reflect: true })
  mock = false;

  /** Optional explicit Fusion instance overriding `@lit/context` / `window.Fusion`. */
  @property({ attribute: false })
  framework?: Fusion;

  readonly #frameworkCtrl = new FusionFrameworkController(this);

  /** Resolved Fusion Framework instance available to host action handlers. */
  public get fusion(): Fusion | undefined {
    return this.framework ?? this.#frameworkCtrl.value;
  }

  #relayAction = (event: Event): void => {
    event.stopPropagation();
    const detail = (event as CustomEvent<ActionPayload>).detail;
    this.dispatchEvent(
      new CustomEvent<ActionPayload>('fusion-a2ui-action', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  };

  #relayError = (event: Event): void => {
    event.stopPropagation();
    const detail = (event as CustomEvent<FusionA2uiErrorDetail>).detail;
    this.dispatchEvent(
      new CustomEvent<FusionA2uiErrorDetail>('fusion-a2ui-error', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  };

  protected override render() {
    return html`
      <fwc-framework-person-provider .framework=${this.fusion} ?mock=${this.mock}>
        <fwc-a2ui-surface
          .surface=${this.surface}
          .messages=${this.messages}
          .surfaceId=${this.surfaceId}
          .catalogs=${this.catalogs}
          @fusion-a2ui-action=${this.#relayAction}
          @fusion-a2ui-error=${this.#relayError}
        ></fwc-a2ui-surface>
      </fwc-framework-person-provider>
    `;
  }
}

if (typeof customElements !== 'undefined' && !customElements.get(FWC_FRAMEWORK_A2UI_HOST_TAG)) {
  customElements.define(FWC_FRAMEWORK_A2UI_HOST_TAG, FwcFrameworkA2uiHostElement);
}

declare global {
  interface HTMLElementTagNameMap {
    [FWC_FRAMEWORK_A2UI_HOST_TAG]: FwcFrameworkA2uiHostElement;
  }
}
