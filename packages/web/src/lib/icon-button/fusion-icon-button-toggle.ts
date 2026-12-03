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
      vertical-align: middle;
      --_size: 2.5rem;
      --_icon-size: 1.5rem;
      --_color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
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

    :host([size='x-large']) {
      --_size: 3.5rem;
      --_icon-size: 2.25rem;
    }

    :host([data-active-color='secondary']),
    :host([data-active-color='neutral']) {
      --_color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --_bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #dcdcdc);
      --_bg-active: var(--eds-color-bg-neutral-fill-muted-active, #bebebe);
    }

    :host([data-active-color='success']) {
      --_color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
      --_bg-hover: var(--eds-color-bg-success-fill-muted-hover, #c1e7c1);
      --_bg-active: var(--eds-color-bg-success-fill-muted-active, #a1d8a1);
    }

    :host([data-active-color='danger']) {
      --_color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --_bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffc1c1);
      --_bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffa3a3);
    }

    :host([data-active-color='warning']) {
      --_color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
      --_bg-hover: var(--eds-color-bg-warning-fill-muted-hover, #ffe7d6);
      --_bg-active: var(--eds-color-bg-warning-fill-muted-active, #ffd2b3);
    }

    :host([data-active-color='disabled']) {
      --_color: var(--eds-color-text-disabled, #bebebe);
      --_bg-hover: transparent;
      --_bg-active: transparent;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--_size);
      height: var(--_size);
      padding: 0;
      border: 0;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      background-color: transparent;
      color: var(--_color);
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    :host([rounded]) button {
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid currentColor;
    }

    button:hover:not(:disabled) {
      background-color: var(--_bg-hover);
    }

    button:active:not(:disabled) {
      background-color: var(--_bg-active);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    button:disabled {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled, #bebebe);
    }

    fusion-icon {
      --fusion-icon-size: var(--_icon-size);
      width: var(--_icon-size);
      height: var(--_icon-size);
    }

    ::slotted(svg),
    ::slotted(img) {
      width: var(--_icon-size);
      height: var(--_icon-size);
      fill: currentColor;
      object-fit: contain;
      display: block;
    }
  `;

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, 'onicon', 'officon', 'oncolor', 'offcolor'];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'onicon') {
      this.onIcon = newVal ?? undefined;
    } else if (name === 'officon') {
      this.offIcon = newVal ?? undefined;
    } else if (name === 'oncolor') {
      this.onColor = (newVal as FusionIconButtonColor | null) ?? undefined;
    } else if (name === 'offcolor') {
      this.offColor = (newVal as FusionIconButtonColor | null) ?? undefined;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: Boolean, reflect: true })
  on = false;

  @property({ type: String, attribute: 'on-icon' })
  onIcon?: FusionIconName | string;

  @property({ type: String, attribute: 'off-icon' })
  offIcon?: FusionIconName | string;

  @property({ type: String, reflect: true })
  color?: FusionIconButtonColor;

  @property({ type: String, attribute: 'on-color' })
  onColor?: FusionIconButtonColor;

  @property({ type: String, attribute: 'off-color' })
  offColor?: FusionIconButtonColor;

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
    const fallbackColor = this.color ?? 'primary';
    const activeColor = this.on
      ? (this.onColor ?? fallbackColor)
      : (this.offColor ?? fallbackColor);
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
