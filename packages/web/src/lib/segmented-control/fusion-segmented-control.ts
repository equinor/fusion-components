import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import {
  defineFusionSegmentedControlItem,
  FusionSegmentedControlItem,
  type FusionSegmentedControlSize,
} from './fusion-segmented-control-item.js';

export const FUSION_SEGMENTED_CONTROL_TAG = 'fwc-segmented-control';

export interface FusionSegmentedControlChangeDetail {
  value: string;
}

/**
 * Compact, mutually exclusive segmented option group styled with EDS v2 tokens.
 *
 * Implements WAI-ARIA `radiogroup` / `radio` semantics with roving `tabindex`
 * and full keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`,
 * `Enter`, `Space`).
 *
 * @element fwc-segmented-control
 * @slot - `<fwc-segmented-control-item>` elements.
 * @csspart base - Track container with `role="radiogroup"`.
 * @fires change - Dispatched with `{ value }` when the selected segment changes.
 */
export class FusionSegmentedControl extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      box-sizing: border-box;
    }

    :host([full-width]) {
      display: block;
      width: 100%;
    }

    .track {
      display: inline-flex;
      align-items: stretch;
      gap: 2px;
      padding: 3px;
      border-radius: var(--eds-spacing-border-radius-rounded, 6px);
      background-color: var(--eds-color-bg-neutral-canvas, #f7f7f7);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      box-sizing: border-box;
    }

    :host([full-width]) .track {
      display: flex;
      width: 100%;
    }

    :host([disabled]) .track {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      border-color: var(--eds-color-border-disabled, #dcdcdc);
    }
  `;

  @property({ type: String })
  value = '';

  @property({ type: String, reflect: true })
  size: FusionSegmentedControlSize = 'md';

  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String })
  label = '';

  get items(): FusionSegmentedControlItem[] {
    const slot = this.shadowRoot?.querySelector('slot');
    if (slot) {
      const assigned = slot
        .assignedElements({ flatten: true })
        .filter((el): el is FusionSegmentedControlItem => el instanceof FusionSegmentedControlItem);
      if (assigned.length > 0) {
        return assigned;
      }
    }
    return Array.from(this.children).filter(
      (child): child is FusionSegmentedControlItem => child instanceof FusionSegmentedControlItem,
    );
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener(
      'fwc-segmented-control-item-select',
      this.handleItemSelect as EventListener,
    );
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener(
      'fwc-segmented-control-item-select',
      this.handleItemSelect as EventListener,
    );
  }

  protected override updated(): void {
    this.syncItems();
  }

  private handleSlotChange(): void {
    this.syncItems();
  }

  private syncItems(): void {
    const items = this.items;
    if (items.length === 0) {
      return;
    }

    // If no value is explicitly set, respect a pre-selected child item's value.
    if (!this.value) {
      const initiallySelected = items.find((item) => item.selected && item.value);
      if (initiallySelected) {
        this.value = initiallySelected.value;
      }
    }

    const enabledItems = items.filter((item) => !this.disabled && !item.disabled);
    const activeItem =
      enabledItems.find((item) => item.value === this.value) ?? enabledItems[0] ?? null;

    for (const item of items) {
      item.size = this.size;
      item.fullWidth = this.fullWidth;
      item.groupDisabled = this.disabled;
      item.selected = Boolean(this.value) && item.value === this.value;
      item.rovingTabIndex = item === activeItem ? 0 : -1;
    }
  }

  private selectItem(item: FusionSegmentedControlItem, focusItem = false): void {
    if (this.disabled || item.disabled) {
      return;
    }
    const nextValue = item.value;
    const changed = nextValue !== this.value;
    this.value = nextValue;
    this.syncItems();
    if (focusItem) {
      item.focus();
    }
    if (changed) {
      this.dispatchEvent(
        new CustomEvent<FusionSegmentedControlChangeDetail>('change', {
          detail: { value: nextValue },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  private readonly handleItemSelect = (
    event: CustomEvent<{ item: FusionSegmentedControlItem }>,
  ): void => {
    event.stopPropagation();
    const item = event.detail?.item;
    if (item) {
      this.selectItem(item);
    }
  };

  private handleKeyDown(event: KeyboardEvent): void {
    if (this.disabled) {
      return;
    }

    const key = event.key;
    if (
      key !== 'ArrowLeft' &&
      key !== 'ArrowRight' &&
      key !== 'ArrowUp' &&
      key !== 'ArrowDown' &&
      key !== 'Home' &&
      key !== 'End'
    ) {
      return;
    }

    const enabled = this.items.filter((item) => !item.disabled);
    if (enabled.length === 0) {
      return;
    }

    event.preventDefault();

    const path = event.composedPath();
    let currentIdx = enabled.findIndex(
      (item) => item === document.activeElement || path.includes(item),
    );
    if (currentIdx < 0) {
      currentIdx = enabled.findIndex((item) => item.selected);
    }
    if (currentIdx < 0) {
      currentIdx = 0;
    }

    let nextIdx = currentIdx;
    if (key === 'ArrowRight' || key === 'ArrowDown') {
      nextIdx = (currentIdx + 1) % enabled.length;
    } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
      nextIdx = (currentIdx - 1 + enabled.length) % enabled.length;
    } else if (key === 'Home') {
      nextIdx = 0;
    } else if (key === 'End') {
      nextIdx = enabled.length - 1;
    }

    const target = enabled[nextIdx];
    if (target) {
      this.selectItem(target, true);
    }
  }

  override render() {
    return html`
      <div
        class="track"
        part="base"
        role="radiogroup"
        aria-label=${this.label || nothing}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        @keydown=${this.handleKeyDown}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `;
  }
}

export function defineFusionSegmentedControl(): void {
  defineFusionSegmentedControlItem();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_SEGMENTED_CONTROL_TAG)) {
    customElements.define(FUSION_SEGMENTED_CONTROL_TAG, FusionSegmentedControl);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SEGMENTED_CONTROL_TAG]: FusionSegmentedControl;
  }
}
