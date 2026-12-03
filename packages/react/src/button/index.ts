import {
  FUSION_BUTTON_TAG,
  FUSION_LINK_BUTTON_TAG,
  FusionButton,
  type FusionButtonClickDetail,
  type FusionButtonSize,
  type FusionButtonType,
  type FusionButtonVariant,
  FusionLinkButton,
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

export const LinkButton = /* @__PURE__ */ createComponent({
  tagName: FUSION_LINK_BUTTON_TAG,
  elementClass: FusionLinkButton,
  react: React,
});

export type { FusionButtonClickDetail, FusionButtonSize, FusionButtonType, FusionButtonVariant };
