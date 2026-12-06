import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { DynamicStringSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/empty-state';
import type { FusionEmptyStateVariant } from '@equinor/fusion-components-web/empty-state';
import { css, html, nothing } from 'lit';
import { z } from 'zod';
import { mapA2uiIconName } from './fusion-icon.js';

const FusionA2uiEmptyStateSchema = z
  .object({
    heading: DynamicStringSchema,
    description: DynamicStringSchema.optional(),
    icon: DynamicStringSchema.optional(),
    variant: z.enum(['neutral', 'info', 'warning', 'danger']).default('neutral').optional(),
    compact: z.boolean().default(false).optional(),
    weight: WeightSchema.optional(),
  })
  .strict();

export const FusionA2uiEmptyStateApi = {
  name: 'EmptyState',
  schema: FusionA2uiEmptyStateSchema,
};

export class FusionA2uiEmptyStateElement extends A2uiLitElement<typeof FusionA2uiEmptyStateApi> {
  static readonly tagName = 'fwc-a2ui-empty-state';

  static override styles = css`
    :host {
      display: block;
      width: 100%;
    }
  `;

  protected override readonly api = FusionA2uiEmptyStateApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const variant: FusionEmptyStateVariant = props.variant ?? 'neutral';
    const iconName =
      typeof props.icon === 'string' && props.icon.trim().length > 0
        ? mapA2uiIconName(props.icon.trim())
        : undefined;

    return html`
      <fwc-empty-state
        heading=${props.heading ?? ''}
        description=${props.description ?? ''}
        icon=${iconName ?? nothing}
        variant=${variant}
        ?compact=${Boolean(props.compact)}
      ></fwc-empty-state>
    `;
  }
}

export const FusionA2uiEmptyState: WebComponentImplementation<typeof FusionA2uiEmptyStateSchema> = {
  ...FusionA2uiEmptyStateApi,
  tagName: FusionA2uiEmptyStateElement.tagName,
  element: FusionA2uiEmptyStateElement,
};
