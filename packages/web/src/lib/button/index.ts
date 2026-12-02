import { defineFusionButton } from './fusion-button.js';
import { defineFusionLinkButton } from './fusion-link-button.js';

defineFusionButton();
defineFusionLinkButton();

export {
  defineFusionButton,
  FUSION_BUTTON_TAG,
  FusionButton,
  type FusionButtonClickDetail,
  type FusionButtonSize,
  type FusionButtonType,
  type FusionButtonVariant,
} from './fusion-button.js';
export {
  defineFusionLinkButton,
  FUSION_LINK_BUTTON_TAG,
  FusionLinkButton,
  type FusionLinkButtonColor,
  type FusionLinkButtonTarget,
  type FusionLinkButtonVariant,
} from './fusion-link-button.js';
