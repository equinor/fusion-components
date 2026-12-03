import { css, html, LitElement, nothing } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_LIST_ITEM_TAG = 'fusion-list-item';

export type FusionListItemGraphic = 'icon' | 'avatar' | 'medium' | 'large' | 'control' | null;

/**
 * Interactive list row styled with EDS v2 tokens (replaces `@material/mwc-list-item`).
 *
 * @element fusion-list-item
 * @slot - Primary item text.
 * @slot secondary - Optional second line when `twoline` is enabled.
 * @slot graphic - Optional leading icon or avatar when `graphic` is set.
 * @slot meta - Optional trailing metadata or icon when `has-meta` is set.
 * @fires request-selected - Dispatched when clicked or activated via keyboard.
 */
export class FusionListItem extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm);
      min-height: 2.75rem;
      padding: var(--eds-spacing-vertical-xs) var(--fusion-list-side-padding, var(--eds-spacing-horizontal-md));
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong);
      background-color: transparent;
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.35;
      cursor: pointer;
      user-select: none;
      outline: none;
      transition: background-color 120ms ease;
    }

    :host([twoline]) {
      min-height: 3.75rem;
    }

    :host(:hover:not([disabled]):not([noninteractive])) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover);
    }

    :host(:focus-visible:not([disabled]):not([noninteractive])) {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: -2px;
    }

    :host([selected]),
    :host([activated]) {
      background-color: var(--eds-color-bg-accent-fill-muted-default, #deedee);
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    :host([selected]:hover:not([disabled]):not([noninteractive])),
    :host([activated]:hover:not([disabled]):not([noninteractive])) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover);
    }

    :host([disabled]) {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled);
      pointer-events: none;
    }

    :host([noninteractive]) {
      cursor: default;
    }

    .graphic {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      color: var(--eds-color-text-neutral-subtle);
    }

    :host([selected]) .graphic,
    :host([activated]) .graphic {
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    .graphic--avatar {
      width: 2.5rem;
      height: 2.5rem;
    }

    .graphic--medium {
      width: 3rem;
      height: 3rem;
    }

    .graphic--large {
      width: 3.5rem;
      height: 3.5rem;
    }

    .text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1 1 auto;
    }

    .primary {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .secondary {
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .meta {
      display: inline-flex;
      align-items: center;
      flex: 0 0 auto;
      margin-inline-start: auto;
      color: var(--eds-color-text-neutral-subtle);
      font-size: 0.75rem;
    }
  `;

  @property({ type: String, reflect: true })
  value = '';

  @property({ type: String, reflect: true })
  group: string | null = null;

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  twoline = false;

  @property({ type: Boolean, reflect: true })
  activated = false;

  @property({ type: Boolean, reflect: true })
  selected = false;

  @property({ type: Boolean, reflect: true })
  noninteractive = false;

  @property({ type: String, reflect: true })
  graphic: FusionListItemGraphic = null;

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, 'hasmeta'];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'hasmeta') {
      this.hasMeta = newVal !== null && newVal !== 'false';
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: Boolean, reflect: true, attribute: 'has-meta' })
  hasMeta = false;

  @property({ attribute: false })
  dataSource?: unknown;

  get text(): string {
    return (this.textContent ?? '').trim();
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'listitem');
    }
    if (!this.noninteractive && !this.disabled && !this.hasAttribute('tabindex')) {
      this.setAttribute('tabindex', '0');
    }
    this.addEventListener('click', this.handleActivate);
    this.addEventListener('keydown', this.handleKeydown);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('click', this.handleActivate);
    this.removeEventListener('keydown', this.handleKeydown);
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('selected') || changed.has('activated')) {
      this.setAttribute('aria-selected', String(this.selected || this.activated));
    }
    if (changed.has('disabled')) {
      this.setAttribute('aria-disabled', String(this.disabled));
    }
  }

  protected requestSelect(source: 'interaction' | 'property' = 'interaction'): void {
    if (this.disabled || this.noninteractive) {
      return;
    }
    this.dispatchEvent(
      new CustomEvent('request-selected', {
        detail: { source, selected: !this.selected, item: this },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private readonly handleActivate = (): void => {
    this.requestSelect('interaction');
  };

  private readonly handleKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.requestSelect('interaction');
    }
  };

  protected renderGraphic() {
    if (!this.graphic) {
      return nothing;
    }
    return html`<span class="graphic graphic--${this.graphic}" part="graphic"><slot name="graphic"></slot></span>`;
  }

  protected renderText() {
    return html`
      <span class="text" part="text">
        <span class="primary"><slot></slot></span>
        ${this.twoline ? html`<span class="secondary"><slot name="secondary"></slot></span>` : nothing}
      </span>
    `;
  }

  protected renderMeta() {
    return html`<span class="meta" part="meta"><slot name="meta"></slot></span>`;
  }

  override render() {
    return html`${this.renderGraphic()}${this.renderText()}${this.renderMeta()}`;
  }
}

export function defineFusionListItem(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_LIST_ITEM_TAG)) {
    customElements.define(FUSION_LIST_ITEM_TAG, FusionListItem);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_LIST_ITEM_TAG]: FusionListItem;
  }
}
