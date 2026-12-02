export type AzureIdOrUpn = { azureId?: string; upn: string } | { azureId: string; upn?: string };

export type PersonAccountType =
  | 'Employee'
  | 'Consultant'
  | 'Enterprise'
  | 'External'
  | 'External Hire';

export type AccountClassification = 'Internal' | 'External';

export type PersonAvailability =
  | 'Available'
  | 'AvailableIdle'
  | 'Away'
  | 'BeRightBack'
  | 'Busy'
  | 'BusyIdle'
  | 'DoNotDisturb'
  | 'Offline'
  | 'Pending'
  | 'Error';

export type PersonItemSize = 'small' | 'medium' | 'large';
export type PersonAvatarSize = 'x-small' | 'small' | 'medium' | 'large';
export type PersonCardTrigger = 'hover' | 'click' | 'none';

export interface PersonPosition {
  id: string;
  name: string;
  project?: {
    id: string;
    name: string;
  };
}

export interface PersonManager {
  azureUniqueId: string;
  name?: string;
  pictureSrc?: string;
  department?: string;
  accountType?: PersonAccountType;
}

export interface PersonInfo {
  azureId: string;
  name?: string;
  jobTitle?: string;
  department?: string;
  mail?: string;
  upn?: string;
  mobilePhone?: string;
  accountType?: PersonAccountType;
  accountLabel?: string;
  officeLocation?: string;
  managerAzureUniqueId?: string;
  accountClassification?: AccountClassification;
  isExpired?: boolean;
  avatarUrl?: string;
  avatarColor?: string;
  employeeNumber?: string;
}

export interface PersonDetails extends PersonInfo {
  positions?: PersonPosition[];
  manager?: PersonManager;
}

export type PersonSearchResult = PersonInfo[];

export interface PersonSuggestResult {
  totalCount: number;
  count: number;
  value: PersonInfo[];
}

export interface PersonResolveItem {
  success: boolean;
  statusCode?: number;
  identifier: string;
  account?: PersonInfo;
}

export type PersonResolveResult = PersonResolveItem[];

export type PersonResolverArgs<T = Record<string, never>> = T & { signal?: AbortSignal };

export interface PersonResolver {
  getDetails?: (args: PersonResolverArgs<AzureIdOrUpn>) => PersonDetails | Promise<PersonDetails>;
  getInfo?: (args: PersonResolverArgs<AzureIdOrUpn>) => PersonInfo | Promise<PersonInfo>;
  getPhoto?: (args: PersonResolverArgs<AzureIdOrUpn>) => string | Promise<string>;
  search?: (
    args: PersonResolverArgs<{ search: string }>,
  ) => PersonSearchResult | Promise<PersonSearchResult>;
  suggest?: (
    args: PersonResolverArgs<{ search: string; systemAccounts?: boolean }>,
  ) => PersonSuggestResult | Promise<PersonSuggestResult>;
  resolve?: (
    args: PersonResolverArgs<{ resolveIds: string[] }>,
  ) => PersonResolveResult | Promise<PersonResolveResult>;
}

export function getPersonInitials(name?: string): string {
  if (!name) {
    return '?';
  }
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0];
  if (!first) {
    return '?';
  }
  if (parts.length === 1) {
    return first.slice(0, 2).toUpperCase();
  }
  const last = parts[parts.length - 1] ?? first;
  return `${first[0] ?? ''}${last[0] ?? ''}`.toUpperCase();
}

export function getAccountTypeBorderToken(accountType?: PersonAccountType): string {
  switch (accountType) {
    case 'Employee':
      return 'var(--eds-color-border-accent-strong)';
    case 'Consultant':
      return 'var(--eds-color-border-info-strong)';
    case 'External':
    case 'External Hire':
      return 'var(--eds-color-border-warning-strong)';
    case 'Enterprise':
      return 'var(--eds-color-border-success-strong)';
    default:
      return 'var(--eds-color-border-neutral-strong)';
  }
}
