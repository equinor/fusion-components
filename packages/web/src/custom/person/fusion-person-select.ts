import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionIconButton } from '../../lib/icon-button/fusion-icon-button.js';
import {
  defineFusionTextInput,
  type FusionTextInput,
} from '../../lib/textinput/fusion-textinput.js';
import { defineFusionPersonListItem } from './fusion-person-list-item.js';
import { requestPersonResolver } from './fusion-person-provider.js';
import type { PersonInfo, PersonResolver } from './types.js';

export const FUSION_PERSON_SELECT_TAG = 'fusion-person-select';

export interface PersonSelectEventDetail {
  selected: PersonInfo | null;
}

/**
 * Searchable single-person selector backed by `PersonResolver`.
 *
 * @element fusion-person-select
 * @fires select - Dispatched with `{ selected: PersonInfo | null }`.
 */
export class FusionPersonSelect extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: relative;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      width: 100%;
    }

    .selected-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-xs);
      padding: var(--eds-spacing-vertical-2xs) var(--eds-spacing-horizontal-xs);
      border: 1px solid var(--eds-color-border-neutral-subtle);
      border-radius: var(--eds-spacing-border-radius-rounded);
      background-color: var(--eds-color-bg-neutral-surface);
    }

    .dropdown {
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

    .empty {
      padding: var(--eds-spacing-vertical-sm) var(--eds-spacing-horizontal-sm);
      font-size: 0.875rem;
      color: var(--eds-color-text-neutral-subtle);
    }
  `;

  @property({ type: String })
  label = '';

  @property({ type: String })
  placeholder = 'Search for person...';

  @property({ type: Boolean, reflect: true })
  dense = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, attribute: 'clear-on-select' })
  clearOnSelect = false;

  @property({ attribute: 'selected-person' })
  selectedPerson: PersonInfo | string | null = null;

  @property({ attribute: false })
  resolver?: PersonResolver;

  @state()
  private queryText = '';

  @state()
  private open = false;

  @state()
  private loading = false;

  @state()
  private results: PersonInfo[] = [];

  @state()
  private resolvedSelected: PersonInfo | null = null;

  private providerResolver?: PersonResolver;

  private get activeResolver(): PersonResolver | undefined {
    return this.resolver ?? this.providerResolver;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener('pointerdown', this.handleOutsideClick);
    requestPersonResolver(this, (resolved) => {
      this.providerResolver = resolved;
      void this.resolveInitialSelection();
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this.handleOutsideClick);
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('selectedPerson') || changed.has('resolver')) {
      void this.resolveInitialSelection();
    }
  }

  private async resolveInitialSelection(): Promise<void> {
    if (!this.selectedPerson) {
      this.resolvedSelected = null;
      return;
    }
    if (typeof this.selectedPerson === 'object') {
      this.resolvedSelected = this.selectedPerson;
      return;
    }
    const resolver = this.activeResolver;
    if (!resolver) {
      return;
    }
    const lookup = this.selectedPerson.includes('@')
      ? { upn: this.selectedPerson }
      : { azureId: this.selectedPerson };
    try {
      if (resolver.getInfo) {
        this.resolvedSelected = await resolver.getInfo(lookup);
      } else if (resolver.getDetails) {
        this.resolvedSelected = await resolver.getDetails(lookup);
      }
    } catch {
      this.resolvedSelected = null;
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
      if (resolver.search) {
        this.results = await resolver.search({ search });
      } else if (resolver.suggest) {
        const res = await resolver.suggest({ search, systemAccounts: false });
        this.results = res.value;
      }
    } catch {
      this.results = [];
    } finally {
      this.loading = false;
    }
  }

  private handleInput(event: Event): void {
    const input = event.target as FusionTextInput;
    this.queryText = input.value;
    this.open = true;
    void this.runSearch(this.queryText);
  }

  private handleFocus(): void {
    this.open = true;
    if (this.results.length === 0) {
      void this.runSearch(this.queryText);
    }
  }

  private handleSelect(person: PersonInfo): void {
    this.open = false;
    if (this.clearOnSelect) {
      this.resolvedSelected = null;
      this.selectedPerson = null;
      this.queryText = '';
    } else {
      this.resolvedSelected = person;
      this.selectedPerson = person;
      this.queryText = person.name ?? '';
    }
    this.dispatchEvent(
      new CustomEvent<PersonSelectEventDetail>('select', {
        detail: { selected: person },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleClear(): void {
    this.resolvedSelected = null;
    this.selectedPerson = null;
    this.queryText = '';
    this.dispatchEvent(
      new CustomEvent<PersonSelectEventDetail>('select', {
        detail: { selected: null },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    if (this.resolvedSelected) {
      return html`
        <div class="selected-row" part="selected">
          <fusion-person-list-item
            size=${this.dense ? 'small' : 'medium'}
            .dataSource=${this.resolvedSelected}
            .resolver=${this.activeResolver}
          ></fusion-person-list-item>
          <fusion-icon-button
            icon="close"
            size="small"
            aria-label="Clear selected person"
            ?disabled=${this.disabled}
            @click=${this.handleClear}
          ></fusion-icon-button>
        </div>
      `;
    }

    return html`
      <fusion-textinput
        .label=${this.label}
        .placeholder=${this.placeholder}
        .value=${this.queryText}
        icon="search"
        ?dense=${this.dense}
        ?disabled=${this.disabled}
        @input=${this.handleInput}
        @focus=${this.handleFocus}
      ></fusion-textinput>
      ${
        this.open && !this.disabled
          ? html`
              <div class="dropdown" part="dropdown">
                ${
                  this.loading
                    ? html`<div class="empty">Searching...</div>`
                    : this.results.length > 0
                      ? this.results.map(
                          (person) => html`
                            <fusion-person-list-item
                              clickable
                              size=${this.dense ? 'small' : 'medium'}
                              .dataSource=${person}
                              .resolver=${this.activeResolver}
                              @click=${() => this.handleSelect(person)}
                            ></fusion-person-list-item>
                          `,
                        )
                      : html`<div class="empty">No matching people found</div>`
                }
              </div>
            `
          : nothing
      }
    `;
  }
}

export function defineFusionPersonSelect(): void {
  defineFusionIconButton();
  defineFusionPersonListItem();
  defineFusionTextInput();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_SELECT_TAG)) {
    customElements.define(FUSION_PERSON_SELECT_TAG, FusionPersonSelect);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_SELECT_TAG]: FusionPersonSelect;
  }
}
