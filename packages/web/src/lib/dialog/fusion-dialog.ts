import { css, html, LitElement, nothing } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { defineFusionIconButton } from '../icon-button/fusion-icon-button.js';

export const FUSION_DIALOG_TAG = 'fwc-dialog';

export type FusionDialogSize = 'sm' | 'md' | 'lg' | 'full';
export type FusionDialogCloseReason = 'escape' | 'backdrop' | 'close-button' | 'api';

export interface FusionDialogCloseDetail {
  reason: FusionDialogCloseReason;
}

const booleanAttrConverter = {
  fromAttribute(value: string | null): boolean {
    if (value === null) {
      return false;
    }
    return value.toLowerCase() !== 'false';
  },
  toAttribute(value: boolean): string | null {
    return value ? '' : null;
  },
};

/**
 * Fusion modal dialog backed by the native HTML `<dialog>` element and styled
 * with Equinor Design System (EDS) v2 tokens.
 *
 * Uses a comfortable responsive default width (`min(560px, calc(100vw - 2rem))`)
 * with `size="sm" | "md" | "lg" | "full"` presets and `--fwc-dialog-width` /
 * `--fwc-dialog-max-width` overrides.
 *
 * @element fwc-dialog
 * @slot header - Custom header content (replaces `heading` when provided).
 * @slot - Scrollable main dialog body content.
 * @slot actions - Right-aligned footer action buttons.
 * @fires close - Dispatched with `{ reason }` when the dialog closes.
 * @fires fusion-close - Composed bubbling alias of `close` with `{ reason }`.
 * @fires cancel - Cancelable event fired before dismissing via Escape.
 */
export class FusionDialog extends LitElement {
  static override styles = css`
    :host {
      display: contents;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --_dialog-width: min(560px, calc(100vw - 2rem));
    }

    :host([size='sm']) {
      --_dialog-width: min(420px, calc(100vw - 2rem));
    }

    :host([size='md']) {
      --_dialog-width: min(560px, calc(100vw - 2rem));
    }

    :host([size='lg']) {
      --_dialog-width: min(780px, calc(100vw - 2rem));
    }

    :host([size='full']) {
      --_dialog-width: calc(100vw - 3rem);
    }

    dialog.dialog {
      padding: 0;
      margin: auto;
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      box-shadow: var(
        --eds-elevation-high,
        0 7px 8px -4px rgba(0, 0, 0, 0.2),
        0 12px 17px 2px rgba(0, 0, 0, 0.14),
        0 5px 22px 4px rgba(0, 0, 0, 0.12)
      );
      width: var(--fwc-dialog-width, var(--_dialog-width));
      max-width: var(--fwc-dialog-max-width, calc(100vw - 2rem));
      max-height: var(--fwc-dialog-max-height, calc(100vh - 3rem));
      overflow: hidden;
      box-sizing: border-box;
    }

    dialog.dialog[open] {
      display: flex;
      flex-direction: column;
    }

    dialog.dialog::backdrop {
      background: var(--fwc-dialog-backdrop, rgba(0, 0, 0, 0.48));
    }

    .surface {
      display: flex;
      flex-direction: column;
      max-height: var(--fwc-dialog-max-height, calc(100vh - 3rem));
      width: 100%;
      min-height: 0;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      padding: var(--eds-spacing-vertical-md, 16px) var(--eds-spacing-horizontal-lg, 24px);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
    }

    .header[hidden] {
      display: none;
    }

    .header-content {
      flex: 1 1 auto;
      min-width: 0;
    }

    .heading {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 500;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .close-btn {
      flex-shrink: 0;
      margin-inline-end: -6px;
    }

    .body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: var(--eds-spacing-vertical-md, 16px) var(--eds-spacing-horizontal-lg, 24px);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: 0.9375rem;
      line-height: 1.5;
    }

    .actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      padding: var(--eds-spacing-vertical-sm, 12px) var(--eds-spacing-horizontal-lg, 24px);
      border-top: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
    }

    .actions[hidden] {
      display: none;
    }
  `;

  /** Controls whether the dialog is open. */
  @property({ type: Boolean, reflect: true })
  open = false;

  /** Allows closing via backdrop click and Escape key. */
  @property({ converter: booleanAttrConverter, reflect: true })
  dismissible = true;

  /** Alias for `dismissible` matching EDS Dialog (`isDismissable` / `is-dismissable`). */
  @property({ attribute: 'is-dismissable', converter: booleanAttrConverter })
  get isDismissable(): boolean {
    return this.dismissible;
  }
  set isDismissable(value: boolean) {
    this.dismissible = Boolean(value);
  }

  /** Renders the built-in top-right close button when true. */
  @property({ converter: booleanAttrConverter, reflect: true })
  closable = true;

  /** Alias for `closable` (`showClose` / `show-close`). */
  @property({ attribute: 'show-close', converter: booleanAttrConverter })
  get showClose(): boolean {
    return this.closable;
  }
  set showClose(value: boolean) {
    this.closable = Boolean(value);
  }

  /** Responsive width preset. */
  @property({ type: String, reflect: true })
  size: FusionDialogSize = 'md';

  /** Optional heading rendered in the header bar when `slot="header"` is empty. */
  @property({ type: String })
  heading?: string;

  @state()
  private hasHeaderSlot = false;

  @state()
  private hasActionsSlot = false;

  @query('dialog.dialog')
  private dialogEl?: HTMLDialogElement;

  private isSyncingClose = false;

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeDocumentKeyListener();
    this.closeNativeDialog();
  }

  protected override firstUpdated(): void {
    this.syncSlotPresence();
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('open')) {
      if (this.open) {
        this.syncSlotPresence();
        this.openNativeDialog();
        this.addDocumentKeyListener();
      } else {
        this.removeDocumentKeyListener();
        this.closeNativeDialog();
      }
    }
  }

  /** Opens the dialog. */
  show(): void {
    this.open = true;
  }

  /** Opens the dialog modally (alias for `show()`). */
  showModal(): void {
    this.open = true;
  }

  /** Closes the dialog and emits `close` / `fusion-close`. */
  close(reason: FusionDialogCloseReason = 'api'): void {
    this.requestClose(reason);
  }

  private openNativeDialog(): void {
    const dialog = this.dialogEl;
    if (!dialog || dialog.open) {
      return;
    }
    if (typeof dialog.showModal === 'function') {
      try {
        dialog.showModal();
        return;
      } catch {
        // Fallback for non-browser DOM implementations (e.g. happy-dom) or detached nodes.
      }
    }
    dialog.setAttribute('open', '');
  }

  private closeNativeDialog(): void {
    const dialog = this.dialogEl;
    if (!dialog) {
      return;
    }
    if (typeof dialog.close === 'function' && dialog.open) {
      this.isSyncingClose = true;
      try {
        dialog.close();
      } catch {
        dialog.removeAttribute('open');
      } finally {
        this.isSyncingClose = false;
      }
    } else if (dialog.hasAttribute('open')) {
      dialog.removeAttribute('open');
    }
  }

  private addDocumentKeyListener(): void {
    if (typeof document !== 'undefined') {
      document.addEventListener('keydown', this.handleDocumentKeyDown);
    }
  }

  private removeDocumentKeyListener(): void {
    if (typeof document !== 'undefined') {
      document.removeEventListener('keydown', this.handleDocumentKeyDown);
    }
  }

  private readonly handleDocumentKeyDown = (event: KeyboardEvent): void => {
    if (!this.open || event.key !== 'Escape') {
      return;
    }
    event.preventDefault();
    this.handleEscapeAttempt();
  };

  private handleEscapeAttempt(): void {
    if (!this.open || !this.dismissible) {
      return;
    }
    const cancelEvent = new CustomEvent('cancel', {
      bubbles: false,
      composed: true,
      cancelable: true,
    });
    if (!this.dispatchEvent(cancelEvent)) {
      return;
    }
    this.requestClose('escape');
  }

  private handleNativeCancel(event: Event): void {
    event.preventDefault();
    this.handleEscapeAttempt();
  }

  private handleNativeClose(): void {
    if (this.isSyncingClose || !this.open) {
      return;
    }
    this.requestClose('api');
  }

  private handleDialogClick(event: MouseEvent): void {
    if (!this.dismissible || !this.open) {
      return;
    }
    if (event.target === this.dialogEl) {
      this.requestClose('backdrop');
    }
  }

  private handleCloseButtonClick(): void {
    this.requestClose('close-button');
  }

  private requestClose(reason: FusionDialogCloseReason): void {
    if (!this.open) {
      return;
    }
    this.open = false;
    this.removeDocumentKeyListener();
    this.closeNativeDialog();

    const detail: FusionDialogCloseDetail = { reason };
    this.dispatchEvent(
      new CustomEvent<FusionDialogCloseDetail>('close', {
        detail,
        bubbles: false,
        composed: true,
      }),
    );
    this.dispatchEvent(
      new CustomEvent<FusionDialogCloseDetail>('fusion-close', {
        detail,
        bubbles: true,
        composed: true,
      }),
    );
  }

  private slotHasContent(slot: HTMLSlotElement | null): boolean {
    if (!slot) {
      return false;
    }
    return slot.assignedNodes({ flatten: true }).some((node) => {
      return node.nodeType === Node.ELEMENT_NODE || Boolean(node.textContent?.trim());
    });
  }

  private syncSlotPresence(): void {
    this.hasHeaderSlot = this.slotHasContent(
      this.renderRoot.querySelector<HTMLSlotElement>('slot[name="header"]'),
    );
    this.hasActionsSlot = this.slotHasContent(
      this.renderRoot.querySelector<HTMLSlotElement>('slot[name="actions"]'),
    );
  }

  private handleHeaderSlotChange(event: Event): void {
    // Event target is the header slot element emitting slotchange.
    this.hasHeaderSlot = this.slotHasContent(event.target as HTMLSlotElement);
  }

  private handleActionsSlotChange(event: Event): void {
    // Event target is the actions slot element emitting slotchange.
    this.hasActionsSlot = this.slotHasContent(event.target as HTMLSlotElement);
  }

  override render() {
    const showHeader = this.hasHeaderSlot || Boolean(this.heading) || this.closable;

    return html`
      <dialog
        class="dialog"
        part="dialog"
        aria-modal="true"
        aria-label=${!this.hasHeaderSlot && this.heading ? this.heading : nothing}
        @cancel=${this.handleNativeCancel}
        @close=${this.handleNativeClose}
        @click=${this.handleDialogClick}
      >
        <div class="surface" part="surface">
          <div class="header" part="header" ?hidden=${!showHeader}>
            <div class="header-content">
              <slot name="header" @slotchange=${this.handleHeaderSlotChange}>
                ${this.heading ? html`<h2 class="heading" part="heading">${this.heading}</h2>` : nothing}
              </slot>
            </div>
            ${
              this.closable
                ? html`
                    <fwc-icon-button
                      class="close-btn"
                      part="close-button"
                      icon="close"
                      size="small"
                      color="neutral"
                      label="Close dialog"
                      @click=${this.handleCloseButtonClick}
                    ></fwc-icon-button>
                  `
                : nothing
            }
          </div>
          <div class="body" part="body">
            <slot></slot>
          </div>
          <div class="actions" part="actions" ?hidden=${!this.hasActionsSlot}>
            <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          </div>
        </div>
      </dialog>
    `;
  }
}

export function defineFusionDialog(): void {
  defineFusionIconButton();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_DIALOG_TAG)) {
    customElements.define(FUSION_DIALOG_TAG, FusionDialog);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_DIALOG_TAG]: FusionDialog;
  }
}
