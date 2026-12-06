import { css, html, LitElement, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';

export const FUSION_IMAGE_COMPARE_TAG = 'fwc-image-compare';

export interface FusionImageCompareChangeDetail {
  position: number;
}

function clampPosition(value: number): number {
  if (!Number.isFinite(value)) {
    return 50;
  }
  const clamped = Math.min(100, Math.max(0, value));
  return Math.round(clamped * 10) / 10;
}

/**
 * Interactive draggable before/after image comparison curtain styled with EDS v2
 * Light/Dark tokens, Pointer Events dragging, and full keyboard slider semantics.
 *
 * @element fwc-image-compare
 * @slot before - Optional custom "before" visual (overrides `beforeSrc` image).
 * @slot after - Optional custom "after" visual (overrides `afterSrc` image).
 * @fires change - Dispatched with `{ position: number }` (0–100) whenever the split position changes.
 */
export class FusionImageCompare extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: inherit;
    }

    [hidden] {
      display: none;
    }

    .stage {
      position: relative;
      display: grid;
      width: 100%;
      overflow: hidden;
      border-radius: var(
        --fusion-image-compare-radius,
        var(--eds-spacing-border-radius-rounded, 0.5rem)
      );
      border: 1px solid var(--eds-color-border-neutral-subtle, #d4d4d4);
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      user-select: none;
      touch-action: none;
      cursor: ew-resize;
      box-sizing: border-box;
    }

    .stage[data-checkerboard] {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      background-image:
        linear-gradient(
          45deg,
          var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1) 25%,
          transparent 25%
        ),
        linear-gradient(
          -45deg,
          var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1) 25%,
          transparent 25%
        ),
        linear-gradient(
          45deg,
          transparent 75%,
          var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1) 75%
        ),
        linear-gradient(
          -45deg,
          transparent 75%,
          var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1) 75%
        );
      background-size: 16px 16px;
      background-position:
        0 0,
        0 8px,
        8px -8px,
        -8px 0;
    }

    .stage[data-disabled] {
      cursor: default;
      opacity: 0.72;
    }

    .layer {
      grid-area: 1 / 1;
      min-width: 0;
      min-height: 0;
      position: relative;
    }

    .layer img,
    .layer ::slotted(*) {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
      user-select: none;
    }

    .layer-before {
      z-index: 1;
      clip-path: inset(0 calc(100% - var(--_pos, 50%)) 0 0);
    }

    .label {
      position: absolute;
      top: 0.625rem;
      z-index: 2;
      padding: 0.2rem 0.55rem;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--eds-color-text-neutral-strong, #1d1d1d);
      color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      font-weight: 600;
      line-height: 1.15;
      letter-spacing: 0.01em;
      pointer-events: none;
      opacity: 0.9;
    }

    .label-before {
      left: 0.625rem;
    }

    .label-after {
      right: 0.625rem;
    }

    .divider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: var(--_pos, 50%);
      z-index: 3;
      width: 2px;
      transform: translateX(-50%);
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.65);
      outline: none;
      cursor: ew-resize;
    }

    .stage[data-disabled] .divider {
      cursor: default;
    }

    .handle {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 36px;
      height: 36px;
      border-radius: 9999px;
      border: 2px solid var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-accent-strong, #007079);
      box-shadow: var(
        --eds-elevation-high,
        0px 4px 12px 0px rgba(0, 0, 0, 0.2),
        0px 12px 16px 6px rgba(0, 0, 0, 0.12)
      );
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition:
        transform 100ms ease,
        background-color 100ms ease,
        color 100ms ease;
    }

    .stage:not([data-disabled]) .divider:hover .handle,
    .stage[data-dragging] .handle {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      transform: translate(-50%, -50%) scale(1.06);
    }

    .divider:focus-visible .handle {
      outline: 2px solid var(--eds-color-border-focus, #6fb6e9);
      outline-offset: 2px;
    }

    .handle svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      pointer-events: none;
    }
  `;

  /** Image URL for the left ("before") comparison layer. */
  @property({ type: String, attribute: 'before-src' })
  beforeSrc = '';

  /** Image URL for the right ("after") comparison layer. */
  @property({ type: String, attribute: 'after-src' })
  afterSrc = '';

  /** Accessible alt text for the `beforeSrc` image. */
  @property({ type: String, attribute: 'before-alt' })
  beforeAlt = 'Before';

  /** Accessible alt text for the `afterSrc` image. */
  @property({ type: String, attribute: 'after-alt' })
  afterAlt = 'After';

  /** Overlay badge label shown in the top-left corner (empty string hides it). */
  @property({ type: String, attribute: 'before-label' })
  beforeLabel = 'Before';

  /** Overlay badge label shown in the top-right corner (empty string hides it). */
  @property({ type: String, attribute: 'after-label' })
  afterLabel = 'After';

  /** Split curtain position from `0` to `100` (default `50`). */
  @property({ type: Number, reflect: true })
  position = 50;

  /** Disables pointer dragging and keyboard slider navigation. */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Displays a subtle EDS neutral transparency grid behind both visual layers. */
  @property({ type: Boolean, reflect: true })
  checkerboard = true;

  @state()
  private dragging = false;

  @query('.stage')
  private stageEl?: HTMLElement;

  @query('.divider')
  private dividerEl?: HTMLElement;

  private activePointerId: number | null = null;

  protected override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('position')) {
      const clamped = clampPosition(this.position);
      if (clamped !== this.position) {
        this.position = clamped;
      }
    }
  }

  private setPositionAndEmit(next: number): void {
    const clamped = clampPosition(next);
    if (clamped === this.position) {
      return;
    }
    this.position = clamped;
    const detail: FusionImageCompareChangeDetail = { position: clamped };
    this.dispatchEvent(new CustomEvent('change', { detail, bubbles: true, composed: true }));
  }

  private updateFromClientX(clientX: number): void {
    const stage = this.stageEl;
    if (!stage) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) {
      return;
    }
    const pct = ((clientX - rect.left) / rect.width) * 100;
    this.setPositionAndEmit(pct);
  }

  private handlePointerDown(event: PointerEvent): void {
    if (this.disabled || (event.pointerType === 'mouse' && event.button !== 0)) {
      return;
    }
    this.dragging = true;
    this.activePointerId = event.pointerId;
    this.stageEl?.setPointerCapture?.(event.pointerId);
    this.dividerEl?.focus();
    this.updateFromClientX(event.clientX);
  }

  private handlePointerMove(event: PointerEvent): void {
    if (!this.dragging || this.disabled) {
      return;
    }
    if (this.activePointerId !== null && event.pointerId !== this.activePointerId) {
      return;
    }
    this.updateFromClientX(event.clientX);
  }

  private handlePointerUp(event: PointerEvent): void {
    if (!this.dragging) {
      return;
    }
    if (this.activePointerId !== null && event.pointerId !== this.activePointerId) {
      return;
    }
    this.dragging = false;
    this.activePointerId = null;
    if (this.stageEl?.hasPointerCapture?.(event.pointerId)) {
      this.stageEl.releasePointerCapture(event.pointerId);
    }
  }

  private handleKeyDown(event: KeyboardEvent): void {
    if (this.disabled) {
      return;
    }
    const step = event.shiftKey ? 10 : 2;
    let next: number | null = null;
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowDown':
        next = this.position - step;
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        next = this.position + step;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = 100;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.setPositionAndEmit(next);
  }

  override render() {
    const pos = clampPosition(this.position);

    return html`
      <div
        class="stage"
        part="stage"
        style="--_pos: ${pos}%"
        ?data-checkerboard=${this.checkerboard}
        ?data-disabled=${this.disabled}
        ?data-dragging=${this.dragging}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerUp}
      >
        <div class="layer layer-after" part="after">
          <slot name="after">
            ${
              this.afterSrc
                ? html`<img src=${this.afterSrc} alt=${this.afterAlt} draggable="false" />`
                : nothing
            }
          </slot>
        </div>

        <div class="layer layer-before" part="before">
          <slot name="before">
            ${
              this.beforeSrc
                ? html`<img src=${this.beforeSrc} alt=${this.beforeAlt} draggable="false" />`
                : nothing
            }
          </slot>
        </div>

        ${
          this.beforeLabel
            ? html`<span class="label label-before" part="before-label">${this.beforeLabel}</span>`
            : nothing
        }
        ${
          this.afterLabel
            ? html`<span class="label label-after" part="after-label">${this.afterLabel}</span>`
            : nothing
        }

        <div
          class="divider"
          part="divider"
          role="slider"
          tabindex=${this.disabled ? -1 : 0}
          aria-label="Image comparison slider"
          aria-orientation="horizontal"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${Math.round(pos)}
          aria-valuetext="${Math.round(pos)}%"
          aria-disabled=${this.disabled ? 'true' : 'false'}
          @keydown=${this.handleKeyDown}
        >
          <span class="handle" part="handle" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M9.5 7L4.5 12l5 5V7zm5 0v10l5-5-5-5z"></path>
            </svg>
          </span>
        </div>
      </div>
    `;
  }
}

export function defineFusionImageCompare(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_IMAGE_COMPARE_TAG)) {
    customElements.define(FUSION_IMAGE_COMPARE_TAG, FusionImageCompare);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_IMAGE_COMPARE_TAG]: FusionImageCompare;
  }
}
