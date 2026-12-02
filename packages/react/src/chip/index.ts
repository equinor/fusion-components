import {
  FUSION_CHIP_TAG,
  FusionChip,
  type FusionChipColor,
  type FusionChipRemoveDetail,
  type FusionChipSize,
  type FusionChipVariant,
} from '@equinor/fusion-components-web/chip';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Chip = /* @__PURE__ */ createComponent({
  tagName: FUSION_CHIP_TAG,
  elementClass: FusionChip,
  react: React,
  events: {
    onRemove: 'remove' as EventName<CustomEvent<FusionChipRemoveDetail>>,
    onFusionRemove: 'fusion-remove' as EventName<CustomEvent<FusionChipRemoveDetail>>,
  },
});

export type { FusionChipColor, FusionChipRemoveDetail, FusionChipSize, FusionChipVariant };
