import { spec } from '@a2ui/web_core';
import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { DynamicStringSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/typography';
import type { FusionTypographyVariant } from '@equinor/fusion-components-web/typography';
import { css, html, nothing } from 'lit';
import { z } from 'zod';

const FusionA2uiTextSchema = spec(
  z
    .object({
      text: DynamicStringSchema,
      variant: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'caption', 'body']).default('body').optional(),
      weight: WeightSchema.optional(),
    })
    .strict(),
  { mixins: [] },
);

export const FusionA2uiTextApi = {
  name: 'Text',
  schema: FusionA2uiTextSchema,
};

type A2uiTextVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'caption' | 'body';

function mapA2uiTextVariant(variant?: A2uiTextVariant): FusionTypographyVariant {
  switch (variant) {
    case 'h1':
    case 'h2':
    case 'h3':
    case 'h4':
    case 'h5':
    case 'caption':
      return variant;
    case 'body':
    case undefined:
      return 'body_short';
  }
}

export class FusionA2uiTextElement extends A2uiLitElement<typeof FusionA2uiTextApi> {
  static readonly tagName = 'fwc-a2ui-text';

  static override styles = css`
    :host {
      display: contents;
    }

    fwc-typography::part(text) {
      color: var(--_a2ui-text-color, var(--eds-color-text-neutral-strong, #3d3d3d));
    }

    fwc-typography[variant='caption']::part(text) {
      color: var(--_a2ui-text-color, var(--eds-color-text-neutral-subtle, #565656));
    }
  `;

  protected override readonly api = FusionA2uiTextApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const variant = mapA2uiTextVariant(props.variant);
    const tone = props.variant === 'caption' ? 'subtle' : 'default';
    const text = typeof props.text === 'string' ? props.text : String(props.text ?? '');
    const flexStyle = typeof props.weight === 'number' ? `flex: ${props.weight};` : nothing;

    return html`
      <fwc-typography variant=${variant} tone=${tone} style=${flexStyle}>
        ${text}
      </fwc-typography>
    `;
  }
}

export const FusionA2uiText: WebComponentImplementation<typeof FusionA2uiTextSchema> = {
  ...FusionA2uiTextApi,
  tagName: FusionA2uiTextElement.tagName,
  element: FusionA2uiTextElement,
};
