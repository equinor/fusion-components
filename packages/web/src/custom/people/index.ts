import { defineFusionPeoplePicker } from './fusion-people-picker.js';
import { defineFusionPeoplePickerList } from './fusion-people-picker-list.js';
import { defineFusionPeoplePickerListItem } from './fusion-people-picker-list-item.js';
import { defineFusionPeoplePickerSearch } from './fusion-people-picker-search.js';
import { defineFusionPeoplePill } from './fusion-people-pill.js';
import { defineFusionPeopleViewMode } from './fusion-people-view-mode.js';
import { defineFusionPeopleViewer } from './fusion-people-viewer.js';

defineFusionPeopleViewMode();
defineFusionPeoplePill();
defineFusionPeoplePickerSearch();
defineFusionPeoplePickerListItem();
defineFusionPeoplePickerList();
defineFusionPeopleViewer();
defineFusionPeoplePicker();

export { ClickOutsideController } from './click-outside-controller.js';
export { type PickerContext, pickerContext } from './context.js';
export {
  PersonAddedEvent,
  PersonRemovedEvent,
  SelectionChangedEvent,
} from './events.js';
export { PeopleBaseElement, peopleBaseStyle } from './fusion-people-base.js';
export {
  defineFusionPeoplePicker,
  FUSION_PEOPLE_PICKER_TAG,
  FusionPeoplePicker,
  pickerStyle,
} from './fusion-people-picker.js';
export {
  defineFusionPeoplePickerList,
  FUSION_PEOPLE_PICKER_LIST_TAG,
  FusionPeoplePickerList,
  listStyle,
} from './fusion-people-picker-list.js';
export {
  defineFusionPeoplePickerListItem,
  FUSION_PEOPLE_PICKER_LIST_ITEM_TAG,
  FusionPeoplePickerListItem,
  listItemStyle,
  NavigateListItemEvent,
} from './fusion-people-picker-list-item.js';
export {
  ClearInputEvent,
  defineFusionPeoplePickerSearch,
  FUSION_PEOPLE_PICKER_SEARCH_TAG,
  FusionPeoplePickerSearch,
  searchStyle,
} from './fusion-people-picker-search.js';
export {
  defineFusionPeoplePill,
  FUSION_PEOPLE_PILL_TAG,
  FusionPeoplePill,
  pillStyle,
} from './fusion-people-pill.js';
export {
  defineFusionPeopleViewMode,
  FUSION_PEOPLE_VIEW_MODE_TAG,
  FusionPeopleViewMode,
  tableViewStyles,
  type ViewModeChangeDetail,
  ViewModeChangeEvent,
} from './fusion-people-view-mode.js';
export {
  defineFusionPeopleViewer,
  FUSION_PEOPLE_VIEWER_TAG,
  FusionPeopleViewer,
  peopleViewerStyle,
} from './fusion-people-viewer.js';
export { ResolvedController } from './resolved-controller.js';
export { SelectedController } from './selected-controller.js';
export {
  DEFAULT_PEOPLE_TABLE_COLUMNS,
  type ListElementProps,
  type ListItemElementProps,
  type PeopleDisplayMode,
  type PeopleProps,
  type PeopleSelectionEventDetail,
  type PeopleTableColumn,
  type PeopleViewerElementProps,
  type PickerElementProps,
  type PillElementProps,
  type SearchElementProps,
  type TableColumns,
} from './types.js';
export {
  mapResolveToPersonInfo,
  mapToPersonInfo,
  resolveFailedAvatarUrl,
  ucFirst,
} from './utils.js';
