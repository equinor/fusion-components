import { css, html, LitElement, nothing, type PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { defineFusionIcon } from '../icon/fusion-icon.js';

export const FUSION_TEXTINPUT_TAG = 'fusion-textinput';

export type FusionTextInputVariant = 'filled' | 'outlined';
export type FusionTextInputType =
  | 'text'
  | 'search'
  | 'tel'
  | 'url'
  | 'email'
  | 'password'
  | 'date'
  | 'month'
  | 'week'
  | 'time'
  | 'datetime-local'
  | 'number';

export interface FusionTextInputDetail {
  value: string;
}

/**
 * Fusion single-line text input styled with EDS v2 CSS tokens.
 *
 * @element fusion-textinput
 * @fires input - Fired when the input value changes.
 * @fires change - Fired when the input commits a change.
 * @fires invalid - Fired when constraint validation fails.
 * @fires fusion-input - Typed input event with `{ value }`.
 * @fires fusion-change - Typed change event with `{ value }`.
 */
export class FusionTextInput extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-4xs);
      min-width: 180px;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
    }

    :host([disabled]) {
      pointer-events: none;
    }

    .label {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--eds-color-text-neutral-subtle);
    }

    .field {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-2xs);
      min-height: 36px;
      padding-inline: var(--eds-spacing-horizontal-sm);
      border-radius: var(--eds-spacing-border-radius-rounded);
      background-color: var(--eds-color-bg-neutral-canvas, #f7f7f7);
      border: 1px solid transparent;
      border-bottom: 1px solid var(--eds-color-border-neutral-strong);
      box-sizing: border-box;
      transition:
        border-color 120ms ease,
        background-color 120ms ease,
        box-shadow 120ms ease;
    }

    :host([dense]) .field {
      min-height: 28px;
      padding-inline: var(--eds-spacing-horizontal-xs);
    }

    :host([variant='outlined']) .field,
    :host([outlined]) .field {
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 1px solid var(--eds-color-border-neutral-medium, #6f6f6f);
    }

    .field:focus-within {
      border-color: var(--eds-color-border-accent-strong);
      box-shadow: inset 0 -1px 0 0 var(--eds-color-border-accent-strong);
    }

    :host([variant='outlined']) .field:focus-within,
    :host([outlined]) .field:focus-within {
      box-shadow: 0 0 0 1px var(--eds-color-border-focus);
    }

    .field[data-invalid='true'] {
      border-color: var(--eds-color-border-danger-strong, #c6002d);
      box-shadow: inset 0 -1px 0 0 var(--eds-color-border-danger-strong, #c6002d);
    }

    :host([variant='outlined']) .field[data-invalid='true'],
    :host([outlined]) .field[data-invalid='true'] {
      border-color: var(--eds-color-border-danger-strong, #c6002d);
      box-shadow: none;
    }

    :host([disabled]) .field {
      background-color: var(--eds-color-bg-disabled);
      border-color: var(--eds-color-border-disabled);
      color: var(--eds-color-text-disabled);
    }

    input {
      flex: 1 1 auto;
      min-width: 0;
      border: 0;
      outline: 0;
      background: transparent;
      color: inherit;
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.4;
      padding-block: var(--eds-spacing-vertical-2xs);
    }

    input::placeholder {
      color: var(--eds-color-text-neutral-subtle);
    }

    .affix {
      font-size: 0.8125rem;
      color: var(--eds-color-text-neutral-subtle);
      user-select: none;
    }

    fusion-icon {
      --fusion-icon-size: 18px;
      color: var(--eds-color-text-neutral-subtle);
    }

    .meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
      min-height: 1rem;
    }

    .meta[data-invalid='true'] {
      color: var(--eds-color-text-danger-subtle, #a50827);
    }
  `;

  static override get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'errormessage',
      'validationmessage',
      'validation-message',
      'charcounter',
      'maxlength',
      'icontrailing',
      'helperpersistent',
      'prefixtext',
      'suffixtext',
    ];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'errormessage' || name === 'validationmessage' || name === 'validation-message') {
      this.errorMessage = newVal ?? '';
    } else if (name === 'charcounter') {
      this.charCounter = newVal !== null && newVal !== 'false';
    } else if (name === 'maxlength') {
      const parsed = newVal !== null ? Number(newVal) : Number.NaN;
      this.maxLength = Number.isFinite(parsed) ? parsed : undefined;
    } else if (name === 'icontrailing') {
      this.iconTrailing = newVal ?? undefined;
    } else if (name === 'helperpersistent') {
      this.helperPersistent = newVal !== null && newVal !== 'false';
    } else if (name === 'prefixtext') {
      this.prefixText = newVal ?? undefined;
    } else if (name === 'suffixtext') {
      this.suffixText = newVal ?? undefined;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: Boolean, reflect: true })
  outlined = false;

  @property({ type: Boolean, reflect: true })
  invalid = false;

  @property({ type: String, reflect: true })
  name = '';

  @property({ type: String })
  value = '';

  @property({ type: String, reflect: true })
  type: FusionTextInputType = 'text';

  @property({ type: String, reflect: true })
  variant: FusionTextInputVariant = 'filled';

  @property({ type: String })
  label?: string;

  @property({ type: String })
  placeholder?: string;

  @property({ type: String })
  helper?: string;

  @property({ type: Boolean, attribute: 'helper-persistent', reflect: true })
  helperPersistent = false;

  @property({ type: String, attribute: 'error-message' })
  errorMessage = '';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  readonly = false;

  @property({ type: Boolean, reflect: true })
  required = false;

  @property({ type: Boolean, reflect: true })
  dense = false;

  @property({ type: Number, attribute: 'max-length' })
  maxLength?: number;

  @property({ type: String })
  min?: string;

  @property({ type: String })
  max?: string;

  @property({ type: String })
  step?: string;

  @property({ type: String })
  pattern?: string;

  @property({ type: String })
  autocomplete = '';

  @property({ type: Boolean, attribute: 'char-counter' })
  charCounter = false;

  @property({ type: String, attribute: 'prefix-text' })
  prefixText?: string;

  @property({ type: String, attribute: 'suffix-text' })
  suffixText?: string;

  @property({ type: String })
  icon?: string;

  @property({ type: String, attribute: 'icon-trailing' })
  iconTrailing?: string;

  @state()
  private isFocused = false;

  @state()
  private validationError = '';

  @query('input')
  private inputEl?: HTMLInputElement;

  private readonly inputId = `fusion-textinput-${Math.random().toString(36).slice(2, 9)}`;

  override focus(options?: FocusOptions): void {
    this.inputEl?.focus(options);
  }

  override blur(): void {
    this.inputEl?.blur();
  }

  select(): void {
    this.inputEl?.select();
  }

  setCustomValidity(message: string): void {
    this.inputEl?.setCustomValidity(message);
    this.validationError = message;
  }

  clearValidity(): void {
    this.inputEl?.setCustomValidity('');
    this.validationError = '';
  }

  checkValidity(): boolean {
    if (!this.inputEl) {
      return !this.errorMessage && !this.validationError;
    }
    const valid = this.inputEl.checkValidity();
    this.validationError = valid ? '' : this.inputEl.validationMessage;
    return valid;
  }

  reportValidity(): boolean {
    const valid = this.checkValidity();
    if (!valid) {
      this.dispatchEvent(new Event('invalid', { bubbles: false, composed: true }));
    }
    return valid;
  }

  protected override updated(changedProperties: PropertyValues): void {
    if (changedProperties.has('errorMessage')) {
      this.setCustomValidity(this.errorMessage);
    }
  }

  private handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    if (this.validationError && !this.errorMessage) {
      this.checkValidity();
    }
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(
      new CustomEvent<FusionTextInputDetail>('fusion-input', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    this.dispatchEvent(
      new CustomEvent<FusionTextInputDetail>('fusion-change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleBlur(): void {
    this.isFocused = false;
    this.reportValidity();
  }

  override render() {
    const activeError = this.errorMessage || this.validationError;
    const isInvalid = Boolean(this.invalid || activeError);
    const showHelper = isInvalid || this.helperPersistent || this.isFocused;
    const helperText = isInvalid ? activeError : showHelper ? (this.helper ?? '') : '';
    const showCounter = this.charCounter && typeof this.maxLength === 'number';
    const hasMeta = Boolean(helperText) || showCounter;

    return html`
      ${
        this.label
          ? html`<label class="label" part="label" for=${this.inputId}>${this.label}</label>`
          : nothing
      }
      <div class="field" part="field" data-invalid=${String(isInvalid)}>
        <slot name="leading"></slot>
        ${this.icon ? html`<fusion-icon name=${this.icon}></fusion-icon>` : nothing}
        ${this.prefixText ? html`<span class="affix">${this.prefixText}</span>` : nothing}
        <input
          id=${this.inputId}
          part="input"
          name=${this.name || nothing}
          type=${this.type}
          .value=${this.value}
          placeholder=${this.placeholder ?? nothing}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          maxlength=${this.maxLength ?? nothing}
          min=${this.min ?? nothing}
          max=${this.max ?? nothing}
          step=${this.step ?? nothing}
          pattern=${this.pattern ?? nothing}
          autocomplete=${this.autocomplete || nothing}
          aria-invalid=${isInvalid ? 'true' : nothing}
          @focus=${() => {
            this.isFocused = true;
          }}
          @blur=${this.handleBlur}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
        ${this.suffixText ? html`<span class="affix">${this.suffixText}</span>` : nothing}
        ${this.iconTrailing ? html`<fusion-icon name=${this.iconTrailing}></fusion-icon>` : nothing}
        <slot name="trailing"></slot>
      </div>
      ${
        hasMeta
          ? html`
              <div class="meta" part="meta" data-invalid=${String(isInvalid)}>
                <span>${helperText}</span>
                ${
                  showCounter
                    ? html`<span>${this.value.length} / ${this.maxLength}</span>`
                    : nothing
                }
              </div>
            `
          : nothing
      }
    `;
  }
}

export function defineFusionTextInput(): void {
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TEXTINPUT_TAG)) {
    customElements.define(FUSION_TEXTINPUT_TAG, FusionTextInput);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TEXTINPUT_TAG]: FusionTextInput;
  }
}
