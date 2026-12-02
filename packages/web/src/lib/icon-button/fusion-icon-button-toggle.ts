import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { defineFusionIcon, type FusionIconName } from '../icon/fusion-icon.js';
import type { FusionIconButtonColor, FusionIconButtonSize } from './fusion-icon-button.js';

export const FUSION_ICON_BUTTON_TOGGLE_TAG = 'fusion-icon-button-toggle';

/**
 * Toggleable EDS v2 icon button switching between `on` and `off` states
 * (replaces `@material/mwc-icon-button-toggle`).
 *
 * @element fusion-icon-button-toggle
 * @slot onIcon - Custom content shown when `on` is true.
 * @slot offIcon - Custom content shown when `on` is false.
 * @fires change - Dispatched when toggled, with `{ isOn: boolean }`.
 * @fires icon-button-toggle-change - Legacy-compatible event with `{ isOn: boolean }`.
 */
export class FusionIconButtonToggle extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      --_size: 2.5rem;
      --_icon-size: 1.5rem;
      --_color: var(--eds-color-text-accent-strong);
      --_bg-hover: var(--eds-color-bg-accent-fill-muted-hover);
      --_bg-active: var(--eds-color-bg-accent-fill-muted-active);
    }

    :host([size='x-small']) {
      --_size: 1.5rem;
      --_icon-size: 1rem;
    }

    :host([size='small']) {
      --_size: 2rem;
      --_icon-size: 1.125rem;
    }

    :host([size='medium']) {
      --_size: 2.5rem;
      --_icon-size: 1.5rem;
    }

    :host([size='large']) {
      --_size: 3rem;
      --_icon-size: 1.75rem;
    }

    :host([data-active-color='secondary']) {
      --_color: var(--eds-color-text-neutral-strong);
      --_bg-hover: var(--eds-color-bg-neutral-fill-muted-hover);
      --_bg-active: var(--eds-color-bg-neutral-fill-muted-active);
    }

    :host([data-active-color='danger']) {
      --_color: var(--eds-color-text-danger-strong);
      --_bg-hover: var(--eds-color-bg-danger-fill-muted-hover);
      --_bg-active: var(--eds-color-bg-danger-fill-muted-active);
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--_size);
      height: var(--_size);
      padding: 0;
      border: 0;
      border-radius: var(--eds-spacing-border-radius-rounded);
      background-color: transparent;
      color: var(--_color);
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    :host([rounded]) button {
      border-radius: var(--eds-spacing-border-radius-pill);
    }

    button:hover:not(:disabled) {
      background-color: var(--_bg-hover);
    }

    button:active:not(:disabled) {
      background-color: var(--_bg-active);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 2px;
    }

    button:disabled {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled);
    }

    fusion-icon {
      width: var(--_icon-size);
      height: var(--_icon-size);
    }
  `;

  @property({ type: Boolean, reflect: true })
  on = false;

  @property({ type: String, attribute: 'on-icon' })
  onIcon?: FusionIconName | string;

  @property({ type: String, attribute: 'off-icon' })
  offIcon?: FusionIconName | string;

  @property({ type: String, attribute: 'on-color' })
  onColor: FusionIconButtonColor = 'primary';

  @property({ type: String, attribute: 'off-color' })
  offColor: FusionIconButtonColor = 'secondary';

  @property({ type: String, reflect: true })
  size: FusionIconButtonSize = 'medium';

  @property({ type: Boolean, reflect: true })
  rounded = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String, attribute: 'aria-label' })
  override ariaLabel: string | null = null;

  @property({ type: String, attribute: 'aria-label-on' })
  ariaLabelOn?: string;

  @property({ type: String, attribute: 'aria-label-off' })
  ariaLabelOff?: string;

  protected override willUpdate(): void {
    const activeColor = this.on ? this.onColor : this.offColor;
    this.dataset.activeColor = activeColor;
  }

  private handleClick(): void {
    if (this.disabled) {
      return;
    }
    this.on = !this.on;
    const detail = { isOn: this.on };
    this.dispatchEvent(new CustomEvent('change', { detail, bubbles: true, composed: true }));
    this.dispatchEvent(
      new CustomEvent('icon-button-toggle-change', { detail, bubbles: true, composed: true }),
    );
  }

  override render() {
    const iconName = this.on ? this.onIcon : this.offIcon;
    const label = this.on
      ? (this.ariaLabelOn ?? this.ariaLabel)
      : (this.ariaLabelOff ?? this.ariaLabel);

    return html`
      <button
        part="button"
        type="button"
        ?disabled=${this.disabled}
        aria-pressed=${String(this.on)}
        aria-label=${ifDefined(label ?? undefined)}
        @click=${this.handleClick}
      >
        ${
          this.on
            ? html`<slot name="onIcon">${iconName ? html`<fusion-icon name=${iconName}></fusion-icon>` : nothing}</slot>`
            : html`<slot name="offIcon">${iconName ? html`<fusion-icon name=${iconName}></fusion-icon>` : nothing}</slot>`
        }
      </button>
    `;
  }
}

export function defineFusionIconButtonToggle(): void {
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_ICON_BUTTON_TOGGLE_TAG)) {
    customElements.define(FUSION_ICON_BUTTON_TOGGLE_TAG, FusionIconButtonToggle);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_ICON_BUTTON_TOGGLE_TAG]: FusionIconButtonToggle;
  }
}
