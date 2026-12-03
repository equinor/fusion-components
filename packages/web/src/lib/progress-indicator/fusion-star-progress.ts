import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import type { FusionProgressColor, FusionProgressSize } from './fusion-circular-progress.js';

export const FUSION_STAR_PROGRESS_TAG = 'fusion-star-progress';

const NAMED_STAR_SIZES: Record<FusionProgressSize, number> = {
  'x-small': 20,
  small: 28,
  medium: 40,
  large: 56,
  'x-large': 72,
};

/**
 * Fusion Equinor-star animated progress indicator with optional status text,
 * styled with EDS v2 tokens and Equinor Energy Red by default.
 *
 * @element fusion-star-progress
 * @slot - Optional text displayed beneath the star indicator.
 */
export class FusionStarProgress extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-vertical-xs);
      font-family: inherit;
      color: var(--fwc-star-progress-color, #ff1243);
      --_star-size: var(--fwc-star-progress-size, 200);
    }

    :host([color='primary']) {
      color: var(--fwc-star-progress-color, #ff1243);
    }

    :host([color='neutral']) {
      color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    :host([color='success']) {
      color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    :host([color='warning']) {
      color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    :host([color='danger']) {
      color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    svg {
      display: block;
      height: calc(var(--_star-size) * 1px);
      width: calc(var(--_star-size) / 1.2 * 1px);
      fill: currentColor;
    }

    .graphics path {
      fill: currentColor;
      animation: fusion-star-fade 1.3s linear infinite;
    }

    .graphics path:nth-child(2) {
      animation-delay: 0.3s;
    }

    .graphics path:nth-child(3) {
      animation-delay: 0.4s;
    }

    .graphics path:nth-child(4) {
      animation-delay: 0.6s;
    }

    .graphics path:nth-child(5) {
      animation-delay: 0.8s;
    }

    .graphics path:nth-child(6) {
      animation-delay: 1s;
    }

    .text {
      font-size: 0.875rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    @keyframes fusion-star-fade {
      0% {
        opacity: 1;
      }
      20% {
        opacity: 0.8;
      }
      40% {
        opacity: 0.6;
      }
      60% {
        opacity: 0.4;
      }
      80% {
        opacity: 0.2;
      }
      100% {
        opacity: 0.05;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .graphics path {
        animation: none;
        opacity: 0.85;
      }
    }
  `;

  /**
   * Star height in pixels (e.g. `100`, `200`, matching upstream `fwc-star-progress`)
   * or a named size (`x-small` | `small` | `medium` | `large` | `x-large`).
   */
  @property({ type: String, reflect: true })
  size: FusionProgressSize | number | string = '200';

  @property({ type: String, reflect: true })
  color?: FusionProgressColor;

  @property({ type: String })
  text?: string;

  @property({ type: String })
  label = 'Loading';

  private resolvePixelSize(): number {
    if (typeof this.size === 'number' && Number.isFinite(this.size) && this.size > 0) {
      return this.size;
    }
    const raw = String(this.size ?? '').trim();
    if (raw in NAMED_STAR_SIZES) {
      return NAMED_STAR_SIZES[raw as FusionProgressSize];
    }
    const parsed = Number.parseFloat(raw);
    if (Number.isFinite(parsed) && parsed > 0) {
      return parsed;
    }
    return 200;
  }

  override render() {
    const px = this.resolvePixelSize();
    return html`
      <svg
        part="svg"
        role="progressbar"
        aria-label=${this.text || this.label}
        data-size=${String(this.size)}
        data-color=${this.color ?? 'primary'}
        style="--_star-size: ${px};"
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <g class="graphics">
          <path
            d="M32.756 34.6798L29.482 36.5817C29.4139 36.6219 29.3295 36.6227 29.2606 36.5829L25.9476 34.7151C25.7975 34.6306 25.7967 34.4149 25.9456 34.3284L29.2397 32.4256C29.3077 32.3858 29.3914 32.3858 29.4603 32.4248L32.754 34.2931C32.9033 34.3784 32.9041 34.5929 32.756 34.6798Z"
          />
          <path
            d="M25.9596 45.4706L22.6655 43.5867C22.5966 43.5469 22.554 43.4744 22.554 43.396V41.4289V39.5922C22.5519 39.4204 22.7381 39.3109 22.8878 39.397L26.1819 41.2981C26.25 41.3379 26.2926 41.4104 26.2934 41.4896V43.4268V45.2762C26.2947 45.4472 26.1085 45.5559 25.9596 45.4706Z"
          />
          <path
            d="M12.3022 47.7037V44.9795V42.6544C12.3022 42.5495 12.3576 42.4515 12.4482 42.3986L14.1262 41.4062L16.8143 39.8188C17.0119 39.7019 17.2617 39.8442 17.2625 40.0739L17.2633 42.7627V45.1456C17.2633 45.251 17.2079 45.3486 17.1165 45.4015L12.7496 47.9587C12.552 48.0748 12.3031 47.9325 12.3022 47.7037Z"
          />
          <path
            d="M0.221343 34.2106L6.76939 30.4056C6.90636 30.326 7.07449 30.3256 7.21227 30.4023L13.8378 34.1401C14.138 34.3095 14.14 34.7413 13.8415 34.9131L7.25492 38.7182C7.11795 38.7977 6.94941 38.7985 6.81204 38.7206L0.225854 34.9836C-0.0734986 34.8139 -0.075549 34.3833 0.221343 34.2106Z"
          />
          <path
            d="M6.03876 9.125L16.9237 15.5151C17.1513 15.6484 17.2903 15.8912 17.2903 16.1549V28.8331C17.2903 29.4076 16.665 29.7647 16.1704 29.4728L5.28546 23.0264C5.05869 22.8919 4.92008 22.6479 4.9209 22.3855V9.76307C4.92254 9.1902 5.54503 8.83467 6.03876 9.125Z"
          />
          <path
            d="M39.6262 1.07261V11.7603V19.3368C39.627 19.7178 39.4265 20.0709 39.0988 20.2644L31.4145 24.8195L23.3545 29.5964C22.6385 30.0192 21.7339 29.5029 21.7339 28.6717V10.3259C21.7339 9.94495 21.9356 9.5927 22.2641 9.39955L38.008 0.149533C38.7232 -0.270381 39.6241 0.24385 39.6262 1.07261Z"
          />
        </g>
      </svg>
      ${this.text ? html`<span class="text" part="text">${this.text}</span>` : nothing}
      <slot></slot>
    `;
  }
}

export function defineFusionStarProgress(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_STAR_PROGRESS_TAG)) {
    customElements.define(FUSION_STAR_PROGRESS_TAG, FusionStarProgress);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_STAR_PROGRESS_TAG]: FusionStarProgress;
  }
}
