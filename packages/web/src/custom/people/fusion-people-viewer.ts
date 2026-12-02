import { type CSSResult, css, html, type TemplateResult, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { theme } from '../../styles/theme.js';
import { PeopleBaseElement, peopleBaseStyle } from './fusion-people-base.js';
import { defineFusionPeoplePill } from './fusion-people-pill.js';
import type { PeopleViewerElementProps } from './types.js';
import { booleanishConverter } from './utils.js';

export const FUSION_PEOPLE_VIEWER_TAG = 'fusion-people-viewer';

export const peopleViewerStyle: CSSResult = css`
  #pills {
    display: flex;
    flex-flow: row wrap;
    gap: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
  }
`;

/**
 * Displays a collection of people as interactive pills (`list` mode) or a
 * sortable table (`table` mode), with optional view-mode toggle and editing.
 *
 * @element fusion-people-viewer
 * @fires selection-changed - Dispatched with `PersonInfo[]` when a person is removed.
 * @fires person-removed - Dispatched with `PersonInfo` when a person is removed.
 */
export class FusionPeopleViewer extends PeopleBaseElement implements PeopleViewerElementProps {
  static override styles: CSSResult[] = [peopleBaseStyle, peopleViewerStyle];

  @property({ type: Boolean, converter: booleanishConverter })
  override editable = false;

  override connectedCallback(): void {
    super.connectedCallback();
    defineFusionPeoplePill();
  }

  removePerson(azureId: string): void {
    this.controllers.selected.removePerson(azureId);
  }

  renderPills() {
    if (this.controllers.selected.selectedPeople.size > 0) {
      return repeat(
        this.controllers.selected.selectedPeople.values(),
        (person) => person.azureId,
        (person) => html`<fusion-people-pill .dataSource=${person}></fusion-people-pill>`,
      );
    }

    return html`<p>No people provided</p>`;
  }

  renderContentMode(): TemplateResult {
    if (this.display === 'list') {
      return html`<div id="pills">${this.renderPills()}</div>`;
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
            ${this.renderTableRows()}
          </tbody>
        </table>
      </div>
    `;
  }

  override render(): TemplateResult {
    return html`
      <div id="root">${this.renderViewMode()} ${this.renderContentMode()} ${this.renderErrors()}</div>
    `;
  }
}

export function defineFusionPeopleViewer(): void {
  defineFusionPeoplePill();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PEOPLE_VIEWER_TAG)) {
    customElements.define(FUSION_PEOPLE_VIEWER_TAG, FusionPeopleViewer);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_VIEWER_TAG]: FusionPeopleViewer;
  }
}
