import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionIcon, type FusionIconName } from '../icon/fusion-icon.js';

export const FUSION_EMPTY_STATE_TAG = 'fwc-empty-state';

export type FusionEmptyStateVariant = 'neutral' | 'info' | 'warning' | 'danger';

const DEFAULT_VARIANT_ICON: Partial<Record<FusionEmptyStateVariant, FusionIconName>> = {
  info: 'info_circle',
  warning: 'warning_outlined',
  danger: 'error_outlined',
};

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
 * Structured empty, zero-results, or error state card styled with EDS v2
 * Light/Dark surface, border, and semantic icon tokens.
 *
 * @element fwc-empty-state
 * @slot icon - Optional custom icon or illustration.
 * @slot - Optional supplementary detail content rendered below the description.
 * @slot actions - Optional action controls (buttons, links) rendered at the bottom.
 */
export class FusionEmptyState extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: inherit;
    }

    [hidden] {
      display: none;
    }

    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--eds-spacing-vertical-sm, 0.75rem);
      padding-block: var(--fusion-empty-state-pad-y, 2.5rem);
      padding-inline: var(--fusion-empty-state-pad-x, 1.5rem);
      border-radius: var(
        --fusion-empty-state-radius,
        var(--eds-spacing-border-radius-rounded, 0.5rem)
      );
      border: 1px dashed var(--eds-color-border-neutral-subtle, #d4d4d4);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      box-sizing: border-box;
      --_es-icon-bg: var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1);
      --_es-icon-color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .container[data-compact] {
      gap: var(--eds-spacing-vertical-xs, 0.5rem);
      padding-block: var(--fusion-empty-state-compact-pad-y, 1.25rem);
      padding-inline: var(--fusion-empty-state-compact-pad-x, 1rem);
    }

    .container[data-variant='info'] {
      border-color: var(--eds-color-border-info-subtle, #8cc3df);
      --_es-icon-bg: var(--eds-color-bg-info-surface, #d5eaf4);
      --_es-icon-color: var(--eds-color-text-info-subtle, #004f75);
    }

    .container[data-variant='warning'] {
      border-color: var(--eds-color-border-warning-subtle, #f7b87a);
      --_es-icon-bg: var(--eds-color-bg-warning-surface, #ffe7d6);
      --_es-icon-color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .container[data-variant='danger'] {
      border-color: var(--eds-color-border-danger-subtle, #f29a9a);
      --_es-icon-bg: var(--eds-color-bg-danger-surface, #ffc1c1);
      --_es-icon-color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .icon-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: 9999px;
      background-color: var(--_es-icon-bg);
      color: var(--_es-icon-color);
      flex-shrink: 0;
      --fusion-icon-size: 24px;
    }

    .container[data-compact] .icon-wrap {
      width: 36px;
      height: 36px;
      --fusion-icon-size: 18px;
    }

    .heading {
      margin: 0;
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      font-size: var(--eds-typography-header-lg-font-size, 1.125rem);
      line-height: var(--eds-typography-header-lg-line-height-default, 1.5rem);
      font-weight: 600;
    }

    .container[data-compact] .heading {
      font-size: var(--eds-typography-ui-body-lg-font-size, 0.95rem);
      line-height: 1.35rem;
    }

    .description {
      margin: 0;
      max-width: 46ch;
      color: var(--eds-color-text-neutral-subtle, #565656);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.35rem);
    }

    .container[data-compact] .description {
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.8125rem);
    }

    .body {
      max-width: 48ch;
      color: var(--eds-color-text-neutral-subtle, #565656);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.35rem);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      margin-top: var(--eds-spacing-vertical-2xs, 0.25rem);
    }
  `;

  /** Primary title describing the empty or error state. */
  @property({ type: String })
  heading = '';

  /** Secondary explanatory copy shown under the heading. */
  @property({ type: String })
  description = '';

  /** Optional EDS icon name rendered inside `<fwc-icon>`. */
  @property({ type: String, reflect: true })
  icon?: FusionIconName;

  /** Semantic visual tone (`neutral`, `info`, `warning`, `danger`). */
  @property({ type: String, reflect: true })
  variant: FusionEmptyStateVariant = 'neutral';

  /** Reduces padding, icon medallion size, and spacing for tight containers. */
  @property({ type: Boolean, reflect: true })
  compact = false;

  private handleSlotChange(): void {
    this.requestUpdate();
  }

  override render() {
    const resolvedIcon = this.icon || DEFAULT_VARIANT_ICON[this.variant];
    const hasCustomIcon = hasNamedSlotChild(this, 'icon');
    const showIcon = hasCustomIcon || Boolean(resolvedIcon);
    const hasBody = hasDefaultSlotContent(this);
    const hasActions = hasNamedSlotChild(this, 'actions');
    const role = this.variant === 'danger' ? 'alert' : 'status';

    return html`
      <div
        class="container"
        part="container"
        role=${role}
        data-variant=${this.variant}
        ?data-compact=${this.compact}
      >
        <div class="icon-wrap" part="icon" ?hidden=${!showIcon}>
          <slot name="icon" @slotchange=${this.handleSlotChange}>
            ${resolvedIcon ? html`<fwc-icon name=${resolvedIcon}></fwc-icon>` : nothing}
          </slot>
        </div>

        ${this.heading ? html`<h3 class="heading" part="heading">${this.heading}</h3>` : nothing}

        ${
          this.description
            ? html`<p class="description" part="description">${this.description}</p>`
            : nothing
        }

        <div class="body" part="body" ?hidden=${!hasBody}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!hasActions}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `;
  }
}

export function defineFusionEmptyState(): void {
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_EMPTY_STATE_TAG)) {
    customElements.define(FUSION_EMPTY_STATE_TAG, FusionEmptyState);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_EMPTY_STATE_TAG]: FusionEmptyState;
  }
}
