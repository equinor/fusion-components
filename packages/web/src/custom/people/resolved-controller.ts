import { TaskStatus } from '@lit/task';
import type { ReactiveController, ReactiveControllerHost } from 'lit';
import type { PersonResolveTask } from '../person/tasks.js';
import type { SelectedController } from './selected-controller.js';
import type { PeopleProps } from './types.js';
import { mapResolveToPersonInfo } from './utils.js';

type ResolvedControllerHost = ReactiveControllerHost &
  EventTarget &
  PeopleProps & {
    tasks: {
      resolve: PersonResolveTask;
    };
    controllers: {
      selected: SelectedController;
    };
    errors: string[];
    parsedResolved: boolean;
  };

/** Controller to synchronize resolved people into SelectedController. */
export class ResolvedController implements ReactiveController {
  #host: ResolvedControllerHost;

  constructor(host: ResolvedControllerHost) {
    this.#host = host;
    this.#host.addController(this);
  }

  hostDisconnected(): void {
    this.#host.removeController(this);
  }

  hostUpdated(): void {
    if (this.#host.tasks.resolve.error) {
      const msg = 'Failed to resolve from people api, see console for more information';
      if (!this.#host.errors.includes(msg)) {
        this.#host.errors = [...this.#host.errors, msg];
      }
    }

    const {
      resolveIds,
      tasks: { resolve },
      controllers: { selected },
    } = this.#host;

    if (
      resolve.status !== TaskStatus.COMPLETE ||
      resolve.value === undefined ||
      resolveIds === undefined ||
      this.#host.parsedResolved
    ) {
      return;
    }

    const resolvedPeople = resolve.value.map((person) => mapResolveToPersonInfo(person));

    const resolvedIds = resolvedPeople.map((person) => person.azureId);
    const hasChanged =
      resolvedIds.some((id) => !selected.selectedIds.includes(id)) ||
      selected.selectedIds.some((id) => !resolvedIds.includes(id));

    if (hasChanged) {
      selected.addPeople(resolvedPeople);
      this.#host.parsedResolved = true;
    }
  }
}

export default ResolvedController;
