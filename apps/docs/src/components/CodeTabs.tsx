import { type ReactNode, useMemo, useState } from 'react';

export interface CodeTab {
  id: string;
  label: string;
  code: string;
  language?: 'html' | 'tsx' | 'json' | 'bash';
}

interface CodeTabsProps {
  tabs: CodeTab[];
  standalone?: boolean;
}

const TOKEN_PATTERNS: Record<NonNullable<CodeTab['language']>, RegExp> = {
  json: /("(?:[^"\\]|\\.)*"\s*:)|("(?:[^"\\]|\\.)*")|\b(true|false|null)\b|\b(\d+(?:\.\d+)?)\b/g,
  bash: /(#[^\n]*)|\b(pnpm|npm|add|install|build|dev)\b|('[^']*'|"[^"]*")/g,
  html: /(<!--[\s\S]*?-->|\/\/[^\n]*)|(<\/?[a-zA-Z][\w-]*)|(\s[a-zA-Z][\w-]*(?==))|("[^"\n]*"|'[^'\n]*')|\b(import|from|export|const|let|return|function|type|true|false)\b/g,
  tsx: /(\/\/[^\n]*)|(<\/?[a-zA-Z][\w-]*)|(\s[a-zA-Z][\w-]*(?==))|("[^"\n]*"|'[^'\n]*')|\b(import|from|export|const|let|return|function|type|true|false)\b/g,
};

function tokenizeToNodes(code: string, language: CodeTab['language'] = 'html'): ReactNode[] {
  const regex = new RegExp(TOKEN_PATTERNS[language].source, 'g');
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;

  for (const match of code.matchAll(regex)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      nodes.push(code.slice(lastIndex, idx));
    }
    const full = match[0];
    let cls = '';
    if (language === 'json') {
      cls = match[1]
        ? 'tok-attr'
        : match[2]
          ? 'tok-string'
          : match[3]
            ? 'tok-keyword'
            : 'tok-number';
    } else if (language === 'bash') {
      cls = match[1] ? 'tok-comment' : match[2] ? 'tok-keyword' : 'tok-string';
    } else {
      cls = match[1]
        ? 'tok-comment'
        : match[2]
          ? 'tok-tag'
          : match[3]
            ? 'tok-attr'
            : match[4]
              ? 'tok-string'
              : 'tok-keyword';
    }
    nodes.push(
      <span key={key++} className={cls}>
        {full}
      </span>,
    );
    lastIndex = idx + full.length;
  }

  if (lastIndex < code.length) {
    nodes.push(code.slice(lastIndex));
  }
  return nodes;
}

export function CodeTabs({ tabs, standalone = false }: CodeTabsProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? '');
  const [copied, setCopied] = useState(false);

  const currentTab = useMemo(
    () => tabs.find((t) => t.id === activeId) ?? tabs[0],
    [tabs, activeId],
  );

  const highlightedNodes = useMemo(
    () => (currentTab ? tokenizeToNodes(currentTab.code, currentTab.language) : []),
    [currentTab],
  );

  const handleCopy = async () => {
    if (!currentTab) {
      return;
    }
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(currentTab.code);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = currentTab.code;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        textarea.remove();
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  if (!currentTab) {
    return null;
  }

  return (
    <div className={`doc-code-panel ${standalone ? 'doc-code-panel--standalone' : ''}`}>
      <div className="doc-code-panel__head">
        <div className="doc-code-panel__tabs" role="tablist">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              className="doc-code-tab"
              aria-selected={tab.id === currentTab.id}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button type="button" className="doc-copy-btn" onClick={handleCopy} aria-live="polite">
          {copied ? 'Copied ✓' : 'Copy'}
        </button>
      </div>
      <pre className="doc-code-panel__pre">
        <code>{highlightedNodes}</code>
      </pre>
    </div>
  );
}
