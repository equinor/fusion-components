import '@equinor/fusion-components-web/badge';
import '@equinor/fusion-components-web/card';
import '@equinor/fusion-components-web/empty-state';
import '@equinor/fusion-components-web/table';
import '@equinor/fusion-components-web/typography';

import type { FusionTableSortDetail } from '@equinor/fusion-components-web/table';
import { css, html, LitElement, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { InteractionCheckResult } from '../shared/types.js';

export const VISUAL_REVIEW_CHECKS_TABLE_TAG = 'visual-review-checks-table';

type SortColumn = 'name' | 'status' | 'duration';

/**
 * Interactive checks results table dogfooding `<fwc-table>`, `<fwc-badge>`,
 * `<fwc-card>`, and `<fwc-empty-state>`.
 *
 * @element visual-review-checks-table
 */
@customElement(VISUAL_REVIEW_CHECKS_TABLE_TAG)
export class VisualReviewChecksTable extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-sm, 12px);
      min-width: 0;
      font-family: inherit;
    }

    .summary-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      flex-wrap: wrap;
    }

    .summary-badges {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      flex-wrap: wrap;
    }

    code {
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.78rem;
      padding: 1px 6px;
      border-radius: 4px;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }
  `;

  @property({ attribute: false })
  checks: InteractionCheckResult[] = [];

  @state()
  private sortColumn: SortColumn | null = null;

  @state()
  private sortDirection: 'ascending' | 'descending' = 'ascending';

  private handleSort(event: CustomEvent<FusionTableSortDetail>): void {
    const col = event.detail.column as SortColumn;
    if (col === 'name' || col === 'status' || col === 'duration') {
      this.sortColumn = col;
      this.sortDirection = event.detail.direction;
    }
  }

  private getSortedChecks(): InteractionCheckResult[] {
    if (!this.sortColumn) {
      return this.checks;
    }
    const dir = this.sortDirection === 'ascending' ? 1 : -1;
    return [...this.checks].sort((a, b) => {
      switch (this.sortColumn) {
        case 'status':
          return a.status.localeCompare(b.status) * dir;
        case 'duration':
          return ((a.durationMs ?? 0) - (b.durationMs ?? 0)) * dir;
        default:
          return a.name.localeCompare(b.name) * dir;
      }
    });
  }

  override render() {
    if (this.checks.length === 0) {
      return html`
        <fwc-empty-state
          icon="info_circle"
          heading="No interaction checks recorded"
          description="This entry has no automated Playwright interaction records."
        ></fwc-empty-state>
      `;
    }

    const passed = this.checks.filter((c) => c.status === 'passed').length;
    const failed = this.checks.length - passed;
    const totalMs = this.checks.reduce((sum, c) => sum + (c.durationMs ?? 0), 0);
    const rows = this.getSortedChecks();

    return html`
      <fwc-card padding="sm">
        <div class="summary-row">
          <div class="summary-badges">
            <fwc-badge tone="success" size="sm">${passed} Passed</fwc-badge>
            ${
              failed > 0
                ? html`<fwc-badge tone="danger" size="sm">${failed} Failed</fwc-badge>`
                : nothing
            }
            <fwc-typography variant="caption" tone="subtle">
              Total duration: ${totalMs} ms
            </fwc-typography>
          </div>
          <fwc-typography variant="caption" tone="subtle">
            Functional assertions run in headless Chromium
          </fwc-typography>
        </div>
      </fwc-card>

      <fwc-table striped dense sticky-header @sort=${this.handleSort}>
        <fwc-table-head>
          <fwc-table-row>
            <fwc-table-header-cell
              sortable
              column="name"
              sort-direction=${this.sortColumn === 'name' ? this.sortDirection : 'none'}
            >
              Check
            </fwc-table-header-cell>
            <fwc-table-header-cell
              sortable
              column="status"
              sort-direction=${this.sortColumn === 'status' ? this.sortDirection : 'none'}
            >
              Status
            </fwc-table-header-cell>
            <fwc-table-header-cell
              sortable
              align="right"
              column="duration"
              sort-direction=${this.sortColumn === 'duration' ? this.sortDirection : 'none'}
            >
              Duration
            </fwc-table-header-cell>
            <fwc-table-header-cell>Details</fwc-table-header-cell>
          </fwc-table-row>
        </fwc-table-head>
        <fwc-table-body>
          ${rows.map(
            (check) => html`
              <fwc-table-row>
                <fwc-table-cell>
                  <fwc-typography variant="body_short" as="span" bold>
                    ${check.name}
                  </fwc-typography>
                </fwc-table-cell>
                <fwc-table-cell>
                  <fwc-badge tone=${check.status === 'passed' ? 'success' : 'danger'} size="sm">
                    ${check.status === 'passed' ? '✓ Passed' : '✕ Failed'}
                  </fwc-badge>
                </fwc-table-cell>
                <fwc-table-cell align="right">
                  <code>${check.durationMs ?? 0} ms</code>
                </fwc-table-cell>
                <fwc-table-cell>
                  <fwc-typography variant="body_short" as="span" tone="subtle">
                    ${check.detail ?? '—'}
                  </fwc-typography>
                </fwc-table-cell>
              </fwc-table-row>
            `,
          )}
        </fwc-table-body>
      </fwc-table>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [VISUAL_REVIEW_CHECKS_TABLE_TAG]: VisualReviewChecksTable;
  }
}
