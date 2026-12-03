import {
  FUSION_PEOPLE_PICKER_TAG,
  FUSION_PEOPLE_VIEWER_TAG,
  FusionPeoplePicker,
  FusionPeopleViewer,
  type PeopleDisplayMode,
  type PeopleTableColumn,
  type PersonAddedEvent,
  type PersonRemovedEvent,
  type SelectionChangedEvent,
  type TableColumns,
} from '@equinor/fusion-components-web/people';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const PeopleViewer = /* @__PURE__ */ createComponent({
  tagName: FUSION_PEOPLE_VIEWER_TAG,
  elementClass: FusionPeopleViewer,
  react: React,
  events: {
    onSelectionChanged: 'selection-changed' as EventName<SelectionChangedEvent>,
    onPersonAdded: 'person-added' as EventName<PersonAddedEvent>,
    onPersonRemoved: 'person-removed' as EventName<PersonRemovedEvent>,
  },
});

export const PeoplePicker = /* @__PURE__ */ createComponent({
  tagName: FUSION_PEOPLE_PICKER_TAG,
  elementClass: FusionPeoplePicker,
  react: React,
  events: {
    onSelectionChanged: 'selection-changed' as EventName<SelectionChangedEvent>,
    onPersonAdded: 'person-added' as EventName<PersonAddedEvent>,
    onPersonRemoved: 'person-removed' as EventName<PersonRemovedEvent>,
  },
});

export type {
  PeopleDisplayMode,
  PeopleTableColumn,
  PersonAddedEvent,
  PersonRemovedEvent,
  SelectionChangedEvent,
  TableColumns,
};
