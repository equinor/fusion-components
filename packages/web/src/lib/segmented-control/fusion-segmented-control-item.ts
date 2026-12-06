import { css, html, LitElement } from 'lit';
import { property, query } from 'lit/decorators.js';

export const FUSION_SEGMENTED_CONTROL_ITEM_TAG = 'fwc-segmented-control-item';

export type FusionSegmentedControlSize = 'sm' | 'md';

/**
 * Individual option item inside `<fwc-segmented-control>`.
 *
 * @element fwc-segmented-control-item
 * @slot icon - Optional leading icon slot.
 * @slot - Option label (also supports inline `<fwc-icon>`).
 * @csspart button - Interactive `role="radio"` segment button.
 */
export class FusionSegmentedControlItem extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      min-width: 0;
      box-sizing: border-box;
    }

    :host([full-width]) {
      flex: 1 1 0;
    }

    button {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-2xs, 6px);
      width: 100%;
      min-width: 0;
      min-height: 32px;
      padding: 0 var(--eds-spacing-horizontal-sm, 14px);
      margin: 0;
      border: 1px solid transparent;
      border-radius: calc(var(--eds-spacing-border-radius-rounded, 6px) - 2px);
      background: transparent;
      color: var(--eds-color-text-neutral-subtle, #565656);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      box-sizing: border-box;
      transition:
        background-color 120ms ease,
        color 120ms ease,
        border-color 120ms ease,
        box-shadow 120ms ease;
    }

    :host([size='sm']) button {
      min-height: 26px;
      padding: 0 var(--eds-spacing-horizontal-xs, 10px);
      font-size: 0.75rem;
    }

    button:hover:not(:disabled) {
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, rgba(0, 0, 0, 0.04));
    }

    :host([selected]) button {
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-accent-strong, var(--eds-color-text-neutral-strong, #007079));
      border-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      box-shadow:
        0 1px 2px rgba(0, 0, 0, 0.08),
        0 1px 1px rgba(0, 0, 0, 0.04);
      font-weight: 600;
    }

    :host([selected]) button:hover:not(:disabled) {
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -1px;
      z-index: 1;
    }

    button:disabled {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled, #bebebe);
      background-color: transparent;
      box-shadow: none;
    }

    :host([selected]) button:disabled {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      border-color: var(--eds-color-border-disabled, #dcdcdc);
      color: var(--eds-color-text-disabled, #bebebe);
    }

    ::slotted(fwc-icon) {
      --fusion-icon-size: 16px;
      flex-shrink: 0;
    }

    :host([size='sm']) ::slotted(fwc-icon) {
      --fusion-icon-size: 14px;
    }
  `;

  @property({ type: String, reflect: true })
  value = '';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ type: String, reflect: true })
  size: FusionSegmentedControlSize = 'md';

  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  /** @internal Managed by parent `<fwc-segmented-control>` for group-level disabled state. */
  @property({ attribute: false })
  groupDisabled = false;

  /** @internal Managed by parent `<fwc-segmented-control>` for roving tabindex. */
  @property({ attribute: false })
  rovingTabIndex = -1;

  @query('button')
  private buttonEl?: HTMLButtonElement;

  get isDisabled(): boolean {
    return this.disabled || this.groupDisabled;
  }

  override focus(options?: FocusOptions): void {
    this.buttonEl?.focus(options);
  }

  private requestSelection(): void {
    if (this.isDisabled) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent<{ item: FusionSegmentedControlItem }>('fwc-segmented-control-item-select', {
        detail: { item: this },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleKeyDown(event: KeyboardEvent): void {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.requestSelection();
    }
  }

  override render() {
    const disabled = this.isDisabled;
    return html`
      <button
        part="button"
        type="button"
        role="radio"
        aria-checked=${String(this.selected)}
        aria-disabled=${String(disabled)}
        ?disabled=${disabled}
        tabindex=${disabled ? -1 : this.rovingTabIndex}
        @click=${this.requestSelection}
        @keydown=${this.handleKeyDown}
      >
        <slot name="icon"></slot>
        <slot></slot>
      </button>
    `;
  }
}

export function defineFusionSegmentedControlItem(): void {
  if (
    typeof customElements !== 'undefined' &&
    !customElements.get(FUSION_SEGMENTED_CONTROL_ITEM_TAG)
  ) {
    customElements.define(FUSION_SEGMENTED_CONTROL_ITEM_TAG, FusionSegmentedControlItem);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SEGMENTED_CONTROL_ITEM_TAG]: FusionSegmentedControlItem;
  }
}
