import {
  FUSION_ICON_BUTTON_TAG,
  FusionIconButton,
  type FusionIconButtonClickDetail,
  type FusionIconButtonColor,
  type FusionIconButtonSize,
  type FusionIconButtonTarget,
} from '@equinor/fusion-components-web/icon-button';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const IconButton = /* @__PURE__ */ createComponent({
  tagName: FUSION_ICON_BUTTON_TAG,
  elementClass: FusionIconButton,
  react: React,
  events: {
    onFusionClick: 'fusion-click' as EventName<CustomEvent<FusionIconButtonClickDetail>>,
  },
});

export type {
  FusionIconButtonClickDetail,
  FusionIconButtonColor,
  FusionIconButtonSize,
  FusionIconButtonTarget,
};
