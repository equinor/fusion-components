import { defineFusionPersonAvatar } from './fusion-person-avatar.js';
import { defineFusionPersonCard } from './fusion-person-card.js';
import { defineFusionPersonListItem } from './fusion-person-list-item.js';
import { defineFusionPersonProvider } from './fusion-person-provider.js';
import { defineFusionPersonSelect } from './fusion-person-select.js';
import { defineFusionPersonTableCell } from './fusion-person-table-cell.js';

defineFusionPersonProvider();
defineFusionPersonCard();
defineFusionPersonAvatar();
defineFusionPersonListItem();
defineFusionPersonTableCell();
defineFusionPersonSelect();

export {
  defineFusionPersonAvatar,
  FUSION_PERSON_AVATAR_TAG,
  FusionPersonAvatar,
} from './fusion-person-avatar.js';
export {
  defineFusionPersonCard,
  FUSION_PERSON_CARD_TAG,
  FusionPersonCard,
} from './fusion-person-card.js';
export {
  defineFusionPersonListItem,
  FUSION_PERSON_LIST_ITEM_TAG,
  FusionPersonListItem,
} from './fusion-person-list-item.js';
export {
  defineFusionPersonProvider,
  FUSION_PERSON_PROVIDER_TAG,
  FusionPersonProvider,
  PERSON_RESOLVER_CONNECT_EVENT,
  type PersonResolverConnectDetail,
  requestPersonResolver,
} from './fusion-person-provider.js';
export {
  defineFusionPersonSelect,
  FUSION_PERSON_SELECT_TAG,
  FusionPersonSelect,
  type PersonSelectEventDetail,
} from './fusion-person-select.js';
export {
  defineFusionPersonTableCell,
  FUSION_PERSON_TABLE_CELL_TAG,
  FusionPersonTableCell,
} from './fusion-person-table-cell.js';
export {
  type AccountClassification,
  type AzureIdOrUpn,
  getAccountTypeBorderToken,
  getPersonInitials,
  type PersonAccountType,
  type PersonAvailability,
  type PersonAvatarSize,
  type PersonCardTrigger,
  type PersonDetails,
  type PersonInfo,
  type PersonItemSize,
  type PersonManager,
  type PersonPosition,
  type PersonResolveItem,
  type PersonResolveResult,
  type PersonResolver,
  type PersonResolverArgs,
  type PersonSearchResult,
  type PersonSuggestResult,
} from './types.js';
