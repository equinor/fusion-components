import { defineFusionIconButton } from './fusion-icon-button.js';
import { defineFusionIconButtonToggle } from './fusion-icon-button-toggle.js';

defineFusionIconButton();
defineFusionIconButtonToggle();

export {
  defineFusionIconButton,
  FUSION_ICON_BUTTON_TAG,
  FusionIconButton,
  type FusionIconButtonClickDetail,
  type FusionIconButtonColor,
  type FusionIconButtonSize,
  type FusionIconButtonTarget,
} from './fusion-icon-button.js';
export {
  defineFusionIconButtonToggle,
  FUSION_ICON_BUTTON_TOGGLE_TAG,
  FusionIconButtonToggle,
} from './fusion-icon-button-toggle.js';
