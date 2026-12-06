import { spec } from '@a2ui/web_core';
import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { CheckRuleSchema, DynamicBooleanSchema, DynamicStringSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/formfield';
import '@equinor/fusion-components-web/switch';
import type { FusionSwitchChangeDetail } from '@equinor/fusion-components-web/switch';
import { css, html, nothing } from 'lit';
import { z } from 'zod';

const FusionA2uiSwitchSchema = spec(
  z
    .object({
      '@checks': z.array(CheckRuleSchema).optional(),
      label: DynamicStringSchema,
      value: DynamicBooleanSchema,
      disabled: DynamicBooleanSchema.optional(),
      weight: WeightSchema.optional(),
    })
    .strict(),
  { mixins: ['Checkable'] },
);

export const FusionA2uiSwitchApi = {
  name: 'Switch',
  schema: FusionA2uiSwitchSchema,
};

export class FusionA2uiSwitchElement extends A2uiLitElement<typeof FusionA2uiSwitchApi> {
  static readonly tagName = 'fwc-a2ui-switch';

  static override styles = css`
    :host {
      display: block;
    }

    .error {
      margin-top: 4px;
      color: var(--eds-color-text-danger-subtle, #a50827);
      font-size: 0.75rem;
    }
  `;

  protected override readonly api = FusionA2uiSwitchApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const errors = props.validationErrors ?? [];
    const label = props.label ?? '';

    return html`
      <div class="fwc-a2ui-switch">
        <fwc-formfield label=${label}>
          <fwc-switch
            ?selected=${Boolean(props.value)}
            ?disabled=${Boolean(props.disabled)}
            label=${label}
            @fusion-change=${(event: CustomEvent<FusionSwitchChangeDetail>) => {
              props.setValue?.(event.detail.selected);
            }}
          ></fwc-switch>
        </fwc-formfield>
        ${errors.length > 0 ? html`<div class="error" role="alert">${errors[0]}</div>` : nothing}
      </div>
    `;
  }
}

export const FusionA2uiSwitch: WebComponentImplementation<typeof FusionA2uiSwitchSchema> = {
  ...FusionA2uiSwitchApi,
  tagName: FusionA2uiSwitchElement.tagName,
  element: FusionA2uiSwitchElement,
};
