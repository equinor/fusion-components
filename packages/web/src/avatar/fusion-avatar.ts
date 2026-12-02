import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';

export const FUSION_AVATAR_TAG = 'fusion-avatar';

export type FusionAvatarSize = 'small' | 'medium' | 'large';
export type FusionAvatarColor = 'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger';

/**
 * Fusion avatar primitive displaying an image, initials, or slotted fallback
 * with optional click interaction and badge slot.
 *
 * @element fusion-avatar
 * @slot - Fallback content (initials or icon) when `src` is absent or fails to load.
 * @slot badge - Optional overlay badge anchored to the bottom-right corner.
 * @fires fusion-click - Fired when a clickable avatar is activated.
 */
export class FusionAvatar extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      position: relative;
      vertical-align: middle;
      font-family: inherit;
    }

    .avatar {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--eds-spacing-border-radius-pill);
      overflow: hidden;
      border: 0;
      padding: 0;
      font-family: inherit;
      font-weight: 600;
      user-select: none;
      box-sizing: border-box;
      background-color: var(--eds-color-bg-neutral-fill-muted-default);
      color: var(--eds-color-text-neutral-strong);
      transition:
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    .avatar[data-size='small'] {
      width: 28px;
      height: 28px;
      font-size: 0.75rem;
    }

    .avatar[data-size='medium'] {
      width: 40px;
      height: 40px;
      font-size: 0.875rem;
    }

    .avatar[data-size='large'] {
      width: 56px;
      height: 56px;
      font-size: 1.125rem;
    }

    .avatar[data-color='accent'] {
      background-color: var(--eds-color-bg-accent-fill-muted-default);
      color: var(--eds-color-text-accent-strong);
    }

    .avatar[data-color='info'] {
      background-color: var(--eds-color-bg-info-fill-muted-default);
      color: var(--eds-color-text-info-strong);
    }

    .avatar[data-color='success'] {
      background-color: var(--eds-color-bg-success-fill-muted-default);
      color: var(--eds-color-text-success-strong);
    }

    .avatar[data-color='warning'] {
      background-color: var(--eds-color-bg-warning-fill-muted-default);
      color: var(--eds-color-text-warning-strong);
    }

    .avatar[data-color='danger'] {
      background-color: var(--eds-color-bg-danger-fill-muted-default);
      color: var(--eds-color-text-danger-strong);
    }

    :host([border]) .avatar {
      box-shadow: 0 0 0 2px var(--eds-color-border-accent-strong);
    }

    button.avatar {
      cursor: pointer;
    }

    button.avatar:hover:not(:disabled) {
      box-shadow: 0 0 0 2px var(--eds-color-border-accent-strong);
    }

    button.avatar:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 2px;
    }

    button.avatar:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .badge-slot {
      position: absolute;
      right: -2px;
      bottom: -2px;
      display: inline-flex;
      pointer-events: none;
    }
  `;

  @property({ type: String })
  src?: string;

  @property({ type: String })
  alt = '';

  @property({ type: String })
  value = '';

  @property({ type: String, reflect: true })
  size: FusionAvatarSize = 'medium';

  @property({ type: String, reflect: true })
  color: FusionAvatarColor = 'accent';

  @property({ type: Boolean, reflect: true })
  clickable = false;

  @property({ type: Boolean, reflect: true })
  border = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @state()
  private imageFailed = false;

  protected override willUpdate(changedProperties: Map<PropertyKey, unknown>): void {
    if (changedProperties.has('src')) {
      this.imageFailed = false;
    }
  }

  private handleClick(): void {
    if (this.disabled) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent('fusion-click', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private renderContent() {
    if (this.src && !this.imageFailed) {
      return html`
        <img
          src=${this.src}
          alt=${this.alt || this.value}
          @error=${() => {
            this.imageFailed = true;
          }}
        />
      `;
    }
    return html`<slot>${this.value}</slot>`;
  }

  override render() {
    const inner = this.clickable
      ? html`
          <button
            class="avatar"
            part="avatar"
            type="button"
            data-size=${this.size}
            data-color=${this.color}
            ?disabled=${this.disabled}
            aria-label=${this.alt || this.value || nothing}
            @click=${this.handleClick}
          >
            ${this.renderContent()}
          </button>
        `
      : html`
          <span
            class="avatar"
            part="avatar"
            data-size=${this.size}
            data-color=${this.color}
            role=${this.alt ? 'img' : nothing}
            aria-label=${this.alt || nothing}
          >
            ${this.renderContent()}
          </span>
        `;

    return html`
      ${inner}
      <span class="badge-slot" part="badge"><slot name="badge"></slot></span>
    `;
  }
}

export function defineFusionAvatar(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_AVATAR_TAG)) {
    customElements.define(FUSION_AVATAR_TAG, FusionAvatar);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_AVATAR_TAG]: FusionAvatar;
  }
}
