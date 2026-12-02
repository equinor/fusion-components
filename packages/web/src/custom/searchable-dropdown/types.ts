export interface SearchableDropdownResultItem {
  id: string;
  title?: string;
  subTitle?: string;
  isSelected?: boolean;
  isDisabled?: boolean;
  isError?: boolean;
  graphic?: string;
  meta?: string;
  type?: 'section' | 'item' | 'divider';
  children?: SearchableDropdownResult;
}

export type SearchableDropdownResult = SearchableDropdownResultItem[];

export interface SearchableDropdownResolver {
  searchQuery: (query: string) => Promise<SearchableDropdownResult> | SearchableDropdownResult;
  initialResult?: SearchableDropdownResult;
  closeHandler?: (event: Event) => void;
}

export interface SearchableDropdownSelectEventDetail {
  selected: SearchableDropdownResultItem[];
}
