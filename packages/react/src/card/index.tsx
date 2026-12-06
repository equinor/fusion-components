import {
  FUSION_CARD_TAG,
  FusionCard,
  type FusionCardClickDetail,
  type FusionCardElevation,
  type FusionCardPadding,
  type FusionCardVariant,
} from '@equinor/fusion-components-web/card';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

export function CardHeader({
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div slot="header" {...rest}>
      {children}
    </div>
  );
}

export function CardHeaderTitle({
  children,
  style,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--eds-spacing-vertical-4xs, 0.125rem)',
        minWidth: 0,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardContent({
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return <div {...rest}>{children}</div>;
}

export function CardActions({
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div slot="actions" {...rest}>
      {children}
    </div>
  );
}

export function CardMedia({
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div slot="media" {...rest}>
      {children}
    </div>
  );
}

const CardBase = /* @__PURE__ */ createComponent({
  tagName: FUSION_CARD_TAG,
  elementClass: FusionCard,
  react: React,
  events: {
    // @lit/react requires branded EventName casts for typed CustomEvent handlers
    onFusionClick: 'fusion-click' as EventName<CustomEvent<FusionCardClickDetail>>,
  },
});

export const Card = Object.assign(CardBase, {
  Header: CardHeader,
  HeaderTitle: CardHeaderTitle,
  Content: CardContent,
  Actions: CardActions,
  Media: CardMedia,
});

export type { FusionCardClickDetail, FusionCardElevation, FusionCardPadding, FusionCardVariant };
