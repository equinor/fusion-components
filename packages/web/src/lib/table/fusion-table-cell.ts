import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';
import type { FusionTableAlign } from './fusion-table-header-cell.js';

export const FUSION_TABLE_CELL_TAG = 'fwc-table-cell';

/**
 * Table data cell used inside `<fwc-table-body>` rows.
 *
 * @element fwc-table-cell
 * @slot - Cell content.
 */
export class FusionTableCell extends LitElement {
  static override styles = css`
    :host {
      display: table-cell;
      vertical-align: middle;
      box-sizing: border-box;
      padding: var(--_fwc-table-cell-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      font-size: var(--_fwc-table-font-size, 0.875rem);
      line-height: 1.43;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      background-color: var(--_fwc-table-row-bg, var(--eds-color-bg-neutral-surface, #ffffff));
      border-bottom: var(
        --_fwc-table-cell-border-bottom,
        1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)
      );
      border-inline-end: var(--_fwc-table-cell-border-inline, none);
      text-align: left;
    }

    :host(:last-child) {
      border-inline-end: none;
    }

    :host([align='center']) {
      text-align: center;
    }

    :host([align='right']) {
      text-align: right;
    }

    :host([numeric]) {
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
  `;

  /** Horizontal content alignment inside the data cell. */
  @property({ type: String, reflect: true })
  align: FusionTableAlign = 'left';

  /** Enables tabular numeric alignment (`font-variant-numeric: tabular-nums`). */
  @property({ type: Boolean, reflect: true })
  numeric = false;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'cell');
    }
  }

  override render() {
    return html`<slot></slot>`;
  }
}

export function defineFusionTableCell(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TABLE_CELL_TAG)) {
    customElements.define(FUSION_TABLE_CELL_TAG, FusionTableCell);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TABLE_CELL_TAG]: FusionTableCell;
  }
}
