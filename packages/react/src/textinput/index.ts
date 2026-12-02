import {
  FUSION_TEXTINPUT_TAG,
  FusionTextInput,
  type FusionTextInputDetail,
  type FusionTextInputType,
  type FusionTextInputVariant,
} from '@equinor/fusion-components-web/textinput';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const TextInput = /* @__PURE__ */ createComponent({
  tagName: FUSION_TEXTINPUT_TAG,
  elementClass: FusionTextInput,
  react: React,
  events: {
    onFusionInput: 'fusion-input' as EventName<CustomEvent<FusionTextInputDetail>>,
    onFusionChange: 'fusion-change' as EventName<CustomEvent<FusionTextInputDetail>>,
  },
});

export type { FusionTextInputDetail, FusionTextInputType, FusionTextInputVariant };
