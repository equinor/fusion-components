import type * as React from 'react';
import { Button, type FusionButtonSize, type FusionButtonVariant } from '../button/index.js';
import { useClearFilter } from './hooks.js';

export interface ClearFilterButtonProps {
  readonly variant?: FusionButtonVariant;
  readonly color?: 'primary' | 'secondary' | 'danger';
  readonly size?: FusionButtonSize;
  readonly icon?: string;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly style?: React.CSSProperties;
  readonly children?: React.ReactNode;
}

/**
 * Action button backed by `<fwc-button>` that clears all active filter selections
 * and automatically disables when no filters are active.
 */
export function ClearFilterButton({
  variant = 'ghost',
  color = 'primary',
  size = 'sm',
  icon = 'refresh',
  disabled = false,
  className,
  style,
  children,
}: ClearFilterButtonProps): React.ReactElement {
  const { clear, hasChanges } = useClearFilter();

  return (
    <Button
      variant={variant}
      color={color}
      size={size}
      icon={icon}
      disabled={disabled || !hasChanges}
      className={className}
      style={style}
      data-filter-clear=""
      onFusionClick={clear}
    >
      {children ?? 'Clear filters'}
    </Button>
  );
}
