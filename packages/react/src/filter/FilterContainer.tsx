import type * as React from 'react';

export type FilterContainerSpacing = 'small' | 'medium' | 'large';

const SPACING_TOKEN_MAP: Record<FilterContainerSpacing, string> = {
  small: 'var(--eds-spacing-horizontal-sm, 0.75rem)',
  medium: 'var(--eds-spacing-horizontal-md, 1rem)',
  large: 'var(--eds-spacing-horizontal-lg, 1.5rem)',
};

export interface FilterContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Spacing gap between facet columns using EDS v2 spacing tokens. */
  readonly spacing?: FilterContainerSpacing;
}

/**
 * Responsive horizontal layout container for facet filter groups.
 */
export function FilterContainer({
  spacing = 'medium',
  className,
  style,
  children,
  ...rest
}: FilterContainerProps): React.ReactElement {
  return (
    <div
      {...rest}
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
        gap: SPACING_TOKEN_MAP[spacing],
        alignItems: 'start',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
