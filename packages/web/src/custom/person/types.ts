export type AzureIdOrUpnObj = { azureId?: string; upn: string } | { azureId: string; upn?: string };
export type AzureIdOrUpn = AzureIdOrUpnObj;

export type PersonPresence = {
  azureId: string;
  availability: PersonAvailability;
};

export type PersonAccountType =
  | 'Employee'
  | 'Consultant'
  | 'Enterprise'
  | 'External'
  | 'External Hire'
  | 'Person'
  | 'SystemAccount'
  | 'Unknown'
  | 'EnterpriseExternal'
  | 'Local'
  | 'TemporaryEmployee'
  | 'System'
  | 'Admin'
  | 'MeetingRoom'
  | string;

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
export type PersonCardTrigger = 'hover' | 'click' | 'none' | 'disabled';

export type ServicePrincipalType =
  | 'Application'
  | 'ManagedIdentity'
  | 'ServicePrincipal'
  | 'Unknown';

export type PersonSuggestResultAccountType = 'Person' | 'SystemAccount' | 'Unknown';

export type PersonSuggestResultPersonAccountType =
  | 'Unknown'
  | 'Employee'
  | 'Consultant'
  | 'Enterprise'
  | 'EnterpriseExternal'
  | 'External'
  | 'Local'
  | 'TemporaryEmployee'
  | 'System'
  | 'Admin'
  | 'MeetingRoom';

export interface PersonPosition {
  id: string;
  name: string;
  project: {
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
  applicationId?: string;
  applicationName?: string;
  servicePrincipalType?: ServicePrincipalType;
  employeeNumber?: string;
}

export interface PersonDetails extends PersonInfo {
  positions?: PersonPosition[];
  manager?: PersonManager;
}

export type PersonSearchResult = PersonInfo[];

export interface PersonSuggestResult {
  azureUniqueId: string;
  name?: string;
  accountType: PersonSuggestResultAccountType;
  accountLabel: string;
  person?: {
    accountType?: PersonSuggestResultPersonAccountType;
    jobTitle?: string;
    department?: string;
    fullDepartment?: string;
    employeeNumber?: string;
    managerAzureUniqueId?: string;
    mail?: string;
    upn?: string;
    mobilePhone?: string;
  };
  application?: {
    applicationId?: string;
    applicationName?: string;
    servicePrincipalType?: ServicePrincipalType;
  };
  avatarColor: string;
  avatarUrl: string;
  isExpired: boolean;
}

export interface PersonSuggestResults {
  totalCount: number;
  count: number;
  value: PersonSuggestResult[];
}

export interface PersonResolveResult {
  success: boolean;
  statusCode: number;
  errorMessage: string | null;
  identifier: string;
  account: PersonSuggestResult | null;
}

export type PersonResolveResults = PersonResolveResult[];

export type PersonResolverArgs<T = unknown> = T extends object
  ? { [K in keyof T]: T[K] } & { signal?: AbortSignal }
  : { signal?: AbortSignal };

export type PersonResolverResult<T = unknown> = T | Promise<T>;

export interface PersonResolver {
  getDetails?: (args: PersonResolverArgs<AzureIdOrUpnObj>) => PersonResolverResult<PersonDetails>;
  getInfo?: (args: PersonResolverArgs<AzureIdOrUpnObj>) => PersonResolverResult<PersonInfo>;
  getPhoto?: (args: PersonResolverArgs<AzureIdOrUpnObj>) => PersonResolverResult<string>;
  search?: (
    args: PersonResolverArgs<{ search: string }>,
  ) => PersonResolverResult<PersonSearchResult>;
  suggest?: (
    args: PersonResolverArgs<{ search: string; systemAccounts: boolean }>,
  ) => PersonResolverResult<PersonSuggestResults>;
  resolve?: (
    args: PersonResolverArgs<{ resolveIds: string[] }>,
  ) => PersonResolverResult<PersonResolveResults>;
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
