import { css, html, LitElement, nothing } from 'lit';
import { property, state } from 'lit/decorators.js';

export const FUSION_PICTURE_TAG = 'fusion-picture';

export type FusionPicturePosition = 'center' | 'top' | 'bottom' | 'left' | 'right';

export interface FusionPictureEventDetail {
  src: string;
  width?: number;
  height?: number;
}

/**
 * Responsive picture container with optional native lazy loading, object-fit
 * cover/contain modes, and load/error events.
 *
 * @element fusion-picture
 * @slot - Fallback content displayed while loading or when an image fails.
 * @fires loaded - Fired when the image finishes loading.
 * @fires error - Fired when the image fails to load.
 */
export class FusionPicture extends LitElement {
  static override styles = css`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      background-color: var(--eds-color-bg-neutral-fill-muted-default);
      border-radius: var(--eds-spacing-border-radius-rounded);
    }

    picture,
    img {
      display: block;
      width: 100%;
      height: 100%;
    }

    img {
      object-fit: contain;
      object-position: center;
      transition: opacity 150ms ease;
    }

    :host([cover]) img {
      object-fit: cover;
    }

    .fallback {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--eds-color-text-neutral-subtle);
    }
  `;

  @property({ type: String })
  src = '';

  @property({ type: String })
  alt = '';

  @property({ type: String, reflect: true })
  position: FusionPicturePosition = 'center';

  @property({ type: Boolean, reflect: true })
  cover = false;

  @property({ type: Boolean, reflect: true })
  lazy = false;

  @state()
  private hasLoaded = false;

  @state()
  private hasError = false;

  @state()
  width?: number;

  @state()
  height?: number;

  get loaded(): boolean {
    return this.hasLoaded;
  }

  protected override willUpdate(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('src')) {
      this.hasLoaded = false;
      this.hasError = false;
      this.removeAttribute('loaded');
    }
  }

  private handleLoad(event: Event): void {
    const img = event.target as HTMLImageElement;
    this.width = img.naturalWidth;
    this.height = img.naturalHeight;
    this.hasLoaded = true;
    this.hasError = false;
    this.setAttribute('loaded', '');
    this.dispatchEvent(
      new CustomEvent<FusionPictureEventDetail>('loaded', {
        detail: { src: this.src, width: this.width, height: this.height },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleError(): void {
    this.hasLoaded = false;
    this.hasError = true;
    this.removeAttribute('loaded');
    this.dispatchEvent(
      new CustomEvent<FusionPictureEventDetail>('error', {
        detail: { src: this.src },
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      ${
        this.src && !this.hasError
          ? html`
              <picture part="picture">
                <img
                  part="img"
                  src=${this.src}
                  alt=${this.alt}
                  loading=${this.lazy ? 'lazy' : 'eager'}
                  style="object-position: ${this.position};"
                  @load=${this.handleLoad}
                  @error=${this.handleError}
                />
              </picture>
            `
          : nothing
      }
      ${!this.hasLoaded ? html`<div class="fallback" part="fallback"><slot></slot></div>` : nothing}
    `;
  }
}

export function defineFusionPicture(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PICTURE_TAG)) {
    customElements.define(FUSION_PICTURE_TAG, FusionPicture);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PICTURE_TAG]: FusionPicture;
  }
}
