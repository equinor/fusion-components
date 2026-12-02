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
      display: inline-block;
      vertical-align: middle;
    }

    :host([fluid]) {
      display: block;
      width: 100%;
    }

    .skeleton {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--eds-color-bg-neutral-fill-muted-default);
      border-radius: var(--eds-spacing-border-radius-rounded);
      overflow: hidden;
      position: relative;
      color: var(--eds-color-text-neutral-subtle);
    }

    .skeleton[data-variant='text'] {
      border-radius: var(--eds-spacing-border-radius-rounded);
    }

    .skeleton[data-variant='text'][data-size='x-small'] {
      height: 0.75rem;
      width: 6rem;
    }

    .skeleton[data-variant='text'][data-size='small'] {
      height: 0.875rem;
      width: 10rem;
    }

    .skeleton[data-variant='text'][data-size='medium'] {
      height: 1rem;
      width: 14rem;
    }

    .skeleton[data-variant='text'][data-size='large'] {
      height: 1.5rem;
      width: 18rem;
    }

    .skeleton[data-variant='circle'],
    .skeleton[data-variant='square'] {
      aspect-ratio: 1 / 1;
    }

    .skeleton[data-variant='circle'] {
      border-radius: var(--eds-spacing-border-radius-pill);
    }

    .skeleton[data-variant='circle'][data-size='x-small'],
    .skeleton[data-variant='square'][data-size='x-small'] {
      width: 24px;
      height: 24px;
    }

    .skeleton[data-variant='circle'][data-size='small'],
    .skeleton[data-variant='square'][data-size='small'] {
      width: 32px;
      height: 32px;
    }

    .skeleton[data-variant='circle'][data-size='medium'],
    .skeleton[data-variant='square'][data-size='medium'] {
      width: 48px;
      height: 48px;
    }

    .skeleton[data-variant='circle'][data-size='large'],
    .skeleton[data-variant='square'][data-size='large'] {
      width: 64px;
      height: 64px;
    }

    .skeleton[data-variant='rectangle'][data-size='x-small'] {
      width: 120px;
      height: 48px;
    }

    .skeleton[data-variant='rectangle'][data-size='small'] {
      width: 180px;
      height: 72px;
    }

    .skeleton[data-variant='rectangle'][data-size='medium'] {
      width: 240px;
      height: 112px;
    }

    .skeleton[data-variant='rectangle'][data-size='large'] {
      width: 320px;
      height: 160px;
    }

    :host([fluid]) .skeleton {
      width: 100%;
    }

    .skeleton:not([data-inactive='true']) {
      animation: fusion-skeleton-pulse 1.6s ease-in-out infinite;
    }

    @keyframes fusion-skeleton-pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.45;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .skeleton:not([data-inactive='true']) {
        animation: none;
      }
    }
  `;

  @property({ type: String, reflect: true })
  size: FusionSkeletonSize = 'medium';

  @property({ type: String, reflect: true })
  variant: FusionSkeletonVariant = 'text';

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
        class="skeleton"
        part="skeleton"
        role="status"
        aria-busy=${this.inactive ? 'false' : 'true'}
        aria-label="Loading"
        data-size=${this.size}
        data-variant=${this.variant}
        data-inactive=${String(this.inactive)}
      >
        ${this.icon ? html`<fusion-icon icon=${this.icon}></fusion-icon>` : nothing}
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
