import type { LitComponentApi } from '@a2ui/lit';
import { Catalog } from '@a2ui/web_core';
import {
  BASIC_FUNCTIONS,
  BasicCatalogThemeSchema,
  basicCatalog,
} from '@a2ui/web_core/catalogs/basic/v1';
import { FusionA2uiBadge } from './fusion-badge.js';
import { FusionA2uiButton } from './fusion-button.js';

export const FUSION_A2UI_CATALOG_ID = 'https://fusion.equinor.com/a2ui/catalogs/fusion/v1';

/**
 * Creates a Fusion A2UI v1.0 catalog that extends the A2UI basic catalog with
 * EDS-styled Fusion Web Components (`Button` and `Badge`).
 */
export function createFusionCatalog(): Catalog<LitComponentApi> {
  const inheritedComponents: LitComponentApi[] = [];
  for (const component of basicCatalog.components.values()) {
    if (component.name === FusionA2uiButton.name) {
      continue;
    }
    inheritedComponents.push(component);
  }

  return new Catalog<LitComponentApi>(
    FUSION_A2UI_CATALOG_ID,
    '1.0',
    [...inheritedComponents, FusionA2uiButton, FusionA2uiBadge],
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
