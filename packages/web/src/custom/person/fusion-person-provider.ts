import { LitElement, type ReactiveController, type ReactiveControllerHost } from 'lit';
import { property } from 'lit/decorators.js';
import {
  RequestResolvePersonDetailEvent,
  RequestResolvePersonInfoEvent,
  RequestResolvePersonPhotoEvent,
  RequestResolvePersonResolveEvent,
  RequestResolvePersonSearchEvent,
  RequestResolvePersonSuggestEvent,
  type ResolveEventDetail,
} from './events.js';
import type {
  PersonInfo,
  PersonResolveResults,
  PersonResolver,
  PersonSuggestResult,
} from './types.js';
import { createInitialsAvatarUrl } from './utils.js';

export const FUSION_PERSON_PROVIDER_TAG = 'fusion-person-provider';
export const PERSON_RESOLVER_CONNECT_EVENT = 'fusion-person-resolver-connect';

export interface PersonResolverConnectDetail {
  callback: (resolver: PersonResolver) => void;
}

export interface PersonResolverHost extends ReactiveControllerHost, EventTarget {
  resolver?: PersonResolver;
}

type PersonResolverEventMap = Record<string, keyof PersonResolver>;

const defaultEventMap: PersonResolverEventMap = {
  [RequestResolvePersonDetailEvent.eventName]: 'getDetails',
  [RequestResolvePersonInfoEvent.eventName]: 'getInfo',
  [RequestResolvePersonPhotoEvent.eventName]: 'getPhoto',
  [RequestResolvePersonSearchEvent.eventName]: 'search',
  [RequestResolvePersonSuggestEvent.eventName]: 'suggest',
  [RequestResolvePersonResolveEvent.eventName]: 'resolve',
};

const toSuggestResult = (info: PersonInfo, photo?: string): PersonSuggestResult => ({
  azureUniqueId: info.azureId,
  name: info.name,
  accountType: info.applicationId ? 'SystemAccount' : 'Person',
  accountLabel: info.accountLabel ?? info.jobTitle ?? 'Employee',
  person: {
    accountType:
      (info.accountType as NonNullable<PersonSuggestResult['person']>['accountType']) ?? 'Employee',
    jobTitle: info.jobTitle,
    department: info.department,
    employeeNumber: info.employeeNumber,
    managerAzureUniqueId: info.managerAzureUniqueId,
    mail: info.mail,
    upn: info.upn,
    mobilePhone: info.mobilePhone,
  },
  application: info.applicationId
    ? {
        applicationId: info.applicationId,
        applicationName: info.applicationName,
        servicePrincipalType: info.servicePrincipalType,
      }
    : undefined,
  avatarColor: info.avatarColor ?? '#007079',
  avatarUrl: photo ?? info.avatarUrl ?? createInitialsAvatarUrl(info.name, info.avatarColor),
  isExpired: Boolean(info.isExpired),
});

const synthesizeResolve = async (
  resolver: PersonResolver,
  resolveIds: string[],
  signal?: AbortSignal,
): Promise<PersonResolveResults> => {
  return Promise.all(
    resolveIds.map(async (identifier) => {
      try {
        const lookupArgs = identifier.includes('@')
          ? { upn: identifier, signal }
          : { azureId: identifier, signal };
        const info = resolver.getDetails
          ? await resolver.getDetails(lookupArgs)
          : resolver.getInfo
            ? await resolver.getInfo(lookupArgs)
            : undefined;
        if (!info) {
          return {
            success: false,
            statusCode: 404,
            errorMessage: 'Person not found',
            identifier,
            account: null,
          };
        }
        const photo =
          info.avatarUrl || (resolver.getPhoto ? await resolver.getPhoto(lookupArgs) : undefined);
        return {
          success: true,
          statusCode: 200,
          errorMessage: null,
          identifier,
          account: toSuggestResult(info, photo),
        };
      } catch (err) {
        return {
          success: false,
          statusCode: 404,
          errorMessage: err instanceof Error ? err.message : 'Not found',
          identifier,
          account: null,
        };
      }
    }),
  );
};

export class PersonResolverController implements ReactiveController {
  #host: PersonResolverHost;
  #controller?: AbortController;
  #events: PersonResolverEventMap;

  constructor(host: PersonResolverHost, options?: { events?: PersonResolverEventMap }) {
    this.#host = host;
    this.#host.addController(this);
    this.#events = { ...defaultEventMap, ...options?.events };
  }

  hostConnected(): void {
    this.#controller = new AbortController();
    const { signal } = this.#controller;

    for (const [eventName, fnName] of Object.entries(this.#events)) {
      this.#host.addEventListener(
        eventName,
        (event) => {
          const resolver = this.#host.resolver;
          if (!resolver) {
            return;
          }
          const customEvent = event as CustomEvent<ResolveEventDetail>;
          const fn = resolver[fnName];
          if (fn) {
            customEvent.detail.result = (fn as (args: unknown) => unknown)(customEvent.detail);
            customEvent.stopPropagation();
          } else if (fnName === 'resolve' && (resolver.getDetails || resolver.getInfo)) {
            const detail = customEvent.detail as { resolveIds?: string[]; signal?: AbortSignal };
            customEvent.detail.result = synthesizeResolve(
              resolver,
              detail.resolveIds ?? [],
              detail.signal,
            );
            customEvent.stopPropagation();
          } else if (fnName === 'suggest' && resolver.search) {
            const detail = customEvent.detail as { search?: string; signal?: AbortSignal };
            customEvent.detail.result = Promise.resolve(
              resolver.search({ search: detail.search ?? '', signal: detail.signal }),
            ).then((items) => ({
              totalCount: items.length,
              count: items.length,
              value: items.map((item) => toSuggestResult(item)),
            }));
            customEvent.stopPropagation();
          }
        },
        { capture: false, passive: true, signal },
      );
    }
  }

  hostDisconnected(): void {
    this.#controller?.abort();
  }
}

/**
 * Context provider element supplying a `PersonResolver` to all descendant
 * `fusion-person-*` and `fusion-people-*` components via bubbling resolve events.
 *
 * @element fusion-person-provider
 */
export class FusionPersonProvider extends LitElement implements PersonResolverHost {
  @property({ attribute: false })
  resolver?: PersonResolver = undefined;

  constructor() {
    super();
    new PersonResolverController(this);
    this.addEventListener(PERSON_RESOLVER_CONNECT_EVENT, this.handleConnect as EventListener);
  }

  private readonly handleConnect = (event: CustomEvent<PersonResolverConnectDetail>): void => {
    if (!this.resolver) {
      return;
    }
    event.stopPropagation();
    event.detail.callback(this.resolver);
  };

  override createRenderRoot(): LitElement {
    return this;
  }

  protected override render(): void {
    this.style.display = 'contents';
  }
}

export function requestPersonResolver(
  host: EventTarget,
  callback: (resolver: PersonResolver) => void,
): void {
  host.dispatchEvent(
    new CustomEvent<PersonResolverConnectDetail>(PERSON_RESOLVER_CONNECT_EVENT, {
      detail: { callback },
      bubbles: true,
      composed: true,
    }),
  );
}

export function defineFusionPersonProvider(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_PROVIDER_TAG)) {
    customElements.define(FUSION_PERSON_PROVIDER_TAG, FusionPersonProvider);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_PROVIDER_TAG]: FusionPersonProvider;
  }
}
