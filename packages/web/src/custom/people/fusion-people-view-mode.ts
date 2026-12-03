import { ContextConsumer } from '@lit/context';
import {
  type CSSResult,
  css,
  html,
  LitElement,
  type PropertyValues,
  type TemplateResult,
  unsafeCSS,
} from 'lit';
import { state } from 'lit/decorators.js';
import { defineFusionIconButton } from '../../lib/icon-button/fusion-icon-button.js';
import { theme } from '../../styles/theme.js';
import { ClickOutsideController } from './click-outside-controller.js';
import { pickerContext } from './context.js';
import type { PeopleProps } from './types.js';

export const FUSION_PEOPLE_VIEW_MODE_TAG = 'fusion-people-view-mode';

type ColumnSet = 'default' | 'full';

export type ViewModeChangeDetail = {
  display?: PeopleProps['display'];
  tableColumns?: ColumnSet;
  subtitle?: PeopleProps['subtitle'];
};

export class ViewModeChangeEvent extends CustomEvent<ViewModeChangeDetail> {
  static readonly eventName = 'view-mode-change';
  constructor(detail: ViewModeChangeDetail) {
    super(ViewModeChangeEvent.eventName, {
      detail,
      bubbles: true,
      composed: true,
    });
  }
}

export const tableViewStyles: CSSResult = css`
  :host {
    display: block;
    --fwc-view-mode-position: 30px;
  }
  #view-mode {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    margin-bottom: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
  }
  #view-mode p {
    margin: 0;
    font-size: ${unsafeCSS(theme.typography.paragraph.meta.getVariable('fontSize'))};
  }
  #view-settings {
    position: absolute;
    top: var(--fwc-view-mode-position);
    right: 0;
    background: ${unsafeCSS(theme.colors.ui.background__default.getVariable('color'))};
    border: 1px solid ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
    padding: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    border-radius: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    z-index: 10000;
    display: none;
  }
  #view-settings.open {
    display: block;
  }
  .view-settings-options > label {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 0.25rem;
    margin: 0.5rem 0;
  }
  .view-settings-options > label input {
    margin: 0;
  }
  .view-settings-options > label p {
    margin: 0;
  }
`;

export class FusionPeopleViewMode extends LitElement {
  static override styles: CSSResult[] = [tableViewStyles];

  private _context = new ContextConsumer(this, { context: pickerContext, subscribe: true });
  private _clickOutside = new ClickOutsideController(this);

  @state()
  viewSettingsOpen = false;

  @state()
  columnSet: ColumnSet = 'default';

  close(): void {
    this.viewSettingsOpen = false;
  }

  protected override updated(changes: PropertyValues): void {
    if (changes.has('viewSettingsOpen') && this.viewSettingsOpen) {
      this._clickOutside.addClickOutsideListener();
    }

    if (changes.has('columnSet') && changes.get('columnSet') !== undefined) {
      this.dispatchViewModeChange({ tableColumns: this.columnSet });
    }
  }

  protected dispatchViewModeChange(detail: ViewModeChangeDetail): void {
    this.dispatchEvent(new ViewModeChangeEvent(detail));
  }

  protected renderSettings(): TemplateResult {
    if (this._context.value?.display === 'list') {
      return html`
        <p>Select Subtitle field</p>
        <div class="view-settings-options">
          <label>
            <input
              type="radio"
              name="subtitle"
              value="jobTitle"
              ?checked=${this._context.value?.subtitle === 'jobTitle'}
              @change=${() => this.dispatchViewModeChange({ subtitle: 'jobTitle' })}
            />
            <p>JobTitle</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="department"
              ?checked=${this._context.value?.subtitle === 'department'}
              @change=${() => this.dispatchViewModeChange({ subtitle: 'department' })}
            />
            <p>Department</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="email"
              ?checked=${this._context.value?.subtitle === 'mail'}
              @change=${() => this.dispatchViewModeChange({ subtitle: 'mail' })}
            />
            <p>Email</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="mobilePhone"
              ?checked=${this._context.value?.subtitle === 'mobilePhone'}
              @change=${() => this.dispatchViewModeChange({ subtitle: 'mobilePhone' })}
            />
            <p>MobilePhone</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="accountType"
              ?checked=${this._context.value?.subtitle === 'accountType'}
              @change=${() => this.dispatchViewModeChange({ subtitle: 'accountType' })}
            />
            <p>AccountType</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="employeeNumber"
              ?checked=${this._context.value?.subtitle === 'employeeNumber'}
              @change=${() => this.dispatchViewModeChange({ subtitle: 'employeeNumber' })}
            />
            <p>EmployeeNumber</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="azureId"
              ?checked=${this._context.value?.subtitle === 'azureId'}
              @change=${() => this.dispatchViewModeChange({ subtitle: 'azureId' })}
            />
            <p>AzureId</p>
          </label>
        </div>
      `;
    }

    return html`
      <p>Select Table view mode</p>
      <div class="view-settings-options">
        <label>
          <input
            type="radio"
            name="tableviewmode"
            value="default"
            ?checked=${this.columnSet === 'default'}
            @change=${() => {
              this.columnSet = 'default';
            }}
          />
          <p>Default table</p>
        </label>
        <label>
          <input
            type="radio"
            name="tableviewmode"
            value="full"
            ?checked=${this.columnSet === 'full'}
            @change=${() => {
              this.columnSet = 'full';
            }}
          />
          <p>Full table</p>
        </label>
      </div>
    `;
  }

  override render(): TemplateResult {
    const count = this._context.value?.selected?.selectedPeople.size ?? 0;
    const viewingSinglePlural = count === 1 ? 'person' : 'people';

    return html`
      <div id="view-mode">
        <p>Viewing ${count} ${viewingSinglePlural}</p>
        <fusion-icon-button
          color=${this._context.value?.display === 'list' ? 'success' : 'primary'}
          icon="list"
          size="x-small"
          title="List view"
          label="List view"
          @click=${() => this.dispatchViewModeChange({ display: 'list' })}
        ></fusion-icon-button>
        <fusion-icon-button
          @click=${() => this.dispatchViewModeChange({ display: 'table' })}
          color=${this._context.value?.display === 'table' ? 'success' : 'primary'}
          icon="view_week"
          size="x-small"
          title="Table view"
          label="Table view"
        ></fusion-icon-button>
        <fusion-icon-button
          @click=${() => {
            this.viewSettingsOpen = !this.viewSettingsOpen;
          }}
          color=${this.viewSettingsOpen ? 'success' : 'primary'}
          icon="settings"
          size="x-small"
          title="Setting view options"
          label="Setting view options"
        ></fusion-icon-button>
        <div id="view-settings" class=${this.viewSettingsOpen ? 'open' : 'closed'}>
          ${this.renderSettings()}
        </div>
      </div>
    `;
  }
}

export function defineFusionPeopleViewMode(): void {
  defineFusionIconButton();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PEOPLE_VIEW_MODE_TAG)) {
    customElements.define(FUSION_PEOPLE_VIEW_MODE_TAG, FusionPeopleViewMode);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_VIEW_MODE_TAG]: FusionPeopleViewMode;
  }
}
