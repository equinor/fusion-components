import { WeightSchema } from '@a2ui/web_core/catalogs/basic/v1';
import type { WebComponentImplementation } from '@a2ui/web_core/universal';
import { A2uiLitElement } from '@a2ui/web_core/universal';
import { DynamicStringSchema } from '@a2ui/web_core/v1_0';
import '@equinor/fusion-components-web/icon';
import { html, nothing } from 'lit';
import { z } from 'zod';

const FusionA2uiIconSchema = z
  .object({
    name: z.union([DynamicStringSchema, z.object({ svgPath: z.string() }).strict()]),
    weight: WeightSchema.optional(),
  })
  .strict();

export const FusionA2uiIconApi = {
  name: 'Icon',
  schema: FusionA2uiIconSchema,
};

const A2UI_TO_EDS_ICON: Record<string, string> = {
  accountCircle: 'person',
  arrowBack: 'arrow_back',
  arrowForward: 'arrow_forward',
  calendarToday: 'calendar',
  checkCircle: 'check_circle_outlined',
  delete: 'delete_to_trash',
  error: 'error_outlined',
  filter: 'filter_alt',
  help: 'help_outline',
  info: 'info_circle',
  moreVert: 'more_vertical',
  star: 'star_filled',
  starBorder: 'star_outlined',
  visibilityOff: 'visibility_off',
  warning: 'warning_outlined',
};

function mapA2uiIconName(name: string): string {
  const mapped = A2UI_TO_EDS_ICON[name];
  if (mapped) {
    return mapped;
  }
  return name.replace(/([A-Z])/g, '_$1').toLowerCase();
}

export class FusionA2uiIconElement extends A2uiLitElement<typeof FusionA2uiIconApi> {
  static readonly tagName = 'fusion-a2ui-icon';

  protected override readonly api = FusionA2uiIconApi;

  override render() {
    const props = this.controller.props;
    if (!props) {
      return nothing;
    }

    const name = props.name;
    if (typeof name === 'object' && name !== null && 'svgPath' in name) {
      return html`<fusion-icon svg-path-data=${name.svgPath}></fusion-icon>`;
    }

    const iconName = typeof name === 'string' ? mapA2uiIconName(name) : '';
    return html`<fusion-icon name=${iconName}></fusion-icon>`;
  }
}

export const FusionA2uiIcon: WebComponentImplementation<typeof FusionA2uiIconApi.schema> = {
  ...FusionA2uiIconApi,
  tagName: FusionA2uiIconElement.tagName,
  element: FusionA2uiIconElement,
};
