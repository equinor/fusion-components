import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { DynamicStringSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/banner';
import type { FusionBannerVariant } from '@equinor/fusion-components-web/banner';
import { css, html, nothing } from 'lit';
import { z } from 'zod';
import { mapA2uiIconName } from './fusion-icon.js';

const FusionA2uiBannerSchema = z
  .object({
    message: DynamicStringSchema,
    variant: z.enum(['info', 'warning', 'danger', 'success', 'neutral']).default('info').optional(),
    icon: DynamicStringSchema.optional(),
    weight: WeightSchema.optional(),
  })
  .strict();

export const FusionA2uiBannerApi = {
  name: 'Banner',
  schema: FusionA2uiBannerSchema,
};

export class FusionA2uiBannerElement extends A2uiLitElement<typeof FusionA2uiBannerApi> {
  static readonly tagName = 'fwc-a2ui-banner';

  static override styles = css`
    :host {
      display: block;
      width: 100%;
    }
  `;

  protected override readonly api = FusionA2uiBannerApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const variant: FusionBannerVariant = props.variant ?? 'info';
    const iconName =
      typeof props.icon === 'string' && props.icon.trim().length > 0
        ? mapA2uiIconName(props.icon.trim())
        : undefined;

    return html`
      <fwc-banner
        variant=${variant}
        icon=${iconName ?? nothing}
        message=${props.message ?? ''}
      ></fwc-banner>
    `;
  }
}

export const FusionA2uiBanner: WebComponentImplementation<typeof FusionA2uiBannerSchema> = {
  ...FusionA2uiBannerApi,
  tagName: FusionA2uiBannerElement.tagName,
  element: FusionA2uiBannerElement,
};
