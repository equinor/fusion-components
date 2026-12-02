import { defineFusionPeoplePicker } from './fusion-people-picker.js';
import { defineFusionPeopleViewer } from './fusion-people-viewer.js';

defineFusionPeopleViewer();
defineFusionPeoplePicker();

export {
  defineFusionPeoplePicker,
  FUSION_PEOPLE_PICKER_TAG,
  FusionPeoplePicker,
} from './fusion-people-picker.js';
export {
  defineFusionPeopleViewer,
  FUSION_PEOPLE_VIEWER_TAG,
  FusionPeopleViewer,
} from './fusion-people-viewer.js';
export {
  DEFAULT_PEOPLE_TABLE_COLUMNS,
  type PeopleDisplayMode,
  type PeopleSelectionEventDetail,
  type PeopleTableColumn,
} from './types.js';
