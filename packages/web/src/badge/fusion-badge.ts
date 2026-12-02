import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export type FusionBadgeTone = 'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
export type FusionBadgeEmphasis = 'subtle' | 'strong';
export type FusionBadgeSize = 'sm' | 'md';

export const FUSION_BADGE_TAG = 'fusion-badge';

/**
 * Fusion status badge styled with Equinor Design System (EDS) v2 CSS tokens.
 *
 * @element fusion-badge
 * @slot - Badge label content.
 */
export class FusionBadge extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    span {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs);
      border-radius: var(--eds-spacing-border-radius-pill);
      border: 1px solid transparent;
      font-family: inherit;
      font-weight: 500;
      line-height: 1.2;
      white-space: nowrap;
    }

    span[data-size='sm'] {
      padding-block: var(--eds-spacing-vertical-4xs);
      padding-inline: var(--eds-spacing-horizontal-xs);
      font-size: 0.75rem;
    }

    span[data-size='md'] {
      padding-block: var(--eds-spacing-vertical-3xs);
      padding-inline: var(--eds-spacing-horizontal-sm);
      font-size: 0.8125rem;
    }

    /* Subtle emphasis */
    span[data-tone='neutral'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-neutral-surface);
      border-color: var(--eds-color-border-neutral-medium);
      color: var(--eds-color-text-neutral-strong);
    }

    span[data-tone='accent'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-accent-surface);
      border-color: var(--eds-color-border-accent-medium);
      color: var(--eds-color-text-accent-strong);
    }

    span[data-tone='info'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-info-surface);
      border-color: var(--eds-color-border-info-medium);
      color: var(--eds-color-text-info-strong);
    }

    span[data-tone='success'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-success-surface);
      border-color: var(--eds-color-border-success-medium);
      color: var(--eds-color-text-success-strong);
    }

    span[data-tone='warning'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-warning-surface);
      border-color: var(--eds-color-border-warning-medium);
      color: var(--eds-color-text-warning-strong);
    }

    span[data-tone='danger'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-danger-surface);
      border-color: var(--eds-color-border-danger-medium);
      color: var(--eds-color-text-danger-strong);
    }

    /* Strong emphasis */
    span[data-tone='neutral'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-neutral-fill-emphasis-default);
      color: var(--eds-color-text-neutral-strong-on-emphasis);
    }

    span[data-tone='accent'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default);
      color: var(--eds-color-text-accent-strong-on-emphasis);
    }

    span[data-tone='info'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-info-fill-emphasis-default);
      color: var(--eds-color-text-info-strong-on-emphasis);
    }

    span[data-tone='success'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-success-fill-emphasis-default);
      color: var(--eds-color-text-success-strong-on-emphasis);
    }

    span[data-tone='warning'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-warning-fill-emphasis-default);
      color: var(--eds-color-text-warning-strong-on-emphasis);
    }

    span[data-tone='danger'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-danger-fill-emphasis-default);
      color: var(--eds-color-text-danger-strong-on-emphasis);
    }
  `;

  @property({ type: String, reflect: true })
  tone: FusionBadgeTone = 'neutral';

  @property({ type: String, reflect: true })
  emphasis: FusionBadgeEmphasis = 'subtle';

  @property({ type: String, reflect: true })
  size: FusionBadgeSize = 'md';

  override render() {
    return html`
      <span
        part="badge"
        data-tone=${this.tone}
        data-emphasis=${this.emphasis}
        data-size=${this.size}
      >
        <slot></slot>
      </span>
    `;
  }
}

export function defineFusionBadge(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_BADGE_TAG)) {
    customElements.define(FUSION_BADGE_TAG, FusionBadge);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_BADGE_TAG]: FusionBadge;
  }
}
