import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionIcon } from '../icon/fusion-icon.js';

export const FUSION_SKELETON_TAG = 'fusion-skeleton';

export type FusionSkeletonSize = 'x-small' | 'small' | 'medium' | 'large';
export type FusionSkeletonVariant = 'text' | 'circle' | 'rectangle' | 'square';

/**
 * Fusion loading skeleton placeholder styled with EDS v2 tokens.
 *
 * @element fusion-skeleton
 */
export class FusionSkeleton extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      vertical-align: middle;
      --fwc-skeleton-fill-color: var(--eds-color-bg-disabled, #eaeaea);
      --fwc-skeleton-ink-color: var(--eds-color-text-disabled, #6f6f6f);
      background-color: var(--fwc-skeleton-fill-color);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      height: 1em;
    }

    :host([fluid]:not([variant='circle'])) {
      width: 100%;
    }

    :host(:not([variant])[size='x-small']),
    :host([variant='rectangle'][size='x-small']) {
      height: 1.25rem;
      font-size: 0.625rem;
      line-height: 1.25rem;
    }
    :host(:not([variant])[size='x-small']:not([fluid])),
    :host([variant='rectangle'][size='x-small']:not([fluid])) {
      width: 3rem;
    }
    :host(:not([variant])[size='small']),
    :host([variant='rectangle'][size='small']) {
      height: 2.5rem;
      font-size: 1.25rem;
      line-height: 2.5rem;
    }
    :host(:not([variant])[size='small']:not([fluid])),
    :host([variant='rectangle'][size='small']:not([fluid])) {
      width: 5rem;
    }
    :host(:not([variant])[size='medium']),
    :host([variant='rectangle'][size='medium']) {
      height: 5rem;
      font-size: 3rem;
      line-height: 5rem;
    }
    :host(:not([variant])[size='medium']:not([fluid])),
    :host([variant='rectangle'][size='medium']:not([fluid])) {
      width: 10rem;
    }
    :host(:not([variant])[size='large']),
    :host([variant='rectangle'][size='large']) {
      height: 7.5rem;
      font-size: 5rem;
      line-height: 7.5rem;
    }
    :host(:not([variant])[size='large']:not([fluid])),
    :host([variant='rectangle'][size='large']:not([fluid])) {
      width: 15rem;
    }

    :host([variant='text'][size='x-small']) {
      height: 1em;
      line-height: 1em;
    }
    :host([variant='text'][size='x-small']:not([fluid])) {
      width: 5rem;
    }
    :host([variant='text'][size='small']) {
      height: 1em;
      line-height: 1em;
    }
    :host([variant='text'][size='small']:not([fluid])) {
      width: 10rem;
    }
    :host([variant='text'][size='medium']) {
      height: 1em;
      line-height: 1em;
    }
    :host([variant='text'][size='medium']:not([fluid])) {
      width: 20rem;
    }
    :host([variant='text'][size='large']) {
      height: 1em;
      line-height: 1em;
    }
    :host([variant='text'][size='large']:not([fluid])) {
      width: 30rem;
    }

    :host([variant='circle']) {
      border-radius: 50%;
    }
    :host([variant='circle'][size='x-small']) {
      width: 1.25rem;
      height: 1.25rem;
      font-size: 0.625rem;
      line-height: 1.25rem;
    }
    :host([variant='circle'][size='small']) {
      width: 2rem;
      height: 2rem;
      font-size: 1rem;
      line-height: 2rem;
    }
    :host([variant='circle'][size='medium']) {
      width: 3.5rem;
      height: 3.5rem;
      font-size: 2rem;
      line-height: 3.5rem;
    }
    :host([variant='circle'][size='large']) {
      width: 5rem;
      height: 5rem;
      font-size: 3rem;
      line-height: 5rem;
    }

    :host([variant='square'][size='x-small']) {
      height: 1.25rem;
      font-size: 0.625rem;
      line-height: 1.25rem;
    }
    :host([variant='square'][size='x-small']:not([fluid])) {
      width: 1.25rem;
    }
    :host([variant='square'][size='small']) {
      height: 2.5rem;
      font-size: 1.25rem;
      line-height: 2.5rem;
    }
    :host([variant='square'][size='small']:not([fluid])) {
      width: 2.5rem;
    }
    :host([variant='square'][size='medium']) {
      height: 5rem;
      font-size: 3rem;
      line-height: 5rem;
    }
    :host([variant='square'][size='medium']:not([fluid])) {
      width: 5rem;
    }
    :host([variant='square'][size='large']) {
      height: 7.5rem;
      font-size: 5rem;
      line-height: 7.5rem;
    }
    :host([variant='square'][size='large']:not([fluid])) {
      width: 7.5rem;
    }

    :host([variant='rectangle'][size='x-small']) {
      height: 1.25rem;
      font-size: 0.625rem;
      line-height: 1.25rem;
    }
    :host([variant='rectangle'][size='x-small']:not([fluid])) {
      width: 3rem;
    }
    :host([variant='rectangle'][size='small']) {
      height: 2.5rem;
      font-size: 1.25rem;
      line-height: 2.5rem;
    }
    :host([variant='rectangle'][size='small']:not([fluid])) {
      width: 5rem;
    }
    :host([variant='rectangle'][size='medium']) {
      height: 5rem;
      font-size: 3rem;
      line-height: 5rem;
    }
    :host([variant='rectangle'][size='medium']:not([fluid])) {
      width: 10rem;
    }
    :host([variant='rectangle'][size='large']) {
      height: 7.5rem;
      font-size: 5rem;
      line-height: 7.5rem;
    }
    :host([variant='rectangle'][size='large']:not([fluid])) {
      width: 15rem;
    }

    :host(:not([inactive]))::after {
      background-image: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.05), transparent);
      animation: 1.6s linear 0.5s infinite normal none running fusion-skeleton-shine;
      content: '';
      position: absolute;
      transform: translateX(-100%);
      inset: 0;
      pointer-events: none;
    }

    .skeleton {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      color: var(--fwc-skeleton-ink-color);
      font-size: 0.875em;
      box-sizing: border-box;
    }

    :host([variant='text']) .skeleton {
      justify-content: flex-start;
    }

    :host(:not([variant='text'])) .skeleton {
      justify-content: center;
    }

    @keyframes fusion-skeleton-shine {
      0% {
        transform: translateX(-100%);
      }
      100% {
        transform: translateX(100%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host(:not([inactive]))::after {
        animation: none;
      }
    }
  `;

  @property({ type: String, reflect: true })
  size?: FusionSkeletonSize;

  @property({ type: String, reflect: true })
  variant?: FusionSkeletonVariant;

  @property({ type: Boolean, reflect: true })
  fluid = false;

  @property({ type: Boolean, reflect: true })
  inactive = false;

  @property({ type: String })
  icon?: string;

  override render() {
    if (this.icon) {
      defineFusionIcon();
    }
    return html`
      <span
        id="root"
        class="skeleton"
        part="skeleton"
        role="status"
        aria-busy=${this.inactive ? 'false' : 'true'}
        aria-label="Loading"
        data-size=${this.size}
        data-variant=${this.variant}
        data-inactive=${String(this.inactive)}
      >
        <slot>${this.icon ? html`<fusion-icon icon=${this.icon}></fusion-icon>` : nothing}</slot>
      </span>
    `;
  }
}

export function defineFusionSkeleton(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_SKELETON_TAG)) {
    customElements.define(FUSION_SKELETON_TAG, FusionSkeleton);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SKELETON_TAG]: FusionSkeleton;
  }
}
