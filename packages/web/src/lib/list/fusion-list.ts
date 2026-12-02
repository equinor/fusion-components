import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { defineFusionCheckListItem } from './fusion-check-list-item.js';
import { defineFusionListItem, FusionListItem } from './fusion-list-item.js';
import { defineFusionRadioListItem } from './fusion-radio-list-item.js';

export const FUSION_LIST_TAG = 'fusion-list';

export type FusionListIndex = number | Set<number>;

/**
 * Interactive list container supporting single/multi selection, activatable
 * highlight, keyboard arrow navigation, and check/radio items (replaces
 * `@material/mwc-list`).
 *
 * @element fusion-list
 * @slot - `<fusion-list-item>`, `<fusion-check-list-item>`, `<fusion-radio-list-item>`, or `<fusion-divider>`.
 * @fires action - Dispatched with `{ index }` when an item is activated.
 * @fires selected - Dispatched with `{ index, diff }` when selection changes.
 */
export class FusionList extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      background-color: var(--eds-color-bg-neutral-surface);
    }

    .list {
      display: flex;
      flex-direction: column;
      margin: 0;
      padding: var(--eds-spacing-vertical-2xs) 0;
      list-style: none;
    }
  `;

  @property({ type: Boolean, reflect: true })
  activatable = false;

  @property({ type: Boolean, reflect: true })
  multi = false;

  @property({ type: Boolean, reflect: true, attribute: 'wrap-focus' })
  wrapFocus = false;

  @property({ type: Boolean, reflect: true })
  noninteractive = false;

  @property({ type: String, attribute: 'inner-role' })
  innerRole: string | null = 'list';

  @property({ type: String, attribute: 'inner-aria-label' })
  innerAriaLabel: string | null = null;

  @property({ type: String, attribute: 'empty-message' })
  emptyMessage?: string;

  get items(): FusionListItem[] {
    const slot = this.shadowRoot?.querySelector('slot');
    if (slot) {
      const assigned = slot.assignedElements({ flatten: true });
      const items = assigned.filter((el): el is FusionListItem => el instanceof FusionListItem);
      if (items.length > 0) {
        return items;
      }
    }
    return Array.from(this.children).filter(
      (child): child is FusionListItem => child instanceof FusionListItem,
    );
  }

  get selected(): FusionListItem | FusionListItem[] | null {
    const selectedItems = this.items.filter((item) => item.selected);
    if (this.multi) {
      return selectedItems;
    }
    return selectedItems[0] ?? null;
  }

  get index(): FusionListIndex {
    const items = this.items;
    if (this.multi) {
      const set = new Set<number>();
      items.forEach((item, idx) => {
        if (item.selected) {
          set.add(idx);
        }
      });
      return set;
    }
    return items.findIndex((item) => item.selected);
  }

  select(index: FusionListIndex): void {
    const items = this.items;
    const targetSet =
      index instanceof Set ? index : index >= 0 ? new Set<number>([index]) : new Set<number>();
    const added: number[] = [];
    const removed: number[] = [];

    items.forEach((item, idx) => {
      const shouldSelect = targetSet.has(idx);
      if (item.selected !== shouldSelect) {
        if (shouldSelect) {
          added.push(idx);
        } else {
          removed.push(idx);
        }
        item.selected = shouldSelect;
      }
      item.activated = this.activatable && shouldSelect;
    });

    if (added.length > 0 || removed.length > 0) {
      this.dispatchEvent(
        new CustomEvent('selected', {
          detail: { index: this.index, diff: { added, removed } },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('noninteractive')) {
      for (const item of this.items) {
        item.noninteractive = this.noninteractive;
      }
    }
    if (changed.has('activatable')) {
      for (const item of this.items) {
        item.activated = this.activatable && item.selected;
      }
    }
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('request-selected', this.handleRequestSelected as EventListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('request-selected', this.handleRequestSelected as EventListener);
  }

  private readonly handleRequestSelected = (event: CustomEvent<{ item: FusionListItem }>): void => {
    event.stopPropagation();
    if (this.noninteractive) {
      return;
    }
    const items = this.items;
    const item = event.detail?.item;
    const idx = items.indexOf(item);
    if (idx < 0 || item.disabled) {
      return;
    }

    if (this.multi) {
      const current = new Set<number>();
      items.forEach((el, i) => {
        if (el.selected) {
          current.add(i);
        }
      });
      if (current.has(idx)) {
        current.delete(idx);
      } else {
        current.add(idx);
      }
      this.select(current);
    } else {
      this.select(idx);
    }

    this.dispatchEvent(
      new CustomEvent('action', {
        detail: { index: idx },
        bubbles: true,
        composed: true,
      }),
    );
  };

  focusItemAtIndex(index: number): void {
    const target = this.items[index];
    if (target && !target.disabled && !target.noninteractive) {
      target.focus();
    }
  }

  private handleKeydown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') {
      return;
    }
    const enabled = this.items.filter((item) => !item.disabled && !item.noninteractive);
    if (enabled.length === 0) {
      return;
    }
    let active = -1;
    for (let i = 0; i < enabled.length; i += 1) {
      if (enabled[i] === document.activeElement) {
        active = i;
        break;
      }
    }
    event.preventDefault();
    const delta = event.key === 'ArrowDown' ? 1 : -1;
    let next = active + delta;
    if (this.wrapFocus) {
      next = (next + enabled.length) % enabled.length;
    } else {
      next = Math.max(0, Math.min(enabled.length - 1, next));
    }
    enabled[next]?.focus();
  }

  override render() {
    return html`
      <div
        class="list"
        part="list"
        role=${ifDefined(this.innerRole ?? undefined)}
        aria-label=${ifDefined(this.innerAriaLabel ?? undefined)}
        @keydown=${this.handleKeydown}
      >
        <slot></slot>
      </div>
    `;
  }
}

export function defineFusionList(): void {
  defineFusionListItem();
  defineFusionCheckListItem();
  defineFusionRadioListItem();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_LIST_TAG)) {
    customElements.define(FUSION_LIST_TAG, FusionList);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_LIST_TAG]: FusionList;
  }
}
