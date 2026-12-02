import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionChip } from '../../lib/chip/fusion-chip.js';
import { defineFusionIconButton } from '../../lib/icon-button/fusion-icon-button.js';
import { defineFusionPersonAvatar } from '../person/fusion-person-avatar.js';
import { defineFusionPersonListItem } from '../person/fusion-person-list-item.js';
import { requestPersonResolver } from '../person/fusion-person-provider.js';
import type { PersonInfo, PersonResolver } from '../person/types.js';
import {
  DEFAULT_PEOPLE_TABLE_COLUMNS,
  type PeopleDisplayMode,
  type PeopleSelectionEventDetail,
  type PeopleTableColumn,
} from './types.js';

export const FUSION_PEOPLE_VIEWER_TAG = 'fusion-people-viewer';

/**
 * Displays a collection of people in either `list` or `table` layout with an
 * optional view-mode toggle and remove controls when `editable` is enabled.
 *
 * @element fusion-people-viewer
 * @fires selection-changed - Dispatched with `{ people: PersonInfo[] }` when a person is removed.
 */
export class FusionPeopleViewer extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
    }

    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--eds-spacing-vertical-xs);
    }

    .count {
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    .view-toggle {
      display: inline-flex;
      gap: var(--eds-spacing-horizontal-2xs);
    }

    .list {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-2xs);
    }

    .table-wrap {
      overflow-x: auto;
      border: 1px solid var(--eds-color-border-neutral-subtle);
      border-radius: var(--eds-spacing-border-radius-rounded);
      background-color: var(--eds-color-bg-neutral-surface);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.875rem;
    }

    th {
      text-align: left;
      padding: var(--eds-spacing-vertical-xs) var(--eds-spacing-horizontal-sm);
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--eds-color-text-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-canvas);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle);
    }

    td {
      padding: var(--eds-spacing-vertical-xs) var(--eds-spacing-horizontal-sm);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle);
      vertical-align: middle;
    }

    tr:last-child td {
      border-bottom: 0;
    }

    .empty {
      padding: var(--eds-spacing-vertical-md);
      font-size: 0.875rem;
      color: var(--eds-color-text-neutral-subtle);
      text-align: center;
      border: 1px dashed var(--eds-color-border-neutral-subtle);
      border-radius: var(--eds-spacing-border-radius-rounded);
    }
  `;

  @property({ attribute: false })
  people: PersonInfo[] = [];

  @property({ attribute: 'resolve-ids' })
  resolveIds: string[] | string = [];

  @property({ type: String, reflect: true })
  display: PeopleDisplayMode = 'list';

  @property({ type: Boolean, reflect: true, attribute: 'display-toggle' })
  displayToggle = false;

  @property({ type: Boolean, reflect: true })
  editable = false;

  @property({ attribute: false })
  tableColumns: PeopleTableColumn[] = DEFAULT_PEOPLE_TABLE_COLUMNS;

  @property({ type: String, attribute: 'no-result-title' })
  noResultTitle = 'No people selected';

  @property({ attribute: false })
  resolver?: PersonResolver;

  @state()
  private resolvedPeople: PersonInfo[] = [];

  private providerResolver?: PersonResolver;

  private get activeResolver(): PersonResolver | undefined {
    return this.resolver ?? this.providerResolver;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    requestPersonResolver(this, (resolved) => {
      this.providerResolver = resolved;
      void this.syncPeople();
    });
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('people') || changed.has('resolveIds') || changed.has('resolver')) {
      void this.syncPeople();
    }
  }

  private async syncPeople(): Promise<void> {
    if (this.people.length > 0) {
      this.resolvedPeople = [...this.people];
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
      this.resolvedPeople = [];
      return;
    }
    const resolver = this.activeResolver;
    if (!resolver) {
      return;
    }
    try {
      if (resolver.resolve) {
        const res = await resolver.resolve({ resolveIds: ids });
        this.resolvedPeople = res
          .filter((item) => item.success && item.account)
          .map((item) => item.account as PersonInfo);
      } else if (resolver.getInfo) {
        const loaded = await Promise.all(
          ids.map((id) => resolver.getInfo?.(id.includes('@') ? { upn: id } : { azureId: id })),
        );
        this.resolvedPeople = loaded.filter((p): p is PersonInfo => Boolean(p));
      }
    } catch {
      this.resolvedPeople = [];
    }
  }

  private handleRemove(azureId: string): void {
    const next = this.resolvedPeople.filter((person) => person.azureId !== azureId);
    this.resolvedPeople = next;
    this.people = next;
    this.dispatchEvent(
      new CustomEvent<PeopleSelectionEventDetail>('selection-changed', {
        detail: { people: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private renderCellValue(person: PersonInfo, column: PeopleTableColumn) {
    switch (column) {
      case 'avatar':
        return html`<fusion-person-avatar size="small" trigger="hover" .dataSource=${person} .resolver=${this.activeResolver}></fusion-person-avatar>`;
      case 'name':
        return person.name ?? person.upn ?? person.azureId;
      case 'azureId':
        return person.azureId;
      case 'type':
        return person.accountType
          ? html`<fusion-chip size="small" variant="outlined" value=${person.accountType}></fusion-chip>`
          : '';
      case 'email':
        return person.mail ?? person.upn ?? '';
      case 'mobilePhone':
        return person.mobilePhone ?? '';
      case 'jobTitle':
        return person.jobTitle ?? '';
      case 'department':
        return person.department ?? '';
      case 'manager':
        return person.managerAzureUniqueId ?? '';
      case 'remove':
        return html`
          <fusion-icon-button
            icon="close"
            size="small"
            aria-label="Remove ${person.name ?? 'person'}"
            @click=${() => this.handleRemove(person.azureId)}
          ></fusion-icon-button>
        `;
    }
  }

  private columnLabel(column: PeopleTableColumn): string {
    switch (column) {
      case 'avatar':
        return '';
      case 'name':
        return 'Name';
      case 'azureId':
        return 'Azure ID';
      case 'type':
        return 'Type';
      case 'email':
        return 'Email';
      case 'mobilePhone':
        return 'Phone';
      case 'jobTitle':
        return 'Job title';
      case 'department':
        return 'Department';
      case 'manager':
        return 'Manager';
      case 'remove':
        return '';
    }
  }

  override render() {
    const columns: PeopleTableColumn[] =
      this.editable && !this.tableColumns.includes('remove')
        ? [...this.tableColumns, 'remove']
        : this.tableColumns;

    return html`
      ${
        this.displayToggle
          ? html`
              <div class="toolbar">
                <span class="count">${this.resolvedPeople.length} people</span>
                <div class="view-toggle">
                  <fusion-icon-button
                    icon="list"
                    size="small"
                    color=${this.display === 'list' ? 'primary' : 'secondary'}
                    aria-label="List view"
                    @click=${() => {
                      this.display = 'list';
                    }}
                  ></fusion-icon-button>
                  <fusion-icon-button
                    icon="table_chart"
                    size="small"
                    color=${this.display === 'table' ? 'primary' : 'secondary'}
                    aria-label="Table view"
                    @click=${() => {
                      this.display = 'table';
                    }}
                  ></fusion-icon-button>
                </div>
              </div>
            `
          : nothing
      }
      ${
        this.resolvedPeople.length === 0
          ? html`<div class="empty">${this.noResultTitle}</div>`
          : this.display === 'table'
            ? html`
                <div class="table-wrap" part="table">
                  <table>
                    <thead>
                      <tr>
                        ${columns.map((col) => html`<th>${this.columnLabel(col)}</th>`)}
                      </tr>
                    </thead>
                    <tbody>
                      ${this.resolvedPeople.map(
                        (person) => html`
                          <tr>
                            ${columns.map((col) => html`<td>${this.renderCellValue(person, col)}</td>`)}
                          </tr>
                        `,
                      )}
                    </tbody>
                  </table>
                </div>
              `
            : html`
                <div class="list" part="list">
                  ${this.resolvedPeople.map(
                    (person) => html`
                      <fusion-person-list-item
                        .dataSource=${person}
                        .resolver=${this.activeResolver}
                      >
                        ${
                          this.editable
                            ? html`
                                <fusion-icon-button
                                  icon="close"
                                  size="small"
                                  aria-label="Remove ${person.name ?? 'person'}"
                                  @click=${() => this.handleRemove(person.azureId)}
                                ></fusion-icon-button>
                              `
                            : nothing
                        }
                      </fusion-person-list-item>
                    `,
                  )}
                </div>
              `
      }
    `;
  }
}

export function defineFusionPeopleViewer(): void {
  defineFusionChip();
  defineFusionIconButton();
  defineFusionPersonAvatar();
  defineFusionPersonListItem();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PEOPLE_VIEWER_TAG)) {
    customElements.define(FUSION_PEOPLE_VIEWER_TAG, FusionPeopleViewer);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_VIEWER_TAG]: FusionPeopleViewer;
  }
}
