import type { LitComponentApi } from '@a2ui/lit';
import { Catalog } from '@a2ui/web_core';
import {
  BASIC_FUNCTIONS,
  BasicCatalogThemeSchema,
  basicCatalog,
} from '@a2ui/web_core/catalogs/basic/v1';
import { FusionA2uiBadge } from './fusion-badge.js';
import { FusionA2uiButton } from './fusion-button.js';
import { FusionA2uiCheckBox } from './fusion-checkbox.js';
import { FusionA2uiChoicePicker } from './fusion-choice-picker.js';
import { FusionA2uiDivider } from './fusion-divider.js';
import { FusionA2uiIcon } from './fusion-icon.js';
import { FusionA2uiTextField } from './fusion-textfield.js';

export const FUSION_A2UI_CATALOG_ID = 'https://fusion.equinor.com/a2ui/catalogs/fusion/v1';

const FUSION_OVERRIDES: LitComponentApi[] = [
  FusionA2uiButton,
  FusionA2uiBadge,
  FusionA2uiCheckBox,
  FusionA2uiChoicePicker,
  FusionA2uiDivider,
  FusionA2uiIcon,
  FusionA2uiTextField,
];

const FUSION_OVERRIDE_NAMES = new Set(FUSION_OVERRIDES.map((component) => component.name));

/**
 * Creates a Fusion A2UI v1.0 catalog that extends the A2UI basic catalog with
 * EDS-styled Fusion Web Components (`Button`, `Badge`, `CheckBox`, `Divider`,
 * `Icon`, and `TextField`).
 */
export function createFusionCatalog(): Catalog<LitComponentApi> {
  const inheritedComponents: LitComponentApi[] = [];
  for (const component of basicCatalog.components.values()) {
    if (FUSION_OVERRIDE_NAMES.has(component.name)) {
      continue;
    }
    inheritedComponents.push(component);
  }

  return new Catalog<LitComponentApi>(
    FUSION_A2UI_CATALOG_ID,
    '1.0',
    [...inheritedComponents, ...FUSION_OVERRIDES],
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
  FusionA2uiButton,
  FusionA2uiButtonApi,
  FusionA2uiButtonElement,
} from './fusion-button.js';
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
  FusionA2uiIcon,
  FusionA2uiIconApi,
  FusionA2uiIconElement,
} from './fusion-icon.js';
export {
  FusionA2uiTextField,
  FusionA2uiTextFieldApi,
  FusionA2uiTextFieldElement,
} from './fusion-textfield.js';
