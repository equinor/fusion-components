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

export { PersonBaseElement, type PersonBaseElementProps } from './base.js';
export {
  type AbortableEventDetail,
  RequestResolvePersonDetailEvent,
  RequestResolvePersonInfoEvent,
  RequestResolvePersonPhotoEvent,
  RequestResolvePersonResolveEvent,
  RequestResolvePersonSearchEvent,
  RequestResolvePersonSuggestEvent,
  type ResolveEventDetail,
} from './events.js';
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
  defineFusionPersonCardSubElements,
  FUSION_PERSON_CARD_ADDITIONAL_INFO_TAG,
  FUSION_PERSON_CARD_MANAGER_TAG,
  FusionPersonCardAdditionalInfo,
  FusionPersonCardManager,
} from './fusion-person-card-subelements.js';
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
  PersonResolverController,
  type PersonResolverHost,
  requestPersonResolver,
} from './fusion-person-provider.js';
export {
  defineFusionPersonSelect,
  FUSION_PERSON_SELECT_TAG,
  FusionPersonSelect,
  PersonSelectController,
  PersonSelectEvent,
  type PersonSelectEventDetail,
} from './fusion-person-select.js';
export {
  defineFusionPersonTableCell,
  FUSION_PERSON_TABLE_CELL_TAG,
  FusionPersonTableCell,
} from './fusion-person-table-cell.js';
export { personStyle } from './style.css.js';
export {
  PersonDetailTask,
  PersonInfoTask,
  PersonPhotoTask,
  PersonResolveTask,
  PersonSearchTask,
  PersonSuggestTask,
  resolveTaskEvent,
} from './tasks.js';
export {
  type AccountClassification,
  type AzureIdOrUpn,
  type AzureIdOrUpnObj,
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
  type PersonPresence,
  type PersonResolveResult,
  type PersonResolveResults,
  type PersonResolver,
  type PersonResolverArgs,
  type PersonSearchResult,
  type PersonSuggestResult,
  type PersonSuggestResults,
  type ServicePrincipalType,
} from './types.js';
export {
  createInitialsAvatarUrl,
  mapResolveToPersonInfo,
  mapToPersonInfo,
  resolveFailedAvatarUrl,
} from './utils.js';
