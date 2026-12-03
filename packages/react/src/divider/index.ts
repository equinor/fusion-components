import {
  FUSION_DIVIDER_TAG,
  FusionDivider,
  type FusionDividerColor,
  type FusionDividerOrientation,
  type FusionDividerSpacing,
  type FusionDividerVariant,
} from '@equinor/fusion-components-web/divider';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Divider = /* @__PURE__ */ createComponent({
  tagName: FUSION_DIVIDER_TAG,
  elementClass: FusionDivider,
  react: React,
});

export type {
  FusionDividerColor,
  FusionDividerOrientation,
  FusionDividerSpacing,
  FusionDividerVariant,
};
