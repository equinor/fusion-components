import {
  FUSION_POPOVER_TAG,
  FusionPopover,
  type FusionPopoverPlacement,
} from '@equinor/fusion-components-web/popover';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Popover = /* @__PURE__ */ createComponent({
  tagName: FUSION_POPOVER_TAG,
  elementClass: FusionPopover,
  react: React,
  events: {
    onOpen: 'open' as EventName<CustomEvent<void>>,
    onClose: 'close' as EventName<CustomEvent<void>>,
  },
});

export type { FusionPopoverPlacement };
