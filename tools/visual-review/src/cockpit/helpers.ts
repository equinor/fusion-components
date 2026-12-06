import type {
  DiffDisplayMode,
  ReviewEntry,
  ReviewManifest,
  ReviewTab,
  SidebarFilter,
  ThemeScheme,
} from '../shared/types.js';

export const VALID_TABS: ReadonlySet<ReviewTab> = new Set([
  'live',
  'side-by-side',
  'diff',
  'checks',
]);

export const VALID_DIFF_MODES: ReadonlySet<DiffDisplayMode> = new Set([
  'side-by-side',
  'curtain',
  'pixel-diff',
]);

export const VALID_FILTERS: ReadonlySet<SidebarFilter> = new Set([
  'needs-review',
  'all',
  'failed',
  'changed',
]);

export function isValidTab(value: string | null | undefined): value is ReviewTab {
  return Boolean(value && VALID_TABS.has(value as ReviewTab));
}

export function isValidDiffMode(value: string | null | undefined): value is DiffDisplayMode {
  return Boolean(value && VALID_DIFF_MODES.has(value as DiffDisplayMode));
}

export function isValidFilter(value: string | null | undefined): value is SidebarFilter {
  return Boolean(value && VALID_FILTERS.has(value as SidebarFilter));
}

export function isThemeScheme(value: string | null | undefined): value is ThemeScheme {
  return value === 'light' || value === 'dark';
}

export function joinUrl(base: string | undefined, route: string | undefined): string {
  const cleanBase = String(base ?? '..').replace(/\/+$/, '');
  const cleanRoute = String(route ?? '').replace(/^\/+/, '');
  return `${cleanBase}/${cleanRoute}`;
}

export function entryHasFailure(entry: ReviewEntry): boolean {
  return (entry.interactions ?? []).some((check) => check.status === 'failed');
}

export function entryHasVisualChange(entry: ReviewEntry): boolean {
  return Object.values(entry.snapshots ?? {}).some((snap) => snap && snap.status !== 'unchanged');
}

export function entryNeedsReview(entry: ReviewEntry): boolean {
  return entryHasFailure(entry) || entryHasVisualChange(entry);
}

export function entryPriority(entry: ReviewEntry): number {
  if (entryHasFailure(entry)) return 0;
  const statuses = Object.values(entry.snapshots ?? {}).map((s) => s?.status);
  if (statuses.includes('changed')) return 1;
  if (statuses.includes('added')) return 2;
  if (statuses.includes('removed')) return 3;
  return 4;
}

export function getSortedEntries(entries: readonly ReviewEntry[]): ReviewEntry[] {
  return [...entries].sort((a, b) => {
    const diff = entryPriority(a) - entryPriority(b);
    if (diff !== 0) return diff;
    return a.title.localeCompare(b.title);
  });
}

export function filterEntries(
  entries: readonly ReviewEntry[],
  filter: SidebarFilter,
  search: string,
): ReviewEntry[] {
  const term = search.trim().toLowerCase();
  return getSortedEntries(entries).filter((entry) => {
    if (filter === 'needs-review' && !entryNeedsReview(entry)) return false;
    if (filter === 'failed' && !entryHasFailure(entry)) return false;
    if (filter === 'changed' && !entryHasVisualChange(entry)) return false;
    if (term) {
      const hay = `${entry.title} ${entry.slug} ${entry.group} ${entry.route}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });
}

export interface ParsedHash {
  component: string | null;
  tab: ReviewTab | null;
  theme: ThemeScheme | null;
}

export function parseLocationHash(hash: string): ParsedHash {
  const raw = hash.replace(/^#/, '');
  if (!raw) {
    return { component: null, tab: null, theme: null };
  }
  const params = new URLSearchParams(raw);
  const tabParam = params.get('tab');
  const themeParam = params.get('theme');
  return {
    component: params.get('component'),
    tab: isValidTab(tabParam) ? tabParam : null,
    theme: isThemeScheme(themeParam) ? themeParam : null,
  };
}

export function buildLocationHash(
  selectedSlug: string | null,
  tab: ReviewTab,
  theme: ThemeScheme,
): string {
  const params = new URLSearchParams();
  if (selectedSlug) {
    params.set('component', selectedSlug);
  }
  params.set('tab', tab);
  params.set('theme', theme);
  return `#${params.toString()}`;
}

export function getReviewedStorageKey(manifest: ReviewManifest | null): string {
  const repo = manifest?.repo || 'local';
  const pr = manifest?.prNumber ?? 'local';
  const sha = manifest?.headSha || 'local';
  return `fusion-visual-reviewed:${repo}#${pr}@${sha}`;
}

export function loadReviewedSlugs(manifest: ReviewManifest | null): Set<string> {
  const reviewed = new Set<string>();
  try {
    const raw = localStorage.getItem(getReviewedStorageKey(manifest));
    if (!raw) return reviewed;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      for (const slug of parsed) {
        if (typeof slug === 'string') {
          reviewed.add(slug);
        }
      }
    }
  } catch {
    // Ignore storage access or malformed JSON errors.
  }
  return reviewed;
}

export function saveReviewedSlugs(
  manifest: ReviewManifest | null,
  reviewed: ReadonlySet<string>,
): void {
  try {
    localStorage.setItem(getReviewedStorageKey(manifest), JSON.stringify([...reviewed]));
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}

export function getReviewProgress(
  entries: readonly ReviewEntry[],
  reviewed: ReadonlySet<string>,
): { reviewedCount: number; totalReviewable: number; allReviewed: boolean } {
  const reviewable = getSortedEntries(entries).filter(entryHasVisualChange);
  const reviewedCount = reviewable.filter((e) => reviewed.has(e.slug)).length;
  const totalReviewable = reviewable.length;
  return {
    reviewedCount,
    totalReviewable,
    allReviewed: totalReviewable > 0 && reviewedCount === totalReviewable,
  };
}

export function findNextUnreviewedSlug(
  entries: readonly ReviewEntry[],
  reviewed: ReadonlySet<string>,
  afterSlug: string | null,
): string | null {
  const reviewable = getSortedEntries(entries).filter(entryHasVisualChange);
  const unreviewed = reviewable.filter((e) => !reviewed.has(e.slug));
  if (unreviewed.length === 0) return null;
  if (!afterSlug) return unreviewed[0]?.slug ?? null;

  const currentIdx = reviewable.findIndex((e) => e.slug === afterSlug);
  if (currentIdx >= 0) {
    for (let i = currentIdx + 1; i < reviewable.length; i++) {
      const candidate = reviewable[i];
      if (candidate && !reviewed.has(candidate.slug)) {
        return candidate.slug;
      }
    }
  }
  return unreviewed.find((e) => e.slug !== afterSlug)?.slug ?? null;
}

export function getPrUrls(manifest: ReviewManifest | null): {
  hasPrLink: boolean;
  prUrl: string;
  approveUrl: string;
} {
  if (!manifest?.repo || !manifest.prNumber) {
    return { hasPrLink: false, prUrl: '', approveUrl: '' };
  }
  const prUrl = `https://github.com/${manifest.repo}/pull/${manifest.prNumber}`;
  return {
    hasPrLink: true,
    prUrl,
    approveUrl: `${prUrl}/files#submit-review`,
  };
}
