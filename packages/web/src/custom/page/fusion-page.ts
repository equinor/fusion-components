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
    }

    .page {
      display: grid;
      grid-template-areas:
        'header'
        'main'
        'footer';
      grid-template-rows: auto 1fr auto;
      grid-template-columns: 1fr;
      height: 100%;
    }

    slot[name='header'] {
      grid-area: header;
    }

    main {
      grid-area: main;
      min-width: 0;
      overflow: hidden;
      overflow-y: auto;
    }

    slot[name='main']::slotted(:first-child) {
      min-height: 100%;
    }

    slot[name='footer'] {
      grid-area: footer;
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
