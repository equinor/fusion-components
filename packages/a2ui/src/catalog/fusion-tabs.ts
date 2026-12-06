import { TabsApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import '@equinor/fusion-components-web/tabs';
import type { FusionTabsChangeDetail } from '@equinor/fusion-components-web/tabs';
import { css, html, nothing, type PropertyValues } from 'lit';
import { state } from 'lit/decorators.js';

export const FusionA2uiTabsApi = TabsApi;

export class FusionA2uiTabsElement extends A2uiLitElement<typeof FusionA2uiTabsApi> {
  static readonly tagName = 'fwc-a2ui-tabs';

  static override styles = css`
    :host {
      display: block;
      width: 100%;
    }
  `;

  protected override readonly api = FusionA2uiTabsApi;

  @state()
  private activeIndex = 0;

  override willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);
    const tabs = this.controller.props?.tabs;
    if (tabs && tabs.length > 0 && this.activeIndex >= tabs.length) {
      this.activeIndex = 0;
    }
  }

  override render() {
    const props = this.controller.props;
    const tabs = props?.tabs;
    if (!props || !tabs || tabs.length === 0) {
      return nothing;
    }

    return html`
      <fwc-tabs
        .activeIndex=${this.activeIndex}
        @change=${(event: CustomEvent<FusionTabsChangeDetail>) => {
          if (event.target !== event.currentTarget || typeof event.detail?.index !== 'number') {
            return;
          }
          this.activeIndex = event.detail.index;
        }}
      >
        ${tabs.map(
          (tab, index) => html`
            <fwc-tab slot="tab" tab-key=${String(index)} ?active=${index === this.activeIndex}>
              ${tab.title}
            </fwc-tab>
          `,
        )}
        ${tabs.map(
          (tab, index) => html`
            <fwc-tab-panel
              slot="panel"
              tab-key=${String(index)}
              ?active=${index === this.activeIndex}
            >
              ${tab.child ? this.renderNode(tab.child) : nothing}
            </fwc-tab-panel>
          `,
        )}
      </fwc-tabs>
    `;
  }
}

export const FusionA2uiTabs: WebComponentImplementation<typeof FusionA2uiTabsApi.schema> = {
  ...FusionA2uiTabsApi,
  tagName: FusionA2uiTabsElement.tagName,
  element: FusionA2uiTabsElement,
};
