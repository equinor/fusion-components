import { css, html, LitElement } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_TAB_TAG = 'fwc-tab';

export type FusionTabAlign = 'left' | 'right';

export interface FusionTabSelectRequestDetail {
  tab: FusionTab;
}

let tabIdCounter = 0;

/**
 * Individual tab trigger used inside `<fwc-tabs>`.
 * Styled with Equinor Design System (EDS) v2 semantic tokens for Light and Dark modes.
 *
 * @element fwc-tab
 * @slot - Tab label content (falls back to `title` property).
 */
export class FusionTab extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      min-height: 2.75rem;
      padding: 0 var(--eds-spacing-horizontal-md, 16px);
      box-sizing: border-box;
      font-family: inherit;
      font-size: 0.9375rem;
      font-weight: 500;
      line-height: 1.25;
      color: var(--eds-color-text-neutral-subtle, #565656);
      background-color: transparent;
      cursor: pointer;
      user-select: none;
      outline: none;
      white-space: nowrap;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      bottom: 0;
      height: 2px;
      background-color: transparent;
      transition: background-color 120ms ease;
    }

    :host(:hover:not([disabled])) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, rgba(0, 112, 121, 0.08));
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host([active]) {
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    :host([active])::after {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }

    :host([active]:hover:not([disabled])) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }

    :host(:focus-visible) {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -2px;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
    }

    :host([disabled]) {
      color: var(--eds-color-text-disabled, #6f6f6f);
      cursor: not-allowed;
      pointer-events: none;
      opacity: 0.65;
    }

    .label {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `;

  @property({ type: String, reflect: true, attribute: 'tab-key' })
  tabKey?: string;

  @property({ type: String, reflect: true })
  override title = '';

  @property({ type: String, reflect: true })
  align: FusionTabAlign = 'left';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  active = false;

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'tab');
    }
    if (!this.id) {
      tabIdCounter += 1;
      this.id = `fwc-tab-${tabIdCounter}`;
    }
    this.syncSlot();
    this.syncAria();
    this.addEventListener('click', this.handleHostClick);
  }

  override disconnectedCallback(): void {
    this.removeEventListener('click', this.handleHostClick);
    super.disconnectedCallback();
  }

  protected override willUpdate(): void {
    this.syncSlot();
    this.syncAria();
  }

  private syncSlot(): void {
    const expectedSlot = this.align === 'right' ? 'tab-right' : 'tab';
    if (this.getAttribute('slot') !== expectedSlot) {
      this.setAttribute('slot', expectedSlot);
    }
  }

  private syncAria(): void {
    this.setAttribute('aria-selected', this.active ? 'true' : 'false');
    this.setAttribute('aria-disabled', this.disabled ? 'true' : 'false');
    this.setAttribute('tabindex', !this.disabled && this.active ? '0' : '-1');
  }

  private readonly handleHostClick = (event: MouseEvent): void => {
    if (this.disabled) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    this.dispatchEvent(
      new CustomEvent<FusionTabSelectRequestDetail>('fwc-tab-select', {
        detail: { tab: this },
        bubbles: true,
        composed: true,
      }),
    );
  };

  override render() {
    return html`
      <span class="label" part="label">
        <slot>${this.title}</slot>
      </span>
    `;
  }
}

export function defineFusionTab(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TAB_TAG)) {
    customElements.define(FUSION_TAB_TAG, FusionTab);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TAB_TAG]: FusionTab;
  }
}
