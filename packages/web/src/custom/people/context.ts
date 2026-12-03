import { createContext } from '@lit/context';
import type { PersonInfo } from '../person/types.js';
import type { SelectedController } from './selected-controller.js';
import type { TableColumns } from './types.js';

export type PickerContext = {
  subtitle: keyof PersonInfo;
  secondarySubtitle: keyof PersonInfo;
  editable: boolean;
  selected?: InstanceType<typeof SelectedController>;
  display?: 'list' | 'table';
  tableColumns?: TableColumns;
  systemAccounts: boolean;
};

export const pickerContext = createContext<PickerContext>('people-picker');
