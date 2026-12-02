import {
  FUSION_AVATAR_TAG,
  FusionAvatar,
  type FusionAvatarColor,
  type FusionAvatarSize,
} from '@equinor/fusion-components-web/avatar';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export const Avatar = /* @__PURE__ */ createComponent({
  tagName: FUSION_AVATAR_TAG,
  elementClass: FusionAvatar,
  react: React,
  events: {
    onFusionClick: 'fusion-click' as EventName<CustomEvent<{ value: string }>>,
  },
});

export type { FusionAvatarColor, FusionAvatarSize };
