import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

export const MANIFEST_SCHEMA_VERSION = 1;

/**
 * Local filesystem storage adapter for baselines, snapshots, diffs, manifest,
 * and Review Cockpit assets.
 *
 * Designed as an explicit storage boundary so a future Equinor Radix review
 * server can replace this adapter (uploading PNGs + manifest over HTTP/Blob)
 * without changing capture, diffing, interaction checks, or cockpit UI code.
 */
export class LocalDirectoryStorage {
  /**
   * @param {{ outDir: string, baselineDir?: string | null, mode?: 'baseline' | 'review' }} options
   */
  constructor({ outDir, baselineDir = null, mode = 'review' }) {
    this.outDir = resolve(outDir);
    this.baselineDir = baselineDir ? resolve(baselineDir) : null;
    this.mode = mode;
  }

  prepare() {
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
   * Supports both `<baselineDir>/snapshots/<slug>-<theme>.png` (standard layout)
   * and `<baselineDir>/<slug>-<theme>.png`.
   *
   * @param {string} slug
   * @param {'light' | 'dark'} theme
   * @returns {Buffer | null}
   */
  readBaseline(slug, theme) {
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

  /**
   * Reads baseline manifest metadata if present.
   *
   * @returns {Record<string, unknown> | null}
   */
  readBaselineManifest() {
    if (!this.baselineDir) {
      return null;
    }
    const manifestPath = join(this.baselineDir, 'manifest.json');
    if (!existsSync(manifestPath)) {
      return null;
    }
    try {
      return JSON.parse(readFileSync(manifestPath, 'utf8'));
    } catch {
      return null;
    }
  }

  /**
   * @param {string} slug
   * @param {'light' | 'dark'} theme
   * @param {Buffer} buffer
   * @returns {string} Relative path from outDir for manifest.json
   */
  writeCurrent(slug, theme, buffer) {
    const rel =
      this.mode === 'baseline'
        ? `snapshots/${slug}-${theme}.png`
        : `snapshots/current/${slug}-${theme}.png`;
    const abs = join(this.outDir, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, buffer);
    return rel;
  }

  /**
   * @param {string} slug
   * @param {'light' | 'dark'} theme
   * @param {Buffer} buffer
   * @returns {string} Relative path from outDir for manifest.json
   */
  writeBaselineCopy(slug, theme, buffer) {
    const rel = `snapshots/baseline/${slug}-${theme}.png`;
    const abs = join(this.outDir, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, buffer);
    return rel;
  }

  /**
   * @param {string} slug
   * @param {'light' | 'dark'} theme
   * @param {Buffer} buffer
   * @returns {string} Relative path from outDir for manifest.json
   */
  writeDiff(slug, theme, buffer) {
    const rel = `snapshots/diff/${slug}-${theme}.png`;
    const abs = join(this.outDir, rel);
    mkdirSync(dirname(abs), { recursive: true });
    writeFileSync(abs, buffer);
    return rel;
  }

  /**
   * @param {Record<string, unknown>} manifest
   * @returns {string} Absolute path to written manifest.json
   */
  writeManifest(manifest) {
    const abs = join(this.outDir, 'manifest.json');
    writeFileSync(abs, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    return abs;
  }

  /**
   * Copies static Review Cockpit UI assets (`index.html`, `app.js`, `styles.css`)
   * into the review output directory.
   *
   * @param {string} cockpitSourceDir
   */
  writeCockpitAssets(cockpitSourceDir) {
    cpSync(cockpitSourceDir, this.outDir, { recursive: true });
  }
}

/**
 * Computes top-level summary counters from manifest entries.
 *
 * @param {Array<{ snapshots: Record<string, { status: string }>, interactions: Array<{ status: string }> }>} entries
 */
export function buildManifestSummary(entries) {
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
