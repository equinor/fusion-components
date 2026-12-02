import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_DIVIDER_TAG = 'fusion-divider';

export type FusionDividerOrientation = 'horizontal' | 'vertical';
export type FusionDividerVariant = 'full' | 'medium' | 'list';
export type FusionDividerSpacing = 'small' | 'medium' | 'large';
export type FusionDividerColor = 'subtle' | 'medium' | 'strong';

/**
 * Fusion horizontal or vertical separator styled with EDS v2 tokens.
 *
 * @element fusion-divider
 */
export class FusionDivider extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
    }

    :host([orientation='vertical']) {
      display: inline-flex;
      width: auto;
      height: 100%;
      align-self: stretch;
    }

    .line {
      border: 0;
      margin: 0;
      background-color: var(--eds-color-border-neutral-subtle);
      width: 100%;
      height: 1px;
    }

    .line[data-color='medium'] {
      background-color: var(--eds-color-border-neutral-medium);
    }

    .line[data-color='strong'] {
      background-color: var(--eds-color-border-neutral-strong);
    }

    .line[data-orientation='horizontal'][data-spacing='small'] {
      margin-block: var(--eds-spacing-vertical-xs);
    }

    .line[data-orientation='horizontal'][data-spacing='medium'] {
      margin-block: var(--eds-spacing-vertical-md);
    }

    .line[data-orientation='horizontal'][data-spacing='large'] {
      margin-block: var(--eds-spacing-vertical-lg);
    }

    .line[data-orientation='horizontal'][data-variant='medium'] {
      margin-inline: var(--eds-spacing-horizontal-md);
      width: calc(100% - 2 * var(--eds-spacing-horizontal-md));
    }

    .line[data-orientation='horizontal'][data-variant='list'] {
      margin-inline-start: var(--eds-spacing-horizontal-2xl);
      width: calc(100% - var(--eds-spacing-horizontal-2xl));
    }

    .line[data-orientation='vertical'] {
      width: 1px;
      height: auto;
      min-height: 1rem;
    }

    .line[data-orientation='vertical'][data-spacing='small'] {
      margin-inline: var(--eds-spacing-horizontal-xs);
    }

    .line[data-orientation='vertical'][data-spacing='medium'] {
      margin-inline: var(--eds-spacing-horizontal-md);
    }

    .line[data-orientation='vertical'][data-spacing='large'] {
      margin-inline: var(--eds-spacing-horizontal-lg);
    }
  `;

  @property({ type: String, reflect: true })
  orientation: FusionDividerOrientation = 'horizontal';

  @property({ type: String, reflect: true })
  variant: FusionDividerVariant = 'full';

  @property({ type: String, reflect: true })
  spacing: FusionDividerSpacing = 'medium';

  @property({ type: String, reflect: true })
  color: FusionDividerColor = 'subtle';

  override render() {
    return html`
      <div
        class="line"
        part="line"
        role="separator"
        aria-orientation=${this.orientation}
        data-orientation=${this.orientation}
        data-variant=${this.variant}
        data-spacing=${this.spacing}
        data-color=${this.color}
      ></div>
    `;
  }
}

export function defineFusionDivider(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_DIVIDER_TAG)) {
    customElements.define(FUSION_DIVIDER_TAG, FusionDivider);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_DIVIDER_TAG]: FusionDivider;
  }
}
