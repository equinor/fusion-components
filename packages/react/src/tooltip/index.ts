import {
  FUSION_TOOLTIP_TAG,
  FusionTooltip,
  type FusionTooltipPlacement,
  type FusionTooltipToggleDetail,
} from '@equinor/fusion-components-web/tooltip';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Tooltip = /* @__PURE__ */ createComponent({
  tagName: FUSION_TOOLTIP_TAG,
  elementClass: FusionTooltip,
  react: React,
  events: {
    // @lit/react requires branded EventName casts for typed CustomEvent handlers
    onToggle: 'toggle' as EventName<CustomEvent<FusionTooltipToggleDetail>>,
  },
});

export type TooltipProps = React.ComponentProps<typeof Tooltip>;
export type { FusionTooltipPlacement, FusionTooltipToggleDetail };
