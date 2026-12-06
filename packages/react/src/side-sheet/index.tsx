import {
  FUSION_SIDE_SHEET_TAG,
  FusionSideSheet,
  type FusionSideSheetCloseDetail,
  type FusionSideSheetCloseReason,
  type FusionSideSheetResizeDetail,
} from '@equinor/fusion-components-web/side-sheet';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

const BaseSideSheet = /* @__PURE__ */ createComponent({
  tagName: FUSION_SIDE_SHEET_TAG,
  elementClass: FusionSideSheet,
  react: React,
  events: {
    // EventName casts are required by @lit/react to type custom element event handlers.
    onClose: 'close' as EventName<CustomEvent<FusionSideSheetCloseDetail>>,
    // EventName casts are required by @lit/react to type custom element event handlers.
    onFusionClose: 'fusion-close' as EventName<CustomEvent<FusionSideSheetCloseDetail>>,
    // EventName casts are required by @lit/react to type custom element event handlers.
    onResize: 'resize' as EventName<CustomEvent<FusionSideSheetResizeDetail>>,
    // EventName casts are required by @lit/react to type custom element event handlers.
    onFusionResize: 'fusion-resize' as EventName<CustomEvent<FusionSideSheetResizeDetail>>,
  },
});

export type SideSheetProps = Omit<React.ComponentProps<typeof BaseSideSheet>, 'animated'> & {
  /** Enables slide-in and scrim fade animations (maps to `animated` on `<fwc-side-sheet>`). */
  animate?: boolean;
  /** Alias for `animate`. */
  animated?: boolean;
};

const SideSheetRoot = /* @__PURE__ */ React.forwardRef<FusionSideSheet, SideSheetProps>(
  function SideSheet({ animate, animated, ...rest }, ref) {
    const shouldAnimate = animate ?? animated;
    return <BaseSideSheet ref={ref} {...rest} animated={shouldAnimate} />;
  },
);

export interface SideSheetTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Title string (matching `@equinor/fusion-react-side-sheet` `SideSheet.Title`). */
  title?: string;
}

/** Header title slotted into `slot="title"`. */
export function SideSheetTitle({
  title,
  children,
  style,
  ...rest
}: SideSheetTitleProps): React.ReactElement {
  return (
    <h2
      slot="title"
      style={{
        margin: 0,
        fontSize: '1.25rem',
        fontWeight: 500,
        lineHeight: 1.3,
        ...style,
      }}
      {...rest}
    >
      {title ?? children}
    </h2>
  );
}

export interface SideSheetSubTitleProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Subtitle string (matching `@equinor/fusion-react-side-sheet` `SideSheet.SubTitle`). */
  subTitle?: string;
}

/** Header subtitle slotted into `slot="subtitle"`. */
export function SideSheetSubTitle({
  subTitle,
  children,
  style,
  ...rest
}: SideSheetSubTitleProps): React.ReactElement {
  return (
    <p
      slot="subtitle"
      style={{
        margin: 0,
        fontSize: '0.75rem',
        lineHeight: 1.4,
        color: 'var(--eds-color-text-neutral-subtle, #565656)',
        ...style,
      }}
      {...rest}
    >
      {subTitle ?? children}
    </p>
  );
}

/** Header action controls slotted into `slot="actions"`. */
export function SideSheetActions({
  children,
  style,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div
      slot="actions"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--eds-spacing-horizontal-3xs, 4px)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Scrollable content wrapper rendered in the default slot. */
export function SideSheetContent({
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return <div {...rest}>{children}</div>;
}

export interface SideSheetIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Accent bar color (e.g. hex or EDS token). */
  color?: string;
}

/** Colored vertical accent bar slotted into `slot="indicator"`. */
export function SideSheetIndicator({
  color,
  style,
  ...rest
}: SideSheetIndicatorProps): React.ReactElement {
  return (
    <span
      slot="indicator"
      style={{
        display: 'block',
        width: '8px',
        height: '3rem',
        marginInlineEnd: 'var(--eds-spacing-horizontal-md, 1rem)',
        borderRadius: '2px',
        backgroundColor: color ?? 'var(--eds-color-bg-accent-fill-emphasis-default, #007079)',
        flexShrink: 0,
        ...style,
      }}
      {...rest}
    />
  );
}

export const SideSheet = /* @__PURE__ */ Object.assign(SideSheetRoot, {
  Title: SideSheetTitle,
  SubTitle: SideSheetSubTitle,
  Actions: SideSheetActions,
  Content: SideSheetContent,
  Indicator: SideSheetIndicator,
});

export type { FusionSideSheetCloseDetail, FusionSideSheetCloseReason, FusionSideSheetResizeDetail };
