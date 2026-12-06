import {
  FUSION_SPLIT_PANEL_TAG,
  FusionSplitPanel,
  type FusionSplitPanelOrientation,
  type FusionSplitPanelRepositionDetail,
} from '@equinor/fusion-components-web/split-panel';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const SplitPanel = /* @__PURE__ */ createComponent({
  tagName: FUSION_SPLIT_PANEL_TAG,
  elementClass: FusionSplitPanel,
  react: React,
  events: {
    onReposition: 'reposition' as EventName<CustomEvent<FusionSplitPanelRepositionDetail>>,
  },
});

export type { FusionSplitPanelOrientation, FusionSplitPanelRepositionDetail };
