import { defineFusionSearchableDropdown } from './fusion-searchable-dropdown.js';
import { defineFusionSearchableDropdownProvider } from './fusion-searchable-dropdown-provider.js';

defineFusionSearchableDropdownProvider();
defineFusionSearchableDropdown();

export {
  defineFusionSearchableDropdown,
  FUSION_SEARCHABLE_DROPDOWN_TAG,
  FusionSearchableDropdown,
} from './fusion-searchable-dropdown.js';
export {
  defineFusionSearchableDropdownProvider,
  FUSION_SEARCHABLE_DROPDOWN_PROVIDER_TAG,
  FusionSearchableDropdownProvider,
  SEARCHABLE_DROPDOWN_CONNECT_EVENT,
  type SearchableDropdownConnectDetail,
} from './fusion-searchable-dropdown-provider.js';
export type {
  SearchableDropdownResolver,
  SearchableDropdownResult,
  SearchableDropdownResultItem,
  SearchableDropdownSelectEventDetail,
} from './types.js';
