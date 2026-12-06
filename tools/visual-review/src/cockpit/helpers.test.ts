import { describe, expect, it } from 'vitest';
import type { ReviewEntry, ReviewManifest } from '../shared/types.js';
import { MANIFEST_SCHEMA_VERSION } from '../shared/types.js';
import {
  buildLocationHash,
  filterEntries,
  findNextUnreviewedSlug,
  getPrUrls,
  getReviewedStorageKey,
  getReviewProgress,
  getSortedEntries,
  parseLocationHash,
} from './helpers.js';

function makeEntry(
  slug: string,
  title: string,
  lightStatus: 'unchanged' | 'changed' | 'added' | 'removed' = 'unchanged',
  failed = false,
): ReviewEntry {
  return {
    slug,
    title,
    route: `components/${slug}`,
    group: 'Form Controls',
    interactions: [
      {
        name: `${slug}: smoke`,
        status: failed ? 'failed' : 'passed',
        durationMs: 12,
      },
    ],
    snapshots: {
      light: {
        status: lightStatus,
        diffRatio: lightStatus === 'unchanged' ? 0 : 0.05,
        diffPixels: lightStatus === 'unchanged' ? 0 : 100,
        totalPixels: 2000,
        baseline: null,
        current: null,
        diff: null,
      },
      dark: {
        status: 'unchanged',
        diffRatio: 0,
        diffPixels: 0,
        totalPixels: 2000,
        baseline: null,
        current: null,
        diff: null,
      },
    },
  };
}

describe('cockpit helpers', () => {
  it('sorts failed entries before changed, added, removed, and unchanged', () => {
    const entries = [
      makeEntry('card', 'Card', 'unchanged'),
      makeEntry('slider', 'Slider', 'added'),
      makeEntry('button', 'Button', 'changed'),
      makeEntry('dialog', 'Dialog', 'unchanged', true),
    ];

    expect(getSortedEntries(entries).map((e) => e.slug)).toEqual([
      'dialog',
      'button',
      'slider',
      'card',
    ]);
  });

  it('filters by mode and search term', () => {
    const entries = [
      makeEntry('button', 'Button', 'changed'),
      makeEntry('card', 'Card', 'unchanged'),
      makeEntry('dialog', 'Dialog', 'unchanged', true),
    ];

    expect(filterEntries(entries, 'needs-review', '').map((e) => e.slug)).toEqual([
      'dialog',
      'button',
    ]);
    expect(filterEntries(entries, 'failed', '').map((e) => e.slug)).toEqual(['dialog']);
    expect(filterEntries(entries, 'changed', '').map((e) => e.slug)).toEqual(['button']);
    expect(filterEntries(entries, 'all', 'car').map((e) => e.slug)).toEqual(['card']);
  });

  it('parses and builds deep-link URL hashes', () => {
    const hash = buildLocationHash('split-panel', 'diff', 'dark');
    expect(hash).toBe('#component=split-panel&tab=diff&theme=dark');
    expect(parseLocationHash(hash)).toEqual({
      component: 'split-panel',
      tab: 'diff',
      theme: 'dark',
    });
    expect(parseLocationHash('#tab=invalid&theme=neon')).toEqual({
      component: null,
      tab: null,
      theme: null,
    });
  });

  it('tracks reviewed progress and finds next unreviewed visual delta', () => {
    const entries = [
      makeEntry('button', 'Button', 'changed'),
      makeEntry('slider', 'Slider', 'added'),
      makeEntry('card', 'Card', 'unchanged'),
    ];

    expect(getReviewProgress(entries, new Set(['button']))).toEqual({
      reviewedCount: 1,
      totalReviewable: 2,
      allReviewed: false,
    });
    expect(findNextUnreviewedSlug(entries, new Set(['button']), 'button')).toBe('slider');
    expect(getReviewProgress(entries, new Set(['button', 'slider'])).allReviewed).toBe(true);
    expect(findNextUnreviewedSlug(entries, new Set(['button', 'slider']), 'slider')).toBeNull();
  });

  it('builds PR review and storage keys from manifest', () => {
    const manifest: ReviewManifest = {
      schemaVersion: MANIFEST_SCHEMA_VERSION,
      generatedAt: '2026-12-06T00:00:00.000Z',
      repo: 'equinor/fusion-components',
      prNumber: 45,
      headSha: 'abcdef123456',
      baseSha: '000000000000',
      prPreviewBaseUrl: '..',
      mainPreviewBaseUrl: '../../..',
      summary: {
        total: 0,
        changed: 0,
        added: 0,
        removed: 0,
        unchanged: 0,
        interactionsPassed: 0,
        interactionsFailed: 0,
      },
      entries: [],
    };

    expect(getReviewedStorageKey(manifest)).toBe(
      'fusion-visual-reviewed:equinor/fusion-components#45@abcdef123456',
    );
    expect(getPrUrls(manifest)).toEqual({
      hasPrLink: true,
      prUrl: 'https://github.com/equinor/fusion-components/pull/45',
      approveUrl: 'https://github.com/equinor/fusion-components/pull/45/files#submit-review',
    });
  });
});
