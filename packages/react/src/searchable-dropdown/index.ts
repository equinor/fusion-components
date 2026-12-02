import {
  FUSION_SEARCHABLE_DROPDOWN_PROVIDER_TAG,
  FUSION_SEARCHABLE_DROPDOWN_TAG,
  FusionSearchableDropdown,
  FusionSearchableDropdownProvider,
  type SearchableDropdownResolver,
  type SearchableDropdownResult,
  type SearchableDropdownResultItem,
} from '@equinor/fusion-components-web/searchable-dropdown';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const SearchableDropdownProvider = /* @__PURE__ */ createComponent({
  tagName: FUSION_SEARCHABLE_DROPDOWN_PROVIDER_TAG,
  elementClass: FusionSearchableDropdownProvider,
  react: React,
});

export const SearchableDropdown = /* @__PURE__ */ createComponent({
  tagName: FUSION_SEARCHABLE_DROPDOWN_TAG,
  elementClass: FusionSearchableDropdown,
  react: React,
  events: {
    onSelect: 'select' as EventName<CustomEvent<{ selected: SearchableDropdownResultItem[] }>>,
    onSearch: 'search' as EventName<CustomEvent<{ query: string }>>,
  },
});

export type { SearchableDropdownResolver, SearchableDropdownResult, SearchableDropdownResultItem };
