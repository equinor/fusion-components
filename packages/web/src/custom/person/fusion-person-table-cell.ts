import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionPersonAvatar } from './fusion-person-avatar.js';
import { requestPersonResolver } from './fusion-person-provider.js';
import type { PersonInfo, PersonItemSize, PersonResolver } from './types.js';

export const FUSION_PERSON_TABLE_CELL_TAG = 'fusion-person-table-cell';

/**
 * Compact table-cell renderer for a person with optional avatar and custom
 * heading/subHeading formatters.
 *
 * @element fusion-person-table-cell
 */
export class FusionPersonTableCell extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      max-width: 100%;
    }

    .cell {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
      min-width: 0;
    }

    .text {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }

    .heading {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    :host([size='small']) .heading {
      font-size: 0.8125rem;
    }

    .subheading {
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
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

  @property({ type: Boolean, reflect: true, attribute: 'show-avatar' })
  showAvatar = false;

  @property({ attribute: false })
  heading: (person: PersonInfo) => string | undefined = (person) => person.name;

  @property({ attribute: false })
  subHeading?: (person: PersonInfo) => string | undefined;

  @property({ attribute: false })
  dataSource?: PersonInfo;

  @property({ attribute: false })
  resolver?: PersonResolver;

  @state()
  private person?: PersonInfo;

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
      return;
    }
    const activeResolver = this.resolver ?? this.providerResolver;
    const id = this.azureId ?? this.resolveId;
    if (!activeResolver || (!id && !this.upn)) {
      return;
    }
    try {
      const lookup = id ? { azureId: id, upn: this.upn } : { upn: this.upn as string };
      if (this.resolveId && activeResolver.resolve) {
        const res = await activeResolver.resolve({ resolveIds: [this.resolveId] });
        this.person = res[0]?.account;
      } else if (activeResolver.getInfo) {
        this.person = await activeResolver.getInfo(lookup);
      } else if (activeResolver.getDetails) {
        this.person = await activeResolver.getDetails(lookup);
      }
    } catch {
      this.person = undefined;
    }
  }

  override render() {
    const person = this.person;
    const avatarSize =
      this.size === 'small' ? 'x-small' : this.size === 'large' ? 'medium' : 'small';
    const primary = person ? this.heading(person) : (this.upn ?? this.azureId ?? '');
    const secondary = person && this.subHeading ? this.subHeading(person) : person?.jobTitle;

    return html`
      <div class="cell" part="cell">
        ${
          this.showAvatar
            ? html`
                <fusion-person-avatar
                  size=${avatarSize}
                  trigger="hover"
                  .azureId=${this.azureId}
                  .upn=${this.upn}
                  .resolveId=${this.resolveId}
                  .dataSource=${person}
                  .resolver=${this.resolver ?? this.providerResolver}
                ></fusion-person-avatar>
              `
            : nothing
        }
        <div class="text">
          <span class="heading">${primary}</span>
          ${secondary ? html`<span class="subheading">${secondary}</span>` : nothing}
        </div>
      </div>
    `;
  }
}

export function defineFusionPersonTableCell(): void {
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
