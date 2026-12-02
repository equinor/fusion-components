import {
  FUSION_DATERANGE_TAG,
  FUSION_DATETIME_TAG,
  FusionDateRange,
  type FusionDateRangeVariant,
  FusionDateTime,
  type FusionDateTimePreset,
  type FusionWeekDay,
} from '@equinor/fusion-components-web/date';
import { createComponent } from '@lit/react';
import * as React from 'react';

export const DateTime = /* @__PURE__ */ createComponent({
  tagName: FUSION_DATETIME_TAG,
  elementClass: FusionDateTime,
  react: React,
});

export const DateRange = /* @__PURE__ */ createComponent({
  tagName: FUSION_DATERANGE_TAG,
  elementClass: FusionDateRange,
  react: React,
});

export type { FusionDateRangeVariant, FusionDateTimePreset, FusionWeekDay };
