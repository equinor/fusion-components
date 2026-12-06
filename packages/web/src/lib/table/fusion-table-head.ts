import { css, html, LitElement } from 'lit';

export const FUSION_TABLE_HEAD_TAG = 'fwc-table-head';

/**
 * Table header row group used inside `<fwc-table>`.
 *
 * @element fwc-table-head
 * @slot - `<fwc-table-row>` header rows.
 */
export class FusionTableHead extends LitElement {
  static override styles = css`
    :host {
      display: table-header-group;
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    slot {
      display: contents;
    }
  `;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'rowgroup');
    }
  }

  override render() {
    return html`<slot></slot>`;
  }
}

export function defineFusionTableHead(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TABLE_HEAD_TAG)) {
    customElements.define(FUSION_TABLE_HEAD_TAG, FusionTableHead);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TABLE_HEAD_TAG]: FusionTableHead;
  }
}
