import {
  FUSION_INTERSECTION_TAG,
  FusionIntersection,
  type FusionIntersectionDetail,
} from '@equinor/fusion-components-web/intersection';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Intersection = /* @__PURE__ */ createComponent({
  tagName: FUSION_INTERSECTION_TAG,
  elementClass: FusionIntersection,
  react: React,
  events: {
    onIntersect: 'intersect' as EventName<CustomEvent<FusionIntersectionDetail>>,
  },
});

export type { FusionIntersectionDetail };
