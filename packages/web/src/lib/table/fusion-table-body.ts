import { css, html, LitElement } from 'lit';

export const FUSION_TABLE_BODY_TAG = 'fwc-table-body';

/**
 * Table body row group used inside `<fwc-table>`.
 *
 * @element fwc-table-body
 * @slot - `<fwc-table-row>` data rows.
 */
export class FusionTableBody extends LitElement {
  static override styles = css`
    :host {
      display: table-row-group;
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

export function defineFusionTableBody(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TABLE_BODY_TAG)) {
    customElements.define(FUSION_TABLE_BODY_TAG, FusionTableBody);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TABLE_BODY_TAG]: FusionTableBody;
  }
}
