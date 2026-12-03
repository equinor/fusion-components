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
      height: 100%;
      font-family: inherit;
    }

    .layout {
      display: grid;
      grid-template-columns: 1fr;
      grid-template-rows: 1fr;
      height: 100%;
    }

    .layout.with-sidebar {
      grid-template-columns: min-content 1fr;
    }

    .sidebar {
      height: 100%;
      box-sizing: border-box;
    }

    .content {
      height: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    slot[name='content']::slotted(*),
    slot[name='sidebar']::slotted(*) {
      height: 100%;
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
