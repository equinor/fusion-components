import {
  FUSION_CHECKBOX_TAG,
  FusionCheckbox,
  type FusionCheckboxChangeDetail,
} from '@equinor/fusion-components-web/checkbox';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Checkbox = /* @__PURE__ */ createComponent({
  tagName: FUSION_CHECKBOX_TAG,
  elementClass: FusionCheckbox,
  react: React,
  events: {
    onFusionChange: 'fusion-change' as EventName<CustomEvent<FusionCheckboxChangeDetail>>,
  },
});

export type { FusionCheckboxChangeDetail };
