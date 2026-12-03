import { css, html, LitElement, nothing, svg } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_CIRCULAR_PROGRESS_TAG = 'fusion-circular-progress';

export type FusionProgressSize = 'x-small' | 'small' | 'medium' | 'large' | 'x-large';
export type FusionProgressColor = 'primary' | 'neutral' | 'success' | 'warning' | 'danger';

const CIRCUMFERENCE = 2 * Math.PI * 18;

/**
 * Fusion circular progress indicator supporting both indeterminate spinning
 * and determinate `value` (0..100) modes, styled with EDS v2 tokens.
 *
 * @element fusion-circular-progress
 */
export class FusionCircularProgress extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
    }

    svg {
      display: block;
    }

    svg[data-size='x-small'] {
      width: 16px;
      height: 16px;
    }

    svg[data-size='small'] {
      width: 24px;
      height: 24px;
    }

    svg[data-size='medium'] {
      width: 36px;
      height: 36px;
    }

    svg[data-size='large'] {
      width: 48px;
      height: 48px;
    }

    svg[data-size='x-large'] {
      width: 64px;
      height: 64px;
    }

    svg[data-color='primary'] {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    svg[data-color='neutral'] {
      color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    svg[data-color='success'] {
      color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    svg[data-color='warning'] {
      color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    svg[data-color='danger'] {
      color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    .track {
      stroke: var(--eds-color-border-neutral-subtle);
      fill: none;
    }

    .indicator {
      stroke: currentColor;
      fill: none;
      stroke-linecap: round;
      transform-origin: center;
      transform: rotate(-90deg);
      transition: stroke-dashoffset 150ms ease;
    }

    svg[data-indeterminate='true'] {
      animation: fusion-circular-spin 1.1s linear infinite;
    }

    svg[data-indeterminate='true'] .indicator {
      stroke-dasharray: 80 113;
      stroke-dashoffset: 0;
    }

    @keyframes fusion-circular-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      svg[data-indeterminate='true'] {
        animation-duration: 2.5s;
      }
    }
  `;

  @property({ type: String, reflect: true })
  size: FusionProgressSize = 'medium';

  @property({ type: String, reflect: true })
  color: FusionProgressColor = 'primary';

  /** Determinate progress between 0 and 100. Omit for indeterminate mode. */
  @property({ type: Number })
  value?: number;

  @property({ type: String })
  label = 'Loading';

  override render() {
    const isDeterminate = typeof this.value === 'number' && !Number.isNaN(this.value);
    const clamped = isDeterminate ? Math.min(100, Math.max(0, this.value as number)) : undefined;
    const dashOffset = clamped !== undefined ? CIRCUMFERENCE * (1 - clamped / 100) : undefined;

    return html`
      <svg
        part="svg"
        role="progressbar"
        aria-label=${this.label}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${clamped ?? nothing}
        data-size=${this.size}
        data-color=${this.color}
        data-indeterminate=${String(!isDeterminate)}
        viewBox="0 0 44 44"
      >
        <circle class="track" cx="22" cy="22" r="18" stroke-width="4" />
        ${
          isDeterminate
            ? svg`<circle
                class="indicator"
                cx="22"
                cy="22"
                r="18"
                stroke-width="4"
                stroke-dasharray=${String(CIRCUMFERENCE)}
                stroke-dashoffset=${String(dashOffset)}
              />`
            : svg`<circle class="indicator" cx="22" cy="22" r="18" stroke-width="4" />`
        }
      </svg>
    `;
  }
}

export function defineFusionCircularProgress(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_CIRCULAR_PROGRESS_TAG)) {
    customElements.define(FUSION_CIRCULAR_PROGRESS_TAG, FusionCircularProgress);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_CIRCULAR_PROGRESS_TAG]: FusionCircularProgress;
  }
}
