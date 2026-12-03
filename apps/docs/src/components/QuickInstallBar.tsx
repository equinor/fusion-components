import { useState } from 'react';

type InstallMode = 'web' | 'react' | 'bundle';

const COMMANDS: Record<InstallMode, string> = {
  web: 'pnpm add @equinor/fusion-components-web @equinor/eds-tokens',
  react: 'pnpm add @equinor/fusion-components-react @equinor/eds-tokens',
  bundle:
    '<link rel="stylesheet" href="/bundle/tokens.css" />\n<script type="module" src="/bundle/button.js"></script>',
};

function copyTextFallback(text: string): boolean {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

export function QuickInstallBar() {
  const [mode, setMode] = useState<InstallMode>('web');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(COMMANDS[mode]);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      ok = copyTextFallback(COMMANDS[mode]);
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="doc-install-bar">
      <div className="doc-install-bar__tabs">
        <div className="doc-segmented" role="tablist" aria-label="Install method">
          {(['web', 'react', 'bundle'] as InstallMode[]).map((m) => (
            <button
              key={m}
              type="button"
              role="tab"
              className="doc-segmented__btn"
              aria-selected={mode === m}
              onClick={() => setMode(m)}
            >
              {m === 'web' ? 'Web (pnpm)' : m === 'react' ? 'React (pnpm)' : 'Zero-Compile HTML'}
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
