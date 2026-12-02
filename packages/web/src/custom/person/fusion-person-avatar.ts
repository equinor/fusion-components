import { autoUpdate, computePosition, flip, offset, shift } from '@floating-ui/dom';
import { css, html, LitElement, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { defineFusionPersonCard } from './fusion-person-card.js';
import { requestPersonResolver } from './fusion-person-provider.js';
import {
  getAccountTypeBorderToken,
  getPersonInitials,
  type PersonAvatarSize,
  type PersonCardTrigger,
  type PersonInfo,
  type PersonResolver,
} from './types.js';

export const FUSION_PERSON_AVATAR_TAG = 'fusion-person-avatar';

/**
 * Person avatar with EDS v2 account-type ring indicator and optional floating
 * `<fusion-person-card>` positioned with `@floating-ui/dom`.
 *
 * @element fusion-person-avatar
 */
export class FusionPersonAvatar extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      position: relative;
      --_size: 2.5rem;
      --_font-size: 0.875rem;
    }

    :host([size='x-small']) {
      --_size: 1.5rem;
      --_font-size: 0.625rem;
    }

    :host([size='small']) {
      --_size: 2rem;
      --_font-size: 0.75rem;
    }

    :host([size='medium']) {
      --_size: 2.5rem;
      --_font-size: 0.875rem;
    }

    :host([size='large']) {
      --_size: 3.5rem;
      --_font-size: 1.125rem;
    }

    .avatar-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--_size);
      height: var(--_size);
      padding: 0;
      border-radius: var(--eds-spacing-border-radius-pill);
      border: 2px solid var(--_account-border, var(--eds-color-border-accent-strong));
      background-color: var(--eds-color-bg-accent-fill-muted-default);
      color: var(--eds-color-text-accent-strong);
      font-family: inherit;
      font-size: var(--_font-size);
      font-weight: 600;
      overflow: hidden;
      cursor: pointer;
      box-sizing: border-box;
    }

    .avatar-btn:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }

    .avatar-btn:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 2px;
    }

    .avatar-btn img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .floating-card {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--fusion-popover-z-index, 1200);
    }
  `;

  @property({ type: String, attribute: 'azure-id' })
  azureId?: string;

  @property({ type: String })
  upn?: string;

  @property({ type: String, attribute: 'resolve-id' })
  resolveId?: string;

  @property({ type: String, reflect: true })
  size: PersonAvatarSize = 'medium';

  @property({ type: String, reflect: true })
  trigger: PersonCardTrigger = 'hover';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ attribute: false })
  dataSource?: PersonInfo;

  @property({ attribute: false })
  resolver?: PersonResolver;

  @state()
  private person?: PersonInfo;

  @state()
  private photoSrc?: string;

  @state()
  private cardOpen = false;

  @query('.avatar-btn')
  private triggerEl?: HTMLElement;

  @query('.floating-card')
  private floatingEl?: HTMLElement;

  private providerResolver?: PersonResolver;
  private cleanupFloating?: () => void;

  override connectedCallback(): void {
    super.connectedCallback();
    requestPersonResolver(this, (resolved) => {
      this.providerResolver = resolved;
      void this.loadPerson();
    });
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.cleanupFloating?.();
    document.removeEventListener('pointerdown', this.handleOutsideClick);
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
    if (changed.has('cardOpen')) {
      if (this.cardOpen) {
        this.startFloating();
        document.addEventListener('pointerdown', this.handleOutsideClick);
      } else {
        this.cleanupFloating?.();
        this.cleanupFloating = undefined;
        document.removeEventListener('pointerdown', this.handleOutsideClick);
      }
    }
  }

  private async loadPerson(): Promise<void> {
    if (this.dataSource) {
      this.person = this.dataSource;
      this.photoSrc = this.dataSource.avatarUrl;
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
      if (this.person?.avatarUrl) {
        this.photoSrc = this.person.avatarUrl;
      } else if (activeResolver.getPhoto) {
        this.photoSrc = await activeResolver.getPhoto(lookup);
      }
    } catch {
      this.person = undefined;
    }
  }

  private startFloating(): void {
    this.cleanupFloating?.();
    const anchor = this.triggerEl;
    const floating = this.floatingEl;
    if (!anchor || !floating) {
      return;
    }
    const update = () => {
      void computePosition(anchor, floating, {
        placement: 'bottom-start',
        strategy: 'fixed',
        middleware: [offset(8), flip(), shift({ padding: 8 })],
      }).then(({ x, y }) => {
        floating.style.left = `${x}px`;
        floating.style.top = `${y}px`;
      });
    };
    this.cleanupFloating = autoUpdate(anchor, floating, update);
    update();
  }

  private readonly handleOutsideClick = (event: PointerEvent): void => {
    if (!event.composedPath().includes(this)) {
      this.cardOpen = false;
    }
  };

  private handleClick(): void {
    if (this.disabled) {
      return;
    }
    if (this.trigger === 'click') {
      this.cardOpen = !this.cardOpen;
    }
  }

  private handleMouseEnter(): void {
    if (!this.disabled && this.trigger === 'hover') {
      this.cardOpen = true;
    }
  }

  private handleMouseLeave(): void {
    if (this.trigger === 'hover') {
      this.cardOpen = false;
    }
  }

  override render() {
    const borderColor = getAccountTypeBorderToken(this.person?.accountType);
    const label = this.person?.name ?? this.upn ?? this.azureId ?? 'Person';
    return html`
      <button
        type="button"
        class="avatar-btn"
        part="avatar"
        style="--_account-border: ${borderColor};"
        aria-label=${label}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        ${
          this.photoSrc
            ? html`<img src=${this.photoSrc} alt=${label} />`
            : html`<span>${getPersonInitials(this.person?.name ?? this.upn)}</span>`
        }
      </button>
      ${
        this.cardOpen && !this.disabled
          ? html`
              <div class="floating-card" part="card">
                <fusion-person-card
                  shadow
                  .azureId=${this.azureId}
                  .upn=${this.upn}
                  .resolveId=${this.resolveId}
                  .dataSource=${this.person}
                  .resolver=${this.resolver ?? this.providerResolver}
                ></fusion-person-card>
              </div>
            `
          : nothing
      }
    `;
  }
}

export function defineFusionPersonAvatar(): void {
  defineFusionPersonCard();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_AVATAR_TAG)) {
    customElements.define(FUSION_PERSON_AVATAR_TAG, FusionPersonAvatar);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_AVATAR_TAG]: FusionPersonAvatar;
  }
}
