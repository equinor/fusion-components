import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import type { VisualTarget } from '../shared/types.js';

/**
 * Dedicated studio pages rendered outside the dynamic `[slug].astro` catalog.
 */
const DEDICATED_STUDIOS: readonly VisualTarget[] = [
  {
    slug: 'icon',
    title: 'Icon Browser',
    group: 'Display & Feedback',
    route: 'components/icon',
    tags: ['fwc-icon'],
    captureSelector: '.doc-workbench',
  },
  {
    slug: 'people',
    title: 'Person & People Showcase',
    group: 'Fusion Domain',
    route: 'components/people',
    tags: ['fwc-person-provider', 'fwc-people-picker', 'fwc-people-viewer', 'fwc-person-card'],
    captureSelector: '.doc-container',
  },
  {
    slug: 'markdown',
    title: 'Markdown Editor & Viewer',
    group: 'Dedicated Packages',
    route: 'packages/markdown',
    tags: ['fwc-markdown-editor', 'fwc-markdown-viewer'],
    captureSelector: '.doc-studio-grid',
  },
  {
    slug: 'a2ui',
    title: 'A2UI v1.0 Surface',
    group: 'Dedicated Packages',
    route: 'packages/a2ui',
    tags: ['fwc-a2ui-surface'],
    captureSelector: '.doc-studio-grid',
  },
  {
    slug: 'ag-grid',
    title: 'AG Grid (React)',
    group: 'Dedicated Packages',
    route: 'packages/ag-grid',
    tags: ['fwc-person-table-cell', 'fwc-person-avatar', 'fwc-popover', 'fwc-icon'],
    captureSelector: '.doc-card',
  },
];

function toTitleCase(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((part) => (part[0] ? part[0].toUpperCase() + part.slice(1) : ''))
    .join(' ');
}

/**
 * Discovers all catalog component workbenches from `apps/docs/src/data/component-catalog.ts`,
 * merges dedicated studio routes, and auto-discovers any additional
 * `apps/docs/src/pages/packages/*.astro` pages so new dedicated package docs never silently
 * skip visual review.
 */
export function discoverVisualTargets(repoRoot: string = process.cwd()): VisualTarget[] {
  const catalogPath = resolve(repoRoot, 'apps/docs/src/data/component-catalog.ts');
  const source = readFileSync(catalogPath, 'utf8');

  const targets: VisualTarget[] = [];
  const blockRegex =
    /\{\s*slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?category:\s*'([^']+)'[\s\S]*?tags:\s*\[([^\]]*)\]/g;

  for (const match of source.matchAll(blockRegex)) {
    const slug = match[1];
    const title = match[2];
    const group = match[3];
    const rawTags = match[4] ?? '';
    if (!slug || !title || !group) {
      continue;
    }
    const tags = Array.from(rawTags.matchAll(/'([^']+)'/g), (m) => m[1]).filter(
      (tag): tag is string => Boolean(tag),
    );
    targets.push({
      slug,
      title,
      group,
      route: `components/${slug}`,
      tags,
      captureSelector: '.doc-workbench__top',
    });
  }

  if (targets.length === 0) {
    throw new Error(`Failed to discover component catalog targets from ${catalogPath}`);
  }

  const seen = new Set(targets.map((t) => t.slug));
  for (const studio of DEDICATED_STUDIOS) {
    if (!seen.has(studio.slug)) {
      targets.push({ ...studio, tags: [...studio.tags] });
      seen.add(studio.slug);
    }
  }

  const packagesDir = resolve(repoRoot, 'apps/docs/src/pages/packages');
  if (existsSync(packagesDir)) {
    const packageFiles = readdirSync(packagesDir)
      .filter((file) => file.endsWith('.astro') && !file.startsWith('['))
      .sort();
    for (const file of packageFiles) {
      const slug = basename(file, '.astro');
      if (seen.has(slug)) {
        continue;
      }
      const pageSource = readFileSync(resolve(packagesDir, file), 'utf8');
      const titleMatch = pageSource.match(/<DocsLayout[^>]*\btitle="([^"]+)"/);
      const discoveredTags = Array.from(
        new Set(Array.from(pageSource.matchAll(/\bfwc-[a-z0-9-]+\b/g), (m) => m[0])),
      );
      targets.push({
        slug,
        title: titleMatch?.[1] ?? toTitleCase(slug),
        group: 'Dedicated Packages',
        route: `packages/${slug}`,
        tags: discoveredTags,
        captureSelector: '.doc-container',
      });
      seen.add(slug);
    }
  }

  return targets;
}
