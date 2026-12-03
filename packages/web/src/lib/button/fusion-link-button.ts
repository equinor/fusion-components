import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { defineFusionIcon, type FusionIconName } from '../icon/fusion-icon.js';

export const FUSION_LINK_BUTTON_TAG = 'fusion-link-button';

export type FusionLinkButtonTarget = '_blank' | '_parent' | '_self' | '_top';
export type FusionLinkButtonVariant = 'contained' | 'outlined' | 'ghost';
export type FusionLinkButtonColor = 'primary' | 'secondary' | 'danger';

/**
 * Anchor link styled identically to `fusion-button` with EDS v2 tokens.
 *
 * @element fusion-link-button
 */
export class FusionLinkButton extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      --_btn-bg: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-emphasis-active, #003b40);
      --_btn-color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      --_btn-border: transparent;
      --_btn-height: 2.25rem;
      --_btn-padding-x: var(--eds-spacing-horizontal-md, 1rem);
      --_btn-font-size: 0.875rem;
    }

    :host([fullwidth]) {
      display: flex;
      width: 100%;
    }

    :host([color='secondary']) {
      --_btn-bg: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-emphasis-hover, #182530);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-emphasis-active, #0f1820);
      --_btn-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    :host([color='danger']) {
      --_btn-bg: var(--eds-color-bg-danger-fill-emphasis-default, #eb0000);
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-emphasis-hover, #b30d2f);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-emphasis-active, #8c0a24);
      --_btn-color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
    }

    :host([variant='outlined']) {
      --_btn-bg: transparent;
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
      --_btn-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_btn-border: var(--eds-color-border-accent-strong, #21767e);
    }

    :host([variant='outlined'][color='secondary']) {
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #e6eaed);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-muted-active, #d5dce0);
      --_btn-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --_btn-border: var(--eds-color-border-neutral-strong, #696969);
    }

    :host([variant='outlined'][color='danger']) {
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffebee);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffcdd2);
      --_btn-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --_btn-border: var(--eds-color-border-danger-strong, #c6002d);
    }

    :host([variant='ghost']) {
      --_btn-bg: transparent;
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
      --_btn-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_btn-border: transparent;
    }

    :host([variant='ghost'][color='secondary']) {
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #e6eaed);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-muted-active, #d5dce0);
      --_btn-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    :host([variant='ghost'][color='danger']) {
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffebee);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffcdd2);
      --_btn-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    :host([dense]) {
      --_btn-height: 1.5rem;
      --_btn-padding-x: 0.5rem;
      --_btn-font-size: 0.75rem;
    }

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      width: 100%;
      min-height: var(--_btn-height);
      height: var(--_btn-height);
      padding: 0 var(--_btn-padding-x);
      border: 1px solid var(--_btn-border);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      background-color: var(--_btn-bg);
      color: var(--_btn-color);
      font-family: inherit;
      font-size: var(--_btn-font-size);
      font-weight: 500;
      line-height: 1.2;
      text-decoration: none;
      cursor: pointer;
      box-sizing: border-box;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    :host([expand-content]) a,
    :host([expandcontent]) a {
      justify-content: space-between;
    }

    a:hover:not([aria-disabled='true']) {
      background-color: var(--_btn-bg-hover);
    }

    a:active:not([aria-disabled='true']) {
      background-color: var(--_btn-bg-active);
    }

    a:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    a[aria-disabled='true'] {
      pointer-events: none;
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      color: var(--eds-color-text-disabled, #6f6f6f);
      border-color: var(--eds-color-border-disabled, #bebebe);
    }

    :host([variant='outlined']) a[aria-disabled='true'] {
      background-color: transparent;
      border-color: var(--eds-color-border-disabled, #bebebe);
    }

    :host([variant='ghost']) a[aria-disabled='true'] {
      background-color: transparent;
      border-color: transparent;
    }

    fusion-icon {
      width: 1.125rem;
      height: 1.125rem;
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

  @property({ type: String })
  href = '';

  @property({ type: String })
  target?: FusionLinkButtonTarget;

  @property({ type: String })
  rel?: string;

  @property({ type: String })
  label?: string;

  @property({ type: String, reflect: true })
  variant: FusionLinkButtonVariant = 'contained';

  @property({ type: String, reflect: true })
  color: FusionLinkButtonColor = 'primary';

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

  @property({ type: Boolean, attribute: 'trailing-icon' })
  trailingIcon = false;

  override render() {
    const iconEl = this.icon ? html`<fusion-icon name=${this.icon}></fusion-icon>` : nothing;
    const relValue = this.rel ?? (this.target === '_blank' ? 'noopener noreferrer' : undefined);
    return html`
      <a
        part="link"
        href=${ifDefined(this.disabled ? undefined : this.href || undefined)}
        target=${ifDefined(this.target)}
        rel=${ifDefined(relValue)}
        aria-disabled=${this.disabled ? 'true' : 'false'}
        tabindex=${this.disabled ? -1 : 0}
      >
        ${
          !this.trailingIcon
            ? html`<slot name="icon">${iconEl}</slot>`
            : html`<slot name="icon"></slot>`
        }
        <slot>${this.label ?? ''}</slot>
        ${
          this.trailingIcon
            ? html`<slot name="trailingIcon">${iconEl}</slot>`
            : html`<slot name="trailingIcon"></slot>`
        }
      </a>
    `;
  }
}

export function defineFusionLinkButton(): void {
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_LINK_BUTTON_TAG)) {
    customElements.define(FUSION_LINK_BUTTON_TAG, FusionLinkButton);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_LINK_BUTTON_TAG]: FusionLinkButton;
  }
}
