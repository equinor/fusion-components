import { Icon, listRegisteredIcons } from '@equinor/fusion-components-react/icon';
import { registerAllEdsIcons } from '@equinor/fusion-components-web';
import { useEffect, useMemo, useState } from 'react';
import { copyText } from '../utils/clipboard.js';
import { CodeTabs } from './CodeTabs.tsx';

type CopyFormat = 'html' | 'react' | 'name';
type IconPreviewColor = 'inherit' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';

const COLOR_MAP: Record<IconPreviewColor, string> = {
  inherit: 'currentColor',
  primary: 'var(--eds-color-bg-accent-fill-emphasis-default, #206f77)',
  secondary: 'var(--eds-color-text-neutral-subtle, #585858)',
  success: 'var(--eds-color-bg-success-fill-emphasis-default, #207720)',
  warning: 'var(--eds-color-bg-warning-fill-emphasis-default, #9b4900)',
  danger: 'var(--eds-color-bg-danger-fill-emphasis-default, #bc002a)',
};

const PEDESTALS: { size: 'xs' | 'sm' | 'md' | 'lg' | 'xl'; px: string }[] = [
  { size: 'xs', px: '16px' },
  { size: 'sm', px: '18px' },
  { size: 'md', px: '24px' },
  { size: 'lg', px: '32px' },
  { size: 'xl', px: '48px' },
];

export function IconBrowser() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState('notifications');
  const [copyFormat, setCopyFormat] = useState<CopyFormat>('html');
  const [previewSize, setPreviewSize] = useState<16 | 24 | 32 | 48>(24);
  const [previewColor, setPreviewColor] = useState<IconPreviewColor>('inherit');
  const [showAll, setShowAll] = useState(false);
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [allNames, setAllNames] = useState<string[]>([]);

  useEffect(() => {
    registerAllEdsIcons();
    setAllNames(listRegisteredIcons().sort());
  }, []);

  const matched = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? allNames.filter((name) => name.toLowerCase().includes(q)) : allNames;
  }, [allNames, query]);

  const displayed = useMemo(
    () => (showAll || query.trim() ? matched : matched.slice(0, 120)),
    [matched, showAll, query],
  );

  const formatSnippet = (name: string) => {
    if (copyFormat === 'name') {
      return name;
    }
    if (copyFormat === 'react') {
      return previewSize === 24
        ? `<Icon name="${name}" />`
        : `<Icon name="${name}" size={${previewSize}} />`;
    }
    return previewSize === 24
      ? `<fwc-icon name="${name}"></fwc-icon>`
      : `<fwc-icon name="${name}" size="${previewSize}"></fwc-icon>`;
  };

  const handleSelect = async (name: string) => {
    setSelected(name);
    const snippet = formatSnippet(name);
    const ok = await copyText(snippet);
    if (ok) {
      setCopiedName(name);
      setToast(`Copied ${snippet}`);
      setTimeout(() => setCopiedName((cur) => (cur === name ? null : cur)), 1500);
      setTimeout(() => setToast((cur) => (cur === `Copied ${snippet}` ? null : cur)), 2000);
    }
  };

  const colorStyle = { color: COLOR_MAP[previewColor] };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div className="doc-workbench">
        <div className="doc-workbench__top">
          <div className="doc-stage">
            <div className="doc-stage__toolbar">
              <span style={{ fontSize: '0.8125rem', fontWeight: 600 }}>
                Selected: <code>{selected}</code>
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <fieldset className="doc-segmented" style={{ margin: 0 }} aria-label="Copy format">
                  {(['html', 'react', 'name'] as CopyFormat[]).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      className="doc-segmented__btn"
                      aria-pressed={copyFormat === fmt}
                      onClick={() => setCopyFormat(fmt)}
                    >
                      {fmt.toUpperCase()}
                    </button>
                  ))}
                </fieldset>
                <span className="doc-pill doc-pill--accent">{allNames.length} EDS icons</span>
              </div>
            </div>
            <div className="doc-stage__canvas doc-stage__canvas--grid" style={colorStyle}>
              <div
                style={{ display: 'flex', alignItems: 'flex-end', gap: '28px', flexWrap: 'wrap' }}
              >
                {PEDESTALS.map((p) => (
                  <div
                    key={p.size}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <Icon name={selected} size={p.size} />
                    <span
                      style={{
                        fontFamily: 'monospace',
                        fontSize: '0.7rem',
                        color: 'var(--doc-text-muted)',
                      }}
                    >
                      {p.size} · {p.px}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="doc-inspector">
            <div className="doc-inspector__head">
              <span>Filter &amp; Style</span>
              <span>
                {displayed.length} / {matched.length}
              </span>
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

              <div className="doc-knob">
                <span className="doc-knob__label">Grid size (px)</span>
                <fieldset
                  className="doc-segmented"
                  style={{ margin: 0 }}
                  aria-label="Grid icon size"
                >
                  {([16, 24, 32, 48] as const).map((px) => (
                    <button
                      key={px}
                      type="button"
                      className="doc-segmented__btn"
                      aria-pressed={previewSize === px}
                      onClick={() => setPreviewSize(px)}
                    >
                      {px}
                    </button>
                  ))}
                </fieldset>
              </div>

              <div className="doc-knob">
                <label className="doc-knob__label" htmlFor="icon-color">
                  EDS semantic color
                </label>
                <select
                  id="icon-color"
                  className="doc-knob__select"
                  value={previewColor}
                  onChange={(e) => setPreviewColor(e.target.value as IconPreviewColor)}
                >
                  {(
                    ['inherit', 'primary', 'secondary', 'success', 'warning', 'danger'] as const
                  ).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        <CodeTabs
          tabs={[
            {
              id: 'html',
              label: 'HTML / Lit',
              language: 'html',
              code: `import '@equinor/fusion-components-web/icon';\n\n<fwc-icon name="${selected}" size="${previewSize}"></fwc-icon>`,
            },
            {
              id: 'react',
              label: 'React (@lit/react)',
              language: 'tsx',
              code: `import { Icon } from '@equinor/fusion-components-react/icon';\n\n<Icon name="${selected}" size={${previewSize}} />`,
            },
            {
              id: 'bundle',
              label: 'Zero-Compile HTML',
              language: 'html',
              code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon.js"></script>\n\n<fwc-theme>\n  <fwc-icon name="${selected}" size="${previewSize}"></fwc-icon>\n</fwc-theme>`,
            },
          ]}
        />
      </div>

      <div className="doc-icon-grid" style={colorStyle}>
        {displayed.map((name) => (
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
                    color: COLOR_MAP[previewColor],
                  }
                : { color: COLOR_MAP[previewColor] }
            }
          >
            <Icon name={name} size={previewSize} />
            <span>{copiedName === name ? 'Copied ✓' : name}</span>
          </button>
        ))}
      </div>

      {!showAll && !query.trim() && matched.length > 120 && (
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            className="doc-btn doc-btn--secondary"
            onClick={() => setShowAll(true)}
          >
            Show all {matched.length} EDS icons
          </button>
        </div>
      )}

      {toast && (
        <div className="doc-toast" role="status" aria-live="polite">
          <span>✓</span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
