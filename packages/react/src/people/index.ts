import {
  FUSION_PEOPLE_PICKER_TAG,
  FUSION_PEOPLE_VIEWER_TAG,
  FusionPeoplePicker,
  FusionPeopleViewer,
  type PeopleDisplayMode,
  type PeopleTableColumn,
} from '@equinor/fusion-components-web/people';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const PeopleViewer = /* @__PURE__ */ createComponent({
  tagName: FUSION_PEOPLE_VIEWER_TAG,
  elementClass: FusionPeopleViewer,
  react: React,
  events: {
    onPersonClick: 'person-click' as EventName<CustomEvent<{ person: unknown }>>,
    onPersonRemove: 'person-remove' as EventName<CustomEvent<{ person: unknown }>>,
    onSelectionChanged: 'selection-changed' as EventName<CustomEvent<{ people: unknown[] }>>,
  },
});

export const PeoplePicker = /* @__PURE__ */ createComponent({
  tagName: FUSION_PEOPLE_PICKER_TAG,
  elementClass: FusionPeoplePicker,
  react: React,
  events: {
    onSelectionChanged: 'selection-changed' as EventName<CustomEvent<{ people: unknown[] }>>,
    onPersonAdded: 'person-added' as EventName<CustomEvent<{ person: unknown }>>,
    onPersonRemoved: 'person-removed' as EventName<CustomEvent<{ person: unknown }>>,
  },
});

export type { PeopleDisplayMode, PeopleTableColumn };
