import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { ReviewManifest, SnapshotResult } from '../shared/types.js';

export const COMMENT_MARKER = '<!-- fusion-visual-review -->';

export interface PrCommentLinks {
  reviewUrl: string;
  docsUrl: string;
  approved?: boolean;
}

function formatSnapBadge(snap: SnapshotResult | undefined): string {
  if (!snap) return '—';
  if (snap.status === 'unchanged') return '✅ 0%';
  if (snap.status === 'added') return '🆕 New';
  if (snap.status === 'removed') return '🗑️ Removed';
  const pct = (snap.diffRatio * 100).toFixed(2);
  return `🟠 ${pct}%`;
}

/**
 * Generates the sticky PR comment Markdown from a review manifest.json.
 */
export function formatPrComment(
  manifest: ReviewManifest,
  { reviewUrl, docsUrl, approved = false }: PrCommentLinks,
): string {
  const { summary, entries, headSha } = manifest;
  const shortSha =
    typeof headSha === 'string' && headSha.length >= 7 ? headSha.slice(0, 7) : 'unknown';
  const visualDeltaCount = summary.changed + summary.added + summary.removed;

  let statusLine = '✅ **All visual snapshots unchanged & interactive checks passed**';
  if (summary.interactionsFailed > 0) {
    statusLine = `❌ **${summary.interactionsFailed} interactive check(s) failed** (visual approval cannot bypass functional failures)`;
  } else if (visualDeltaCount > 0 && approved) {
    statusLine = `✅ **Visual changes approved** (${visualDeltaCount} component(s) updated, 0 interaction failures)`;
  } else if (visualDeltaCount > 0) {
    statusLine = `🎨 **Visual review required** (${summary.changed} changed, ${summary.added} new, ${summary.removed} removed)`;
  }

  const lines: string[] = [
    COMMENT_MARKER,
    '## 🎨 Visual & Interactive PR Review',
    '',
    statusLine,
    '',
    `- **Interactive Review Cockpit:** [Open Review Cockpit](${reviewUrl})`,
    `- **Live PR Docs Preview:** [Open PR Docs](${docsUrl})`,
    `- **Commit:** \`${shortSha}\``,
    '',
    '| Metric | Count |',
    '| --- | ---: |',
    `| Components checked | ${summary.total} |`,
    `| Changed | ${summary.changed} |`,
    `| New | ${summary.added} |`,
    `| Removed | ${summary.removed} |`,
    `| Unchanged | ${summary.unchanged} |`,
    `| Interaction checks passed | ${summary.interactionsPassed} |`,
    `| Interaction checks failed | ${summary.interactionsFailed} |`,
    '',
  ];

  const notable = entries.filter((entry) => {
    const failedChecks = entry.interactions.some((i) => i.status === 'failed');
    const visualChanged = Object.values(entry.snapshots).some((s) => s.status !== 'unchanged');
    return failedChecks || visualChanged;
  });

  if (notable.length > 0) {
    lines.push('### Components needing attention', '');
    lines.push('| Component | Light | Dark | Interactions | Inspect |');
    lines.push('| --- | --- | --- | --- | --- |');
    for (const entry of notable) {
      const light = formatSnapBadge(entry.snapshots.light);
      const dark = formatSnapBadge(entry.snapshots.dark);
      const failedCount = entry.interactions.filter((i) => i.status === 'failed').length;
      const checksBadge =
        failedCount > 0
          ? `❌ ${failedCount} failed`
          : `✅ ${entry.interactions.length}/${entry.interactions.length}`;
      const preferredTab = failedCount > 0 ? 'checks' : 'diff';
      const deepLink = `${reviewUrl}#component=${encodeURIComponent(entry.slug)}&tab=${preferredTab}`;
      lines.push(
        `| **${entry.title}** (\`${entry.slug}\`) | ${light} | ${dark} | ${checksBadge} | [Inspect →](${deepLink}) |`,
      );
    }
    lines.push('');
  }

  if (summary.interactionsFailed > 0) {
    lines.push(
      '> **Action required:** Fix the failing Playwright interaction check(s) and push a new commit.',
    );
  } else if (visualDeltaCount > 0 && !approved) {
    lines.push(
      '> **How to approve visual changes:** Inspect the live interactive components and visual diffs in the Review Cockpit, then **approve this PR on GitHub** to automatically pass the visual check. For self-authored PRs, add the `visual:approved` label or comment `/visual-approve`. Pushing new commits automatically clears approval.',
    );
  }

  return `${lines.join('\n')}\n`;
}

function isMainModule(): boolean {
  const entry = process.argv[1];
  return Boolean(entry && import.meta.url === pathToFileURL(resolve(entry)).href);
}

if (isMainModule()) {
  const args = process.argv.slice(2);
  const getArg = (flag: string): string | undefined => {
    const idx = args.indexOf(flag);
    return idx >= 0 ? args[idx + 1] : undefined;
  };
  const manifestPath = getArg('--manifest');
  const reviewUrl = getArg('--review-url') ?? '';
  const docsUrl = getArg('--docs-url') ?? '';
  const outPath = getArg('--out');
  const approved = args.includes('--approved');

  if (!manifestPath) {
    console.error(
      'Usage: node tools/visual-review/dist/runner/comment.js --manifest <path> --review-url <url> --docs-url <url> [--out <path>] [--approved]',
    );
    process.exit(1);
  }

  const manifest = JSON.parse(readFileSync(resolve(manifestPath), 'utf8')) as ReviewManifest;
  const markdown = formatPrComment(manifest, { reviewUrl, docsUrl, approved });
  if (outPath) {
    writeFileSync(resolve(outPath), markdown, 'utf8');
  } else {
    process.stdout.write(markdown);
  }
}
