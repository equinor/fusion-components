import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';

export const FUSION_AVATAR_TAG = 'fusion-avatar';

export type FusionAvatarSize = 'x-small' | 'small' | 'medium' | 'large';
export type FusionAvatarColor =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'disabled'
  | 'neutral'
  | 'accent'
  | 'info';

/**
 * Fusion avatar primitive displaying an image, initials, or slotted fallback
 * with optional click interaction, border ring, and badge overlay slot.
 *
 * @element fusion-avatar
 * @slot - Fallback content (initials or icon) when `src` is absent or fails to load.
 * @slot badge - Optional overlay `<fusion-badge>` anchored around the avatar perimeter.
 * @fires fusion-click - Fired when a clickable avatar is activated.
 */
export class FusionAvatar extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      position: relative;
      vertical-align: middle;
      font-family: inherit;
      --fwc-avatar-background: var(--eds-color-bg-neutral-surface, #f7f7f7);
      --fwc-avatar-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --fwc-avatar-size: 3.5rem;
      --fwc-avatar-border-size: 3px;
    }

    :host(:not([border])) {
      --fwc-avatar-ink-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    :host([color='primary']),
    :host([color='accent']) {
      --fwc-avatar-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    :host([color='secondary']),
    :host([color='neutral']) {
      --fwc-avatar-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    :host([color='info']) {
      --fwc-avatar-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
    }

    :host([color='success']) {
      --fwc-avatar-color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    :host([color='danger']) {
      --fwc-avatar-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    :host([color='warning']) {
      --fwc-avatar-color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    :host([color='disabled']) {
      --fwc-avatar-color: var(--eds-color-text-disabled, #aeaeae);
    }

    :host([size='x-small']) {
      --fwc-avatar-size: 1.25rem;
      --fwc-avatar-border-size: 1px;
    }

    :host([size='small']) {
      --fwc-avatar-size: 2rem;
      --fwc-avatar-border-size: 2px;
    }

    :host([size='medium']) {
      --fwc-avatar-size: 3.5rem;
      --fwc-avatar-border-size: 3px;
    }

    :host([size='large']) {
      --fwc-avatar-size: 5rem;
      --fwc-avatar-border-size: 4px;
    }

    :host([elevated]) .avatar {
      box-shadow: 2px 3px 5px 0 var(--fwc-avatar-shadow-color, rgba(0, 0, 0, 0.5));
    }

    .avatar {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--fwc-avatar-size);
      height: var(--fwc-avatar-size);
      font-size: calc(var(--fwc-avatar-size) * 0.5);
      border-radius: 50%;
      overflow: hidden;
      border: 0 solid var(--fwc-avatar-color);
      padding: 0;
      font-family: inherit;
      font-weight: 400;
      line-height: 1;
      user-select: none;
      box-sizing: border-box;
      background-color: var(--fwc-avatar-color);
      color: var(--fwc-avatar-ink-color, var(--fwc-avatar-color));
      transition:
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    :host([border]) .avatar {
      border-width: var(--fwc-avatar-border-size);
      background-color: var(--fwc-avatar-background);
      border-color: var(--fwc-avatar-color);
      color: var(--fwc-avatar-ink-color, var(--fwc-avatar-color));
    }

    button.avatar {
      cursor: pointer;
    }

    button.avatar:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #206f77);
      outline-offset: 2px;
    }

    :host([disabled]) .avatar,
    button.avatar:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .badge-slot {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border-radius: 50%;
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
  color: FusionAvatarColor = 'primary';

  @property({ type: Boolean, reflect: true })
  clickable = false;

  @property({ type: Boolean, reflect: true })
  border = false;

  @property({ type: Boolean, reflect: true })
  elevated = false;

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
