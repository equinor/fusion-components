import { Task } from '@lit/task';
import type { ReactiveControllerHost } from 'lit';
import {
  type AbortableEventDetail,
  RequestResolvePersonDetailEvent,
  RequestResolvePersonInfoEvent,
  RequestResolvePersonPhotoEvent,
  RequestResolvePersonResolveEvent,
  RequestResolvePersonSearchEvent,
  RequestResolvePersonSuggestEvent,
} from './events.js';
import type {
  AzureIdOrUpnObj,
  PersonDetails,
  PersonInfo,
  PersonResolveResults,
  PersonSearchResult,
  PersonSuggestResults,
} from './types.js';

export const resolveTaskEvent = async <TData>(
  host: EventTarget,
  event: CustomEvent<{ result?: TData | Promise<TData> }>,
): Promise<TData> => {
  await new Promise<void>((res): void => {
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(() => res());
    } else {
      setTimeout(() => res(), 0);
    }
  });

  const job = new Promise<TData>((res, rej): void => {
    host.dispatchEvent(event);

    if (event.defaultPrevented) {
      rej(new Error('Resolve prevented'));
      return;
    }

    if (event.detail.result) {
      res(Promise.resolve(event.detail.result));
      return;
    }

    rej(new Error('No resolver resolved the request'));
  });

  const result = await job;
  if (result) {
    return result;
  }

  throw new Error('Could not resolve request result');
};

export type PersonDetailControllerHostAttributes = {
  azureId?: string;
  upn?: string;
  dataSource?: PersonDetails;
};

export type PersonDetailControllerHost = PersonDetailControllerHostAttributes &
  ReactiveControllerHost &
  EventTarget;

export class PersonDetailTask extends Task<
  [PersonDetails | undefined, string | undefined, string | undefined],
  PersonDetails
> {
  constructor(public host: PersonDetailControllerHost) {
    super(
      host,
      ([dataSource, azureId, upn], options): Promise<PersonDetails> => {
        const { signal } = options ?? {};
        if (dataSource) {
          return Promise.resolve(dataSource);
        }

        if (!(azureId || upn)) {
          throw new Error('The host must have either a azureId or a upn property');
        }

        const event = new RequestResolvePersonDetailEvent({
          azureId,
          upn,
          signal,
        } as AbortableEventDetail<AzureIdOrUpnObj>);

        return resolveTaskEvent(host, event);
      },
      () => [host.dataSource, host.azureId, host.upn],
    );
  }
}

export type PersonInfoControllerHostAttributes = {
  azureId?: string;
  upn?: string;
  dataSource?: Partial<PersonInfo>;
};

export type PersonInfoControllerHost = PersonInfoControllerHostAttributes &
  ReactiveControllerHost &
  EventTarget;

export class PersonInfoTask<T extends Partial<PersonInfo> = Partial<PersonInfo>> extends Task<
  [Partial<PersonInfo> | undefined, string | undefined, string | undefined],
  Partial<PersonInfo>
> {
  constructor(public host: PersonInfoControllerHost) {
    super(
      host,
      ([dataSource, azureId, upn], options): Promise<T | PersonInfo> => {
        const { signal } = options ?? {};
        if (dataSource) {
          return Promise.resolve(dataSource as T);
        }

        if (!(azureId || upn)) {
          throw new Error('The host must have either a azureId or a upn property');
        }

        const event = new RequestResolvePersonInfoEvent({
          azureId,
          upn,
          signal,
        } as AbortableEventDetail<AzureIdOrUpnObj>);

        return resolveTaskEvent(host, event);
      },
      () => [host.dataSource, host.azureId, host.upn],
    );
  }
}

export type PersonPhotoControllerHostAttributes = {
  azureId?: string;
  upn?: string;
  pictureSrc?: string;
};

export type PersonPhotoControllerHost = PersonPhotoControllerHostAttributes &
  ReactiveControllerHost &
  EventTarget;

export class PersonPhotoTask extends Task<
  [string | undefined, string | undefined, string | undefined],
  string
> {
  constructor(public host: PersonPhotoControllerHost) {
    super(
      host,
      ([pictureSrc, azureId, upn], options): Promise<string> => {
        const { signal } = options ?? {};
        if (pictureSrc) {
          return Promise.resolve(pictureSrc);
        }
        if (!(azureId || upn)) {
          throw new Error('The host must have either a azureId or a upn property');
        }
        const event = new RequestResolvePersonPhotoEvent({
          azureId,
          upn,
          signal,
        } as AbortableEventDetail<AzureIdOrUpnObj>);
        return resolveTaskEvent(host, event);
      },
      () => [host.pictureSrc, host.azureId, host.upn],
    );
  }
}

export type PersonResolveControllerHostAttributes = {
  resolveIds?: string[];
};

export type PersonResolveControllerHost = PersonResolveControllerHostAttributes &
  ReactiveControllerHost &
  EventTarget;

export class PersonResolveTask extends Task<[string[] | undefined], PersonResolveResults> {
  constructor(public host: PersonResolveControllerHost) {
    super(
      host,
      ([resolveIds], options): Promise<PersonResolveResults> => {
        const { signal } = options ?? {};
        if (!resolveIds || resolveIds.length === 0) {
          return Promise.resolve([]);
        }
        return resolveTaskEvent(host, new RequestResolvePersonResolveEvent({ resolveIds, signal }));
      },
      () => [host.resolveIds],
    );
  }
}

export type PersonSearchControllerHostAttributes = {
  search?: string;
};

export type PersonSearchControllerHost = PersonSearchControllerHostAttributes &
  ReactiveControllerHost &
  EventTarget;

export class PersonSearchTask extends Task<[string | undefined], PersonSearchResult> {
  constructor(public host: PersonSearchControllerHost) {
    super(
      host,
      ([search], options): Promise<PersonSearchResult> => {
        const { signal } = options ?? {};
        if (!search || search.length < 3) {
          return Promise.resolve([]);
        }
        return resolveTaskEvent(host, new RequestResolvePersonSearchEvent({ search, signal }));
      },
      () => [host.search],
    );
  }
}

export type PersonSuggestControllerHostAttributes = {
  search: string;
  systemAccounts: boolean;
};

export type PersonSuggestControllerHost = PersonSuggestControllerHostAttributes &
  ReactiveControllerHost &
  EventTarget;

const emptyPersonSuggestResults: PersonSuggestResults = {
  totalCount: 0,
  count: 0,
  value: [],
};

export class PersonSuggestTask extends Task<[string, boolean], PersonSuggestResults> {
  constructor(public host: PersonSuggestControllerHost) {
    super(
      host,
      async ([search, systemAccounts], options): Promise<PersonSuggestResults> => {
        const { signal } = options ?? {};
        if (!search) {
          return emptyPersonSuggestResults;
        }
        const result = await resolveTaskEvent(
          host,
          new RequestResolvePersonSuggestEvent({ search, systemAccounts, signal }),
        );
        if (result.count === 0) {
          return {
            ...emptyPersonSuggestResults,
            value: [
              {
                azureUniqueId: 'no-results-found',
                name: 'No search results found',
                accountLabel: 'Try a different search term or activate system accounts',
                accountType: 'Unknown',
                avatarColor: '',
                avatarUrl: '',
                isExpired: false,
              },
            ],
          };
        }
        return result;
      },
      () => [host.search, host.systemAccounts],
    );
  }
}
