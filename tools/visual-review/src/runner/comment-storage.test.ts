import { describe, expect, it } from 'vitest';
import type { ReviewEntry, ReviewManifest } from '../shared/types.js';
import { MANIFEST_SCHEMA_VERSION } from '../shared/types.js';
import { COMMENT_MARKER, formatPrComment } from './comment.js';
import { buildManifestSummary } from './storage.js';

describe('visual review summary & PR comment formatting', () => {
  const entries: ReviewEntry[] = [
    {
      slug: 'button',
      title: 'Button & LinkButton',
      route: 'components/button',
      group: 'Form Controls',
      interactions: [{ name: 'button: click', status: 'passed', durationMs: 18 }],
      snapshots: {
        light: {
          status: 'changed',
          diffRatio: 0.025,
          diffPixels: 500,
          totalPixels: 20000,
          baseline: 'snapshots/baseline/button-light.png',
          current: 'snapshots/current/button-light.png',
          diff: 'snapshots/diff/button-light.png',
        },
        dark: {
          status: 'unchanged',
          diffRatio: 0,
          diffPixels: 0,
          totalPixels: 20000,
          baseline: null,
          current: null,
          diff: null,
        },
      },
    },
    {
      slug: 'card',
      title: 'Card',
      route: 'components/card',
      group: 'Display & Feedback',
      interactions: [{ name: 'card: slots', status: 'passed', durationMs: 10 }],
      snapshots: {
        light: {
          status: 'unchanged',
          diffRatio: 0,
          diffPixels: 0,
          totalPixels: 20000,
          baseline: null,
          current: null,
          diff: null,
        },
        dark: {
          status: 'unchanged',
          diffRatio: 0,
          diffPixels: 0,
          totalPixels: 20000,
          baseline: null,
          current: null,
          diff: null,
        },
      },
    },
  ];

  it('computes accurate summary counts', () => {
    expect(buildManifestSummary(entries)).toEqual({
      total: 2,
      changed: 1,
      added: 0,
      removed: 0,
      unchanged: 1,
      interactionsPassed: 2,
      interactionsFailed: 0,
    });
  });

  it('formats sticky PR comment with marker and deep links', () => {
    const manifest: ReviewManifest = {
      schemaVersion: MANIFEST_SCHEMA_VERSION,
      generatedAt: '2026-12-06T12:00:00.000Z',
      repo: 'equinor/fusion-components',
      prNumber: 45,
      headSha: '1234567890abcdef',
      baseSha: '0000000000000000',
      prPreviewBaseUrl: '..',
      mainPreviewBaseUrl: '../../..',
      summary: buildManifestSummary(entries),
      entries,
    };

    const md = formatPrComment(manifest, {
      reviewUrl: 'https://equinor.github.io/fusion-components/previews/pr-45/review/',
      docsUrl: 'https://equinor.github.io/fusion-components/previews/pr-45/',
    });

    expect(md).toContain(COMMENT_MARKER);
    expect(md).toContain('Visual review required');
    expect(md).toContain('`1234567`');
    expect(md).toContain('#component=button&tab=diff');
    expect(md).toContain('🟠 2.50%');
  });
});
