import { LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_INTERSECTION_TAG = 'fusion-intersection';

export interface FusionIntersectionDetail {
  entry: IntersectionObserverEntry;
  intersected: boolean;
}

const thresholdConverter = (value: string | null): number | number[] | undefined => {
  if (!value) {
    return undefined;
  }
  const parsed = value
    .split(',')
    .map((part) => Number.parseFloat(part.trim()))
    .filter((num) => !Number.isNaN(num));
  if (parsed.length === 0) {
    return undefined;
  }
  return parsed.length === 1 ? parsed[0] : parsed;
};

/**
 * Light-DOM wrapper element that observes viewport intersection via `IntersectionObserver`
 * and reflects the `intersected` boolean attribute.
 *
 * @element fusion-intersection
 * @fires intersect - Dispatched whenever intersection state updates.
 * @fires fusion-intersect - Typed intersection event with `{ entry, intersected }`.
 */
export class FusionIntersection extends LitElement {
  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  once = false;

  @property({ type: String })
  margin?: string;

  @property({ converter: { fromAttribute: thresholdConverter } })
  threshold?: number | number[];

  observer?: IntersectionObserver;

  get intersected(): boolean {
    return this.hasAttribute('intersected');
  }

  get options(): IntersectionObserverInit {
    return {
      rootMargin: this.margin,
      threshold: this.threshold,
    };
  }

  protected override createRenderRoot(): HTMLElement {
    return this;
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.disabled) {
      this.attachObserver();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.detachObserver();
  }

  override attributeChangedCallback(
    name: string,
    oldValue: string | null,
    newValue: string | null,
  ): void {
    super.attributeChangedCallback(name, oldValue, newValue);
    if (['disabled', 'margin', 'threshold'].includes(name) && oldValue !== newValue) {
      if (this.disabled) {
        this.detachObserver();
      } else if (this.isConnected) {
        this.attachObserver();
      }
    }
  }

  private attachObserver(): void {
    this.detachObserver();
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }
    this.observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) {
        return;
      }
      if (entry.isIntersecting) {
        this.setAttribute('intersected', '');
        if (this.once) {
          this.detachObserver();
        }
      } else {
        this.removeAttribute('intersected');
      }
      const detail: FusionIntersectionDetail = {
        entry,
        intersected: entry.isIntersecting,
      };
      this.dispatchEvent(new CustomEvent('intersect', { detail, bubbles: true, composed: true }));
      this.dispatchEvent(
        new CustomEvent('fusion-intersect', { detail, bubbles: true, composed: true }),
      );
    }, this.options);
    this.observer.observe(this);
  }

  private detachObserver(): void {
    this.observer?.disconnect();
    this.observer = undefined;
  }
}

export function defineFusionIntersection(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_INTERSECTION_TAG)) {
    customElements.define(FUSION_INTERSECTION_TAG, FusionIntersection);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_INTERSECTION_TAG]: FusionIntersection;
  }
}
