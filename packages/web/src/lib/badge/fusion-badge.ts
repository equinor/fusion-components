import { css, html, LitElement, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { defineFusionIcon, type FusionIconName } from '../icon/fusion-icon.js';

export type FusionBadgeTone = 'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
export type FusionBadgeEmphasis = 'subtle' | 'strong';
export type FusionBadgeColor =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'danger'
  | 'warning'
  | 'disabled';
export type FusionBadgePosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export type FusionBadgeSize = 'x-small' | 'small' | 'medium' | 'large' | 'sm' | 'md';

export const FUSION_BADGE_TAG = 'fusion-badge';

const CIRCULAR_SIZES = new Set<string>(['x-small', 'small', 'medium', 'large']);

/**
 * Fusion badge supporting both upstream circular overlay badges (`fwc-badge`:
 * `color`, `size`, `position`, `circular`, `value`, `icon`, `disabled`, slotted icon/text)
 * and semantic status pills (`tone`, `emphasis`, `size="sm"|"md"`).
 *
 * @element fusion-badge
 * @slot - Badge content (text or `<fusion-icon>`).
 * @slot value - Explicit text value slot.
 * @slot icon - Explicit icon slot.
 */
export class FusionBadge extends LitElement {
  static override styles = css`
    /* ── Semantic pill mode (default when using tone/emphasis/sm/md) ── */
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    span[data-mode='pill'] {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs, 4px);
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      border: 1px solid transparent;
      font-family: inherit;
      font-weight: 500;
      line-height: 1.2;
      white-space: nowrap;
    }

    span[data-mode='pill'][data-size='sm'] {
      padding-block: var(--eds-spacing-vertical-4xs, 2px);
      padding-inline: var(--eds-spacing-horizontal-xs, 8px);
      font-size: 0.75rem;
    }

    span[data-mode='pill'][data-size='md'] {
      padding-block: var(--eds-spacing-vertical-3xs, 4px);
      padding-inline: var(--eds-spacing-horizontal-sm, 10px);
      font-size: 0.8125rem;
    }

    span[data-mode='pill'][data-tone='neutral'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-neutral-medium, #bebebe);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    span[data-mode='pill'][data-tone='accent'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-accent-fill-muted-default, #deedee);
      border-color: var(--eds-color-border-accent-medium, #7cbac1);
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    span[data-mode='pill'][data-tone='info'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-info-fill-muted-default, #d5eaf4);
      border-color: var(--eds-color-border-info-medium, #0084c4);
      color: var(--eds-color-text-info-subtle, #004f75);
    }

    span[data-mode='pill'][data-tone='success'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-success-fill-muted-default, #e6faec);
      border-color: var(--eds-color-border-success-medium, #4bb748);
      color: var(--eds-color-text-success-subtle, #206b2e);
    }

    span[data-mode='pill'][data-tone='warning'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-warning-fill-muted-default, #ffe7d6);
      border-color: var(--eds-color-border-warning-medium, #ff9200);
      color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    span[data-mode='pill'][data-tone='danger'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-danger-fill-muted-default, #ffc1c1);
      border-color: var(--eds-color-border-danger-medium, #eb0000);
      color: var(--eds-color-text-danger-subtle, #a50827);
    }

    span[data-mode='pill'][data-tone='neutral'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
      color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='accent'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='info'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
      color: var(--eds-color-text-info-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='success'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
      color: var(--eds-color-text-success-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='warning'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-warning-fill-emphasis-default, #ff9200);
      color: var(--eds-color-text-warning-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='danger'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-danger-fill-emphasis-default, #eb0000);
      color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
    }

    /* ── Upstream circular badge mode (fwc-badge) ── */
    :host([data-mode='circular']) {
      --fwc-badge-background: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-badge-ink-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
      --fwc-badge-color: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
      --fwc-badge-size: 1.5rem;
      --fwc-badge-font-size: 0.75rem;
      --fwc-badge-icon-size: 0.685rem;
      position: absolute;
      display: contents;
      z-index: 1;
      font-size: 1.5rem;
    }

    :host([data-mode='circular'][color='primary']) {
      --fwc-badge-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }
    :host([data-mode='circular'][color='secondary']) {
      --fwc-badge-color: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
    }
    :host([data-mode='circular'][color='success']) {
      --fwc-badge-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
    }
    :host([data-mode='circular'][color='danger']) {
      --fwc-badge-color: var(--eds-color-bg-danger-fill-emphasis-default, #eb0000);
    }
    :host([data-mode='circular'][color='warning']) {
      --fwc-badge-color: var(--eds-color-bg-warning-fill-emphasis-default, #ff9200);
    }
    :host([data-mode='circular'][color='disabled']),
    :host([data-mode='circular'][disabled]) {
      --fwc-badge-color: var(--eds-color-text-disabled, #bebebe);
    }

    :host([data-mode='circular'][size='x-small']) {
      font-size: 0.375rem;
    }
    :host([data-mode='circular'][size='small']) {
      font-size: 1rem;
    }
    :host([data-mode='circular'][size='medium']),
    :host([data-mode='circular'][size='md']) {
      font-size: 1.5rem;
    }
    :host([data-mode='circular'][size='large']) {
      font-size: 2rem;
    }

    #container[data-mode='circular'] {
      border-radius: 50%;
      box-sizing: border-box;
      width: 1em;
      height: 1em;
      background-color: var(--fwc-badge-color);
      display: inline-flex;
      align-items: center;
      align-content: center;
      justify-content: center;
      overflow: hidden;
      color: var(--fwc-badge-ink-color);
      font-family: inherit;
      font-weight: 500;
      line-height: 1;
      offset-path: border-box;
      offset-anchor: center;
      offset-distance: 25%;
    }

    :host([data-mode='circular'][position='top-left']) #container {
      offset-distance: 0%;
      transform: none;
    }
    :host([data-mode='circular'][position='top-right']) #container {
      offset-distance: 25%;
      transform: none;
    }
    :host([data-mode='circular'][position='bottom-left']) #container {
      offset-distance: 75%;
      transform: rotate(180deg);
    }
    :host([data-mode='circular'][position='bottom-right']) #container {
      offset-distance: 50%;
      transform: rotate(-90deg);
    }

    :host([data-mode='circular'][circular]) #container,
    :host([data-mode='circular'][position='top-right'][circular]) #container {
      offset-distance: 12.5%;
      transform: rotate(-45deg);
    }
    :host([data-mode='circular'][position='top-left'][circular]) #container {
      offset-distance: 87.5%;
      transform: rotate(45deg);
    }
    :host([data-mode='circular'][position='bottom-left'][circular]) #container {
      offset-distance: 62.5%;
      transform: rotate(135deg);
    }
    :host([data-mode='circular'][position='bottom-right'][circular]) #container {
      offset-distance: 37.5%;
      transform: rotate(-135deg);
    }

    :host([data-mode='circular']) ::slotted(*) {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7em;
      color: inherit;
    }

    :host([data-mode='circular']) ::slotted(fusion-icon),
    :host([data-mode='circular']) ::slotted(svg) {
      font-size: 0.45em;
      --fusion-icon-size: 1.5em;
    }

    :host([data-mode='circular']) slot[name='icon'] {
      font-size: 0.5em;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    :host([data-mode='circular']) slot[name='icon'] fusion-icon {
      --fusion-icon-size: 1.35em;
    }

    :host([data-mode='circular']) slot[name='value'] {
      display: inline-flex;
      font-size: 0.7em;
    }

    :host([clickable]:not([disabled]):hover) {
      cursor: pointer;
    }
  `;

  @property({ type: String, reflect: true })
  tone: FusionBadgeTone = 'neutral';

  @property({ type: String, reflect: true })
  emphasis: FusionBadgeEmphasis = 'subtle';

  @property({ type: String, reflect: true })
  size: FusionBadgeSize = 'md';

  @property({ type: String, reflect: true })
  color?: FusionBadgeColor;

  @property({ type: String, reflect: true })
  position?: FusionBadgePosition;

  @property({ type: String })
  value?: string;

  @property({ type: String, reflect: true })
  icon?: FusionIconName;

  @property({ type: Boolean, reflect: true })
  circular = false;

  @property({ type: Boolean, reflect: true })
  clickable = false;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  private get isCircularMode(): boolean {
    return (
      this.circular ||
      this.color !== undefined ||
      this.position !== undefined ||
      this.value !== undefined ||
      this.icon !== undefined ||
      this.disabled ||
      CIRCULAR_SIZES.has(this.size) ||
      this.getAttribute('slot') === 'badge'
    );
  }

  protected override willUpdate(changedProperties: PropertyValues): void {
    super.willUpdate(changedProperties);
    if (changedProperties.has('disabled') && this.disabled) {
      this.clickable = false;
      this.color = 'disabled';
    }
    if (this.icon) {
      defineFusionIcon();
    }
    const mode = this.isCircularMode ? 'circular' : 'pill';
    if (this.getAttribute('data-mode') !== mode) {
      this.setAttribute('data-mode', mode);
    }
  }

  private renderCircularContent() {
    if (this.size === 'x-small') {
      return html``;
    }
    if (this.value) {
      return html`<slot name="value">${this.value}</slot>`;
    }
    if (this.icon) {
      return html`<slot name="icon"><fusion-icon name=${ifDefined(this.icon)}></fusion-icon></slot>`;
    }
    return html`<slot></slot>`;
  }

  override render() {
    const mode = this.isCircularMode ? 'circular' : 'pill';
    if (mode === 'circular') {
      return html`
        <span
          id="container"
          part="badge"
          data-mode="circular"
          data-tone=${this.tone}
          data-emphasis=${this.emphasis}
          data-size=${this.size}
        >
          ${this.renderCircularContent()}
        </span>
      `;
    }

    return html`
      <span
        id="container"
        part="badge"
        data-mode="pill"
        data-tone=${this.tone}
        data-emphasis=${this.emphasis}
        data-size=${this.size}
      >
        <slot></slot>
      </span>
    `;
  }
}

export function defineFusionBadge(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_BADGE_TAG)) {
    customElements.define(FUSION_BADGE_TAG, FusionBadge);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_BADGE_TAG]: FusionBadge;
  }
}
