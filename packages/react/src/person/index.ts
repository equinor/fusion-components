import {
  FUSION_PERSON_AVATAR_TAG,
  FUSION_PERSON_CARD_TAG,
  FUSION_PERSON_LIST_ITEM_TAG,
  FUSION_PERSON_PROVIDER_TAG,
  FUSION_PERSON_SELECT_TAG,
  FUSION_PERSON_TABLE_CELL_TAG,
  FusionPersonAvatar,
  FusionPersonCard,
  FusionPersonListItem,
  FusionPersonProvider,
  FusionPersonSelect,
  FusionPersonTableCell,
  type PersonAccountType,
  type PersonDetails,
  type PersonInfo,
  type PersonItemSize,
  type PersonResolver,
  type PersonSearchResult,
  type PersonSuggestResult,
} from '@equinor/fusion-components-web/person';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const PersonProvider = /* @__PURE__ */ createComponent({
  tagName: FUSION_PERSON_PROVIDER_TAG,
  elementClass: FusionPersonProvider,
  react: React,
});

export const PersonAvatar = /* @__PURE__ */ createComponent({
  tagName: FUSION_PERSON_AVATAR_TAG,
  elementClass: FusionPersonAvatar,
  react: React,
});

export const PersonCard = /* @__PURE__ */ createComponent({
  tagName: FUSION_PERSON_CARD_TAG,
  elementClass: FusionPersonCard,
  react: React,
});

export const PersonListItem = /* @__PURE__ */ createComponent({
  tagName: FUSION_PERSON_LIST_ITEM_TAG,
  elementClass: FusionPersonListItem,
  react: React,
});

export const PersonTableCell = /* @__PURE__ */ createComponent({
  tagName: FUSION_PERSON_TABLE_CELL_TAG,
  elementClass: FusionPersonTableCell,
  react: React,
});

export const PersonSelect = /* @__PURE__ */ createComponent({
  tagName: FUSION_PERSON_SELECT_TAG,
  elementClass: FusionPersonSelect,
  react: React,
  events: {
    onSelect: 'select' as EventName<CustomEvent<{ selected: PersonInfo | null }>>,
    onChange: 'change' as EventName<CustomEvent<{ selected: PersonInfo | null }>>,
  },
});

export type {
  PersonAccountType,
  PersonDetails,
  PersonInfo,
  PersonItemSize,
  PersonResolver,
  PersonSearchResult,
  PersonSuggestResult,
};
