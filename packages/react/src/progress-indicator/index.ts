import {
  FUSION_CIRCULAR_PROGRESS_TAG,
  FUSION_DOTS_PROGRESS_TAG,
  FUSION_STAR_PROGRESS_TAG,
  FusionCircularProgress,
  FusionDotsProgress,
  type FusionProgressColor,
  type FusionProgressSize,
  FusionStarProgress,
} from '@equinor/fusion-components-web/progress-indicator';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const CircularProgress = /* @__PURE__ */ createComponent({
  tagName: FUSION_CIRCULAR_PROGRESS_TAG,
  elementClass: FusionCircularProgress,
  react: React,
});

export const DotsProgress = /* @__PURE__ */ createComponent({
  tagName: FUSION_DOTS_PROGRESS_TAG,
  elementClass: FusionDotsProgress,
  react: React,
});

export const StarProgress = /* @__PURE__ */ createComponent({
  tagName: FUSION_STAR_PROGRESS_TAG,
  elementClass: FusionStarProgress,
  react: React,
});

export type { FusionProgressColor, FusionProgressSize };
