import { type CSSResult, css, html, type TemplateResult, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { defineFusionSkeleton } from '../../lib/skeleton/fusion-skeleton.js';
import { theme } from '../../styles/theme.js';
import { PersonBaseElement } from './base.js';
import { defineFusionPersonAvatar } from './fusion-person-avatar.js';
import { personStyle } from './style.css.js';
import type { PersonInfo, PersonItemSize } from './types.js';
import { mapResolveToPersonInfo } from './utils.js';

export const FUSION_PERSON_TABLE_CELL_TAG = 'fusion-person-table-cell';

const tableCellStyle: CSSResult = css`
  :host([size='small']) {
    --fwc-avatar-size: 2rem;
    --text-resize: 0.9;
  }
  :host {
    --fwc-avatar-size: 2.5rem;
    --fwc-person-table-cell-background: initial;
    --text-resize: 1;
  }
  :host([size='large']) {
    --fwc-avatar-size: 3rem;
    --text-resize: 1.1;
  }
  .person-cell__item {
    display: flex;
    justify-content: space-between;
    column-gap: ${unsafeCSS(theme.spacing.comfortable.medium.getVariable('padding'))};
    background-color: var(--fwc-person-table-cell-background);
    border-radius: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    transition: box-shadow 0.2s ease;
  }
  .person-cell__about {
    display: flex;
    column-gap: ${unsafeCSS(theme.spacing.comfortable.small.getVariable('padding'))};
    align-items: center;
  }
  .person-cell__content {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .person-cell__content-gap {
    row-gap: ${unsafeCSS(theme.spacing.comfortable.x_small.getVariable('padding'))};
  }
  .person-cell__heading {
    font-size: calc(${unsafeCSS(theme.typography.heading.h6.getVariable('fontSize'))} * var(--text-resize, 1));
    line-height: calc(${unsafeCSS(theme.typography.heading.h6.getVariable('lineHeight'))} * var(--text-resize, 1));
  }
  .person-cell__sub-heading {
    font-size: calc(${unsafeCSS(theme.typography.paragraph.caption.getVariable('fontSize'))} * var(--text-resize, 1));
    line-height: calc(
      ${unsafeCSS(theme.typography.paragraph.caption.getVariable('lineHeight'))} * var(--text-resize, 1)
    );
  }
  .person-cell__sub-heading-expired {
    color: ${unsafeCSS(theme.colors.interactive.danger__text.getVariable('color'))};
  }
`;

/**
 * Compact table-cell person presentation with optional avatar and configurable
 * `heading` / `subHeading` renderers.
 *
 * @element fusion-person-table-cell
 */
export class FusionPersonTableCell extends PersonBaseElement {
  static override styles: CSSResult[] = [tableCellStyle, personStyle];

  @property({ attribute: false })
  public heading: <T extends PersonInfo>(person: T) => string | undefined = (person: PersonInfo) =>
    person.applicationName ?? person.name;

  @property({ attribute: false })
  public subHeading?: <T extends PersonInfo>(person: T) => string | undefined;

  @property({ type: String, reflect: true })
  size: PersonItemSize = 'medium';

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, 'show-avatar'];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'show-avatar') {
      this.showAvatar = newVal !== null && newVal.toLowerCase() !== 'false';
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({
    type: Boolean,
    reflect: true,
    converter: {
      fromAttribute: (value) => value !== null && value.toLowerCase() !== 'false',
      toAttribute: (value) => (value ? '' : null),
    },
  })
  showAvatar = false;

  protected renderHeading(details: PersonInfo): TemplateResult {
    const titleText =
      this.heading(details) ?? details.name ?? details.applicationName ?? details.azureId;
    if (!titleText) {
      return html``;
    }
    return html`<div class="person-cell__heading">${unsafeHTML(titleText)}</div>`;
  }

  private renderSubHeading(details: PersonInfo): TemplateResult {
    const subTitleText = this.subHeading ? this.subHeading(details) : undefined;
    if (details.isExpired) {
      return html`<div class="person-cell__sub-heading person-cell__sub-heading-expired">Account expired</div>`;
    }
    return html`${subTitleText ? html`<div class="person-cell__sub-heading">${unsafeHTML(subTitleText)}</div>` : null}`;
  }

  protected override render(): TemplateResult {
    if (!this.tasks) {
      return this.renderPending(false);
    }

    const avatarSize =
      this.size === 'small' ? 'x-small' : this.size === 'large' ? 'medium' : 'small';

    return html`
      <div class="person-cell__item">
        ${this.tasks.resolve.render({
          complete: (details) => {
            const firstDetail = details[0];
            const person = firstDetail ? mapResolveToPersonInfo(firstDetail) : this.dataSource;
            if (!person) {
              return this.renderPending(false);
            }
            return html`
              <div class="person-cell__about">
                ${
                  this.showAvatar
                    ? html`<fusion-person-avatar
                        .dataSource=${person}
                        size=${avatarSize}
                        trigger="disabled"
                      ></fusion-person-avatar>`
                    : null
                }
                <div class="person-cell__content">
                  ${this.renderHeading(person)} ${this.renderSubHeading(person)}
                </div>
              </div>
            `;
          },
          pending: () => this.renderPending(false),
          error: () => this.renderPending(true),
        })}
      </div>
    `;
  }

  protected renderPending(error: boolean): TemplateResult {
    const avatarSize =
      this.size === 'small' ? 'x-small' : this.size === 'large' ? 'medium' : 'small';
    return html`
      <div class="person-cell__about">
        ${
          this.showAvatar
            ? html`<fusion-skeleton
                size=${avatarSize}
                variant="circle"
                icon="image"
                ?inactive=${error}
              ></fusion-skeleton>`
            : null
        }
        <div class="person-cell__content person-cell__content-gap">
          <fusion-skeleton size="x-small" variant="text" ?inactive=${error}></fusion-skeleton>
          ${
            this.subHeading
              ? html`<fusion-skeleton size="x-small" variant="text" ?inactive=${error}></fusion-skeleton>`
              : null
          }
        </div>
      </div>
    `;
  }
}

export function defineFusionPersonTableCell(): void {
  defineFusionSkeleton();
  defineFusionPersonAvatar();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_TABLE_CELL_TAG)) {
    customElements.define(FUSION_PERSON_TABLE_CELL_TAG, FusionPersonTableCell);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_TABLE_CELL_TAG]: FusionPersonTableCell;
  }
}
