import {
  FUSION_BANNER_TAG,
  FusionBanner,
  type FusionBannerCloseDetail,
  type FusionBannerTone,
  type FusionBannerVariant,
} from '@equinor/fusion-components-web/banner';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export interface BannerIconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Optional EDS compatibility variant hint. */
  variant?: FusionBannerTone;
}

export function BannerIcon({ variant, children, ...rest }: BannerIconProps): React.ReactElement {
  return (
    <span slot="icon" data-variant={variant} {...rest}>
      {children}
    </span>
  );
}

export function BannerMessage({
  children,
  ...rest
}: React.HTMLAttributes<HTMLSpanElement>): React.ReactElement {
  return <span {...rest}>{children}</span>;
}

export function BannerActions({
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div slot="actions" {...rest}>
      {children}
    </div>
  );
}

const BannerBase = /* @__PURE__ */ createComponent({
  tagName: FUSION_BANNER_TAG,
  elementClass: FusionBanner,
  react: React,
  events: {
    // @lit/react requires branded EventName casts for typed CustomEvent handlers
    onClose: 'close' as EventName<CustomEvent<FusionBannerCloseDetail>>,
    // @lit/react requires branded EventName casts for typed CustomEvent handlers
    onFusionClose: 'fusion-close' as EventName<CustomEvent<FusionBannerCloseDetail>>,
  },
});

export const Banner = Object.assign(BannerBase, {
  Icon: BannerIcon,
  Message: BannerMessage,
  Actions: BannerActions,
});

export type { FusionBannerCloseDetail, FusionBannerTone, FusionBannerVariant };
