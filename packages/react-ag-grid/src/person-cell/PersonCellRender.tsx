import { PersonAvatar, PersonTableCell } from '@equinor/fusion-components-react/person';
import type { CSSProperties, ReactElement } from 'react';
import { PersonPopover } from './PersonPopover.js';
import type { PersonCellData, PersonCellRenderParams } from './types.js';
import { usePersonCellData } from './usePersonCellData.js';

const arrayContainerStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--eds-spacing-horizontal-xs, 4px)',
  height: '100%',
};

const singleContainerStyle: CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  height: '100%',
};

function applySelector<T, R>(
  selector: ((data: T) => R) | undefined,
  data: T | null | undefined,
): R | R[] | undefined {
  if (!selector || data === undefined || data === null) {
    return undefined;
  }

  if (Array.isArray(data)) {
    const results = data
      .map((item) => selector(item as T))
      .filter((result): result is Exclude<R, undefined> => result !== undefined);
    return results.length > 0 ? (results as R[]) : undefined;
  }

  return selector(data);
}

/**
 * AG Grid cell renderer displaying a single `<PersonTableCell>` or a row of `<PersonAvatar>`
 * badges for arrays, each wrapped in a hover `<PersonPopover>`.
 */
export const PersonCellRender = <
  // biome-ignore lint/suspicious/noExplicitAny: matches AG Grid ICellRendererParams<TData = any, TValue = any> defaults
  T = any,
  // biome-ignore lint/suspicious/noExplicitAny: matches AG Grid ICellRendererParams<TData = any, TValue = any> defaults
  TData = any,
>(
  params: PersonCellRenderParams<T, TData>,
): ReactElement | null => {
  const { heading, subHeading, azureId, upn, dataSource, showAvatar, value, size } = params;

  const azureResult = applySelector(azureId, value) as string | string[] | undefined;
  const upnResult = applySelector(upn, value) as string | string[] | undefined;
  const dataSourceResult = applySelector(dataSource, value) as
    | PersonCellData
    | PersonCellData[]
    | undefined;

  const personData = usePersonCellData(azureResult, upnResult, dataSourceResult);

  if (azureResult === undefined && upnResult === undefined && dataSourceResult === undefined) {
    return null;
  }

  if (personData.isArray) {
    return (
      <div style={arrayContainerStyle}>
        {personData.items?.map((item, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: cell arrays can contain unresolved entries without guaranteed unique IDs
          <PersonPopover key={`person-${index}-${item.azureId ?? item.upn ?? 'unknown'}`} {...item}>
            <PersonAvatar
              showLetter={!showAvatar}
              size={size ?? 'small'}
              trigger="none"
              {...item}
            />
          </PersonPopover>
        ))}
      </div>
    );
  }

  return (
    <div style={singleContainerStyle}>
      <PersonPopover
        azureId={personData.single?.azureId}
        upn={personData.single?.upn}
        dataSource={personData.single?.dataSource}
      >
        <PersonTableCell
          size={size ?? 'small'}
          heading={heading}
          subHeading={subHeading}
          showAvatar={showAvatar}
          {...personData.single}
        />
      </PersonPopover>
    </div>
  );
};
