import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { DynamicStringSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/badge';
import type {
  FusionBadgeEmphasis,
  FusionBadgeSize,
  FusionBadgeTone,
} from '@equinor/fusion-components-web/badge';
import { html, nothing } from 'lit';
import { z } from 'zod';

const FusionA2uiBadgeSchema = z
  .object({
    text: DynamicStringSchema,
    tone: z
      .enum(['neutral', 'accent', 'info', 'success', 'warning', 'danger'])
      .default('neutral')
      .optional(),
    emphasis: z.enum(['subtle', 'strong']).default('subtle').optional(),
    size: z.enum(['sm', 'md']).default('md').optional(),
    weight: WeightSchema.optional(),
  })
  .strict();

export const FusionA2uiBadgeApi = {
  name: 'Badge',
  schema: FusionA2uiBadgeSchema,
};

export class FusionA2uiBadgeElement extends A2uiLitElement<typeof FusionA2uiBadgeApi> {
  static readonly tagName = 'fusion-a2ui-badge';

  protected override readonly api = FusionA2uiBadgeApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const tone: FusionBadgeTone = props.tone ?? 'neutral';
    const emphasis: FusionBadgeEmphasis = props.emphasis ?? 'subtle';
    const size: FusionBadgeSize = props.size ?? 'md';

    return html`
      <fusion-badge tone=${tone} emphasis=${emphasis} size=${size}>
        ${props.text ?? ''}
      </fusion-badge>
    `;
  }
}

export const FusionA2uiBadge: WebComponentImplementation<typeof FusionA2uiBadgeSchema> = {
  ...FusionA2uiBadgeApi,
  tagName: FusionA2uiBadgeElement.tagName,
  element: FusionA2uiBadgeElement,
};
