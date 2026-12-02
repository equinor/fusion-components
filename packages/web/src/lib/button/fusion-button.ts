import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export type FusionButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type FusionButtonSize = 'sm' | 'md' | 'lg';
export type FusionButtonType = 'button' | 'submit' | 'reset';

export interface FusionButtonClickDetail {
  variant: FusionButtonVariant;
  originalEvent: MouseEvent;
}

export const FUSION_BUTTON_TAG = 'fusion-button';

/**
 * Fusion action button styled with Equinor Design System (EDS) v2 CSS tokens.
 *
 * @element fusion-button
 * @slot - Default button label content.
 * @fires fusion-click - Fired when an enabled button is activated.
 */
export class FusionButton extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-xs);
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 1px solid transparent;
      font-family: inherit;
      font-weight: 500;
      line-height: 1.25;
      cursor: pointer;
      transition:
        background-color 120ms ease,
        border-color 120ms ease,
        color 120ms ease;
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 2px;
    }

    /* Sizes */
    button[data-size='sm'] {
      padding-block: var(--eds-spacing-vertical-2xs);
      padding-inline: var(--eds-spacing-horizontal-sm);
      font-size: 0.8125rem;
    }

    button[data-size='md'] {
      padding-block: var(--eds-spacing-vertical-xs);
      padding-inline: var(--eds-spacing-horizontal-md);
      font-size: 0.875rem;
    }

    button[data-size='lg'] {
      padding-block: var(--eds-spacing-vertical-sm);
      padding-inline: var(--eds-spacing-horizontal-lg);
      font-size: 1rem;
    }

    /* Variants */
    button[data-variant='primary'] {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default);
      color: var(--eds-color-text-accent-strong-on-emphasis);
    }

    button[data-variant='primary']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-emphasis-hover);
    }

    button[data-variant='primary']:active:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-emphasis-active);
    }

    button[data-variant='secondary'] {
      background-color: var(--eds-color-bg-neutral-surface);
      border-color: var(--eds-color-border-accent-medium);
      color: var(--eds-color-text-accent-strong);
    }

    button[data-variant='secondary']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover);
    }

    button[data-variant='secondary']:active:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-active);
    }

    button[data-variant='ghost'] {
      background-color: transparent;
      color: var(--eds-color-text-accent-strong);
    }

    button[data-variant='ghost']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-default);
    }

    button[data-variant='ghost']:active:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-active);
    }

    button[data-variant='danger'] {
      background-color: var(--eds-color-bg-danger-fill-emphasis-default);
      color: var(--eds-color-text-danger-strong-on-emphasis);
    }

    button[data-variant='danger']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-danger-fill-emphasis-hover);
    }

    button[data-variant='danger']:active:not(:disabled) {
      background-color: var(--eds-color-bg-danger-fill-emphasis-active);
    }

    button:disabled {
      background-color: var(--eds-color-bg-disabled);
      border-color: var(--eds-color-border-disabled);
      color: var(--eds-color-text-disabled);
      cursor: not-allowed;
    }
  `;

  @property({ type: String, reflect: true })
  variant: FusionButtonVariant = 'primary';

  @property({ type: String, reflect: true })
  size: FusionButtonSize = 'md';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String })
  type: FusionButtonType = 'button';

  @property({ type: String })
  label?: string;

  private handleClick(event: MouseEvent): void {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.dispatchEvent(
      new CustomEvent<FusionButtonClickDetail>('fusion-click', {
        detail: {
          variant: this.variant,
          originalEvent: event,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <button
        part="button"
        type=${this.type}
        data-variant=${this.variant}
        data-size=${this.size}
        ?disabled=${this.disabled}
        aria-label=${this.label ?? nothing}
        @click=${this.handleClick}
      >
        <slot></slot>
      </button>
    `;
  }
}

export function defineFusionButton(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_BUTTON_TAG)) {
    customElements.define(FUSION_BUTTON_TAG, FusionButton);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_BUTTON_TAG]: FusionButton;
  }
}
