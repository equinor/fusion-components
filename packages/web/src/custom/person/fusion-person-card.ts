import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionChip } from '../../lib/chip/fusion-chip.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import { defineFusionSkeleton } from '../../lib/skeleton/fusion-skeleton.js';
import { requestPersonResolver } from './fusion-person-provider.js';
import {
  getAccountTypeBorderToken,
  getPersonInitials,
  type PersonDetails,
  type PersonItemSize,
  type PersonResolver,
} from './types.js';

export const FUSION_PERSON_CARD_TAG = 'fusion-person-card';

/**
 * Displays rich person profile details (avatar, role, department, contact info,
 * manager, and positions) using EDS v2 tokens and `PersonResolver`.
 *
 * @element fusion-person-card
 */
export class FusionPersonCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      max-width: 24rem;
    }

    .card {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-sm);
      padding: var(--eds-spacing-vertical-md) var(--eds-spacing-horizontal-md);
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 1px solid var(--eds-color-border-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-surface);
      box-sizing: border-box;
    }

    :host([shadow]) .card {
      box-shadow: var(--eds-elevation-high);
    }

    :host([size='small']) .card {
      padding: var(--eds-spacing-vertical-sm) var(--eds-spacing-horizontal-sm);
      gap: var(--eds-spacing-vertical-xs);
    }

    .header {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm);
    }

    .avatar {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 3rem;
      height: 3rem;
      border-radius: var(--eds-spacing-border-radius-pill);
      border: 2px solid var(--_account-border, var(--eds-color-border-accent-strong));
      background-color: var(--eds-color-bg-accent-fill-muted-default);
      color: var(--eds-color-text-accent-strong);
      font-weight: 600;
      font-size: 0.9375rem;
      overflow: hidden;
      flex: 0 0 auto;
    }

    :host([size='small']) .avatar {
      width: 2.25rem;
      height: 2.25rem;
      font-size: 0.8125rem;
    }

    :host([size='large']) .avatar {
      width: 3.75rem;
      height: 3.75rem;
      font-size: 1.125rem;
    }

    .avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .identity {
      min-width: 0;
      flex: 1 1 auto;
    }

    .name {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong);
    }

    .subtitle {
      margin: 2px 0 0;
      font-size: 0.8125rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    .meta-list {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-2xs);
      font-size: 0.8125rem;
      color: var(--eds-color-text-neutral-subtle);
      border-top: 1px solid var(--eds-color-border-neutral-subtle);
      padding-top: var(--eds-spacing-vertical-xs);
    }

    .meta-row {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
    }

    .meta-row a {
      color: var(--eds-color-text-accent-strong);
      text-decoration: none;
    }

    .meta-row a:hover {
      text-decoration: underline;
    }

    .section-title {
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--eds-color-text-neutral-subtle);
      margin-top: var(--eds-spacing-vertical-2xs);
    }

    .positions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--eds-spacing-horizontal-2xs);
    }
  `;

  @property({ type: String, attribute: 'azure-id' })
  azureId?: string;

  @property({ type: String })
  upn?: string;

  @property({ type: String, attribute: 'resolve-id' })
  resolveId?: string;

  @property({ type: String, reflect: true })
  size: PersonItemSize = 'medium';

  @property({ type: Boolean, reflect: true })
  shadow = false;

  @property({ attribute: false })
  dataSource?: PersonDetails;

  @property({ attribute: false })
  resolver?: PersonResolver;

  @state()
  private person?: PersonDetails;

  @state()
  private photoSrc?: string;

  @state()
  private loading = false;

  private providerResolver?: PersonResolver;

  override connectedCallback(): void {
    super.connectedCallback();
    requestPersonResolver(this, (resolved) => {
      this.providerResolver = resolved;
      void this.loadPerson();
    });
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (
      changed.has('dataSource') ||
      changed.has('azureId') ||
      changed.has('upn') ||
      changed.has('resolveId') ||
      changed.has('resolver')
    ) {
      void this.loadPerson();
    }
  }

  private async loadPerson(): Promise<void> {
    if (this.dataSource) {
      this.person = this.dataSource;
      this.photoSrc = this.dataSource.avatarUrl;
      this.loading = false;
      return;
    }
    const activeResolver = this.resolver ?? this.providerResolver;
    const id = this.azureId ?? this.resolveId;
    if (!activeResolver || (!id && !this.upn)) {
      return;
    }
    this.loading = true;
    try {
      const lookup = id ? { azureId: id, upn: this.upn } : { upn: this.upn as string };
      let info: PersonDetails | undefined;
      if (this.resolveId && activeResolver.resolve) {
        const res = await activeResolver.resolve({ resolveIds: [this.resolveId] });
        info = res[0]?.account;
      } else if (activeResolver.getDetails) {
        info = await activeResolver.getDetails(lookup);
      } else if (activeResolver.getInfo) {
        info = await activeResolver.getInfo(lookup);
      }
      this.person = info;
      if (info?.avatarUrl) {
        this.photoSrc = info.avatarUrl;
      } else if (activeResolver.getPhoto) {
        this.photoSrc = await activeResolver.getPhoto(lookup);
      }
    } catch {
      this.person = undefined;
    } finally {
      this.loading = false;
    }
  }

  override render() {
    if (this.loading && !this.person) {
      return html`
        <div class="card" part="card">
          <div class="header">
            <fusion-skeleton variant="circle" size="medium"></fusion-skeleton>
            <div class="identity">
              <fusion-skeleton variant="text" size="medium"></fusion-skeleton>
              <fusion-skeleton variant="text" size="small"></fusion-skeleton>
            </div>
          </div>
        </div>
      `;
    }

    const person = this.person;
    if (!person) {
      return html`<div class="card" part="card"><span class="subtitle">Unknown person</span></div>`;
    }

    const borderColor = getAccountTypeBorderToken(person.accountType);
    return html`
      <div class="card" part="card" style="--_account-border: ${borderColor};">
        <div class="header">
          <div class="avatar" part="avatar">
            ${
              this.photoSrc
                ? html`<img src=${this.photoSrc} alt=${person.name ?? ''} />`
                : html`<span>${getPersonInitials(person.name)}</span>`
            }
          </div>
          <div class="identity">
            <h3 class="name">${person.name ?? person.upn ?? person.azureId}</h3>
            ${person.jobTitle ? html`<p class="subtitle">${person.jobTitle}</p>` : nothing}
            ${person.department ? html`<p class="subtitle">${person.department}</p>` : nothing}
          </div>
          ${
            person.accountType
              ? html`<fusion-chip variant="outlined" size="small" value=${person.accountType}></fusion-chip>`
              : nothing
          }
        </div>
        ${
          person.mail || person.mobilePhone || person.officeLocation
            ? html`
                <div class="meta-list">
                  ${
                    person.mail
                      ? html`
                          <div class="meta-row">
                            <fusion-icon name="email"></fusion-icon>
                            <a href="mailto:${person.mail}">${person.mail}</a>
                          </div>
                        `
                      : nothing
                  }
                  ${
                    person.mobilePhone
                      ? html`
                          <div class="meta-row">
                            <fusion-icon name="phone"></fusion-icon>
                            <span>${person.mobilePhone}</span>
                          </div>
                        `
                      : nothing
                  }
                  ${
                    person.officeLocation
                      ? html`
                          <div class="meta-row">
                            <fusion-icon name="location"></fusion-icon>
                            <span>${person.officeLocation}</span>
                          </div>
                        `
                      : nothing
                  }
                </div>
              `
            : nothing
        }
        ${
          person.manager?.name
            ? html`
                <div class="meta-list">
                  <div class="section-title">Manager</div>
                  <div>${person.manager.name}${person.manager.department ? ` · ${person.manager.department}` : ''}</div>
                </div>
              `
            : nothing
        }
        ${
          person.positions && person.positions.length > 0
            ? html`
                <div class="meta-list">
                  <div class="section-title">Positions</div>
                  <div class="positions">
                    ${person.positions.map(
                      (pos) =>
                        html`<fusion-chip size="small" value=${pos.project?.name ? `${pos.name} (${pos.project.name})` : pos.name}></fusion-chip>`,
                    )}
                  </div>
                </div>
              `
            : nothing
        }
      </div>
    `;
  }
}

export function defineFusionPersonCard(): void {
  defineFusionChip();
  defineFusionIcon();
  defineFusionSkeleton();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_CARD_TAG)) {
    customElements.define(FUSION_PERSON_CARD_TAG, FusionPersonCard);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_CARD_TAG]: FusionPersonCard;
  }
}
