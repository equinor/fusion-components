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

export type PeopleDisplayMode = 'list' | 'table';

export interface PeopleSelectionEventDetail {
  people: PersonInfo[];
}

export const DEFAULT_PEOPLE_TABLE_COLUMNS: PeopleTableColumn[] = [
  'avatar',
  'name',
  'jobTitle',
  'department',
  'email',
];
