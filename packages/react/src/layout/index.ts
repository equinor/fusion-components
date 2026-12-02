import { FUSION_LAYOUT_TAG, FusionLayout } from '@equinor/fusion-components-web/layout';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Layout = /* @__PURE__ */ createComponent({
  tagName: FUSION_LAYOUT_TAG,
  elementClass: FusionLayout,
  react: React,
});
