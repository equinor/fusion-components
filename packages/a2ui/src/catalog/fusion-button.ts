import { spec } from '@a2ui/web_core';
import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { ActionSchema, CheckRuleSchema, ChildSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/button';
import type { FusionButtonSize, FusionButtonVariant } from '@equinor/fusion-components-web/button';
import { html, nothing } from 'lit';
import { z } from 'zod';

const FusionA2uiButtonSchema = spec(
  z
    .object({
      '@checks': z.array(CheckRuleSchema).optional(),
      child: ChildSchema,
      variant: z
        .enum(['default', 'primary', 'borderless', 'secondary', 'ghost', 'danger'])
        .default('default')
        .optional(),
      size: z.enum(['sm', 'md', 'lg']).default('md').optional(),
      action: ActionSchema,
      weight: WeightSchema.optional(),
    })
    .strict(),
  { mixins: ['Checkable'] },
);

export const FusionA2uiButtonApi = {
  name: 'Button',
  schema: FusionA2uiButtonSchema,
};

function mapA2uiButtonVariant(
  variant?: 'default' | 'primary' | 'borderless' | 'secondary' | 'ghost' | 'danger',
): FusionButtonVariant {
  switch (variant) {
    case 'primary':
      return 'primary';
    case 'borderless':
    case 'ghost':
      return 'ghost';
    case 'danger':
      return 'danger';
    case 'secondary':
    case 'default':
    case undefined:
      return 'secondary';
  }
}

export class FusionA2uiButtonElement extends A2uiLitElement<typeof FusionA2uiButtonApi> {
  static readonly tagName = 'fusion-a2ui-button';

  protected override readonly api = FusionA2uiButtonApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const isDisabled = props.isValid === false;
    const variant = mapA2uiButtonVariant(props.variant);
    const size: FusionButtonSize = props.size ?? 'md';

    return html`
      <fusion-button
        variant=${variant}
        size=${size}
        ?disabled=${isDisabled}
        @fusion-click=${() => {
          if (isDisabled) {
            return;
          }
          props.action?.();
        }}
      >
        ${props.child ? this.renderNode(props.child) : nothing}
      </fusion-button>
    `;
  }
}

export const FusionA2uiButton: WebComponentImplementation<typeof FusionA2uiButtonSchema> = {
  ...FusionA2uiButtonApi,
  tagName: FusionA2uiButtonElement.tagName,
  element: FusionA2uiButtonElement,
};
