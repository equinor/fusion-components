import { fullscreen, fullscreen_exit } from '@equinor/eds-icons';
import { css, html, LitElement, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';
import { registerIcons } from '../icon/fusion-icon.js';
import { defineFusionIconButton } from '../icon-button/fusion-icon-button.js';

export const FUSION_SIDE_SHEET_TAG = 'fwc-side-sheet';

export type FusionSideSheetCloseReason = 'escape' | 'backdrop' | 'close-button' | 'api';

export interface FusionSideSheetCloseDetail {
  reason: FusionSideSheetCloseReason;
}

export interface FusionSideSheetResizeDetail {
  width: number;
}

const DEFAULT_MIN_WIDTH = 480;
const KEYBOARD_RESIZE_STEP = 24;

const booleanAttrConverter = {
  fromAttribute(value: string | null): boolean {
    if (value === null) {
      return false;
    }
    return value.toLowerCase() !== 'false';
  },
  toAttribute(value: boolean): string | null {
    return value ? '' : null;
  },
};

/**
 * Fusion slide-over SideSheet ported from `@equinor/fusion-react-side-sheet`
 * into a Lit 3 web component styled with EDS v2 tokens.
 *
 * Features native Pointer Events left-edge drag resizing, optional fullscreen
 * toggle, portal header offset variables (`--fwc-side-sheet-top` /
 * `--header-height`), modal scrim or non-blocking mode, and full Light/Dark
 * EDS v2 token support.
 *
 * @element fwc-side-sheet
 * @slot indicator - Optional colored accent indicator in the header.
 * @slot title - Header title content (falls back to `heading`).
 * @slot subtitle - Header subtitle content (falls back to `sub-heading`).
 * @slot actions - Extra header action controls rendered left of fullscreen/close.
 * @slot - Scrollable main side-sheet body content.
 * @fires close - Dispatched with `{ reason }` when the side sheet closes.
 * @fires fusion-close - Composed bubbling alias of `close` with `{ reason }`.
 * @fires resize - Dispatched with `{ width }` when drag or keyboard resizing finishes.
 * @fires fusion-resize - Composed bubbling alias of `resize` with `{ width }`.
 */
export class FusionSideSheet extends LitElement {
  static override styles = css`
    :host {
      display: contents;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }

    .scrim {
      position: fixed;
      inset: 0;
      z-index: var(--fwc-side-sheet-z-index, 1100);
      background: var(--fwc-side-sheet-backdrop, rgba(0, 0, 0, 0.48));
    }

    .scrim.animated {
      animation: fwc-scrim-in 220ms ease forwards;
    }

    .panel {
      position: fixed;
      right: 0;
      top: var(--fwc-side-sheet-top, var(--custom-header-height, var(--header-height, 0px)));
      height: var(
        --fwc-side-sheet-height,
        var(
          --custom-side-sheet-height,
          calc(
            100vh -
              var(--fwc-side-sheet-top, var(--custom-header-height, var(--header-height, 0px)))
          )
        )
      );
      max-width: 100vw;
      z-index: calc(var(--fwc-side-sheet-z-index, 1100) + 1);
      display: flex;
      flex-direction: column;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      border-left: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      box-shadow: var(
        --eds-elevation-high,
        -4px 0 16px rgba(0, 0, 0, 0.16),
        -2px 0 6px rgba(0, 0, 0, 0.1)
      );
      box-sizing: border-box;
      overflow: hidden;
    }

    .panel.animated {
      animation: fwc-sheet-in 260ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .panel.resizing {
      user-select: none;
    }

    .panel.fullscreen {
      top: 0;
      height: 100vh;
      width: 100vw !important;
      border-left: 0;
    }

    .resize-handle {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 14px;
      cursor: ew-resize;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 20;
      touch-action: none;
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
      background: transparent;
      border: 0;
      padding: 0;
      transition: background-color 120ms ease, color 120ms ease;
    }

    .resize-handle:hover,
    .resize-handle:focus-visible,
    .panel.resizing .resize-handle {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, rgba(0, 0, 0, 0.04));
    }

    .resize-handle:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -2px;
    }

    .panel.fullscreen .resize-handle {
      display: none;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      min-height: var(--fwc-side-sheet-header-height, var(--side-sheet-header-height, 3rem));
      padding: var(--fwc-side-sheet-header-padding, var(--side-sheet-header-padding, 1rem));
      padding-inline-start: calc(
        var(--fwc-side-sheet-header-padding, var(--side-sheet-header-padding, 1rem)) + 6px
      );
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
      z-index: 10;
    }

    .header-floating {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs, 4px);
      z-index: 15;
    }

    .header-leading {
      display: flex;
      align-items: center;
      min-width: 0;
      flex: 1 1 auto;
    }

    .header-leading[hidden] {
      display: none;
    }

    .indicator {
      width: 8px;
      height: 3rem;
      margin-inline-end: var(--eds-spacing-horizontal-md, 1rem);
      border-radius: 2px;
      flex-shrink: 0;
    }

    .titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
      gap: 2px;
    }

    .title {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 500;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .subtitle {
      margin: 0;
      font-size: 0.75rem;
      line-height: 1.4;
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .header-controls {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs, 4px);
      flex-shrink: 0;
    }

    .content {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: var(--fwc-side-sheet-content-padding, var(--side-sheet-content-padding, 1rem));
      padding-inline-start: calc(
        var(--fwc-side-sheet-content-padding, var(--side-sheet-content-padding, 1rem)) + 6px
      );
      box-sizing: border-box;
    }

    @keyframes fwc-scrim-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes fwc-sheet-in {
      from {
        transform: translateX(100%);
      }
      to {
        transform: translateX(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .scrim.animated,
      .panel.animated {
        animation: none;
      }
    }
  `;

  /** Controls whether the side sheet is visible. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Alias for `open` matching `@equinor/fusion-react-side-sheet` (`isOpen` / `is-open`). */
  @property({ attribute: 'is-open', converter: booleanAttrConverter })
  get isOpen(): boolean {
    return this.open;
  }
  set isOpen(value: boolean) {
    this.open = Boolean(value);
  }

  /** Allows closing via backdrop scrim click and Escape key. */
  @property({ converter: booleanAttrConverter, reflect: true })
  dismissible = true;

  /** Alias for `dismissible` (`isDismissable` / `is-dismissable`). */
  @property({ attribute: 'is-dismissable', converter: booleanAttrConverter })
  get isDismissable(): boolean {
    return this.dismissible;
  }
  set isDismissable(value: boolean) {
    this.dismissible = Boolean(value);
  }

  /** Enables slide-in and scrim fade animations (HTML attribute: `animate`). */
  @property({ attribute: 'animate', converter: booleanAttrConverter, reflect: true })
  animated = true;

  /** When true, renders the backdrop scrim behind the side sheet. */
  @property({ converter: booleanAttrConverter, reflect: true })
  modal = true;

  /** Minimum panel width in pixels. */
  @property({ type: Number, attribute: 'min-width' })
  minWidth = DEFAULT_MIN_WIDTH;

  /** Optional initial or controlled panel width in pixels. */
  @property({ type: Number })
  width?: number;

  /** Optional maximum panel width in pixels (defaults to viewport width). */
  @property({ type: Number, attribute: 'max-width' })
  maxWidth?: number;

  /** Displays the built-in fullscreen toggle control in the header. */
  @property({ type: Boolean, attribute: 'enable-fullscreen', reflect: true })
  enableFullscreen = false;

  /** Header title text used when `slot="title"` is not provided. */
  @property({ type: String })
  heading?: string;

  /** Header subtitle text used when `slot="subtitle"` is not provided. */
  @property({ type: String, attribute: 'sub-heading' })
  subHeading?: string;

  /** Accent bar color used when `slot="indicator"` is not provided. */
  @property({ type: String, attribute: 'indicator-color' })
  indicatorColor?: string;

  @state()
  private panelWidth = DEFAULT_MIN_WIDTH;

  @state()
  private resizing = false;

  @state()
  private fullscreen = false;

  @state()
  private hasTitleSlot = false;

  @state()
  private hasSubtitleSlot = false;

  @state()
  private hasIndicatorSlot = false;

  @query('.panel')
  private panelEl?: HTMLDivElement;

  private dragStartX = 0;
  private dragStartWidth = DEFAULT_MIN_WIDTH;
  private activePointerId?: number;
  private dragHandleEl?: HTMLElement;

  /** Current effective panel width in pixels (clamped to min/max bounds). */
  get currentWidth(): number {
    return this.clampWidth(this.panelWidth);
  }

  /** Whether the side sheet is currently expanded to fullscreen. */
  get isFullscreen(): boolean {
    return this.fullscreen;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this.panelWidth = this.resolveInitialWidth();
    if (typeof document !== 'undefined') {
      document.addEventListener('fullscreenchange', this.handleFullscreenChange);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeDocumentKeyListener();
    this.stopPointerResize(false);
    if (typeof document !== 'undefined') {
      document.removeEventListener('fullscreenchange', this.handleFullscreenChange);
    }
  }

  protected override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('width') || changed.has('minWidth') || changed.has('maxWidth')) {
      const target =
        changed.has('width') && this.width !== undefined
          ? this.width
          : Math.max(this.panelWidth, this.getMinWidth());
      this.panelWidth = this.clampWidth(target);
    }
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.syncSlotPresence();
        this.addDocumentKeyListener();
      } else {
        this.removeDocumentKeyListener();
        this.stopPointerResize(false);
        if (this.fullscreen) {
          this.exitFullscreen();
        }
      }
    }
  }

  /** Opens the side sheet. */
  show(): void {
    this.open = true;
  }

  /** Closes the side sheet and dispatches `close` / `fusion-close`. */
  close(reason: FusionSideSheetCloseReason = 'api'): void {
    this.requestClose(reason);
  }

  /** Toggles fullscreen mode on the side sheet panel. */
  toggleFullscreen(): void {
    if (this.fullscreen) {
      this.exitFullscreen();
    } else {
      this.enterFullscreen();
    }
  }

  private getMinWidth(): number {
    return Number.isFinite(this.minWidth) && this.minWidth > 0 ? this.minWidth : DEFAULT_MIN_WIDTH;
  }

  private getMaxWidth(): number {
    const viewport =
      typeof window !== 'undefined' && Number.isFinite(window.innerWidth) && window.innerWidth > 0
        ? window.innerWidth
        : Number.POSITIVE_INFINITY;
    const explicitMax =
      this.maxWidth !== undefined && Number.isFinite(this.maxWidth) && this.maxWidth > 0
        ? this.maxWidth
        : Number.POSITIVE_INFINITY;
    return Math.max(this.getMinWidth(), Math.min(viewport, explicitMax));
  }

  private clampWidth(candidate: number): number {
    const min = this.getMinWidth();
    const max = this.getMaxWidth();
    return Math.round(Math.min(max, Math.max(min, candidate)));
  }

  private resolveInitialWidth(): number {
    const base =
      this.width !== undefined && Number.isFinite(this.width) ? this.width : this.getMinWidth();
    return this.clampWidth(base);
  }

  private addDocumentKeyListener(): void {
    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', this.handleDocumentKeyDown);
    }
  }

  private removeDocumentKeyListener(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', this.handleDocumentKeyDown);
    }
  }

  private readonly handleDocumentKeyDown = (event: KeyboardEvent): void => {
    if (!this.open || !this.dismissible || event.key !== 'Escape') {
      return;
    }
    event.preventDefault();
    this.requestClose('escape');
  };

  private readonly handleFullscreenChange = (): void => {
    if (typeof document === 'undefined') {
      return;
    }
    if (!document.fullscreenElement && this.fullscreen && this.panelEl) {
      // Only sync down when exiting native browser fullscreen.
      this.fullscreen = false;
    } else if (document.fullscreenElement === this.panelEl) {
      this.fullscreen = true;
    }
  };

  private enterFullscreen(): void {
    this.fullscreen = true;
    if (this.panelEl && typeof this.panelEl.requestFullscreen === 'function') {
      Promise.resolve(this.panelEl.requestFullscreen()).catch(() => {
        // Keep CSS fullscreen active when the browser or test runtime rejects requestFullscreen.
      });
    }
  }

  private exitFullscreen(): void {
    this.fullscreen = false;
    if (
      typeof document !== 'undefined' &&
      document.fullscreenElement &&
      typeof document.exitFullscreen === 'function'
    ) {
      Promise.resolve(document.exitFullscreen()).catch(() => {
        // Ignore exit errors when fullscreen was CSS-only.
      });
    }
  }

  private handleScrimClick(): void {
    if (this.modal && this.dismissible) {
      this.requestClose('backdrop');
    }
  }

  private handleCloseClick(): void {
    this.requestClose('close-button');
  }

  private requestClose(reason: FusionSideSheetCloseReason): void {
    if (!this.open) {
      return;
    }
    this.open = false;
    this.removeDocumentKeyListener();
    this.stopPointerResize(false);
    if (this.fullscreen) {
      this.exitFullscreen();
    }

    const detail: FusionSideSheetCloseDetail = { reason };
    this.dispatchEvent(
      new CustomEvent<FusionSideSheetCloseDetail>('close', {
        detail,
        bubbles: false,
        composed: true,
      }),
    );
    this.dispatchEvent(
      new CustomEvent<FusionSideSheetCloseDetail>('fusion-close', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleResizePointerDown(event: PointerEvent): void {
    if (event.button !== 0 && event.pointerType === 'mouse') {
      return;
    }
    event.preventDefault();
    event.stopPropagation();

    this.dragStartX = event.clientX;
    this.dragStartWidth = this.currentWidth;
    this.resizing = true;
    this.activePointerId = event.pointerId;

    // Event currentTarget is the resize handle element.
    const handle = event.currentTarget as HTMLElement | null;
    this.dragHandleEl = handle ?? undefined;
    if (handle && typeof handle.setPointerCapture === 'function') {
      try {
        handle.setPointerCapture(event.pointerId);
      } catch {
        // Synthetic pointer events in unit tests may not have an active pointer id.
      }
    }

    window.addEventListener('pointermove', this.handleWindowPointerMove);
    window.addEventListener('pointerup', this.handleWindowPointerUp);
    window.addEventListener('pointercancel', this.handleWindowPointerUp);
  }

  private readonly handleWindowPointerMove = (event: PointerEvent): void => {
    if (!this.resizing) {
      return;
    }
    const delta = this.dragStartX - event.clientX;
    this.panelWidth = this.clampWidth(this.dragStartWidth + delta);
  };

  private readonly handleWindowPointerUp = (): void => {
    this.stopPointerResize(true);
  };

  private stopPointerResize(emitEvent: boolean): void {
    if (!this.resizing) {
      return;
    }
    window.removeEventListener('pointermove', this.handleWindowPointerMove);
    window.removeEventListener('pointerup', this.handleWindowPointerUp);
    window.removeEventListener('pointercancel', this.handleWindowPointerUp);

    if (
      this.dragHandleEl &&
      this.activePointerId !== undefined &&
      typeof this.dragHandleEl.releasePointerCapture === 'function'
    ) {
      try {
        this.dragHandleEl.releasePointerCapture(this.activePointerId);
      } catch {
        // Ignore if capture was already released.
      }
    }

    this.activePointerId = undefined;
    this.dragHandleEl = undefined;
    this.resizing = false;

    if (emitEvent) {
      this.emitResize();
    }
  }

  private handleResizeKeyDown(event: KeyboardEvent): void {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }
    event.preventDefault();
    const delta = event.key === 'ArrowLeft' ? KEYBOARD_RESIZE_STEP : -KEYBOARD_RESIZE_STEP;
    const next = this.clampWidth(this.currentWidth + delta);
    if (next !== this.panelWidth) {
      this.panelWidth = next;
      this.emitResize();
    }
  }

  private emitResize(): void {
    const detail: FusionSideSheetResizeDetail = { width: this.currentWidth };
    this.dispatchEvent(
      new CustomEvent<FusionSideSheetResizeDetail>('resize', {
        detail,
        bubbles: false,
        composed: true,
      }),
    );
    this.dispatchEvent(
      new CustomEvent<FusionSideSheetResizeDetail>('fusion-resize', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private slotHasContent(slot: HTMLSlotElement | null): boolean {
    if (!slot) {
      return false;
    }
    return slot.assignedNodes({ flatten: true }).some((node) => {
      return node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim());
    });
  }

  private syncSlotPresence(): void {
    this.hasTitleSlot = this.slotHasContent(
      this.renderRoot.querySelector<HTMLSlotElement>('slot[name="title"]'),
    );
    this.hasSubtitleSlot = this.slotHasContent(
      this.renderRoot.querySelector<HTMLSlotElement>('slot[name="subtitle"]'),
    );
    this.hasIndicatorSlot = this.slotHasContent(
      this.renderRoot.querySelector<HTMLSlotElement>('slot[name="indicator"]'),
    );
  }

  private handleTitleSlotChange(event: Event): void {
    // Event target is the title slot element emitting slotchange.
    this.hasTitleSlot = this.slotHasContent(event.target as HTMLSlotElement);
  }

  private handleSubtitleSlotChange(event: Event): void {
    // Event target is the subtitle slot element emitting slotchange.
    this.hasSubtitleSlot = this.slotHasContent(event.target as HTMLSlotElement);
  }

  private handleIndicatorSlotChange(event: Event): void {
    // Event target is the indicator slot element emitting slotchange.
    this.hasIndicatorSlot = this.slotHasContent(event.target as HTMLSlotElement);
  }

  private renderControls() {
    return html`
      <slot name="actions"></slot>
      ${
        this.enableFullscreen
          ? html`
              <fwc-icon-button
                part="fullscreen-button"
                icon=${this.fullscreen ? 'fullscreen_exit' : 'fullscreen'}
                size="small"
                color="neutral"
                label=${this.fullscreen ? 'Exit full screen' : 'Full screen'}
                @click=${this.toggleFullscreen}
              ></fwc-icon-button>
            `
          : nothing
      }
      <fwc-icon-button
        part="close-button"
        icon="close"
        size="small"
        color="neutral"
        label="Close side sheet"
        @click=${this.handleCloseClick}
      ></fwc-icon-button>
    `;
  }

  override render() {
    if (!this.open) {
      return nothing;
    }

    const hasHeaderInfo =
      this.hasTitleSlot ||
      this.hasSubtitleSlot ||
      this.hasIndicatorSlot ||
      Boolean(this.heading) ||
      Boolean(this.subHeading) ||
      Boolean(this.indicatorColor);

    const panelClasses = [
      'panel',
      this.animated ? 'animated' : '',
      this.resizing ? 'resizing' : '',
      this.fullscreen ? 'fullscreen' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const panelStyle = this.fullscreen ? {} : { width: `${this.currentWidth}px` };

    return html`
      ${
        this.modal
          ? html`
              <div
                class="scrim ${this.animated ? 'animated' : ''}"
                part="scrim"
                @click=${this.handleScrimClick}
              ></div>
            `
          : nothing
      }
      <aside
        class=${panelClasses}
        part="panel"
        role="dialog"
        aria-modal=${this.modal ? 'true' : 'false'}
        aria-label=${!this.hasTitleSlot && this.heading ? this.heading : nothing}
        style=${styleMap(panelStyle)}
      >
        <div
          class="resize-handle"
          part="resize-handle"
          role="separator"
          tabindex="0"
          aria-orientation="vertical"
          aria-label="Resize side sheet"
          aria-valuemin=${this.getMinWidth()}
          aria-valuemax=${Number.isFinite(this.getMaxWidth()) ? this.getMaxWidth() : nothing}
          aria-valuenow=${this.currentWidth}
          @pointerdown=${this.handleResizePointerDown}
          @keydown=${this.handleResizeKeyDown}
        >
          <svg
            width="14"
            height="25"
            viewBox="0 0 14 25"
            fill="none"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="4"
              y="4"
              width="2"
              height="17"
              rx="1"
              fill="currentColor"
            />
            <rect
              x="8"
              y="4"
              width="2"
              height="17"
              rx="1"
              fill="currentColor"
            />
          </svg>
        </div>

        <header class=${hasHeaderInfo ? 'header' : 'header-floating'} part="header">
          <div class="header-leading" ?hidden=${!hasHeaderInfo}>
            <slot name="indicator" @slotchange=${this.handleIndicatorSlotChange}>
              ${
                this.indicatorColor
                  ? html`
                      <span
                        class="indicator"
                        part="indicator"
                        style=${styleMap({ backgroundColor: this.indicatorColor })}
                      ></span>
                    `
                  : nothing
              }
            </slot>
            <div class="titles">
              <slot name="title" @slotchange=${this.handleTitleSlotChange}>
                ${this.heading ? html`<h2 class="title" part="title">${this.heading}</h2>` : nothing}
              </slot>
              <slot name="subtitle" @slotchange=${this.handleSubtitleSlotChange}>
                ${
                  this.subHeading
                    ? html`<p class="subtitle" part="subtitle">${this.subHeading}</p>`
                    : nothing
                }
              </slot>
            </div>
          </div>
          <div class="header-controls" part="controls">${this.renderControls()}</div>
        </header>

        <div class="content" part="content">
          <slot></slot>
        </div>
      </aside>
    `;
  }
}

export function defineFusionSideSheet(): void {
  registerIcons({ fullscreen, fullscreen_exit });
  defineFusionIconButton();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_SIDE_SHEET_TAG)) {
    customElements.define(FUSION_SIDE_SHEET_TAG, FusionSideSheet);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SIDE_SHEET_TAG]: FusionSideSheet;
  }
}
