import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionIcon } from '../icon/fusion-icon.js';

export const FUSION_CHIP_TAG = 'fusion-chip';

export type FusionChipVariant = 'filled' | 'outlined';
export type FusionChipSize = 'small' | 'medium' | 'large';
export type FusionChipColor =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'disabled'
  | 'neutral'
  | 'accent'
  | 'info';

export interface FusionChipRemoveDetail {
  value: string;
}

/**
 * Fusion chip primitive for compact tags, filters, and removable selections.
 * Uses `@equinor/eds-tokens` v2 step-9 emphasis and surface tokens matching `fwc-chip`.
 *
 * @element fusion-chip
 * @slot - Chip label text.
 * @slot graphic - Optional leading icon or avatar.
 * @fires remove - Fired when the removable close button is activated.
 * @fires fusion-remove - Typed remove event with `{ value }`.
 */
export class FusionChip extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
      font-family: inherit;
      --fwc-chip-fill-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-chip-ink-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --fwc-chip-border-color: var(--eds-color-border-accent-strong, #21767e);
      --fwc-chip-size: 1.75rem;
      --fwc-chip-font-size: 0.875rem;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    :host([size='small']) {
      --fwc-chip-size: 1.25rem;
      --fwc-chip-font-size: 0.625rem;
    }

    :host([size='medium']) {
      --fwc-chip-size: 1.75rem;
      --fwc-chip-font-size: 0.875rem;
    }

    :host([size='large']) {
      --fwc-chip-size: 2.5rem;
      --fwc-chip-font-size: 1.25rem;
    }

    /* Filled variant (EDS v2 step-9 emphasis palette) */
    :host([color='primary']),
    :host([color='accent']) {
      --fwc-chip-fill-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-chip-ink-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --fwc-chip-border-color: var(--eds-color-border-accent-strong, #21767e);
    }

    :host([color='secondary']),
    :host([color='neutral']) {
      --fwc-chip-fill-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --fwc-chip-ink-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-neutral-strong, #696969);
    }

    :host([color='info']) {
      --fwc-chip-fill-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
      --fwc-chip-ink-color: var(--eds-color-text-info-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-info-strong, #0084c4);
    }

    :host([color='success']) {
      --fwc-chip-fill-color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
      --fwc-chip-ink-color: var(--eds-color-text-success-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-success-strong, #227e22);
    }

    :host([color='danger']) {
      --fwc-chip-fill-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --fwc-chip-ink-color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-danger-strong, #c6002d);
    }

    :host([color='warning']) {
      --fwc-chip-fill-color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
      --fwc-chip-ink-color: var(--eds-color-text-warning-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-warning-strong, #a34e00);
    }

    /* Outlined variant (transparent fill, EDS step-9 text + step-8 border) */
    :host([variant='outlined'][color='primary']),
    :host([variant='outlined'][color='accent']) {
      --fwc-chip-ink-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --fwc-chip-border-color: var(--eds-color-border-accent-strong, #21767e);
    }

    :host([variant='outlined'][color='secondary']),
    :host([variant='outlined'][color='neutral']) {
      --fwc-chip-ink-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --fwc-chip-border-color: var(--eds-color-border-neutral-strong, #696969);
    }

    :host([variant='outlined'][color='info']) {
      --fwc-chip-ink-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
      --fwc-chip-border-color: var(--eds-color-border-info-strong, #0084c4);
    }

    :host([variant='outlined'][color='success']) {
      --fwc-chip-ink-color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
      --fwc-chip-border-color: var(--eds-color-border-success-strong, #227e22);
    }

    :host([variant='outlined'][color='danger']) {
      --fwc-chip-ink-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --fwc-chip-border-color: var(--eds-color-border-danger-strong, #c6002d);
    }

    :host([variant='outlined'][color='warning']) {
      --fwc-chip-ink-color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
      --fwc-chip-border-color: var(--eds-color-border-warning-strong, #a34e00);
    }

    :host([disabled]),
    :host([color='disabled']),
    :host([variant='outlined'][disabled]),
    :host([variant='outlined'][color='disabled']),
    :host([variant='filled'][disabled]),
    :host([variant='filled'][color='disabled']) {
      --fwc-chip-fill-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-chip-ink-color: var(--eds-color-text-disabled, #aeaeae);
      --fwc-chip-border-color: var(--eds-color-border-disabled, #aeaeae);
    }

    .chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.25em;
      min-width: var(--fwc-chip-size);
      height: var(--fwc-chip-size);
      padding: 0 0.6em;
      font-size: var(--fwc-chip-font-size);
      border-radius: var(--fwc-chip-font-size);
      border: 1px solid transparent;
      background-color: var(--fwc-chip-fill-color);
      color: var(--fwc-chip-ink-color);
      font-weight: 500;
      line-height: 1;
      box-sizing: border-box;
      --fusion-icon-size: 1.1em;
      transition:
        background-color 120ms ease,
        border-color 120ms ease;
    }

    .chip[data-variant='outlined'] {
      background-color: transparent;
      border-color: var(--fwc-chip-border-color);
    }

    :host([clickable]:not([disabled])) .chip {
      cursor: pointer;
    }

    .remove-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      padding: 2px;
      margin-inline-end: -4px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background: transparent;
      color: inherit;
      cursor: pointer;
    }

    .remove-btn:hover:not(:disabled) {
      opacity: 0.8;
    }

    .remove-btn:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #206f77);
      outline-offset: 1px;
    }

    .remove-btn:disabled {
      cursor: not-allowed;
    }
  `;

  @property({ type: String })
  value = '';

  @property({ type: String })
  icon?: string;

  @property({ type: String, reflect: true })
  variant: FusionChipVariant = 'filled';

  @property({ type: String, reflect: true })
  size: FusionChipSize = 'medium';

  @property({ type: String, reflect: true })
  color: FusionChipColor = 'primary';

  @property({ type: Boolean, reflect: true })
  clickable = false;

  @property({ type: Boolean, reflect: true })
  removable = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String, attribute: 'remove-label' })
  removeLabel = 'Remove';

  private handleRemove(event: MouseEvent): void {
    event.stopPropagation();
    if (this.disabled) {
      return;
    }
    const detail: FusionChipRemoveDetail = { value: this.value };
    this.dispatchEvent(
      new CustomEvent<FusionChipRemoveDetail>('remove', { detail, bubbles: true, composed: true }),
    );
    this.dispatchEvent(
      new CustomEvent<FusionChipRemoveDetail>('fusion-remove', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    if (this.icon || this.removable) {
      defineFusionIcon();
    }
    return html`
      <span
        class="chip"
        part="chip"
        data-variant=${this.variant}
        data-size=${this.size}
        data-color=${this.color}
      >
        <slot name="graphic">
          ${this.icon ? html`<fusion-icon name=${this.icon}></fusion-icon>` : nothing}
        </slot>
        <span class="label" part="label"><slot>${this.value}</slot></span>
        ${
          this.removable
            ? html`
                <button
                  class="remove-btn"
                  part="remove-button"
                  type="button"
                  ?disabled=${this.disabled}
                  aria-label=${this.removeLabel}
                  @click=${this.handleRemove}
                >
                  <fusion-icon name="close"></fusion-icon>
                </button>
              `
            : nothing
        }
      </span>
    `;
  }
}

export function defineFusionChip(): void {
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_CHIP_TAG)) {
    customElements.define(FUSION_CHIP_TAG, FusionChip);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_CHIP_TAG]: FusionChip;
  }
}
