import { css, html, LitElement, nothing } from 'lit';
import { property, query } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';

export const FUSION_SPLIT_PANEL_TAG = 'fwc-split-panel';

export type FusionSplitPanelOrientation = 'horizontal' | 'vertical';

export interface FusionSplitPanelRepositionDetail {
  position: number;
  positionInPixels: number;
}

const DEFAULT_MIN_PERCENT = 15;
const DEFAULT_MAX_PERCENT = 85;
const DEFAULT_MIN_PIXELS = 160;
const DEFAULT_MAX_PIXELS = 600;
const KEYBOARD_PERCENT_STEP = 2;
const KEYBOARD_PERCENT_SHIFT_STEP = 10;
const KEYBOARD_PIXEL_STEP = 16;

function clamp(value: number, min: number, max: number): number {
  const lower = Math.min(min, max);
  const upper = Math.max(min, max);
  return Math.min(upper, Math.max(lower, value));
}

function roundTwo(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Resizable two-pane split panel styled with EDS v2 Light & Dark semantic tokens.
 *
 * Supports horizontal and vertical layouts, percentage or pixel sizing,
 * min/max bounds, optional snap points, Pointer Events dragging with an
 * iframe pointer-events shield, and full keyboard accessibility.
 *
 * @element fwc-split-panel
 * @slot start - Primary (left or top) pane content.
 * @slot end - Secondary (right or bottom) pane content.
 * @slot divider - Optional custom divider handle content.
 * @csspart base - Outer CSS Grid container.
 * @csspart start - Start pane wrapper.
 * @csspart end - End pane wrapper.
 * @csspart divider - Focusable drag separator bar.
 * @csspart handle - Default visual grip indicator inside the divider.
 * @fires reposition - Dispatched with `{ position, positionInPixels }` when resized.
 */
export class FusionSplitPanel extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      box-sizing: border-box;
      --fwc-split-panel-divider-width: 6px;
      --fwc-split-panel-divider-hit-area: 12px;
      --fwc-split-panel-divider-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      --fwc-split-panel-divider-active-color: var(
        --eds-color-bg-accent-fill-emphasis-default,
        #007079
      );
    }

    :host([dragging]) {
      user-select: none;
    }

    .base {
      display: grid;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      box-sizing: border-box;
    }

    .panel {
      position: relative;
      min-width: 0;
      min-height: 0;
      overflow: auto;
      box-sizing: border-box;
    }

    /* Shield nested iframes and interactive children so they cannot steal drag pointer events */
    :host([dragging]) .panel,
    :host([dragging]) ::slotted(*) {
      pointer-events: none;
    }

    .divider {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2;
      touch-action: none;
      background-color: var(--eds-color-bg-neutral-canvas, transparent);
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
      outline: none;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    .divider::before {
      content: '';
      position: absolute;
      background-color: var(--fwc-split-panel-divider-color);
      transition: background-color 120ms ease;
    }

    /* Expanded invisible hit target for comfortable pointer grabbing */
    .divider::after {
      content: '';
      position: absolute;
    }

    :host(:not([orientation='vertical'])) .divider {
      cursor: col-resize;
    }

    :host(:not([orientation='vertical'])) .divider::before {
      top: 0;
      bottom: 0;
      width: 1px;
    }

    :host(:not([orientation='vertical'])) .divider::after {
      top: 0;
      bottom: 0;
      left: calc((var(--fwc-split-panel-divider-hit-area) - var(--fwc-split-panel-divider-width)) / -2);
      right: calc((var(--fwc-split-panel-divider-hit-area) - var(--fwc-split-panel-divider-width)) / -2);
    }

    :host([orientation='vertical']) .divider {
      cursor: row-resize;
    }

    :host([orientation='vertical']) .divider::before {
      left: 0;
      right: 0;
      height: 1px;
    }

    :host([orientation='vertical']) .divider::after {
      left: 0;
      right: 0;
      top: calc((var(--fwc-split-panel-divider-hit-area) - var(--fwc-split-panel-divider-width)) / -2);
      bottom: calc((var(--fwc-split-panel-divider-hit-area) - var(--fwc-split-panel-divider-width)) / -2);
    }

    .handle {
      position: relative;
      z-index: 1;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--fwc-split-panel-divider-color);
      transition:
        background-color 120ms ease,
        transform 120ms ease;
    }

    :host(:not([orientation='vertical'])) .handle {
      width: 3px;
      height: 28px;
    }

    :host([orientation='vertical']) .handle {
      width: 28px;
      height: 3px;
    }

    .divider:hover:not([aria-disabled='true'])::before,
    .divider:focus-visible:not([aria-disabled='true'])::before,
    :host([dragging]) .divider::before {
      background-color: var(--fwc-split-panel-divider-active-color);
    }

    .divider:hover:not([aria-disabled='true']) .handle,
    .divider:focus-visible:not([aria-disabled='true']) .handle,
    :host([dragging]) .divider .handle {
      background-color: var(--fwc-split-panel-divider-active-color);
    }

    .divider:hover:not([aria-disabled='true']),
    :host([dragging]) .divider {
      background-color: var(--eds-color-bg-accent-fill-muted-default, rgba(0, 112, 121, 0.08));
      color: var(--fwc-split-panel-divider-active-color);
    }

    .divider:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -1px;
    }

    :host([disabled]) .divider {
      cursor: default;
      pointer-events: none;
    }

    :host([disabled]) .divider::before,
    :host([disabled]) .handle {
      background-color: var(--eds-color-border-disabled, #dcdcdc);
    }
  `;

  @property({ type: String, reflect: true })
  orientation: FusionSplitPanelOrientation = 'horizontal';

  @property({ type: Number })
  position = 50;

  @property({ type: Number, attribute: 'position-in-pixels' })
  positionInPixels?: number;

  @property({ type: Number })
  min?: number;

  @property({ type: Number })
  max?: number;

  /**
   * Optional space-separated snap positions (e.g. `"25% 50% 75%"` or `"200px 400px"`).
   */
  @property({ type: String })
  snap?: string;

  /** Distance in pixels within which pointer dragging snaps to a configured snap point. */
  @property({ type: Number, attribute: 'snap-threshold' })
  snapThreshold = 12;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: String })
  label = 'Resize panels';

  /** Reflected while a pointer drag operation is active (enables iframe pointer-events shield). */
  @property({ type: Boolean, reflect: true })
  dragging = false;

  @query('.divider')
  private dividerEl?: HTMLElement;

  private activePointerId?: number;

  private get isPixelMode(): boolean {
    return typeof this.positionInPixels === 'number' && Number.isFinite(this.positionInPixels);
  }

  private get effectiveMin(): number {
    if (typeof this.min === 'number' && Number.isFinite(this.min)) {
      return this.min;
    }
    return this.isPixelMode ? DEFAULT_MIN_PIXELS : DEFAULT_MIN_PERCENT;
  }

  private get effectiveMax(): number {
    if (typeof this.max === 'number' && Number.isFinite(this.max)) {
      return this.max;
    }
    return this.isPixelMode ? DEFAULT_MAX_PIXELS : DEFAULT_MAX_PERCENT;
  }

  private getContainerSize(): number {
    const rect = this.getBoundingClientRect();
    return this.orientation === 'vertical' ? rect.height : rect.width;
  }

  private parseSnapPoints(containerSize: number): number[] {
    if (!this.snap) {
      return [];
    }
    const points: number[] = [];
    for (const token of this.snap.trim().split(/\s+/)) {
      if (!token) {
        continue;
      }
      if (token.endsWith('%')) {
        const pct = Number.parseFloat(token.slice(0, -1));
        if (Number.isFinite(pct) && containerSize > 0) {
          points.push((pct / 100) * containerSize);
        }
      } else if (token.endsWith('px')) {
        const px = Number.parseFloat(token.slice(0, -2));
        if (Number.isFinite(px)) {
          points.push(px);
        }
      } else {
        const raw = Number.parseFloat(token);
        if (Number.isFinite(raw)) {
          points.push(this.isPixelMode ? raw : (raw / 100) * containerSize);
        }
      }
    }
    return points;
  }

  private applySnap(px: number, containerSize: number): number {
    const snapPoints = this.parseSnapPoints(containerSize);
    if (snapPoints.length === 0) {
      return px;
    }
    let closest = px;
    let smallestDelta = this.snapThreshold;
    for (const point of snapPoints) {
      const delta = Math.abs(point - px);
      if (delta <= smallestDelta) {
        smallestDelta = delta;
        closest = point;
      }
    }
    return closest;
  }

  private commitPosition(nextPercent: number, nextPixels: number): void {
    const roundedPercent = roundTwo(nextPercent);
    const roundedPixels = Math.round(nextPixels);

    const changed = this.isPixelMode
      ? this.positionInPixels !== roundedPixels || this.position !== roundedPercent
      : this.position !== roundedPercent;

    this.position = roundedPercent;
    if (this.isPixelMode) {
      this.positionInPixels = roundedPixels;
    }

    if (changed) {
      this.dispatchEvent(
        new CustomEvent<FusionSplitPanelRepositionDetail>('reposition', {
          detail: {
            position: roundedPercent,
            positionInPixels: roundedPixels,
          },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  private updateFromPointerCoordinate(rawPx: number, containerSize: number): void {
    const snappedPx = this.applySnap(rawPx, containerSize);
    if (this.isPixelMode) {
      const maxBound =
        containerSize > 0 ? Math.min(this.effectiveMax, containerSize) : this.effectiveMax;
      const clampedPx = clamp(snappedPx, this.effectiveMin, maxBound);
      const pct = containerSize > 0 ? clamp((clampedPx / containerSize) * 100, 0, 100) : 0;
      this.commitPosition(pct, clampedPx);
      return;
    }

    if (containerSize <= 0) {
      return;
    }
    const rawPct = (snappedPx / containerSize) * 100;
    const clampedPct = clamp(
      rawPct,
      clamp(this.effectiveMin, 0, 100),
      clamp(this.effectiveMax, 0, 100),
    );
    const computedPx = (clampedPct / 100) * containerSize;
    this.commitPosition(clampedPct, computedPx);
  }

  private handlePointerDown(event: PointerEvent): void {
    if (this.disabled || event.button !== 0) {
      return;
    }
    event.preventDefault();
    this.dragging = true;
    this.activePointerId = event.pointerId;
    this.dividerEl?.focus();
    this.dividerEl?.setPointerCapture?.(event.pointerId);
  }

  private handlePointerMove(event: PointerEvent): void {
    if (!this.dragging || this.disabled) {
      return;
    }
    const rect = this.getBoundingClientRect();
    const containerSize = this.orientation === 'vertical' ? rect.height : rect.width;
    const rawPx =
      this.orientation === 'vertical' ? event.clientY - rect.top : event.clientX - rect.left;
    this.updateFromPointerCoordinate(rawPx, containerSize);
  }

  private handlePointerEnd(event: PointerEvent): void {
    if (!this.dragging) {
      return;
    }
    if (this.activePointerId !== undefined) {
      try {
        if (this.dividerEl?.hasPointerCapture?.(this.activePointerId)) {
          this.dividerEl.releasePointerCapture(this.activePointerId);
        }
      } catch {
        // Ignore if capture was already released by the browser.
      }
    }
    this.activePointerId = undefined;
    this.dragging = false;
    if (event.type === 'pointerup') {
      event.preventDefault();
    }
  }

  private handleKeyDown(event: KeyboardEvent): void {
    if (this.disabled) {
      return;
    }

    const isVertical = this.orientation === 'vertical';
    const decKey = isVertical ? 'ArrowUp' : 'ArrowLeft';
    const incKey = isVertical ? 'ArrowDown' : 'ArrowRight';

    if (
      event.key !== decKey &&
      event.key !== incKey &&
      event.key !== 'Home' &&
      event.key !== 'End'
    ) {
      return;
    }

    event.preventDefault();
    const containerSize = this.getContainerSize();

    if (this.isPixelMode) {
      const currentPx = this.positionInPixels ?? DEFAULT_MIN_PIXELS;
      const minPx = this.effectiveMin;
      const maxPx =
        containerSize > 0 ? Math.min(this.effectiveMax, containerSize) : this.effectiveMax;
      const shiftStep =
        containerSize > 0 ? Math.max(KEYBOARD_PIXEL_STEP, Math.round(containerSize * 0.1)) : 80;
      const step = event.shiftKey ? shiftStep : KEYBOARD_PIXEL_STEP;

      let nextPx = currentPx;
      if (event.key === decKey) {
        nextPx = currentPx - step;
      } else if (event.key === incKey) {
        nextPx = currentPx + step;
      } else if (event.key === 'Home') {
        nextPx = minPx;
      } else if (event.key === 'End') {
        nextPx = maxPx;
      }

      const clampedPx = clamp(nextPx, minPx, maxPx);
      const pct = containerSize > 0 ? clamp((clampedPx / containerSize) * 100, 0, 100) : 0;
      this.commitPosition(pct, clampedPx);
      return;
    }

    const minPct = clamp(this.effectiveMin, 0, 100);
    const maxPct = clamp(this.effectiveMax, 0, 100);
    const currentPct = clamp(this.position, minPct, maxPct);
    const step = event.shiftKey ? KEYBOARD_PERCENT_SHIFT_STEP : KEYBOARD_PERCENT_STEP;

    let nextPct = currentPct;
    if (event.key === decKey) {
      nextPct = currentPct - step;
    } else if (event.key === incKey) {
      nextPct = currentPct + step;
    } else if (event.key === 'Home') {
      nextPct = minPct;
    } else if (event.key === 'End') {
      nextPct = maxPct;
    }

    const clampedPct = clamp(nextPct, minPct, maxPct);
    const computedPx = containerSize > 0 ? (clampedPct / 100) * containerSize : 0;
    this.commitPosition(clampedPct, computedPx);
  }

  override render() {
    const isPixel = this.isPixelMode;
    const minVal = isPixel ? this.effectiveMin : clamp(this.effectiveMin, 0, 100);
    const maxVal = isPixel ? this.effectiveMax : clamp(this.effectiveMax, 0, 100);
    const clampedValue = isPixel
      ? clamp(this.positionInPixels ?? minVal, minVal, maxVal)
      : clamp(this.position, minVal, maxVal);

    const startTrack = isPixel
      ? `${clampedValue}px`
      : `max(0px, calc(${clampedValue}% - var(--fwc-split-panel-divider-width, 6px) / 2))`;

    const gridTrack = `${startTrack} var(--fwc-split-panel-divider-width, 6px) minmax(0, 1fr)`;
    const baseStyle =
      this.orientation === 'vertical'
        ? { gridTemplateRows: gridTrack, gridTemplateColumns: 'minmax(0, 1fr)' }
        : { gridTemplateColumns: gridTrack, gridTemplateRows: 'minmax(0, 1fr)' };

    // WAI-ARIA separator orientation describes the divider bar itself (vertical bar splits horizontal panes).
    const ariaOrientation = this.orientation === 'vertical' ? 'horizontal' : 'vertical';

    return html`
      <div class="base" part="base" style=${styleMap(baseStyle)}>
        <div class="panel start" part="start">
          <slot name="start"></slot>
        </div>
        <div
          class="divider"
          part="divider"
          role="separator"
          tabindex=${this.disabled ? -1 : 0}
          aria-label=${this.label || nothing}
          aria-orientation=${ariaOrientation}
          aria-valuenow=${Math.round(clampedValue)}
          aria-valuemin=${Math.round(minVal)}
          aria-valuemax=${Math.round(maxVal)}
          aria-disabled=${this.disabled ? 'true' : 'false'}
          @pointerdown=${this.handlePointerDown}
          @pointermove=${this.handlePointerMove}
          @pointerup=${this.handlePointerEnd}
          @pointercancel=${this.handlePointerEnd}
          @lostpointercapture=${this.handlePointerEnd}
          @keydown=${this.handleKeyDown}
        >
          <slot name="divider">
            <span class="handle" part="handle" aria-hidden="true"></span>
          </slot>
        </div>
        <div class="panel end" part="end">
          <slot name="end"></slot>
        </div>
      </div>
    `;
  }
}

export function defineFusionSplitPanel(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_SPLIT_PANEL_TAG)) {
    customElements.define(FUSION_SPLIT_PANEL_TAG, FusionSplitPanel);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SPLIT_PANEL_TAG]: FusionSplitPanel;
  }
}
