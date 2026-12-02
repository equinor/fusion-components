import type {
  PersonAccountType,
  PersonDetails,
  PersonInfo,
  PersonResolveResult,
  PersonResolver,
  PersonSuggestResult,
  PersonSuggestResults,
} from './types.js';
import { createInitialsAvatarUrl } from './utils.js';

/** Options for customizing the deterministic mock `PersonResolver`. */
export interface MockPersonResolverOptions {
  /** Simulated network latency in ms (default: 0 for deterministic tests/snapshots). */
  delayMs?: number;
  /** Azure ID that always fails `getPhoto` (matches upstream Storybook fixture). */
  failingPhotoAzureId?: string;
  /** Queries that deterministically return 0 suggest results. */
  emptyQueries?: string[];
  /** Optional custom directory overriding or extending the default mock people. */
  people?: PersonDetails[];
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)] as T;
}

function deterministicUuid(rng: () => number): string {
  const hex = '0123456789abcdef';
  const parts = [8, 4, 4, 4, 12];
  return parts
    .map((len, idx) => {
      let out = '';
      for (let i = 0; i < len; i += 1) {
        if (idx === 2 && i === 0) {
          out += '4';
        } else if (idx === 3 && i === 0) {
          out += hex[8 + Math.floor(rng() * 4)];
        } else {
          out += hex[Math.floor(rng() * 16)];
        }
      }
      return out;
    })
    .join('-');
}

const FIRST_NAMES = [
  'Ada',
  'Odin',
  'Ingrid',
  'Henrik',
  'Maja',
  'Sindre',
  'Astrid',
  'Lars',
  'Kari',
  'Torstein',
  'Nora',
  'Bjorn',
  'Silje',
  'Eirik',
  'Hanna',
  'Magnus',
] as const;

const LAST_NAMES = [
  'Lovelace',
  'Solberg',
  'Lindqvist',
  'Bakken',
  'Nordmann',
  'Haugen',
  'Kvalvik',
  'Strand',
  'Nygard',
  'Eide',
  'Holm',
  'Vik',
  'Aasen',
  'Berg',
  'Dahl',
  'Moen',
] as const;

const JOB_TITLES = [
  'Lead Software Engineer',
  'Principal UX Designer',
  'Cloud Platform Architect',
  'Subsea Systems Specialist',
  'Staff Frontend Developer',
  'Data Platform Engineer',
  'Product Manager',
  'Drilling Operations Lead',
  'Security Architect',
  'DevOps Engineer',
] as const;

const DEPARTMENTS = [
  'TDI IT FUS',
  'TDI IT DESIGN',
  'TDI IT CLOUD',
  'PDP SUBSEA',
  'TDI DATA',
  'EPI OPS',
  'MMP TRADING',
  'REN OFFSHORE',
] as const;

const LOCATIONS = ['Stavanger', 'Oslo', 'Bergen', 'Trondheim', 'Fornebu', 'Harstad'] as const;

const AVATAR_COLORS = ['#bebebe', '#eb0037', '#ff92a8', '#000000'] as const;

const ACCOUNT_TYPES: readonly PersonAccountType[] = [
  'Employee',
  'Consultant',
  'Enterprise',
  'External',
  'ExternalHire',
] as const;

const APP_NAMES = [
  'Fusion Portal Sync Bot',
  'Subsea Telemetry Pipeline',
  'Equinor CI Release Identity',
  'Data Lake Ingest Service',
] as const;

const SERVICE_PRINCIPAL_TYPES = [
  'Application',
  'ManagedIdentity',
  'ServicePrincipal',
  'Unknown',
] as const;

const PROJECT_NAMES = [
  'Johan Sverdrup Phase 2',
  'Fusion Core Platform',
  'Dogger Bank Wind Farm',
  'Troll Field Electrification',
  'Northern Lights CCS',
  'Rosebank Subsea',
] as const;

/**
 * Generates deterministic Azure UUIDs (backported from upstream Storybook `person-provider.ts`).
 */
export function generateMockIds(min: number, max: number, seed = 123): string[] {
  const rng = mulberry32(seed);
  const count = min + Math.floor(rng() * (Math.max(max, min) - min + 1));
  return Array.from({ length: count }, () => deterministicUuid(rng));
}

const PORTRAIT_BACKGROUNDS = ['#e5eff1', '#ece8f6', '#eef2e6', '#f5ece4', '#e4eef5'] as const;
const PORTRAIT_SKIN_TONES = ['#f3cfb3', '#e8b896', '#d99e77', '#c5855c', '#8d5524'] as const;
const PORTRAIT_HAIR_COLORS = ['#2c222b', '#4a3728', '#7b4b2a', '#b58143', '#5c5c5c'] as const;
const PORTRAIT_SHIRT_COLORS = ['#007079', '#243746', '#3d5a80', '#5a4a78', '#2f6f4e'] as const;

function createMockAvatarSvg(
  avatarColor: string,
  name: string,
  options?: { isSystemAccount?: boolean; forceInitials?: boolean },
): string {
  if (options?.isSystemAccount || options?.forceInitials) {
    return createInitialsAvatarUrl(name, avatarColor);
  }
  const rng = mulberry32(hashString(`portrait:${name}`));
  const bg = pick(rng, PORTRAIT_BACKGROUNDS);
  const skin = pick(rng, PORTRAIT_SKIN_TONES);
  const hair = pick(rng, PORTRAIT_HAIR_COLORS);
  const shirt = pick(rng, PORTRAIT_SHIRT_COLORS);
  const clipId = `c${hashString(name).toString(36)}`;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <defs>
        <clipPath id="${clipId}">
          <circle cx="32" cy="32" r="28" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="32" fill="${avatarColor}" />
      <g clip-path="url(#${clipId})">
        <rect width="64" height="64" fill="${bg}" />
        <path d="M10 64 C10 47 20 42 32 42 C44 42 54 47 54 64 Z" fill="${shirt}" />
        <rect x="27" y="36" width="10" height="9" rx="4" fill="${skin}" />
        <circle cx="32" cy="27" r="12" fill="${skin}" />
        <path d="M19 26 C19 16 25 12 32 12 C39 12 45 16 45 26 C42 21 38 19 32 19 C26 19 22 21 19 26 Z" fill="${hair}" />
        <circle cx="27.5" cy="27" r="1.4" fill="#1f2933" />
        <circle cx="36.5" cy="27" r="1.4" fill="#1f2933" />
        <path d="M28 32 Q32 35 36 32" stroke="#7a4b3a" stroke-width="1.5" fill="none" stroke-linecap="round" />
      </g>
    </svg>
  `;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/**
 * Generates a deterministic `PersonDetails` record seeded from `azureId` / `upn`.
 */
export function generateMockPerson(args: {
  azureId?: string;
  upn?: string;
  accountType?: 'Person' | 'SystemAccount' | string;
}): PersonDetails {
  const seedKey = args.azureId ?? args.upn ?? 'default-person';
  const rng = mulberry32(hashString(seedKey));
  const azureId = args.azureId ?? deterministicUuid(rng);
  const first = pick(rng, FIRST_NAMES);
  const last = pick(rng, LAST_NAMES);
  const name = `${first} ${last}`;
  const handle = `${first.toLowerCase()}.${last.toLowerCase()}`;
  const upn = args.upn ?? `${handle}@equinor.com`;
  const avatarColor = pick(rng, AVATAR_COLORS);

  const isSystemAccount = args.accountType === 'SystemAccount';
  const applicationId = isSystemAccount ? deterministicUuid(rng) : undefined;
  const applicationName = isSystemAccount ? pick(rng, APP_NAMES) : undefined;
  const servicePrincipalType = isSystemAccount ? pick(rng, SERVICE_PRINCIPAL_TYPES) : undefined;

  const avatarUrl = createMockAvatarSvg(
    avatarColor,
    isSystemAccount ? (applicationName ?? name) : name,
    { isSystemAccount },
  );

  const managerFirst = pick(rng, FIRST_NAMES);
  const managerLast = pick(rng, LAST_NAMES);
  const managerAzureId = deterministicUuid(rng);
  const managerDepartment = pick(rng, DEPARTMENTS);

  const positionCount = 1 + Math.floor(rng() * 4);
  const positions = Array.from({ length: positionCount }, () => ({
    id: deterministicUuid(rng),
    name: pick(rng, JOB_TITLES),
    project: {
      id: deterministicUuid(rng),
      name: pick(rng, PROJECT_NAMES),
    },
  }));

  const employeeNumber = String(100000 + Math.floor(rng() * 899999));
  const phoneDigits = String(40000000 + Math.floor(rng() * 59999999));
  const accountType = pick(rng, ACCOUNT_TYPES);
  const accountClassification = accountType === 'Employee' ? 'Internal' : 'External';

  return {
    azureId,
    upn,
    name: isSystemAccount ? (applicationName ?? name) : name,
    accountType,
    accountClassification,
    jobTitle: isSystemAccount ? (servicePrincipalType ?? 'Application') : pick(rng, JOB_TITLES),
    department: pick(rng, DEPARTMENTS),
    mail: upn,
    mobilePhone: `+47 ${phoneDigits.slice(0, 3)} ${phoneDigits.slice(3, 5)} ${phoneDigits.slice(5)}`,
    isExpired: rng() < 0.08,
    officeLocation: pick(rng, LOCATIONS),
    employeeNumber,
    avatarColor,
    avatarUrl,
    managerAzureUniqueId: managerAzureId,
    manager: {
      azureUniqueId: managerAzureId,
      name: `${managerFirst} ${managerLast}`,
      department: managerDepartment,
    },
    positions,
    ...(isSystemAccount
      ? {
          applicationId,
          applicationName,
          servicePrincipalType,
        }
      : {}),
  };
}

/**
 * Generates a deterministic `PersonSuggestResult` record for Fusion People v2 `suggest` / `resolve`.
 */
export function generateMockSuggestedPerson(args: {
  azureId?: string;
  upn?: string;
  accountType?: 'Person' | 'SystemAccount';
}): PersonSuggestResult {
  const rng = mulberry32(hashString(args.azureId ?? args.upn ?? 'suggest'));
  const accountType = args.accountType ?? (rng() < 0.8 ? 'Person' : 'SystemAccount');
  const personDetails = generateMockPerson({
    azureId: args.azureId,
    upn: args.upn,
    accountType,
  });

  if (accountType === 'SystemAccount') {
    return {
      azureUniqueId: personDetails.azureId,
      name: personDetails.name ?? personDetails.applicationName ?? 'System Account',
      accountType: 'SystemAccount',
      accountLabel: personDetails.servicePrincipalType ?? 'Application',
      application: {
        applicationId: personDetails.applicationId,
        applicationName: personDetails.applicationName,
        servicePrincipalType: personDetails.servicePrincipalType,
      },
      isExpired: Boolean(personDetails.isExpired),
      avatarColor: personDetails.avatarColor ?? '#bebebe',
      avatarUrl: personDetails.avatarUrl ?? '',
    };
  }

  return {
    azureUniqueId: personDetails.azureId,
    name: personDetails.name ?? 'Unknown',
    accountType: 'Person',
    accountLabel: personDetails.jobTitle ?? '',
    person: {
      accountType: personDetails.accountType as NonNullable<
        PersonSuggestResult['person']
      >['accountType'],
      jobTitle: personDetails.jobTitle,
      department: personDetails.department,
      upn: personDetails.upn,
      mail: personDetails.mail,
      mobilePhone: personDetails.mobilePhone,
      managerAzureUniqueId: personDetails.managerAzureUniqueId,
      employeeNumber: personDetails.employeeNumber,
    },
    isExpired: Boolean(personDetails.isExpired),
    avatarColor: personDetails.avatarColor ?? '#eb0037',
    avatarUrl: personDetails.avatarUrl ?? '',
  };
}

/** Curated static directory of realistic Equinor/Fusion personas for interactive demos and tests. */
export const MOCK_PEOPLE: PersonDetails[] = [
  {
    ...generateMockPerson({
      azureId: '49132c24-6ea4-41fe-8221-112f314573f0',
      upn: 'ada.lovelace@equinor.com',
      accountType: 'Person',
    }),
    name: 'Ada Lovelace',
    jobTitle: 'Lead Software Engineer',
    department: 'TDI IT FUS',
    mail: 'ada.lovelace@equinor.com',
    upn: 'ada.lovelace@equinor.com',
    accountType: 'Employee',
    accountClassification: 'Internal',
    isExpired: false,
    avatarColor: '#eb0037',
    avatarUrl: createMockAvatarSvg('#eb0037', 'Ada Lovelace'),
  },
  {
    ...generateMockPerson({
      azureId: 'a1b2c3d4-1111-4222-8333-444455556666',
      upn: 'odin.solberg@equinor.com',
      accountType: 'Person',
    }),
    name: 'Odin Solberg',
    jobTitle: 'Principal UX Designer',
    department: 'TDI IT DESIGN',
    mail: 'odin.solberg@equinor.com',
    upn: 'odin.solberg@equinor.com',
    accountType: 'Employee',
    accountClassification: 'Internal',
    isExpired: false,
    avatarColor: '#eb0037',
    avatarUrl: createMockAvatarSvg('#eb0037', 'Odin Solberg'),
  },
  {
    ...generateMockPerson({
      azureId: 'b2c3d4e5-2222-4333-8444-555566667777',
      upn: 'ingrid.lindqvist@equinor.com',
      accountType: 'Person',
    }),
    name: 'Ingrid Lindqvist',
    jobTitle: 'Cloud Platform Architect',
    department: 'TDI IT CLOUD',
    mail: 'ingrid.lindqvist@equinor.com',
    upn: 'ingrid.lindqvist@equinor.com',
    accountType: 'Consultant',
    accountClassification: 'External',
    isExpired: false,
    avatarColor: '#ff92a8',
    avatarUrl: createMockAvatarSvg('#ff92a8', 'Ingrid Lindqvist'),
  },
  {
    ...generateMockPerson({
      azureId: 'c3d4e5f6-3333-4444-8555-666677778888',
      upn: 'henrik.bakken@equinor.com',
      accountType: 'Person',
    }),
    name: 'Henrik Bakken',
    jobTitle: 'Subsea Systems Specialist',
    department: 'PDP SUBSEA',
    mail: 'henrik.bakken@equinor.com',
    upn: 'henrik.bakken@equinor.com',
    accountType: 'ExternalHire',
    accountClassification: 'External',
    isExpired: false,
    avatarColor: '#bebebe',
    avatarUrl: createMockAvatarSvg('#bebebe', 'Henrik Bakken'),
  },
  {
    ...generateMockPerson({
      azureId: 'd4e5f6a7-4444-4555-8666-777788889999',
      upn: 'maja.haugen@equinor.com',
      accountType: 'Person',
    }),
    name: 'Maja Haugen',
    jobTitle: 'Product Manager',
    department: 'TDI IT FUS',
    mail: 'maja.haugen@equinor.com',
    upn: 'maja.haugen@equinor.com',
    accountType: 'Employee',
    accountClassification: 'Internal',
    isExpired: true,
    avatarColor: '#000000',
    avatarUrl: createMockAvatarSvg('#000000', 'Maja Haugen'),
  },
  {
    ...generateMockPerson({
      azureId: 'e5f6a7b8-5555-4666-8777-888899990000',
      upn: 'fusion-sync-bot@equinor.com',
      accountType: 'SystemAccount',
    }),
    name: 'Fusion Portal Sync Bot',
    applicationId: 'app-9012-fusion-sync',
    applicationName: 'Fusion Portal Sync Bot',
    servicePrincipalType: 'Application',
    jobTitle: 'Application',
    department: 'TDI IT FUS',
    mail: 'fusion-sync-bot@equinor.com',
    upn: 'fusion-sync-bot@equinor.com',
    isExpired: false,
    avatarColor: '#bebebe',
    avatarUrl: createMockAvatarSvg('#bebebe', 'Fusion Portal Sync Bot'),
  },
];

function wait(ms: number): Promise<void> {
  return ms > 0 ? new Promise((resolve) => setTimeout(resolve, ms)) : Promise.resolve();
}

function toSuggestResult(person: PersonDetails): PersonSuggestResult {
  const isSystem = Boolean(person.applicationId || person.applicationName);
  return {
    azureUniqueId: person.azureId,
    name: person.name ?? person.applicationName ?? 'Unknown',
    accountType: isSystem ? 'SystemAccount' : 'Person',
    accountLabel: isSystem
      ? (person.servicePrincipalType ?? 'Application')
      : (person.jobTitle ?? ''),
    ...(isSystem
      ? {
          application: {
            applicationId: person.applicationId,
            applicationName: person.applicationName,
            servicePrincipalType: person.servicePrincipalType,
          },
        }
      : {
          person: {
            accountType: person.accountType as NonNullable<
              PersonSuggestResult['person']
            >['accountType'],
            jobTitle: person.jobTitle,
            department: person.department,
            upn: person.upn,
            mail: person.mail,
            mobilePhone: person.mobilePhone,
            managerAzureUniqueId: person.managerAzureUniqueId,
            employeeNumber: person.employeeNumber,
          },
        }),
    isExpired: Boolean(person.isExpired),
    avatarColor: person.avatarColor ?? '#bebebe',
    avatarUrl: person.avatarUrl ?? createMockAvatarSvg('#bebebe', person.name ?? 'User'),
  };
}

/**
 * Creates a deterministic, offline-safe `PersonResolver` backported from
 * `fusion-web-components/storybook/stories/person/person-provider.ts`.
 *
 * Matches curated `MOCK_PEOPLE` first and falls back to seeded generation so
 * arbitrary Azure IDs, UPNs, and search queries always resolve cleanly.
 */
export function createMockPersonResolver(options: MockPersonResolverOptions = {}): PersonResolver {
  const {
    delayMs = 0,
    failingPhotoAzureId = '30dd35ef-7196-4c58-974f-3c1abd732ce1',
    emptyQueries = ['nonexistent', 'zzzzz', 'no-match', 'nobody', 'noresult'],
    people = MOCK_PEOPLE,
  } = options;

  const findInDirectory = (args: { azureId?: string; upn?: string }): PersonDetails | undefined =>
    people.find(
      (p) =>
        (args.azureId && p.azureId === args.azureId) ||
        (args.upn && (p.upn === args.upn || p.mail === args.upn)),
    );

  return {
    getDetails: async (args) => {
      await wait(delayMs);
      return findInDirectory(args) ?? generateMockPerson(args);
    },
    getInfo: async (args): Promise<PersonInfo> => {
      await wait(delayMs);
      return findInDirectory(args) ?? generateMockPerson(args);
    },
    getPhoto: async (args) => {
      await wait(delayMs);
      if (args.azureId === failingPhotoAzureId) {
        throw new Error('person does not exist');
      }
      const match = findInDirectory(args) ?? generateMockPerson(args);
      return (
        match.avatarUrl ?? createMockAvatarSvg(match.avatarColor ?? '#eb0037', match.name ?? 'U')
      );
    },
    search: async ({ search }) => {
      await wait(delayMs);
      const q = search.trim().toLowerCase();
      if (emptyQueries.some((token) => q === token || q.includes(token))) {
        return [];
      }
      const matches = people.filter(
        (p) =>
          !q ||
          p.name?.toLowerCase().includes(q) ||
          p.mail?.toLowerCase().includes(q) ||
          p.department?.toLowerCase().includes(q) ||
          p.jobTitle?.toLowerCase().includes(q),
      );
      if (matches.length > 0) {
        return matches;
      }
      return Array.from({ length: 4 }, (_, i) =>
        generateMockPerson({ azureId: `${q}-search-${i}`, accountType: 'Person' }),
      );
    },
    suggest: async ({ search, systemAccounts }): Promise<PersonSuggestResults> => {
      await wait(delayMs);
      const q = search.trim().toLowerCase();
      if (emptyQueries.some((token) => q === token || q.includes(token))) {
        return { totalCount: 0, count: 0, value: [] };
      }

      const pool = people.filter((p) => (systemAccounts ? true : !p.applicationId));
      const directMatches = pool.filter(
        (p) =>
          !q ||
          p.name?.toLowerCase().includes(q) ||
          p.mail?.toLowerCase().includes(q) ||
          p.department?.toLowerCase().includes(q) ||
          p.jobTitle?.toLowerCase().includes(q) ||
          p.applicationName?.toLowerCase().includes(q),
      );

      if (directMatches.length > 0) {
        const value = directMatches.map(toSuggestResult);
        return {
          totalCount: value.length,
          count: value.length,
          value,
        };
      }

      const count = 4;
      const value = Array.from({ length: count }, (_, i) =>
        generateMockSuggestedPerson({
          azureId: `${q}-suggest-${i}`,
          accountType: systemAccounts && i === count - 1 ? 'SystemAccount' : 'Person',
        }),
      );
      return {
        totalCount: count * 3,
        count,
        value,
      };
    },
    resolve: async ({ resolveIds }): Promise<PersonResolveResult[]> => {
      await wait(delayMs);
      return resolveIds.map((id) => {
        const isEmail = id.includes('@');
        const directoryMatch = findInDirectory(isEmail ? { upn: id } : { azureId: id });
        if (directoryMatch) {
          return {
            success: true,
            statusCode: 200,
            errorMessage: null,
            identifier: id,
            account: toSuggestResult(directoryMatch),
          };
        }
        if (id === 'invalid-id' || id.startsWith('fail-')) {
          return {
            success: false,
            statusCode: 404,
            errorMessage: `Could not resolve profile with identifier: ${id}`,
            identifier: id,
            account: null,
          };
        }
        const generated = generateMockSuggestedPerson(
          isEmail ? { upn: id, accountType: 'Person' } : { azureId: id, accountType: 'Person' },
        );
        return {
          success: true,
          statusCode: 200,
          errorMessage: null,
          identifier: id,
          account: generated,
        };
      });
    },
  };
}

/** Ready-to-use deterministic mock `PersonResolver` instance. */
export const mockPersonResolver: PersonResolver = createMockPersonResolver();
