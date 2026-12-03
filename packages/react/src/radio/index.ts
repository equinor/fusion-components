import {
  FUSION_RADIO_TAG,
  FusionRadio,
  type FusionRadioChangeDetail,
} from '@equinor/fusion-components-web/radio';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Radio = /* @__PURE__ */ createComponent({
  tagName: FUSION_RADIO_TAG,
  elementClass: FusionRadio,
  react: React,
  events: {
    onFusionChange: 'fusion-change' as EventName<CustomEvent<FusionRadioChangeDetail>>,
  },
});

export type { FusionRadioChangeDetail };
