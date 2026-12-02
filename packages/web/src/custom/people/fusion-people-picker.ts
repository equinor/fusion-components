import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionCheckbox } from '../../lib/checkbox/fusion-checkbox.js';
import { defineFusionChip } from '../../lib/chip/fusion-chip.js';
import {
  defineFusionTextInput,
  type FusionTextInput,
} from '../../lib/textinput/fusion-textinput.js';
import { defineFusionPersonListItem } from '../person/fusion-person-list-item.js';
import { requestPersonResolver } from '../person/fusion-person-provider.js';
import type { PersonInfo, PersonResolver } from '../person/types.js';
import { defineFusionPeopleViewer } from './fusion-people-viewer.js';
import {
  DEFAULT_PEOPLE_TABLE_COLUMNS,
  type PeopleDisplayMode,
  type PeopleSelectionEventDetail,
  type PeopleTableColumn,
} from './types.js';

export const FUSION_PEOPLE_PICKER_TAG = 'fusion-people-picker';

/**
 * Interactive single- or multi-person picker backed by `PersonResolver`, with
 * optional list/table preview of selected people.
 *
 * @element fusion-people-picker
 * @fires selection-changed - Dispatched with `{ people: PersonInfo[] }` when selection updates.
 */
export class FusionPeoplePicker extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-sm);
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      width: 100%;
    }

    .search-box {
      position: relative;
    }

    .results {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      right: 0;
      z-index: var(--fusion-dropdown-z-index, 1000);
      max-height: 18rem;
      overflow-y: auto;
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 1px solid var(--eds-color-border-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-surface);
      box-shadow: var(--eds-elevation-high);
      padding: var(--eds-spacing-vertical-2xs);
    }

    .result-row {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
      padding-inline: var(--eds-spacing-horizontal-2xs);
      border-radius: var(--eds-spacing-border-radius-rounded);
      cursor: pointer;
    }

    .result-row:hover {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover);
    }

    .result-row fusion-person-list-item {
      flex: 1 1 auto;
    }

    .empty {
      padding: var(--eds-spacing-vertical-md);
      text-align: center;
    }

    .empty-title {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--eds-color-text-neutral-strong);
    }

    .empty-subtitle {
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
      margin-top: 2px;
    }

    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: var(--eds-spacing-horizontal-xs);
    }
  `;

  @property({ type: String })
  placeholder = 'Search for people...';

  @property({ type: Boolean, reflect: true })
  multiple = true;

  @property({ type: Boolean, reflect: true, attribute: 'show-selected-people' })
  showSelectedPeople = true;

  @property({ type: String, reflect: true })
  display: PeopleDisplayMode = 'list';

  @property({ type: Boolean, reflect: true, attribute: 'display-toggle' })
  displayToggle = false;

  @property({ type: Boolean, attribute: 'system-accounts' })
  systemAccounts = false;

  @property({ type: String, attribute: 'no-result-title' })
  noResultTitle = 'No people found';

  @property({ type: String, attribute: 'no-result-subtitle' })
  noResultSubtitle = 'Try refining your search query';

  @property({ attribute: false })
  people: PersonInfo[] = [];

  @property({ attribute: 'resolve-ids' })
  resolveIds: string[] | string = [];

  @property({ attribute: false })
  tableColumns: PeopleTableColumn[] = DEFAULT_PEOPLE_TABLE_COLUMNS;

  @property({ attribute: false })
  resolver?: PersonResolver;

  @state()
  private searchText = '';

  @state()
  private open = false;

  @state()
  private loading = false;

  @state()
  private suggestions: PersonInfo[] = [];

  @state()
  private selectedPeople: PersonInfo[] = [];

  private providerResolver?: PersonResolver;

  private get activeResolver(): PersonResolver | undefined {
    return this.resolver ?? this.providerResolver;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('pointerdown', this.handleOutsideClick);
    requestPersonResolver(this, (resolved) => {
      this.providerResolver = resolved;
      void this.syncInitialPeople();
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.handleOutsideClick);
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('people') || changed.has('resolveIds') || changed.has('resolver')) {
      void this.syncInitialPeople();
    }
  }

  private async syncInitialPeople(): Promise<void> {
    if (this.people.length > 0) {
      this.selectedPeople = [...this.people];
      return;
    }
    const ids = Array.isArray(this.resolveIds)
      ? this.resolveIds
      : typeof this.resolveIds === 'string' && this.resolveIds.trim()
        ? this.resolveIds
            .split(',')
            .map((part) => part.trim())
            .filter(Boolean)
        : [];
    if (ids.length === 0) {
      return;
    }
    const resolver = this.activeResolver;
    if (!resolver) {
      return;
    }
    try {
      if (resolver.resolve) {
        const res = await resolver.resolve({ resolveIds: ids });
        this.selectedPeople = res
          .filter((item) => item.success && item.account)
          .map((item) => item.account as PersonInfo);
      } else if (resolver.getInfo) {
        const loaded = await Promise.all(
          ids.map((id) => resolver.getInfo?.(id.includes('@') ? { upn: id } : { azureId: id })),
        );
        this.selectedPeople = loaded.filter((p): p is PersonInfo => Boolean(p));
      }
    } catch {
      this.selectedPeople = [];
    }
  }

  private readonly handleOutsideClick = (event: PointerEvent): void => {
    if (!event.composedPath().includes(this)) {
      this.open = false;
    }
  };

  private async runSearch(search: string): Promise<void> {
    const resolver = this.activeResolver;
    if (!resolver) {
      return;
    }
    this.loading = true;
    try {
      if (resolver.suggest) {
        const res = await resolver.suggest({ search, systemAccounts: this.systemAccounts });
        this.suggestions = res.value;
      } else if (resolver.search) {
        this.suggestions = await resolver.search({ search });
      }
    } catch {
      this.suggestions = [];
    } finally {
      this.loading = false;
    }
  }

  private handleInput(event: Event): void {
    const input = event.target as FusionTextInput;
    this.searchText = input.value;
    this.open = true;
    void this.runSearch(this.searchText);
  }

  private handleFocus(): void {
    this.open = true;
    if (this.suggestions.length === 0) {
      void this.runSearch(this.searchText);
    }
  }

  private emitSelection(next: PersonInfo[]): void {
    this.selectedPeople = next;
    this.people = next;
    this.dispatchEvent(
      new CustomEvent<PeopleSelectionEventDetail>('selection-changed', {
        detail: { people: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private togglePerson(person: PersonInfo): void {
    const exists = this.selectedPeople.some((entry) => entry.azureId === person.azureId);
    if (this.multiple) {
      const next = exists
        ? this.selectedPeople.filter((entry) => entry.azureId !== person.azureId)
        : [...this.selectedPeople, person];
      this.emitSelection(next);
    } else {
      this.emitSelection(exists ? [] : [person]);
      this.open = false;
    }
  }

  private handleViewerSelectionChanged(event: CustomEvent<PeopleSelectionEventDetail>): void {
    event.stopPropagation();
    this.emitSelection(event.detail.people);
  }

  override render() {
    return html`
      <div class="search-box">
        <fusion-textinput
          .placeholder=${this.placeholder}
          .value=${this.searchText}
          icon="search"
          @input=${this.handleInput}
          @focus=${this.handleFocus}
        ></fusion-textinput>
        ${
          this.open
            ? html`
                <div class="results" part="results">
                  ${
                    this.loading
                      ? html`<div class="empty"><div class="empty-title">Searching...</div></div>`
                      : this.suggestions.length > 0
                        ? this.suggestions.map((person) => {
                            const checked = this.selectedPeople.some(
                              (entry) => entry.azureId === person.azureId,
                            );
                            return html`
                              <div class="result-row" @click=${() => this.togglePerson(person)}>
                                ${
                                  this.multiple
                                    ? html`<fusion-checkbox .checked=${checked} @click=${(e: Event) => e.stopPropagation()} @change=${() => this.togglePerson(person)}></fusion-checkbox>`
                                    : nothing
                                }
                                <fusion-person-list-item
                                  size="small"
                                  .dataSource=${person}
                                  .resolver=${this.activeResolver}
                                ></fusion-person-list-item>
                              </div>
                            `;
                          })
                        : html`
                            <div class="empty">
                              <div class="empty-title">${this.noResultTitle}</div>
                              ${this.noResultSubtitle ? html`<div class="empty-subtitle">${this.noResultSubtitle}</div>` : nothing}
                            </div>
                          `
                  }
                </div>
              `
            : nothing
        }
      </div>

      ${
        this.showSelectedPeople
          ? html`
              <fusion-people-viewer
                editable
                .people=${this.selectedPeople}
                .display=${this.display}
                ?display-toggle=${this.displayToggle}
                .tableColumns=${this.tableColumns}
                .resolver=${this.activeResolver}
                @selection-changed=${this.handleViewerSelectionChanged}
              ></fusion-people-viewer>
            `
          : nothing
      }
    `;
  }
}

export function defineFusionPeoplePicker(): void {
  defineFusionCheckbox();
  defineFusionChip();
  defineFusionPersonListItem();
  defineFusionPeopleViewer();
  defineFusionTextInput();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PEOPLE_PICKER_TAG)) {
    customElements.define(FUSION_PEOPLE_PICKER_TAG, FusionPeoplePicker);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_PICKER_TAG]: FusionPeoplePicker;
  }
}
