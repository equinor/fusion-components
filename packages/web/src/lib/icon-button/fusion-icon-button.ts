import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionIcon } from '../icon/fusion-icon.js';

export const FUSION_ICON_BUTTON_TAG = 'fusion-icon-button';

export type FusionIconButtonColor =
  | 'primary'
  | 'secondary'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'disabled';
export type FusionIconButtonSize = 'x-small' | 'small' | 'medium' | 'large' | 'x-large';
export type FusionIconButtonTarget = '_self' | '_blank' | '_parent' | '_top';

export interface FusionIconButtonClickDetail {
  icon?: string;
}

/**
 * Fusion icon button styled with EDS v2 CSS tokens.
 *
 * Renders an accessible `<button>` by default, or an `<a>` when `href` is set.
 *
 * @element fusion-icon-button
 * @slot - Optional custom icon content when `icon` is not specified.
 * @fires fusion-click - Fired when an enabled icon button is activated.
 */
export class FusionIconButton extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    .control {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      padding: 0;
      background-color: transparent;
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      text-decoration: none;
      cursor: pointer;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host([rounded]) .control {
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid currentColor;
    }

    .control[data-size='x-small'] {
      width: 29px;
      height: 29px;
      --fusion-icon-size: 14px;
    }

    .control[data-size='small'] {
      width: 38px;
      height: 38px;
      --fusion-icon-size: 19px;
    }

    .control[data-size='medium'] {
      width: 48px;
      height: 48px;
      --fusion-icon-size: 24px;
    }

    .control[data-size='large'] {
      width: 58px;
      height: 58px;
      --fusion-icon-size: 29px;
    }

    .control[data-size='x-large'] {
      width: 67px;
      height: 67px;
      --fusion-icon-size: 34px;
    }

    .control[data-color='primary'] {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    .control[data-color='primary']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }

    .control[data-color='secondary'],
    .control[data-color='neutral'] {
      color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    .control[data-color='secondary']:hover:not(:disabled),
    .control[data-color='neutral']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #dcdcdc);
    }

    .control[data-color='success'] {
      color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    .control[data-color='success']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-success-fill-muted-hover, #e6faec);
    }

    .control[data-color='warning'] {
      color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    .control[data-color='warning']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-warning-fill-muted-hover, #ffe7d6);
    }

    .control[data-color='danger'] {
      color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    .control[data-color='danger']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-danger-fill-muted-hover, #ffc1c1);
    }

    .control[data-color='disabled'] {
      color: var(--eds-color-text-disabled, #aeaeae);
    }

    .control:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 2px;
    }

    .control:disabled,
    .control[aria-disabled='true'] {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled);
      background-color: transparent;
    }
  `;

  @property({ type: String })
  icon?: string;

  @property({ type: String })
  href?: string;

  @property({ type: String })
  target?: FusionIconButtonTarget;

  @property({ type: String, reflect: true })
  color: FusionIconButtonColor = 'primary';

  @property({ type: String, reflect: true })
  size: FusionIconButtonSize = 'medium';

  @property({ type: Boolean, reflect: true })
  rounded = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String })
  label?: string;

  @property({ type: String })
  type: 'button' | 'submit' | 'reset' = 'button';

  private handleClick(): void {
    if (this.disabled) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent<FusionIconButtonClickDetail>('fusion-click', {
        detail: { icon: this.icon },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private renderInner() {
    return this.icon ? html`<fusion-icon name=${this.icon}></fusion-icon>` : html`<slot></slot>`;
  }

  override render() {
    const accessibleLabel = this.label ?? (this.icon ? `${this.icon} button` : undefined);
    if (this.href && !this.disabled) {
      return html`
        <a
          class="control"
          part="button"
          href=${this.href}
          target=${this.target ?? nothing}
          rel=${this.target === '_blank' ? 'noopener noreferrer' : nothing}
          data-color=${this.color}
          data-size=${this.size}
          aria-label=${accessibleLabel ?? nothing}
          @click=${this.handleClick}
        >
          ${this.renderInner()}
        </a>
      `;
    }

    return html`
      <button
        class="control"
        part="button"
        type=${this.type}
        data-color=${this.color}
        data-size=${this.size}
        ?disabled=${this.disabled}
        aria-label=${accessibleLabel ?? nothing}
        @click=${this.handleClick}
      >
        ${this.renderInner()}
      </button>
    `;
  }
}

export function defineFusionIconButton(): void {
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_ICON_BUTTON_TAG)) {
    customElements.define(FUSION_ICON_BUTTON_TAG, FusionIconButton);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_ICON_BUTTON_TAG]: FusionIconButton;
  }
}
