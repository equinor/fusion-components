import { html } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionCheckbox, type FusionCheckbox } from '../checkbox/fusion-checkbox.js';
import { FusionListItem, type FusionListItemGraphic } from './fusion-list-item.js';

export const FUSION_CHECK_LIST_ITEM_TAG = 'fusion-check-list-item';

/**
 * List item with an integrated EDS v2 `<fusion-checkbox>` control.
 *
 * @element fusion-check-list-item
 */
export class FusionCheckListItem extends FusionListItem {
  @property({ type: Boolean, reflect: true })
  left = false;

  @property({ type: String, reflect: true })
  override graphic: FusionListItemGraphic = 'control';

  private handleCheckboxChange(event: Event): void {
    event.stopPropagation();
    const checkbox = event.target as FusionCheckbox;
    if (this.selected !== checkbox.checked) {
      this.selected = checkbox.checked;
      this.dispatchEvent(
        new CustomEvent('request-selected', {
          detail: { source: 'interaction', selected: this.selected, item: this },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  override render() {
    const control = html`
      <fusion-checkbox
        .checked=${this.selected}
        ?disabled=${this.disabled}
        @click=${(event: Event) => event.stopPropagation()}
        @change=${this.handleCheckboxChange}
      ></fusion-checkbox>
    `;

    return html`
      ${this.left ? control : this.renderGraphic()}
      ${this.renderText()}
      ${this.left ? nothingIfEmpty(this.renderMeta()) : control}
    `;
  }
}

function nothingIfEmpty(template: unknown) {
  return template;
}

export function defineFusionCheckListItem(): void {
  defineFusionCheckbox();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_CHECK_LIST_ITEM_TAG)) {
    customElements.define(FUSION_CHECK_LIST_ITEM_TAG, FusionCheckListItem);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_CHECK_LIST_ITEM_TAG]: FusionCheckListItem;
  }
}
