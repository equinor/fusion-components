import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import type {
  ReviewEntry,
  ReviewManifest,
  ReviewMode,
  ReviewSummary,
  ThemeScheme,
} from '../shared/types.js';

export { MANIFEST_SCHEMA_VERSION } from '../shared/types.js';

export interface LocalDirectoryStorageOptions {
  outDir: string;
  baselineDir?: string | null;
  mode?: ReviewMode;
}

/**
 * Local filesystem storage adapter for baselines, snapshots, diffs, manifest,
 * and Review Cockpit assets.
 *
 * Designed as an explicit storage boundary so a future Equinor Radix review
 * server can replace this adapter without changing capture, diffing,
 * interaction checks, or cockpit UI code.
 */
export class LocalDirectoryStorage {
  readonly outDir: string;
  readonly baselineDir: string | null;
  readonly mode: ReviewMode;

  constructor({ outDir, baselineDir = null, mode = 'review' }: LocalDirectoryStorageOptions) {
    this.outDir = resolve(outDir);
    this.baselineDir = baselineDir ? resolve(baselineDir) : null;
    this.mode = mode;
  }

  prepare(): void {
    mkdirSync(this.outDir, { recursive: true });
    if (this.mode === 'baseline') {
      mkdirSync(join(this.outDir, 'snapshots'), { recursive: true });
    } else {
      mkdirSync(join(this.outDir, 'snapshots', 'current'), { recursive: true });
      mkdirSync(join(this.outDir, 'snapshots', 'baseline'), { recursive: true });
      mkdirSync(join(this.outDir, 'snapshots', 'diff'), { recursive: true });
    }
  }

  /**
   * Reads an existing baseline PNG buffer if available.
   * Supports both `<baselineDir>/snapshots/<slug>-<theme>.png` and `<baselineDir>/<slug>-<theme>.png`.
   */
  readBaseline(slug: string, theme: ThemeScheme): Buffer | null {
    if (!this.baselineDir) {
      return null;
    }
    const candidates = [
      join(this.baselineDir, 'snapshots', `${slug}-${theme}.png`),
      join(this.baselineDir, `${slug}-${theme}.png`),
    ];
    for (const candidate of candidates) {
      if (existsSync(candidate)) {
        return readFileSync(candidate);
      }
    }
    return null;
  }

  readBaselineManifest(): Partial<ReviewManifest> | null {
    if (!this.baselineDir) {
      return null;
    }
    const manifestPath = join(this.baselineDir, 'manifest.json');
    if (!existsSync(manifestPath)) {
      return null;
    }
    try {
      return JSON.parse(readFileSync(manifestPath, 'utf8')) as Partial<ReviewManifest>;
    } catch {
      return null;
    }
  }

  writeCurrent(slug: string, theme: ThemeScheme, buffer: Buffer): string {
    const rel =
      this.mode === 'baseline'
        ? `snapshots/${slug}-${theme}.png`
        : `snapshots/current/${slug}-${theme}.png`;
    const abs = join(this.outDir, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, buffer);
    return rel;
  }

  writeBaselineCopy(slug: string, theme: ThemeScheme, buffer: Buffer): string {
    const rel = `snapshots/baseline/${slug}-${theme}.png`;
    const abs = join(this.outDir, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, buffer);
    return rel;
  }

  writeDiff(slug: string, theme: ThemeScheme, buffer: Buffer): string {
    const rel = `snapshots/diff/${slug}-${theme}.png`;
    const abs = join(this.outDir, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, buffer);
    return rel;
  }

  writeManifest(manifest: ReviewManifest): string {
    const abs = join(this.outDir, 'manifest.json');
    writeFileSync(abs, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    return abs;
  }

  writeCockpitAssets(cockpitAssetsDir: string): void {
    cpSync(cockpitAssetsDir, this.outDir, { recursive: true });
  }
}

export function buildManifestSummary(entries: readonly ReviewEntry[]): ReviewSummary {
  let changed = 0;
  let added = 0;
  let removed = 0;
  let unchanged = 0;
  let interactionsPassed = 0;
  let interactionsFailed = 0;

  for (const entry of entries) {
    const statuses = Object.values(entry.snapshots).map((s) => s.status);
    if (statuses.includes('changed')) {
      changed++;
    } else if (statuses.includes('added')) {
      added++;
    } else if (statuses.includes('removed')) {
      removed++;
    } else {
      unchanged++;
    }

    for (const check of entry.interactions) {
      if (check.status === 'passed') {
        interactionsPassed++;
      } else {
        interactionsFailed++;
      }
    }
  }

  return {
    total: entries.length,
    changed,
    added,
    removed,
    unchanged,
    interactionsPassed,
    interactionsFailed,
  };
}
