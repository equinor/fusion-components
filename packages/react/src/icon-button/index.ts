import {
  FUSION_ICON_BUTTON_TAG,
  FUSION_ICON_BUTTON_TOGGLE_TAG,
  FusionIconButton,
  type FusionIconButtonClickDetail,
  type FusionIconButtonColor,
  type FusionIconButtonSize,
  type FusionIconButtonTarget,
  FusionIconButtonToggle,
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

export const IconButtonToggle = /* @__PURE__ */ createComponent({
  tagName: FUSION_ICON_BUTTON_TOGGLE_TAG,
  elementClass: FusionIconButtonToggle,
  react: React,
  events: {
    onChange: 'change' as EventName<CustomEvent<{ isOn: boolean }>>,
  },
});

export type {
  FusionIconButtonClickDetail,
  FusionIconButtonColor,
  FusionIconButtonSize,
  FusionIconButtonTarget,
};
