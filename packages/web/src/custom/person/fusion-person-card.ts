import { type CSSResult, css, html, type TemplateResult, unsafeCSS } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import { defineFusionIconButton } from '../../lib/icon-button/fusion-icon-button.js';
import { defineFusionSkeleton } from '../../lib/skeleton/fusion-skeleton.js';
import { defineFusionSkeletonWrapper } from '../../lib/skeleton/fusion-skeleton-wrapper.js';
import { theme } from '../../styles/theme.js';
import { PersonBaseElement } from './base.js';
import { delveIcon } from './delve.svg.js';
import { entraIcon } from './entra.svg.js';
import { defineFusionPersonCardSubElements } from './fusion-person-card-subelements.js';
import { personStyle } from './style.css.js';
import type { PersonInfo, PersonItemSize } from './types.js';
import { mapResolveToPersonInfo } from './utils.js';

export const FUSION_PERSON_CARD_TAG = 'fusion-person-card';

const styleSizes = css`
  :host .person-card__section {
    min-width: 250px;
  }
  :host .person-card__content {
    font-size: 1rem;
    --fwc-avatar-size: 2.5em;
  }
  :host([size='small']) .person-card__section {
    min-width: 200px;
  }
  :host([size='small']) .person-card__content {
    font-size: 0.85rem;
    --fwc-avatar-size: 2rem;
  }
  :host([size='large']) .person-card__content {
    font-size: 1.25rem;
  }
`;

const cardStyle: CSSResult = css`
  :host {
    display: inline-flex;
    text-align: left;
    --x-small-size-space: calc(
      ${unsafeCSS(theme.spacing.comfortable.x_small.getVariable('padding'))} * var(--content-resize, 1)
    );
    --small-size-space: calc(
      ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))} * var(--content-resize, 1)
    );
    --medium-size-space: calc(
      ${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))} * var(--content-resize, 1)
    );
  }

  .person-card__section {
    display: flex;
    flex-direction: column;
    border: 1px solid;
    border-color: ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
    border-radius: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    min-width: 200px;
    background-color: ${unsafeCSS(theme.colors.ui.background__default.getVariable('color'))};
  }
  .person-card__section.shadow {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.25);
  }

  .person-card__heading {
    display: flex;
    align-items: center;
    column-gap: var(--small-size-space);
    padding: var(--small-size-space);
    padding-bottom: calc(var(--small-size-space) * 0.5);
  }
  .person-card__iconbar {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: var(--medium-size-space);
    padding: calc(var(--small-size-space) * 0.5) var(--small-size-space);
    border-bottom: 1px solid;
    border-color: ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
    font-size: calc(${unsafeCSS(theme.typography.paragraph.meta.getVariable('fontSize'))} * var(--content-resize, 1));
  }
  .person-card__iconbar a {
    color: ${unsafeCSS(theme.colors.interactive.primary__hover.getVariable('color'))};
    text-decoration: none;
    display: inline-flex;
    align-items: center;
  }
  .person-card__iconbar a:hover {
    color: ${unsafeCSS(theme.colors.interactive.primary__resting.getVariable('color'))};
  }
  .person-card__iconbar a.disabled {
    pointer-events: none;
    opacity: 0.5;
  }
  .person-card__content {
    overflow-y: scroll;
    display: flex;
    flex-direction: column;
  }
  .person-card__header {
    flex: 1;
    overflow: hidden;
  }
  .person-card__name {
    display: -webkit-box;
    font-weight: ${unsafeCSS(theme.typography.paragraph.body_short_bold.getVariable('fontWeight'))};
    font-size: calc(0.9em * var(--content-resize, 1));
  }
  .person-card__department,
  .person-card__expired,
  .person-card__jobtitle {
    font-size: calc(0.66rem * var(--content-resize, 1));
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    line-height: 1.2;
  }
  .person-card__expired {
    color: ${unsafeCSS(theme.colors.interactive.danger__text.getVariable('color'))};
  }
  .info-item {
    display: flex;
    flex-flow: column;
    margin: 0 var(--medium-size-space);
    padding: var(--small-size-space) 0;
    border-top: 1px solid;
    border-color: ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
  }
  .info-item:first-child {
    border-top: none;
  }
  .info-item_heading {
    font-size: calc(${unsafeCSS(theme.typography.input.label.getVariable('fontSize'))} * var(--content-resize, 1));
    font-weight: ${unsafeCSS(theme.typography.input.label.getVariable('fontWeight'))};
  }
  .info-item_items {
    display: flex;
    flex-direction: column;
    gap: 0.2em;
    margin-top: var(--small-size-space);
  }

  .person-card-info__link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    column-gap: calc(var(--small-size-space) * 0.5);
    font-size: calc(0.66rem * var(--content-resize, 1));
  }
  .person-card-info__link:hover {
    background-color: ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
  }
  .person-card-info__icon {
    font-size: calc(
      ${unsafeCSS(theme.typography.input.helper.getVariable('fontSize'))} * 0.9 * var(--content-resize, 1)
    );
  }
  .person-card-info__text {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin: 0;
  }
  .person-card-info__show_more {
    font-size: calc(${unsafeCSS(theme.typography.input.helper.getVariable('fontSize'))} * var(--content-resize, 1));
  }
  .person-card-projects__projects {
    display: flex;
    flex-wrap: wrap;
    gap: var(--small-size-space);
  }
  .person-card-projects__project {
    font-size: calc(${unsafeCSS(theme.typography.input.helper.getVariable('fontSize'))} * var(--content-resize, 1));
    padding: 2px 6px;
    border: 1px solid;
    border-color: ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
    border-radius: 4px;
  }
  .copyable-text {
    position: relative;
  }
  .copyable-text .copyable-text__text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    margin: 0;
    width: 100%;
  }
  .copyable-text .copyable-text__actions {
    display: none;
    position: absolute;
    right: 0;
    top: -0.1em;
    z-index: 1;
  }
  .copyable-text:hover .copyable-text__actions {
    display: flex;
  }
  .copyable-text .copyable-text__button {
    border: none;
    outline: none;
    background: ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
    cursor: pointer;
    font-size: 0.55rem;
    padding: 0.5em;
    border-radius: 100%;
  }
  .copyable-text .copyable-text__button fusion-icon {
    position: relative;
    top: 0.2em;
  }
  .copyable-text .copyable-text__button:hover,
  .copyable-text .copyable-text__button:focus {
    background: ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
  }
`;

/**
 * Element for displaying a person's card with avatar, icon bar (profile, email,
 * Teams chat/call, Delve), copyable contact fields, expandable Entra/UPN/employee
 * metadata, manager, and project/task allocations.
 *
 * @element fusion-person-card
 */
export class FusionPersonCard extends PersonBaseElement {
  static override styles: CSSResult[] = [personStyle, styleSizes, cardStyle];

  @property({ type: Boolean })
  public shadow = true;

  @property({ type: String, reflect: true })
  size: PersonItemSize = 'medium';

  @property({ type: Number, reflect: true })
  maxWidth = 250;

  @property({ type: Number, reflect: true })
  contentHeight = 150;

  @state()
  showExtraContactInfo = false;

  createApplicationEntraLink(applicationId: string): string {
    return `https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationMenuBlade/~/Overview/appId/${applicationId}`;
  }

  createManagedIdentityEntraLink(azureId: string, applicationId: string): string {
    return [
      'https://portal.azure.com/#view/Microsoft_AAD_IAM/ManagedAppMenuBlade/~/Overview',
      `objectId/${azureId}`,
      `appId/${applicationId}`,
    ].join('/');
  }

  protected renderIconBar(details: PersonInfo): TemplateResult {
    const generateLink = (props: {
      title: string;
      href: string;
      icon: string;
      hasValue: boolean;
      blank?: boolean;
    }): TemplateResult => {
      const { title, href, icon, hasValue, blank } = props;
      const iconElement =
        icon === 'delveIcon'
          ? html`<fusion-icon>${delveIcon}</fusion-icon>`
          : html`<fusion-icon icon=${icon}></fusion-icon>`;

      if (!hasValue) {
        return html`
          <a
            title=${title}
            href=${href}
            @click=${(e: MouseEvent) => e.preventDefault()}
            class="disabled"
          >
            ${iconElement}
          </a>
        `;
      }
      return html`
        <a title=${title} href=${href} target=${blank ? '_blank' : '_self'}>${iconElement}</a>
      `;
    };

    if (details.applicationId) {
      const href =
        details.servicePrincipalType === 'Application'
          ? this.createApplicationEntraLink(details.applicationId)
          : this.createManagedIdentityEntraLink(details.azureId, details.applicationId);

      return html`
        <slot name="icon-bar">
          ${generateLink({
            title: 'Open application in azure portal',
            href,
            icon: 'home',
            hasValue: Boolean(details.applicationId),
            blank: true,
          })}
        </slot>
      `;
    }

    return html`
      <slot name="icon-bar">
        ${generateLink({
          title: 'Open profile',
          href: `/apps/people-search/person?user=${details.azureId}`,
          icon: 'home',
          hasValue: Boolean(details.azureId),
          blank: true,
        })}
        ${generateLink({
          title: `Email: ${details.mail ?? ''}`,
          href: `mailto:${details.mail ?? ''}`,
          icon: 'email',
          hasValue: Boolean(details.mail),
        })}
        ${generateLink({
          title: 'Chat in Teams',
          href: `https://teams.microsoft.com/l/chat/0/0?users=${details.mail ?? ''}`,
          icon: 'comment_chat',
          hasValue: Boolean(details.mail),
        })}
        ${generateLink({
          title: 'Call in Teams',
          href: `https://teams.microsoft.com/l/call/0/0?users=${details.mail ?? ''}`,
          icon: 'call',
          hasValue: Boolean(details.mail),
        })}
        ${generateLink({
          title: 'Delve',
          href: `https://eur.delve.office.com/?v=work&u=${details.azureId}`,
          icon: 'delveIcon',
          hasValue: Boolean(details.azureId),
        })}
      </slot>
    `;
  }

  protected copyToClipboard = (textToCopy: string | undefined): void => {
    if (textToCopy && typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(textToCopy);
    }
  };

  renderCopyToClipboardIcon(value: string, title: string): TemplateResult {
    return html`
      <button
        class="copyable-text__button"
        @click=${() => this.copyToClipboard(value)}
        title=${title}
      >
        <fusion-icon icon="copy"></fusion-icon>
      </button>
    `;
  }

  renderCopyableContact(value: string, href: string, icon: string, title: string): TemplateResult {
    return html`
      <div class="person-card-info__link copyable-text" title=${title}>
        ${
          icon === 'entraIcon'
            ? html`<fusion-icon class="person-card-info__icon">${entraIcon}</fusion-icon>`
            : html`<fusion-icon class="person-card-info__icon" icon=${icon}></fusion-icon>`
        }
        ${
          href
            ? html`
                <a class="person-card-info__text" href=${href}>${value}</a>
                <div class="copyable-text__actions">
                  ${this.renderCopyToClipboardIcon(value, 'Copy to clipboard')}
                </div>
              `
            : html`
                <p class="person-card-info__text">${value}</p>
                <div class="copyable-text__actions">
                  ${this.renderCopyToClipboardIcon(value, 'Copy to clipboard')}
                </div>
              `
        }
      </div>
    `;
  }

  protected renderMobile(mobilePhone: string | undefined): TemplateResult {
    if (!mobilePhone) {
      return html``;
    }
    return this.renderCopyableContact(
      mobilePhone,
      `callto:${mobilePhone}`,
      'phone',
      'Mobile Phone Number',
    );
  }

  protected renderEmail(details: PersonInfo): TemplateResult {
    if (!details.mail) {
      if (details.applicationId) {
        return html``;
      }
      return this.renderCopyableContact(
        'No user email',
        '',
        'email',
        'The user does not have an email address',
      );
    }
    return this.renderCopyableContact(
      details.mail,
      `mailto:${details.mail}`,
      'email',
      'Email address',
    );
  }

  protected renderAzureId(details: PersonInfo): TemplateResult {
    const title = details.applicationId
      ? 'This is the unique ID of the service principal object associated with this application.'
      : 'Azure ID';
    const href = details.applicationId
      ? details.servicePrincipalType === 'Application'
        ? this.createApplicationEntraLink(details.applicationId)
        : this.createManagedIdentityEntraLink(details.azureId, details.applicationId)
      : `/apps/people-search/person?user=${details.azureId}`;

    return html`
      <div class="person-card-info__link copyable-text" title=${title}>
        <fusion-icon class="person-card-info__icon">${entraIcon}</fusion-icon>
        <p class="person-card-info__text">${details.azureId}</p>
        <div class="copyable-text__actions">
          ${this.renderCopyToClipboardIcon(details.azureId, 'Copy to clipboard')}
          <button
            class="copyable-text__button"
            @click=${(e: MouseEvent) => {
              e.preventDefault();
              window.open(href, '_blank');
            }}
            title="Open in ${details.applicationId ? 'Azure Portal' : 'People Search'}"
          >
            <fusion-icon icon="external_link"></fusion-icon>
          </button>
        </div>
      </div>
    `;
  }

  protected renderApplicationId(details: PersonInfo): TemplateResult {
    if (!details.applicationId) {
      return html``;
    }
    const href =
      details.servicePrincipalType === 'Application'
        ? this.createApplicationEntraLink(details.applicationId)
        : this.createManagedIdentityEntraLink(details.azureId, details.applicationId);

    return html`
      <div class="person-card-info__link copyable-text" title="Application ID">
        <fusion-icon class="person-card-info__icon" icon="apps"></fusion-icon>
        <p class="person-card-info__text">${details.applicationId}</p>
        <div class="copyable-text__actions">
          ${this.renderCopyToClipboardIcon(details.applicationId, 'Copy to clipboard')}
          <button
            class="copyable-text__button"
            @click=${(e: MouseEvent) => {
              e.preventDefault();
              window.open(href, '_blank');
            }}
            title="Open in Azure Portal"
          >
            <fusion-icon icon="external_link"></fusion-icon>
          </button>
        </div>
      </div>
    `;
  }

  protected renderUpn(upn: string | undefined): TemplateResult {
    if (!upn) {
      return html``;
    }
    return this.renderCopyableContact(
      upn,
      '',
      'person',
      'User Principal Name - Username that looks like an email (but might not receive emails).',
    );
  }

  protected renderEmployeeNumber(employeeNumber: string | undefined): TemplateResult {
    if (!employeeNumber) {
      return html``;
    }
    return this.renderCopyableContact(employeeNumber, '', 'assignment_user', 'Employee Number');
  }

  protected renderContact(details: PersonInfo): TemplateResult {
    const { mobilePhone, upn, employeeNumber } = details;
    return html`
      <div class="info-item">
        <div class="info-item_heading">Contact</div>
        <div class="info-item_items">
          ${this.renderMobile(mobilePhone)} ${this.renderEmail(details)}
          ${
            details.applicationId || this.showExtraContactInfo
              ? html`
                  ${this.renderAzureId(details)} ${this.renderApplicationId(details)}
                  ${this.renderUpn(upn)} ${this.renderEmployeeNumber(employeeNumber)}
                `
              : html``
          }
          ${
            !details.applicationId
              ? html`
                  <a
                    class="person-card-info__show_more"
                    href="#"
                    @click=${(e: Event) => {
                      e.preventDefault();
                      this.showExtraContactInfo = !this.showExtraContactInfo;
                    }}
                  >
                    Show ${this.showExtraContactInfo ? 'less' : 'more'}
                  </a>
                `
              : html``
          }
        </div>
      </div>
    `;
  }

  protected renderPersonName(details: PersonInfo): TemplateResult {
    const name = details.name || details.applicationName || 'No name available';
    return html`
      <header title="Person name" class="person-card__name copyable-text">
        <p class="copyable-text__text">${name}</p>
        <div class="copyable-text__actions">
          ${this.renderCopyToClipboardIcon(name, 'Copy name')}
        </div>
      </header>
    `;
  }

  protected renderPersonDepartments(details: PersonInfo): TemplateResult {
    if (details.isExpired) {
      return html`<div class="person-card__expired">Account Expired</div>`;
    }
    return html`
      ${
        details.department
          ? html`<div class="person-card__department" title="Department">${details.department}</div>`
          : null
      }
      ${
        details.accountLabel
          ? html`<div class="person-card__jobtitle" title="Job Title">${details.accountLabel}</div>`
          : details.jobTitle
            ? html`<div class="person-card__jobtitle" title="Job Title">${details.jobTitle}</div>`
            : null
      }
      ${
        details.applicationId
          ? html`<div class="person-card__jobtitle" title="Account type">${details.accountType}</div>`
          : null
      }
    `;
  }

  protected renderPending(): TemplateResult {
    return html`
      <div class="person-card__heading">
        <fusion-skeleton-wrapper direction="horizontal">
          <fusion-skeleton size=${this.size} variant="circle" icon="image"></fusion-skeleton>
          <fusion-skeleton-wrapper direction="vertical">
            <fusion-skeleton size="small" variant="text"></fusion-skeleton>
            <fusion-skeleton size="small" variant="text"></fusion-skeleton>
          </fusion-skeleton-wrapper>
        </fusion-skeleton-wrapper>
      </div>
      <div class="person-card__content">
        <div class="info-item_heading">
          <fusion-skeleton-wrapper direction="vertical">
            <fusion-skeleton size="small" variant="text"></fusion-skeleton>
            <fusion-skeleton size="small" variant="text"></fusion-skeleton>
            <fusion-skeleton size="small" variant="text"></fusion-skeleton>
            <fusion-skeleton size="small" variant="text"></fusion-skeleton>
          </fusion-skeleton-wrapper>
        </div>
      </div>
    `;
  }

  protected override render(): TemplateResult {
    if (!this.tasks) {
      return this.renderPending();
    }
    const avatarSize =
      this.size === 'small' ? 'x-small' : this.size === 'large' ? 'medium' : 'small';

    return html`
      <div id="root">
        ${this.tasks.resolve.render({
          complete: (details) => {
            const firstDetail = details[0];
            const person = firstDetail ? mapResolveToPersonInfo(firstDetail) : this.dataSource;
            if (!person) {
              return this.renderPending();
            }
            return html`
              <div
                class="person-card__section ${this.shadow ? 'shadow' : ''}"
                style="max-width:${this.maxWidth}px; max-height:${this.maxWidth}px"
              >
                <div class="person-card__heading">
                  <div class="fwc-person-avatar">
                    <slot name="avatar">
                      <fusion-person-avatar
                        size=${avatarSize}
                        .dataSource=${person}
                        trigger="none"
                      ></fusion-person-avatar>
                    </slot>
                  </div>
                  <div class="person-card__header">
                    ${this.renderPersonName(person)} ${this.renderPersonDepartments(person)}
                  </div>
                </div>
                <div class="person-card__iconbar">${this.renderIconBar(person)}</div>
                <div class="person-card__content">
                  ${this.renderContact(person)}
                  ${
                    !person.applicationId && person.azureId
                      ? html`
                          <fusion-person-card-additional-info
                            azureid=${person.azureId}
                          ></fusion-person-card-additional-info>
                        `
                      : null
                  }
                </div>
              </div>
            `;
          },
          pending: () => html`${this.renderPending()}`,
          error: () => html`${this.renderPending()}`,
        })}
      </div>
    `;
  }
}

export function defineFusionPersonCard(): void {
  defineFusionIcon();
  defineFusionIconButton();
  defineFusionSkeleton();
  defineFusionSkeletonWrapper();
  defineFusionPersonCardSubElements();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_CARD_TAG)) {
    customElements.define(FUSION_PERSON_CARD_TAG, FusionPersonCard);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_CARD_TAG]: FusionPersonCard;
  }
}
