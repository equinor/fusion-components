import { html } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionRadio, type FusionRadio } from '../radio/fusion-radio.js';
import { FusionListItem, type FusionListItemGraphic } from './fusion-list-item.js';

export const FUSION_RADIO_LIST_ITEM_TAG = 'fusion-radio-list-item';

/**
 * List item with an integrated EDS v2 `<fusion-radio>` control.
 *
 * @element fusion-radio-list-item
 */
export class FusionRadioListItem extends FusionListItem {
  @property({ type: Boolean, reflect: true })
  left = false;

  @property({ type: String, reflect: true })
  override graphic: FusionListItemGraphic = 'control';

  private handleRadioChange(event: Event): void {
    event.stopPropagation();
    const radio = event.target as FusionRadio;
    if (this.selected !== radio.checked) {
      this.selected = radio.checked;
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
      <fusion-radio
        .checked=${this.selected}
        .name=${this.group ?? 'fusion-radio-list'}
        .value=${this.value}
        ?disabled=${this.disabled}
        @click=${(event: Event) => event.stopPropagation()}
        @change=${this.handleRadioChange}
      ></fusion-radio>
    `;

    return html`
      ${this.left ? control : this.renderGraphic()}
      ${this.renderText()}
      ${this.left ? this.renderMeta() : control}
    `;
  }
}

export function defineFusionRadioListItem(): void {
  defineFusionRadio();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_RADIO_LIST_ITEM_TAG)) {
    customElements.define(FUSION_RADIO_LIST_ITEM_TAG, FusionRadioListItem);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_RADIO_LIST_ITEM_TAG]: FusionRadioListItem;
  }
}
