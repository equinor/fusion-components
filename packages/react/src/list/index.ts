import {
  FUSION_CHECK_LIST_ITEM_TAG,
  FUSION_LIST_ITEM_TAG,
  FUSION_LIST_TAG,
  FUSION_RADIO_LIST_ITEM_TAG,
  FusionCheckListItem,
  FusionList,
  type FusionListIndex,
  FusionListItem,
  type FusionListItemGraphic,
  FusionRadioListItem,
} from '@equinor/fusion-components-web/list';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const List = /* @__PURE__ */ createComponent({
  tagName: FUSION_LIST_TAG,
  elementClass: FusionList,
  react: React,
  events: {
    onAction: 'action' as EventName<CustomEvent<{ index: number }>>,
    onSelected: 'selected' as EventName<CustomEvent<{ index: FusionListIndex }>>,
  },
});

export const ListItem = /* @__PURE__ */ createComponent({
  tagName: FUSION_LIST_ITEM_TAG,
  elementClass: FusionListItem,
  react: React,
});

export const CheckListItem = /* @__PURE__ */ createComponent({
  tagName: FUSION_CHECK_LIST_ITEM_TAG,
  elementClass: FusionCheckListItem,
  react: React,
});

export const RadioListItem = /* @__PURE__ */ createComponent({
  tagName: FUSION_RADIO_LIST_ITEM_TAG,
  elementClass: FusionRadioListItem,
  react: React,
});

export type { FusionListIndex, FusionListItemGraphic };
