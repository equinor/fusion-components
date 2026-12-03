import { TaskStatus } from '@lit/task';
import {
  type CSSResult,
  css,
  type HTMLTemplateResult,
  html,
  LitElement,
  type PropertyValues,
  type ReactiveController,
  unsafeCSS,
} from 'lit';
import { property, query, queryAll, state } from 'lit/decorators.js';
import { cache } from 'lit/directives/cache.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { repeat } from 'lit/directives/repeat.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import { defineFusionList, type FusionList } from '../../lib/list/fusion-list.js';
import type { FusionListItem } from '../../lib/list/fusion-list-item.js';
import { defineFusionDotsProgress } from '../../lib/progress-indicator/fusion-dots-progress.js';
import {
  defineFusionTextInput,
  type FusionTextInput,
} from '../../lib/textinput/fusion-textinput.js';
import { theme } from '../../styles/theme.js';
import { sddStyles } from '../searchable-dropdown/element.css.js';
import { defineFusionPersonAvatar } from './fusion-person-avatar.js';
import { defineFusionPersonListItem } from './fusion-person-list-item.js';
import { PersonInfoTask, type PersonSearchControllerHost, PersonSearchTask } from './tasks.js';
import type { PersonInfo, PersonSearchResult } from './types.js';

export const FUSION_PERSON_SELECT_TAG = 'fusion-person-select';

export interface PersonSelectEventDetail {
  selected: PersonInfo | null;
}

export class PersonSelectEvent extends CustomEvent<PersonSelectEventDetail> {
  static readonly eventName = 'select';
  constructor(args: CustomEventInit<PersonSelectEventDetail>) {
    super(PersonSelectEvent.eventName, args);
  }
}

interface ExplicitActionEvent extends Event {
  readonly detail: { index: number };
  readonly explicitOriginalTarget?: HTMLInputElement;
}

export class PersonSelectController implements ReactiveController {
  protected timer?: ReturnType<typeof setTimeout>;
  protected _isOpen = false;
  public selectedIds: Set<string> = new Set();
  public selectedMap: Map<string, PersonInfo> = new Map();

  #host: FusionPersonSelect;

  constructor(host: FusionPersonSelect) {
    this.#host = host;
    this.#host.addController(this);
    this.handleSelect = this.handleSelect.bind(this);
    this.handleKeyup = this.handleKeyup.bind(this);
  }

  public hostConnected(): void {
    this.resolveSelectedPerson();
    requestAnimationFrame(() => {
      if (this.#host.textInputElement && this.#host.autofocus) {
        this.#host.textInputElement.focus();
      }
    });
    document.body.addEventListener('click', this._handleGlobalClick);
  }

  public resolveSelectedPerson(): void {
    const { selectedPerson } = this.#host;
    const selectedPersonId = (() => {
      if (selectedPerson === null) {
        return null;
      }
      if (typeof selectedPerson === 'object') {
        return selectedPerson.azureId ?? selectedPerson.upn;
      }
      return selectedPerson;
    })();

    if (selectedPersonId === undefined) {
      return;
    }

    if (!selectedPersonId) {
      this.clear();
      return;
    }

    if (selectedPersonId.includes('@')) {
      this.#host.upn = selectedPersonId;
      this.#host.azureId = undefined;
      return;
    }

    if (
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        selectedPersonId,
      )
    ) {
      this.#host.azureId = selectedPersonId;
      this.#host.upn = undefined;
    }
  }

  public async selectPersonInfo(person: PersonInfo): Promise<void> {
    await this.#host.updateComplete;
    this.selectedIds.clear();
    this.selectedMap.clear();
    this.selectedIds.add(person.azureId);
    this.selectedMap.set(person.azureId, person);
    this.#firePersonSelectEvent(person);
    this.#host.requestUpdate();
  }

  public hostDisconnected(): void {
    if (this.timer) {
      clearTimeout(this.timer);
    }
    document.body.removeEventListener('click', this._handleGlobalClick);
    document.body.removeEventListener('keyup', this._handleGlobalKeyUp);
  }

  private _handleGlobalClick = (e: MouseEvent): void => {
    const path = e.composedPath?.() ?? [];
    if (path.includes(this.#host)) {
      return;
    }
    if (this.isOpen) {
      this.isOpen = false;
    }
  };

  private _handleGlobalKeyUp = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') {
      if (this.#host.textInputElement) {
        this.isOpen = false;
      }
    } else if (e.key === 'Tab') {
      if (document.activeElement?.id !== this.#host.id) {
        this.isOpen = false;
      }
    }
  };

  public handleSelect(event: ExplicitActionEvent): void {
    event.stopPropagation();
    if (event.explicitOriginalTarget && event.explicitOriginalTarget.type === 'checkbox') {
      return;
    }
    this.#setSelected(event.detail.index);
    this.#host.requestUpdate();
  }

  #firePersonSelectEvent(person: PersonInfo | null): void {
    this.#host.dispatchEvent(
      new PersonSelectEvent({
        detail: { selected: person },
        bubbles: true,
        composed: true,
      }),
    );
  }

  #setSelected(index: number): void {
    const selectedElement = this.#host.listItems[index];
    if (!selectedElement) {
      return;
    }

    const dataSource = selectedElement.dataSource as PersonInfo | undefined;
    const azureId = dataSource?.azureId;
    if (!azureId) {
      return;
    }

    let personData: PersonInfo | null = dataSource ?? null;

    if (this.#host.multiple) {
      if (this.selectedIds.has(azureId)) {
        this.selectedIds.delete(azureId);
        this.selectedMap.delete(azureId);
      } else {
        this.selectedIds.add(azureId);
        this.selectedMap.set(azureId, dataSource);
      }
    } else {
      this.isOpen = false;
      if (this.selectedIds.has(azureId)) {
        this.selectedIds.clear();
        this.selectedMap.clear();
        personData = null;
      } else {
        this.selectedIds.clear();
        this.selectedMap.clear();
        this.selectedIds.add(azureId);
        this.selectedMap.set(azureId, dataSource);
      }
    }

    this.#firePersonSelectEvent(personData);

    if (personData === null || this.#host.selectedPerson === null) {
      this.clearInput();
      this.selectedIds.clear();
      this.selectedMap.clear();
    }
  }

  public deSelectPerson(person?: PersonInfo): boolean {
    if (!person?.azureId || !this.selectedIds.has(person.azureId)) {
      return false;
    }
    this.clear();
    this.#host.requestUpdate();
    return true;
  }

  public clearInput(): void {
    this.#host.value = '';
    this.#host.search = '';
    if (this.#host.textInputElement) {
      this.#host.textInputElement.value = '';
    }
    this.#host.azureId = '';
    this.#host.upn = '';
  }

  public clear(): void {
    this.clearInput();
    if (this.selectedIds.size) {
      this.selectedIds.clear();
      this.selectedMap.clear();
    }
    this.#firePersonSelectEvent(null);
  }

  public closeClick = (e: MouseEvent | KeyboardEvent): void => {
    if (e.type === 'keydown') {
      const me = e as KeyboardEvent;
      if (me.key !== 'Enter' && me.key !== 'Space' && me.key !== ' ') {
        return;
      }
      const closeIcon = this.#host.renderRoot.querySelector('.trailing') as HTMLElement | null;
      closeIcon?.blur();
    }

    this.#host.textInputElement?.blur();
    if (this.isOpen) {
      this.isOpen = false;
    }

    if (this.selectedIds.size) {
      this.clear();
    } else {
      this.clearInput();
    }

    this.#host.dispatchEvent(
      new CustomEvent<{ date: number }>('dropdownClosed', {
        detail: { date: Date.now() },
        bubbles: true,
        composed: true,
      }),
    );
  };

  public set isOpen(state: boolean) {
    this._isOpen = state;
    if (this._isOpen) {
      document.body.addEventListener('keyup', this._handleGlobalKeyUp);
      this.#host.textInputElement?.focus();
    } else {
      document.body.removeEventListener('keyup', this._handleGlobalKeyUp);
      this.#host.textInputElement?.blur();
    }
    this.#host.requestUpdate();
  }

  public get isOpen(): boolean {
    return this._isOpen;
  }

  public handleKeyup(event: KeyboardEvent): void {
    const target = event.target as HTMLInputElement;
    if (event.key === 'ArrowDown') {
      if (this._isOpen && this.#host.listItems.length) {
        this.#host.listElement?.focusItemAtIndex(0);
      }
      return;
    }

    if (this.timer) {
      clearTimeout(this.timer);
    }
    this.timer = setTimeout(() => {
      const value = (target?.value ?? '').trim().toLowerCase();
      this.#host.search = value;
      this.#host.requestUpdate();
    }, 350);
  }
}

const personSelectStyles: CSSResult[] = [
  sddStyles,
  css`
    fusion-list {
      --fwc-list-side-padding: 0.5rem;
    }
    fusion-list-item {
      --fwc-list-item-vertical-padding: 0;
    }
    fusion-person-list-item {
      --fwc-person-list-item-background: var(--eds-color-bg-neutral-surface, #ffffff);
    }
    .selected-persons fusion-textinput {
      opacity: 0;
    }
    #selected-persons {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: row;
      position: absolute;
      top: 1px;
      left: 0;
      width: 100%;
    }
    #selected-persons li {
      flex: 1 0 auto;
    }
    .trailing {
      color: ${unsafeCSS(theme.colors.interactive.primary__resting.getVariable('color'))};
    }
    .selected-clear-btn {
      position: absolute;
      top: 50%;
      right: 8px;
      transform: translateY(-50%);
      z-index: 2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border: 0;
      padding: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      cursor: pointer;
    }
    .selected-clear-btn:hover {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }
  `,
];

/**
 * Interactive single/multi person search dropdown backed by `<fusion-person-provider>`.
 *
 * @element fusion-person-select
 * @fires select - Dispatched with `{ selected: PersonInfo | null }`.
 */
export class FusionPersonSelect extends LitElement implements PersonSearchControllerHost {
  static override styles: CSSResult[] = personSelectStyles;

  @property({ type: String })
  label = '';

  @property({ type: String })
  placeholder = '';

  @property({ type: String })
  variant = 'page';

  @property({ type: String })
  leadingIcon = 'search';

  @state()
  trailingIcon = 'close';

  @property({ type: String })
  meta = '';

  @property({ type: String })
  value = '';

  @property({ type: String })
  graphic = '';

  @property({ type: String })
  initialText = 'Start typing to search';

  @property({ type: Boolean })
  multiple = false;

  @property({ type: String })
  dropdownHeight = '250px';

  @property({ type: Boolean })
  disabled = false;

  @state()
  azureId?: string;

  @state()
  upn?: string;

  @state()
  search = '';

  static override get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'selectedperson',
      'leadingicon',
      'initialtext',
      'dropdownheight',
    ];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'selectedperson') {
      if (newVal?.length) {
        try {
          this.selectedPerson = JSON.parse(newVal);
        } catch {
          this.selectedPerson = newVal.includes('@')
            ? ({ upn: newVal.toLowerCase() } as unknown as PersonInfo)
            : ({ azureId: newVal.toLowerCase() } as unknown as PersonInfo);
        }
      } else {
        this.selectedPerson = null;
      }
    } else if (name === 'leadingicon' && newVal !== null) {
      this.leadingIcon = newVal;
    } else if (name === 'initialtext' && newVal !== null) {
      this.initialText = newVal;
    } else if (name === 'dropdownheight' && newVal !== null) {
      this.dropdownHeight = newVal;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({
    attribute: 'selected-person',
    converter(value) {
      if (value?.length) {
        try {
          return JSON.parse(value);
        } catch {
          if (value.includes('@')) {
            return { upn: value.toLowerCase() };
          }
          return { azureId: value.toLowerCase() };
        }
      }
      return null;
    },
  })
  selectedPerson: PersonInfo | string | null | undefined = undefined;

  @property({ type: Boolean })
  override autofocus = false;

  @query('fusion-textinput')
  textInputElement!: FusionTextInput;

  @query('fusion-list')
  listElement!: FusionList;

  @queryAll('fusion-list-item:not([disabled])')
  listItems!: NodeListOf<FusionListItem>;

  protected tasks = {
    info: new PersonInfoTask(this),
    search: new PersonSearchTask(this),
  };

  public controllers = {
    element: new PersonSelectController(this),
  };

  focusTextInput(): void {
    requestAnimationFrame(() => {
      this.textInputElement?.focus();
    });
  }

  protected override updated(props: PropertyValues): void {
    super.updated(props);
    if (props.has('selectedPerson')) {
      this.controllers.element.resolveSelectedPerson();
    }
  }

  private selectedPersonTask(): void {
    if (!this.search) {
      if (this.selectedPerson && this.tasks.info.status === TaskStatus.COMPLETE) {
        if (!this.controllers.element.selectedIds.size && this.tasks.info.value) {
          void this.controllers.element.selectPersonInfo(this.tasks.info.value as PersonInfo);
        }
      }
    }
  }

  protected renderList(): HTMLTemplateResult {
    if (!this.controllers.element.isOpen) {
      return html``;
    }

    const pendingListItem = (): HTMLTemplateResult => html`
      <fusion-list-item disabled>
        <fusion-dots-progress size="small" color="primary"></fusion-dots-progress>
      </fusion-list-item>
    `;

    const errorListItem = (e: unknown): HTMLTemplateResult => html`
      <fusion-list-item disabled class="item-error">
        <span class="item-text"><span class="item-title">${String(e)}</span></span>
      </fusion-list-item>
    `;

    const renderListItems = (result: PersonSearchResult): HTMLTemplateResult => {
      if (!result.length && this.search.length < 3) {
        return html`
          <fusion-list-item disabled aria-disabled="true">
            ${this.initialText || 'Start typing to search.'}
          </fusion-list-item>
        `;
      }
      if (!result.length && this.search.length) {
        return html`
          <fusion-list-item disabled aria-disabled="true">
            No matching person found
          </fusion-list-item>
        `;
      }

      return html`
        ${repeat(
          result,
          (item) => item.azureId,
          (item) => html`
            <fusion-list-item
              graphic="avatar"
              ?activated=${this.controllers.element.selectedIds.has(item.azureId)}
              .dataSource=${item}
            >
              <fusion-person-avatar
                .azureId=${item.azureId}
                .dataSource=${item}
                size="small"
                slot="graphic"
                trigger="none"
              ></fusion-person-avatar>
              <span class="item-text">
                ${item.name ? html`<span class="item-title">${item.name}</span>` : null}
                ${item.mail ? html`<span class="item-subtitle" slot="secondary">${item.mail}</span>` : null}
              </span>
            </fusion-list-item>
          `,
        )}
      `;
    };

    return html`
      <fusion-list
        activatable
        ?multi=${this.multiple}
        @action=${this.controllers.element.handleSelect}
      >
        ${this.tasks.search.render({
          complete: renderListItems,
          pending: pendingListItem,
          error: errorListItem,
        })}
      </fusion-list>
    `;
  }

  protected selectedPersonsTemplate(): HTMLTemplateResult {
    const { selectedIds, selectedMap } = this.controllers.element;
    if (selectedIds.size < 1 || this.controllers.element.isOpen) {
      return html``;
    }
    const people = Array.from(selectedIds).map((sel) => ({
      azureId: sel,
      dataSource: selectedMap.get(sel),
    }));
    return html`${cache(
      html`<ul id="selected-persons">
        ${repeat(
          people,
          (item) => item.azureId,
          (item) => html`
            <li>
              <fusion-person-list-item
                size="small"
                azureid=${item.azureId}
                .dataSource=${item.dataSource}
                @click=${() => {
                  this.controllers.element.isOpen = true;
                }}
              ></fusion-person-list-item>
            </li>
          `,
        )}
      </ul>`,
    )}`;
  }

  protected override render(): HTMLTemplateResult {
    const dense = ['page-dense', 'header', 'header-filled'].includes(this.variant);
    const variant = ['header', 'page-outlined'].includes(this.variant) ? 'outlined' : 'filled';

    const cssClasses = {
      'fwc-sdd': true,
      'list-open': this.controllers.element.isOpen,
      dense,
      'variant-filled': variant === 'filled',
      'variant-outlined': variant === 'outlined',
      'selected-persons':
        this.controllers.element.selectedIds.size > 0 && !this.controllers.element.isOpen,
    };

    this.selectedPersonTask();

    return html`
      <div id=${this.id} class=${classMap(cssClasses)}>
        <div class="input">
          <slot name="leading"></slot>
          ${this.selectedPersonsTemplate()}
          <fusion-textinput
            label=${ifDefined(this.label || undefined)}
            type="text"
            .value=${this.value}
            name="searchabledropdown"
            variant=${variant}
            ?disabled=${this.disabled}
            icon=${this.leadingIcon}
            ?dense=${dense}
            placeholder=${this.placeholder}
            @focus=${() => {
              this.controllers.element.isOpen = true;
            }}
            @keyup=${this.controllers.element.handleKeyup}
            @input=${(e: Event) => {
              const target = e.target as FusionTextInput;
              this.value = target.value;
            }}
          >
          </fusion-textinput>
          ${
            this.controllers.element.selectedIds.size || this.controllers.element.isOpen
              ? html`
                  <button
                    type="button"
                    class="selected-clear-btn trailing interactive"
                    aria-label="Clear selection"
                    tabindex=${this.controllers.element.isOpen ? '0' : '-1'}
                    @click=${this.controllers.element.closeClick}
                    @keydown=${this.controllers.element.closeClick}
                  >
                    <fusion-icon name=${this.trailingIcon}></fusion-icon>
                  </button>
                `
              : null
          }
        </div>
        ${
          this.controllers.element.isOpen
            ? html`
                <div class="list">
                  <div class="list-scroll" style="max-height: ${this.dropdownHeight};">
                    ${this.renderList()}
                  </div>
                </div>
              `
            : null
        }
      </div>
    `;
  }
}

export function defineFusionPersonSelect(): void {
  defineFusionIcon();
  defineFusionList();
  defineFusionDotsProgress();
  defineFusionTextInput();
  defineFusionPersonAvatar();
  defineFusionPersonListItem();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_SELECT_TAG)) {
    customElements.define(FUSION_PERSON_SELECT_TAG, FusionPersonSelect);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_SELECT_TAG]: FusionPersonSelect;
  }
}
