import { ChoicePickerApi } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import '@equinor/fusion-components-web/checkbox';
import '@equinor/fusion-components-web/list';
import '@equinor/fusion-components-web/select';
import { css, html, nothing } from 'lit';

export const FusionA2uiChoicePickerApi = ChoicePickerApi;

export class FusionA2uiChoicePickerElement extends A2uiLitElement<
  typeof FusionA2uiChoicePickerApi
> {
  static readonly tagName = 'fwc-a2ui-choice-picker';

  static override styles = css`
    :host {
      display: block;
    }

    .multi-group {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    }

    .group-label {
      font-family: var(--fusion-font-family, 'Equinor', sans-serif);
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--fusion-text-subtle, #565656);
    }

    .option-row {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      font-family: var(--fusion-font-family, 'Equinor', sans-serif);
      font-size: 0.875rem;
      color: var(--fusion-text-color, #3d3d3d);
      cursor: pointer;
    }
  `;

  protected override readonly api = FusionA2uiChoicePickerApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const options = props.options ?? [];
    const selectedValues: string[] = Array.isArray(props.value) ? props.value : [];
    const isMulti = props.variant === 'multipleSelection';

    if (isMulti) {
      return html`
        <div class="multi-group">
          ${props.label ? html`<span class="group-label">${props.label}</span>` : nothing}
          ${options.map((opt) => {
            const checked = selectedValues.includes(opt.value);
            return html`
              <label class="option-row">
                <fwc-checkbox
                  .checked=${checked}
                  @fusion-change=${(event: CustomEvent<{ checked: boolean }>) => {
                    const next = event.detail.checked
                      ? [...new Set([...selectedValues, opt.value])]
                      : selectedValues.filter((v) => v !== opt.value);
                    props.setValue?.(next);
                  }}
                ></fwc-checkbox>
                <span>${opt.label}</span>
              </label>
            `;
          })}
        </div>
      `;
    }

    const current = selectedValues[0] ?? '';
    return html`
      <fwc-select
        label=${props.label ?? nothing}
        .value=${current}
        @change=${(event: CustomEvent<{ value: string }>) => {
          if (event.target !== event.currentTarget || !event.detail) {
            return;
          }
          props.setValue?.(event.detail.value ? [event.detail.value] : []);
        }}
      >
        ${options.map(
          (opt) => html`
            <fwc-list-item value=${opt.value} ?selected=${opt.value === current}>
              ${opt.label}
            </fwc-list-item>
          `,
        )}
      </fwc-select>
    `;
  }
}

export const FusionA2uiChoicePicker: WebComponentImplementation<
  typeof FusionA2uiChoicePickerApi.schema
> = {
  ...FusionA2uiChoicePickerApi,
  tagName: FusionA2uiChoicePickerElement.tagName,
  element: FusionA2uiChoicePickerElement,
};
