import { css, html, LitElement } from 'lit';

export const FUSION_PAGE_TAG = 'fusion-page';

/**
 * Application page shell composing header, scrollable main content, and footer regions.
 *
 * @element fusion-page
 * @slot header - Optional sticky page header (`fusion-page-header`).
 * @slot main - Primary page content.
 * @slot footer - Optional page footer.
 */
export class FusionPage extends LitElement {
  static override styles = css`
    :host {
      display: block;
      height: 100%;
      width: 100%;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      background-color: var(--eds-color-bg-neutral-canvas);
    }

    .page {
      display: grid;
      grid-template-rows: auto minmax(0, 1fr) auto;
      min-height: 100%;
      height: 100%;
    }

    main {
      min-width: 0;
      padding: var(--eds-spacing-vertical-md) var(--eds-spacing-horizontal-md);
      box-sizing: border-box;
      overflow: auto;
    }

    ::slotted([slot='footer']) {
      border-top: 1px solid var(--eds-color-border-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-surface);
      padding: var(--eds-spacing-vertical-sm) var(--eds-spacing-horizontal-md);
    }
  `;

  override render() {
    return html`
      <section class="page" part="page">
        <slot name="header"></slot>
        <main part="main">
          <slot name="main"></slot>
          <slot></slot>
        </main>
        <slot name="footer"></slot>
      </section>
    `;
  }
}

export function defineFusionPage(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PAGE_TAG)) {
    customElements.define(FUSION_PAGE_TAG, FusionPage);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PAGE_TAG]: FusionPage;
  }
}
