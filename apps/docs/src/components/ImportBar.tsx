import { useState } from 'react';
import { copyText } from '../utils/clipboard.js';
import { withBase } from '../utils/url.js';

interface ImportBarProps {
  webImport: string;
  reactImport?: string;
  bundleSrc: string;
  a2uiComponent?: string;
}

type ImportMode = 'lit' | 'react' | 'bundle';

export function ImportBar({ webImport, reactImport, bundleSrc, a2uiComponent }: ImportBarProps) {
  const [mode, setMode] = useState<ImportMode>('lit');
  const [copied, setCopied] = useState(false);

  const snippet =
    mode === 'lit'
      ? `import '${webImport}';`
      : mode === 'react' && reactImport
        ? reactImport
        : `<script type="module" src="${bundleSrc}"></script>`;

  const handleCopy = async () => {
    const ok = await copyText(snippet);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="doc-import-bar">
      <div className="doc-segmented" role="tablist" aria-label="Import style">
        <button
          type="button"
          role="tab"
          className="doc-segmented__btn"
          aria-selected={mode === 'lit'}
          onClick={() => setMode('lit')}
        >
          Lit
        </button>
        {reactImport && (
          <button
            type="button"
            role="tab"
            className="doc-segmented__btn"
            aria-selected={mode === 'react'}
            onClick={() => setMode('react')}
          >
            React
          </button>
        )}
        <button
          type="button"
          role="tab"
          className="doc-segmented__btn"
          aria-selected={mode === 'bundle'}
          onClick={() => setMode('bundle')}
        >
          CDN
        </button>
      </div>

      <div className="doc-import-bar__code">
        <code>{snippet}</code>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          type="button"
          className="doc-icon-btn"
          style={{ height: '26px', padding: '0 10px', fontSize: '0.75rem' }}
          onClick={handleCopy}
          aria-live="polite"
        >
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
        {a2uiComponent && (
          <a className="doc-pill doc-pill--accent" href={withBase('/packages/a2ui')}>
            A2UI: {a2uiComponent} →
          </a>
        )}
      </div>
    </div>
  );
}
