import {
  FUSION_SEGMENTED_CONTROL_ITEM_TAG,
  FUSION_SEGMENTED_CONTROL_TAG,
  FusionSegmentedControl,
  type FusionSegmentedControlChangeDetail,
  FusionSegmentedControlItem,
  type FusionSegmentedControlSize,
} from '@equinor/fusion-components-web/segmented-control';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const SegmentedControlItem = /* @__PURE__ */ createComponent({
  tagName: FUSION_SEGMENTED_CONTROL_ITEM_TAG,
  elementClass: FusionSegmentedControlItem,
  react: React,
});

const SegmentedControlBase = /* @__PURE__ */ createComponent({
  tagName: FUSION_SEGMENTED_CONTROL_TAG,
  elementClass: FusionSegmentedControl,
  react: React,
  events: {
    onChange: 'change' as EventName<CustomEvent<FusionSegmentedControlChangeDetail>>,
  },
});

export const SegmentedControl = Object.assign(SegmentedControlBase, {
  Item: SegmentedControlItem,
});

export type { FusionSegmentedControlChangeDetail, FusionSegmentedControlSize };
