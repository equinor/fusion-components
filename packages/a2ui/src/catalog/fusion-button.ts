import { spec } from '@a2ui/web_core';
import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { ActionSchema, CheckRuleSchema, ChildSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/button';
import type { FusionButtonSize, FusionButtonVariant } from '@equinor/fusion-components-web/button';
import { css, html, nothing } from 'lit';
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

  static override styles = css`
    :host {
      display: inline-flex;
    }

    fusion-button {
      --_a2ui-text-color: currentColor;
      --a2ui-text-color-text: currentColor;
      --a2ui-color-on-background: currentColor;
    }

    fusion-button[variant='primary'],
    fusion-button[variant='contained'] {
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      --_a2ui-text-color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      --a2ui-text-color-text: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
    }

    fusion-button[variant='secondary'] {
      color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
      --_a2ui-text-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
      --a2ui-text-color-text: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    fusion-button[variant='danger'] {
      color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
      --_a2ui-text-color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
      --a2ui-text-color-text: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
    }

    fusion-button[variant='ghost'] {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_a2ui-text-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --a2ui-text-color-text: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    fusion-button[disabled] {
      color: var(--eds-color-text-disabled, #6f6f6f);
      --_a2ui-text-color: var(--eds-color-text-disabled, #6f6f6f);
      --a2ui-text-color-text: var(--eds-color-text-disabled, #6f6f6f);
    }
  `;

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
