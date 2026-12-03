import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import type { FusionProgressColor, FusionProgressSize } from './fusion-circular-progress.js';

export const FUSION_DOTS_PROGRESS_TAG = 'fusion-dots-progress';

/**
 * Fusion three-dot pulsing progress indicator styled with EDS v2 tokens.
 *
 * @element fusion-dots-progress
 */
export class FusionDotsProgress extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      vertical-align: middle;
    }

    .dots {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }

    .dots[data-size='x-small'] {
      gap: 3px;
      --dot-size: 4px;
    }

    .dots[data-size='small'] {
      gap: 4px;
      --dot-size: 6px;
    }

    .dots[data-size='medium'] {
      gap: 6px;
      --dot-size: 8px;
    }

    .dots[data-size='large'] {
      gap: 8px;
      --dot-size: 10px;
    }

    .dots[data-size='x-large'] {
      gap: 10px;
      --dot-size: 12px;
    }

    .dots[data-color='primary'] {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    .dots[data-color='neutral'] {
      color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    .dots[data-color='success'] {
      color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    .dots[data-color='warning'] {
      color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    .dots[data-color='danger'] {
      color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    .dot {
      width: var(--dot-size, 8px);
      height: var(--dot-size, 8px);
      border-radius: var(--eds-spacing-border-radius-pill);
      background-color: currentColor;
      animation: fusion-dots-pulse 1.2s ease-in-out infinite;
    }

    .dot:nth-child(2) {
      animation-delay: 0.2s;
    }

    .dot:nth-child(3) {
      animation-delay: 0.4s;
    }

    @keyframes fusion-dots-pulse {
      0%,
      80%,
      100% {
        opacity: 0.25;
        transform: scale(0.8);
      }
      40% {
        opacity: 1;
        transform: scale(1);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .dot {
        animation: none;
        opacity: 0.7;
      }
    }
  `;

  @property({ type: String, reflect: true })
  size: FusionProgressSize = 'medium';

  @property({ type: String, reflect: true })
  color: FusionProgressColor = 'primary';

  @property({ type: String })
  label = 'Loading';

  override render() {
    return html`
      <span
        class="dots"
        part="dots"
        role="progressbar"
        aria-label=${this.label}
        data-size=${this.size}
        data-color=${this.color}
      >
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </span>
    `;
  }
}

export function defineFusionDotsProgress(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_DOTS_PROGRESS_TAG)) {
    customElements.define(FUSION_DOTS_PROGRESS_TAG, FusionDotsProgress);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_DOTS_PROGRESS_TAG]: FusionDotsProgress;
  }
}
