import {
  FUSION_TYPOGRAPHY_TAG,
  FusionTypography,
  type FusionTypographyAs,
  type FusionTypographyColor,
  type FusionTypographyTone,
  type FusionTypographyVariant,
} from '@equinor/fusion-components-web/typography';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Typography = /* @__PURE__ */ createComponent({
  tagName: FUSION_TYPOGRAPHY_TAG,
  elementClass: FusionTypography,
  react: React,
});

export type {
  FusionTypographyAs,
  FusionTypographyColor,
  FusionTypographyTone,
  FusionTypographyVariant,
};
