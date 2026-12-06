import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_TYPOGRAPHY_TAG = 'fwc-typography';

export type FusionTypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'ingress'
  | 'body_short'
  | 'body_long'
  | 'caption'
  | 'overline'
  | 'meta'
  | 'body_short_bold'
  | 'body_short_italic'
  | 'body_short_link'
  | 'body_long_bold'
  | 'body_long_italic'
  | 'body_long_link';

export type FusionTypographyAs = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';

export type FusionTypographyColor =
  | 'default'
  | 'strong'
  | 'subtle'
  | 'primary'
  | 'accent'
  | 'danger'
  | 'warning'
  | 'success'
  | 'disabled';

export type FusionTypographyTone = FusionTypographyColor;

const VARIANT_DEFAULT_TAG: Record<FusionTypographyVariant, FusionTypographyAs> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
  ingress: 'p',
  body_short: 'p',
  body_long: 'p',
  body_short_bold: 'p',
  body_short_italic: 'p',
  body_short_link: 'p',
  body_long_bold: 'p',
  body_long_italic: 'p',
  body_long_link: 'p',
  caption: 'span',
  overline: 'span',
  meta: 'span',
};

/**
 * Fusion typography component styled with EDS v2 typography and semantic color tokens.
 *
 * @element fwc-typography
 * @slot - Text content to render.
 */
export class FusionTypography extends LitElement {
  static override styles = css`
    :host {
      display: block;
      margin: 0;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host([data-inline]) {
      display: inline;
    }

    :host([no-wrap]),
    :host([nowrap]),
    :host([lines]) {
      display: block;
    }

    .text {
      margin: 0;
      padding: 0;
      font-family: inherit;
      color: inherit;
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-ui-body-md-font-weight-normal, 400);
      letter-spacing: var(--eds-typography-ui-body-md-tracking-normal, 0);
    }

    /* ── Variants ── */
    .text[data-variant='h1'] {
      font-size: var(--eds-typography-header-4xl-font-size, 2rem);
      line-height: var(--eds-typography-header-5xl-line-height-default, 2.25rem);
      font-weight: var(--eds-typography-header-4xl-font-weight-normal, 400);
    }

    .text[data-variant='h2'] {
      font-size: var(--eds-typography-header-3xl-font-size, 1.75rem);
      line-height: var(--eds-typography-header-3xl-line-height-default, 2rem);
      font-weight: var(--eds-typography-header-3xl-font-weight-normal, 400);
    }

    .text[data-variant='h3'] {
      font-size: var(--eds-typography-header-2xl-font-size, 1.5rem);
      line-height: var(--eds-typography-header-2xl-line-height-default, 1.75rem);
      font-weight: var(--eds-typography-header-2xl-font-weight-normal, 400);
    }

    .text[data-variant='h4'] {
      font-size: var(--eds-typography-header-xl-font-size, 1.3125rem);
      line-height: var(--eds-typography-header-xl-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-header-xl-font-weight-normal, 400);
    }

    .text[data-variant='h5'] {
      font-size: var(--eds-typography-header-lg-font-size, 1.125rem);
      line-height: var(--eds-typography-header-lg-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-header-lg-font-weight-bolder, 500);
    }

    .text[data-variant='h6'] {
      font-size: var(--eds-typography-header-md-font-size, 1rem);
      line-height: var(--eds-typography-header-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-header-md-font-weight-bolder, 500);
    }

    .text[data-variant='ingress'] {
      font-size: var(--eds-typography-ui-body-xl-font-size, 1.125rem);
      line-height: var(--eds-typography-ui-body-xl-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-ui-body-xl-font-weight-normal, 400);
    }

    .text[data-variant='body_short'],
    .text[data-variant='body_short_bold'],
    .text[data-variant='body_short_italic'],
    .text[data-variant='body_short_link'] {
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
    }

    .text[data-variant='body_long'],
    .text[data-variant='body_long_bold'],
    .text[data-variant='body_long_italic'],
    .text[data-variant='body_long_link'] {
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-lg-line-height-default, 1.5rem);
    }

    .text[data-variant='body_short_bold'],
    .text[data-variant='body_long_bold'] {
      font-weight: 700;
    }

    .text[data-variant='body_short_italic'],
    .text[data-variant='body_long_italic'] {
      font-style: italic;
    }

    .text[data-variant='body_short_link'],
    .text[data-variant='body_long_link'] {
      color: var(--eds-color-text-link, #0070a9);
      text-decoration: underline;
    }

    .text[data-variant='caption'] {
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      line-height: var(--eds-typography-ui-body-sm-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-sm-font-weight-bolder, 500);
    }

    .text[data-variant='overline'] {
      font-size: var(--eds-typography-ui-body-xs-font-size, 0.656rem);
      line-height: var(--eds-typography-ui-body-xs-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-xs-font-weight-bolder, 500);
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .text[data-variant='meta'] {
      font-size: var(--eds-typography-ui-body-xs-font-size, 0.656rem);
      line-height: var(--eds-typography-ui-body-xs-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-xs-font-weight-normal, 400);
    }

    /* ── Semantic colors (step-12 colored text for Light & Dark WCAG contrast) ── */
    .text[data-tone='default'],
    .text[data-tone='strong'] {
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .text[data-tone='subtle'] {
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .text[data-tone='primary'],
    .text[data-tone='accent'] {
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    .text[data-tone='danger'] {
      color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .text[data-tone='warning'] {
      color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .text[data-tone='success'] {
      color: var(--eds-color-text-success-subtle, #206b2e);
    }

    .text[data-tone='disabled'] {
      color: var(--eds-color-text-disabled, #aeaeae);
    }

    /* ── Modifiers ── */
    :host([bold]) .text {
      font-weight: 700;
    }

    :host([italic]) .text {
      font-style: italic;
    }

    :host([no-wrap]) .text,
    :host([nowrap]) .text {
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .text[data-clamped] {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: var(--_fwc-lines);
      overflow: hidden;
    }
  `;

  /** EDS typography variant preset. */
  @property({ type: String, reflect: true })
  variant: FusionTypographyVariant = 'body_short';

  /** Optional semantic HTML element override (`h1`–`h6`, `p`, `span`, `div`). */
  @property({ type: String, reflect: true })
  as?: FusionTypographyAs;

  /** Semantic text color (alias for `tone`). */
  @property({ type: String, reflect: true })
  color?: FusionTypographyColor;

  /** Semantic text tone (alias for `color`). */
  @property({ type: String, reflect: true })
  tone?: FusionTypographyTone;

  /** Force bold font weight. */
  @property({ type: Boolean, reflect: true })
  bold = false;

  /** Force italic font style. */
  @property({ type: Boolean, reflect: true })
  italic = false;

  /** Maximum number of visible lines before clamping with ellipsis. */
  @property({ type: Number, reflect: true })
  lines?: number;

  /** Truncate to a single line with ellipsis (`no-wrap` attribute). */
  @property({ type: Boolean, reflect: true, attribute: 'no-wrap' })
  noWrap = false;

  /** Truncate to a single line with ellipsis (`nowrap` attribute alias). */
  @property({ type: Boolean, reflect: true })
  nowrap = false;

  private resolveTag(): FusionTypographyAs {
    if (this.as) {
      return this.as;
    }
    return VARIANT_DEFAULT_TAG[this.variant] ?? 'p';
  }

  private resolveTone(): FusionTypographyTone | undefined {
    const explicit = this.tone ?? this.color;
    if (explicit) {
      return explicit;
    }
    if (this.variant === 'body_short_link' || this.variant === 'body_long_link') {
      return undefined;
    }
    return 'default';
  }

  protected override willUpdate(): void {
    const tag = this.resolveTag();
    const lines = this.lines;
    const isClamped = typeof lines === 'number' && Number.isFinite(lines) && lines > 0;
    const isInline = tag === 'span' && !this.noWrap && !this.nowrap && !isClamped;
    this.toggleAttribute('data-inline', isInline);
  }

  override render() {
    const tag = this.resolveTag();
    const tone = this.resolveTone();
    const lines = this.lines;
    const clamped = typeof lines === 'number' && Number.isFinite(lines) && lines > 0;
    const style = clamped ? `--_fwc-lines: ${Math.floor(lines)};` : '';
    const slot = html`<slot></slot>`;

    switch (tag) {
      case 'h1':
        return html`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</h1>`;
      case 'h2':
        return html`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</h2>`;
      case 'h3':
        return html`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</h3>`;
      case 'h4':
        return html`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</h4>`;
      case 'h5':
        return html`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</h5>`;
      case 'h6':
        return html`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</h6>`;
      case 'span':
        return html`<span class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</span>`;
      case 'div':
        return html`<div class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</div>`;
      default:
        return html`<p class="text" part="text" data-variant=${this.variant} data-tone=${tone ?? ''} ?data-clamped=${clamped} style=${style}>${slot}</p>`;
    }
  }
}

export function defineFusionTypography(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TYPOGRAPHY_TAG)) {
    customElements.define(FUSION_TYPOGRAPHY_TAG, FusionTypography);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TYPOGRAPHY_TAG]: FusionTypography;
  }
}
