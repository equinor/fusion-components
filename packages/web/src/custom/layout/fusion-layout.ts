import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_LAYOUT_TAG = 'fusion-layout';

/**
 * Fusion two-column layout container with optional sidebar slot, styled with EDS v2 tokens.
 *
 * @element fusion-layout
 * @slot sidebar - Optional navigation/filter sidebar content.
 * @slot content - Primary application content.
 */
export class FusionLayout extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      background-color: var(--eds-color-bg-neutral-canvas);
    }

    .layout {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      min-height: 100%;
    }

    .layout.with-sidebar {
      grid-template-columns: minmax(220px, var(--fusion-layout-sidebar-width, 280px)) minmax(0, 1fr);
    }

    .sidebar {
      border-inline-end: 1px solid var(--eds-color-border-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-surface);
      padding: var(--eds-spacing-vertical-md) var(--eds-spacing-horizontal-md);
      box-sizing: border-box;
    }

    .content {
      padding: var(--eds-spacing-vertical-md) var(--eds-spacing-horizontal-md);
      box-sizing: border-box;
      min-width: 0;
    }

    @media (max-width: 768px) {
      .layout.with-sidebar {
        grid-template-columns: minmax(0, 1fr);
      }

      .sidebar {
        border-inline-end: 0;
        border-bottom: 1px solid var(--eds-color-border-neutral-subtle);
      }
    }
  `;

  @property({ type: Boolean, reflect: true })
  sidebar = false;

  override render() {
    return html`
      <div class="layout ${this.sidebar ? 'with-sidebar' : ''}" part="layout">
        ${
          this.sidebar
            ? html`<aside class="sidebar" part="sidebar"><slot name="sidebar"></slot></aside>`
            : nothing
        }
        <div class="content" part="content">
          <slot name="content"></slot>
          <slot></slot>
        </div>
      </div>
    `;
  }
}

export function defineFusionLayout(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_LAYOUT_TAG)) {
    customElements.define(FUSION_LAYOUT_TAG, FusionLayout);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_LAYOUT_TAG]: FusionLayout;
  }
}
