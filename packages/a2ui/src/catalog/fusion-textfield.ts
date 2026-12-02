import { TextFieldApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import '@equinor/fusion-components-web/textarea';
import type { FusionTextAreaDetail } from '@equinor/fusion-components-web/textarea';
import '@equinor/fusion-components-web/textinput';
import type {
  FusionTextInputDetail,
  FusionTextInputType,
} from '@equinor/fusion-components-web/textinput';
import { html, nothing } from 'lit';

export const FusionA2uiTextFieldApi = TextFieldApi;

function mapA2uiTextFieldType(variant?: string): FusionTextInputType {
  switch (variant) {
    case 'number':
      return 'number';
    case 'obscured':
      return 'password';
    default:
      return 'text';
  }
}

export class FusionA2uiTextFieldElement extends A2uiLitElement<typeof FusionA2uiTextFieldApi> {
  static readonly tagName = 'fusion-a2ui-textfield';

  protected override readonly api = FusionA2uiTextFieldApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const errors = props.validationErrors ?? [];
    const errorMessage = errors[0] ?? '';
    const value = props.value ?? '';
    const placeholder = 'placeholder' in props ? (props.placeholder ?? '') : '';

    if (props.variant === 'longText') {
      return html`
        <fusion-textarea
          variant="outlined"
          label=${props.label ?? nothing}
          .value=${value}
          placeholder=${placeholder || nothing}
          error-message=${errorMessage}
          @fusion-input=${(event: CustomEvent<FusionTextAreaDetail>) => {
            props.setValue?.(event.detail.value);
          }}
        ></fusion-textarea>
      `;
    }

    return html`
      <fusion-textinput
        variant="outlined"
        type=${mapA2uiTextFieldType(props.variant)}
        label=${props.label ?? nothing}
        .value=${value}
        placeholder=${placeholder || nothing}
        error-message=${errorMessage}
        @fusion-input=${(event: CustomEvent<FusionTextInputDetail>) => {
          props.setValue?.(event.detail.value);
        }}
      ></fusion-textinput>
    `;
  }
}

export const FusionA2uiTextField: WebComponentImplementation<typeof FusionA2uiTextFieldApi.schema> =
  {
    ...FusionA2uiTextFieldApi,
    tagName: FusionA2uiTextFieldElement.tagName,
    element: FusionA2uiTextFieldElement,
  };
