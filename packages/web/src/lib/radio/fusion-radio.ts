import { css, html, LitElement, nothing } from 'lit';
import { property, query } from 'lit/decorators.js';

export const FUSION_RADIO_TAG = 'fusion-radio';

export interface FusionRadioChangeDetail {
  checked: boolean;
  value: string;
  name: string;
}

/**
 * Fusion radio button control styled with EDS v2 CSS tokens.
 *
 * Automatically coordinates mutual exclusion with sibling `<fusion-radio>`
 * elements sharing the same `name` within the same root node.
 *
 * @element fusion-radio
 * @fires change - Standard change event when selected.
 * @fires fusion-change - Typed change event with `{ checked, value, name }`.
 */
export class FusionRadio extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      cursor: pointer;
      --_size: var(--fusion-radio-size, 18px);
      --_touch-pad: var(--fusion-radio-spacing, 9px);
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

    .circle {
      width: var(--_size);
      height: var(--_size);
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      border: 2px solid var(--eds-color-border-accent-strong, #007079);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: border-color 120ms ease;
    }

    .dot {
      width: calc(var(--_size) * 0.5);
      height: calc(var(--_size) * 0.5);
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      transform: scale(0);
      transition: transform 120ms ease;
    }

    input:checked + .circle .dot {
      transform: scale(1);
    }

    input:focus-visible + .circle {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    :host([disabled]) .circle {
      border-color: var(--eds-color-border-disabled, #bebebe);
    }

    :host([disabled]) .dot {
      background-color: var(--eds-color-bg-fill-emphasis-disabled, #eaeaea);
    }
  `;

  @property({ type: Boolean, reflect: true })
  checked = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  required = false;

  @property({ type: String, reflect: true })
  name = '';

  @property({ type: String, reflect: true })
  value = '';

  @property({ type: Boolean, attribute: 'reduced-touch-target', reflect: true })
  reducedTouchTarget = false;

  @property({ type: String })
  label?: string;

  @query('input')
  private inputEl?: HTMLInputElement;

  override focus(options?: FocusOptions): void {
    this.inputEl?.focus(options);
  }

  private syncRadioGroup(): void {
    if (!this.name) {
      return;
    }
    const root = this.getRootNode() as ParentNode | null;
    if (!root || typeof root.querySelectorAll !== 'function') {
      return;
    }
    const siblings = root.querySelectorAll<FusionRadio>(FUSION_RADIO_TAG);
    for (const sibling of siblings) {
      if (sibling !== this && sibling.name === this.name && sibling.checked) {
        sibling.checked = false;
      }
    }
  }

  private handleChange(event: Event): void {
    if (this.disabled) {
      return;
    }
    const target = event.target as HTMLInputElement;
    this.checked = target.checked;
    if (this.checked) {
      this.syncRadioGroup();
    }

    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    this.dispatchEvent(
      new CustomEvent<FusionRadioChangeDetail>('fusion-change', {
        detail: {
          checked: this.checked,
          value: this.value,
          name: this.name,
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
          type="radio"
          name=${this.name || nothing}
          value=${this.value}
          .checked=${this.checked}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label ?? nothing}
          @change=${this.handleChange}
        />
        <span class="circle" part="circle" aria-hidden="true">
          <span class="dot" part="dot"></span>
        </span>
      </span>
    `;
  }
}

export function defineFusionRadio(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_RADIO_TAG)) {
    customElements.define(FUSION_RADIO_TAG, FusionRadio);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_RADIO_TAG]: FusionRadio;
  }
}
