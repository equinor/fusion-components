import { SliderApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import '@equinor/fusion-components-web/slider';
import type { FusionSliderChangeDetail } from '@equinor/fusion-components-web/slider';
import { css, html, nothing } from 'lit';

export const FusionA2uiSliderApi = SliderApi;

export class FusionA2uiSliderElement extends A2uiLitElement<typeof FusionA2uiSliderApi> {
  static readonly tagName = 'fwc-a2ui-slider';

  static override styles = css`
    :host {
      display: block;
      width: 100%;
    }

    .error {
      margin-top: 4px;
      color: var(--eds-color-text-danger-subtle, #a50827);
      font-size: 0.75rem;
    }
  `;

  protected override readonly api = FusionA2uiSliderApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const min = props.min ?? 0;
    const max = props.max ?? 100;
    const step =
      typeof props.steps === 'number' && props.steps > 0 && max > min
        ? (max - min) / props.steps
        : 1;
    const value =
      typeof props.value === 'number' && Number.isFinite(props.value) ? props.value : min;
    const errors = props.validationErrors ?? [];

    return html`
      <div class="fwc-a2ui-slider">
        <fwc-slider
          .min=${min}
          .max=${max}
          .step=${step}
          .value=${value}
          label=${props.label ?? ''}
          show-value
          @input=${(event: CustomEvent<FusionSliderChangeDetail>) => {
            if (event.target !== event.currentTarget || typeof event.detail?.value !== 'number') {
              return;
            }
            props.setValue?.(event.detail.value);
          }}
          @change=${(event: CustomEvent<FusionSliderChangeDetail>) => {
            if (event.target !== event.currentTarget || typeof event.detail?.value !== 'number') {
              return;
            }
            props.setValue?.(event.detail.value);
          }}
        ></fwc-slider>
        ${errors.length > 0 ? html`<div class="error" role="alert">${errors[0]}</div>` : nothing}
      </div>
    `;
  }
}

export const FusionA2uiSlider: WebComponentImplementation<typeof FusionA2uiSliderApi.schema> = {
  ...FusionA2uiSliderApi,
  tagName: FusionA2uiSliderElement.tagName,
  element: FusionA2uiSliderElement,
};
