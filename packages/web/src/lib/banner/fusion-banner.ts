import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionIcon, type FusionIconName } from '../icon/fusion-icon.js';
import { defineFusionIconButton } from '../icon-button/fusion-icon-button.js';

export const FUSION_BANNER_TAG = 'fwc-banner';

export type FusionBannerTone = 'info' | 'warning' | 'danger' | 'success' | 'neutral';
export type FusionBannerVariant = FusionBannerTone;

export interface FusionBannerCloseDetail {
  tone: FusionBannerTone;
}

const DEFAULT_TONE_ICON: Record<FusionBannerTone, FusionIconName> = {
  info: 'info_circle',
  warning: 'warning_outlined',
  danger: 'error_outlined',
  success: 'check_circle_outlined',
  neutral: 'info_circle',
};

function hasNamedSlotChild(host: HTMLElement, slotName: string): boolean {
  for (const child of host.children) {
    if (child.getAttribute('slot') === slotName) {
      return true;
    }
  }
  return false;
}

/**
 * Fusion status banner styled with EDS v2 surface, border, and semantic ink tokens.
 *
 * @element fwc-banner
 * @slot icon - Custom leading icon (defaults to a semantic EDS icon matching `tone`).
 * @slot - Banner message content (falls back to `message` property).
 * @slot actions - Trailing action controls.
 * @fires close - Fired when the dismiss button is activated.
 * @fires fusion-close - Namespaced close event fired alongside `close`.
 */
export class FusionBanner extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: inherit;
    }

    .banner {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm, 0.75rem);
      padding-block: var(--eds-spacing-inset-sm-vertical-squared, 0.75rem);
      padding-inline: var(--eds-spacing-inset-md-horizontal, 1rem);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      border: 1px solid var(--eds-color-border-info-medium, #0084c4);
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
      box-sizing: border-box;
    }

    .banner[data-tone='info'] {
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      border-color: var(--eds-color-border-info-medium, #0084c4);
      --_banner-icon-color: var(--eds-color-text-info-subtle, #004f75);
    }

    .banner[data-tone='warning'] {
      background-color: var(--eds-color-bg-warning-surface, #ffe7d6);
      border-color: var(--eds-color-border-warning-medium, #ff9200);
      --_banner-icon-color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .banner[data-tone='danger'] {
      background-color: var(--eds-color-bg-danger-surface, #ffc1c1);
      border-color: var(--eds-color-border-danger-medium, #eb0000);
      --_banner-icon-color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .banner[data-tone='success'] {
      background-color: var(--eds-color-bg-success-surface, #e6faec);
      border-color: var(--eds-color-border-success-medium, #4bb748);
      --_banner-icon-color: var(--eds-color-text-success-subtle, #206b2e);
    }

    .banner[data-tone='neutral'] {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-neutral-medium, #bebebe);
      --_banner-icon-color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--_banner-icon-color, var(--eds-color-text-info-subtle, #004f75));
      --fusion-icon-size: 20px;
    }

    .message {
      flex: 1 1 auto;
      min-width: 0;
    }

    .actions {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      flex-shrink: 0;
    }

    .actions[hidden] {
      display: none;
    }
  `;

  /** Semantic visual tone (`info`, `warning`, `danger`, `success`, `neutral`). */
  @property({ type: String, reflect: true })
  tone?: FusionBannerTone;

  /** Alias for `tone`. */
  @property({ type: String, reflect: true })
  variant?: FusionBannerVariant;

  /** Optional EDS icon name override. Defaults to the semantic icon for `tone`. */
  @property({ type: String, reflect: true })
  icon?: FusionIconName;

  /** Fallback message text when no default slot content is provided. */
  @property({ type: String })
  message?: string;

  /** Show a dismiss icon button that fires `close` and `fusion-close`. */
  @property({ type: Boolean, reflect: true })
  dismissible = false;

  /** Accessible label for the dismiss button. */
  @property({ type: String, attribute: 'close-label' })
  closeLabel = 'Dismiss';

  private get effectiveTone(): FusionBannerTone {
    return this.tone ?? this.variant ?? 'info';
  }

  private handleActionsSlotChange(): void {
    this.requestUpdate();
  }

  private handleDismiss(): void {
    const detail: FusionBannerCloseDetail = { tone: this.effectiveTone };
    this.dispatchEvent(new CustomEvent('close', { detail, bubbles: true, composed: true }));
    this.dispatchEvent(new CustomEvent('fusion-close', { detail, bubbles: true, composed: true }));
  }

  override render() {
    const tone = this.effectiveTone;
    const iconName = this.icon ?? DEFAULT_TONE_ICON[tone];
    const isAlert = tone === 'danger' || tone === 'warning';
    const ariaLive = tone === 'danger' ? 'assertive' : 'polite';
    const hasActions = hasNamedSlotChild(this, 'actions');

    return html`
      <div
        class="banner"
        part="banner"
        role=${isAlert ? 'alert' : 'status'}
        aria-live=${ariaLive}
        data-tone=${tone}
      >
        <span class="icon" part="icon">
          <slot name="icon">
            ${iconName ? html`<fwc-icon name=${iconName}></fwc-icon>` : nothing}
          </slot>
        </span>

        <div class="message" part="message">
          <slot>${this.message ?? nothing}</slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!hasActions && !this.dismissible}>
          <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          ${
            this.dismissible
              ? html`
                  <fwc-icon-button
                    part="dismiss"
                    icon="close"
                    size="x-small"
                    color="neutral"
                    label=${this.closeLabel}
                    @fusion-click=${this.handleDismiss}
                  ></fwc-icon-button>
                `
              : nothing
          }
        </div>
      </div>
    `;
  }
}

export function defineFusionBanner(): void {
  defineFusionIcon();
  defineFusionIconButton();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_BANNER_TAG)) {
    customElements.define(FUSION_BANNER_TAG, FusionBanner);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_BANNER_TAG]: FusionBanner;
  }
}
