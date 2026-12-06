import {
  autoUpdate,
  computePosition,
  flip,
  arrow as floatingArrow,
  offset as floatingOffset,
  shift,
} from '@floating-ui/dom';
import { css, html, LitElement, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';

export const FUSION_TOOLTIP_TAG = 'fwc-tooltip';

export type FusionTooltipPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface FusionTooltipToggleDetail {
  open: boolean;
}

let tooltipIdCounter = 0;

function resolveBaseSide(placement: string): FusionTooltipPlacement {
  const side = placement.split('-')[0];
  if (side === 'bottom' || side === 'left' || side === 'right') {
    return side;
  }
  return 'top';
}

function hasNamedSlotChild(host: HTMLElement, slotName: string): boolean {
  for (const child of host.children) {
    if (child.getAttribute('slot') === slotName) {
      return true;
    }
  }
  return false;
}

const FOCUSABLE_SELECTOR =
  'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

function resolveFocusableTrigger(el: HTMLElement): HTMLElement {
  if (el.matches(FOCUSABLE_SELECTOR) || el.tagName.includes('-')) {
    return el;
  }
  return el.querySelector<HTMLElement>(FOCUSABLE_SELECTOR) ?? el;
}

/**
 * Accessible hover/focus tooltip powered by `@floating-ui/dom` and EDS v2
 * Light/Dark high-contrast tokens.
 *
 * @element fwc-tooltip
 * @slot - Trigger element that opens the tooltip on pointer hover or keyboard focus.
 * @slot content - Optional rich tooltip content (overrides `content` and `title` text).
 * @fires toggle - Dispatched with `{ open: boolean }` when open state changes via user interaction.
 */
export class FusionTooltip extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
      position: relative;
      font-family: inherit;
    }

    .trigger {
      display: inline-flex;
      align-items: center;
    }

    .tooltip {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--fusion-tooltip-z-index, 1100);
      max-width: var(--fusion-tooltip-max-width, 280px);
      padding: var(--eds-spacing-vertical-2xs, 0.25rem) var(--eds-spacing-horizontal-xs, 0.5rem);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--fusion-tooltip-bg, var(--eds-color-text-neutral-strong, #1d1d1d));
      color: var(
        --fusion-tooltip-color,
        var(--eds-color-text-neutral-strong-on-emphasis, #ffffff)
      );
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      line-height: var(--eds-typography-ui-body-sm-line-height-default, 1rem);
      font-weight: 500;
      box-shadow: var(
        --eds-elevation-high,
        0px 4px 12px 0px rgba(0, 0, 0, 0.2),
        0px 12px 16px 6px rgba(0, 0, 0, 0.12)
      );
      pointer-events: none;
      opacity: 0;
      visibility: hidden;
      transition: opacity 100ms ease;
      box-sizing: border-box;
      overflow-wrap: break-word;
    }

    .tooltip.open {
      opacity: 1;
      visibility: visible;
    }

    .arrow {
      position: absolute;
      width: 8px;
      height: 8px;
      background-color: var(--fusion-tooltip-bg, var(--eds-color-text-neutral-strong, #1d1d1d));
      transform: rotate(45deg);
      pointer-events: none;
    }
  `;

  private readonly tooltipId = `fwc-tooltip-${++tooltipIdCounter}`;
  private tooltipTitleValue = '';
  private enterTimer?: ReturnType<typeof setTimeout>;
  private cleanupAutoUpdate?: () => void;
  private managedAriaTarget?: HTMLElement;
  private managedAriaValue?: string;

  /** Primary tooltip text content. */
  @property({ type: String })
  content = '';

  /**
   * Fallback tooltip text (compatible with native `title` prop/attribute).
   * The native `title` DOM attribute is stripped immediately to prevent duplicate browser tooltips.
   */
  @property({ type: String, attribute: 'title', noAccessor: true })
  override get title(): string {
    return this.tooltipTitleValue;
  }

  override set title(value: string) {
    const next = value ?? '';
    const old = this.tooltipTitleValue;
    if (old !== next) {
      this.tooltipTitleValue = next;
      this.requestUpdate('title', old);
    }
    if (this.hasAttribute('title')) {
      this.removeAttribute('title');
    }
  }

  /** Preferred placement relative to the trigger (`top`, `bottom`, `left`, `right`). */
  @property({ type: String, reflect: true })
  placement: FusionTooltipPlacement = 'top';

  /** Hover delay in milliseconds before opening (default `250`). */
  @property({ type: Number, attribute: 'enter-delay' })
  enterDelay = 250;

  /** Disables the tooltip and prevents it from opening. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Controls whether the tooltip is currently open. */
  @property({ type: Boolean, reflect: true })
  open = false;

  @state()
  private resolvedPlacement: FusionTooltipPlacement = 'top';

  @query('.trigger')
  private triggerEl?: HTMLElement;

  @query('.tooltip')
  private tooltipEl?: HTMLElement;

  @query('.arrow')
  private arrowEl?: HTMLElement;

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'title') {
      if (newVal !== null) {
        this.title = newVal;
      }
      return;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  override connectedCallback(): void {
    super.connectedCallback();
    const attrTitle = this.getAttribute('title');
    if (attrTitle !== null) {
      this.title = attrTitle;
    }
    if (this.hasUpdated) {
      this.syncTriggerAriaDescription();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.clearEnterTimer();
    this.stopPositioning();
    this.clearManagedAriaDescription();
    document.removeEventListener('keydown', this.handleDocumentKeyDown);
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('disabled') && this.disabled) {
      this.clearEnterTimer();
      if (this.open) {
        this.open = false;
      }
    }

    this.syncTriggerAriaDescription();

    if (
      changed.has('open') ||
      changed.has('disabled') ||
      changed.has('placement') ||
      changed.has('content') ||
      changed.has('title')
    ) {
      if (this.isEffectivelyOpen) {
        this.startPositioning();
        document.addEventListener('keydown', this.handleDocumentKeyDown);
      } else {
        this.stopPositioning();
        document.removeEventListener('keydown', this.handleDocumentKeyDown);
      }
    }
  }

  private get effectiveText(): string {
    return this.content || this.tooltipTitleValue;
  }

  private get accessibleDescriptionText(): string {
    const direct = this.effectiveText.trim();
    if (direct.length > 0) {
      return direct;
    }
    const contentSlot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot[name="content"]');
    const assigned = contentSlot
      ? contentSlot.assignedNodes({ flatten: true })
      : Array.from(this.children).filter((child) => child.getAttribute('slot') === 'content');
    const text = assigned
      .map((node) => node.textContent ?? '')
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    return text;
  }

  private getSlottedTriggerTarget(): HTMLElement | undefined {
    const defaultSlot = this.shadowRoot?.querySelector<HTMLSlotElement>('slot:not([name])');
    const assigned = defaultSlot
      ? defaultSlot.assignedElements({ flatten: true })
      : Array.from(this.children).filter((child) => !child.hasAttribute('slot'));
    for (const el of assigned) {
      if (el instanceof HTMLElement) {
        return resolveFocusableTrigger(el);
      }
    }
    return undefined;
  }

  private clearManagedAriaDescription(): void {
    if (
      this.managedAriaTarget &&
      this.managedAriaTarget.getAttribute('aria-description') === this.managedAriaValue
    ) {
      this.managedAriaTarget.removeAttribute('aria-description');
    }
    this.managedAriaTarget = undefined;
    this.managedAriaValue = undefined;
  }

  private syncTriggerAriaDescription(): void {
    const target = this.getSlottedTriggerTarget();
    const description = this.disabled ? '' : this.accessibleDescriptionText;

    if (this.managedAriaTarget && this.managedAriaTarget !== target) {
      this.clearManagedAriaDescription();
    }

    if (!target || !description) {
      this.clearManagedAriaDescription();
      return;
    }

    const existing = target.getAttribute('aria-description');
    const isManagedBySelf = target === this.managedAriaTarget && existing === this.managedAriaValue;
    if (existing !== null && !isManagedBySelf) {
      return;
    }

    if (existing !== description) {
      target.setAttribute('aria-description', description);
    }
    this.managedAriaTarget = target;
    this.managedAriaValue = description;
  }

  private get hasContent(): boolean {
    return this.effectiveText.length > 0 || hasNamedSlotChild(this, 'content');
  }

  private get isEffectivelyOpen(): boolean {
    return this.open && !this.disabled && this.hasContent;
  }

  private clearEnterTimer(): void {
    if (this.enterTimer !== undefined) {
      clearTimeout(this.enterTimer);
      this.enterTimer = undefined;
    }
  }

  private setOpenState(next: boolean): void {
    if (next && (this.disabled || !this.hasContent)) {
      return;
    }
    if (this.open === next) {
      return;
    }
    this.open = next;
    const detail: FusionTooltipToggleDetail = { open: this.open };
    this.dispatchEvent(new CustomEvent('toggle', { detail, bubbles: true, composed: true }));
  }

  private startPositioning(): void {
    this.stopPositioning();
    if (!this.triggerEl || !this.tooltipEl) {
      return;
    }
    const trigger = this.triggerEl;
    const tooltip = this.tooltipEl;
    const arrow = this.arrowEl;

    const update = () => {
      const middleware = [
        floatingOffset(8),
        flip(),
        shift({ padding: 8 }),
        ...(arrow ? [floatingArrow({ element: arrow, padding: 6 })] : []),
      ];

      void computePosition(trigger, tooltip, {
        placement: this.placement,
        strategy: 'fixed',
        middleware,
      }).then(({ x, y, placement, middlewareData }) => {
        tooltip.style.left = `${Math.round(x)}px`;
        tooltip.style.top = `${Math.round(y)}px`;

        const baseSide = resolveBaseSide(placement);
        if (this.resolvedPlacement !== baseSide) {
          this.resolvedPlacement = baseSide;
        }

        if (arrow && middlewareData.arrow) {
          const { x: arrowX, y: arrowY } = middlewareData.arrow;
          const staticSideMap: Record<FusionTooltipPlacement, 'bottom' | 'top' | 'right' | 'left'> =
            {
              top: 'bottom',
              bottom: 'top',
              left: 'right',
              right: 'left',
            };
          const staticSide = staticSideMap[baseSide];
          arrow.style.left = arrowX != null ? `${Math.round(arrowX)}px` : '';
          arrow.style.top = arrowY != null ? `${Math.round(arrowY)}px` : '';
          arrow.style.right = '';
          arrow.style.bottom = '';
          arrow.style[staticSide] = '-4px';
        }
      });
    };

    this.cleanupAutoUpdate = autoUpdate(trigger, tooltip, update);
    update();
  }

  private stopPositioning(): void {
    this.cleanupAutoUpdate?.();
    this.cleanupAutoUpdate = undefined;
  }

  private handlePointerEnter(): void {
    if (this.disabled || !this.hasContent) {
      return;
    }
    this.clearEnterTimer();
    const delay = Number.isFinite(this.enterDelay) ? Math.max(0, this.enterDelay) : 250;
    if (delay === 0) {
      this.setOpenState(true);
      return;
    }
    this.enterTimer = setTimeout(() => {
      this.enterTimer = undefined;
      this.setOpenState(true);
    }, delay);
  }

  private handlePointerLeave(): void {
    this.clearEnterTimer();
    this.setOpenState(false);
  }

  private handleFocusIn(): void {
    this.clearEnterTimer();
    this.setOpenState(true);
  }

  private handleFocusOut(): void {
    this.clearEnterTimer();
    this.setOpenState(false);
  }

  private handleTriggerSlotChange(): void {
    this.syncTriggerAriaDescription();
  }

  private handleContentSlotChange(): void {
    this.requestUpdate();
    this.syncTriggerAriaDescription();
  }

  private readonly handleDocumentKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && this.open) {
      this.clearEnterTimer();
      this.setOpenState(false);
    }
  };

  override render() {
    const isOpen = this.isEffectivelyOpen;
    const describedBy = this.hasContent && !this.disabled ? this.tooltipId : nothing;

    return html`
      <span
        class="trigger"
        part="trigger"
        aria-describedby=${describedBy}
        @pointerenter=${this.handlePointerEnter}
        @pointerleave=${this.handlePointerLeave}
        @focusin=${this.handleFocusIn}
        @focusout=${this.handleFocusOut}
      >
        <slot @slotchange=${this.handleTriggerSlotChange}></slot>
      </span>
      <div
        id=${this.tooltipId}
        class="tooltip ${isOpen ? 'open' : ''}"
        part="tooltip"
        role="tooltip"
        data-placement=${this.resolvedPlacement}
        aria-hidden=${isOpen ? 'false' : 'true'}
      >
        <slot name="content" @slotchange=${this.handleContentSlotChange}>${this.effectiveText}</slot>
        <span class="arrow" part="arrow"></span>
      </div>
    `;
  }
}

export function defineFusionTooltip(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TOOLTIP_TAG)) {
    customElements.define(FUSION_TOOLTIP_TAG, FusionTooltip);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TOOLTIP_TAG]: FusionTooltip;
  }
}
