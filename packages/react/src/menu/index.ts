import { FUSION_MENU_TAG, FusionMenu } from '@equinor/fusion-components-web/menu';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Menu = /* @__PURE__ */ createComponent({
  tagName: FUSION_MENU_TAG,
  elementClass: FusionMenu,
  react: React,
  events: {
    onAction: 'action' as EventName<CustomEvent<{ index: number }>>,
    onOpened: 'opened' as EventName<CustomEvent<void>>,
    onClosed: 'closed' as EventName<CustomEvent<void>>,
  },
});
