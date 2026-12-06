import type { ICellRendererParams } from 'ag-grid-community';
import type { CSSProperties, FC } from 'react';
import { StatusIcon } from './StatusIcon.js';

const containerStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '100%',
};

/**
 * AG Grid cell renderer displaying the row's change-tracking status icon.
 * Returns `null` for group rows.
 */
export const StatusComponent: FC<ICellRendererParams> = (props) => {
  if (props.node?.group) {
    return null;
  }
  return (
    <div style={containerStyle}>
      <StatusIcon status={props.data?.status} />
    </div>
  );
};

export default StatusComponent;
