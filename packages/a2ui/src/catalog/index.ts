import type { LitComponentApi } from '@a2ui/lit';
import { Catalog } from '@a2ui/web_core';
import {
  BASIC_FUNCTIONS,
  BasicCatalogThemeSchema,
  basicCatalog,
} from '@a2ui/web_core/catalogs/basic/v1';
import { FusionA2uiBadge } from './fusion-badge.js';
import { FusionA2uiBanner } from './fusion-banner.js';
import { FusionA2uiButton } from './fusion-button.js';
import { FusionA2uiCard } from './fusion-card.js';
import { FusionA2uiCheckBox } from './fusion-checkbox.js';
import { FusionA2uiChoicePicker } from './fusion-choice-picker.js';
import { FusionA2uiDivider } from './fusion-divider.js';
import { FusionA2uiEmptyState } from './fusion-empty-state.js';
import { FusionA2uiIcon } from './fusion-icon.js';
import { FusionA2uiModal } from './fusion-modal.js';
import { FusionA2uiSlider } from './fusion-slider.js';
import { FusionA2uiSwitch } from './fusion-switch.js';
import { FusionA2uiTable } from './fusion-table.js';
import { FusionA2uiTabs } from './fusion-tabs.js';
import { FusionA2uiText } from './fusion-text.js';
import { FusionA2uiTextField } from './fusion-textfield.js';

export const FUSION_A2UI_CATALOG_ID = 'https://fusion.equinor.com/a2ui/catalogs/fusion/v1';

const FUSION_OVERRIDES: LitComponentApi[] = [
  FusionA2uiButton,
  FusionA2uiCard,
  FusionA2uiCheckBox,
  FusionA2uiChoicePicker,
  FusionA2uiDivider,
  FusionA2uiIcon,
  FusionA2uiModal,
  FusionA2uiSlider,
  FusionA2uiTabs,
  FusionA2uiText,
  FusionA2uiTextField,
];

const FUSION_EXTENSIONS: LitComponentApi[] = [
  FusionA2uiBadge,
  FusionA2uiBanner,
  FusionA2uiEmptyState,
  FusionA2uiSwitch,
  FusionA2uiTable,
];

const FUSION_COMPONENTS: LitComponentApi[] = [...FUSION_OVERRIDES, ...FUSION_EXTENSIONS];

const FUSION_COMPONENT_NAMES = new Set(FUSION_COMPONENTS.map((component) => component.name));

/**
 * Creates a Fusion A2UI v1.0 catalog that extends the A2UI basic catalog with
 * EDS v2 Fusion Web Component overrides (`Button`, `Card`, `CheckBox`,
 * `ChoicePicker`, `Divider`, `Icon`, `Modal`, `Slider`, `Tabs`, `Text`,
 * `TextField`) and Fusion domain extensions (`Badge`, `Banner`, `EmptyState`,
 * `Switch`, `Table`).
 */
export function createFusionCatalog(): Catalog<LitComponentApi> {
  const inheritedComponents: LitComponentApi[] = [];
  for (const component of basicCatalog.components.values()) {
    if (FUSION_COMPONENT_NAMES.has(component.name)) {
      continue;
    }
    inheritedComponents.push(component);
  }

  return new Catalog<LitComponentApi>(
    FUSION_A2UI_CATALOG_ID,
    '1.0',
    [...inheritedComponents, ...FUSION_COMPONENTS],
    BASIC_FUNCTIONS,
    { themeSchema: BasicCatalogThemeSchema },
  );
}

export const fusionCatalog: Catalog<LitComponentApi> = /* @__PURE__ */ createFusionCatalog();

export {
  FusionA2uiBadge,
  FusionA2uiBadgeApi,
  FusionA2uiBadgeElement,
} from './fusion-badge.js';
export {
  FusionA2uiBanner,
  FusionA2uiBannerApi,
  FusionA2uiBannerElement,
} from './fusion-banner.js';
export {
  FusionA2uiButton,
  FusionA2uiButtonApi,
  FusionA2uiButtonElement,
} from './fusion-button.js';
export {
  FusionA2uiCard,
  FusionA2uiCardApi,
  FusionA2uiCardElement,
} from './fusion-card.js';
export {
  FusionA2uiCheckBox,
  FusionA2uiCheckBoxApi,
  FusionA2uiCheckBoxElement,
} from './fusion-checkbox.js';
export {
  FusionA2uiChoicePicker,
  FusionA2uiChoicePickerApi,
  FusionA2uiChoicePickerElement,
} from './fusion-choice-picker.js';
export {
  FusionA2uiDivider,
  FusionA2uiDividerApi,
  FusionA2uiDividerElement,
} from './fusion-divider.js';
export {
  FusionA2uiEmptyState,
  FusionA2uiEmptyStateApi,
  FusionA2uiEmptyStateElement,
} from './fusion-empty-state.js';
export {
  FusionA2uiIcon,
  FusionA2uiIconApi,
  FusionA2uiIconElement,
  mapA2uiIconName,
} from './fusion-icon.js';
export {
  FusionA2uiModal,
  FusionA2uiModalApi,
  FusionA2uiModalElement,
} from './fusion-modal.js';
export {
  FusionA2uiSlider,
  FusionA2uiSliderApi,
  FusionA2uiSliderElement,
} from './fusion-slider.js';
export {
  FusionA2uiSwitch,
  FusionA2uiSwitchApi,
  FusionA2uiSwitchElement,
} from './fusion-switch.js';
export {
  FusionA2uiTable,
  FusionA2uiTableApi,
  type FusionA2uiTableColumn,
  FusionA2uiTableElement,
} from './fusion-table.js';
export {
  FusionA2uiTabs,
  FusionA2uiTabsApi,
  FusionA2uiTabsElement,
} from './fusion-tabs.js';
export {
  FusionA2uiText,
  FusionA2uiTextApi,
  FusionA2uiTextElement,
} from './fusion-text.js';
export {
  FusionA2uiTextField,
  FusionA2uiTextFieldApi,
  FusionA2uiTextFieldElement,
} from './fusion-textfield.js';
