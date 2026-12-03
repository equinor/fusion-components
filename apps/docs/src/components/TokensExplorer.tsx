import { useEffect, useMemo, useRef, useState } from 'react';
import { copyText } from '../utils/clipboard.js';

interface TokenDef {
  name: string;
  palette: string;
  usage: string;
}

const COLOR_TOKENS: TokenDef[] = [
  {
    name: '--eds-color-bg-neutral-canvas',
    palette: 'Neutral',
    usage: 'Page canvas & filled control base',
  },
  { name: '--eds-color-bg-neutral-surface', palette: 'Neutral', usage: 'Cards, popovers, panels' },
  {
    name: '--eds-color-bg-neutral-fill-muted-default',
    palette: 'Neutral',
    usage: 'Muted fills & subtle tags',
  },
  {
    name: '--eds-color-bg-neutral-fill-emphasis-default',
    palette: 'Neutral',
    usage: 'Secondary emphasis (step 9)',
  },
  {
    name: '--eds-color-border-neutral-subtle',
    palette: 'Neutral',
    usage: 'Hairline dividers & cards',
  },
  {
    name: '--eds-color-border-neutral-strong',
    palette: 'Neutral',
    usage: 'Input underlines & strong outlines',
  },
  {
    name: '--eds-color-text-neutral-strong',
    palette: 'Neutral',
    usage: 'Primary body copy (step 13)',
  },
  {
    name: '--eds-color-text-neutral-subtle',
    palette: 'Neutral',
    usage: 'Secondary labels & captions',
  },

  {
    name: '--eds-color-bg-accent-canvas',
    palette: 'Accent (Moss)',
    usage: 'Soft tinted accent background',
  },
  {
    name: '--eds-color-bg-accent-fill-muted-default',
    palette: 'Accent (Moss)',
    usage: 'Active nav / subtle badge fill',
  },
  {
    name: '--eds-color-bg-accent-fill-emphasis-default',
    palette: 'Accent (Moss)',
    usage: 'Primary CTA & vibrant ink (step 9)',
  },
  {
    name: '--eds-color-bg-accent-fill-emphasis-hover',
    palette: 'Accent (Moss)',
    usage: 'Primary hover (step 10)',
  },
  {
    name: '--eds-color-border-accent-strong',
    palette: 'Accent (Moss)',
    usage: 'Outlined button & focus border (step 8)',
  },
  {
    name: '--eds-color-text-accent-subtle',
    palette: 'Accent (Moss)',
    usage: 'Vibrant readable accent text (step 12)',
  },

  {
    name: '--eds-color-bg-success-fill-muted-default',
    palette: 'Semantic',
    usage: 'Success subtle surface',
  },
  {
    name: '--eds-color-bg-success-fill-emphasis-default',
    palette: 'Semantic',
    usage: 'Success strong fill / ink (step 9)',
  },
  {
    name: '--eds-color-bg-warning-fill-muted-default',
    palette: 'Semantic',
    usage: 'Warning subtle surface',
  },
  {
    name: '--eds-color-bg-warning-fill-emphasis-default',
    palette: 'Semantic',
    usage: 'Warning strong fill / ink (step 9)',
  },
  {
    name: '--eds-color-bg-danger-fill-muted-default',
    palette: 'Semantic',
    usage: 'Danger subtle surface',
  },
  {
    name: '--eds-color-bg-danger-fill-emphasis-default',
    palette: 'Semantic',
    usage: 'Danger CTA & icon ink (step 9)',
  },
  {
    name: '--eds-color-text-danger-subtle',
    palette: 'Semantic',
    usage: 'Validation error text (step 12)',
  },
  {
    name: '--eds-color-bg-info-fill-emphasis-default',
    palette: 'Semantic',
    usage: 'Info emphasis fill (step 9)',
  },

  { name: '--eds-color-border-focus', palette: 'Utility', usage: 'Keyboard focus ring' },
  { name: '--eds-color-bg-disabled', palette: 'Utility', usage: 'Disabled control surface' },
  { name: '--eds-color-text-disabled', palette: 'Utility', usage: 'Disabled text & icons' },
];

const SPACING_TOKENS = [
  '--eds-spacing-horizontal-4xs',
  '--eds-spacing-horizontal-3xs',
  '--eds-spacing-horizontal-2xs',
  '--eds-spacing-horizontal-xs',
  '--eds-spacing-horizontal-sm',
  '--eds-spacing-horizontal-md',
  '--eds-spacing-horizontal-lg',
  '--eds-spacing-horizontal-xl',
  '--eds-spacing-horizontal-2xl',
];

const RADIUS_TOKENS = [
  { name: '--eds-spacing-border-radius-none', label: 'none' },
  { name: '--eds-spacing-border-radius-rounded', label: 'rounded' },
  { name: '--eds-spacing-border-radius-pill', label: 'pill' },
];

function SwatchPanel({
  scheme,
  tokens,
  onCopy,
  copiedToken,
}: {
  scheme: 'light' | 'dark';
  tokens: TokenDef[];
  onCopy: (name: string) => void;
  copiedToken: string | null;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [computed, setComputed] = useState<Record<string, string>>({});

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !scheme) {
      return;
    }
    const styles = getComputedStyle(el);
    const map: Record<string, string> = {};
    for (const tok of tokens) {
      map[tok.name] = styles.getPropertyValue(tok.name).trim() || '—';
    }
    setComputed(map);
  }, [scheme, tokens]);

  return (
    <div
      ref={containerRef}
      data-color-scheme={scheme}
      style={{
        padding: '16px',
        borderRadius: '8px',
        border: '1px solid var(--doc-border-default)',
        backgroundColor: scheme === 'dark' ? '#0e1317' : '#f3f5f7',
        color: scheme === 'dark' ? '#f2f7fa' : '#1d1d1d',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px',
          fontSize: '0.78125rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
        }}
      >
        <span>{scheme} color scheme</span>
        <code style={{ fontSize: '0.72rem' }}>data-color-scheme="{scheme}"</code>
      </div>
      <div className="doc-swatch-grid">
        {tokens.map((tok) => (
          <button
            key={`${scheme}-${tok.name}`}
            type="button"
            className="doc-swatch-card"
            onClick={() => onCopy(tok.name)}
          >
            <div
              className="doc-swatch-card__chip"
              style={{ backgroundColor: `var(${tok.name})` }}
            />
            <div className="doc-swatch-card__meta">
              <span className="doc-swatch-card__name">
                {copiedToken === tok.name ? 'Copied var(...) ✓' : tok.name}
              </span>
              <span className="doc-swatch-card__val">
                {computed[tok.name] ?? ''} · {tok.usage}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function TokensExplorer() {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<'light' | 'dark' | 'side-by-side'>('side-by-side');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return COLOR_TOKENS;
    }
    return COLOR_TOKENS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.palette.toLowerCase().includes(q) ||
        t.usage.toLowerCase().includes(q),
    );
  }, [query]);

  const handleCopy = async (tokenName: string) => {
    const expr = `var(${tokenName})`;
    const ok = await copyText(expr);
    if (ok) {
      setCopiedToken(tokenName);
      setToast(`Copied ${expr}`);
      setTimeout(() => setCopiedToken((c) => (c === tokenName ? null : c)), 1500);
      setTimeout(() => setToast((t) => (t === `Copied ${expr}` ? null : t)), 2000);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="doc-callout doc-callout--warning">
        <strong>EDS v2 Token Step Rule:</strong> In <code>@equinor/eds-tokens@2.3.2</code>,{' '}
        <code>--eds-color-text-*-strong</code> resolves to <strong>step 13</strong> (near-black body
        text for light-surface contrast). For vibrant interactive brand colors (outlined/ghost
        buttons, icons, loaders, badges), use step 9 (
        <code>--eds-color-bg-*-fill-emphasis-default</code>) or step 12 (
        <code>--eds-color-text-*-subtle</code>).
      </div>

      <div
        className="doc-card"
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
        }}
      >
        <input
          type="search"
          aria-label="Filter EDS v2 tokens"
          className="doc-knob__input"
          style={{ width: '280px', maxWidth: '100%' }}
          placeholder="Filter tokens (accent, danger, border, neutral…)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <fieldset className="doc-segmented" style={{ margin: 0 }} aria-label="Theme comparison">
          {(['light', 'dark', 'side-by-side'] as const).map((m) => (
            <button
              key={m}
              type="button"
              className="doc-segmented__btn"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
            >
              {m === 'side-by-side' ? 'Side-by-Side' : m}
            </button>
          ))}
        </fieldset>
      </div>

      {mode === 'side-by-side' ? (
        <div className="doc-grid-2">
          <SwatchPanel
            scheme="light"
            tokens={filtered}
            onCopy={handleCopy}
            copiedToken={copiedToken}
          />
          <SwatchPanel
            scheme="dark"
            tokens={filtered}
            onCopy={handleCopy}
            copiedToken={copiedToken}
          />
        </div>
      ) : (
        <SwatchPanel
          scheme={mode}
          tokens={filtered}
          onCopy={handleCopy}
          copiedToken={copiedToken}
        />
      )}

      <section className="doc-grid-2">
        <div className="doc-card">
          <h3>Spacing Scale</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {SPACING_TOKENS.map((tok) => (
              <button
                key={tok}
                type="button"
                onClick={() => handleCopy(tok)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '6px 8px',
                  borderRadius: '4px',
                  border: '1px solid var(--doc-border-subtle)',
                  background: 'var(--doc-bg-stage)',
                  color: 'var(--doc-text-primary)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                <code
                  style={{ border: 0, background: 'transparent', padding: 0, fontSize: '0.72rem' }}
                >
                  {tok}
                </code>
                <span
                  style={{
                    height: '10px',
                    width: `var(${tok})`,
                    minWidth: '4px',
                    borderRadius: '2px',
                    backgroundColor: 'var(--doc-brand-moss)',
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="doc-card">
          <h3>Border Radius &amp; Elevation</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {RADIUS_TOKENS.map((r) => (
              <button
                key={r.name}
                type="button"
                onClick={() => handleCopy(r.name)}
                style={{
                  flex: '1 1 140px',
                  padding: '12px',
                  borderRadius: `var(${r.name})`,
                  border: '1.5px solid var(--doc-border-accent)',
                  backgroundColor: 'var(--doc-brand-moss-subtle-bg)',
                  color: 'var(--doc-text-accent)',
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                <span>{r.label}</span>
                <span
                  style={{
                    fontFamily: '"JetBrains Mono", ui-monospace, monospace',
                    fontSize: '0.66rem',
                    fontWeight: 400,
                    color: 'var(--doc-text-secondary)',
                    wordBreak: 'break-all',
                  }}
                >
                  {r.name}
                </span>
              </button>
            ))}
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '12px',
              marginTop: '8px',
            }}
          >
            {(['--eds-elevation-low', '--eds-elevation-high'] as const).map((el) => (
              <button
                key={el}
                type="button"
                onClick={() => handleCopy(el)}
                style={{
                  padding: '16px 12px',
                  borderRadius: '6px',
                  border: '1px solid var(--doc-border-subtle)',
                  backgroundColor: 'var(--doc-bg-surface)',
                  boxShadow: `var(${el})`,
                  color: 'var(--doc-text-primary)',
                  cursor: 'pointer',
                  fontFamily: 'monospace',
                  fontSize: '0.72rem',
                }}
              >
                {el}
              </button>
            ))}
          </div>
        </div>
      </section>

      {toast && (
        <div className="doc-toast" role="status" aria-live="polite">
          <span>✓</span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
