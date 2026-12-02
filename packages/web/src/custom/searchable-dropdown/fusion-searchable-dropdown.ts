import { css, html, LitElement, nothing, type TemplateResult } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionDivider } from '../../lib/divider/fusion-divider.js';
import { defineFusionIcon, type FusionIconName } from '../../lib/icon/fusion-icon.js';
import { defineFusionList } from '../../lib/list/fusion-list.js';
import {
  defineFusionTextInput,
  type FusionTextInput,
} from '../../lib/textinput/fusion-textinput.js';
import {
  defineFusionSearchableDropdownProvider,
  SEARCHABLE_DROPDOWN_CONNECT_EVENT,
  type SearchableDropdownConnectDetail,
} from './fusion-searchable-dropdown-provider.js';
import type {
  SearchableDropdownResolver,
  SearchableDropdownResult,
  SearchableDropdownResultItem,
  SearchableDropdownSelectEventDetail,
} from './types.js';

export const FUSION_SEARCHABLE_DROPDOWN_TAG = 'fusion-searchable-dropdown';

/**
 * Searchable dropdown supporting single and multiple selection, async resolvers,
 * section groups, and ancestor `<fusion-searchable-dropdown-provider>` discovery.
 *
 * @element fusion-searchable-dropdown
 * @fires select - Dispatched with `{ selected: SearchableDropdownResultItem[] }`.
 */
export class FusionSearchableDropdown extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: relative;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      width: 100%;
    }

    .dropdown-panel {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      z-index: var(--fusion-dropdown-z-index, 1000);
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 1px solid var(--eds-color-border-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-surface);
      box-shadow: var(--eds-elevation-high);
      overflow-y: auto;
    }

    .section-header {
      padding: var(--eds-spacing-vertical-xs) var(--eds-spacing-horizontal-md);
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--eds-color-text-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-canvas);
    }

    .empty {
      padding: var(--eds-spacing-vertical-md) var(--eds-spacing-horizontal-md);
      font-size: 0.875rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    .error-item {
      color: var(--eds-color-text-danger-strong);
    }
  `;

  @property({ type: String })
  label = '';

  @property({ type: String })
  placeholder = 'Search...';

  @property({ type: String })
  value = '';

  @property({ type: String, attribute: 'leading-icon' })
  leadingIcon?: FusionIconName | string;

  @property({ type: String, attribute: 'dropdown-height' })
  dropdownHeight = '16rem';

  @property({ type: String, attribute: 'initial-text' })
  initialText = 'Start typing to search';

  @property({ type: String, attribute: 'no-content-text' })
  noContentText = 'No matches found';

  @property({ type: Boolean, reflect: true })
  multiple = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  outlined = false;

  @property({ type: Boolean, reflect: true })
  dense = false;

  @property({ type: Boolean, attribute: 'select-text-on-focus' })
  selectTextOnFocus = false;

  @property({ type: String, attribute: 'selected-id' })
  selectedId?: string;

  @property({ type: String })
  variant?: 'page' | 'page-outlined' | 'page-dense' | 'header' | 'header-filled';

  @property({ attribute: false })
  resolver?: SearchableDropdownResolver;

  @state()
  private open = false;

  @state()
  private loading = false;

  @state()
  private results: SearchableDropdownResult = [];

  @state()
  private selectedItems: SearchableDropdownResultItem[] = [];

  private resolvedProvider?: SearchableDropdownResolver;

  private get activeResolver(): SearchableDropdownResolver | undefined {
    return this.resolver ?? this.resolvedProvider;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('pointerdown', this.handleDocumentPointerDown);
    this.dispatchEvent(
      new CustomEvent<SearchableDropdownConnectDetail>(SEARCHABLE_DROPDOWN_CONNECT_EVENT, {
        detail: {
          callback: (providerResolver) => {
            this.resolvedProvider = providerResolver;
            if (providerResolver.initialResult) {
              this.results = providerResolver.initialResult;
            }
          },
        },
        bubbles: true,
        composed: true,
      }),
    );
    if (this.resolver?.initialResult) {
      this.results = this.resolver.initialResult;
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.handleDocumentPointerDown);
  }

  private readonly handleDocumentPointerDown = (event: PointerEvent): void => {
    if (!this.open) {
      return;
    }
    if (!event.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private async runSearch(query: string): Promise<void> {
    const resolver = this.activeResolver;
    if (!resolver) {
      return;
    }
    this.loading = true;
    try {
      const result = await resolver.searchQuery(query);
      this.results = Array.isArray(result) ? result : [];
    } catch {
      this.results = [{ id: 'error', title: 'Search failed', isError: true, isDisabled: true }];
    } finally {
      this.loading = false;
    }
  }

  private handleInput(event: Event): void {
    const target = event.target as FusionTextInput;
    this.value = target.value;
    this.open = true;
    void this.runSearch(this.value);
  }

  private handleFocus(event: FocusEvent): void {
    this.open = true;
    if (this.selectTextOnFocus) {
      const input = (event.target as FusionTextInput)?.shadowRoot?.querySelector('input');
      input?.select();
    }
    if (this.results.length === 0 && this.activeResolver?.initialResult) {
      this.results = this.activeResolver.initialResult;
    } else if (this.results.length === 0 && this.activeResolver) {
      void this.runSearch(this.value);
    }
  }

  private handleSelectItem(item: SearchableDropdownResultItem): void {
    if (item.isDisabled || item.isError) {
      return;
    }
    if (this.multiple) {
      const exists = this.selectedItems.some((entry) => entry.id === item.id);
      this.selectedItems = exists
        ? this.selectedItems.filter((entry) => entry.id !== item.id)
        : [...this.selectedItems, item];
    } else {
      this.selectedItems = [item];
      this.value = item.title ?? item.id;
      this.open = false;
    }
    this.dispatchEvent(
      new CustomEvent<SearchableDropdownSelectEventDetail>('select', {
        detail: { selected: this.selectedItems },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private isItemSelected(item: SearchableDropdownResultItem): boolean {
    if (this.selectedId && item.id === this.selectedId && this.selectedItems.length === 0) {
      return true;
    }
    return this.selectedItems.some((entry) => entry.id === item.id) || Boolean(item.isSelected);
  }

  private renderResultItem(item: SearchableDropdownResultItem): TemplateResult {
    if (item.type === 'divider') {
      return html`<fusion-divider></fusion-divider>`;
    }
    if (item.type === 'section') {
      return html`
        <div class="section-header">${item.title ?? ''}</div>
        ${(item.children ?? []).map((child) => this.renderResultItem(child))}
      `;
    }
    const selected = this.isItemSelected(item);
    if (this.multiple) {
      return html`
        <fusion-check-list-item
          class=${item.isError ? 'error-item' : ''}
          .value=${item.id}
          ?selected=${selected}
          ?disabled=${Boolean(item.isDisabled)}
          ?twoline=${Boolean(item.subTitle)}
          @click=${() => this.handleSelectItem(item)}
        >
          ${item.title ?? item.id}
          ${item.subTitle ? html`<span slot="secondary">${item.subTitle}</span>` : nothing}
        </fusion-check-list-item>
      `;
    }
    return html`
      <fusion-list-item
        class=${item.isError ? 'error-item' : ''}
        .value=${item.id}
        ?selected=${selected}
        ?disabled=${Boolean(item.isDisabled)}
        ?twoline=${Boolean(item.subTitle)}
        graphic=${item.graphic ? 'icon' : nothing}
        ?has-meta=${Boolean(item.meta)}
        @click=${() => this.handleSelectItem(item)}
      >
        ${item.graphic ? html`<fusion-icon slot="graphic" name=${item.graphic}></fusion-icon>` : nothing}
        ${item.title ?? item.id}
        ${item.subTitle ? html`<span slot="secondary">${item.subTitle}</span>` : nothing}
        ${item.meta ? html`<fusion-icon slot="meta" name=${item.meta}></fusion-icon>` : nothing}
      </fusion-list-item>
    `;
  }

  override render() {
    const isOutlined = this.outlined || this.variant === 'page-outlined';
    const isDense = this.dense || this.variant === 'page-dense';
    return html`
      <fusion-textinput
        .label=${this.label}
        .placeholder=${this.placeholder}
        .value=${this.value}
        .icon=${this.leadingIcon}
        ?outlined=${isOutlined}
        ?dense=${isDense}
        ?disabled=${this.disabled}
        @input=${this.handleInput}
        @focus=${this.handleFocus}
      ></fusion-textinput>
      ${
        this.open && !this.disabled
          ? html`
              <div
                class="dropdown-panel"
                part="list"
                style="max-height: ${this.dropdownHeight};"
              >
                ${
                  this.loading
                    ? html`<div class="empty">Searching...</div>`
                    : this.results.length > 0
                      ? html`
                          <fusion-list .multi=${this.multiple}>
                            ${this.results.map((item) => this.renderResultItem(item))}
                          </fusion-list>
                        `
                      : html`<div class="empty">${this.value ? this.noContentText : this.initialText}</div>`
                }
              </div>
            `
          : nothing
      }
    `;
  }
}

export function defineFusionSearchableDropdown(): void {
  defineFusionDivider();
  defineFusionIcon();
  defineFusionList();
  defineFusionTextInput();
  defineFusionSearchableDropdownProvider();
  if (
    typeof customElements !== 'undefined' &&
    !customElements.get(FUSION_SEARCHABLE_DROPDOWN_TAG)
  ) {
    customElements.define(FUSION_SEARCHABLE_DROPDOWN_TAG, FusionSearchableDropdown);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SEARCHABLE_DROPDOWN_TAG]: FusionSearchableDropdown;
  }
}
