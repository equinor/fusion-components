import { ContextProvider } from '@lit/context';
import {
  type CSSResult,
  css,
  html,
  LitElement,
  type PropertyValues,
  type TemplateResult,
  unsafeCSS,
} from 'lit';
import { property, state } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { defineFusionChip } from '../../lib/chip/fusion-chip.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import { defineFusionIconButton } from '../../lib/icon-button/fusion-icon-button.js';
import { theme } from '../../styles/theme.js';
import { defineFusionPersonAvatar } from '../person/fusion-person-avatar.js';
import { PersonResolverController } from '../person/fusion-person-provider.js';
import { defineFusionPersonTableCell } from '../person/fusion-person-table-cell.js';
import { PersonResolveTask, type PersonSuggestTask } from '../person/tasks.js';
import type { PersonInfo, PersonResolver } from '../person/types.js';
import type { ClickOutsideController } from './click-outside-controller.js';
import { pickerContext } from './context.js';
import { defineFusionPeopleViewMode, type ViewModeChangeEvent } from './fusion-people-view-mode.js';
import { ResolvedController } from './resolved-controller.js';
import { SelectedController } from './selected-controller.js';
import type { PeopleDisplayMode, PeopleProps, TableColumns } from './types.js';
import { booleanishConverter, ucFirst } from './utils.js';

export const peopleBaseStyle: CSSResult = css`
  :host {
    display: block;
    --fwc-view-mode-position: 30px;
  }

  #root {
    position: relative;
  }

  table {
    font-size: 0.75rem;
    table-layout: fixed;
    width: 100%;
    border-collapse: collapse;
    border-spacing: 0;
    border-radius: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  table th {
    font-weight: 600;
    font-size: 0.75rem;
    color: ${unsafeCSS(theme.colors.text.static_icons__secondary.getVariable('color'))};
    background-color: ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
    padding: ${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))}
      ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    text-align: left;
    border-bottom: 2px solid ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
    position: relative;
    top: 0;
    z-index: 1;
  }

  table th:hover .column-actions {
    opacity: 1;
  }

  .column-actions {
    position: absolute;
    top: 0;
    right: 0;
    opacity: 0;
    transition: opacity 0.25s ease;
    display: flex;
    flex-flow: row nowrap;
  }

  .table-column-sort {
    position: relative;
    top: 6px;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .table-column-delete {
    position: relative;
    top: 14px;
  }

  .column-actions fusion-icon {
    cursor: pointer;
  }

  table td {
    padding: ${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))}
      ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    border-bottom: 1px solid ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
    vertical-align: middle;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  table tbody tr {
    transition: background-color 0.15s ease;
  }

  table tbody tr:hover {
    background-color: ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
  }

  table tbody tr:nth-child(even) {
    background-color: rgba(248, 249, 250, 0.5);
  }

  table tbody tr:nth-child(even):hover {
    background-color: ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
  }

  table tbody tr .name {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  table tbody tr .name p {
    margin: 0;
  }

  table tbody tr .name p.expired {
    color: ${unsafeCSS(theme.colors.interactive.danger__text.getVariable('color'))};
  }

  table tr .avatar,
  table tr .remove {
    width: 66px;
    text-align: center;
    padding: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
  }

  @media (max-width: 768px) {
    table th,
    table td {
      padding: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))}
        ${unsafeCSS(theme.spacing.comfortable.x_small.getVariable('padding'))};
    }

    table tr .avatar,
    table tr .remove {
      width: 50px;
    }
  }

  #errors {
    display: flex;
    flex-flow: row wrap;
    gap: 0.25rem;
    margin-top: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
  }
`;

export interface PickerNavigateController {
  handleKeyDownSearchInput(event: KeyboardEvent): void;
}

/**
 * Base element class for public people components (`fusion-people-picker`, `fusion-people-viewer`).
 */
export abstract class PeopleBaseElement extends LitElement implements PeopleProps {
  tasks: {
    resolve: PersonResolveTask;
    suggest?: PersonSuggestTask;
  } = {
    resolve: new PersonResolveTask(this),
  };

  controllers: {
    selected: SelectedController;
    resolved: ResolvedController;
    navigate?: PickerNavigateController;
    clickOutside?: ClickOutsideController;
  } = {
    selected: new SelectedController(this),
    resolved: new ResolvedController(this),
  };

  protected _provider = new ContextProvider(this, {
    context: pickerContext,
  });

  #localResolverController?: PersonResolverController;

  /**
   * Optional direct PersonResolver when not wrapped in `<fusion-person-provider>`.
   */
  @property({ attribute: false })
  set resolver(value: PersonResolver | undefined) {
    const oldValue = this.#resolver;
    this.#resolver = value;
    if (this.#localResolverController) {
      this.#localResolverController.hostDisconnected();
      this.removeController(this.#localResolverController);
      this.#localResolverController = undefined;
    }
    if (value) {
      this.#localResolverController = new PersonResolverController(this);
    }
    this.requestUpdate('resolver', oldValue);
  }
  get resolver(): PersonResolver | undefined {
    return this.#resolver;
  }
  #resolver?: PersonResolver;

  columnSet: {
    default: TableColumns;
    full: TableColumns;
  } = {
    full: [
      'avatar',
      'name',
      'azureId',
      'type',
      'email',
      'mobilePhone',
      'jobTitle',
      'department',
      'manager',
      'remove',
    ],
    default: ['avatar', 'name', 'email', 'jobTitle', 'department', 'remove'],
  };

  static override get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'resolve-ids',
      'table-columns',
      'display-toggle',
      'system-accounts',
      'secondary-subtitle',
    ];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'resolve-ids') {
      this.resolveIds = newVal
        ? newVal
            .split(',')
            .map((id) => id.trim())
            .filter(Boolean)
        : [];
    } else if (name === 'table-columns') {
      this.tableColumns = (
        newVal ? newVal.split(',').map((column) => column.trim()) : []
      ) as TableColumns;
    } else if (name === 'display-toggle') {
      this.displayToggle = booleanishConverter(newVal);
    } else if (name === 'system-accounts') {
      this.systemAccounts = booleanishConverter(newVal);
    } else if (name === 'secondary-subtitle' && newVal) {
      this.secondarySubtitle = newVal as keyof PersonInfo;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: String, reflect: true })
  value = '';

  @property({ type: Boolean, converter: booleanishConverter })
  multiple = true;

  @property({
    type: Array,
    converter: (value: string | null) => {
      if (!value) return [];
      try {
        return JSON.parse(value);
      } catch {
        return [];
      }
    },
  })
  people?: PersonInfo[];

  @property({
    type: Array,
    converter: (value: string | null) => {
      if (!value) return [];
      return value
        .split(',')
        .map((id) => id.trim())
        .filter(Boolean);
    },
  })
  resolveIds?: string[];

  @state()
  parsedResolved = false;

  @property({ type: String })
  subtitle: keyof PersonInfo = 'jobTitle';

  @property({ type: String })
  secondarySubtitle: keyof PersonInfo = 'department';

  @state()
  errors: string[] = [];

  @property({ type: String, reflect: true })
  display: PeopleDisplayMode = 'list';

  @property({
    type: Array,
    converter: (value: string | null) =>
      value ? value.split(',').map((column) => column.trim()) : [],
  })
  tableColumns: TableColumns = this.columnSet.default;

  @property({ type: Boolean, converter: booleanishConverter })
  displayToggle = true;

  @property({ type: Boolean, converter: booleanishConverter })
  editable = true;

  @property({ type: Boolean, converter: booleanishConverter })
  systemAccounts = true;

  @state()
  viewSettingsOpen = false;

  override connectedCallback(): void {
    super.connectedCallback();
    defineFusionChip();
    defineFusionIconButton();
    defineFusionIcon();
    defineFusionPeopleViewMode();
    defineFusionPersonAvatar();
    defineFusionPersonTableCell();

    if (this.people && this.resolveIds) {
      console.warn(
        'Both people and resolveIds properties are set. This may lead to unexpected behavior as both properties will try to set the selected people. It is recommended to use only one of the properties.',
      );
    }
  }

  protected override updated(changes: PropertyValues): void {
    if (changes.has('people') && this.people !== undefined) {
      this.controllers.selected.setSelectedPeople(this.people);
    }

    if (changes.has('resolveIds') && this.resolveIds !== undefined) {
      this.parsedResolved = false;
    }

    if (changes.has('editable') && this.editable === false) {
      this.hideEditColumn();
      this.hideColumn('remove');
    }

    if (
      changes.has('tableColumns') &&
      this.editable === false &&
      this.tableColumns.includes('remove')
    ) {
      this.hideColumn('remove');
    }

    this._provider.setValue({
      subtitle: this.subtitle,
      secondarySubtitle: this.secondarySubtitle,
      editable: this.editable,
      selected: this.controllers.selected,
      display: this.display,
      systemAccounts: this.systemAccounts,
    });
  }

  hideEditColumn(): void {
    this.columnSet = {
      default: this.columnSet.default.filter((col) => col !== 'remove'),
      full: this.columnSet.full.filter((col) => col !== 'remove'),
    };
  }

  hideColumn(column: string): void {
    this.tableColumns = this.tableColumns?.filter((col) => col !== column);
  }

  renderTableColumns(): TemplateResult[] | undefined {
    const noSortColumns = ['avatar', 'remove'];
    return this.tableColumns?.map(
      (column) => html`
        <th class=${column}>
          ${ucFirst(column)}
          <div class="column-actions">
            ${
              noSortColumns.includes(column)
                ? html``
                : html`
                  <div class="table-column-sort">
                    <fusion-icon
                      title="Sort Asc"
                      name="arrow_drop_up"
                      style="--fusion-icon-size: 14px;"
                      @click=${() => this.controllers.selected.sortColumn(column, 'asc')}
                    ></fusion-icon>
                    <fusion-icon
                      title="Sort Desc"
                      name="arrow_drop_down"
                      style="--fusion-icon-size: 14px;"
                      @click=${() => this.controllers.selected.sortColumn(column, 'desc')}
                    ></fusion-icon>
                  </div>
                `
            }
            <div class="table-column-delete">
              <fusion-icon
                title=${`Hide ${column} column from view`}
                name="blocked"
                style="--fusion-icon-size: 14px;"
                @click=${() => this.hideColumn(column)}
              ></fusion-icon>
            </div>
          </div>
        </th>
      `,
    );
  }

  renderTableRows() {
    return repeat(
      [...this.controllers.selected.selectedPeople.values()],
      (person) => person.azureId,
      (person) => html`
        <tr>
          ${this.tableColumns?.map((column) => {
            switch (column) {
              case 'avatar':
                return html`<td class="avatar">
                  <fusion-person-avatar
                    .dataSource=${person}
                    size="small"
                    trigger="none"
                  ></fusion-person-avatar>
                </td>`;
              case 'name':
                return html`
                  <td class="name">
                    <p>${person.name ?? person.applicationName ?? 'Unknown'}</p>
                    ${person.isExpired ? html`<p class="expired">Account expired</p>` : null}
                  </td>
                `;
              case 'type':
                return html`<td class="type">${person.accountType}</td>`;
              case 'email':
                return html`<td class="email">${person.mail}</td>`;
              case 'jobTitle':
                return html`<td class="jobTitle">
                  ${person.jobTitle === person.azureId ? '' : person.jobTitle}
                </td>`;
              case 'manager':
                return html`<td class="manager">
                  ${
                    person.managerAzureUniqueId
                      ? html`
                          <fusion-person-table-cell
                            size="small"
                            .azureId=${person.managerAzureUniqueId}
                            .subHeading=${(p: PersonInfo) => p.mail ?? ''}
                          ></fusion-person-table-cell>
                        `
                      : null
                  }
                </td>`;
              case 'remove':
                return html`<td class="remove">
                  <fusion-icon-button
                    @click=${() => this.controllers.selected.removePerson(person.azureId)}
                    icon="close"
                    size="x-small"
                    rounded
                    title="Remove person"
                  ></fusion-icon-button>
                </td>`;
              default:
                return html`<td class=${column}>${person[column]}</td>`;
            }
          })}
        </tr>
      `,
    );
  }

  renderViewMode(): TemplateResult {
    if (!this.displayToggle) {
      return html``;
    }

    const handler = (e: ViewModeChangeEvent) => {
      const { detail } = e;
      if (detail.display) {
        this.display = detail.display;
      }
      if (detail.tableColumns) {
        this.tableColumns = this.columnSet[detail.tableColumns];
      }
      if (detail.subtitle) {
        this.subtitle = detail.subtitle;
      }
    };

    return html`<fusion-people-view-mode @view-mode-change=${handler}></fusion-people-view-mode>`;
  }

  renderErrors(): TemplateResult {
    if (this.errors.length === 0) {
      return html``;
    }

    const removeError = (error: string) => {
      this.errors = this.errors.filter((e) => e !== error);
    };

    return html`<div id="errors">
      ${repeat(
        this.errors,
        (error: string) => error,
        (error: string) => html`
          <fusion-chip
            value=${error}
            size="small"
            variant="outlined"
            color="danger"
            removable
            @remove=${() => removeError(error)}
          ></fusion-chip>
        `,
      )}
    </div>`;
  }
}

export default PeopleBaseElement;
