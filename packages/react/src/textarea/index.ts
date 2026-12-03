import {
  FUSION_TEXTAREA_TAG,
  FusionTextArea,
  type FusionTextAreaDetail,
  type FusionTextAreaResize,
  type FusionTextAreaVariant,
} from '@equinor/fusion-components-web/textarea';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const TextArea = /* @__PURE__ */ createComponent({
  tagName: FUSION_TEXTAREA_TAG,
  elementClass: FusionTextArea,
  react: React,
  events: {
    onFusionInput: 'fusion-input' as EventName<CustomEvent<FusionTextAreaDetail>>,
    onFusionChange: 'fusion-change' as EventName<CustomEvent<FusionTextAreaDetail>>,
  },
});

export type { FusionTextAreaDetail, FusionTextAreaResize, FusionTextAreaVariant };
