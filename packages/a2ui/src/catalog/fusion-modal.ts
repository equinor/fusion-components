import { spec } from '@a2ui/web_core';
import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { ChildSchema, DynamicStringSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/dialog';
import type { FusionDialogSize } from '@equinor/fusion-components-web/dialog';
import { css, html, nothing } from 'lit';
import { state } from 'lit/decorators.js';
import { z } from 'zod';

const FusionA2uiModalSchema = spec(
  z
    .object({
      trigger: ChildSchema,
      content: ChildSchema,
      heading: DynamicStringSchema.optional(),
      size: z.enum(['sm', 'md', 'lg', 'full']).default('md').optional(),
      weight: WeightSchema.optional(),
    })
    .strict(),
  { mixins: [] },
);

export const FusionA2uiModalApi = {
  name: 'Modal',
  schema: FusionA2uiModalSchema,
};

export class FusionA2uiModalElement extends A2uiLitElement<typeof FusionA2uiModalApi> {
  static readonly tagName = 'fwc-a2ui-modal';

  static override styles = css`
    :host {
      display: inline-block;
    }

    .modal-trigger {
      display: inline-block;
      cursor: pointer;
    }
  `;

  protected override readonly api = FusionA2uiModalApi;

  @state()
  private isOpen = false;

  private readonly handleOpen = (): void => {
    this.isOpen = true;
  };

  private readonly handleClose = (): void => {
    this.isOpen = false;
  };

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const size: FusionDialogSize = props.size ?? 'md';

    return html`
      <div class="modal-trigger" @click=${this.handleOpen}>
        ${props.trigger ? this.renderNode(props.trigger) : nothing}
      </div>
      <fwc-dialog
        ?open=${this.isOpen}
        size=${size}
        heading=${props.heading ?? nothing}
        @fusion-close=${this.handleClose}
      >
        ${this.isOpen && props.content ? this.renderNode(props.content) : nothing}
      </fwc-dialog>
    `;
  }
}

export const FusionA2uiModal: WebComponentImplementation<typeof FusionA2uiModalSchema> = {
  ...FusionA2uiModalApi,
  tagName: FusionA2uiModalElement.tagName,
  element: FusionA2uiModalElement,
};
