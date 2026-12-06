import type { PersonCellData } from './types.js';

export type PersonDataProps = {
  azureId?: string;
  upn?: string;
  dataSource?: PersonCellData;
};

export type PersonCellDataResult = {
  isArray: boolean;
  items?: PersonDataProps[];
  single?: PersonDataProps;
};

/**
 * Normalizes single or array person identifiers/data sources for AG Grid person cell rendering.
 */
export const usePersonCellData = (
  azureResult?: string | string[],
  upnResult?: string | string[],
  dataSourceResult?: PersonCellData | PersonCellData[],
): PersonCellDataResult => {
  if (Array.isArray(azureResult)) {
    return {
      isArray: true,
      items: azureResult.map((item) => ({
        azureId: item,
      })),
    };
  }

  if (Array.isArray(upnResult)) {
    return {
      isArray: true,
      items: upnResult.map((item) => ({
        upn: item,
      })),
    };
  }

  if (Array.isArray(dataSourceResult)) {
    return {
      isArray: true,
      items: dataSourceResult.map((item) => ({
        dataSource: item,
      })),
    };
  }

  return {
    isArray: false,
    single: {
      azureId: azureResult,
      upn: upnResult,
      dataSource: dataSourceResult,
    },
  };
};
