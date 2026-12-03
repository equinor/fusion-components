import { DividerApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import '@equinor/fusion-components-web/divider';
import type { FusionDividerOrientation } from '@equinor/fusion-components-web/divider';
import { html, nothing } from 'lit';

export const FusionA2uiDividerApi = DividerApi;

export class FusionA2uiDividerElement extends A2uiLitElement<typeof FusionA2uiDividerApi> {
  static readonly tagName = 'fwc-a2ui-divider';

  protected override readonly api = FusionA2uiDividerApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const orientation: FusionDividerOrientation =
      props.axis === 'vertical' ? 'vertical' : 'horizontal';

    return html`<fwc-divider orientation=${orientation}></fwc-divider>`;
  }
}

export const FusionA2uiDivider: WebComponentImplementation<typeof FusionA2uiDividerApi.schema> = {
  ...FusionA2uiDividerApi,
  tagName: FusionA2uiDividerElement.tagName,
  element: FusionA2uiDividerElement,
};
