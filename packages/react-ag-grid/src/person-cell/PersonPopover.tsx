import { PersonCard } from '@equinor/fusion-components-react/person';
import { type FusionPopoverPlacement, Popover } from '@equinor/fusion-components-react/popover';
import {
  type CSSProperties,
  type PropsWithChildren,
  type ReactElement,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import type { PersonCellData, PersonItemSize } from './types.js';

const containerStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
};

const hoverAreaStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
};

const popoverContentStyle: CSSProperties = {
  margin:
    'calc(var(--eds-spacing-vertical-sm, 8px) * -1) calc(var(--eds-spacing-horizontal-sm, 8px) * -1)',
  borderRadius: 'var(--eds-spacing-border-radius-rounded, 4px)',
  overflow: 'hidden',
};

const EMPTY_TRIGGERS: never[] = [];

export type PersonPopoverProps = {
  azureId?: string;
  upn?: string;
  dataSource?: PersonCellData;
  size?: PersonItemSize;
  showAvatar?: boolean;
  placement?: FusionPopoverPlacement;
};

/**
 * Hover-triggered popover displaying a `<PersonCard>` anchored to a person cell or avatar.
 */
export const PersonPopover = ({
  azureId,
  upn,
  dataSource,
  placement = 'top',
  children,
}: PropsWithChildren<PersonPopoverProps>): ReactElement => {
  const [isOpen, setIsOpen] = useState(false);
  const openTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimeouts = useCallback(() => {
    if (openTimeout.current !== null) {
      clearTimeout(openTimeout.current);
      openTimeout.current = null;
    }
    if (closeTimeout.current !== null) {
      clearTimeout(closeTimeout.current);
      closeTimeout.current = null;
    }
  }, []);

  const handleOpen = useCallback(() => {
    clearTimeouts();
    openTimeout.current = setTimeout(() => setIsOpen(true), 200);
  }, [clearTimeouts]);

  const handleClose = useCallback(() => {
    clearTimeouts();
    closeTimeout.current = setTimeout(() => setIsOpen(false), 200);
  }, [clearTimeouts]);

  useEffect(() => clearTimeouts, [clearTimeouts]);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: passive hover container for delayed PersonCard popover preview
    <div style={containerStyle} onMouseEnter={handleOpen} onMouseLeave={handleClose}>
      <Popover
        show={isOpen}
        placement={placement}
        triggers={EMPTY_TRIGGERS}
        onClose={() => setIsOpen(false)}
      >
        <div style={hoverAreaStyle}>{children}</div>
        <div slot="popover" style={popoverContentStyle}>
          {isOpen && (
            <PersonCard
              size="medium"
              shadow={false}
              azureId={azureId}
              upn={upn}
              dataSource={dataSource}
            />
          )}
        </div>
      </Popover>
    </div>
  );
};
