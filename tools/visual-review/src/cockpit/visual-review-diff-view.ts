import '@equinor/fusion-components-web/badge';
import '@equinor/fusion-components-web/card';
import '@equinor/fusion-components-web/empty-state';
import '@equinor/fusion-components-web/image-compare';
import '@equinor/fusion-components-web/segmented-control';
import '@equinor/fusion-components-web/slider';
import '@equinor/fusion-components-web/typography';

import type { FusionBadgeTone } from '@equinor/fusion-components-web/badge';
import type { FusionImageCompareChangeDetail } from '@equinor/fusion-components-web/image-compare';
import type { FusionSegmentedControlChangeDetail } from '@equinor/fusion-components-web/segmented-control';
import type { FusionSliderChangeDetail } from '@equinor/fusion-components-web/slider';
import { css, html, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type {
  DiffDisplayMode,
  ReviewEntry,
  SnapshotResult,
  SnapshotStatus,
  ThemeScheme,
} from '../shared/types.js';
import { isThemeScheme, isValidDiffMode } from './helpers.js';

export const VISUAL_REVIEW_DIFF_VIEW_TAG = 'visual-review-diff-view';

function statusToBadgeTone(status: SnapshotStatus): FusionBadgeTone {
  switch (status) {
    case 'changed':
      return 'warning';
    case 'added':
      return 'info';
    case 'removed':
      return 'danger';
    default:
      return 'success';
  }
}

/**
 * Visual Diff inspection tab dogfooding `<fwc-segmented-control>`, `<fwc-image-compare>`,
 * `<fwc-slider>`, `<fwc-card>`, `<fwc-badge>`, and `<fwc-empty-state>`.
 *
 * @element visual-review-diff-view
 * @fires theme-change - Dispatched with `{ theme }` when Light/Dark snapshot selector changes.
 * @fires diff-mode-change - Dispatched with `{ diffMode }` when Side-by-Side / Curtain / Pixel Diff changes.
 * @fires curtain-change - Dispatched with `{ position }` when the curtain comparison position moves.
 */
@customElement(VISUAL_REVIEW_DIFF_VIEW_TAG)
export class VisualReviewDiffView extends LitElement {
  static override styles = css`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-sm, 12px);
      min-width: 0;
      font-family: inherit;
    }

    .toolbar-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      flex-wrap: wrap;
    }

    .toolbar-group {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 10px);
      flex-wrap: wrap;
    }

    .side-by-side-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--eds-spacing-horizontal-sm, 14px);
    }

    @media (max-width: 960px) {
      .side-by-side-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
    }

    .checkerboard {
      padding: var(--eds-spacing-inset-md-horizontal, 16px);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      background-image:
        linear-gradient(
          45deg,
          var(--eds-color-bg-neutral-fill-muted-default, #e6eaed) 25%,
          transparent 25%
        ),
        linear-gradient(
          -45deg,
          var(--eds-color-bg-neutral-fill-muted-default, #e6eaed) 25%,
          transparent 25%
        ),
        linear-gradient(
          45deg,
          transparent 75%,
          var(--eds-color-bg-neutral-fill-muted-default, #e6eaed) 75%
        ),
        linear-gradient(
          -45deg,
          transparent 75%,
          var(--eds-color-bg-neutral-fill-muted-default, #e6eaed) 75%
        );
      background-size: 16px 16px;
      background-position:
        0 0,
        0 8px,
        8px -8px,
        -8px 0;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      overflow: auto;
    }

    .snap-img {
      max-width: 100%;
      height: auto;
      display: block;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .curtain-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--eds-spacing-vertical-sm, 12px);
    }

    fwc-image-compare {
      width: 100%;
      max-width: 1120px;
    }

    .curtain-slider {
      width: 100%;
      max-width: 520px;
    }
  `;

  @property({ attribute: false })
  entry: ReviewEntry | null = null;

  @property({ type: String })
  theme: ThemeScheme = 'light';

  @property({ type: String })
  diffMode: DiffDisplayMode = 'side-by-side';

  @property({ type: Number })
  curtainPos = 50;

  private handleThemeChange(event: CustomEvent<FusionSegmentedControlChangeDetail>): void {
    const next = event.detail.value;
    if (!isThemeScheme(next)) return;
    this.dispatchEvent(
      new CustomEvent<{ theme: ThemeScheme }>('theme-change', {
        detail: { theme: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleDiffModeChange(event: CustomEvent<FusionSegmentedControlChangeDetail>): void {
    const next = event.detail.value;
    if (!isValidDiffMode(next)) return;
    this.dispatchEvent(
      new CustomEvent<{ diffMode: DiffDisplayMode }>('diff-mode-change', {
        detail: { diffMode: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitCurtainPosition(position: number): void {
    const clamped = Math.max(0, Math.min(100, Math.round(position)));
    this.dispatchEvent(
      new CustomEvent<{ position: number }>('curtain-change', {
        detail: { position: clamped },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleImageCompareChange(event: CustomEvent<FusionImageCompareChangeDetail>): void {
    this.emitCurtainPosition(event.detail.position);
  }

  private handleSliderInput(event: CustomEvent<FusionSliderChangeDetail>): void {
    this.emitCurtainPosition(event.detail.value);
  }

  private renderSnapshotBody(snap: SnapshotResult, pixelMeta: string, pct: string) {
    const hasBaseline = Boolean(snap.baseline);
    const hasCurrent = Boolean(snap.current);
    const hasDiff = Boolean(snap.diff);

    if (snap.status === 'added' && snap.current) {
      return html`
        <fwc-card padding="sm">
          <div slot="header" class="card-head">
            <fwc-typography variant="h6" as="h3">
              New snapshot (no baseline on main)
            </fwc-typography>
            <fwc-badge tone="info" size="sm">New</fwc-badge>
          </div>
          <div class="checkerboard">
            <img class="snap-img" src="./${snap.current}" alt="New PR snapshot" />
          </div>
        </fwc-card>
      `;
    }

    if (snap.status === 'removed' && snap.baseline) {
      return html`
        <fwc-card padding="sm">
          <div slot="header" class="card-head">
            <fwc-typography variant="h6" as="h3">
              Baseline snapshot (removed in PR)
            </fwc-typography>
            <fwc-badge tone="danger" size="sm">Removed</fwc-badge>
          </div>
          <div class="checkerboard">
            <img class="snap-img" src="./${snap.baseline}" alt="Removed baseline snapshot" />
          </div>
        </fwc-card>
      `;
    }

    if (this.diffMode === 'curtain' && snap.baseline && snap.current) {
      const roundedPos = Math.round(this.curtainPos);
      return html`
        <fwc-card padding="sm">
          <div slot="header" class="card-head">
            <fwc-typography variant="h6" as="h3">
              Curtain Slider — drag handle or slide to compare Baseline vs PR
            </fwc-typography>
            <fwc-badge tone="accent" size="sm">${roundedPos}%</fwc-badge>
          </div>
          <div class="curtain-container">
            <fwc-image-compare
              before-src="./${snap.baseline}"
              after-src="./${snap.current}"
              before-alt="Main baseline snapshot"
              after-alt="PR current snapshot"
              before-label="Baseline (main)"
              after-label="Current (PR)"
              .position=${this.curtainPos}
              checkerboard
              @change=${this.handleImageCompareChange}
            ></fwc-image-compare>
            <fwc-slider
              class="curtain-slider"
              label="Curtain comparison position"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${roundedPos}
              show-value
              unit="%"
              @input=${this.handleSliderInput}
              @change=${this.handleSliderInput}
            ></fwc-slider>
          </div>
        </fwc-card>
      `;
    }

    if (this.diffMode === 'pixel-diff') {
      if (hasDiff && snap.diff) {
        return html`
          <fwc-card padding="sm">
            <div slot="header" class="card-head">
              <fwc-typography variant="h6" as="h3">
                Pixel Diff Highlight (${pixelMeta})
              </fwc-typography>
              <fwc-badge tone="warning" size="sm">${pct}% changed</fwc-badge>
            </div>
            <div class="checkerboard">
              <img class="snap-img" src="./${snap.diff}" alt="Pixel diff highlight" />
            </div>
          </fwc-card>
        `;
      }

      return html`
        <fwc-card padding="sm">
          <div slot="header" class="card-head">
            <fwc-typography variant="h6" as="h3">
              Pixel Diff — Identical to baseline
            </fwc-typography>
            <fwc-badge tone="success" size="sm">0% diff</fwc-badge>
          </div>
          ${
            snap.current
              ? html`
                  <div class="checkerboard">
                    <img
                      class="snap-img"
                      src="./${snap.current}"
                      alt="Current unchanged snapshot"
                    />
                  </div>
                `
              : html`
                  <fwc-empty-state
                    compact
                    icon="image"
                    heading="No snapshot image available"
                    description="Capture a baseline and review run to inspect pixel diffs."
                  ></fwc-empty-state>
                `
          }
        </fwc-card>
      `;
    }

    return html`
      <div class="side-by-side-grid">
        <fwc-card padding="sm" heading="Baseline (main)">
          ${
            hasBaseline && snap.baseline
              ? html`
                  <div class="checkerboard">
                    <img class="snap-img" src="./${snap.baseline}" alt="Baseline snapshot" />
                  </div>
                `
              : html`
                  <fwc-empty-state
                    compact
                    variant="info"
                    icon="image"
                    heading="No baseline image"
                    description="No baseline snapshot was recorded for this target."
                  ></fwc-empty-state>
                `
          }
        </fwc-card>

        <fwc-card padding="sm" heading="Current (PR)">
          ${
            hasCurrent && snap.current
              ? html`
                  <div class="checkerboard">
                    <img class="snap-img" src="./${snap.current}" alt="Current snapshot" />
                  </div>
                `
              : html`
                  <fwc-empty-state
                    compact
                    variant="warning"
                    icon="image"
                    heading="No current image"
                    description="No PR snapshot was recorded for this target."
                  ></fwc-empty-state>
                `
          }
        </fwc-card>
      </div>
    `;
  }

  override render() {
    const snap = this.entry?.snapshots?.[this.theme];
    if (!snap) {
      return html`
        <fwc-empty-state
          icon="image"
          heading="No snapshot available for ${this.theme} theme"
          description="Select another theme or run the visual capture suite."
        ></fwc-empty-state>
      `;
    }

    const pct = (Number(snap.diffRatio ?? 0) * 100).toFixed(2);
    const pixelMeta =
      snap.totalPixels > 0
        ? `${snap.diffPixels.toLocaleString()} / ${snap.totalPixels.toLocaleString()} px (${pct}%)`
        : snap.status;

    return html`
      <fwc-card padding="sm">
        <div class="toolbar-row">
          <div class="toolbar-group">
            <fwc-segmented-control
              size="sm"
              label="Snapshot color scheme"
              .value=${this.theme}
              @change=${this.handleThemeChange}
            >
              <fwc-segmented-control-item value="light">Light</fwc-segmented-control-item>
              <fwc-segmented-control-item value="dark">Dark</fwc-segmented-control-item>
            </fwc-segmented-control>

            <fwc-segmented-control
              size="sm"
              label="Diff display mode"
              .value=${this.diffMode}
              @change=${this.handleDiffModeChange}
            >
              <fwc-segmented-control-item value="side-by-side">
                Side-by-Side
              </fwc-segmented-control-item>
              <fwc-segmented-control-item value="curtain">
                Curtain Slider
              </fwc-segmented-control-item>
              <fwc-segmented-control-item value="pixel-diff">
                Pixel Diff
              </fwc-segmented-control-item>
            </fwc-segmented-control>
          </div>

          <div class="toolbar-group">
            <fwc-badge tone=${statusToBadgeTone(snap.status)} size="sm">${snap.status}</fwc-badge>
            <fwc-typography variant="caption" tone="subtle">${pixelMeta}</fwc-typography>
          </div>
        </div>
      </fwc-card>

      ${this.renderSnapshotBody(snap, pixelMeta, pct)}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [VISUAL_REVIEW_DIFF_VIEW_TAG]: VisualReviewDiffView;
  }
}
