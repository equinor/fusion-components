import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionIcon, type FusionIconName } from '../icon/fusion-icon.js';

export type FusionButtonVariant =
  | 'contained'
  | 'outlined'
  | 'ghost'
  | 'primary'
  | 'secondary'
  | 'danger';
export type FusionButtonColor = 'primary' | 'secondary' | 'danger';
export type FusionButtonSize = 'sm' | 'md' | 'lg';
export type FusionButtonType = 'button' | 'submit' | 'reset';

export interface FusionButtonClickDetail {
  variant: FusionButtonVariant;
  color: FusionButtonColor;
  originalEvent: MouseEvent;
}

export const FUSION_BUTTON_TAG = 'fwc-button';

/**
 * Fusion action button styled with Equinor Design System (EDS) v2 CSS tokens.
 * Supports both upstream `variant="contained|outlined|ghost"` + `color="primary|secondary|danger"`
 * and legacy shorthand `variant="primary|secondary|danger"`.
 *
 * @element fwc-button
 * @slot - Default button label content (falls back to `label` property).
 * @fires fusion-click - Fired when an enabled button is activated.
 */
export class FusionButton extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
      --_btn-bg: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-emphasis-active, #003b40);
      --_btn-color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      --_btn-border: transparent;
      --_btn-height: 2.25rem;
      --_btn-padding-x: var(--eds-spacing-horizontal-md, 1rem);
      --_btn-font-size: 0.875rem;
      --_btn-icon-size: 1.125rem;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    :host([fullwidth]),
    :host([expand-content]),
    :host([expandcontent]) {
      display: flex;
      width: 100%;
    }

    /* Color tokens for contained buttons */
    :host([data-effective-color='secondary']) {
      --_btn-bg: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-emphasis-hover, #182530);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-emphasis-active, #0f1820);
      --_btn-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    :host([data-effective-color='danger']) {
      --_btn-bg: var(--eds-color-bg-danger-fill-emphasis-default, #eb0000);
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-emphasis-hover, #b30d2f);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-emphasis-active, #8c0a24);
      --_btn-color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
    }

    /* Outlined variant (EDS v2 step-9 emphasis ink + step-8 strong border) */
    :host([data-effective-variant='outlined']) {
      --_btn-bg: transparent;
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
      --_btn-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_btn-border: var(--eds-color-border-accent-strong, #21767e);
    }

    :host([data-effective-variant='outlined'][data-effective-color='secondary']) {
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #dcdcdc);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-muted-active, #bebebe);
      --_btn-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --_btn-border: var(--eds-color-border-neutral-strong, #696969);
    }

    :host([data-effective-variant='outlined'][data-effective-color='danger']) {
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffc1c1);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffa3a3);
      --_btn-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --_btn-border: var(--eds-color-border-danger-strong, #c6002d);
    }

    /* Ghost variant (EDS v2 step-9 emphasis ink, transparent bg/border) */
    :host([data-effective-variant='ghost']) {
      --_btn-bg: transparent;
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
      --_btn-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_btn-border: transparent;
    }

    :host([data-effective-variant='ghost'][data-effective-color='secondary']) {
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #dcdcdc);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-muted-active, #bebebe);
      --_btn-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    :host([data-effective-variant='ghost'][data-effective-color='danger']) {
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffc1c1);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffa3a3);
      --_btn-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    /* Sizes & dense */
    :host([size='sm']) {
      --_btn-height: 1.875rem;
      --_btn-padding-x: var(--eds-spacing-horizontal-sm, 0.75rem);
      --_btn-font-size: 0.8125rem;
    }

    :host([size='lg']) {
      --_btn-height: 2.75rem;
      --_btn-padding-x: var(--eds-spacing-horizontal-lg, 1.25rem);
      --_btn-font-size: 1rem;
    }

    :host([dense]) {
      --_btn-height: 1.5rem;
      --_btn-padding-x: 0.5rem;
      --_btn-font-size: 0.75rem;
      --_btn-icon-size: 1rem;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      width: 100%;
      min-height: var(--_btn-height);
      height: var(--_btn-height);
      padding: 0 var(--_btn-padding-x);
      border-radius: 999px;
      border: 1px solid var(--_btn-border);
      background-color: var(--_btn-bg);
      color: var(--_btn-color);
      font-family: inherit;
      font-size: var(--_btn-font-size);
      font-weight: 500;
      line-height: 1.2;
      box-sizing: border-box;
      cursor: pointer;
      transition:
        background-color 120ms ease,
        border-color 120ms ease,
        color 120ms ease;
    }

    :host([data-effective-variant='contained']) button {
      box-shadow: 0 0 0 2px var(--eds-color-bg-warning-fill-emphasis-default, #e27800);
    }

    :host([expand-content]) button,
    :host([expandcontent]) button {
      justify-content: space-between;
    }

    button:hover:not(:disabled) {
      background-color: var(--_btn-bg-hover);
    }

    button:active:not(:disabled) {
      background-color: var(--_btn-bg-active);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    button:disabled {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      border-color: transparent;
      color: var(--eds-color-text-disabled, #6f6f6f);
      cursor: not-allowed;
    }

    :host([data-effective-variant='outlined']) button:disabled {
      background-color: transparent;
      border-color: var(--eds-color-border-disabled, #dcdcdc);
    }

    :host([data-effective-variant='ghost']) button:disabled {
      background-color: transparent;
      border-color: transparent;
    }

    fwc-icon {
      width: var(--_btn-icon-size);
      height: var(--_btn-icon-size);
      flex-shrink: 0;
    }
  `;

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, 'expandcontent', 'trailingicon'];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'expandcontent') {
      this.expandContent = newVal !== null;
    } else if (name === 'trailingicon') {
      this.trailingIcon = newVal !== null;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: String, reflect: true })
  variant: FusionButtonVariant = 'contained';

  @property({ type: String, reflect: true })
  color?: FusionButtonColor;

  @property({ type: String, reflect: true })
  size: FusionButtonSize = 'md';

  @property({ type: Boolean, reflect: true })
  dense = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  fullwidth = false;

  @property({ type: Boolean, reflect: true, attribute: 'expand-content' })
  expandContent = false;

  @property({ type: String })
  icon?: FusionIconName | string;

  @property({ type: Boolean, reflect: true, attribute: 'trailing-icon' })
  trailingIcon = false;

  @property({ type: String })
  type: FusionButtonType = 'button';

  @property({ type: String })
  label?: string;

  private getEffectiveVariant(): 'contained' | 'outlined' | 'ghost' {
    if (this.variant === 'outlined' || this.variant === 'ghost' || this.variant === 'contained') {
      return this.variant;
    }
    return 'contained';
  }

  private getEffectiveColor(): FusionButtonColor {
    if (this.color) {
      return this.color;
    }
    if (this.variant === 'secondary' || this.variant === 'danger' || this.variant === 'primary') {
      return this.variant;
    }
    return 'primary';
  }

  protected override willUpdate(): void {
    this.dataset.effectiveVariant = this.getEffectiveVariant();
    this.dataset.effectiveColor = this.getEffectiveColor();
  }

  private handleClick(event: MouseEvent): void {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.dispatchEvent(
      new CustomEvent<FusionButtonClickDetail>('fusion-click', {
        detail: {
          variant: this.variant,
          color: this.getEffectiveColor(),
          originalEvent: event,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const effectiveVariant = this.getEffectiveVariant();
    const effectiveColor = this.getEffectiveColor();
    const iconEl = this.icon ? html`<fwc-icon name=${this.icon}></fwc-icon>` : nothing;

    return html`
      <button
        part="button"
        type=${this.type}
        data-variant=${effectiveVariant}
        data-color=${effectiveColor}
        data-size=${this.size}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        ${!this.trailingIcon ? iconEl : nothing}
        <slot>${this.label ?? ''}</slot>
        ${this.trailingIcon ? iconEl : nothing}
      </button>
    `;
  }
}

export function defineFusionButton(): void {
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_BUTTON_TAG)) {
    customElements.define(FUSION_BUTTON_TAG, FusionButton);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_BUTTON_TAG]: FusionButton;
  }
}
