import {
  FUSION_PAGE_HEADER_TAG,
  FUSION_PAGE_TAG,
  FusionPage,
  FusionPageHeader,
} from '@equinor/fusion-components-web/page';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Page = /* @__PURE__ */ createComponent({
  tagName: FUSION_PAGE_TAG,
  elementClass: FusionPage,
  react: React,
});

export const PageHeader = /* @__PURE__ */ createComponent({
  tagName: FUSION_PAGE_HEADER_TAG,
  elementClass: FusionPageHeader,
  react: React,
});
