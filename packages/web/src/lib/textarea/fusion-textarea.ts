import { css, html, LitElement, nothing, type PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';

export const FUSION_TEXTAREA_TAG = 'fusion-textarea';

export type FusionTextAreaVariant = 'filled' | 'outlined';
export type FusionTextAreaResize = 'none' | 'vertical' | 'horizontal' | 'both';

export interface FusionTextAreaDetail {
  value: string;
}

/**
 * Fusion multi-line textarea styled with EDS v2 CSS tokens.
 *
 * @element fusion-textarea
 * @fires input - Fired when the textarea value changes.
 * @fires change - Fired when the textarea commits a change.
 * @fires invalid - Fired when constraint validation fails.
 * @fires fusion-input - Typed input event with `{ value }`.
 * @fires fusion-change - Typed change event with `{ value }`.
 */
export class FusionTextArea extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-4xs);
      min-width: 220px;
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

    textarea {
      width: 100%;
      box-sizing: border-box;
      padding-block: var(--eds-spacing-vertical-xs, 8px);
      padding-inline: var(--eds-spacing-horizontal-sm, 12px);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px)
        var(--eds-spacing-border-radius-rounded, 4px) 0 0;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid transparent;
      border-bottom: 1px solid var(--eds-color-border-neutral-strong, #696969);
      color: inherit;
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.5;
      outline: 0;
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease;
    }

    :host([variant='outlined']) textarea,
    :host([outlined]) textarea {
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 1px solid var(--eds-color-border-neutral-medium, #6f6f6f);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
    }

    textarea::placeholder {
      color: var(--eds-color-text-neutral-subtle);
    }

    textarea:focus {
      border-color: var(--eds-color-border-accent-strong);
      box-shadow: inset 0 -1px 0 0 var(--eds-color-border-accent-strong);
    }

    :host([variant='outlined']) textarea:focus,
    :host([outlined]) textarea:focus {
      box-shadow: 0 0 0 1px var(--eds-color-border-focus);
    }

    textarea[aria-invalid='true'] {
      border-color: var(--eds-color-border-danger-strong, #c6002d);
      box-shadow: inset 0 -1px 0 0 var(--eds-color-border-danger-strong, #c6002d);
    }

    textarea:disabled {
      background-color: var(--eds-color-bg-disabled);
      border-color: var(--eds-color-border-disabled);
      color: var(--eds-color-text-disabled);
      cursor: not-allowed;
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
      'helperpersistent',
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
    } else if (name === 'helperpersistent') {
      this.helperPersistent = newVal !== null && newVal !== 'false';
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

  @property({ type: Number })
  rows = 3;

  @property({ type: Number })
  cols?: number;

  @property({ type: String, reflect: true })
  variant: FusionTextAreaVariant = 'filled';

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

  @property({ type: Number, attribute: 'max-length' })
  maxLength?: number;

  @property({ type: Boolean, attribute: 'char-counter' })
  charCounter = false;

  @property({ type: String })
  resize: FusionTextAreaResize = 'vertical';

  @state()
  private isFocused = false;

  @state()
  private validationError = '';

  @query('textarea')
  private textareaEl?: HTMLTextAreaElement;

  private readonly textareaId = `fusion-textarea-${Math.random().toString(36).slice(2, 9)}`;

  override focus(options?: FocusOptions): void {
    this.textareaEl?.focus(options);
  }

  setCustomValidity(message: string): void {
    this.textareaEl?.setCustomValidity(message);
    this.validationError = message;
  }

  clearValidity(): void {
    this.textareaEl?.setCustomValidity('');
    this.validationError = '';
  }

  checkValidity(): boolean {
    if (!this.textareaEl) {
      return !this.errorMessage && !this.validationError;
    }
    const valid = this.textareaEl.checkValidity();
    this.validationError = valid ? '' : this.textareaEl.validationMessage;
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
    const target = event.target as HTMLTextAreaElement;
    this.value = target.value;
    if (this.validationError && !this.errorMessage) {
      this.checkValidity();
    }
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    this.dispatchEvent(
      new CustomEvent<FusionTextAreaDetail>('fusion-input', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleChange(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.value = target.value;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    this.dispatchEvent(
      new CustomEvent<FusionTextAreaDetail>('fusion-change', {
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
          ? html`<label class="label" part="label" for=${this.textareaId}>${this.label}</label>`
          : nothing
      }
      <textarea
        id=${this.textareaId}
        part="textarea"
        name=${this.name || nothing}
        rows=${this.rows}
        cols=${this.cols ?? nothing}
        .value=${this.value}
        placeholder=${this.placeholder ?? nothing}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        maxlength=${this.maxLength ?? nothing}
        aria-invalid=${isInvalid ? 'true' : nothing}
        style="resize: ${this.resize};"
        @focus=${() => {
          this.isFocused = true;
        }}
        @blur=${this.handleBlur}
        @input=${this.handleInput}
        @change=${this.handleChange}
      ></textarea>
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

export function defineFusionTextArea(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TEXTAREA_TAG)) {
    customElements.define(FUSION_TEXTAREA_TAG, FusionTextArea);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TEXTAREA_TAG]: FusionTextArea;
  }
}
