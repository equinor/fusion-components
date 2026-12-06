/**
 * Fusion Components — Interactive Visual Review Cockpit
 *
 * Pure static ESM UI reading `./manifest.json` (schemaVersion: 1).
 * Works identically on GitHub Pages (`/previews/pr-<n>/review/`) and locally,
 * and plugs cleanly into a future Radix review server serving the same manifest.
 */

const VALID_TABS = new Set(['live', 'side-by-side', 'diff', 'checks']);
const VALID_DIFF_MODES = new Set(['side-by-side', 'curtain', 'pixel-diff']);

const state = {
  manifest: null,
  selectedSlug: null,
  tab: 'live',
  theme: 'light',
  diffMode: 'side-by-side',
  curtainPos: 50,
  filter: 'all',
  search: '',
  reviewed: new Set(),
};

const els = {
  metaContext: document.getElementById('meta-context'),
  summaryPills: document.getElementById('summary-pills'),
  overallStatus: document.getElementById('overall-status'),
  openPrDocs: document.getElementById('open-pr-docs'),
  themeToggle: document.getElementById('theme-toggle'),
  themeIcon: document.getElementById('theme-icon'),
  themeLabel: document.getElementById('theme-label'),
  approvalBanner: document.getElementById('approval-banner'),
  reviewProgressPill: document.getElementById('review-progress-pill'),
  approvalBannerTitle: document.getElementById('approval-banner-title'),
  approvalBannerText: document.getElementById('approval-banner-text'),
  approvalBannerActions: document.getElementById('approval-banner-actions'),
  searchInput: document.getElementById('search-input'),
  filterPills: document.getElementById('filter-pills'),
  componentList: document.getElementById('component-list'),
  activeTitle: document.getElementById('active-title'),
  activeGroup: document.getElementById('active-group'),
  activeRoute: document.getElementById('active-route'),
  markReviewedBtn: document.getElementById('mark-reviewed-btn'),
  nextUnreviewedBtn: document.getElementById('next-unreviewed-btn'),
  checksTabBadge: document.getElementById('checks-tab-badge'),
  tabPanel: document.getElementById('tab-panel'),
};

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function joinUrl(base, route) {
  const cleanBase = String(base ?? '..').replace(/\/+$/, '');
  const cleanRoute = String(route ?? '').replace(/^\/+/, '');
  return `${cleanBase}/${cleanRoute}`;
}

function entryHasFailure(entry) {
  return (entry.interactions ?? []).some((check) => check.status === 'failed');
}

function entryHasVisualChange(entry) {
  return Object.values(entry.snapshots ?? {}).some((s) => s && s.status !== 'unchanged');
}

function entryNeedsReview(entry) {
  return entryHasFailure(entry) || entryHasVisualChange(entry);
}

function entryPriority(entry) {
  if (entryHasFailure(entry)) return 0;
  const statuses = Object.values(entry.snapshots ?? {}).map((s) => s?.status);
  if (statuses.includes('changed')) return 1;
  if (statuses.includes('added')) return 2;
  if (statuses.includes('removed')) return 3;
  return 4;
}

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw) return {};
  const params = new URLSearchParams(raw);
  return {
    component: params.get('component'),
    tab: params.get('tab'),
    theme: params.get('theme'),
  };
}

function syncHash() {
  const params = new URLSearchParams();
  if (state.selectedSlug) params.set('component', state.selectedSlug);
  params.set('tab', state.tab);
  params.set('theme', state.theme);
  const nextHash = `#${params.toString()}`;
  if (window.location.hash !== nextHash) {
    history.replaceState(null, '', nextHash);
  }
}

function applyTheme(theme, syncIframes = true) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-color-scheme', state.theme);
  els.themeIcon.textContent = state.theme === 'dark' ? '☀' : '☾';
  els.themeLabel.textContent = state.theme === 'dark' ? 'Light' : 'Dark';
  try {
    localStorage.setItem('fusion-review-cockpit-theme', state.theme);
  } catch {}

  if (syncIframes) {
    const frames = els.tabPanel.querySelectorAll('iframe');
    for (const frame of frames) {
      try {
        frame.contentWindow?.postMessage(
          { type: 'fusion-docs-set-theme', theme: state.theme },
          window.location.origin,
        );
      } catch {
        // Ignore cross-origin frame postMessage failures
      }
    }
    if (state.tab === 'diff') {
      renderActivePanel();
    }
  }
  syncHash();
}

function getSortedEntries() {
  const entries = [...(state.manifest?.entries ?? [])];
  entries.sort((a, b) => {
    const diff = entryPriority(a) - entryPriority(b);
    if (diff !== 0) return diff;
    return a.title.localeCompare(b.title);
  });
  return entries;
}

function getFilteredEntries() {
  const term = state.search.trim().toLowerCase();
  return getSortedEntries().filter((entry) => {
    if (state.filter === 'needs-review' && !entryNeedsReview(entry)) return false;
    if (state.filter === 'failed' && !entryHasFailure(entry)) return false;
    if (state.filter === 'changed' && !entryHasVisualChange(entry)) return false;
    if (term) {
      const hay = `${entry.title} ${entry.slug} ${entry.group} ${entry.route}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });
}

function getSelectedEntry() {
  return (state.manifest?.entries ?? []).find((e) => e.slug === state.selectedSlug) ?? null;
}

function getReviewedStorageKey() {
  const m = state.manifest;
  const repo = m?.repo || 'local';
  const pr = m?.prNumber ?? 'local';
  const sha = m?.headSha || 'local';
  return `fusion-visual-reviewed:${repo}#${pr}@${sha}`;
}

function loadReviewedSlugs() {
  state.reviewed = new Set();
  try {
    const raw = localStorage.getItem(getReviewedStorageKey());
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const slug of parsed) {
        if (typeof slug === 'string') state.reviewed.add(slug);
      }
    }
  } catch {
    // Ignore storage access or malformed JSON errors
  }
}

function saveReviewedSlugs() {
  try {
    localStorage.setItem(getReviewedStorageKey(), JSON.stringify([...state.reviewed]));
  } catch {
    // Ignore storage quota / privacy-mode errors
  }
}

function getReviewableEntries() {
  return getSortedEntries().filter(entryHasVisualChange);
}

function getReviewedProgress() {
  const reviewable = getReviewableEntries();
  const reviewedCount = reviewable.filter((e) => state.reviewed.has(e.slug)).length;
  return { reviewedCount, totalReviewable: reviewable.length };
}

function findNextUnreviewedSlug(afterSlug) {
  const reviewable = getReviewableEntries();
  const unreviewed = reviewable.filter((e) => !state.reviewed.has(e.slug));
  if (unreviewed.length === 0) return null;
  if (!afterSlug) return unreviewed[0].slug;
  const currentIdx = reviewable.findIndex((e) => e.slug === afterSlug);
  if (currentIdx >= 0) {
    for (let i = currentIdx + 1; i < reviewable.length; i++) {
      if (!state.reviewed.has(reviewable[i].slug)) return reviewable[i].slug;
    }
  }
  return unreviewed.find((e) => e.slug !== afterSlug)?.slug ?? null;
}

function toggleReviewed(slug) {
  if (!slug) return;
  if (state.reviewed.has(slug)) {
    state.reviewed.delete(slug);
  } else {
    state.reviewed.add(slug);
  }
  saveReviewedSlugs();
  renderHeader();
  renderSidebar();
  renderTabs();
}

function ensureBannerLink(id, className, label, href) {
  let link = document.getElementById(id);
  if (!link) {
    link = document.createElement('a');
    link.id = id;
    link.className = className;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    els.approvalBannerActions.appendChild(link);
  }
  link.href = href;
  return link;
}

function renderHeader() {
  const m = state.manifest;
  const s = m.summary;
  const shortSha = m.headSha ? m.headSha.slice(0, 7) : 'local';
  const hasPrLink = Boolean(m.repo && m.prNumber);
  const prUrl = hasPrLink ? `https://github.com/${m.repo}/pull/${m.prNumber}` : '';
  const approveUrl = hasPrLink ? `${prUrl}/files#submit-review` : '';

  if (hasPrLink) {
    els.metaContext.innerHTML = `<a href="${escapeHtml(prUrl)}" target="_blank" rel="noopener noreferrer">PR #${m.prNumber}</a> · <code>${escapeHtml(shortSha)}</code>`;
  } else {
    els.metaContext.innerHTML = `Local review · <code>${escapeHtml(shortSha)}</code>`;
  }

  els.openPrDocs.href = `${String(m.prPreviewBaseUrl ?? '..').replace(/\/+$/, '')}/`;

  const pills = [];
  if (s.changed > 0) {
    pills.push(`<span class="vc-pill vc-pill--changed">${s.changed} Changed</span>`);
  }
  if (s.added > 0) {
    pills.push(`<span class="vc-pill vc-pill--added">${s.added} New</span>`);
  }
  if (s.removed > 0) {
    pills.push(`<span class="vc-pill vc-pill--failed">${s.removed} Removed</span>`);
  }
  if (s.interactionsFailed > 0) {
    pills.push(
      `<span class="vc-pill vc-pill--failed">${s.interactionsFailed} Failed Checks</span>`,
    );
  }
  pills.push(`<span class="vc-pill vc-pill--unchanged">${s.unchanged} Unchanged</span>`);
  els.summaryPills.innerHTML = pills.join('');

  const visualDelta = s.changed + s.added + s.removed;
  const { reviewedCount, totalReviewable } = getReviewedProgress();
  const allReviewed = totalReviewable > 0 && reviewedCount === totalReviewable;

  els.overallStatus.className = 'vc-status-badge';
  els.approvalBanner.classList.remove('vc-approval-banner--danger', 'vc-approval-banner--ready');
  els.reviewProgressPill.hidden = true;

  let prConversationLink = null;
  let approvePrLink = null;
  if (hasPrLink) {
    prConversationLink = ensureBannerLink(
      'pr-conversation-link',
      'vc-btn vc-btn--sm',
      'PR Conversation ↗',
      prUrl,
    );
    approvePrLink = ensureBannerLink(
      'approve-pr-link',
      'vc-btn vc-btn--sm vc-btn--primary',
      'Approve PR on GitHub ↗',
      approveUrl,
    );
    prConversationLink.hidden = true;
    approvePrLink.hidden = true;
  } else {
    els.approvalBannerActions.innerHTML = '';
  }

  if (totalReviewable === 0) {
    els.markReviewedBtn.hidden = true;
    els.nextUnreviewedBtn.hidden = true;
  }

  if (s.interactionsFailed > 0) {
    els.overallStatus.classList.add('vc-status-badge--fail');
    els.overallStatus.textContent = 'Interaction checks failed';
    els.approvalBanner.hidden = false;
    els.approvalBanner.classList.add('vc-approval-banner--danger');
    els.approvalBannerTitle.textContent = 'Functional failure detected';
    els.approvalBannerText.innerHTML =
      'One or more automated Playwright interaction checks failed. Fix the regression before approving.';
    if (prConversationLink) {
      prConversationLink.hidden = false;
    }
  } else if (visualDelta > 0) {
    els.approvalBanner.hidden = false;
    if (totalReviewable > 0) {
      els.reviewProgressPill.hidden = false;
      els.reviewProgressPill.className = allReviewed
        ? 'vc-pill vc-pill--passed'
        : 'vc-pill vc-pill--changed';
      els.reviewProgressPill.textContent = allReviewed
        ? `✓ ${reviewedCount} / ${totalReviewable} reviewed`
        : `${reviewedCount} / ${totalReviewable} reviewed`;
    }

    if (allReviewed) {
      els.overallStatus.classList.add('vc-status-badge--pass');
      els.overallStatus.textContent = 'Ready to approve';
      els.approvalBanner.classList.add('vc-approval-banner--ready');
      els.approvalBannerTitle.textContent = 'All visual changes reviewed';
      els.approvalBannerText.innerHTML =
        'Approving the PR on GitHub automatically passes the visual check (for self-authored PRs, add label <code>visual:approved</code>).';
    } else {
      els.overallStatus.classList.add('vc-status-badge--review');
      els.overallStatus.textContent = 'Visual review needed';
      els.approvalBannerTitle.textContent = 'Visual changes ready for review';
      els.approvalBannerText.innerHTML =
        'Inspect diffs and mark components reviewed, then approve the PR on GitHub to pass the visual check (or add <code>visual:approved</code> on self-authored PRs).';
    }

    if (approvePrLink && prConversationLink) {
      approvePrLink.hidden = false;
      prConversationLink.hidden = false;
    }
  } else {
    els.overallStatus.classList.add('vc-status-badge--pass');
    els.overallStatus.textContent = 'All checks clean';
    els.approvalBanner.hidden = true;
  }
}

function renderSidebar() {
  const buttons = els.filterPills.querySelectorAll('.vc-filter-pill');
  for (const btn of buttons) {
    btn.setAttribute('aria-selected', String(btn.dataset.filter === state.filter));
  }

  const items = getFilteredEntries();
  if (items.length === 0) {
    els.componentList.innerHTML =
      '<li class="vc-empty"><h3>No matching components</h3><p>Try switching filter to All or clearing search.</p></li>';
    return;
  }

  els.componentList.innerHTML = items
    .map((entry) => {
      const selected = entry.slug === state.selectedSlug;
      const reviewed = state.reviewed.has(entry.slug);
      const lightStatus = entry.snapshots?.light?.status ?? 'unchanged';
      const darkStatus = entry.snapshots?.dark?.status ?? 'unchanged';
      const failedCount = (entry.interactions ?? []).filter((c) => c.status === 'failed').length;
      const totalChecks = (entry.interactions ?? []).length;

      return `
        <li>
          <button
            type="button"
            class="vc-list-item ${reviewed ? 'vc-list-item--reviewed' : ''}"
            data-slug="${escapeHtml(entry.slug)}"
            aria-current="${selected ? 'true' : 'false'}"
          >
            <span class="vc-list-item__info">
              <span class="vc-list-item__title">${escapeHtml(entry.title)}</span>
              <span class="vc-list-item__group">${escapeHtml(entry.group)}</span>
            </span>
            <span class="vc-list-item__indicators">
              ${reviewed ? '<span class="vc-reviewed-badge" title="Marked reviewed" aria-label="Reviewed">✓</span>' : ''}
              <span class="vc-dot-pair" title="Light: ${escapeHtml(lightStatus)} | Dark: ${escapeHtml(darkStatus)}">
                <span class="vc-dot vc-dot--${escapeHtml(lightStatus)}" aria-label="Light ${escapeHtml(lightStatus)}"></span>
                <span class="vc-dot vc-dot--${escapeHtml(darkStatus)}" aria-label="Dark ${escapeHtml(darkStatus)}"></span>
              </span>
              <span class="vc-check-chip ${failedCount > 0 ? 'vc-check-chip--fail' : ''}">
                ${failedCount > 0 ? `✕ ${failedCount}` : `✓ ${totalChecks}`}
              </span>
            </span>
          </button>
        </li>
      `;
    })
    .join('');
}

function renderTabs() {
  const entry = getSelectedEntry();
  if (entry) {
    els.activeTitle.textContent = entry.title;
    els.activeGroup.textContent = entry.group;
    els.activeRoute.textContent = `/${entry.route}`;

    const canReview = entryHasVisualChange(entry);
    const isReviewed = canReview && state.reviewed.has(entry.slug);
    els.markReviewedBtn.hidden = !canReview;
    els.markReviewedBtn.setAttribute('aria-pressed', String(isReviewed));
    els.markReviewedBtn.classList.toggle('vc-btn--reviewed', isReviewed);
    els.markReviewedBtn.textContent = isReviewed ? 'Reviewed ✓' : 'Mark reviewed';

    const nextSlug = findNextUnreviewedSlug(entry.slug);
    els.nextUnreviewedBtn.hidden = !nextSlug;

    const failed = (entry.interactions ?? []).filter((c) => c.status === 'failed').length;
    const total = (entry.interactions ?? []).length;
    els.checksTabBadge.textContent = failed > 0 ? `${failed} failed` : `${total}/${total}`;
    els.checksTabBadge.className = `vc-tab__badge ${failed > 0 ? 'vc-tab__badge--fail' : ''}`;
  } else {
    els.markReviewedBtn.hidden = true;
    els.nextUnreviewedBtn.hidden = true;
  }

  const tabButtons = document.querySelectorAll('.vc-tab');
  for (const btn of tabButtons) {
    btn.setAttribute('aria-selected', String(btn.dataset.tab === state.tab));
  }
}

function renderLiveTab(entry) {
  const snapStatus = entry.snapshots?.[state.theme]?.status;
  if (snapStatus === 'removed') {
    els.tabPanel.innerHTML = `
      <div class="vc-empty">
        <h3>Removed in this PR</h3>
        <p><code>/${escapeHtml(entry.route)}</code> no longer exists in this PR build. Inspect the baseline in Visual Diff.</p>
      </div>
    `;
    return;
  }

  const embedUrl = `${joinUrl(state.manifest.prPreviewBaseUrl, entry.route)}?embed=1&theme=${state.theme}`;
  const fullUrl = `${joinUrl(state.manifest.prPreviewBaseUrl, entry.route)}?theme=${state.theme}`;

  els.tabPanel.innerHTML = `
    <div class="vc-iframe-card">
      <div class="vc-iframe-card__head">
        <span>PR Live Interactive Workbench (${escapeHtml(state.theme)} mode)</span>
        <div style="display:flex;gap:8px;align-items:center;">
          <button type="button" class="vc-btn vc-btn--sm" id="reload-live-frame">Reload</button>
          <a class="vc-btn vc-btn--sm" href="${escapeHtml(fullUrl)}" target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
        </div>
      </div>
      <iframe
        id="pr-live-iframe"
        class="vc-iframe"
        title="Live PR preview for ${escapeHtml(entry.title)}"
        src="${escapeHtml(embedUrl)}"
      ></iframe>
    </div>
  `;

  document.getElementById('reload-live-frame')?.addEventListener('click', () => {
    const iframe = document.getElementById('pr-live-iframe');
    if (iframe) {
      iframe.setAttribute('src', embedUrl);
    }
  });
}

function renderSideBySideLiveTab(entry) {
  const snapStatus = entry.snapshots?.[state.theme]?.status;
  const isNewInPr = snapStatus === 'added';
  const isRemovedInPr = snapStatus === 'removed';

  const mainEmbedUrl = `${joinUrl(state.manifest.mainPreviewBaseUrl, entry.route)}?embed=1&theme=${state.theme}`;
  const mainFullUrl = `${joinUrl(state.manifest.mainPreviewBaseUrl, entry.route)}?theme=${state.theme}`;
  const prEmbedUrl = `${joinUrl(state.manifest.prPreviewBaseUrl, entry.route)}?embed=1&theme=${state.theme}`;
  const prFullUrl = `${joinUrl(state.manifest.prPreviewBaseUrl, entry.route)}?theme=${state.theme}`;

  const mainPane = isNewInPr
    ? `
      <div class="vc-iframe-card">
        <div class="vc-iframe-card__head"><span>Main (baseline)</span></div>
        <div class="vc-empty" style="margin:24px;">
          <h3>New route in this PR</h3>
          <p><code>/${escapeHtml(entry.route)}</code> does not have a baseline on <code>main</code> yet.</p>
        </div>
      </div>
    `
    : `
      <div class="vc-iframe-card">
        <div class="vc-iframe-card__head">
          <span>Main (baseline)</span>
          <a class="vc-btn vc-btn--sm" href="${escapeHtml(mainFullUrl)}" target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
        </div>
        <iframe
          class="vc-iframe"
          title="Main baseline preview for ${escapeHtml(entry.title)}"
          src="${escapeHtml(mainEmbedUrl)}"
        ></iframe>
      </div>
    `;

  const prPane = isRemovedInPr
    ? `
      <div class="vc-iframe-card">
        <div class="vc-iframe-card__head"><span>PR (current)</span></div>
        <div class="vc-empty" style="margin:24px;">
          <h3>Removed in this PR</h3>
          <p>This route was removed from the docs build.</p>
        </div>
      </div>
    `
    : `
      <div class="vc-iframe-card">
        <div class="vc-iframe-card__head">
          <span>PR (current)</span>
          <a class="vc-btn vc-btn--sm" href="${escapeHtml(prFullUrl)}" target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>
        </div>
        <iframe
          class="vc-iframe"
          title="PR current preview for ${escapeHtml(entry.title)}"
          src="${escapeHtml(prEmbedUrl)}"
        ></iframe>
      </div>
    `;

  els.tabPanel.innerHTML = `<div class="vc-split-grid">${mainPane}${prPane}</div>`;
}

function renderVisualDiffTab(entry) {
  const snap = entry.snapshots?.[state.theme];
  if (!snap) {
    els.tabPanel.innerHTML = `<div class="vc-empty"><h3>No snapshot available for ${escapeHtml(state.theme)} theme</h3></div>`;
    return;
  }

  const pct = (Number(snap.diffRatio ?? 0) * 100).toFixed(2);
  const pixelMeta =
    snap.totalPixels > 0
      ? `${snap.diffPixels.toLocaleString()} / ${snap.totalPixels.toLocaleString()} px (${pct}%)`
      : snap.status;

  const hasBaseline = Boolean(snap.baseline);
  const hasCurrent = Boolean(snap.current);
  const hasDiff = Boolean(snap.diff);

  let bodyHtml = '';

  if (snap.status === 'added' && hasCurrent) {
    bodyHtml = `
      <div class="vc-snap-card">
        <div class="vc-snap-card__head">
          <span>New snapshot (no baseline on main)</span>
          <span class="vc-pill vc-pill--added">New</span>
        </div>
        <div class="vc-snap-card__body">
          <img class="vc-snap-img" src="./${escapeHtml(snap.current)}" alt="New PR snapshot" />
        </div>
      </div>
    `;
  } else if (snap.status === 'removed' && hasBaseline) {
    bodyHtml = `
      <div class="vc-snap-card">
        <div class="vc-snap-card__head">
          <span>Baseline snapshot (removed in PR)</span>
          <span class="vc-pill vc-pill--failed">Removed</span>
        </div>
        <div class="vc-snap-card__body">
          <img class="vc-snap-img" src="./${escapeHtml(snap.baseline)}" alt="Removed baseline snapshot" />
        </div>
      </div>
    `;
  } else if (state.diffMode === 'curtain' && hasBaseline && hasCurrent) {
    bodyHtml = `
      <div class="vc-snap-card">
        <div class="vc-snap-card__head">
          <span>Curtain Slider — drag or use slider to wipe Baseline vs PR</span>
          <span id="curtain-readout">${state.curtainPos}%</span>
        </div>
        <div class="vc-snap-card__body" style="flex-direction:column;align-items:center;">
          <div class="vc-curtain-wrap" id="curtain-stage">
            <img class="vc-curtain-base" src="./${escapeHtml(snap.current)}" alt="PR current snapshot" />
            <div class="vc-curtain-overlay" id="curtain-overlay" style="clip-path: inset(0 ${100 - state.curtainPos}% 0 0);">
              <img src="./${escapeHtml(snap.baseline)}" alt="Main baseline snapshot" />
            </div>
            <div class="vc-curtain-divider" id="curtain-divider" style="left: ${state.curtainPos}%;">
              <div class="vc-curtain-handle">⇄</div>
            </div>
            <span class="vc-curtain-label vc-curtain-label--left">Baseline (main)</span>
            <span class="vc-curtain-label vc-curtain-label--right">Current (PR)</span>
          </div>
          <input
            id="curtain-slider"
            class="vc-curtain-range"
            type="range"
            min="0"
            max="100"
            value="${state.curtainPos}"
            aria-label="Curtain comparison position"
          />
        </div>
      </div>
    `;
  } else if (state.diffMode === 'pixel-diff') {
    bodyHtml = hasDiff
      ? `
        <div class="vc-snap-card">
          <div class="vc-snap-card__head">
            <span>Pixel Diff Highlight (${escapeHtml(pixelMeta)})</span>
            <span class="vc-pill vc-pill--changed">${escapeHtml(pct)}% changed</span>
          </div>
          <div class="vc-snap-card__body">
            <img class="vc-snap-img" src="./${escapeHtml(snap.diff)}" alt="Pixel diff highlight" />
          </div>
        </div>
      `
      : `
        <div class="vc-snap-card">
          <div class="vc-snap-card__head">
            <span>Pixel Diff — Identical to baseline</span>
            <span class="vc-pill vc-pill--unchanged">0% diff</span>
          </div>
          <div class="vc-snap-card__body">
            <img class="vc-snap-img" src="./${escapeHtml(snap.current)}" alt="Current unchanged snapshot" />
          </div>
        </div>
      `;
  } else {
    bodyHtml = `
      <div class="vc-diff-canvas-grid">
        <div class="vc-snap-card">
          <div class="vc-snap-card__head"><span>Baseline (main)</span></div>
          <div class="vc-snap-card__body">
            ${
              hasBaseline
                ? `<img class="vc-snap-img" src="./${escapeHtml(snap.baseline)}" alt="Baseline snapshot" />`
                : '<span class="vc-brand__sub">No baseline image</span>'
            }
          </div>
        </div>
        <div class="vc-snap-card">
          <div class="vc-snap-card__head"><span>Current (PR)</span></div>
          <div class="vc-snap-card__body">
            ${
              hasCurrent
                ? `<img class="vc-snap-img" src="./${escapeHtml(snap.current)}" alt="Current snapshot" />`
                : '<span class="vc-brand__sub">No current image</span>'
            }
          </div>
        </div>
      </div>
    `;
  }

  els.tabPanel.innerHTML = `
    <div class="vc-diff-toolbar">
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
        <div class="vc-segmented" role="group" aria-label="Snapshot color scheme">
          <button type="button" class="vc-segmented__btn" data-snap-theme="light" aria-pressed="${state.theme === 'light'}">Light</button>
          <button type="button" class="vc-segmented__btn" data-snap-theme="dark" aria-pressed="${state.theme === 'dark'}">Dark</button>
        </div>
        <div class="vc-segmented" role="group" aria-label="Diff display mode">
          <button type="button" class="vc-segmented__btn" data-diff-mode="side-by-side" aria-pressed="${state.diffMode === 'side-by-side'}">Side-by-Side</button>
          <button type="button" class="vc-segmented__btn" data-diff-mode="curtain" aria-pressed="${state.diffMode === 'curtain'}">Curtain Slider</button>
          <button type="button" class="vc-segmented__btn" data-diff-mode="pixel-diff" aria-pressed="${state.diffMode === 'pixel-diff'}">Pixel Diff</button>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:8px;">
        <span class="vc-pill vc-pill--${escapeHtml(snap.status)}">${escapeHtml(snap.status)}</span>
        <span class="vc-brand__sub">${escapeHtml(pixelMeta)}</span>
      </div>
    </div>
    ${bodyHtml}
  `;

  for (const btn of els.tabPanel.querySelectorAll('[data-snap-theme]')) {
    btn.addEventListener('click', () => {
      applyTheme(btn.dataset.snapTheme, false);
      renderActivePanel();
    });
  }

  for (const btn of els.tabPanel.querySelectorAll('[data-diff-mode]')) {
    btn.addEventListener('click', () => {
      if (VALID_DIFF_MODES.has(btn.dataset.diffMode)) {
        state.diffMode = btn.dataset.diffMode;
        renderActivePanel();
      }
    });
  }

  const slider = document.getElementById('curtain-slider');
  const stage = document.getElementById('curtain-stage');
  const overlay = document.getElementById('curtain-overlay');
  const divider = document.getElementById('curtain-divider');
  const readout = document.getElementById('curtain-readout');

  const updateCurtain = (pctVal) => {
    const clamped = Math.max(0, Math.min(100, Math.round(pctVal)));
    state.curtainPos = clamped;
    if (overlay) overlay.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    if (divider) divider.style.left = `${clamped}%`;
    if (slider) slider.value = String(clamped);
    if (readout) readout.textContent = `${clamped}%`;
  };

  slider?.addEventListener('input', (e) => {
    updateCurtain(Number(e.target.value));
  });

  if (stage) {
    let dragging = false;
    const setFromPointer = (clientX) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0) {
        updateCurtain(((clientX - rect.left) / rect.width) * 100);
      }
    };
    stage.addEventListener('pointerdown', (e) => {
      dragging = true;
      stage.setPointerCapture(e.pointerId);
      setFromPointer(e.clientX);
    });
    stage.addEventListener('pointermove', (e) => {
      if (dragging) setFromPointer(e.clientX);
    });
    stage.addEventListener('pointerup', () => {
      dragging = false;
    });
  }
}

function renderChecksTab(entry) {
  const checks = entry.interactions ?? [];
  if (checks.length === 0) {
    els.tabPanel.innerHTML =
      '<div class="vc-empty"><h3>No interaction checks recorded</h3><p>This entry has no automated Playwright interaction records.</p></div>';
    return;
  }

  const passed = checks.filter((c) => c.status === 'passed').length;
  const failed = checks.length - passed;
  const totalMs = checks.reduce((sum, c) => sum + (c.durationMs ?? 0), 0);

  const rows = checks
    .map(
      (check) => `
      <tr>
        <td><strong>${escapeHtml(check.name)}</strong></td>
        <td>
          <span class="vc-pill ${check.status === 'passed' ? 'vc-pill--passed' : 'vc-pill--failed'}">
            ${check.status === 'passed' ? '✓ Passed' : '✕ Failed'}
          </span>
        </td>
        <td><code>${escapeHtml(check.durationMs ?? 0)} ms</code></td>
        <td>${escapeHtml(check.detail ?? '—')}</td>
      </tr>
    `,
    )
    .join('');

  els.tabPanel.innerHTML = `
    <div class="vc-diff-toolbar">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="vc-pill vc-pill--passed">${passed} Passed</span>
        ${failed > 0 ? `<span class="vc-pill vc-pill--failed">${failed} Failed</span>` : ''}
        <span class="vc-brand__sub">Total duration: ${totalMs} ms</span>
      </div>
      <span class="vc-brand__sub">Functional assertions run in headless Chromium</span>
    </div>
    <div class="vc-table-card">
      <table class="vc-table">
        <thead>
          <tr>
            <th>Check</th>
            <th>Status</th>
            <th>Duration</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderActivePanel() {
  const entry = getSelectedEntry();
  renderTabs();
  if (!entry) {
    els.tabPanel.innerHTML = '<div class="vc-empty"><h3>Select a component to inspect</h3></div>';
    return;
  }

  switch (state.tab) {
    case 'side-by-side':
      renderSideBySideLiveTab(entry);
      break;
    case 'diff':
      renderVisualDiffTab(entry);
      break;
    case 'checks':
      renderChecksTab(entry);
      break;
    default:
      renderLiveTab(entry);
      break;
  }
}

function selectComponent(slug, preferredTab) {
  state.selectedSlug = slug;
  if (preferredTab && VALID_TABS.has(preferredTab)) {
    state.tab = preferredTab;
  }
  renderSidebar();
  renderActivePanel();
  syncHash();
}

function bindEvents() {
  els.themeToggle.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark', true);
  });

  els.markReviewedBtn.addEventListener('click', () => {
    toggleReviewed(state.selectedSlug);
  });

  els.nextUnreviewedBtn.addEventListener('click', () => {
    const nextSlug = findNextUnreviewedSlug(state.selectedSlug);
    if (nextSlug) {
      selectComponent(nextSlug);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (target.isContentEditable ||
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT')
    ) {
      return;
    }
    if (event.key.toLowerCase() === 'r' && state.selectedSlug) {
      const entry = getSelectedEntry();
      if (entry && entryHasVisualChange(entry)) {
        event.preventDefault();
        toggleReviewed(state.selectedSlug);
      }
    }
  });

  els.searchInput.addEventListener('input', () => {
    state.search = els.searchInput.value;
    renderSidebar();
  });

  els.filterPills.addEventListener('click', (event) => {
    const btn = event.target.closest('.vc-filter-pill');
    if (!btn?.dataset.filter) return;
    state.filter = btn.dataset.filter;
    renderSidebar();
  });

  els.componentList.addEventListener('click', (event) => {
    const btn = event.target.closest('.vc-list-item');
    if (!btn?.dataset.slug) return;
    selectComponent(btn.dataset.slug);
  });

  for (const tabBtn of document.querySelectorAll('.vc-tab')) {
    tabBtn.addEventListener('click', () => {
      const next = tabBtn.dataset.tab;
      if (!next || !VALID_TABS.has(next)) return;
      state.tab = next;
      renderActivePanel();
      syncHash();
    });
  }

  window.addEventListener('hashchange', () => {
    const h = parseHash();
    if (h.theme === 'light' || h.theme === 'dark') {
      applyTheme(h.theme, true);
    }
    if (h.tab && VALID_TABS.has(h.tab)) {
      state.tab = h.tab;
    }
    if (h.component && state.manifest?.entries?.some((e) => e.slug === h.component)) {
      state.selectedSlug = h.component;
    }
    renderSidebar();
    renderActivePanel();
  });
}

async function init() {
  bindEvents();

  const initialHash = parseHash();
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('fusion-review-cockpit-theme');
  } catch {}
  const initialTheme =
    initialHash.theme === 'light' || initialHash.theme === 'dark'
      ? initialHash.theme
      : savedTheme === 'light' || savedTheme === 'dark'
        ? savedTheme
        : window.matchMedia?.('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
  applyTheme(initialTheme, false);

  try {
    const res = await fetch('./manifest.json', { cache: 'no-store' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ./manifest.json`);
    }
    state.manifest = await res.json();
  } catch (error) {
    els.metaContext.textContent = 'Failed to load manifest.json';
    els.tabPanel.innerHTML = `
      <div class="vc-empty">
        <h3>Unable to load review manifest</h3>
        <p>${escapeHtml(error instanceof Error ? error.message : String(error))}</p>
      </div>
    `;
    return;
  }

  loadReviewedSlugs();

  const sorted = getSortedEntries();
  const hasNeedsReview = sorted.some(entryNeedsReview);
  state.filter = hasNeedsReview ? 'needs-review' : 'all';

  if (initialHash.component && sorted.some((e) => e.slug === initialHash.component)) {
    state.selectedSlug = initialHash.component;
  } else {
    state.selectedSlug = sorted[0]?.slug ?? null;
  }

  if (initialHash.tab && VALID_TABS.has(initialHash.tab)) {
    state.tab = initialHash.tab;
  } else {
    const chosen = getSelectedEntry();
    if (chosen && entryHasFailure(chosen)) {
      state.tab = 'checks';
    } else {
      state.tab = 'live';
    }
  }

  renderHeader();
  renderSidebar();
  renderActivePanel();
  syncHash();
}

await init();
