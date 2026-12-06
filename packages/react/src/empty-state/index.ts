import {
  FUSION_EMPTY_STATE_TAG,
  FusionEmptyState,
  type FusionEmptyStateVariant,
} from '@equinor/fusion-components-web/empty-state';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const EmptyState = /* @__PURE__ */ createComponent({
  tagName: FUSION_EMPTY_STATE_TAG,
  elementClass: FusionEmptyState,
  react: React,
});

export type EmptyStateProps = React.ComponentProps<typeof EmptyState>;
export type { FusionEmptyStateVariant };
