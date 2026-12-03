import { css, html, LitElement, nothing } from 'lit';
import { property, query } from 'lit/decorators.js';

export const FUSION_SWITCH_TAG = 'fusion-switch';

export interface FusionSwitchChangeDetail {
  selected: boolean;
  value: string;
}

/**
 * Fusion toggle switch styled with EDS v2 CSS tokens.
 *
 * @element fusion-switch
 * @fires change - Standard change event when toggled.
 * @fires fusion-change - Typed change event with `{ selected, value }`.
 */
export class FusionSwitch extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      vertical-align: middle;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    button {
      position: relative;
      display: inline-flex;
      align-items: center;
      width: 38px;
      height: 14px;
      padding: 0;
      margin: 5px 4px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      border: 0;
      background-color: var(--eds-color-bg-neutral-fill-muted-default, #c8c8c8);
      cursor: pointer;
      box-sizing: border-box;
      transition: background-color 140ms ease;
    }

    button:hover:not(:disabled) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #b5b5b5);
    }

    button[aria-checked='true'] {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #a8d2d5);
    }

    button[aria-checked='true']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-active, #8fc4c8);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #206f77);
      outline-offset: 4px;
    }

    button:disabled {
      cursor: not-allowed;
      background-color: var(--eds-color-bg-disabled, #e1e1e1);
    }

    .thumb {
      position: absolute;
      left: -2px;
      top: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      transform: translate(0, -50%);
      transition:
        transform 140ms ease,
        background-color 140ms ease,
        color 140ms ease;
    }

    button[aria-checked='true'] .thumb {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      transform: translate(22px, -50%);
    }

    button:disabled .thumb {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--eds-color-text-disabled, #aeaeae);
    }

    .thumb svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
      display: block;
    }
  `;

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String, reflect: true })
  name = '';

  @property({ type: String })
  value = 'on';

  @property({ type: String })
  label?: string;

  @query('button')
  private buttonEl?: HTMLButtonElement;

  /** Ergonomic alias for `selected`. */
  get checked(): boolean {
    return this.selected;
  }

  set checked(next: boolean) {
    this.selected = Boolean(next);
  }

  override focus(options?: FocusOptions): void {
    this.buttonEl?.focus(options);
  }

  private handleToggle(): void {
    if (this.disabled) {
      return;
    }
    this.selected = !this.selected;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    this.dispatchEvent(
      new CustomEvent<FusionSwitchChangeDetail>('fusion-change', {
        detail: {
          selected: this.selected,
          value: this.value,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <button
        part="track"
        type="button"
        role="switch"
        aria-checked=${String(this.selected)}
        aria-label=${this.label ?? nothing}
        ?disabled=${this.disabled}
        @click=${this.handleToggle}
      >
        <span class="thumb" part="thumb" aria-hidden="true">
          ${
            this.selected
              ? html`<svg viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>`
              : html`<svg viewBox="0 0 24 24"><path d="M19 13H5v-2h14v2z" /></svg>`
          }
        </span>
      </button>
    `;
  }
}

export function defineFusionSwitch(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_SWITCH_TAG)) {
    customElements.define(FUSION_SWITCH_TAG, FusionSwitch);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SWITCH_TAG]: FusionSwitch;
  }
}
