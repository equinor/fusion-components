import { FUSION_PICTURE_TAG, FusionPicture } from '@equinor/fusion-components-web/picture';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Picture = /* @__PURE__ */ createComponent({
  tagName: FUSION_PICTURE_TAG,
  elementClass: FusionPicture,
  react: React,
});
