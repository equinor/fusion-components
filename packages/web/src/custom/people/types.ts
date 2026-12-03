import type { PersonInfo } from '../person/types.js';

export type PeopleTableColumn =
  | 'avatar'
  | 'name'
  | 'azureId'
  | 'type'
  | 'email'
  | 'mobilePhone'
  | 'jobTitle'
  | 'department'
  | 'manager'
  | 'remove';

export type TableColumns = Array<PeopleTableColumn>;

export type PeopleDisplayMode = 'list' | 'table';

export interface PeopleSelectionEventDetail {
  people: PersonInfo[];
}

export interface PeopleProps {
  value?: string;
  resolveIds?: string[] | string;
  people?: PersonInfo[] | string;
  multiple?: boolean;
  subtitle?: keyof PersonInfo;
  secondarySubtitle?: keyof PersonInfo;
  tableColumns?: TableColumns | string;
  display?: PeopleDisplayMode;
  displayToggle?: boolean;
  editable?: boolean;
  systemAccounts?: boolean;
}

export interface PickerElementProps extends PeopleProps {
  placeholder?: string;
  showSelectedPeople?: boolean;
  noResultTitle?: string;
  noResultSubtitle?: string;
}

export interface PeopleViewerElementProps extends PeopleProps {}

export interface ListElementProps {
  dataSources?: PersonInfo[];
  maxHeight?: number;
  totalCount?: string;
}

export interface ListItemElementProps {
  dataSource: PersonInfo;
}

export interface PillElementProps {
  dataSource: PersonInfo;
}

export interface SearchElementProps {
  value?: string;
  placeholder?: string;
}

export const DEFAULT_PEOPLE_TABLE_COLUMNS: PeopleTableColumn[] = [
  'avatar',
  'name',
  'email',
  'jobTitle',
  'department',
  'remove',
];
