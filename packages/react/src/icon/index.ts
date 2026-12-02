import {
  FUSION_ICON_TAG,
  FusionIcon,
  type FusionIconData,
  getIcon,
  listRegisteredIcons,
  registerIcon,
  registerIcons,
} from '@equinor/fusion-components-web/icon';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Icon = /* @__PURE__ */ createComponent({
  tagName: FUSION_ICON_TAG,
  elementClass: FusionIcon,
  react: React,
});

export { type FusionIconData, getIcon, listRegisteredIcons, registerIcon, registerIcons };
