import {
  FUSION_BUTTON_TAG,
  FusionButton,
  type FusionButtonClickDetail,
  type FusionButtonSize,
  type FusionButtonType,
  type FusionButtonVariant,
} from '@equinor/fusion-components-web/button';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Button = /* @__PURE__ */ createComponent({
  tagName: FUSION_BUTTON_TAG,
  elementClass: FusionButton,
  react: React,
  events: {
    onFusionClick: 'fusion-click' as EventName<CustomEvent<FusionButtonClickDetail>>,
  },
});

export type { FusionButtonClickDetail, FusionButtonSize, FusionButtonType, FusionButtonVariant };
