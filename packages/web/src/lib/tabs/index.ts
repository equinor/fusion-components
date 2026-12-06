import { defineFusionTab } from './fusion-tab.js';
import { defineFusionTabPanel } from './fusion-tab-panel.js';
import { defineFusionTabs } from './fusion-tabs.js';

defineFusionTabs();
defineFusionTab();
defineFusionTabPanel();

export {
  defineFusionTab,
  FUSION_TAB_TAG,
  FusionTab,
  type FusionTabAlign,
} from './fusion-tab.js';
export {
  defineFusionTabPanel,
  FUSION_TAB_PANEL_TAG,
  FusionTabPanel,
} from './fusion-tab-panel.js';
export {
  defineFusionTabs,
  FUSION_TABS_TAG,
  FusionTabs,
  type FusionTabsChangeDetail,
  type FusionTabsVariant,
} from './fusion-tabs.js';
