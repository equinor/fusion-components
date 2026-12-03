import {
  type AccountInfo,
  type AuthenticationResult,
  type IMsalClient,
  type IMsalProvider,
  MsalModuleVersion,
} from '@equinor/fusion-framework-module-msal';

/**
 * Host-provided asynchronous callback returning a bearer access token for the
 * requested Entra ID / OAuth scopes.
 */
export type TokenProviderFn = (scopes: string[]) => Promise<string | undefined>;

function extractScopes(
  options?: { request?: { scopes?: string[] }; scopes?: string[] } | undefined,
): string[] {
  if (!options) {
    return [];
  }
  if (Array.isArray(options.request?.scopes)) {
    return options.request.scopes;
  }
  if (Array.isArray(options.scopes)) {
    return options.scopes;
  }
  return [];
}

function buildAuthResult(
  accessToken: string,
  scopes: string[],
  account: AccountInfo | null,
): AuthenticationResult {
  const now = new Date();
  const expiresOn = new Date(now.getTime() + 60 * 60 * 1000);
  return {
    authority: '',
    uniqueId: account?.localAccountId ?? 'token-provider',
    tenantId: account?.tenantId ?? '',
    scopes,
    account,
    idToken: '',
    idTokenClaims: {},
    accessToken,
    fromCache: false,
    expiresOn,
    tokenType: 'Bearer',
    correlationId: '',
  } as AuthenticationResult;
}

/**
 * Creates a Priority-1 {@link IMsalProvider} shim backed by a host-supplied
 * {@link TokenProviderFn}.
 *
 * Designed for embedded host shells (Copilot Cowork, Microsoft Teams tabs,
 * MCP Apps, or sandboxed iframes) where browser MSAL popups, redirects, and
 * third-party cookies are unavailable.
 */
export function createTokenMsalProvider(
  tokenProvider: TokenProviderFn,
  account: AccountInfo | null = null,
): IMsalProvider {
  const stubClient = {
    clientId: undefined,
    tenantId: account?.tenantId,
    hasValidClaims: Boolean(account),
    getActiveAccount: () => account,
    getAllAccounts: () => (account ? [account] : []),
    initialize: async () => undefined,
    login: async (options?: { request?: { scopes?: string[] }; scopes?: string[] }) => {
      const scopes = extractScopes(options);
      const token = await tokenProvider(scopes);
      return token ? buildAuthResult(token, scopes, account) : undefined;
    },
    logout: async () => undefined,
    acquireToken: async (options?: { request?: { scopes?: string[] }; scopes?: string[] }) => {
      const scopes = extractScopes(options);
      const token = await tokenProvider(scopes);
      return token ? buildAuthResult(token, scopes, account) : null;
    },
  } as unknown as IMsalClient;

  const provider: IMsalProvider = {
    version: '5.0.0',
    msalVersion: MsalModuleVersion.V5,
    client: stubClient,
    account,
    async initialize() {
      // Host owns authentication lifecycle; no browser MSAL initialization required.
    },
    async acquireAccessToken(options) {
      const scopes = extractScopes(
        options as { request?: { scopes?: string[] }; scopes?: string[] },
      );
      return tokenProvider(scopes);
    },
    async acquireToken(options) {
      const scopes = extractScopes(
        options as { request?: { scopes?: string[] }; scopes?: string[] },
      );
      const token = await tokenProvider(scopes);
      return token ? buildAuthResult(token, scopes, account) : null;
    },
    async login(options) {
      const scopes = extractScopes(options);
      const token = await tokenProvider(scopes);
      return token ? buildAuthResult(token, scopes, account) : undefined;
    },
    async logout() {
      return true;
    },
    async handleRedirect() {
      return null;
    },
    createProxyProvider: (() => provider) as IMsalProvider['createProxyProvider'],
  };

  return provider;
}
