import { FUSION_SELECT_TAG, FusionSelect } from '@equinor/fusion-components-web/select';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Select = /* @__PURE__ */ createComponent({
  tagName: FUSION_SELECT_TAG,
  elementClass: FusionSelect,
  react: React,
  events: {
    onSelected: 'selected' as EventName<CustomEvent<{ value: string; index: number }>>,
    onChange: 'change' as EventName<CustomEvent<{ value: string; index: number }>>,
  },
});
