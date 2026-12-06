import { spec } from '@a2ui/web_core';
import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { ChildSchema, DynamicStringSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/card';
import type {
  FusionCardElevation,
  FusionCardPadding,
  FusionCardVariant,
} from '@equinor/fusion-components-web/card';
import { css, html, nothing } from 'lit';
import { z } from 'zod';

const FusionA2uiCardSchema = spec(
  z
    .object({
      child: ChildSchema,
      variant: z
        .enum(['default', 'info', 'warning', 'danger', 'success'])
        .default('default')
        .optional(),
      elevation: z.enum(['none', 'raised', 'overlay']).default('none').optional(),
      padding: z.enum(['none', 'sm', 'md', 'lg']).default('md').optional(),
      heading: DynamicStringSchema.optional(),
      subheading: DynamicStringSchema.optional(),
      weight: WeightSchema.optional(),
    })
    .strict(),
  { mixins: [] },
);

export const FusionA2uiCardApi = {
  name: 'Card',
  schema: FusionA2uiCardSchema,
};

export class FusionA2uiCardElement extends A2uiLitElement<typeof FusionA2uiCardApi> {
  static readonly tagName = 'fwc-a2ui-card';

  static override styles = css`
    :host {
      display: block;
    }
  `;

  protected override readonly api = FusionA2uiCardApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const variant: FusionCardVariant = props.variant ?? 'default';
    const elevation: FusionCardElevation = props.elevation ?? 'none';
    const padding: FusionCardPadding = props.padding ?? 'md';

    return html`
      <fwc-card
        variant=${variant}
        elevation=${elevation}
        padding=${padding}
        heading=${props.heading ?? nothing}
        subheading=${props.subheading ?? nothing}
      >
        ${props.child ? this.renderNode(props.child) : nothing}
      </fwc-card>
    `;
  }
}

export const FusionA2uiCard: WebComponentImplementation<typeof FusionA2uiCardSchema> = {
  ...FusionA2uiCardApi,
  tagName: FusionA2uiCardElement.tagName,
  element: FusionA2uiCardElement,
};
