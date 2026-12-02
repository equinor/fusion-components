import { TaskStatus } from '@lit/task';
import { type CSSResult, css, type HTMLTemplateResult, html, LitElement, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionSkeleton } from '../../lib/skeleton/fusion-skeleton.js';
import { theme } from '../../styles/theme.js';
import { PersonDetailTask } from './tasks.js';
import type { PersonDetails } from './types.js';

export const FUSION_PERSON_CARD_MANAGER_TAG = 'fusion-person-card-manager';
export const FUSION_PERSON_CARD_ADDITIONAL_INFO_TAG = 'fusion-person-card-additional-info';

export class FusionPersonCardManager extends LitElement {
  static override styles: CSSResult[] = [
    css`
      .root {
        display: flex;
        flex-flow: row;
        gap: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
        align-items: center;
      }
      section {
        display: flex;
        flex-flow: column;
      }
      .name {
        font-weight: ${unsafeCSS(theme.typography.paragraph.body_short_bold.getVariable('fontWeight'))};
        font-size: ${unsafeCSS(theme.typography.input.helper.getVariable('fontSize'))};
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .department {
        font-size: ${unsafeCSS(theme.typography.input.helper.getVariable('fontSize'))};
      }
    `,
  ];

  @property({ type: Object })
  public dataSource?: PersonDetails['manager'];

  override render(): HTMLTemplateResult {
    const { name, department, azureUniqueId } = this.dataSource ?? {};
    return html`<div class="root">
      <fusion-person-avatar resolveid=${azureUniqueId ?? ''} trigger="none" size="small"></fusion-person-avatar>
      <section>
        ${name ? html`<header title="${name}" class="name">${name}</header>` : null}
        ${department ? html`<span class="department">${department}</span>` : null}
      </section>
    </div>`;
  }
}

export class FusionPersonCardAdditionalInfo extends LitElement {
  @property({ type: String })
  public azureId?: string;

  tasks = {
    details: new PersonDetailTask(this),
  };

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  renderManager(): HTMLTemplateResult | undefined {
    const { value } = this.tasks.details;
    if (!value?.manager) {
      return undefined;
    }

    return html`
      <div class="info-item">
        <div class="info-item_heading">Reports to</div>
        <fusion-person-card-manager .dataSource=${value.manager}></fusion-person-card-manager>
      </div>
    `;
  }

  renderProjects(): HTMLTemplateResult | undefined {
    const { value } = this.tasks.details;
    if (!value?.positions) {
      return undefined;
    }

    const filterProjects = [...new Set(value.positions.map((p) => p.project.name))];
    if (filterProjects.length === 0) {
      return undefined;
    }

    return html`
      <div class="info-item">
        <div class="info-item_heading" title="Tasks the current person is allocated to">Tasks</div>
        <div class="person-card-projects__projects">
          ${filterProjects.map((p) => html`<div class="person-card-projects__project">${p}</div>`)}
        </div>
      </div>
    `;
  }

  renderPositions(): HTMLTemplateResult | undefined {
    const { value } = this.tasks.details;
    if (!value?.positions) {
      return undefined;
    }

    const filterPositions = [...new Set(value.positions.map((p) => p.name))];
    if (filterPositions.length === 0) {
      return undefined;
    }

    return html`
      <div class="info-item">
        <div
          class="info-item_heading"
          title="Unique list of generic task positions the person is allocated to"
        >
          Task positions
        </div>
        <div class="person-card-projects__projects">
          ${filterPositions.map((p) => html`<div class="person-card-projects__project">${p}</div>`)}
        </div>
      </div>
    `;
  }

  override render(): HTMLTemplateResult {
    if (this.tasks.details.status === TaskStatus.PENDING) {
      return html`<fusion-skeleton></fusion-skeleton>`;
    }

    if (this.tasks.details.status === TaskStatus.ERROR) {
      return html``;
    }

    return html`<div id="root">${this.renderManager()} ${this.renderProjects()} ${this.renderPositions()}</div>`;
  }
}

export function defineFusionPersonCardSubElements(): void {
  defineFusionSkeleton();
  if (
    typeof customElements !== 'undefined' &&
    !customElements.get(FUSION_PERSON_CARD_MANAGER_TAG)
  ) {
    customElements.define(FUSION_PERSON_CARD_MANAGER_TAG, FusionPersonCardManager);
  }
  if (
    typeof customElements !== 'undefined' &&
    !customElements.get(FUSION_PERSON_CARD_ADDITIONAL_INFO_TAG)
  ) {
    customElements.define(FUSION_PERSON_CARD_ADDITIONAL_INFO_TAG, FusionPersonCardAdditionalInfo);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_CARD_MANAGER_TAG]: FusionPersonCardManager;
    [FUSION_PERSON_CARD_ADDITIONAL_INFO_TAG]: FusionPersonCardAdditionalInfo;
  }
}
