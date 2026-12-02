import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';
import { defineFusionPersonAvatar } from './fusion-person-avatar.js';
import { requestPersonResolver } from './fusion-person-provider.js';
import type { PersonInfo, PersonItemSize, PersonResolver } from './types.js';

export const FUSION_PERSON_LIST_ITEM_TAG = 'fusion-person-list-item';

/**
 * Compact person row combining `<fusion-person-avatar>`, display name, job
 * title/department, and optional trailing action slot.
 *
 * @element fusion-person-list-item
 * @slot - Trailing action content (e.g., buttons or chips).
 */
export class FusionPersonListItem extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
    }

    .row {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm);
      padding: var(--eds-spacing-vertical-xs) var(--eds-spacing-horizontal-sm);
      border-radius: var(--eds-spacing-border-radius-rounded);
      transition: background-color 120ms ease;
    }

    :host([clickable]) .row {
      cursor: pointer;
    }

    :host([clickable]) .row:hover {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover);
    }

    .info {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1 1 auto;
    }

    .name {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .sub {
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .actions {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-2xs);
      flex: 0 0 auto;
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
  clickable = false;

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
    const avatarSize = this.size === 'small' ? 'small' : this.size === 'large' ? 'large' : 'medium';
    const subline = [this.person?.jobTitle, this.person?.department].filter(Boolean).join(' · ');
    return html`
      <div class="row" part="row">
        <fusion-person-avatar
          size=${avatarSize}
          trigger="none"
          .azureId=${this.azureId}
          .upn=${this.upn}
          .resolveId=${this.resolveId}
          .dataSource=${this.person}
          .resolver=${this.resolver ?? this.providerResolver}
        ></fusion-person-avatar>
        <div class="info">
          <span class="name">${this.person?.name ?? this.upn ?? this.azureId ?? 'Unknown person'}</span>
          ${subline ? html`<span class="sub">${subline}</span>` : nothing}
        </div>
        <div class="actions"><slot></slot></div>
      </div>
    `;
  }
}

export function defineFusionPersonListItem(): void {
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
