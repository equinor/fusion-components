import { CheckBoxApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import '@equinor/fusion-components-web/checkbox';
import type { FusionCheckboxChangeDetail } from '@equinor/fusion-components-web/checkbox';
import '@equinor/fusion-components-web/formfield';
import { html, nothing } from 'lit';

export const FusionA2uiCheckBoxApi = CheckBoxApi;

export class FusionA2uiCheckBoxElement extends A2uiLitElement<typeof FusionA2uiCheckBoxApi> {
  static readonly tagName = 'fusion-a2ui-checkbox';

  protected override readonly api = FusionA2uiCheckBoxApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const errors = props.validationErrors ?? [];

    return html`
      <div class="fusion-a2ui-checkbox">
        <fusion-formfield label=${props.label ?? ''}>
          <fusion-checkbox
            ?checked=${Boolean(props.value)}
            @fusion-change=${(event: CustomEvent<FusionCheckboxChangeDetail>) => {
              props.setValue?.(event.detail.checked);
            }}
          ></fusion-checkbox>
        </fusion-formfield>
        ${
          errors.length > 0
            ? html`<div role="alert" style="color: var(--eds-color-text-danger-strong); font-size: 0.75rem;">${errors[0]}</div>`
            : nothing
        }
      </div>
    `;
  }
}

export const FusionA2uiCheckBox: WebComponentImplementation<typeof FusionA2uiCheckBoxApi.schema> = {
  ...FusionA2uiCheckBoxApi,
  tagName: FusionA2uiCheckBoxElement.tagName,
  element: FusionA2uiCheckBoxElement,
};
