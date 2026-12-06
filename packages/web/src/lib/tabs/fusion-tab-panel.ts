import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_TAB_PANEL_TAG = 'fwc-tab-panel';

let tabPanelIdCounter = 0;

/**
 * Tab content panel managed by `<fwc-tabs>`.
 *
 * @element fwc-tab-panel
 * @slot - Panel content shown when the panel is active.
 */
export class FusionTabPanel extends LitElement {
  static override styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      padding-top: var(--fwc-tab-panel-padding-top, var(--eds-spacing-vertical-md, 16px));
    }

    :host(:not([active])) {
      display: none;
    }
  `;

  @property({ type: String, reflect: true, attribute: 'tab-key' })
  tabKey?: string;

  @property({ type: Boolean, reflect: true })
  active = false;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'tabpanel');
    }
    if (!this.id) {
      tabPanelIdCounter += 1;
      this.id = `fwc-tab-panel-${tabPanelIdCounter}`;
    }
    if (!this.hasAttribute('slot')) {
      this.setAttribute('slot', 'panel');
    }
    this.syncVisibility();
  }

  protected override willUpdate(): void {
    this.syncVisibility();
  }

  private syncVisibility(): void {
    this.hidden = !this.active;
  }

  override render() {
    return html`<slot></slot>`;
  }
}

export function defineFusionTabPanel(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TAB_PANEL_TAG)) {
    customElements.define(FUSION_TAB_PANEL_TAG, FusionTabPanel);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TAB_PANEL_TAG]: FusionTabPanel;
  }
}
