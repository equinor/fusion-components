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
      height: 22px;
      padding: 2px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      border: 1px solid var(--eds-color-border-neutral-strong, #6f6f6f);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, #dcdcdc);
      cursor: pointer;
      box-sizing: border-box;
      transition:
        background-color 140ms ease,
        border-color 140ms ease;
    }

    button:hover:not(:disabled) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #c8c8c8);
    }

    button[aria-checked='true'] {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      border-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }

    button[aria-checked='true']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      border-color: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    button:disabled {
      cursor: not-allowed;
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      border-color: var(--eds-color-border-disabled, #bebebe);
    }

    button[aria-checked='true']:disabled {
      background-color: var(--eds-color-bg-fill-emphasis-disabled, #eaeaea);
      border-color: var(--eds-color-bg-fill-emphasis-disabled, #eaeaea);
    }

    .thumb {
      width: 16px;
      height: 16px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      box-shadow: var(--eds-elevation-low, 0 1px 2px rgba(0, 0, 0, 0.2));
      transform: translateX(0);
      transition: transform 140ms ease;
    }

    button[aria-checked='true'] .thumb {
      transform: translateX(16px);
    }

    button:disabled .thumb {
      background-color: var(--eds-color-bg-neutral-canvas);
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
        <span class="thumb" part="thumb" aria-hidden="true"></span>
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
