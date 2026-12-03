import type { PersonInfo, PersonResolveResult, PersonSuggestResult } from './types.js';

export const resolveFailedAvatarUrl = (avatarColor = '#eb0037'): string => {
  const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <style>
        text {
          font-family: "Equinor", system-ui, sans-serif;
          font-size: 36px;
          font-weight: 700;
        }
      </style>
      <circle cx="32" cy="32" r="32" fill="${avatarColor}"/>
      <circle cx="32" cy="32" r="29" fill="#fff"/>
      <text x="32" y="33" fill="${avatarColor}" text-anchor="middle" dominant-baseline="central">!</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svgString)}`;
};

export const createInitialsAvatarUrl = (name = '?', avatarColor = '#007079'): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const firstPart = parts[0];
  const lastPart = parts[parts.length - 1];
  const initials =
    parts.length >= 2 && firstPart && lastPart
      ? `${firstPart[0] ?? ''}${lastPart[0] ?? ''}`.toUpperCase()
      : name.slice(0, 2).toUpperCase() || '?';
  const safeInitials = initials.replace(/[<>&"']/g, '');
  const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="32" fill="${avatarColor}"/>
      <circle cx="32" cy="32" r="28" fill="#ffffff"/>
      <circle cx="32" cy="32" r="26" fill="${avatarColor}" fill-opacity="0.16"/>
      <text x="32" y="33" fill="#243746" font-family="Equinor, system-ui, sans-serif" font-size="22" font-weight="600" text-anchor="middle" dominant-baseline="central">${safeInitials}</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svgString)}`;
};

export const mapToPersonInfo = (account: PersonSuggestResult): PersonInfo => {
  return {
    azureId: account.azureUniqueId,
    name: account.name,
    jobTitle: account.person?.jobTitle || account.accountLabel,
    department: account.person?.department,
    managerAzureUniqueId: account.person?.managerAzureUniqueId,
    upn: account.person?.upn,
    mail: account.person?.mail,
    mobilePhone: account.person?.mobilePhone,
    accountType: account.application ? account.accountType : account.person?.accountType,
    accountLabel: account.accountLabel,
    isExpired: account.isExpired,
    avatarUrl: account.avatarUrl,
    avatarColor: account.avatarColor,
    applicationId: account.application?.applicationId,
    applicationName: account.application?.applicationName,
    servicePrincipalType: account.application?.servicePrincipalType,
    employeeNumber: account.person?.employeeNumber,
  };
};

export const mapResolveToPersonInfo = (person: PersonResolveResult): PersonInfo => {
  if (person.success && person.account) {
    return mapToPersonInfo(person.account);
  }

  let name = person.errorMessage ?? 'Unknown error';

  if (person.statusCode === 404) {
    name = 'Person does not exist in Entra ID';
  } else if (person.statusCode === 400) {
    name = 'Not a valid guid';
  }

  return {
    azureId: person.identifier,
    name,
    jobTitle: person.identifier,
    accountLabel: person.identifier,
    isExpired: false,
    avatarUrl: resolveFailedAvatarUrl(),
    avatarColor: '#ff92a8',
  };
};
