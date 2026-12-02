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

export const FUSION_POPOVER_TAG = 'fusion-popover';

export type FusionPopoverPlacement = Placement;
export type FusionPopoverTrigger = 'hover' | 'click';

/**
 * Floating popover anchored to its default slot using `@floating-ui/dom`
 * (replaces deprecated `@popperjs/core`).
 *
 * @element fusion-popover
 * @slot - Trigger / anchor element.
 * @slot popover - Floating popover content.
 * @fires toggle - Dispatched with `{ show: boolean }` when visibility changes.
 */
export class FusionPopover extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
      position: relative;
      font-family: inherit;
    }

    .anchor {
      display: inline-flex;
      align-items: center;
    }

    .popover {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--fusion-popover-z-index, 1000);
      min-width: 120px;
      padding: var(--eds-spacing-vertical-sm) var(--eds-spacing-horizontal-sm);
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 1px solid var(--eds-color-border-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-surface);
      color: var(--eds-color-text-neutral-strong);
      box-shadow: var(--eds-elevation-high);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms ease;
    }

    .popover.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }
  `;

  @property({ type: String, reflect: true })
  placement: FusionPopoverPlacement = 'bottom';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  show = false;

  @property({ type: Boolean, reflect: true })
  flip = true;

  @property({ attribute: false })
  offset: [number, number] = [0, 8];

  @property({ attribute: false })
  triggers: FusionPopoverTrigger[] = ['click'];

  @query('.anchor')
  private anchorEl?: HTMLElement;

  @query('.popover')
  private popoverEl?: HTMLElement;

  private cleanupAutoUpdate?: () => void;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.stopPositioning();
    document.removeEventListener('pointerdown', this.handleDocumentPointerDown);
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (
      changed.has('show') ||
      changed.has('disabled') ||
      changed.has('placement') ||
      changed.has('flip') ||
      changed.has('offset')
    ) {
      if (this.show && !this.disabled) {
        this.startPositioning();
        document.addEventListener('pointerdown', this.handleDocumentPointerDown);
      } else {
        this.stopPositioning();
        document.removeEventListener('pointerdown', this.handleDocumentPointerDown);
      }
    }
  }

  private startPositioning(): void {
    this.stopPositioning();
    if (!this.anchorEl || !this.popoverEl) {
      return;
    }
    const anchor = this.anchorEl;
    const popover = this.popoverEl;
    const update = () => {
      const [crossAxis, mainAxis] = this.offset ?? [0, 8];
      const middleware = [
        floatingOffset({ mainAxis, crossAxis }),
        ...(this.flip ? [flip()] : []),
        shift({ padding: 8 }),
      ];
      void computePosition(anchor, popover, {
        placement: this.placement,
        strategy: 'fixed',
        middleware,
      }).then(({ x, y }) => {
        popover.style.left = `${x}px`;
        popover.style.top = `${y}px`;
      });
    };
    this.cleanupAutoUpdate = autoUpdate(anchor, popover, update);
    update();
  }

  private stopPositioning(): void {
    this.cleanupAutoUpdate?.();
    this.cleanupAutoUpdate = undefined;
  }

  private setVisible(next: boolean): void {
    if (this.disabled || this.show === next) {
      return;
    }
    this.show = next;
    this.dispatchEvent(
      new CustomEvent('toggle', { detail: { show: this.show }, bubbles: true, composed: true }),
    );
  }

  private handleClick(): void {
    if (this.triggers.includes('click')) {
      this.setVisible(!this.show);
    }
  }

  private handleMouseEnter(): void {
    if (this.triggers.includes('hover')) {
      this.setVisible(true);
    }
  }

  private handleMouseLeave(): void {
    if (this.triggers.includes('hover')) {
      this.setVisible(false);
    }
  }

  private readonly handleDocumentPointerDown = (event: PointerEvent): void => {
    if (!this.show) {
      return;
    }
    const path = event.composedPath();
    if (!path.includes(this)) {
      this.setVisible(false);
    }
  };

  override render() {
    const isOpen = this.show && !this.disabled;
    return html`
      <span
        class="anchor"
        part="anchor"
        @click=${this.handleClick}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <slot></slot>
      </span>
      <div
        class="popover ${isOpen ? 'open' : ''}"
        part="popover"
        role="dialog"
        aria-hidden=${isOpen ? 'false' : 'true'}
      >
        <slot name="popover"></slot>
      </div>
    `;
  }
}

export function defineFusionPopover(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_POPOVER_TAG)) {
    customElements.define(FUSION_POPOVER_TAG, FusionPopover);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_POPOVER_TAG]: FusionPopover;
  }
}
