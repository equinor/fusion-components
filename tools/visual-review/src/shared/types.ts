export const MANIFEST_SCHEMA_VERSION = 1 as const;

export type ThemeScheme = 'light' | 'dark';

export type SnapshotStatus = 'unchanged' | 'changed' | 'added' | 'removed';

export type ReviewTab = 'live' | 'side-by-side' | 'diff' | 'checks';

export type DiffDisplayMode = 'side-by-side' | 'curtain' | 'pixel-diff';

export type SidebarFilter = 'needs-review' | 'all' | 'failed' | 'changed';

export type ReviewMode = 'baseline' | 'review';

export interface VisualTarget {
  slug: string;
  title: string;
  group: string;
  route: string;
  tags: string[];
  captureSelector: string;
}

export interface InteractionCheckResult {
  name: string;
  status: 'passed' | 'failed';
  durationMs: number;
  detail?: string;
}

export interface SnapshotResult {
  status: SnapshotStatus;
  diffRatio: number;
  diffPixels: number;
  totalPixels: number;
  baseline: string | null;
  current: string | null;
  diff: string | null;
}

export interface ReviewEntry {
  slug: string;
  title: string;
  route: string;
  group: string;
  interactions: InteractionCheckResult[];
  snapshots: Record<ThemeScheme, SnapshotResult>;
}

export interface ReviewSummary {
  total: number;
  changed: number;
  added: number;
  removed: number;
  unchanged: number;
  interactionsPassed: number;
  interactionsFailed: number;
}

export interface ReviewManifest {
  schemaVersion: typeof MANIFEST_SCHEMA_VERSION;
  generatedAt: string;
  repo: string;
  prNumber: number | null;
  headSha: string;
  baseSha: string;
  prPreviewBaseUrl: string;
  mainPreviewBaseUrl: string;
  summary: ReviewSummary;
  entries: ReviewEntry[];
}
