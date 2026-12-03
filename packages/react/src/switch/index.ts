import {
  FUSION_SWITCH_TAG,
  FusionSwitch,
  type FusionSwitchChangeDetail,
} from '@equinor/fusion-components-web/switch';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Switch = /* @__PURE__ */ createComponent({
  tagName: FUSION_SWITCH_TAG,
  elementClass: FusionSwitch,
  react: React,
  events: {
    onFusionChange: 'fusion-change' as EventName<CustomEvent<FusionSwitchChangeDetail>>,
  },
});

export type { FusionSwitchChangeDetail };
