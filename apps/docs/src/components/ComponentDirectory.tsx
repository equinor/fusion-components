import { useMemo, useState } from 'react';
import { NAV_GROUPS } from '../data/navigation.js';

const CATEGORIES = [
  'All',
  'Form Controls',
  'Display & Feedback',
  'Overlays & Lists',
  'Fusion Domain',
  'Dedicated Packages',
] as const;

export function ComponentDirectory() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const items = useMemo(() => {
    const all = NAV_GROUPS.filter((g) => g.title !== 'Getting Started').flatMap((g) =>
      g.items.map((item) => ({ ...item, groupTitle: g.title })),
    );
    if (category === 'All') {
      return all;
    }
    return all.filter((item) => item.groupTitle === category);
  }, [category]);

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
          Component Directory
        </h2>
        <div className="doc-segmented" role="tablist" aria-label="Filter components by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              className="doc-segmented__btn"
              aria-selected={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="doc-grid-3">
        {items.map((item) => (
          <a key={item.href} href={item.href} className="doc-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <h3>{item.label}</h3>
              {item.badge && <span className="doc-pill doc-pill--accent">{item.badge}</span>}
            </div>
            <p>{item.description}</p>
            {item.tags && item.tags.length > 0 && (
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '4px',
                  marginTop: 'auto',
                  paddingTop: '4px',
                }}
              >
                {item.tags.slice(0, 3).map((tag) => (
                  <code key={tag} style={{ fontSize: '0.72rem' }}>
                    &lt;{tag}&gt;
                  </code>
                ))}
                {item.tags.length > 3 && (
                  <span className="doc-pill">+{item.tags.length - 3} more</span>
                )}
              </div>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
