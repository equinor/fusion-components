import '@equinor/fusion-components-web/badge';
import '@equinor/fusion-components-web/banner';
import '@equinor/fusion-components-web/button';
import '@equinor/fusion-components-web/card';
import '@equinor/fusion-components-web/chip';
import '@equinor/fusion-components-web/empty-state';
import '@equinor/fusion-components-web/icon';
import '@equinor/fusion-components-web/page';
import '@equinor/fusion-components-web/split-panel';
import '@equinor/fusion-components-web/tabs';
import '@equinor/fusion-components-web/theme';
import '@equinor/fusion-components-web/tooltip';
import '@equinor/fusion-components-web/typography';

import './visual-review-checks-table.js';
import './visual-review-diff-view.js';
import './visual-review-sidebar.js';

import type { FusionBannerTone } from '@equinor/fusion-components-web/banner';
import type { FusionTabsChangeDetail } from '@equinor/fusion-components-web/tabs';
import { css, html, LitElement, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import type {
  DiffDisplayMode,
  ReviewEntry,
  ReviewManifest,
  ReviewTab,
  SidebarFilter,
  ThemeScheme,
} from '../shared/types.js';
import {
  buildLocationHash,
  entryHasFailure,
  entryHasVisualChange,
  entryNeedsReview,
  filterEntries,
  findNextUnreviewedSlug,
  getPrUrls,
  getReviewProgress,
  getSortedEntries,
  isValidTab,
  joinUrl,
  loadReviewedSlugs,
  parseLocationHash,
  saveReviewedSlugs,
} from './helpers.js';

export const VISUAL_REVIEW_COCKPIT_TAG = 'visual-review-cockpit';

const THEME_STORAGE_KEY = 'fusion-review-cockpit-theme';

function isEditableEventTarget(event: KeyboardEvent): boolean {
  for (const node of event.composedPath()) {
    if (node instanceof HTMLElement) {
      if (
        node.isContentEditable ||
        node.tagName === 'INPUT' ||
        node.tagName === 'TEXTAREA' ||
        node.tagName === 'SELECT'
      ) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Fusion Components Interactive Visual Review Cockpit built with Lit 3 + TypeScript,
 * dogfooding `@equinor/fusion-components-web` components and EDS v2 Light/Dark tokens.
 *
 * Reads `./manifest.json` (`schemaVersion: 1`) directly with zero backend server required.
 *
 * @element visual-review-cockpit
 */
@customElement(VISUAL_REVIEW_COCKPIT_TAG)
export class VisualReviewCockpit extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100vh;
      overflow: hidden;
      font-family:
        'Equinor', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    fwc-theme {
      display: block;
      width: 100%;
      height: 100%;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
    }

    fwc-page {
      height: 100%;
    }

    .header-stack {
      display: flex;
      flex-direction: column;
      width: 100%;
    }

    .brand-row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .brand-mark {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
    }

    .summary-chips {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .header-meta {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .header-meta a {
      color: var(--eds-color-text-link, #007079);
      text-decoration: none;
      font-weight: 600;
    }

    .header-meta a:hover {
      text-decoration: underline;
    }

    code {
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.78em;
      padding: 1px 6px;
      border-radius: 4px;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .approval-banner {
      --eds-spacing-border-radius-rounded: 0px;
    }

    .approval-banner::part(banner) {
      border-left: 0;
      border-right: 0;
      border-top: 0;
      padding-block: 8px;
      padding-inline: 16px;
      border-radius: 0;
    }

    .banner-message {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .workspace-shell {
      height: 100%;
      width: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
    }

    .workspace-split {
      flex: 1 1 auto;
      min-height: 0;
      height: 100%;
    }

    .workspace-split::part(start),
    .workspace-split::part(end) {
      overflow: hidden;
    }

    .stage {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      min-width: 0;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
    }

    .stage-header {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 10px 18px 0;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
    }

    .stage-title-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .stage-title-left,
    .stage-title-actions {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .stage-tabs {
      --eds-color-border-neutral-subtle: transparent;
    }

    .panel {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: auto;
      padding: 14px 18px 20px;
      gap: 12px;
    }

    .iframe-card {
      flex: 1 1 auto;
      min-height: 560px;
      height: 100%;
    }

    .iframe-card::part(card) {
      height: 100%;
    }

    .iframe-card::part(header) {
      padding: 8px 12px;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .iframe-card::part(body) {
      display: flex;
      flex-direction: column;
      min-height: 0;
      padding: 0;
    }

    .iframe-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      flex-wrap: wrap;
    }

    .iframe-head-actions {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .preview-iframe {
      width: 100%;
      flex: 1 1 auto;
      min-height: 520px;
      border: 0;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
    }

    .live-compare-split {
      flex: 1 1 auto;
      min-height: 580px;
      height: 100%;
    }

    .live-compare-split::part(start),
    .live-compare-split::part(end) {
      overflow: hidden;
      padding: 2px;
    }

    .pane-empty {
      padding: 24px;
    }
  `;

  @state()
  private manifest: ReviewManifest | null = null;

  @state()
  private loadError: string | null = null;

  @state()
  private selectedSlug: string | null = null;

  @state()
  private tab: ReviewTab = 'live';

  @state()
  private theme: ThemeScheme = 'light';

  @state()
  private diffMode: DiffDisplayMode = 'side-by-side';

  @state()
  private curtainPos = 50;

  @state()
  private filter: SidebarFilter = 'all';

  @state()
  private search = '';

  @state()
  private reviewed: Set<string> = new Set();

  @state()
  private reloadNonce = 0;

  override connectedCallback(): void {
    super.connectedCallback();
    window.addEventListener('hashchange', this.handleHashChange);
    document.addEventListener('keydown', this.handleKeyDown);
    void this.init();
  }

  override disconnectedCallback(): void {
    window.removeEventListener('hashchange', this.handleHashChange);
    document.removeEventListener('keydown', this.handleKeyDown);
    super.disconnectedCallback();
  }

  private async init(): Promise<void> {
    const initialHash = parseLocationHash(window.location.hash);
    let savedTheme: string | null = null;
    try {
      savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      // Ignore storage access errors.
    }

    const initialTheme: ThemeScheme =
      initialHash.theme ??
      (savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : window.matchMedia?.('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light');

    this.applyTheme(initialTheme, false);

    try {
      const response = await fetch('./manifest.json', { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} fetching ./manifest.json`);
      }
      this.manifest = (await response.json()) as ReviewManifest;
    } catch (error) {
      this.loadError = error instanceof Error ? error.message : String(error);
      return;
    }

    this.reviewed = loadReviewedSlugs(this.manifest);

    const sorted = getSortedEntries(this.manifest.entries);
    const hasNeedsReview = sorted.some(entryNeedsReview);
    this.filter = hasNeedsReview ? 'needs-review' : 'all';

    if (initialHash.component && sorted.some((e) => e.slug === initialHash.component)) {
      this.selectedSlug = initialHash.component;
    } else {
      this.selectedSlug = sorted[0]?.slug ?? null;
    }

    if (initialHash.tab) {
      this.tab = initialHash.tab;
    } else {
      const chosen = this.getSelectedEntry();
      this.tab = chosen && entryHasFailure(chosen) ? 'checks' : 'live';
    }

    this.syncHash();
  }

  private getSelectedEntry(): ReviewEntry | null {
    if (!this.manifest || !this.selectedSlug) return null;
    return this.manifest.entries.find((e) => e.slug === this.selectedSlug) ?? null;
  }

  private syncHash(): void {
    const nextHash = buildLocationHash(this.selectedSlug, this.tab, this.theme);
    if (window.location.hash !== nextHash) {
      history.replaceState(null, '', nextHash);
    }
  }

  private applyTheme(next: ThemeScheme, syncIframes: boolean): void {
    this.theme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors.
    }

    if (syncIframes) {
      const frames = this.renderRoot.querySelectorAll('iframe');
      for (const frame of frames) {
        try {
          frame.contentWindow?.postMessage(
            { type: 'fusion-docs-set-theme', theme: next },
            window.location.origin,
          );
        } catch {
          // Ignore cross-origin frame postMessage failures.
        }
      }
    }

    this.syncHash();
  }

  private selectComponent(slug: string, preferredTab?: ReviewTab): void {
    this.selectedSlug = slug;
    if (preferredTab && isValidTab(preferredTab)) {
      this.tab = preferredTab;
    }
    this.syncHash();
  }

  private toggleReviewed(slug: string | null): void {
    if (!slug) return;
    const next = new Set(this.reviewed);
    if (next.has(slug)) {
      next.delete(slug);
    } else {
      next.add(slug);
    }
    this.reviewed = next;
    saveReviewedSlugs(this.manifest, next);
  }

  private readonly handleHashChange = (): void => {
    const parsed = parseLocationHash(window.location.hash);
    if (parsed.theme) {
      this.applyTheme(parsed.theme, true);
    }
    if (parsed.tab) {
      this.tab = parsed.tab;
    }
    if (parsed.component && this.manifest?.entries.some((e) => e.slug === parsed.component)) {
      this.selectedSlug = parsed.component;
    }
  };

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (isEditableEventTarget(event)) return;
    if (event.key.toLowerCase() === 'r' && this.selectedSlug) {
      const entry = this.getSelectedEntry();
      if (entry && entryHasVisualChange(entry)) {
        event.preventDefault();
        this.toggleReviewed(this.selectedSlug);
      }
    }
  };

  private handleTabChange(event: CustomEvent<FusionTabsChangeDetail>): void {
    const nextTab = event.detail.tabKey;
    if (isValidTab(nextTab)) {
      this.tab = nextTab;
      this.syncHash();
    }
  }

  private renderBrandMark() {
    return html`
      <span class="brand-mark" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="7" fill="#243746" />
          <path
            d="M9 9.5C9 8.67157 9.67157 8 10.5 8H22.5C23.3284 8 24 8.67157 24 9.5V11C24 11.8284 23.3284 12.5 22.5 12.5H13.5V15H20C20.8284 15 21.5 15.6716 21.5 16.5V17.5C21.5 18.3284 20.8284 19 20 19H13.5V23C13.5 23.8284 12.8284 24.5 12 24.5H10.5C9.67157 24.5 9 23.8284 9 23V9.5Z"
            fill="#8CD2DA"
          />
          <circle cx="21.5" cy="22.5" r="2.75" fill="#FF1243" />
        </svg>
      </span>
    `;
  }

  private renderHeader() {
    const manifest = this.manifest;
    const summary = manifest?.summary;
    const shortSha = manifest?.headSha ? manifest.headSha.slice(0, 7) : 'local';
    const { hasPrLink, prUrl, approveUrl } = getPrUrls(manifest);
    const docsHref = `${String(manifest?.prPreviewBaseUrl ?? '..').replace(/\/+$/, '')}/`;

    const visualDelta = summary ? summary.changed + summary.added + summary.removed : 0;
    const progress = manifest
      ? getReviewProgress(manifest.entries, this.reviewed)
      : { reviewedCount: 0, totalReviewable: 0, allReviewed: false };

    let statusTone: 'neutral' | 'success' | 'warning' | 'danger' = 'neutral';
    let statusLabel = 'Loading';
    if (this.loadError) {
      statusTone = 'danger';
      statusLabel = 'Manifest error';
    } else if (summary) {
      if (summary.interactionsFailed > 0) {
        statusTone = 'danger';
        statusLabel = 'Interaction checks failed';
      } else if (visualDelta > 0) {
        statusTone = progress.allReviewed ? 'success' : 'warning';
        statusLabel = progress.allReviewed ? 'Ready to approve' : 'Visual review needed';
      } else {
        statusTone = 'success';
        statusLabel = 'All checks clean';
      }
    }

    const showBanner = Boolean(summary && (summary.interactionsFailed > 0 || visualDelta > 0));
    let bannerTone: FusionBannerTone = 'warning';
    let bannerTitle = 'Visual changes ready for review';
    let bannerCopy =
      'Inspect diffs and mark components reviewed, then approve the PR on GitHub to pass the visual check (or add label visual:approved on self-authored PRs).';

    if (summary && summary.interactionsFailed > 0) {
      bannerTone = 'danger';
      bannerTitle = 'Functional failure detected';
      bannerCopy =
        'One or more automated Playwright interaction checks failed. Fix the regression before approving.';
    } else if (progress.allReviewed) {
      bannerTone = 'success';
      bannerTitle = 'All visual changes reviewed';
      bannerCopy =
        'Approving the PR on GitHub automatically passes the visual check (for self-authored PRs, add label visual:approved).';
    }

    return html`
      <div slot="header" class="header-stack">
        <fwc-page-header collapsed>
          <span slot="breadcrumbs" class="header-meta">
            ${
              manifest
                ? hasPrLink
                  ? html`
                      <a
                        data-testid="header-pr-link"
                        href=${prUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        PR #${manifest.prNumber}
                      </a>
                      <span>·</span>
                      <code>${shortSha}</code>
                    `
                  : html`<span>Local review</span><span>·</span><code>${shortSha}</code>`
                : this.loadError
                  ? 'Failed to load manifest.json'
                  : 'Loading manifest…'
            }
          </span>

          <div slot="title" class="brand-row">
            ${this.renderBrandMark()}
            <fwc-typography variant="h5" as="span" bold>Review Cockpit</fwc-typography>
            ${
              summary
                ? html`
                    <div class="summary-chips" role="status" aria-label="Review summary">
                      ${
                        summary.changed > 0
                          ? html`<fwc-chip size="small" color="warning">${summary.changed} Changed</fwc-chip>`
                          : nothing
                      }
                      ${
                        summary.added > 0
                          ? html`<fwc-chip size="small" color="info">${summary.added} New</fwc-chip>`
                          : nothing
                      }
                      ${
                        summary.removed > 0
                          ? html`<fwc-chip size="small" color="danger">${summary.removed} Removed</fwc-chip>`
                          : nothing
                      }
                      ${
                        summary.interactionsFailed > 0
                          ? html`
                              <fwc-chip size="small" color="danger">
                                ${summary.interactionsFailed} Failed Checks
                              </fwc-chip>
                            `
                          : nothing
                      }
                      <fwc-chip size="small" color="success">
                        ${summary.unchanged} Unchanged
                      </fwc-chip>
                    </div>
                  `
                : nothing
            }
          </div>

          <div slot="actions" class="header-meta">
            <fwc-badge data-testid="overall-status" tone=${statusTone} size="md">
              ${statusLabel}
            </fwc-badge>
            <fwc-link-button
              data-testid="open-pr-docs"
              variant="outlined"
              color="secondary"
              dense
              href=${docsHref}
              target="_blank"
              icon="external_link"
              trailing-icon
            >
              Open PR Docs
            </fwc-link-button>
            <fwc-tooltip
              content="Switch to ${this.theme === 'dark' ? 'light' : 'dark'} theme"
              placement="bottom"
            >
              <fwc-button
                data-testid="theme-toggle"
                variant="outlined"
                color="secondary"
                dense
                aria-label="Toggle color scheme"
                @fusion-click=${() => this.applyTheme(this.theme === 'dark' ? 'light' : 'dark', true)}
              >
                ${this.theme === 'dark' ? '☀ Light' : '☾ Dark'}
              </fwc-button>
            </fwc-tooltip>
          </div>
        </fwc-page-header>

        ${
          showBanner
            ? html`
                <fwc-banner
                  class="approval-banner"
                  data-testid="approval-banner"
                  tone=${bannerTone}
                >
                  <div class="banner-message">
                    ${
                      summary && summary.interactionsFailed === 0 && progress.totalReviewable > 0
                        ? html`
                            <fwc-badge
                              data-testid="review-progress-pill"
                              tone=${progress.allReviewed ? 'success' : 'warning'}
                              size="sm"
                            >
                              ${
                                progress.allReviewed
                                  ? `✓ ${progress.reviewedCount} / ${progress.totalReviewable} reviewed`
                                  : `${progress.reviewedCount} / ${progress.totalReviewable} reviewed`
                              }
                            </fwc-badge>
                          `
                        : nothing
                    }
                    <fwc-typography variant="body_short_bold" as="span">
                      ${bannerTitle}
                    </fwc-typography>
                    <fwc-typography variant="body_short" as="span">
                      ${bannerCopy}
                    </fwc-typography>
                  </div>

                  ${
                    hasPrLink
                      ? html`
                          <fwc-link-button
                            slot="actions"
                            data-testid="pr-conversation-link"
                            variant="outlined"
                            color="secondary"
                            dense
                            href=${prUrl}
                            target="_blank"
                            icon="external_link"
                            trailing-icon
                          >
                            PR Conversation
                          </fwc-link-button>
                        `
                      : nothing
                  }
                  ${
                    hasPrLink && summary && summary.interactionsFailed === 0
                      ? html`
                          <fwc-link-button
                            slot="actions"
                            data-testid="approve-pr-link"
                            variant="contained"
                            color="primary"
                            dense
                            href=${approveUrl}
                            target="_blank"
                            icon="check"
                            trailing-icon
                          >
                            Approve PR on GitHub
                          </fwc-link-button>
                        `
                      : nothing
                  }
                </fwc-banner>
              `
            : nothing
        }
      </div>
    `;
  }

  private renderLiveTab(entry: ReviewEntry) {
    const snapStatus = entry.snapshots?.[this.theme]?.status;
    if (snapStatus === 'removed') {
      return html`
        <fwc-empty-state
          variant="warning"
          heading="Removed in this PR"
          description="/${entry.route} no longer exists in this PR build. Inspect the baseline in Visual Diff."
        ></fwc-empty-state>
      `;
    }

    const prBase = this.manifest?.prPreviewBaseUrl ?? '..';
    const embedUrl = `${joinUrl(prBase, entry.route)}?embed=1&theme=${this.theme}${
      this.reloadNonce > 0 ? `&r=${this.reloadNonce}` : ''
    }`;
    const fullUrl = `${joinUrl(prBase, entry.route)}?theme=${this.theme}`;

    return html`
      <fwc-card class="iframe-card" padding="none">
        <div slot="header" class="iframe-head">
          <fwc-typography variant="body_short_bold" as="span">
            PR Live Interactive Workbench (${this.theme} mode)
          </fwc-typography>
          <div class="iframe-head-actions">
            <fwc-button
              variant="outlined"
              color="secondary"
              dense
              icon="refresh"
              @fusion-click=${() => {
                this.reloadNonce += 1;
              }}
            >
              Reload
            </fwc-button>
            <fwc-link-button
              variant="outlined"
              color="secondary"
              dense
              href=${fullUrl}
              target="_blank"
              icon="external_link"
              trailing-icon
            >
              Open in new tab
            </fwc-link-button>
          </div>
        </div>
        <iframe
          class="preview-iframe"
          title="Live PR preview for ${entry.title}"
          src=${embedUrl}
        ></iframe>
      </fwc-card>
    `;
  }

  private renderSideBySideLiveTab(entry: ReviewEntry) {
    const snapStatus = entry.snapshots?.[this.theme]?.status;
    const isNewInPr = snapStatus === 'added';
    const isRemovedInPr = snapStatus === 'removed';

    const mainBase = this.manifest?.mainPreviewBaseUrl ?? '../../..';
    const prBase = this.manifest?.prPreviewBaseUrl ?? '..';

    const mainEmbedUrl = `${joinUrl(mainBase, entry.route)}?embed=1&theme=${this.theme}`;
    const mainFullUrl = `${joinUrl(mainBase, entry.route)}?theme=${this.theme}`;
    const prEmbedUrl = `${joinUrl(prBase, entry.route)}?embed=1&theme=${this.theme}`;
    const prFullUrl = `${joinUrl(prBase, entry.route)}?theme=${this.theme}`;

    return html`
      <fwc-split-panel
        class="live-compare-split"
        orientation="horizontal"
        .position=${50}
        .min=${20}
        .max=${80}
        label="Resize Main vs PR live previews"
      >
        <fwc-card slot="start" class="iframe-card" padding="none">
          <div slot="header" class="iframe-head">
            <fwc-typography variant="body_short_bold" as="span">Main (baseline)</fwc-typography>
            ${
              !isNewInPr
                ? html`
                    <fwc-link-button
                      variant="outlined"
                      color="secondary"
                      dense
                      href=${mainFullUrl}
                      target="_blank"
                      icon="external_link"
                      trailing-icon
                    >
                      Open in new tab
                    </fwc-link-button>
                  `
                : nothing
            }
          </div>
          ${
            isNewInPr
              ? html`
                  <div class="pane-empty">
                    <fwc-empty-state
                      variant="info"
                      heading="New route in this PR"
                      description="/${entry.route} does not have a baseline on main yet."
                    ></fwc-empty-state>
                  </div>
                `
              : html`
                  <iframe
                    class="preview-iframe"
                    title="Main baseline preview for ${entry.title}"
                    src=${mainEmbedUrl}
                  ></iframe>
                `
          }
        </fwc-card>

        <fwc-card slot="end" class="iframe-card" padding="none">
          <div slot="header" class="iframe-head">
            <fwc-typography variant="body_short_bold" as="span">PR (current)</fwc-typography>
            ${
              !isRemovedInPr
                ? html`
                    <fwc-link-button
                      variant="outlined"
                      color="secondary"
                      dense
                      href=${prFullUrl}
                      target="_blank"
                      icon="external_link"
                      trailing-icon
                    >
                      Open in new tab
                    </fwc-link-button>
                  `
                : nothing
            }
          </div>
          ${
            isRemovedInPr
              ? html`
                  <div class="pane-empty">
                    <fwc-empty-state
                      variant="warning"
                      heading="Removed in this PR"
                      description="This route was removed from the docs build."
                    ></fwc-empty-state>
                  </div>
                `
              : html`
                  <iframe
                    class="preview-iframe"
                    title="PR current preview for ${entry.title}"
                    src=${prEmbedUrl}
                  ></iframe>
                `
          }
        </fwc-card>
      </fwc-split-panel>
    `;
  }

  private renderActivePanel(entry: ReviewEntry | null) {
    if (this.loadError) {
      return html`
        <fwc-empty-state
          variant="danger"
          heading="Unable to load review manifest"
          description=${this.loadError}
        ></fwc-empty-state>
      `;
    }

    if (!entry) {
      return html`
        <fwc-empty-state
          icon="visibility"
          heading="Select a component to inspect"
          description="Choose a component from the sidebar to inspect live previews, visual diffs, and interaction checks."
        ></fwc-empty-state>
      `;
    }

    switch (this.tab) {
      case 'side-by-side':
        return this.renderSideBySideLiveTab(entry);
      case 'diff':
        return html`
          <visual-review-diff-view
            .entry=${entry}
            .theme=${this.theme}
            .diffMode=${this.diffMode}
            .curtainPos=${this.curtainPos}
            @theme-change=${(e: CustomEvent<{ theme: ThemeScheme }>) =>
              this.applyTheme(e.detail.theme, false)}
            @diff-mode-change=${(e: CustomEvent<{ diffMode: DiffDisplayMode }>) => {
              this.diffMode = e.detail.diffMode;
            }}
            @curtain-change=${(e: CustomEvent<{ position: number }>) => {
              this.curtainPos = e.detail.position;
            }}
          ></visual-review-diff-view>
        `;
      case 'checks':
        return html`
          <visual-review-checks-table .checks=${entry.interactions ?? []}></visual-review-checks-table>
        `;
      default:
        return this.renderLiveTab(entry);
    }
  }

  private renderStageHeader(entry: ReviewEntry | null) {
    const canReview = Boolean(entry && entryHasVisualChange(entry));
    const isReviewed = Boolean(canReview && entry && this.reviewed.has(entry.slug));
    const nextUnreviewedSlug =
      this.manifest && entry
        ? findNextUnreviewedSlug(this.manifest.entries, this.reviewed, entry.slug)
        : null;

    const failed = (entry?.interactions ?? []).filter((c) => c.status === 'failed').length;
    const total = (entry?.interactions ?? []).length;

    return html`
      <div class="stage-header">
        <div class="stage-title-row">
          <div class="stage-title-left">
            <fwc-typography variant="h5" as="h1" bold>
              ${entry ? entry.title : 'Select a component'}
            </fwc-typography>
            ${
              entry
                ? html`
                    <fwc-chip size="small" color="primary">${entry.group}</fwc-chip>
                    <code>/${entry.route}</code>
                  `
                : nothing
            }
          </div>

          ${
            canReview || nextUnreviewedSlug
              ? html`
                  <div class="stage-title-actions">
                    ${
                      canReview
                        ? html`
                            <fwc-tooltip
                              content="Toggle reviewed (keyboard shortcut: R)"
                              placement="bottom"
                            >
                              <fwc-button
                                data-testid="mark-reviewed-btn"
                                variant=${isReviewed ? 'contained' : 'outlined'}
                                color="primary"
                                dense
                                icon=${isReviewed ? 'check' : 'done'}
                                aria-pressed=${String(isReviewed)}
                                @fusion-click=${() => this.toggleReviewed(this.selectedSlug)}
                              >
                                ${isReviewed ? 'Reviewed' : 'Mark reviewed'}
                              </fwc-button>
                            </fwc-tooltip>
                          `
                        : nothing
                    }
                    ${
                      nextUnreviewedSlug
                        ? html`
                            <fwc-tooltip content="Jump to next unreviewed component" placement="bottom">
                              <fwc-button
                                data-testid="next-unreviewed-btn"
                                variant="outlined"
                                color="secondary"
                                dense
                                icon="arrow_forward"
                                trailing-icon
                                @fusion-click=${() => this.selectComponent(nextUnreviewedSlug)}
                              >
                                Next unreviewed
                              </fwc-button>
                            </fwc-tooltip>
                          `
                        : nothing
                    }
                  </div>
                `
              : nothing
          }
        </div>

        <fwc-tabs
          class="stage-tabs"
          .activeTab=${this.tab}
          @change=${this.handleTabChange}
        >
          <fwc-tab tab-key="live">Live Interactive (PR)</fwc-tab>
          <fwc-tab tab-key="side-by-side">Live Main vs PR</fwc-tab>
          <fwc-tab tab-key="diff">Visual Diff</fwc-tab>
          <fwc-tab tab-key="checks">
            <span>Interaction Checks</span>
            ${
              entry
                ? html`
                    <fwc-badge tone=${failed > 0 ? 'danger' : 'neutral'} size="sm">
                      ${failed > 0 ? `${failed} failed` : `${total}/${total}`}
                    </fwc-badge>
                  `
                : nothing
            }
          </fwc-tab>
        </fwc-tabs>
      </div>
    `;
  }

  override render() {
    const filteredEntries = this.manifest
      ? filterEntries(this.manifest.entries, this.filter, this.search)
      : [];
    const selectedEntry = this.getSelectedEntry();

    return html`
      <fwc-theme color-scheme=${this.theme}>
        <fwc-page>
          ${this.renderHeader()}

          <div slot="main" class="workspace-shell">
            <fwc-split-panel
              class="workspace-split"
              orientation="horizontal"
              .positionInPixels=${312}
              .min=${240}
              .max=${480}
              label="Resize component sidebar"
            >
              <visual-review-sidebar
                slot="start"
                .entries=${filteredEntries}
                .selectedSlug=${this.selectedSlug}
                .filter=${this.filter}
                .search=${this.search}
                .reviewed=${this.reviewed}
                @select-component=${(e: CustomEvent<{ slug: string }>) =>
                  this.selectComponent(e.detail.slug)}
                @search-change=${(e: CustomEvent<{ value: string }>) => {
                  this.search = e.detail.value;
                }}
                @filter-change=${(e: CustomEvent<{ filter: SidebarFilter }>) => {
                  this.filter = e.detail.filter;
                }}
              ></visual-review-sidebar>

              <section slot="end" class="stage" aria-label="Component inspection stage">
                ${this.renderStageHeader(selectedEntry)}
                <div class="panel" aria-live="polite">
                  ${this.renderActivePanel(selectedEntry)}
                </div>
              </section>
            </fwc-split-panel>
          </div>
        </fwc-page>
      </fwc-theme>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [VISUAL_REVIEW_COCKPIT_TAG]: VisualReviewCockpit;
  }
}
