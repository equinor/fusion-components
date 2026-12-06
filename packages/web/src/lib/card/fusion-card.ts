import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_CARD_TAG = 'fwc-card';

export type FusionCardVariant = 'default' | 'info' | 'warning' | 'danger' | 'success';
export type FusionCardElevation = 'none' | 'raised' | 'overlay';
export type FusionCardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface FusionCardClickDetail {
  variant: FusionCardVariant;
  originalEvent: Event;
}

function hasNamedSlotChild(host: HTMLElement, slotName: string): boolean {
  for (const child of host.children) {
    if (child.getAttribute('slot') === slotName) {
      return true;
    }
  }
  return false;
}

function hasDefaultSlotContent(host: HTMLElement): boolean {
  for (const node of host.childNodes) {
    if (node instanceof Element) {
      if (!node.hasAttribute('slot')) {
        return true;
      }
    } else if (node.nodeType === Node.TEXT_NODE && (node.textContent?.trim().length ?? 0) > 0) {
      return true;
    }
  }
  return false;
}

/**
 * Fusion surface card styled with EDS v2 surface, border, elevation, and spacing tokens.
 *
 * @element fwc-card
 * @slot media - Optional full-bleed top media content.
 * @slot header - Optional header row (falls back to `heading` and `subheading` props).
 * @slot - Main card body content.
 * @slot actions - Optional footer action row.
 * @fires fusion-click - Fired when an interactive/clickable card is activated via click or keyboard.
 */
export class FusionCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: inherit;
      --_card-pad-y: var(--eds-spacing-inset-md-vertical-squared, 1rem);
      --_card-pad-x: var(--eds-spacing-inset-md-horizontal, 1rem);
    }

    :host([padding='none']) {
      --_card-pad-y: 0;
      --_card-pad-x: 0;
    }

    :host([padding='sm']) {
      --_card-pad-y: var(--eds-spacing-inset-sm-vertical-squared, 0.75rem);
      --_card-pad-x: var(--eds-spacing-inset-sm-horizontal, 0.75rem);
    }

    :host([padding='lg']) {
      --_card-pad-y: var(--eds-spacing-inset-lg-vertical-squared, 1.25rem);
      --_card-pad-x: var(--eds-spacing-inset-lg-horizontal, 1.25rem);
    }

    .card {
      display: flex;
      flex-direction: column;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      overflow: hidden;
      box-sizing: border-box;
      transition:
        border-color 140ms ease,
        box-shadow 140ms ease,
        background-color 140ms ease;
    }

    /* ── Semantic variants ── */
    .card[data-variant='info'] {
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      border-color: var(--eds-color-border-info-subtle, #8cc3df);
    }

    .card[data-variant='warning'] {
      background-color: var(--eds-color-bg-warning-surface, #ffe7d6);
      border-color: var(--eds-color-border-warning-subtle, #f7b87a);
    }

    .card[data-variant='danger'] {
      background-color: var(--eds-color-bg-danger-surface, #ffc1c1);
      border-color: var(--eds-color-border-danger-subtle, #f29a9a);
    }

    .card[data-variant='success'] {
      background-color: var(--eds-color-bg-success-surface, #e6faec);
      border-color: var(--eds-color-border-success-subtle, #8ed89a);
    }

    /* ── Elevation ── */
    .card[data-elevation='raised'] {
      box-shadow: var(
        --eds-elevation-low,
        0px 1px 8px 0px rgba(0, 0, 0, 0.2),
        0px 4px 8px 3px rgba(0, 0, 0, 0.12)
      );
    }

    .card[data-elevation='overlay'] {
      box-shadow: var(
        --eds-elevation-high,
        0px 4px 12px 0px rgba(0, 0, 0, 0.2),
        0px 12px 16px 6px rgba(0, 0, 0, 0.12)
      );
    }

    /* ── Interactive affordance ── */
    .card[data-interactive] {
      cursor: pointer;
    }

    .card[data-interactive]:hover {
      border-color: var(--eds-color-border-accent-strong, #21767e);
    }

    .card[data-interactive]:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #6fb6e9);
      outline-offset: 2px;
    }

    /* ── Sections ── */
    .media[hidden],
    .header[hidden],
    .body[hidden],
    .actions[hidden] {
      display: none;
    }

    .media ::slotted(*) {
      display: block;
      width: 100%;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 0.75rem);
      padding-block-start: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }

    .header-titles {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-4xs, 0.125rem);
      min-width: 0;
    }

    .heading {
      margin: 0;
      font-size: var(--eds-typography-header-md-font-size, 1rem);
      line-height: var(--eds-typography-header-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-header-md-font-weight-bolder, 500);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .subheading {
      margin: 0;
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      line-height: var(--eds-typography-ui-body-sm-line-height-default, 1rem);
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .body {
      flex: 1 1 auto;
      padding-block: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }

    .actions {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      padding-block-end: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }
  `;

  /** Semantic surface variant (`default`, `info`, `warning`, `danger`, `success`). */
  @property({ type: String, reflect: true })
  variant: FusionCardVariant = 'default';

  /** Surface shadow elevation (`none`, `raised`, `overlay`). */
  @property({ type: String, reflect: true })
  elevation: FusionCardElevation = 'none';

  /** Internal inset padding scale (`none`, `sm`, `md`, `lg`). */
  @property({ type: String, reflect: true })
  padding: FusionCardPadding = 'md';

  /** Enables hover, focus-visible, and keyboard click affordance. */
  @property({ type: Boolean, reflect: true })
  interactive = false;

  /** Alias for `interactive`. */
  @property({ type: Boolean, reflect: true })
  clickable = false;

  /** Optional heading rendered when no `slot="header"` content is supplied. */
  @property({ type: String })
  heading?: string;

  /** Optional subheading rendered beneath `heading`. */
  @property({ type: String })
  subheading?: string;

  private get isInteractive(): boolean {
    return this.interactive || this.clickable;
  }

  private handleSlotChange(): void {
    this.requestUpdate();
  }

  private emitClick(originalEvent: Event): void {
    if (!this.isInteractive) {
      return;
    }
    const detail: FusionCardClickDetail = {
      variant: this.variant,
      originalEvent,
    };
    this.dispatchEvent(new CustomEvent('fusion-click', { detail, bubbles: true, composed: true }));
  }

  private handleClick(event: MouseEvent): void {
    this.emitClick(event);
  }

  private handleKeyDown(event: KeyboardEvent): void {
    if (!this.isInteractive || event.target !== event.currentTarget) {
      return;
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.emitClick(event);
    }
  }

  override render() {
    const hasMedia = hasNamedSlotChild(this, 'media');
    const hasHeader = hasNamedSlotChild(this, 'header');
    const hasBody = hasDefaultSlotContent(this);
    const hasActions = hasNamedSlotChild(this, 'actions');
    const showHeader = hasHeader || Boolean(this.heading) || Boolean(this.subheading);
    const interactive = this.isInteractive;

    return html`
      <div
        class="card"
        part="card"
        data-variant=${this.variant}
        data-elevation=${this.elevation}
        ?data-interactive=${interactive}
        role=${interactive ? 'button' : nothing}
        tabindex=${interactive ? '0' : nothing}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="media" part="media" ?hidden=${!hasMedia}>
          <slot name="media" @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="header" part="header" ?hidden=${!showHeader}>
          <slot name="header" @slotchange=${this.handleSlotChange}>
            <div class="header-titles">
              ${this.heading ? html`<h3 class="heading" part="heading">${this.heading}</h3>` : nothing}
              ${this.subheading ? html`<p class="subheading" part="subheading">${this.subheading}</p>` : nothing}
            </div>
          </slot>
        </div>

        <div class="body" part="body" ?hidden=${!hasBody && (showHeader || hasMedia || hasActions)}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!hasActions}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `;
  }
}

export function defineFusionCard(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_CARD_TAG)) {
    customElements.define(FUSION_CARD_TAG, FusionCard);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_CARD_TAG]: FusionCard;
  }
}
