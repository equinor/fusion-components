import {
  FUSION_SLIDER_TAG,
  FusionSlider,
  type FusionSliderChangeDetail,
  type FusionSliderOutputFormatter,
} from '@equinor/fusion-components-web/slider';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Slider = /* @__PURE__ */ createComponent({
  tagName: FUSION_SLIDER_TAG,
  elementClass: FusionSlider,
  react: React,
  events: {
    onInput: 'input' as EventName<CustomEvent<FusionSliderChangeDetail>>,
    onChange: 'change' as EventName<CustomEvent<FusionSliderChangeDetail>>,
  },
});

export type { FusionSliderChangeDetail, FusionSliderOutputFormatter };
