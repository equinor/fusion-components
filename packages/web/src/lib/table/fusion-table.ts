import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_TABLE_TAG = 'fwc-table';

/**
 * Lightweight structured data table container styled with Equinor Design System
 * (EDS) v2 semantic tokens for Light and Dark modes.
 *
 * Uses CSS table layout across Shadow DOM boundaries (`display: table` on the
 * inner table wrapper paired with `display: table-*` on child `<fwc-table-*>`
 * hosts) so columns align identically to native `<table>` elements.
 *
 * @element fwc-table
 * @slot - `<fwc-table-head>` and `<fwc-table-body>` elements.
 */
export class FusionTable extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      --_fwc-table-cell-padding-y: var(--fwc-table-cell-padding-y, 0.75rem);
      --_fwc-table-cell-padding-x: var(--fwc-table-cell-padding-x, 1rem);
      --_fwc-table-header-padding-y: var(--fwc-table-header-padding-y, 0.75rem);
      --_fwc-table-font-size: var(--fwc-table-font-size, 0.875rem);
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-surface, #ffffff);
      --_fwc-table-header-position: static;
      --_fwc-table-header-z-index: auto;
      --_fwc-table-header-shadow: none;
      --_fwc-table-cell-border-inline: none;
    }

    :host([dense]) {
      --_fwc-table-cell-padding-y: var(--fwc-table-dense-cell-padding-y, 0.375rem);
      --_fwc-table-cell-padding-x: var(--fwc-table-dense-cell-padding-x, 0.75rem);
      --_fwc-table-header-padding-y: var(--fwc-table-dense-header-padding-y, 0.5rem);
      --_fwc-table-font-size: var(--fwc-table-dense-font-size, 0.8125rem);
    }

    :host([striped]) {
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    :host([sticky-header]) {
      --_fwc-table-header-position: sticky;
      --_fwc-table-header-z-index: 2;
      --_fwc-table-header-shadow: inset 0 -1px 0 var(--eds-color-border-neutral-medium, #bebebe);
    }

    :host([bordered]) {
      --_fwc-table-cell-border-inline: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .caption {
      flex: 0 0 auto;
      padding: 0 0 var(--eds-spacing-vertical-xs, 0.5rem) 0;
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.4;
      color: var(--eds-color-text-neutral-subtle, #565656);
      text-align: left;
    }

    .scroll-container {
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      max-height: var(--fwc-table-max-height, none);
      overflow: auto;
      box-sizing: border-box;
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
    }

    .table {
      display: table;
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: var(--_fwc-table-font-size);
      line-height: 1.43;
    }

    slot {
      display: contents;
    }
  `;

  /** Reduces row padding and font size for high-density views. */
  @property({ type: Boolean, reflect: true })
  dense = false;

  /** Applies alternating subtle background striping on even body rows. */
  @property({ type: Boolean, reflect: true })
  striped = false;

  /** Pins `<fwc-table-header-cell>` elements to the top while scrolling. */
  @property({ type: Boolean, reflect: true, attribute: 'sticky-header' })
  stickyHeader = false;

  /** Adds vertical column dividers between cells. */
  @property({ type: Boolean, reflect: true })
  bordered = false;

  /** Accessible table caption displayed above the table. */
  @property({ type: String, reflect: true })
  caption = '';

  override render() {
    const hasCaption = this.caption.trim().length > 0;
    return html`
      ${hasCaption ? html`<div id="caption" class="caption" part="caption">${this.caption}</div>` : nothing}
      <div class="scroll-container" part="scroll-container">
        <div
          class="table"
          part="table"
          role="table"
          aria-labelledby=${hasCaption ? 'caption' : nothing}
        >
          <slot></slot>
        </div>
      </div>
    `;
  }
}

export function defineFusionTable(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TABLE_TAG)) {
    customElements.define(FUSION_TABLE_TAG, FusionTable);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TABLE_TAG]: FusionTable;
  }
}
