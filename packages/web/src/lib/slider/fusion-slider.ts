import { css, html, LitElement, nothing } from 'lit';
import { property, query } from 'lit/decorators.js';
import { styleMap } from 'lit/directives/style-map.js';

export const FUSION_SLIDER_TAG = 'fwc-slider';

export interface FusionSliderChangeDetail {
  value: number;
}

export type FusionSliderOutputFormatter = (value: number) => string;

let sliderIdCounter = 0;

function clamp(value: number, min: number, max: number): number {
  if (max <= min) {
    return min;
  }
  return Math.min(max, Math.max(min, value));
}

/**
 * Accessible range slider input primitive styled with EDS v2 Light & Dark tokens.
 *
 * Wraps a native `<input type="range">` with an accent-filled track, crisp thumb
 * and focus ring, optional label and live formatted output, and typed `input`
 * and `change` CustomEvents.
 *
 * @element fwc-slider
 * @csspart base - Outer column wrapper.
 * @csspart header - Label and value output row.
 * @csspart label - Native `<label>` element.
 * @csspart value - Formatted `<output>` display.
 * @csspart track - Full-width background rail.
 * @csspart fill - Accent-filled portion up to current value.
 * @csspart input - Underlying native `<input type="range">`.
 * @fires input - Dispatched continuously with `{ value }` while dragging or stepping.
 * @fires change - Dispatched with `{ value }` when the value commits.
 */
export class FusionSlider extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      min-width: 160px;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      box-sizing: border-box;
    }

    :host([disabled]) {
      color: var(--eds-color-text-disabled, #bebebe);
    }

    .base {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-3xs, 6px);
      width: 100%;
    }

    .header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      min-height: 1.125rem;
    }

    .label {
      font-size: 0.75rem;
      font-weight: 500;
      line-height: 1.333;
      color: var(--eds-color-text-neutral-subtle, #565656);
      cursor: pointer;
    }

    :host([disabled]) .label {
      color: var(--eds-color-text-disabled, #bebebe);
      cursor: not-allowed;
    }

    .value {
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.333;
      font-variant-numeric: tabular-nums;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      margin-inline-start: auto;
    }

    :host([disabled]) .value {
      color: var(--eds-color-text-disabled, #bebebe);
    }

    .control {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      height: 24px;
    }

    .track {
      position: absolute;
      left: 0;
      right: 0;
      height: 4px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, #dcdcdc);
      overflow: hidden;
      pointer-events: none;
    }

    :host([disabled]) .track {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
    }

    .fill {
      height: 100%;
      border-radius: inherit;
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      transition: background-color 120ms ease;
    }

    :host([disabled]) .fill {
      background-color: var(--eds-color-border-disabled, #bebebe);
    }

    input[type='range'] {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 24px;
      margin: 0;
      padding: 0;
      background: transparent;
      appearance: none;
      -webkit-appearance: none;
      cursor: pointer;
      outline: none;
    }

    input[type='range']:disabled {
      cursor: not-allowed;
    }

    input[type='range']::-webkit-slider-runnable-track {
      height: 4px;
      background: transparent;
      border: 0;
    }

    input[type='range']::-moz-range-track {
      height: 4px;
      background: transparent;
      border: 0;
    }

    input[type='range']::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      margin-top: -7px;
      border-radius: 50%;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 2px solid var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    input[type='range']::-moz-range-thumb {
      width: 18px;
      height: 18px;
      box-sizing: border-box;
      border-radius: 50%;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 2px solid var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    input[type='range']:hover:not(:disabled)::-webkit-slider-thumb {
      border-color: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      box-shadow: 0 0 0 4px var(--eds-color-bg-accent-fill-muted-default, rgba(0, 112, 121, 0.16));
    }

    input[type='range']:hover:not(:disabled)::-moz-range-thumb {
      border-color: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      box-shadow: 0 0 0 4px var(--eds-color-bg-accent-fill-muted-default, rgba(0, 112, 121, 0.16));
    }

    input[type='range']:active:not(:disabled)::-webkit-slider-thumb {
      transform: scale(1.06);
      border-color: var(--eds-color-bg-accent-fill-emphasis-active, #004f55);
      box-shadow: 0 0 0 5px var(--eds-color-bg-accent-fill-muted-hover, rgba(0, 112, 121, 0.24));
    }

    input[type='range']:active:not(:disabled)::-moz-range-thumb {
      transform: scale(1.06);
      border-color: var(--eds-color-bg-accent-fill-emphasis-active, #004f55);
      box-shadow: 0 0 0 5px var(--eds-color-bg-accent-fill-muted-hover, rgba(0, 112, 121, 0.24));
    }

    input[type='range']:focus-visible::-webkit-slider-thumb {
      box-shadow:
        0 0 0 2px var(--eds-color-bg-neutral-surface, #ffffff),
        0 0 0 4px var(--eds-color-border-focus, #007079);
    }

    input[type='range']:focus-visible::-moz-range-thumb {
      box-shadow:
        0 0 0 2px var(--eds-color-bg-neutral-surface, #ffffff),
        0 0 0 4px var(--eds-color-border-focus, #007079);
    }

    input[type='range']:disabled::-webkit-slider-thumb {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-disabled, #bebebe);
      box-shadow: none;
    }

    input[type='range']:disabled::-moz-range-thumb {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-disabled, #bebebe);
      box-shadow: none;
    }
  `;

  private readonly inputId = `fwc-slider-${++sliderIdCounter}`;

  @property({ type: Number })
  min = 0;

  @property({ type: Number })
  max = 100;

  @property({ type: Number })
  step = 1;

  @property({ type: Number })
  value = 50;

  @property({ type: String })
  label = '';

  @property({ type: Boolean, reflect: true, attribute: 'show-value' })
  showValue = false;

  @property({ type: String })
  unit = '';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  /** Optional formatter for the rendered value display and `aria-valuetext`. */
  @property({ attribute: false })
  outputFormatter?: FusionSliderOutputFormatter;

  @query('input')
  private inputEl?: HTMLInputElement;

  override focus(options?: FocusOptions): void {
    this.inputEl?.focus(options);
  }

  private formatDisplayValue(val: number): string {
    if (typeof this.outputFormatter === 'function') {
      return this.outputFormatter(val);
    }
    return this.unit ? `${val}${this.unit}` : String(val);
  }

  private handleInput(event: Event): void {
    event.stopPropagation();
    if (this.disabled) {
      return;
    }
    const target = event.target as HTMLInputElement;
    const next = Number(target.value);
    if (Number.isFinite(next)) {
      this.value = next;
    }
    this.dispatchEvent(
      new CustomEvent<FusionSliderChangeDetail>('input', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleChange(event: Event): void {
    event.stopPropagation();
    if (this.disabled) {
      return;
    }
    const target = event.target as HTMLInputElement;
    const next = Number(target.value);
    if (Number.isFinite(next)) {
      this.value = next;
    }
    this.dispatchEvent(
      new CustomEvent<FusionSliderChangeDetail>('change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const clamped = clamp(this.value, this.min, this.max);
    const span = this.max - this.min;
    const percent = span > 0 ? ((clamped - this.min) / span) * 100 : 0;
    const formatted = this.formatDisplayValue(clamped);
    const hasHeader = Boolean(this.label) || this.showValue;
    const valueText = this.outputFormatter || this.unit ? formatted : undefined;

    return html`
      <div class="base" part="base">
        ${
          hasHeader
            ? html`
                <div class="header" part="header">
                  ${
                    this.label
                      ? html`<label class="label" part="label" for=${this.inputId}>${this.label}</label>`
                      : nothing
                  }
                  ${
                    this.showValue
                      ? html`<output class="value" part="value" for=${this.inputId}>${formatted}</output>`
                      : nothing
                  }
                </div>
              `
            : nothing
        }
        <div class="control">
          <div class="track" part="track" aria-hidden="true">
            <div class="fill" part="fill" style=${styleMap({ width: `${percent}%` })}></div>
          </div>
          <input
            id=${this.inputId}
            part="input"
            type="range"
            min=${String(this.min)}
            max=${String(this.max)}
            step=${String(this.step)}
            .value=${String(clamped)}
            ?disabled=${this.disabled}
            aria-label=${this.label || nothing}
            aria-valuemin=${String(this.min)}
            aria-valuemax=${String(this.max)}
            aria-valuenow=${String(clamped)}
            aria-valuetext=${valueText ?? nothing}
            @input=${this.handleInput}
            @change=${this.handleChange}
          />
        </div>
      </div>
    `;
  }
}

export function defineFusionSlider(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_SLIDER_TAG)) {
    customElements.define(FUSION_SLIDER_TAG, FusionSlider);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SLIDER_TAG]: FusionSlider;
  }
}
