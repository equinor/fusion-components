import { PersonCard } from '@equinor/fusion-components-react/person';
import type { ReactElement } from 'react';
import type { PersonCellData } from './types.js';

export type PersonTooltipProps<T = unknown> = {
  value: T;
  azureId?: (data: T) => string | undefined;
  upn?: (data: T) => string | undefined;
  dataSource?: (data: T) => PersonCellData | undefined;
};

/**
 * AG Grid tooltip component that displays a `<PersonCard>` for the hovered cell value.
 */
export const PersonTooltip = <T,>(props: PersonTooltipProps<T>): ReactElement => {
  const { value, azureId, upn, dataSource } = props;
  const azureResult = azureId && value !== undefined && value !== null ? azureId(value) : undefined;
  const upnResult = upn && value !== undefined && value !== null ? upn(value) : undefined;
  const dataSourceResult =
    dataSource && value !== undefined && value !== null ? dataSource(value) : undefined;

  return (
    <PersonCard size="medium" azureId={azureResult} upn={upnResult} dataSource={dataSourceResult} />
  );
};

export default PersonTooltip;
