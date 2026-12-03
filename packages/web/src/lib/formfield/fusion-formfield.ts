import { css, html, LitElement, nothing } from 'lit';
import { property, queryAssignedElements } from 'lit/decorators.js';

export const FUSION_FORMFIELD_TAG = 'fusion-formfield';

/**
 * Fusion form field wrapper that pairs a clickable label with a slotted control
 * such as `<fusion-checkbox>`, `<fusion-radio>`, or `<fusion-switch>`.
 *
 * @element fusion-formfield
 * @slot - The interactive control associated with the label.
 */
export class FusionFormField extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
    }

    .root {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
      width: 100%;
      min-width: 0;
    }

    :host([align-end]),
    :host([alignend]) {
      display: flex;
      width: 100%;
    }

    :host([align-end]) .root,
    :host([alignend]) .root {
      flex-direction: row-reverse;
      justify-content: flex-start;
    }

    :host([space-between]),
    :host([spacebetween]) {
      display: flex;
      width: 100%;
    }

    :host([space-between]) .root,
    :host([spacebetween]) .root {
      justify-content: space-between;
    }

    .label {
      font-size: 0.875rem;
      line-height: 1.4;
      cursor: pointer;
      user-select: none;
    }

    :host([nowrap]) {
      max-width: 100%;
      overflow: hidden;
    }

    :host([nowrap]) .label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
  `;

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, 'alignend', 'spacebetween'];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'alignend') {
      this.alignEnd = newVal !== null;
    } else if (name === 'spacebetween') {
      this.spaceBetween = newVal !== null;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: String })
  label = '';

  @property({ type: Boolean, attribute: 'align-end', reflect: true })
  alignEnd = false;

  @property({ type: Boolean, attribute: 'space-between', reflect: true })
  spaceBetween = false;

  @property({ type: Boolean, reflect: true })
  nowrap = false;

  @queryAssignedElements({ flatten: true })
  private slottedControls!: HTMLElement[];

  private handleLabelClick(): void {
    const control = this.slottedControls[0];
    if (!control) {
      return;
    }
    const innerControl =
      control.shadowRoot?.querySelector<HTMLElement>('input, button, textarea, select') ?? control;
    innerControl.focus();
    innerControl.click();
  }

  override render() {
    return html`
      <div class="root" part="root">
        <slot></slot>
        ${
          this.label
            ? html`
                <span class="label" part="label" @click=${this.handleLabelClick}>
                  ${this.label}
                </span>
              `
            : nothing
        }
      </div>
    `;
  }
}

export function defineFusionFormField(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_FORMFIELD_TAG)) {
    customElements.define(FUSION_FORMFIELD_TAG, FusionFormField);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_FORMFIELD_TAG]: FusionFormField;
  }
}
