import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_RIPPLE_TAG = 'fusion-ripple';

/**
 * Lightweight CSS-driven interaction ripple surface styled with EDS v2 tokens
 * (replaces `@material/mwc-ripple`).
 *
 * @element fusion-ripple
 */
export class FusionRipple extends LitElement {
  static override styles = css`
    :host {
      position: absolute;
      inset: 0;
      display: block;
      border-radius: inherit;
      overflow: hidden;
      pointer-events: none;
    }

    :host([unbounded]) {
      overflow: visible;
    }

    .surface {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background-color: var(--fusion-ripple-color, var(--eds-color-bg-neutral-fill-muted-hover));
      opacity: 0;
      transition: opacity 120ms ease;
    }

    :host([primary]) .surface {
      background-color: var(--fusion-ripple-color, var(--eds-color-bg-accent-fill-muted-hover));
    }

    :host([accent]) .surface {
      background-color: var(--fusion-ripple-color, var(--eds-color-bg-info-fill-muted-hover));
    }

    :host([activated]) .surface,
    :host([selected]) .surface {
      opacity: var(--fusion-ripple-active-opacity, 0.2);
    }

    :host([disabled]) .surface {
      opacity: 0;
    }

    .wave {
      position: absolute;
      border-radius: 50%;
      transform: scale(0);
      background-color: var(--fusion-ripple-color, var(--eds-color-bg-accent-fill-emphasis-default, #206f77));
      opacity: 0.25;
      pointer-events: none;
      animation: fusion-ripple-expand 360ms ease-out forwards;
    }

    @keyframes fusion-ripple-expand {
      to {
        transform: scale(2.4);
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .wave {
        animation: none;
        opacity: 0;
      }
    }
  `;

  @property({ type: Boolean, reflect: true })
  primary = false;

  @property({ type: Boolean, reflect: true })
  accent = false;

  @property({ type: Boolean, reflect: true })
  unbounded = false;

  @property({ type: Boolean, reflect: true })
  activated = false;

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Trigger a visual ink pulse at optional `(x, y)` coordinates relative to the host. */
  trigger(x?: number, y?: number): void {
    if (this.disabled) {
      return;
    }
    const surface = this.shadowRoot?.querySelector<HTMLElement>('.surface');
    if (!surface) {
      return;
    }
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height, 24);
    const wave = document.createElement('span');
    wave.className = 'wave';
    wave.style.width = `${size}px`;
    wave.style.height = `${size}px`;
    const left = (x ?? rect.width / 2) - size / 2;
    const top = (y ?? rect.height / 2) - size / 2;
    wave.style.left = `${left}px`;
    wave.style.top = `${top}px`;
    surface.append(wave);
    wave.addEventListener('animationend', () => wave.remove(), { once: true });
  }

  override render() {
    return html`<span class="surface" part="surface" aria-hidden="true"></span>`;
  }
}

export function defineFusionRipple(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_RIPPLE_TAG)) {
    customElements.define(FUSION_RIPPLE_TAG, FusionRipple);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_RIPPLE_TAG]: FusionRipple;
  }
}
