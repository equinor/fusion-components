import {
  FUSION_THEME_TAG,
  type FusionColorScheme,
  FusionTheme,
  type FusionThemeDensity,
} from '@equinor/fusion-components-web/theme';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const Theme = /* @__PURE__ */ createComponent({
  tagName: FUSION_THEME_TAG,
  elementClass: FusionTheme,
  react: React,
});

export type { FusionColorScheme, FusionThemeDensity };
