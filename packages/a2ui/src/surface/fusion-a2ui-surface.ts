import '@a2ui/lit';
import type { LitComponentApi } from '@a2ui/lit';
import {
  type ActionPayload,
  type Catalog,
  MessageProcessor,
  type ProcessableMessage,
  type RendererErrorMessage,
  type SurfaceModel,
} from '@a2ui/web_core';
import { getMarkdownRenderer, setMarkdownRenderer } from '@a2ui/web_core/universal';
import { css, html, LitElement, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { fusionCatalog } from '../catalog/index.js';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function ensureDefaultMarkdownRenderer(): void {
  if (!getMarkdownRenderer()) {
    setMarkdownRenderer(async (value) => escapeHtml(value));
  }
}

export const FUSION_A2UI_SURFACE_TAG = 'fwc-a2ui-surface';

export interface FusionA2uiErrorDetail {
  errors: readonly RendererErrorMessage[];
}

export interface FusionA2uiDataChangeDetail {
  surfaceId: string;
  dataModel: Record<string, unknown>;
}

/**
 * Fusion A2UI surface renderer built on `@a2ui/web_core` and `@a2ui/lit`.
 *
 * Accepts either a pre-managed `surface` (`SurfaceModel`) or declarative A2UI
 * `messages` processed with the Fusion A2UI catalog.
 *
 * @element fwc-a2ui-surface
 * @fires fusion-a2ui-action - Fired when a component inside the surface dispatches an A2UI action.
 * @fires fusion-a2ui-data-change - Fired when the surface data model updates with a cloned snapshot.
 * @fires fusion-a2ui-error - Fired when message processing returns validation or runtime errors.
 */
export class FusionA2uiSurface extends LitElement {
  static override styles = css`
    :host {
      display: block;
      color: var(--eds-color-text-neutral-strong);
      --a2ui-color-on-background: var(--eds-color-text-neutral-strong);
      --a2ui-text-color-text: var(--eds-color-text-neutral-strong);
      --a2ui-text-caption-color: var(--eds-color-text-neutral-subtle);
      font-family: inherit;
    }

    .surface-container {
      display: block;
      padding-block: var(--eds-spacing-vertical-md);
      padding-inline: var(--eds-spacing-horizontal-md);
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 1px solid var(--eds-color-border-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-surface);
    }

    .surface-error {
      padding-block: var(--eds-spacing-vertical-sm);
      padding-inline: var(--eds-spacing-horizontal-md);
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 1px solid var(--eds-color-border-danger-medium);
      background-color: var(--eds-color-bg-danger-surface);
      color: var(--eds-color-text-danger-subtle);
      font-size: 0.875rem;
    }

    .surface-empty {
      color: var(--eds-color-text-neutral-subtle);
      font-size: 0.875rem;
    }
  `;

  /** Optional externally managed A2UI SurfaceModel. */
  @property({ attribute: false })
  surface?: SurfaceModel<LitComponentApi>;

  /** Declarative A2UI protocol messages to process into a live surface. */
  @property({ attribute: false })
  messages?: readonly ProcessableMessage[];

  /** Optional surface ID to display when `messages` defines multiple surfaces. */
  @property({ type: String, attribute: 'surface-id', reflect: true })
  surfaceId?: string;

  /** Catalogs registered on the internal MessageProcessor (defaults to `[fusionCatalog]`). */
  @property({ attribute: false })
  catalogs?: Catalog<LitComponentApi>[];

  @state()
  private resolvedSurface?: SurfaceModel<LitComponentApi>;

  @state()
  private errorMessages: readonly RendererErrorMessage[] = [];

  private processor?: MessageProcessor<LitComponentApi>;
  private dataModelSubscription?: { unsubscribe: () => void };

  override connectedCallback(): void {
    super.connectedCallback();
    ensureDefaultMarkdownRenderer();
    if (this.resolvedSurface && !this.dataModelSubscription) {
      this.subscribeToDataModel(this.resolvedSurface);
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.disposeDataModelSubscription();
    this.disposeProcessor();
  }

  /** Returns a cloned snapshot of the active surface's data model, if loaded. */
  public getDataModel(): Record<string, unknown> | undefined {
    const raw = this.resolvedSurface?.dataModel.get<Record<string, unknown>>('/');
    if (!raw || typeof raw !== 'object') {
      return undefined;
    }
    return structuredClone(raw);
  }

  protected override willUpdate(changedProperties: PropertyValues): void {
    if (
      changedProperties.has('surface') ||
      changedProperties.has('messages') ||
      changedProperties.has('surfaceId') ||
      changedProperties.has('catalogs')
    ) {
      this.syncSurface();
    }
  }

  private disposeDataModelSubscription(): void {
    this.dataModelSubscription?.unsubscribe();
    this.dataModelSubscription = undefined;
  }

  private subscribeToDataModel(activeSurface: SurfaceModel<LitComponentApi>): void {
    this.disposeDataModelSubscription();
    this.dataModelSubscription = activeSurface.dataModel.subscribe<Record<string, unknown>>(
      '/',
      (value) => {
        const snapshot = value && typeof value === 'object' ? structuredClone(value) : {};
        this.dispatchEvent(
          new CustomEvent<FusionA2uiDataChangeDetail>('fusion-a2ui-data-change', {
            detail: {
              surfaceId: activeSurface.id,
              dataModel: snapshot,
            },
            bubbles: true,
            composed: true,
          }),
        );
      },
    );
  }

  private disposeProcessor(): void {
    this.processor?.dispose();
    this.processor = undefined;
  }

  private handleAction = (action: ActionPayload): void => {
    this.dispatchEvent(
      new CustomEvent<ActionPayload>('fusion-a2ui-action', {
        detail: action,
        bubbles: true,
        composed: true,
      }),
    );
  };

  private syncSurface(): void {
    this.disposeDataModelSubscription();

    if (this.surface) {
      this.disposeProcessor();
      this.errorMessages = [];
      this.resolvedSurface = this.surface;
      this.subscribeToDataModel(this.surface);
      return;
    }

    this.disposeProcessor();

    if (!this.messages || this.messages.length === 0) {
      this.errorMessages = [];
      this.resolvedSurface = undefined;
      return;
    }

    const activeCatalogs = this.catalogs?.length ? this.catalogs : [fusionCatalog];
    const processor = new MessageProcessor<LitComponentApi>(activeCatalogs, this.handleAction, {
      reportErrorsOnly: true,
    });
    this.processor = processor;

    const errors = processor.processMessagesWithErrors(this.messages);
    this.errorMessages = errors;

    if (errors.length > 0) {
      this.dispatchEvent(
        new CustomEvent<FusionA2uiErrorDetail>('fusion-a2ui-error', {
          detail: { errors },
          bubbles: true,
          composed: true,
        }),
      );
    }

    if (this.surfaceId) {
      this.resolvedSurface = processor.model.getSurface(this.surfaceId);
    } else {
      const firstSurface = processor.model.surfacesMap.values().next().value;
      this.resolvedSurface = firstSurface;
    }

    if (this.resolvedSurface) {
      this.subscribeToDataModel(this.resolvedSurface);
    }
  }

  override render() {
    if (this.errorMessages.length > 0) {
      const firstError = this.errorMessages[0];
      const summary = firstError
        ? JSON.stringify(firstError)
        : 'Failed to process A2UI surface messages.';
      return html`
        <div class="surface-error" role="alert" part="error">
          <strong>A2UI surface error:</strong> ${summary}
        </div>
      `;
    }

    const activeSurface = this.resolvedSurface;
    if (!activeSurface) {
      return html`
        <div class="surface-container" part="surface">
          <span class="surface-empty">No A2UI surface loaded.</span>
        </div>
      `;
    }

    return html`
      <div class="surface-container" part="surface">
        <a2ui-surface .surface=${activeSurface}></a2ui-surface>
      </div>
    `;
  }
}

export function defineFusionA2uiSurface(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_A2UI_SURFACE_TAG)) {
    customElements.define(FUSION_A2UI_SURFACE_TAG, FusionA2uiSurface);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_A2UI_SURFACE_TAG]: FusionA2uiSurface;
  }
}
