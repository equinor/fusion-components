import {
  FUSION_DIALOG_TAG,
  FusionDialog,
  type FusionDialogCloseDetail,
  type FusionDialogCloseReason,
  type FusionDialogSize,
} from '@equinor/fusion-components-web/dialog';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

const BaseDialog = /* @__PURE__ */ createComponent({
  tagName: FUSION_DIALOG_TAG,
  elementClass: FusionDialog,
  react: React,
  events: {
    // EventName casts are required by @lit/react to type custom element event handlers.
    onClose: 'close' as EventName<CustomEvent<FusionDialogCloseDetail>>,
    // EventName casts are required by @lit/react to type custom element event handlers.
    onFusionClose: 'fusion-close' as EventName<CustomEvent<FusionDialogCloseDetail>>,
    // EventName casts are required by @lit/react to type custom element event handlers.
    onCancel: 'cancel' as EventName<CustomEvent<void>>,
  },
});

export type DialogProps = React.ComponentProps<typeof BaseDialog>;

export interface DialogCustomContentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Preserved for EDS Dialog.CustomContent compatibility (body already scrolls automatically). */
  scrollable?: boolean;
}

/** Header slot container for `<Dialog>` (compatible with EDS `Dialog.Header`). */
export function DialogHeader({
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div slot="header" {...rest}>
      {children}
    </div>
  );
}

/** Heading element for `<Dialog.Header>` (compatible with EDS `Dialog.Title`). */
export function DialogTitle({
  children,
  style,
  ...rest
}: React.HTMLAttributes<HTMLHeadingElement>): React.ReactElement {
  return (
    <h2
      style={{
        margin: 0,
        fontSize: '1.25rem',
        fontWeight: 500,
        lineHeight: 1.3,
        ...style,
      }}
      {...rest}
    >
      {children}
    </h2>
  );
}

/** Body wrapper for `<Dialog>` (compatible with EDS `Dialog.CustomContent`). */
export function DialogCustomContent({
  children,
  scrollable: _scrollable,
  ...rest
}: DialogCustomContentProps): React.ReactElement {
  return <div {...rest}>{children}</div>;
}

/** Body wrapper alias for `<Dialog>` (`Dialog.Content`). */
export const DialogContent = DialogCustomContent;

/** Footer actions container slotted into `slot="actions"` (compatible with EDS `Dialog.Actions`). */
export function DialogActions({
  children,
  style,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>): React.ReactElement {
  return (
    <div
      slot="actions"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: 'var(--eds-spacing-horizontal-xs, 8px)',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

export const Dialog = /* @__PURE__ */ Object.assign(BaseDialog, {
  Header: DialogHeader,
  Title: DialogTitle,
  CustomContent: DialogCustomContent,
  Content: DialogContent,
  Actions: DialogActions,
});

export type { FusionDialogCloseDetail, FusionDialogCloseReason, FusionDialogSize };
