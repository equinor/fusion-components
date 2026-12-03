import { useState } from 'react';

type InstallMode = 'pnpm' | 'npm' | 'bundle';

const COMMANDS: Record<InstallMode, string> = {
  pnpm: 'pnpm add @equinor/fusion-components-web @equinor/fusion-components-react @equinor/eds-tokens',
  npm: 'npm install @equinor/fusion-components-web @equinor/fusion-components-react @equinor/eds-tokens',
  bundle: '<script type="module" src="/bundle/button.js"></script>',
};

export function QuickInstallBar() {
  const [mode, setMode] = useState<InstallMode>('pnpm');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(COMMANDS[mode]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="doc-install-bar">
      <div className="doc-install-bar__tabs">
        <div className="doc-segmented" role="tablist" aria-label="Install method">
          {(['pnpm', 'npm', 'bundle'] as InstallMode[]).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              className="doc-segmented__btn"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
            >
              {m === 'bundle' ? 'Zero-Compile HTML' : m}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="doc-icon-btn"
          style={{ height: '26px', padding: '0 10px', fontSize: '0.75rem' }}
          onClick={handleCopy}
          aria-live="polite"
        >
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <div className="doc-install-bar__cmd">
        <code>{COMMANDS[mode]}</code>
      </div>
    </div>
  );
}
