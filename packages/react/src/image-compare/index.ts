import {
  FUSION_IMAGE_COMPARE_TAG,
  FusionImageCompare,
  type FusionImageCompareChangeDetail,
} from '@equinor/fusion-components-web/image-compare';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const ImageCompare = /* @__PURE__ */ createComponent({
  tagName: FUSION_IMAGE_COMPARE_TAG,
  elementClass: FusionImageCompare,
  react: React,
  events: {
    // @lit/react requires branded EventName casts for typed CustomEvent handlers
    onChange: 'change' as EventName<CustomEvent<FusionImageCompareChangeDetail>>,
  },
});

export type ImageCompareProps = React.ComponentProps<typeof ImageCompare>;
export type { FusionImageCompareChangeDetail };
