import '@equinor/fusion-components-web/badge';
import '@equinor/fusion-components-web/empty-state';
import '@equinor/fusion-components-web/list';
import '@equinor/fusion-components-web/segmented-control';
import '@equinor/fusion-components-web/textinput';
import '@equinor/fusion-components-web/tooltip';
import '@equinor/fusion-components-web/typography';

import type { FusionSegmentedControlChangeDetail } from '@equinor/fusion-components-web/segmented-control';
import type { FusionTextInputDetail } from '@equinor/fusion-components-web/textinput';
import { css, html, LitElement, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ReviewEntry, SidebarFilter, SnapshotStatus } from '../shared/types.js';
import { isValidFilter } from './helpers.js';

export const VISUAL_REVIEW_SIDEBAR_TAG = 'visual-review-sidebar';

/**
 * Filterable, searchable component list sidebar for the Visual Review Cockpit.
 *
 * @element visual-review-sidebar
 * @fires select-component - Dispatched with `{ slug }` when a component row is activated.
 * @fires search-change - Dispatched with `{ value }` when the search query updates.
 * @fires filter-change - Dispatched with `{ filter }` when the filter segment changes.
 */
@customElement(VISUAL_REVIEW_SIDEBAR_TAG)
export class VisualReviewSidebar extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      font-family: inherit;
    }

    .controls {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-xs, 8px);
      padding: var(--eds-spacing-inset-sm-horizontal, 12px);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
    }

    fwc-textinput {
      width: 100%;
      min-width: 0;
    }

    .list-scroll {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: var(--eds-spacing-vertical-3xs, 4px) 0;
    }

    fwc-list {
      background: transparent;
    }

    fwc-list-item {
      --fusion-list-side-padding: 12px;
      border-left: 3px solid transparent;
    }

    fwc-list-item[selected] {
      border-left-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }

    fwc-list-item[data-reviewed='true'] .item-title {
      opacity: 0.78;
    }

    .indicators {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .dot-pair {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 4px;
      border-radius: 9999px;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      display: inline-block;
    }

    .dot[data-status='unchanged'] {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    .dot[data-status='changed'] {
      background-color: var(--eds-color-bg-warning-fill-emphasis-default, #eb7a00);
    }

    .dot[data-status='added'] {
      background-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
    }

    .dot[data-status='removed'] {
      background-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    .empty-wrap {
      padding: 12px;
    }
  `;

  @property({ attribute: false })
  entries: ReviewEntry[] = [];

  @property({ type: String })
  selectedSlug: string | null = null;

  @property({ type: String })
  filter: SidebarFilter = 'all';

  @property({ type: String })
  search = '';

  @property({ attribute: false })
  reviewed: ReadonlySet<string> = new Set();

  private handleSearchInput(event: CustomEvent<FusionTextInputDetail>): void {
    this.dispatchEvent(
      new CustomEvent<{ value: string }>('search-change', {
        detail: { value: event.detail.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleFilterChange(event: CustomEvent<FusionSegmentedControlChangeDetail>): void {
    const next = event.detail.value;
    if (!isValidFilter(next)) return;
    this.dispatchEvent(
      new CustomEvent<{ filter: SidebarFilter }>('filter-change', {
        detail: { filter: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleListAction(event: CustomEvent<{ index: number }>): void {
    const entry = this.entries[event.detail.index];
    if (!entry) return;
    this.dispatchEvent(
      new CustomEvent<{ slug: string }>('select-component', {
        detail: { slug: entry.slug },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private renderStatusDots(lightStatus: SnapshotStatus, darkStatus: SnapshotStatus) {
    const tooltipText = `Light: ${lightStatus} | Dark: ${darkStatus}`;
    return html`
      <fwc-tooltip content=${tooltipText} placement="top">
        <span class="dot-pair" aria-label=${tooltipText}>
          <span class="dot" data-status=${lightStatus} aria-hidden="true"></span>
          <span class="dot" data-status=${darkStatus} aria-hidden="true"></span>
        </span>
      </fwc-tooltip>
    `;
  }

  override render() {
    return html`
      <div class="controls">
        <fwc-textinput
          type="search"
          variant="outlined"
          dense
          icon="search"
          placeholder="Search components…"
          aria-label="Search components"
          .value=${this.search}
          @fusion-input=${this.handleSearchInput}
        ></fwc-textinput>

        <fwc-segmented-control
          size="sm"
          full-width
          label="Filter components"
          .value=${this.filter}
          @change=${this.handleFilterChange}
        >
          <fwc-segmented-control-item value="needs-review">Review</fwc-segmented-control-item>
          <fwc-segmented-control-item value="all">All</fwc-segmented-control-item>
          <fwc-segmented-control-item value="failed">Failed</fwc-segmented-control-item>
          <fwc-segmented-control-item value="changed">Changed</fwc-segmented-control-item>
        </fwc-segmented-control>
      </div>

      <div class="list-scroll">
        ${
          this.entries.length === 0
            ? html`
                <div class="empty-wrap">
                  <fwc-empty-state
                    compact
                    icon="search"
                    heading="No matching components"
                    description="Try switching filter to All or clearing search."
                  ></fwc-empty-state>
                </div>
              `
            : html`
                <fwc-list
                  activatable
                  inner-aria-label="Component list"
                  @action=${this.handleListAction}
                >
                  ${this.entries.map((entry) => {
                    const selected = entry.slug === this.selectedSlug;
                    const isReviewed = this.reviewed.has(entry.slug);
                    const lightStatus: SnapshotStatus =
                      entry.snapshots?.light?.status ?? 'unchanged';
                    const darkStatus: SnapshotStatus = entry.snapshots?.dark?.status ?? 'unchanged';
                    const failedCount = (entry.interactions ?? []).filter(
                      (c) => c.status === 'failed',
                    ).length;
                    const totalChecks = (entry.interactions ?? []).length;

                    return html`
                      <fwc-list-item
                        twoline
                        has-meta
                        value=${entry.slug}
                        data-slug=${entry.slug}
                        data-reviewed=${String(isReviewed)}
                        ?selected=${selected}
                        ?activated=${selected}
                      >
                        <fwc-typography
                          class="item-title"
                          variant="body_short"
                          as="span"
                          ?bold=${selected}
                          no-wrap
                        >
                          ${entry.title}
                        </fwc-typography>
                        <span slot="secondary">${entry.group}</span>
                        <span slot="meta" class="indicators">
                          ${
                            isReviewed
                              ? html`
                                  <fwc-tooltip content="Marked reviewed" placement="top">
                                    <fwc-badge tone="success" size="sm" aria-label="Reviewed">
                                      ✓
                                    </fwc-badge>
                                  </fwc-tooltip>
                                `
                              : nothing
                          }
                          ${this.renderStatusDots(lightStatus, darkStatus)}
                          <fwc-badge tone=${failedCount > 0 ? 'danger' : 'success'} size="sm">
                            ${failedCount > 0 ? `✕ ${failedCount}` : `✓ ${totalChecks}`}
                          </fwc-badge>
                        </span>
                      </fwc-list-item>
                    `;
                  })}
                </fwc-list>
              `
        }
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [VISUAL_REVIEW_SIDEBAR_TAG]: VisualReviewSidebar;
  }
}
