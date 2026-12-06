import { useMemo, useState } from 'react';
import { copyText } from '../utils/clipboard.js';

interface MigrationEntry {
  legacyPkg: string;
  newSubpath: string;
  tags: string;
  notes: string;
}

const MIGRATION_ENTRIES: MigrationEntry[] = [
  {
    legacyPkg: '@equinor/fusion-wc-avatar',
    newSubpath: '@equinor/fusion-components-web/avatar',
    tags: 'fwc-avatar',
    notes: 'EDS v2 step-9 colors + border + badge slot',
  },
  {
    legacyPkg: '@equinor/fusion-wc-badge',
    newSubpath: '@equinor/fusion-components-web/badge',
    tags: 'fwc-badge',
    notes: 'Circular overlay + semantic pill modes',
  },
  {
    legacyPkg: '@equinor/fusion-wc-button',
    newSubpath: '@equinor/fusion-components-web/button',
    tags: 'fwc-button, fwc-link-button',
    notes: 'Zero MWC; full contained/outlined/ghost parity',
  },
  {
    legacyPkg: '@equinor/fusion-wc-button (icon)',
    newSubpath: '@equinor/fusion-components-web/icon-button',
    tags: 'fwc-icon-button, fwc-icon-button-toggle',
    notes: 'Dedicated tree-shakeable subpath',
  },
  {
    legacyPkg: '@equinor/fusion-wc-checkbox',
    newSubpath: '@equinor/fusion-components-web/checkbox',
    tags: 'fwc-checkbox',
    notes: 'Zero MWC; supports --fwc-checkbox-size',
  },
  {
    legacyPkg: '@equinor/fusion-wc-chip',
    newSubpath: '@equinor/fusion-components-web/chip',
    tags: 'fwc-chip',
    notes: 'EDS v2 filled/outlined + removable',
  },
  {
    legacyPkg: '@equinor/fusion-wc-date',
    newSubpath: '@equinor/fusion-components-web/date',
    tags: 'fwc-datetime, fwc-daterange',
    notes: 'ISO, relative, and distance formatting',
  },
  {
    legacyPkg: '@equinor/fusion-wc-divider',
    newSubpath: '@equinor/fusion-components-web/divider',
    tags: 'fwc-divider',
    notes: 'Horizontal/vertical + list/inset variants',
  },
  {
    legacyPkg: '@equinor/fusion-wc-formfield',
    newSubpath: '@equinor/fusion-components-web/formfield',
    tags: 'fwc-formfield',
    notes: 'align-end, space-between, nowrap',
  },
  {
    legacyPkg: '@equinor/fusion-wc-icon',
    newSubpath: '@equinor/fusion-components-web/icon',
    tags: 'fwc-icon',
    notes: 'Tree-shakeable core + registerAllEdsIcons()',
  },
  {
    legacyPkg: '@equinor/fusion-wc-intersection',
    newSubpath: '@equinor/fusion-components-web/intersection',
    tags: 'fwc-intersection',
    notes: 'IntersectionObserver Lit controller',
  },
  {
    legacyPkg: '@equinor/fusion-wc-layout',
    newSubpath: '@equinor/fusion-components-web/layout',
    tags: 'fwc-layout',
    notes: 'Sidebar + content CSS grid shell',
  },
  {
    legacyPkg: '@equinor/fusion-wc-list',
    newSubpath: '@equinor/fusion-components-web/list',
    tags: 'fwc-list, fwc-list-item, fwc-check-list-item, fwc-radio-list-item',
    notes: 'Zero MWC; keyboard + multi-select',
  },
  {
    legacyPkg: '@equinor/fusion-wc-markdown',
    newSubpath: '@equinor/fusion-components-web-markdown',
    tags: 'fwc-markdown-editor, fwc-markdown-viewer',
    notes: 'Isolated heavy package (ProseMirror + Prism)',
  },
  {
    legacyPkg: '@equinor/fusion-wc-menu',
    newSubpath: '@equinor/fusion-components-web/menu',
    tags: 'fwc-menu',
    notes: '@floating-ui/dom anchor positioning',
  },
  {
    legacyPkg: '@equinor/fusion-wc-page',
    newSubpath: '@equinor/fusion-components-web/page',
    tags: 'fwc-page, fwc-page-header',
    notes: 'Header/main/footer layout regions',
  },
  {
    legacyPkg: '@equinor/fusion-wc-people',
    newSubpath: '@equinor/fusion-components-web/people',
    tags: 'fwc-people-picker, fwc-people-viewer, fwc-people-pill',
    notes: 'Full picker/viewer + list/table modes',
  },
  {
    legacyPkg: '@equinor/fusion-wc-person',
    newSubpath: '@equinor/fusion-components-web/person',
    tags: 'fwc-person-provider, fwc-person-avatar, fwc-person-card, fwc-person-list-item, fwc-person-table-cell, fwc-person-select',
    notes: 'Includes /person/mock offline resolver',
  },
  {
    legacyPkg: '@equinor/fusion-wc-picture',
    newSubpath: '@equinor/fusion-components-web/picture',
    tags: 'fwc-picture',
    notes: 'Responsive image container',
  },
  {
    legacyPkg: '@equinor/fusion-wc-popover',
    newSubpath: '@equinor/fusion-components-web/popover',
    tags: 'fwc-popover',
    notes: '@floating-ui/dom (zero Popper.js); use slot="popover"',
  },
  {
    legacyPkg: '@equinor/fusion-wc-progress-indicator',
    newSubpath: '@equinor/fusion-components-web/progress-indicator',
    tags: 'fwc-circular-progress, fwc-dots-progress, fwc-star-progress',
    notes: 'EDS v2 step-9 + Equinor Energy Red star',
  },
  {
    legacyPkg: '@equinor/fusion-wc-radio',
    newSubpath: '@equinor/fusion-components-web/radio',
    tags: 'fwc-radio',
    notes: 'Zero MWC; mutual exclusion by name',
  },
  {
    legacyPkg: '@equinor/fusion-wc-ripple',
    newSubpath: '@equinor/fusion-components-web/ripple',
    tags: 'fwc-ripple',
    notes: 'Pure CSS ripple surface',
  },
  {
    legacyPkg: '@equinor/fusion-wc-searchable-dropdown',
    newSubpath: '@equinor/fusion-components-web/searchable-dropdown',
    tags: 'fwc-searchable-dropdown, fwc-searchable-dropdown-provider',
    notes: 'Includes /searchable-dropdown/mock',
  },
  {
    legacyPkg: '@equinor/fusion-wc-select',
    newSubpath: '@equinor/fusion-components-web/select',
    tags: 'fwc-select',
    notes: 'Zero MWC; @floating-ui/dom menu',
  },
  {
    legacyPkg: '@equinor/fusion-wc-skeleton',
    newSubpath: '@equinor/fusion-components-web/skeleton',
    tags: 'fwc-skeleton, fwc-skeleton-wrapper',
    notes: 'Supports --fwc-skeleton-fill-color',
  },
  {
    legacyPkg: '@equinor/fusion-wc-switch',
    newSubpath: '@equinor/fusion-components-web/switch',
    tags: 'fwc-switch',
    notes: 'Zero MWC; EDS track + thumb cues',
  },
  {
    legacyPkg: '@equinor/fusion-wc-textarea / textinput',
    newSubpath: '@equinor/fusion-components-web/textinput',
    tags: 'fwc-textinput, fwc-textarea',
    notes: 'Both kebab & legacy camelCase attrs supported',
  },
  {
    legacyPkg: 'New (A2UI v1.0)',
    newSubpath: '@equinor/fusion-components-web-a2ui',
    tags: 'fwc-a2ui-surface',
    notes: 'Fusion A2UI v1.0 catalog & surface',
  },
];

export function MigrationLookup() {
  const [query, setQuery] = useState('');
  const [copiedPkg, setCopiedPkg] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return MIGRATION_ENTRIES;
    }
    return MIGRATION_ENTRIES.filter((entry) =>
      [entry.legacyPkg, entry.newSubpath, entry.tags, entry.notes]
        .join(' ')
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  const handleCopy = async (subpath: string) => {
    const ok = await copyText(`import '${subpath}';`);
    if (ok) {
      setCopiedPkg(subpath);
      setTimeout(() => setCopiedPkg((c) => (c === subpath ? null : c)), 1500);
    }
  };

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <h2 className="doc-section-title" style={{ margin: 0 }}>
          Interactive Package &amp; Tag Lookup ({filtered.length} / {MIGRATION_ENTRIES.length})
        </h2>
        <input
          type="search"
          aria-label="Filter migration mappings"
          className="doc-knob__input"
          style={{ width: '280px', maxWidth: '100%' }}
          placeholder="Search @equinor/fusion-wc-* or fwc-*…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="doc-table-wrap">
        <table className="doc-table">
          <thead>
            <tr>
              <th>Legacy Package</th>
              <th aria-label="Maps to" />
              <th>New Subpath</th>
              <th>HTML Tag (Unchanged)</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => (
              <tr key={row.legacyPkg}>
                <td>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                      fontSize: '0.78rem',
                      color: 'var(--doc-text-muted)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {row.legacyPkg}
                  </span>
                </td>
                <td style={{ color: 'var(--doc-text-muted)', textAlign: 'center' }}>→</td>
                <td>
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      color: 'var(--doc-text-accent)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {row.newSubpath}
                  </span>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--doc-text-muted)',
                      marginTop: '3px',
                    }}
                  >
                    {row.notes}
                  </div>
                </td>
                <td>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {row.tags.split(',').map((t) => (
                      <code key={t.trim()} className="doc-code-name">
                        &lt;{t.trim()}&gt;
                      </code>
                    ))}
                  </div>
                </td>
                <td>
                  <button
                    type="button"
                    className="doc-icon-btn"
                    style={{ height: '26px', padding: '0 10px', fontSize: '0.75rem' }}
                    onClick={() => handleCopy(row.newSubpath)}
                  >
                    {copiedPkg === row.newSubpath ? 'Copied ✓' : 'Copy import'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
