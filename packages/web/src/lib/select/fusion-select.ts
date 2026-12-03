import { css, html, LitElement, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { defineFusionIcon, type FusionIconName } from '../icon/fusion-icon.js';
import { FusionListItem } from '../list/fusion-list-item.js';
import { defineFusionMenu } from '../menu/fusion-menu.js';

export const FUSION_SELECT_TAG = 'fusion-select';

/**
 * Accessible select combobox styled with EDS v2 tokens (replaces `@material/mwc-select`).
 *
 * @element fusion-select
 * @slot - `<fusion-list-item>` options.
 * @fires change - Dispatched when selection changes with `{ value, index }`.
 * @fires selected - Dispatched with `{ value, index }`.
 */
export class FusionSelect extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-2xs);
      min-width: 12rem;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
    }

    .label {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--eds-color-text-neutral-subtle);
    }

    .trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-xs);
      min-height: 2.5rem;
      padding: 0 var(--eds-spacing-horizontal-sm);
      border: 0;
      border-bottom: 1px solid var(--eds-color-border-neutral-strong);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px)
        var(--eds-spacing-border-radius-rounded, 4px) 0 0;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-family: inherit;
      font-size: 0.875rem;
      cursor: pointer;
      box-sizing: border-box;
      text-align: left;
      width: 100%;
    }

    :host([outlined]) .trigger {
      border: 1px solid var(--eds-color-border-neutral-strong);
      border-radius: var(--eds-spacing-border-radius-rounded);
      background-color: var(--eds-color-bg-neutral-surface);
    }

    :host([dense]) .trigger {
      min-height: 2rem;
      font-size: 0.8125rem;
    }

    .trigger:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 1px;
    }

    :host([invalid]) .trigger {
      border-color: var(--eds-color-border-danger-strong);
    }

    :host([disabled]) .trigger {
      cursor: not-allowed;
      background-color: var(--eds-color-bg-disabled);
      color: var(--eds-color-text-disabled);
      border-color: var(--eds-color-border-disabled);
    }

    .value {
      flex: 1 1 auto;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .placeholder {
      color: var(--eds-color-text-neutral-subtle);
    }

    .caret {
      flex: 0 0 auto;
      color: var(--eds-color-text-neutral-subtle);
      transition: transform 120ms ease;
    }

    .caret.open {
      transform: rotate(180deg);
    }

    .helper {
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    :host([invalid]) .helper {
      color: var(--eds-color-text-danger-subtle, #a50827);
    }
  `;

  @property({ type: String })
  label = '';

  @property({ type: String, reflect: true })
  value = '';

  @property({ type: String })
  name = '';

  @property({ type: String })
  placeholder = '';

  @property({ type: Boolean, reflect: true })
  outlined = false;

  @property({ type: Boolean, reflect: true })
  dense = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  required = false;

  @property({ type: Boolean, reflect: true })
  invalid = false;

  @property({ type: String })
  helper = '';

  @property({ type: String, attribute: 'validation-message' })
  validationMessage = '';

  @property({ type: String })
  icon?: FusionIconName | string;

  @state()
  private menuOpen = false;

  @state()
  private selectedText = '';

  @query('.trigger')
  private triggerEl?: HTMLButtonElement;

  get items(): FusionListItem[] {
    return Array.from(this.children).filter(
      (child): child is FusionListItem => child instanceof FusionListItem,
    );
  }

  get index(): number {
    return this.items.findIndex((item) => item.selected);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('request-selected', this.handleItemSelected as EventListener);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('request-selected', this.handleItemSelected as EventListener);
  }

  override firstUpdated(): void {
    this.syncSelectionFromValue();
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('value')) {
      this.syncSelectionFromValue();
    }
  }

  private syncSelectionFromValue(): void {
    const items = this.items;
    let matched: FusionListItem | undefined;
    for (const item of items) {
      const itemSelected = item.selected || item.hasAttribute('selected');
      const isMatch = this.value !== '' ? item.value === this.value : itemSelected;
      item.selected = isMatch;
      if (isMatch && !matched) {
        matched = item;
      }
    }
    const label = matched?.text || matched?.textContent?.trim() || '';
    this.selectedText = label;
    if (matched && this.value === '') {
      this.value = matched.value || label;
    }
  }

  private handleTriggerClick(): void {
    if (this.disabled) {
      return;
    }
    this.menuOpen = !this.menuOpen;
  }

  private handleTriggerKeydown(event: KeyboardEvent): void {
    if (this.disabled) {
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.menuOpen = true;
    } else if (event.key === 'Escape') {
      this.menuOpen = false;
    }
  }

  private selectItemAtIndex(idx: number, emitEvents: boolean): void {
    const items = this.items;
    const item = items[idx];
    if (!item) {
      return;
    }
    items.forEach((entry, i) => {
      entry.selected = i === idx;
    });
    const label = item.text || item.textContent?.trim() || '';
    this.value = item.value || label;
    this.selectedText = label;
    this.menuOpen = false;
    if (emitEvents) {
      const detail = { value: this.value, index: idx };
      this.dispatchEvent(new CustomEvent('selected', { detail, bubbles: true, composed: true }));
      this.dispatchEvent(new CustomEvent('change', { detail, bubbles: true, composed: true }));
    }
  }

  private readonly handleItemSelected = (event: CustomEvent<{ item?: FusionListItem }>): void => {
    const item =
      event.detail?.item ?? (event.target instanceof FusionListItem ? event.target : null);
    if (!item) {
      return;
    }
    const idx = this.items.indexOf(item);
    if (idx < 0) {
      return;
    }
    event.stopPropagation();
    this.selectItemAtIndex(idx, true);
  };

  private handleMenuSelected(
    event: CustomEvent<{ index?: number | Set<number>; diff?: { added?: number[] } }>,
  ): void {
    event.stopPropagation();
    const added = event.detail?.diff?.added;
    const rawIndex =
      Array.isArray(added) && added.length > 0
        ? added[0]
        : typeof event.detail?.index === 'number'
          ? event.detail.index
          : event.detail?.index instanceof Set
            ? [...event.detail.index][0]
            : -1;
    if (typeof rawIndex === 'number' && rawIndex >= 0) {
      this.selectItemAtIndex(rawIndex, true);
    }
  }

  private handleMenuClosed(): void {
    this.menuOpen = false;
  }

  override render() {
    const displayHelper =
      this.invalid && this.validationMessage ? this.validationMessage : this.helper;
    return html`
      ${this.label ? html`<span class="label" part="label">${this.label}${this.required ? ' *' : ''}</span>` : nothing}
      <button
        type="button"
        class="trigger"
        part="trigger"
        role="combobox"
        aria-expanded=${String(this.menuOpen)}
        aria-haspopup="listbox"
        aria-invalid=${String(this.invalid)}
        ?disabled=${this.disabled}
        @click=${this.handleTriggerClick}
        @keydown=${this.handleTriggerKeydown}
      >
        ${this.icon ? html`<fusion-icon name=${this.icon}></fusion-icon>` : nothing}
        <span class="value ${this.selectedText ? '' : 'placeholder'}">
          ${this.selectedText || this.placeholder || '\u00A0'}
        </span>
        <fusion-icon
          class="caret ${this.menuOpen ? 'open' : ''}"
          name="chevron_down"
        ></fusion-icon>
      </button>
      <fusion-menu
        .open=${this.menuOpen}
        .anchor=${this.triggerEl ?? null}
        fullwidth
        inner-role="listbox"
        @selected=${this.handleMenuSelected}
        @closed=${this.handleMenuClosed}
      >
        <slot @slotchange=${this.syncSelectionFromValue}></slot>
      </fusion-menu>
      ${displayHelper ? html`<span class="helper" part="helper">${displayHelper}</span>` : nothing}
    `;
  }
}

export function defineFusionSelect(): void {
  defineFusionIcon();
  defineFusionMenu();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_SELECT_TAG)) {
    customElements.define(FUSION_SELECT_TAG, FusionSelect);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SELECT_TAG]: FusionSelect;
  }
}
