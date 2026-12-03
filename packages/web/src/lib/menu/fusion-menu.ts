import {
  autoUpdate,
  computePosition,
  flip,
  offset as floatingOffset,
  type Placement,
  shift,
} from '@floating-ui/dom';
import { css, html, LitElement } from 'lit';
import { property, query } from 'lit/decorators.js';
import { defineFusionList, type FusionList, type FusionListIndex } from '../list/fusion-list.js';
import { FusionListItem } from '../list/fusion-list-item.js';

export const FUSION_MENU_TAG = 'fusion-menu';

/**
 * Floating menu overlay built on `@floating-ui/dom` and `<fusion-list>` with
 * EDS v2 elevation and surface tokens (replaces `@material/mwc-menu`).
 *
 * @element fusion-menu
 * @slot - `<fusion-list-item>`, `<fusion-check-list-item>`, or `<fusion-divider>` elements.
 * @fires opened - Dispatched when the menu opens.
 * @fires closed - Dispatched when the menu closes.
 * @fires action - Dispatched when an item is chosen.
 * @fires selected - Dispatched when selection updates.
 */
export class FusionMenu extends LitElement {
  static override styles = css`
    :host {
      display: contents;
      font-family: inherit;
    }

    .surface {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--fusion-menu-z-index, 1100);
      width: max-content;
      min-width: var(--fusion-menu-min-width, 112px);
      max-height: var(--fusion-menu-max-height, 20rem);
      overflow-y: auto;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      box-shadow: var(--eds-elevation-high, 0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14));
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(-4px);
      transition: opacity 120ms ease, transform 120ms ease;
    }

    .surface.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateY(0);
    }

    .surface.inline {
      position: relative;
      top: auto;
      left: auto;
      transform: none;
      width: max-content;
    }

    .surface.inline:not(.open) {
      display: none;
    }

    :host([fullwidth]) .surface.inline {
      width: 100%;
    }
  `;

  @property({ type: Boolean, reflect: true })
  open = false;

  @property({ attribute: false })
  anchor: HTMLElement | null = null;

  @property({ type: String, reflect: true })
  placement: Placement = 'bottom-start';

  @property({ type: Boolean, reflect: true })
  multi = false;

  @property({ type: Boolean, reflect: true })
  activatable = false;

  @property({ type: Boolean, reflect: true })
  fullwidth = false;

  @property({ type: Boolean, attribute: 'stay-open-on-body-click' })
  stayOpenOnBodyClick = false;

  @property({ type: String, attribute: 'inner-role' })
  innerRole: 'menu' | 'listbox' = 'menu';

  @property({ type: String, attribute: 'inner-aria-label' })
  innerAriaLabel: string | null = null;

  @query('.surface')
  private surfaceEl?: HTMLElement;

  @query('fusion-list')
  private listEl?: FusionList;

  private cleanupAutoUpdate?: () => void;

  get items(): FusionListItem[] {
    return Array.from(this.children).filter(
      (child): child is FusionListItem => child instanceof FusionListItem,
    );
  }

  get selected(): FusionListItem | FusionListItem[] | null {
    const selected = this.items.filter((item) => item.selected);
    return this.multi ? selected : (selected[0] ?? null);
  }

  get index(): FusionListIndex {
    if (this.multi) {
      const set = new Set<number>();
      this.items.forEach((item, idx) => {
        if (item.selected) {
          set.add(idx);
        }
      });
      return set;
    }
    return this.items.findIndex((item) => item.selected);
  }

  show(): void {
    this.open = true;
  }

  close(): void {
    this.open = false;
  }

  select(index: FusionListIndex): void {
    this.listEl?.select(index);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopPositioning();
    document.removeEventListener('pointerdown', this.handleDocumentPointerDown);
    document.removeEventListener('keydown', this.handleDocumentKeydown);
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.startPositioning();
        document.addEventListener('pointerdown', this.handleDocumentPointerDown);
        document.addEventListener('keydown', this.handleDocumentKeydown);
        this.dispatchEvent(new CustomEvent('opened', { bubbles: true, composed: true }));
      } else {
        this.stopPositioning();
        document.removeEventListener('pointerdown', this.handleDocumentPointerDown);
        document.removeEventListener('keydown', this.handleDocumentKeydown);
        if (changed.get('open') === true) {
          this.dispatchEvent(new CustomEvent('closed', { bubbles: true, composed: true }));
        }
      }
    } else if (
      this.open &&
      (changed.has('anchor') || changed.has('placement') || changed.has('fullwidth'))
    ) {
      this.startPositioning();
    }
  }

  private startPositioning(): void {
    this.stopPositioning();
    const surface = this.surfaceEl;
    if (!surface || !this.anchor) {
      return;
    }
    const anchor = this.anchor;
    const update = () => {
      if (this.fullwidth) {
        const width = `${anchor.getBoundingClientRect().width}px`;
        surface.style.width = width;
        surface.style.minWidth = width;
      } else {
        surface.style.width = '';
        surface.style.minWidth = '';
      }
      void computePosition(anchor, surface, {
        placement: this.placement,
        strategy: 'fixed',
        middleware: [floatingOffset(4), flip(), shift({ padding: 8 })],
      }).then(({ x, y }) => {
        surface.style.left = `${x}px`;
        surface.style.top = `${y}px`;
      });
    };
    this.cleanupAutoUpdate = autoUpdate(anchor, surface, update);
    update();
  }

  private stopPositioning(): void {
    this.cleanupAutoUpdate?.();
    this.cleanupAutoUpdate = undefined;
  }

  private readonly handleDocumentPointerDown = (event: PointerEvent): void => {
    if (!this.open || this.stayOpenOnBodyClick) {
      return;
    }
    const path = event.composedPath();
    if (!path.includes(this) && (!this.anchor || !path.includes(this.anchor))) {
      this.open = false;
    }
  };

  private readonly handleDocumentKeydown = (event: KeyboardEvent): void => {
    if (this.open && event.key === 'Escape') {
      this.open = false;
    }
  };

  private handleAction(event: CustomEvent<{ index: number }>): void {
    if (!this.multi) {
      this.open = false;
    }
    this.dispatchEvent(
      new CustomEvent('action', {
        detail: event.detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const inlineClass = this.anchor ? '' : 'inline';
    return html`
      <div class="surface ${this.open ? 'open' : ''} ${inlineClass}" part="surface">
        <fusion-list
          .multi=${this.multi}
          .activatable=${this.activatable}
          .innerRole=${this.innerRole}
          .innerAriaLabel=${this.innerAriaLabel}
          wrap-focus
          @action=${this.handleAction}
        >
          <slot></slot>
        </fusion-list>
      </div>
    `;
  }
}

export function defineFusionMenu(): void {
  defineFusionList();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_MENU_TAG)) {
    customElements.define(FUSION_MENU_TAG, FusionMenu);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_MENU_TAG]: FusionMenu;
  }
}
