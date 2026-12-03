import { Icon, listRegisteredIcons } from '@equinor/fusion-components-react/icon';
import { registerAllEdsIcons } from '@equinor/fusion-components-web';
import { useEffect, useMemo, useState } from 'react';
import { CodeTabs } from './CodeTabs.tsx';

export function IconBrowser() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('notifications');
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [allNames, setAllNames] = useState<string[]>([]);

  useEffect(() => {
    registerAllEdsIcons();
    setAllNames(listRegisteredIcons().sort());
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? allNames.filter((name) => name.toLowerCase().includes(q)) : allNames;
    return list.slice(0, 120);
  }, [allNames, query]);

  const handleSelect = async (name: string) => {
    setSelected(name);
    const snippet = `<fusion-icon name="${name}"></fusion-icon>`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedName(name);
      setTimeout(() => setCopiedName((cur) => (cur === name ? null : cur)), 1500);
    } catch {
      // Clipboard unavailable in insecure context
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="doc-workbench">
        <div className="doc-workbench__top">
          <div className="doc-stage">
            <div className="doc-stage__toolbar">
              <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                Selected icon: <code>{selected}</code>
              </span>
              <span className="doc-pill doc-pill--accent">
                {allNames.length} EDS icons registered
              </span>
            </div>
            <div className="doc-stage__canvas">
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <Icon name={selected} size="xs" />
                <Icon name={selected} size="sm" />
                <Icon name={selected} size="md" />
                <Icon name={selected} size="lg" />
                <Icon name={selected} size="xl" />
              </div>
            </div>
          </div>
          <div className="doc-inspector">
            <div className="doc-inspector__head">
              <span>Filter Catalog</span>
              <span>{filtered.length} shown</span>
            </div>
            <div className="doc-inspector__body">
              <div className="doc-knob">
                <label className="doc-knob__label" htmlFor="icon-search">
                  Search icon name
                </label>
                <input
                  id="icon-search"
                  type="search"
                  className="doc-knob__input"
                  placeholder="e.g. wifi, person, check, settings…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--doc-text-muted)' }}>
                Click any tile below to preview sizes and copy its <code>&lt;fusion-icon&gt;</code>{' '}
                tag.
              </p>
            </div>
          </div>
        </div>
        <CodeTabs
          tabs={[
            {
              id: 'html',
              label: 'HTML / Lit',
              language: 'html',
              code: `import '@equinor/fusion-components-web/icon';\n\n<fusion-icon name="${selected}" size="md"></fusion-icon>`,
            },
            {
              id: 'react',
              label: 'React (@lit/react)',
              language: 'tsx',
              code: `import { Icon } from '@equinor/fusion-components-react/icon';\n\n<Icon name="${selected}" size="md" />`,
            },
            {
              id: 'bundle',
              label: 'Zero-Compile HTML',
              language: 'html',
              code: `<script type="module" src="/bundle/icon.js"></script>\n<fusion-icon name="${selected}"></fusion-icon>`,
            },
          ]}
        />
      </div>

      <div className="doc-icon-grid">
        {filtered.map((name) => (
          <button
            key={name}
            type="button"
            className="doc-icon-tile"
            onClick={() => handleSelect(name)}
            style={
              name === selected
                ? {
                    borderColor: 'var(--doc-border-accent)',
                    backgroundColor: 'var(--doc-brand-moss-subtle-bg)',
                  }
                : undefined
            }
          >
            <Icon name={name} size="md" />
            <span>{copiedName === name ? 'Copied ✓' : name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
