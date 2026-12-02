import type { ReactiveController, ReactiveControllerHost } from 'lit';
import type { PersonInfo } from '../person/types.js';
import { PersonAddedEvent, PersonRemovedEvent, SelectionChangedEvent } from './events.js';
import type { PeopleProps } from './types.js';

type SelectedControllerHost = ReactiveControllerHost & EventTarget & PeopleProps;

/** Controller to manage the selected people map and value synchronization. */
export class SelectedController implements ReactiveController {
  #host: SelectedControllerHost;
  #selectedPeople: Map<string, PersonInfo> = new Map();

  constructor(host: SelectedControllerHost) {
    this.#host = host;
    this.#host.addController(this);
  }

  hostDisconnected(): void {
    this.#host.removeController(this);
  }

  hostUpdated(): void {
    this.#host.value = this.selectedIds.join();
  }

  get selectedIds(): string[] {
    return Array.from(this.#selectedPeople.keys());
  }

  get selectedPeople(): Map<string, PersonInfo> {
    return this.#selectedPeople;
  }

  getPerson(id: string): PersonInfo | undefined {
    return this.#selectedPeople.get(id);
  }

  addPerson(person: PersonInfo, dispatchSelectionEvent = true): void {
    if (this.#host.multiple) {
      if (!this.#selectedPeople.has(person.azureId)) {
        this.#selectedPeople.set(person.azureId, person);
        this.#host.dispatchEvent(new PersonAddedEvent(person));
      }
    } else {
      this.#selectedPeople.clear();
      if (!this.#selectedPeople.has(person.azureId)) {
        this.#selectedPeople.set(person.azureId, person);
        this.#host.dispatchEvent(new PersonAddedEvent(person));
      }
    }

    if (dispatchSelectionEvent) {
      this.#host.dispatchEvent(
        new SelectionChangedEvent(Array.from(this.#selectedPeople.values())),
      );
    }

    this.#host.requestUpdate();
  }

  addPeople(people: PersonInfo[]): void {
    for (const person of people) {
      this.addPerson(person, false);
    }

    this.#host.dispatchEvent(new SelectionChangedEvent(Array.from(this.#selectedPeople.values())));
  }

  removePerson(id: string, dispatchSelectionEvent = true): void {
    const person = this.#selectedPeople.get(id);
    if (!person) {
      return;
    }

    this.#selectedPeople.delete(id);
    this.#host.dispatchEvent(new PersonRemovedEvent(person));

    if (dispatchSelectionEvent) {
      this.#host.dispatchEvent(
        new SelectionChangedEvent(Array.from(this.#selectedPeople.values())),
      );
    }

    this.#host.requestUpdate();
  }

  removePeople(people: PersonInfo[]): void {
    for (const person of people) {
      this.removePerson(person.azureId, false);
    }

    this.#host.dispatchEvent(new SelectionChangedEvent(Array.from(this.#selectedPeople.values())));
  }

  setSelectedPeople(people: PersonInfo[]): void {
    this.#selectedPeople = new Map(people.map((person) => [person.azureId, person]));
    this.#host.requestUpdate();
  }

  sortColumn(column: string, direction: 'asc' | 'desc'): void {
    const entries = [...this.#selectedPeople.entries()].sort((a, b) => {
      let sortingColumn = column;

      if (column === 'email') {
        sortingColumn = 'mail';
      }
      if (column === 'type') {
        sortingColumn = 'accountType';
      }
      if (column === 'manager') {
        sortingColumn = 'managerAzureUniqueId';
      }

      const aValue = a[1][sortingColumn as keyof PersonInfo];
      const bValue = b[1][sortingColumn as keyof PersonInfo];

      if (aValue === bValue) {
        return 0;
      }

      if (aValue && bValue === undefined) {
        return direction === 'asc' ? 1 : -1;
      }

      if (bValue && aValue === undefined) {
        return direction === 'asc' ? -1 : 1;
      }

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return direction === 'asc' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }

      return direction === 'asc' ? 1 : -1;
    });

    this.#selectedPeople = new Map(entries);
    this.#host.requestUpdate();
  }
}

export default SelectedController;
