import {
  FUSION_BADGE_TAG,
  FusionBadge,
  type FusionBadgeEmphasis,
  type FusionBadgeSize,
  type FusionBadgeTone,
} from '@equinor/fusion-components-web/badge';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Badge = /* @__PURE__ */ createComponent({
  tagName: FUSION_BADGE_TAG,
  elementClass: FusionBadge,
  react: React,
});

export type { FusionBadgeEmphasis, FusionBadgeSize, FusionBadgeTone };
