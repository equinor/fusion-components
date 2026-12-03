import {
  type CSSResult,
  css,
  html,
  type ReactiveController,
  type TemplateResult,
  unsafeCSS,
} from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { defineFusionDotsProgress } from '../../lib/progress-indicator/fusion-dots-progress.js';
import { theme } from '../../styles/theme.js';
import { PersonSuggestTask } from '../person/tasks.js';
import type { PersonSuggestResults } from '../person/types.js';
import { ClickOutsideController } from './click-outside-controller.js';
import { PeopleBaseElement, peopleBaseStyle } from './fusion-people-base.js';
import {
  defineFusionPeoplePickerList,
  type FusionPeoplePickerList,
} from './fusion-people-picker-list.js';
import {
  defineFusionPeoplePickerSearch,
  type FusionPeoplePickerSearch,
} from './fusion-people-picker-search.js';
import { defineFusionPeoplePill } from './fusion-people-pill.js';
import type { PickerElementProps } from './types.js';
import { booleanishConverter, mapToPersonInfo } from './utils.js';

export const FUSION_PEOPLE_PICKER_TAG = 'fusion-people-picker';

class PickerNavigateController implements ReactiveController {
  #host: FusionPeoplePicker;

  constructor(host: FusionPeoplePicker) {
    this.#host = host;
    this.#host.addController(this);
    this.handleKeyDownSearchInput = this.handleKeyDownSearchInput.bind(this);
    this.handleNavigateToSearch = this.handleNavigateToSearch.bind(this);
  }

  hostConnected(): void {
    this.#host.addEventListener('navigate-to-search', this.handleNavigateToSearch as EventListener);
  }

  hostDisconnected(): void {
    this.#host.removeEventListener(
      'navigate-to-search',
      this.handleNavigateToSearch as EventListener,
    );
    this.#host.removeController(this);
  }

  private handleNavigateToSearch(event: CustomEvent<void>): void {
    event.stopPropagation();
    this.#host.searchElement?.focus();
  }

  handleKeyDownSearchInput(event: KeyboardEvent): void {
    const { controllers, tasks, listElement, display, search } = this.#host;
    if (event.key === 'Enter') {
      const { value: people } = tasks.suggest?.value ?? {};
      if (!people?.length) {
        return;
      }

      const firstPerson = people[0];
      if (!firstPerson || firstPerson.azureUniqueId === 'no-results-found') {
        return;
      }
      if (controllers.selected.selectedPeople.has(firstPerson.azureUniqueId)) {
        controllers.selected.removePerson(firstPerson.azureUniqueId);
      } else {
        controllers.selected.addPerson(mapToPersonInfo(firstPerson));
      }
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      listElement?.controllers.navigate.focusItemAtIndex(0);
    }

    if (event.key === 'Backspace' && display === 'list' && !search) {
      const { selectedPeople } = controllers.selected;
      if (selectedPeople.size > 0) {
        const lastId = [...selectedPeople.keys()][selectedPeople.size - 1];
        if (lastId) {
          controllers.selected.removePerson(lastId);
        }
      }
    }

    if (event.key === 'Escape') {
      this.#host.clearSearch();
    }
  }
}

export const pickerStyle: CSSResult = css`
  #person-picker {
    position: relative;
    background: var(--eds-color-bg-input, var(--eds-color-bg-neutral-canvas, #f7f7f7));
    width: 100%;
    padding: 2px;
    border: none;
    box-sizing: border-box;
    box-shadow: inset 0px -1px 0px 0px var(--eds-color-border-neutral-medium, #6f6f6f);
    outline: none;
  }

  #person-picker.list {
    display: flex;
    flex-direction: column;
    gap: var(--fwc-spacing-medium, 0.5rem);
  }

  #person-picker:focus-within {
    box-shadow: none;
    outline: 2px solid ${unsafeCSS(theme.colors.interactive.primary__resting.getVariable('color'))};
  }

  #picker {
    display: flex;
    width: 100%;
    flex-flow: row wrap;
    gap: 0.5rem;
  }

  #search-results {
    width: 100%;
  }

  #person-picker.list #search-results {
    position: absolute;
    top: 105%;
    left: 0;
    z-index: 1000;
  }

  #search-results > p {
    margin: 0.25rem 0;
    font-size: ${unsafeCSS(theme.typography.paragraph.meta.getVariable('fontSize'))};
    font-style: italic;
  }

  #search-results > p.error {
    color: ${unsafeCSS(theme.colors.interactive.danger__text.getVariable('color'))};
  }
`;

/**
 * Interactive single- or multi-person picker backed by `PersonSuggestTask` &
 * `PersonResolveTask`, with pill/list/table display modes and keyboard navigation.
 *
 * @element fusion-people-picker
 * @fires selection-changed - Dispatched with `PersonInfo[]` when selection updates.
 * @fires person-added - Dispatched with `PersonInfo` when a person is added.
 * @fires person-removed - Dispatched with `PersonInfo` when a person is removed.
 */
export class FusionPeoplePicker extends PeopleBaseElement implements PickerElementProps {
  static override styles: CSSResult[] = [peopleBaseStyle, pickerStyle];

  private _timeoutId: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    super();
    this.tasks.suggest = new PersonSuggestTask(this);
    this.controllers.navigate = new PickerNavigateController(this);
    this.controllers.clickOutside = new ClickOutsideController(this);
  }

  static override get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'show-selected-people',
      'no-result-title',
      'no-result-subtitle',
    ];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'show-selected-people') {
      this.showSelectedPeople = booleanishConverter(newVal);
    } else if (name === 'no-result-title') {
      this.noResultTitle = newVal ?? '';
    } else if (name === 'no-result-subtitle') {
      this.noResultSubtitle = newVal ?? '';
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: String })
  placeholder = 'Search for...';

  @property({ type: Boolean, converter: booleanishConverter })
  showSelectedPeople = true;

  @property({ type: Boolean, converter: booleanishConverter })
  override systemAccounts = false;

  @property({ type: String })
  noResultTitle = '';

  @property({ type: String })
  noResultSubtitle = '';

  @state()
  search = '';

  @query('fusion-people-picker-search')
  searchElement?: FusionPeoplePickerSearch;

  @query('fusion-people-picker-list')
  listElement?: FusionPeoplePickerList;

  override connectedCallback(): void {
    super.connectedCallback();
    defineFusionDotsProgress();
    defineFusionPeoplePickerList();
    defineFusionPeoplePill();
    defineFusionPeoplePickerSearch();
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
  }

  handleInput(event: InputEvent): void {
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
    }

    const searchQuery = (event.target as HTMLInputElement).value;
    this._timeoutId = setTimeout(() => {
      this.search = searchQuery;
    }, 300);
  }

  handleClearInput(): void {
    this.search = '';
  }

  clearSearch(): void {
    this.handleClearInput();
    this.searchElement?.clear();
  }

  public close(): void {
    this.clearSearch();
    this.searchElement?.blur();
  }

  renderPills() {
    if (!this.showSelectedPeople && !this.multiple) {
      return undefined;
    }

    return repeat(
      [...this.controllers.selected.selectedPeople.values()],
      (person) => person.azureId,
      (person) => html`<fusion-people-pill .dataSource=${person}></fusion-people-pill>`,
    );
  }

  renderPickerList() {
    return this.tasks.suggest?.render({
      complete: (people: PersonSuggestResults) => {
        const items = people.value.map((person) => {
          if (people.value.length === 1 && person.azureUniqueId === 'no-results-found') {
            return {
              ...person,
              name: this.noResultTitle || person.name,
              accountLabel: this.noResultSubtitle || person.accountLabel,
            };
          }
          return person;
        });

        return html`
          <fusion-people-picker-list
            .dataSources=${items.map((person) => mapToPersonInfo(person))}
            totalCount=${`${people.count}/${people.totalCount}`}
            @toggle-system-accounts=${(e: CustomEvent<{ systemAccounts: boolean }>) => {
              this.systemAccounts = e.detail.systemAccounts;
            }}
          ></fusion-people-picker-list>
        `;
      },
      pending: () =>
        html`<p><fusion-dots-progress size="small" color="primary"></fusion-dots-progress></p>`,
      error: () => {
        const msg = 'Failed to suggest people from people api';
        if (!this.errors.includes(msg)) {
          this.errors = [...this.errors, msg];
        }
        return html``;
      },
    });
  }

  renderContent(): TemplateResult {
    const renderPicker = ({ pills = true }: { pills?: boolean } = {}) => html`
      <div id="person-picker" tabindex="0" class=${this.display}>
        <div id="picker">
          ${pills ? this.renderPills() : ''}
          <fusion-people-picker-search
            placeholder=${this.placeholder}
            @focusin=${() => this.controllers.clickOutside?.addClickOutsideListener()}
            @input=${this.handleInput}
            @clearinput=${this.handleClearInput}
            @keydown=${this.controllers.navigate?.handleKeyDownSearchInput}
          >
          </fusion-people-picker-search>
        </div>
        <div id="search-results">${this.renderPickerList()}</div>
      </div>
    `;

    if (this.display === 'list') {
      return renderPicker();
    }

    return html`
      <div id="table">
        <table>
          <thead>
            <tr>
              ${this.renderTableColumns()}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan=${this.tableColumns.length}>${renderPicker({ pills: false })}</td>
            </tr>
            ${this.renderTableRows()}
          </tbody>
        </table>
      </div>
    `;
  }

  override render(): TemplateResult {
    return html`
      <div id="root">${this.renderViewMode()} ${this.renderContent()} ${this.renderErrors()}</div>
    `;
  }
}

export function defineFusionPeoplePicker(): void {
  defineFusionDotsProgress();
  defineFusionPeoplePickerList();
  defineFusionPeoplePill();
  defineFusionPeoplePickerSearch();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PEOPLE_PICKER_TAG)) {
    customElements.define(FUSION_PEOPLE_PICKER_TAG, FusionPeoplePicker);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_PICKER_TAG]: FusionPeoplePicker;
  }
}
