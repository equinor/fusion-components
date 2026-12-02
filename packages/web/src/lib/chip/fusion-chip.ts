import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionIcon } from '../icon/fusion-icon.js';

export const FUSION_CHIP_TAG = 'fusion-chip';

export type FusionChipVariant = 'filled' | 'outlined';
export type FusionChipSize = 'small' | 'medium' | 'large';
export type FusionChipColor = 'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger';

export interface FusionChipRemoveDetail {
  value: string;
}

/**
 * Fusion chip primitive for compact tags, filters, and removable selections.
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
    }

    :host([disabled]) {
      pointer-events: none;
    }

    .chip {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-2xs);
      border-radius: var(--eds-spacing-border-radius-pill);
      border: 1px solid transparent;
      font-weight: 500;
      line-height: 1;
      box-sizing: border-box;
      transition:
        background-color 120ms ease,
        border-color 120ms ease;
    }

    .chip[data-size='small'] {
      min-height: 24px;
      padding-inline: var(--eds-spacing-horizontal-xs);
      font-size: 0.75rem;
      --fusion-icon-size: 14px;
    }

    .chip[data-size='medium'] {
      min-height: 30px;
      padding-inline: var(--eds-spacing-horizontal-sm);
      font-size: 0.8125rem;
      --fusion-icon-size: 16px;
    }

    .chip[data-size='large'] {
      min-height: 36px;
      padding-inline: var(--eds-spacing-horizontal-md);
      font-size: 0.875rem;
      --fusion-icon-size: 18px;
    }

    .chip[data-color='neutral'] {
      background-color: var(--eds-color-bg-neutral-fill-muted-default);
      color: var(--eds-color-text-neutral-strong);
      border-color: var(--eds-color-border-neutral-subtle);
    }

    .chip[data-color='accent'] {
      background-color: var(--eds-color-bg-accent-fill-muted-default);
      color: var(--eds-color-text-accent-strong);
      border-color: var(--eds-color-border-accent-subtle);
    }

    .chip[data-color='info'] {
      background-color: var(--eds-color-bg-info-fill-muted-default);
      color: var(--eds-color-text-info-strong);
      border-color: var(--eds-color-border-info-subtle);
    }

    .chip[data-color='success'] {
      background-color: var(--eds-color-bg-success-fill-muted-default);
      color: var(--eds-color-text-success-strong);
      border-color: var(--eds-color-border-success-subtle);
    }

    .chip[data-color='warning'] {
      background-color: var(--eds-color-bg-warning-fill-muted-default);
      color: var(--eds-color-text-warning-strong);
      border-color: var(--eds-color-border-warning-subtle);
    }

    .chip[data-color='danger'] {
      background-color: var(--eds-color-bg-danger-fill-muted-default);
      color: var(--eds-color-text-danger-strong);
      border-color: var(--eds-color-border-danger-subtle);
    }

    .chip[data-variant='outlined'] {
      background-color: transparent;
    }

    :host([disabled]) .chip {
      background-color: var(--eds-color-bg-disabled);
      color: var(--eds-color-text-disabled);
      border-color: var(--eds-color-border-disabled);
    }

    .remove-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      padding: 2px;
      margin-inline-end: -4px;
      border-radius: var(--eds-spacing-border-radius-pill);
      background: transparent;
      color: inherit;
      cursor: pointer;
    }

    .remove-btn:hover:not(:disabled) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover);
    }

    .remove-btn:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 1px;
    }

    .remove-btn:disabled {
      cursor: not-allowed;
    }
  `;

  @property({ type: String })
  value = '';

  @property({ type: String, reflect: true })
  variant: FusionChipVariant = 'filled';

  @property({ type: String, reflect: true })
  size: FusionChipSize = 'medium';

  @property({ type: String, reflect: true })
  color: FusionChipColor = 'neutral';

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
    return html`
      <span
        class="chip"
        part="chip"
        data-variant=${this.variant}
        data-size=${this.size}
        data-color=${this.color}
      >
        <slot name="graphic"></slot>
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
