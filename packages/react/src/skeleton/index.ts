import {
  FUSION_SKELETON_TAG,
  FusionSkeleton,
  type FusionSkeletonSize,
  type FusionSkeletonVariant,
} from '@equinor/fusion-components-web/skeleton';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Skeleton = /* @__PURE__ */ createComponent({
  tagName: FUSION_SKELETON_TAG,
  elementClass: FusionSkeleton,
  react: React,
});

export type { FusionSkeletonSize, FusionSkeletonVariant };
