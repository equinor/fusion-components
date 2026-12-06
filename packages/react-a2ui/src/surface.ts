import {
  createFusionCatalog,
  FUSION_A2UI_CATALOG_ID,
  fusionCatalog,
} from '@equinor/fusion-components-web-a2ui/catalog';
import {
  type ActionPayload,
  FUSION_A2UI_SURFACE_TAG,
  type FusionA2uiDataChangeDetail,
  type FusionA2uiErrorDetail,
  FusionA2uiSurface,
  type ProcessableMessage,
} from '@equinor/fusion-components-web-a2ui/surface';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const A2uiSurface = /* @__PURE__ */ createComponent({
  tagName: FUSION_A2UI_SURFACE_TAG,
  elementClass: FusionA2uiSurface,
  react: React,
  events: {
    onAction: 'fusion-a2ui-action' as EventName<CustomEvent<ActionPayload>>,
    onDataChange: 'fusion-a2ui-data-change' as EventName<CustomEvent<FusionA2uiDataChangeDetail>>,
    onError: 'fusion-a2ui-error' as EventName<CustomEvent<FusionA2uiErrorDetail>>,
  },
});

export type {
  ActionPayload,
  FusionA2uiDataChangeDetail,
  FusionA2uiErrorDetail,
  ProcessableMessage,
};
export { createFusionCatalog, FUSION_A2UI_CATALOG_ID, fusionCatalog };
