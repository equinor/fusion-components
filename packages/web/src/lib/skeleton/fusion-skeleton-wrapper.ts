import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_SKELETON_WRAPPER_TAG = 'fusion-skeleton-wrapper';

export type FusionSkeletonWrapperDirection = 'horizontal' | 'vertical';

/**
 * Flex container for grouping `<fusion-skeleton>` placeholders horizontally or vertically.
 *
 * @element fusion-skeleton-wrapper
 */
export class FusionSkeletonWrapper extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    :host([direction='vertical']) {
      flex-direction: column;
      align-items: flex-start;
    }

    :host([direction='horizontal']) {
      flex-direction: row;
      align-items: center;
    }
  `;

  @property({ type: String, reflect: true })
  direction: FusionSkeletonWrapperDirection = 'vertical';

  override render() {
    return html`<slot></slot>`;
  }
}

export function defineFusionSkeletonWrapper(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_SKELETON_WRAPPER_TAG)) {
    customElements.define(FUSION_SKELETON_WRAPPER_TAG, FusionSkeletonWrapper);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SKELETON_WRAPPER_TAG]: FusionSkeletonWrapper;
  }
}
