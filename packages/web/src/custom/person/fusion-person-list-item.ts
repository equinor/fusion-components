import { type CSSResult, css, html, type TemplateResult, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionSkeleton } from '../../lib/skeleton/fusion-skeleton.js';
import { defineFusionSkeletonWrapper } from '../../lib/skeleton/fusion-skeleton-wrapper.js';
import { theme } from '../../styles/theme.js';
import { PersonBaseElement } from './base.js';
import { defineFusionPersonAvatar } from './fusion-person-avatar.js';
import { personStyle } from './style.css.js';
import type { PersonInfo, PersonItemSize } from './types.js';
import { mapResolveToPersonInfo } from './utils.js';

export const FUSION_PERSON_LIST_ITEM_TAG = 'fusion-person-list-item';

const listItemStyle: CSSResult = css`
  :host {
    --fwc-avatar-size: 2.5rem;
    --fwc-person-list-item-background: initial;
  }
  :host([size='small']) {
    --fwc-avatar-size: 2rem;
  }
  :host([size='large']) {
    --fwc-avatar-size: 3.5rem;
  }
  .person-list__avatar {
    display: flex;
  }
  .person-list__item {
    display: flex;
    justify-content: space-between;
    column-gap: ${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))};
    background-color: var(--fwc-person-list-item-background);
    border: 1px solid;
    border-color: ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
    padding: calc(
        ${unsafeCSS(theme.spacing.comfortable.medium_small.getVariable('padding'))} * var(--content-resize, 1)
      )
      calc(${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))} * var(--content-resize, 1));
    border-radius: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    transition: box-shadow 0.2s ease;
  }
  .person-list__item.person-list__item-clickable:hover {
    box-shadow: ${unsafeCSS(theme.elevation.raised.getVariable('shadow'))};
    background-color: ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
  }
  .person-list__item-clickable {
    cursor: pointer;
  }
  .person-list__about {
    display: flex;
    align-items: center;
    column-gap: ${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))};
  }
  .person-list__content {
    display: flex;
    flex-direction: column;
  }
  .person-list__heading {
    font-size: calc(${unsafeCSS(theme.typography.heading.h6.getVariable('fontSize'))} * var(--content-resize, 1));
    line-height: calc(${unsafeCSS(theme.typography.heading.h6.getVariable('lineHeight'))} * var(--content-resize, 1));
  }
  .person-list__sub-heading {
    font-size: calc(
      ${unsafeCSS(theme.typography.paragraph.caption.getVariable('fontSize'))} * var(--content-resize, 1)
    );
  }
  .person-list__sub-heading-expired {
    color: ${unsafeCSS(theme.colors.interactive.danger__text.getVariable('color'))};
  }
  .person-list__toolbar {
    display: flex;
    align-items: center;
    gap: ${unsafeCSS(theme.spacing.comfortable.x_small.getVariable('padding'))};
  }
`;

/**
 * Element for displaying a person list item row with avatar, name, department,
 * and optional trailing toolbar slot.
 *
 * @element fusion-person-list-item
 */
export class FusionPersonListItem extends PersonBaseElement {
  static override styles: CSSResult[] = [listItemStyle, personStyle];

  @property({ type: String, reflect: true })
  size: PersonItemSize = 'medium';

  @property({ type: Boolean, reflect: true })
  clickable = false;

  protected renderTitle(details: PersonInfo): TemplateResult {
    return html`${details.name ? html`<header class="person-list__heading">${details.name}</header>` : null}`;
  }

  private renderDepartment(details: PersonInfo): TemplateResult {
    if (details.isExpired) {
      return html`<div class="person-list__sub-heading person-list__sub-heading-expired">Account expired</div>`;
    }
    return html`
      <div class="person-list__sub-heading">
        ${details.department ?? details.applicationId ?? details.azureId ?? html`&nbsp;`}
      </div>
    `;
  }

  protected override render(): TemplateResult {
    if (!this.tasks) {
      return this.renderPending();
    }
    return html`
      <div class="person-list__item ${this.clickable ? 'person-list__item-clickable' : ''}">
        ${this.tasks.resolve.render({
          complete: (details) => {
            const firstDetail = details[0];
            const person = firstDetail ? mapResolveToPersonInfo(firstDetail) : this.dataSource;
            if (!person) {
              return this.renderPending();
            }
            return html`
              <div class="person-list__about">
                <div class="person-list__avatar">
                  <fusion-person-avatar .dataSource=${person} size="small"></fusion-person-avatar>
                </div>
                <div class="person-list__content">
                  ${this.renderTitle(person)} ${this.renderDepartment(person)}
                </div>
              </div>
              <slot class="person-list__toolbar"></slot>
            `;
          },
          pending: () => this.renderPending(),
          error: () =>
            html`<fusion-skeleton size="medium" variant="text" inactive></fusion-skeleton>`,
        })}
      </div>
    `;
  }

  protected renderPending(): TemplateResult {
    const iconSize = this.size === 'small' ? 'x-small' : 'small';
    return html`
      <div class="person-list__about">
        <div class="person-list__avatar">
          <fusion-skeleton
            class="person-list__avatar"
            size=${iconSize}
            variant="circle"
            icon="image"
          ></fusion-skeleton>
        </div>
        <div class="person-list__content">
          <fusion-skeleton-wrapper direction="vertical">
            <fusion-skeleton size="small" variant="text"></fusion-skeleton>
            <fusion-skeleton size="small" variant="text"></fusion-skeleton>
          </fusion-skeleton-wrapper>
        </div>
      </div>
      <div class="person-list__toolbar">
        <fusion-skeleton size="small" variant="circle"></fusion-skeleton>
      </div>
    `;
  }
}

export function defineFusionPersonListItem(): void {
  defineFusionSkeleton();
  defineFusionSkeletonWrapper();
  defineFusionPersonAvatar();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_LIST_ITEM_TAG)) {
    customElements.define(FUSION_PERSON_LIST_ITEM_TAG, FusionPersonListItem);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_LIST_ITEM_TAG]: FusionPersonListItem;
  }
}
