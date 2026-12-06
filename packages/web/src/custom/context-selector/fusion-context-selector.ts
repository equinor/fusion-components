import { css, html, LitElement, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import {
  defineFusionSearchableDropdown,
  type FusionSearchableDropdown,
} from '../searchable-dropdown/fusion-searchable-dropdown.js';
import {
  CONTEXT_CLEAR_EVENT,
  ContextClearEvent,
  type ContextResolver,
  type ContextResultItem,
  type ContextSelectEvent,
  DEFAULT_CONTEXT_PREVIEW_ITEM,
} from './types.js';

export const FUSION_CONTEXT_SELECTOR_TAG = 'fwc-context-selector';

/**
 * Fusion context selector combining a compact selected-context preview trigger,
 * clear-context action (`ctx-selector-clear`), and an interactive `<fwc-searchable-dropdown>`
 * search panel styled with EDS v2 Light & Dark semantic tokens.
 *
 * Works with either an ancestor `<fwc-searchable-dropdown-provider>` or a direct `.resolver`.
 *
 * @element fwc-context-selector
 * @fires select - Bubbles `SearchableDropdownSelectEvent` when a context item is chosen.
 * @fires ctx-selector-clear - Dispatched when the user or `clear()` clears the active context.
 * @fires dropdownClosed - Bubbles when the inner searchable dropdown closes.
 */
export class FusionContextSelector extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: relative;
      width: 100%;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host([disabled]) {
      opacity: 0.6;
      pointer-events: none;
    }

    .root {
      position: relative;
      width: 100%;
    }

    .preview {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      width: 100%;
      min-height: 44px;
      padding: var(--eds-spacing-vertical-2xs, 0.25rem) var(--eds-spacing-horizontal-xs, 0.5rem);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      box-sizing: border-box;
      transition:
        border-color 120ms ease,
        background-color 120ms ease;
    }

    .preview:hover {
      border-color: var(--eds-color-border-accent-strong, #007079);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, #f7f7f7);
    }

    .preview:focus-within {
      border-color: var(--eds-color-border-accent-strong, #007079);
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 1px;
    }

    .leading {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      width: 28px;
      height: 28px;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--eds-color-bg-accent-fill-muted-default, #deedee);
      color: var(--eds-color-text-accent-subtle, #004f55);
    }

    .leading fwc-icon {
      --fusion-icon-size: 18px;
    }

    .trigger {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1px;
      padding: 2px 4px;
      margin: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }

    .trigger:focus-visible {
      outline: none;
    }

    .title {
      width: 100%;
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .title--placeholder {
      font-weight: 500;
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
    }

    .subtitle {
      width: 100%;
      font-size: 0.75rem;
      line-height: 1.25;
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .clear-btn {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      margin: 0;
      border: 1px solid transparent;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background: transparent;
      color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      cursor: pointer;
      transition:
        background-color 120ms ease,
        border-color 120ms ease;
    }

    .clear-btn:hover {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      border-color: var(--eds-color-border-accent-subtle, #97cacc);
    }

    .clear-btn:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 1px;
    }

    .clear-btn fwc-icon {
      --fusion-icon-size: 16px;
    }

    .dropdown-wrap {
      width: 100%;
    }
  `;

  @property({ attribute: false })
  previewItem?: ContextResultItem;

  @property({ type: Boolean, reflect: true })
  open = false;

  @property({ type: Boolean, reflect: true })
  override autofocus = false;

  @property({ type: Boolean, attribute: 'select-text-on-focus' })
  selectTextOnFocus = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String, attribute: 'dropdown-height' })
  dropdownHeight = '250px';

  @property({ type: String })
  graphic?: string;

  @property({ type: String, attribute: 'initial-text' })
  initialText = 'Start typing to search';

  @property({ type: String, attribute: 'no-content-text' })
  noContentText = 'No results found';

  @property({ type: String })
  label?: string;

  @property({ type: String, attribute: 'leading-icon' })
  leadingIcon = 'search';

  @property({ type: String })
  meta?: string;

  @property({ type: Boolean })
  multiple = false;

  @property({ type: String })
  placeholder = 'Search context...';

  @property({ type: String, attribute: 'selected-id' })
  selectedId?: string;

  @property({ type: String, attribute: 'trailing-icon' })
  trailingIcon = 'close';

  @property({ type: String })
  value = '';

  @property({ type: String })
  variant = 'header';

  @property({ attribute: false })
  resolver?: ContextResolver;

  @state()
  private activeItem: ContextResultItem = DEFAULT_CONTEXT_PREVIEW_ITEM;

  @query('fwc-searchable-dropdown')
  private dropdownElement?: FusionSearchableDropdown;

  #inputSearchTimer?: ReturnType<typeof setTimeout>;

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener(CONTEXT_CLEAR_EVENT, this._handleExternalClear);
    document.addEventListener('click', this._handleDocumentClick);
    document.addEventListener('keydown', this._handleDocumentKeydown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener(CONTEXT_CLEAR_EVENT, this._handleExternalClear);
    document.removeEventListener('click', this._handleDocumentClick);
    document.removeEventListener('keydown', this._handleDocumentKeydown);
    if (this.#inputSearchTimer) {
      clearTimeout(this.#inputSearchTimer);
    }
  }

  protected override willUpdate(changedProperties: PropertyValues<this>): void {
    super.willUpdate(changedProperties);
    if (changedProperties.has('previewItem')) {
      this.activeItem = this.previewItem ?? DEFAULT_CONTEXT_PREVIEW_ITEM;
    }
  }

  protected override async updated(changedProperties: PropertyValues<this>): Promise<void> {
    super.updated(changedProperties);
    if (changedProperties.has('open') && this.open) {
      await this.updateComplete;
      const sdd = this.dropdownElement;
      if (sdd) {
        await sdd.updateComplete;
        sdd.controller.isOpen = true;
        sdd.textInputElement?.focus();
      }
    }
  }

  private readonly _handleExternalClear = (event: Event): void => {
    const path = event.composedPath?.() ?? [];
    if (path.includes(this)) {
      return;
    }
    this.activeItem = DEFAULT_CONTEXT_PREVIEW_ITEM;
    this.open = false;
  };

  private readonly _handleDocumentClick = (event: MouseEvent): void => {
    if (!this.open) {
      return;
    }
    const path = event.composedPath?.() ?? [];
    if (!path.includes(this)) {
      this.open = false;
    }
  };

  private readonly _handleDocumentKeydown = (event: KeyboardEvent): void => {
    if (this.open && event.key === 'Escape') {
      this.open = false;
    }
  };

  private readonly _openSearch = (event: Event): void => {
    event.stopPropagation();
    if (this.disabled) {
      return;
    }
    this.open = true;
  };

  private readonly _handleDropdownSelect = (event: Event): void => {
    const selectEvent = event as ContextSelectEvent;
    const item = selectEvent.detail?.selected?.[0];
    if (item) {
      this.activeItem = item;
    }
    this.open = false;
  };

  private readonly _handleDropdownClosed = (): void => {
    this.open = false;
  };

  private readonly _handleDropdownInput = (): void => {
    const sdd = this.dropdownElement;
    if (!sdd) {
      return;
    }
    if (this.#inputSearchTimer) {
      clearTimeout(this.#inputSearchTimer);
    }
    const query = sdd.value;
    this.#inputSearchTimer = setTimeout(() => {
      void sdd.controller.search(query);
    }, 150);
  };

  /** Clears the active context selection and dispatches `ctx-selector-clear`. */
  public clear(event?: Event): void {
    event?.stopPropagation();
    this.activeItem = DEFAULT_CONTEXT_PREVIEW_ITEM;
    this.open = false;
    if (this.dropdownElement) {
      this.dropdownElement.selectedItems.clear();
      this.dropdownElement.value = '';
    }
    this.dispatchEvent(new ContextClearEvent({ date: Date.now() }));
  }

  protected override render(): TemplateResult {
    const hasSelection = Boolean(this.activeItem && !this.activeItem.isDisabled);

    if (this.open) {
      return html`
        <div class="root">
          <div class="dropdown-wrap" part="dropdown">
            <fwc-searchable-dropdown
              autofocus
              ?select-text-on-focus=${this.selectTextOnFocus}
              ?disabled=${this.disabled}
              dropdown-height=${this.dropdownHeight}
              graphic=${ifDefined(this.graphic)}
              initial-text=${this.initialText}
              no-content-text=${this.noContentText}
              label=${ifDefined(this.label)}
              leading-icon=${this.leadingIcon}
              meta=${ifDefined(this.meta)}
              ?multiple=${this.multiple}
              placeholder=${this.placeholder}
              selected-id=${ifDefined(this.selectedId)}
              trailing-icon=${this.trailingIcon}
              .value=${this.value}
              variant=${this.variant}
              .resolver=${this.resolver}
              @select=${this._handleDropdownSelect}
              @dropdownClosed=${this._handleDropdownClosed}
              @input=${this._handleDropdownInput}
            ></fwc-searchable-dropdown>
          </div>
        </div>
      `;
    }

    return html`
      <div class="root">
        <div class="preview" part="preview">
          <span class="leading" aria-hidden="true">
            <fwc-icon icon=${this.activeItem.graphic || 'list'}></fwc-icon>
          </span>
          <button
            type="button"
            class="trigger"
            part="trigger"
            ?disabled=${this.disabled}
            aria-expanded="false"
            @click=${this._openSearch}
          >
            <span class="title ${hasSelection ? '' : 'title--placeholder'}">
              ${this.activeItem.title ?? DEFAULT_CONTEXT_PREVIEW_ITEM.title}
            </span>
            ${
              this.activeItem.subTitle
                ? html`<span class="subtitle">${this.activeItem.subTitle}</span>`
                : nothing
            }
          </button>
          ${
            hasSelection
              ? html`
                  <button
                    type="button"
                    class="clear-btn"
                    part="clear-button"
                    aria-label="Clear context"
                    @click=${(e: MouseEvent) => this.clear(e)}
                  >
                    <fwc-icon icon="close"></fwc-icon>
                  </button>
                `
              : nothing
          }
        </div>
      </div>
    `;
  }
}

export function defineFusionContextSelector(): void {
  defineFusionIcon();
  defineFusionSearchableDropdown();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_CONTEXT_SELECTOR_TAG)) {
    customElements.define(FUSION_CONTEXT_SELECTOR_TAG, FusionContextSelector);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_CONTEXT_SELECTOR_TAG]: FusionContextSelector;
  }
}
