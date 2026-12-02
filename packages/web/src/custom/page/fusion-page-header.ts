import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_PAGE_HEADER_TAG = 'fusion-page-header';

/**
 * Sticky page header with breadcrumbs, title, actions, and toolbar slots that
 * can collapse compactly on scroll.
 *
 * @element fusion-page-header
 * @slot breadcrumbs - Optional breadcrumb trail.
 * @slot title - Page heading.
 * @slot actions - Right-aligned action buttons.
 * @slot toolbar - Secondary filter/navigation bar.
 */
export class FusionPageHeader extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 10;
      background-color: var(--eds-color-bg-neutral-surface);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle);
      color: var(--eds-color-text-neutral-strong);
      font-family: inherit;
    }

    header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas:
        'breadcrumbs actions'
        'title actions'
        'toolbar toolbar';
      align-items: center;
      gap: var(--eds-spacing-vertical-2xs) var(--eds-spacing-horizontal-md);
      padding: var(--eds-spacing-vertical-md) var(--eds-spacing-horizontal-md);
      transition: padding 150ms ease;
    }

    header.collapsed {
      padding: var(--eds-spacing-vertical-xs) var(--eds-spacing-horizontal-md);
    }

    .breadcrumbs {
      grid-area: breadcrumbs;
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    .title {
      grid-area: title;
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.3;
    }

    header.collapsed .title {
      font-size: 1rem;
    }

    .actions {
      grid-area: actions;
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
    }

    .toolbar {
      grid-area: toolbar;
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm);
    }
  `;

  @property({ type: Boolean, reflect: true })
  collapsed = false;

  override render() {
    return html`
      <header class=${this.collapsed ? 'collapsed' : 'expanded'} part="header">
        <div class="breadcrumbs"><slot name="breadcrumbs"></slot></div>
        <div class="title"><slot name="title"></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
        <div class="toolbar"><slot name="toolbar"></slot></div>
      </header>
    `;
  }
}

export function defineFusionPageHeader(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PAGE_HEADER_TAG)) {
    customElements.define(FUSION_PAGE_HEADER_TAG, FusionPageHeader);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PAGE_HEADER_TAG]: FusionPageHeader;
  }
}
