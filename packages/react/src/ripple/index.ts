import { FUSION_RIPPLE_TAG, FusionRipple } from '@equinor/fusion-components-web/ripple';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Ripple = /* @__PURE__ */ createComponent({
  tagName: FUSION_RIPPLE_TAG,
  elementClass: FusionRipple,
  react: React,
});
