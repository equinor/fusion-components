import { css, html, LitElement, svg } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_TABLE_HEADER_CELL_TAG = 'fwc-table-header-cell';

export type FusionTableAlign = 'left' | 'center' | 'right';
export type FusionTableSortDirection = 'none' | 'ascending' | 'descending';

export interface FusionTableSortDetail {
  column: string;
  direction: 'ascending' | 'descending';
}

/**
 * Table column header cell used inside `<fwc-table-head>` rows.
 * Supports sticky positioning, horizontal alignment, and keyboard-accessible sorting.
 *
 * @element fwc-table-header-cell
 * @slot - Header label content.
 * @fires sort - Fired when a sortable header is activated via click, Enter, or Space.
 */
export class FusionTableHeaderCell extends LitElement {
  static override styles = css`
    :host {
      display: table-cell;
      vertical-align: middle;
      box-sizing: border-box;
      position: var(--_fwc-table-header-position, static);
      top: 0;
      z-index: var(--_fwc-table-header-z-index, auto);
      box-shadow: var(--_fwc-table-header-shadow, none);
      background-color: var(--eds-color-bg-neutral-canvas, #f7f7f7);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: var(--_fwc-table-font-size, 0.875rem);
      font-weight: 600;
      line-height: 1.35;
      text-align: left;
      white-space: nowrap;
      border-bottom: 1px solid var(--eds-color-border-neutral-medium, #bebebe);
      border-inline-end: var(--_fwc-table-cell-border-inline, none);
      padding: var(--_fwc-table-header-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host(:last-child) {
      border-inline-end: none;
    }

    :host([sortable]) {
      padding: 0;
    }

    :host([align='center']) {
      text-align: center;
    }

    :host([align='right']) {
      text-align: right;
    }

    .content {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
    }

    .sort-button {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 0.375rem;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: var(--_fwc-table-header-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      letter-spacing: inherit;
      text-align: inherit;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      box-sizing: border-box;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host([align='center']) .sort-button {
      justify-content: center;
    }

    :host([align='right']) .sort-button {
      /* row-reverse flips the main axis so flex-start aligns flush right */
      justify-content: flex-start;
      flex-direction: row-reverse;
    }

    .sort-button:hover {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #e8e8e8);
    }

    .sort-button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -2px;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
    }

    :host([sort-direction='ascending']) .sort-button,
    :host([sort-direction='descending']) .sort-button {
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    .sort-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1rem;
      height: 1rem;
      flex: 0 0 auto;
      opacity: 0.45;
      transition: opacity 120ms ease;
    }

    .sort-button:hover .sort-icon {
      opacity: 0.85;
    }

    :host([sort-direction='ascending']) .sort-icon,
    :host([sort-direction='descending']) .sort-icon {
      opacity: 1;
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    .sort-icon svg {
      width: 1rem;
      height: 1rem;
      display: block;
    }
  `;

  /** Enables interactive sorting controls and emits `sort` events on activation. */
  @property({ type: Boolean, reflect: true })
  sortable = false;

  /** Current sort direction reflected to `aria-sort` when `sortable` is enabled. */
  @property({ type: String, reflect: true, attribute: 'sort-direction' })
  sortDirection: FusionTableSortDirection = 'none';

  /** Horizontal text and content alignment inside the header cell. */
  @property({ type: String, reflect: true })
  align: FusionTableAlign = 'left';

  /** Explicit column identifier included in the `sort` event detail (defaults to trimmed text content). */
  @property({ type: String, reflect: true })
  column = '';

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'columnheader');
    }
    this.syncAria();
  }

  protected override willUpdate(): void {
    this.syncAria();
  }

  private syncAria(): void {
    if (this.sortable) {
      this.setAttribute('aria-sort', this.sortDirection);
    } else {
      this.removeAttribute('aria-sort');
    }
  }

  private resolveColumnName(): string {
    const explicit = this.column.trim();
    if (explicit.length > 0) {
      return explicit;
    }
    return this.textContent?.trim() ?? '';
  }

  private triggerSort(): void {
    if (!this.sortable) {
      return;
    }
    const nextDirection: 'ascending' | 'descending' =
      this.sortDirection === 'ascending' ? 'descending' : 'ascending';
    this.sortDirection = nextDirection;
    this.dispatchEvent(
      new CustomEvent<FusionTableSortDetail>('sort', {
        detail: {
          column: this.resolveColumnName(),
          direction: nextDirection,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private readonly handleClick = (): void => {
    this.triggerSort();
  };

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.triggerSort();
    }
  };

  private renderSortIcon() {
    if (this.sortDirection === 'ascending') {
      return svg`
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3.25L12.25 7.75H3.75L8 3.25Z" fill="currentColor" />
          <path d="M8 12.75L4.5 9.25H11.5L8 12.75Z" fill="currentColor" opacity="0.25" />
        </svg>
      `;
    }
    if (this.sortDirection === 'descending') {
      return svg`
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3.25L11.5 6.75H4.5L8 3.25Z" fill="currentColor" opacity="0.25" />
          <path d="M8 12.75L3.75 8.25H12.25L8 12.75Z" fill="currentColor" />
        </svg>
      `;
    }
    return svg`
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 3.25L11.5 6.75H4.5L8 3.25Z" fill="currentColor" />
        <path d="M8 12.75L4.5 9.25H11.5L8 12.75Z" fill="currentColor" />
      </svg>
    `;
  }

  override render() {
    if (!this.sortable) {
      return html`
        <span class="content" part="label">
          <slot></slot>
        </span>
      `;
    }

    return html`
      <button
        type="button"
        class="sort-button"
        part="sort-button"
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <span class="label" part="label">
          <slot></slot>
        </span>
        <span class="sort-icon" part="sort-icon" aria-hidden="true">
          ${this.renderSortIcon()}
        </span>
      </button>
    `;
  }
}

export function defineFusionTableHeaderCell(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TABLE_HEADER_CELL_TAG)) {
    customElements.define(FUSION_TABLE_HEADER_CELL_TAG, FusionTableHeaderCell);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TABLE_HEADER_CELL_TAG]: FusionTableHeaderCell;
  }
}
