import { css, html, LitElement, nothing } from 'lit';
import { property, query } from 'lit/decorators.js';

export const FUSION_CHECKBOX_TAG = 'fusion-checkbox';

export interface FusionCheckboxChangeDetail {
  checked: boolean;
  indeterminate: boolean;
  value: string;
}

/**
 * Fusion checkbox control styled with EDS v2 CSS tokens.
 *
 * @element fusion-checkbox
 * @fires change - Standard change event when toggled.
 * @fires fusion-change - Typed change event with `{ checked, indeterminate, value }`.
 */
export class FusionCheckbox extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      cursor: pointer;
      --_box-size: var(--fusion-checkbox-size, 18px);
      --_touch-pad: var(--fusion-checkbox-spacing, 9px);
    }

    :host([reduced-touch-target]) {
      --_touch-pad: 4px;
    }

    :host([disabled]) {
      cursor: not-allowed;
      pointer-events: none;
    }

    .wrapper {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: var(--_touch-pad);
      border-radius: var(--eds-spacing-border-radius-pill);
      transition: background-color 120ms ease;
    }

    .wrapper:hover {
      background-color: var(--eds-color-bg-accent-fill-muted-hover);
    }

    :host([disabled]) .wrapper:hover {
      background-color: transparent;
    }

    input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }

    .box {
      width: var(--_box-size);
      height: var(--_box-size);
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 2px solid var(--eds-color-border-accent-strong);
      background-color: transparent;
      color: var(--eds-color-text-accent-strong-on-emphasis);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition:
        background-color 120ms ease,
        border-color 120ms ease;
    }

    input:checked + .box,
    input:indeterminate + .box {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default);
      border-color: var(--eds-color-bg-accent-fill-emphasis-default);
    }

    input:focus-visible + .box {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 2px;
    }

    :host([disabled]) .box {
      border-color: var(--eds-color-border-disabled);
      background-color: transparent;
      color: var(--eds-color-text-disabled);
    }

    :host([disabled]) input:checked + .box,
    :host([disabled]) input:indeterminate + .box {
      background-color: var(--eds-color-bg-fill-emphasis-disabled);
      border-color: var(--eds-color-bg-fill-emphasis-disabled);
    }

    svg {
      width: 14px;
      height: 14px;
      fill: currentColor;
      display: block;
    }
  `;

  @property({ type: Boolean, reflect: true })
  checked = false;

  @property({ type: Boolean, reflect: true })
  indeterminate = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  required = false;

  @property({ type: String, reflect: true })
  name = '';

  @property({ type: String })
  value = 'on';

  @property({ type: Boolean, attribute: 'reduced-touch-target', reflect: true })
  reducedTouchTarget = false;

  @property({ type: String })
  label?: string;

  @query('input')
  private inputEl?: HTMLInputElement;

  override focus(options?: FocusOptions): void {
    this.inputEl?.focus(options);
  }

  private handleChange(event: Event): void {
    if (this.disabled) {
      return;
    }
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    this.indeterminate = false;

    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    this.dispatchEvent(
      new CustomEvent<FusionCheckboxChangeDetail>('fusion-change', {
        detail: {
          checked: this.checked,
          indeterminate: this.indeterminate,
          value: this.value,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <span class="wrapper" part="wrapper">
        <input
          type="checkbox"
          name=${this.name || nothing}
          value=${this.value}
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label ?? nothing}
          aria-checked=${this.indeterminate ? 'mixed' : String(this.checked)}
          @change=${this.handleChange}
        />
        <span class="box" part="box" aria-hidden="true">
          ${
            this.indeterminate
              ? html`<svg viewBox="0 0 24 24"><path d="M5 11h14v2H5z"></path></svg>`
              : this.checked
                ? html`<svg viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg>`
                : nothing
          }
        </span>
      </span>
    `;
  }
}

export function defineFusionCheckbox(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_CHECKBOX_TAG)) {
    customElements.define(FUSION_CHECKBOX_TAG, FusionCheckbox);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_CHECKBOX_TAG]: FusionCheckbox;
  }
}
