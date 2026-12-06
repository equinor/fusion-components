import { css, html, LitElement, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_STEP_TAG = 'fwc-step';

/**
 * Individual step definition and content container used inside `<fwc-stepper>`.
 * Displays its slotted body content only when `active` is true, while providing
 * metadata (`stepKey`, `title`, `description`, `disabled`, `done`, `position`, optional `badge` slot)
 * to the parent `<fwc-stepper>`.
 *
 * @element fwc-step
 * @slot - Step body content shown when this step is active.
 * @slot badge - Optional custom indicator content rendered inside the step's badge circle.
 */
export class FusionStep extends LitElement {
  static override styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host(:not([active])) {
      display: none;
    }

    .badge-slot-sink {
      display: none;
    }
  `;

  @property({ type: String, reflect: true, attribute: 'step-key' })
  stepKey = '';

  @property({ type: String, reflect: true })
  override title = '';

  @property({ type: String, reflect: true })
  description?: string;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  done = false;

  @property({ type: Number, reflect: true })
  position?: number;

  @property({ type: String, reflect: true })
  badge?: string;

  @property({ type: Boolean, reflect: true })
  active = false;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'tabpanel');
    }
    this.hidden = !this.active;
  }

  protected override willUpdate(changedProperties: PropertyValues<this>): void {
    if (changedProperties.has('active')) {
      this.hidden = !this.active;
    }
  }

  protected override updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (
      changedProperties.has('stepKey') ||
      changedProperties.has('title') ||
      changedProperties.has('description') ||
      changedProperties.has('disabled') ||
      changedProperties.has('done') ||
      changedProperties.has('position') ||
      changedProperties.has('badge')
    ) {
      this.dispatchEvent(
        new CustomEvent('fwc-step-updated', {
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  /** Returns custom badge text/content from the `badge` property or `[slot="badge"]` child. */
  public getCustomBadgeText(): string | undefined {
    if (this.badge) {
      return this.badge;
    }
    const slotted = this.querySelector('[slot="badge"]');
    const text = slotted?.textContent?.trim();
    return text || undefined;
  }

  private handleBadgeSlotChange(): void {
    this.dispatchEvent(
      new CustomEvent('fwc-step-updated', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    return html`
      <div class="badge-slot-sink" aria-hidden="true">
        <slot name="badge" @slotchange=${this.handleBadgeSlotChange}></slot>
      </div>
      <slot></slot>
    `;
  }
}

export function defineFusionStep(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_STEP_TAG)) {
    customElements.define(FUSION_STEP_TAG, FusionStep);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_STEP_TAG]: FusionStep;
  }
}
