import { type FusionIconData, Icon } from '@equinor/fusion-components-react/icon';
import type { CSSProperties, FC } from 'react';
import { AGGridDataStatus } from './constants.js';

const NEW_LABEL_ICON: FusionIconData = {
  name: 'new_label',
  width: 24,
  height: 24,
  svgPathData:
    'M7.25 12.5 4.75 9H3.5v6h1.25v-3.5L7.3 15h1.2V9H7.25zM9.5 15h4v-1.25H11v-1.11h2.5v-1.26H11v-1.12h2.5V9h-4zm9.75-1.5V9h1.25v5c0 .55-.45 1-1 1h-4c-.55 0-1-.45-1-1V9h1.25v4.51h1.13V9.99h1.25v3.51z',
};

const successStyle: CSSProperties = {
  color: 'var(--eds-color-text-success-subtle, #206b2e)',
};

const warningStyle: CSSProperties = {
  color: 'var(--eds-color-text-warning-subtle, #9b4900)',
};

export type StatusIconProps = {
  readonly status?: AGGridDataStatus;
};

/**
 * Renders a semantic EDS v2 status icon for an AG Grid tracked row state.
 */
export const StatusIcon: FC<StatusIconProps> = ({ status }) => {
  switch (status) {
    case AGGridDataStatus.NEW:
      return <Icon data={NEW_LABEL_ICON} label="New" size="md" style={successStyle} />;
    case AGGridDataStatus.PATCHED:
      return <Icon name="check_circle_outlined" label="Modified" size="md" style={warningStyle} />;
    case AGGridDataStatus.FETCHED:
      return <Icon name="check" label="Unchanged" size="md" style={successStyle} />;
    default:
      return null;
  }
};

export default StatusIcon;
