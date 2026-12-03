import { useEffect, useMemo, useRef, useState } from 'react';
import { SEARCH_INDEX } from '../data/navigation.js';
import { withBase } from '../utils/url.js';

export function SearchCommand() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerMovedRef = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return SEARCH_INDEX.filter((item) => !item.title.startsWith('<')).slice(0, 12);
    }
    const score = (entry: (typeof SEARCH_INDEX)[number]): number => {
      const title = entry.title.toLowerCase();
      const bareTitle = title.replace(/^<|>$/g, '');
      const isPage = !title.startsWith('<');
      if (bareTitle === q || bareTitle === `fwc-${q}`) return isPage ? 0 : 1;
      if (bareTitle.startsWith(q) || bareTitle.startsWith(`fwc-${q}`)) return isPage ? 2 : 3;
      if (title.includes(q)) return isPage ? 4 : 5;
      return isPage ? 6 : 7;
    };
    return SEARCH_INDEX.filter((item) => item.keywords.includes(q))
      .sort((a, b) => score(a) - score(b) || a.title.localeCompare(b.title))
      .slice(0, 16);
  }, [query]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((prev) => !prev);
      } else if (
        event.key === '/' &&
        !open &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLTextAreaElement) &&
        !(event.target as HTMLElement | null)?.isContentEditable
      ) {
        event.preventDefault();
        setOpen(true);
      } else if (event.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      pointerMovedRef.current = false;
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      setQuery('');
    }
  }, [open]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
    } else if (event.key === 'Enter' && results[activeIndex]) {
      window.location.href = withBase(results[activeIndex].href);
      setOpen(false);
    }
  };

  return (
    <>
      <button
        type="button"
        className="doc-search-trigger"
        aria-label="Search documentation"
        onClick={() => setOpen(true)}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
          className="doc-search-trigger__icon"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <span className="doc-search-trigger__text">Search components…</span>
        <kbd>⌘K</kbd>
      </button>

      {open && (
        <div
          className="doc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search Fusion Components"
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              setOpen(false);
            }
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setOpen(false);
            }
          }}
        >
          <div className="doc-modal">
            <input
              ref={inputRef}
              type="search"
              className="doc-modal__input"
              placeholder="Search components, <fwc-*> tags, or guides…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={handleKeyDown}
            />
            <div
              className="doc-modal__list"
              onPointerMove={() => {
                pointerMovedRef.current = true;
              }}
            >
              {results.length === 0 ? (
                <div
                  style={{ padding: '16px', fontSize: '0.875rem', color: 'var(--doc-text-muted)' }}
                >
                  No matching components or guides for “{query}”.
                </div>
              ) : (
                results.map((entry, idx) => (
                  <a
                    key={`${entry.href}-${entry.title}`}
                    href={withBase(entry.href)}
                    className="doc-modal__item"
                    data-active={idx === activeIndex ? 'true' : 'false'}
                    onMouseEnter={() => {
                      if (pointerMovedRef.current) {
                        setActiveIndex(idx);
                      }
                    }}
                    onClick={() => setOpen(false)}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600 }}>{entry.title}</div>
                      <div
                        style={{
                          fontSize: '0.78125rem',
                          color: 'var(--doc-text-muted)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {entry.subtitle}
                      </div>
                    </div>
                    <span className="doc-pill">{entry.category}</span>
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
