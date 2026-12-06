import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_TABLE_ROW_TAG = 'fwc-table-row';

/**
 * Table row used inside `<fwc-table-head>` or `<fwc-table-body>`.
 *
 * @element fwc-table-row
 * @slot - `<fwc-table-header-cell>` or `<fwc-table-cell>` elements.
 */
export class FusionTableRow extends LitElement {
  static override styles = css`
    :host {
      display: table-row;
      --_fwc-table-row-bg: var(--eds-color-bg-neutral-surface, #ffffff);
      background-color: var(--_fwc-table-row-bg);
      transition: background-color 120ms ease;
    }

    :host(:nth-child(even)) {
      --_fwc-table-row-bg: var(
        --_fwc-table-stripe-bg,
        var(--eds-color-bg-neutral-surface, #ffffff)
      );
    }

    :host(:last-child) {
      --_fwc-table-cell-border-bottom: none;
    }

    :host([interactive]) {
      cursor: pointer;
    }

    :host([interactive]:hover) {
      --_fwc-table-row-bg: var(--eds-color-bg-neutral-fill-muted-hover, #e8e8e8);
    }

    :host([selected]) {
      --_fwc-table-row-bg: var(--eds-color-bg-accent-fill-muted-default, #deedee);
    }

    :host([selected][interactive]:hover) {
      --_fwc-table-row-bg: var(--eds-color-bg-accent-fill-muted-hover, #c9e1e2);
    }

    slot {
      display: contents;
    }
  `;

  /** Highlights the row as selected and reflects `aria-selected="true"`. */
  @property({ type: Boolean, reflect: true })
  selected = false;

  /** Enables hover feedback and pointer cursor for clickable rows. */
  @property({ type: Boolean, reflect: true })
  interactive = false;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'row');
    }
    this.syncAria();
  }

  protected override willUpdate(): void {
    this.syncAria();
  }

  private syncAria(): void {
    if (this.selected) {
      this.setAttribute('aria-selected', 'true');
    } else {
      this.removeAttribute('aria-selected');
    }
  }

  override render() {
    return html`<slot></slot>`;
  }
}

export function defineFusionTableRow(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TABLE_ROW_TAG)) {
    customElements.define(FUSION_TABLE_ROW_TAG, FusionTableRow);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TABLE_ROW_TAG]: FusionTableRow;
  }
}
