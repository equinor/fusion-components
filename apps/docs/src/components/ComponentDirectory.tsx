import { useMemo, useState } from 'react';
import { NAV_GROUPS } from '../data/navigation.js';
import { withBase } from '../utils/url.js';

const CATEGORIES = [
  'All',
  'Form Controls',
  'Display & Feedback',
  'Overlays & Lists',
  'Fusion Domain',
  'Dedicated Packages',
] as const;

function MiniPreview({ href }: { href: string }) {
  switch (href) {
    case '/components/button':
      return (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span
            style={{
              padding: '5px 12px',
              borderRadius: '4px',
              background: 'var(--doc-brand-moss)',
              color: 'var(--doc-text-on-accent)',
              fontSize: '0.72rem',
              fontWeight: 600,
            }}
          >
            Primary
          </span>
          <span
            style={{
              padding: '4px 11px',
              borderRadius: '4px',
              border: '1px solid var(--doc-border-accent)',
              color: 'var(--doc-text-accent)',
              fontSize: '0.72rem',
              fontWeight: 600,
            }}
          >
            Outlined
          </span>
        </div>
      );
    case '/components/icon-button':
      return (
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {['var(--doc-brand-moss)', '#207720', '#bc002a'].map((c) => (
            <span
              key={c}
              style={{
                width: '30px',
                height: '30px',
                borderRadius: '50%',
                border: `1.5px solid ${c}`,
                color: c,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700,
              }}
            >
              ●
            </span>
          ))}
        </div>
      );
    case '/components/selection-controls':
      return (
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <span
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '3px',
              background: 'var(--doc-brand-moss)',
              color: 'var(--doc-text-on-accent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.7rem',
              fontWeight: 700,
            }}
          >
            ✓
          </span>
          <span
            style={{
              width: '32px',
              height: '14px',
              borderRadius: '9999px',
              background: 'var(--doc-brand-moss-muted-bg)',
              position: 'relative',
              display: 'inline-block',
            }}
          >
            <span
              style={{
                position: 'absolute',
                right: '-2px',
                top: '-3px',
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                background: 'var(--doc-brand-moss)',
              }}
            />
          </span>
          <span
            style={{
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              border: '2px solid var(--doc-brand-moss)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--doc-brand-moss)',
              }}
            />
          </span>
        </div>
      );
    case '/components/text-inputs':
      return (
        <div style={{ width: '160px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '0.65rem', color: 'var(--doc-text-muted)' }}>Facility</span>
          <div
            style={{
              padding: '5px 8px',
              borderRadius: '4px 4px 0 0',
              background: 'var(--doc-bg-surface)',
              borderBottom: '2px solid var(--doc-brand-moss)',
              fontSize: '0.72rem',
              color: 'var(--doc-text-primary)',
            }}
          >
            Johan Sverdrup
          </div>
        </div>
      );
    case '/components/select':
      return (
        <div
          style={{
            width: '160px',
            borderRadius: '4px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            padding: '6px 10px',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
          }}
        >
          <span>Production</span>
          <span style={{ color: 'var(--doc-text-muted)' }}>▾</span>
        </div>
      );
    case '/components/segmented-control':
      return (
        <div
          style={{
            display: 'inline-flex',
            gap: '2px',
            padding: '3px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-subtle)',
            background: 'var(--doc-bg-subtle)',
            fontSize: '0.68rem',
          }}
        >
          <span
            style={{
              padding: '3px 9px',
              borderRadius: '4px',
              background: 'var(--doc-bg-surface)',
              color: 'var(--doc-text-accent)',
              fontWeight: 600,
              boxShadow: 'var(--doc-shadow-sm)',
            }}
          >
            Light
          </span>
          <span style={{ padding: '3px 9px', color: 'var(--doc-text-muted)' }}>Dark</span>
          <span style={{ padding: '3px 9px', color: 'var(--doc-text-muted)' }}>Auto</span>
        </div>
      );
    case '/components/slider':
      return (
        <div style={{ width: '164px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.64rem',
              color: 'var(--doc-text-secondary)',
            }}
          >
            <span>Opacity</span>
            <strong style={{ color: 'var(--doc-text-primary)' }}>65%</strong>
          </div>
          <div
            style={{
              position: 'relative',
              height: '4px',
              borderRadius: '9999px',
              background: 'var(--doc-border-default)',
            }}
          >
            <div
              style={{
                width: '65%',
                height: '100%',
                borderRadius: '9999px',
                background: 'var(--doc-brand-moss)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                left: '65%',
                top: '50%',
                width: '14px',
                height: '14px',
                transform: 'translate(-50%, -50%)',
                borderRadius: '50%',
                background: 'var(--doc-bg-surface)',
                border: '2px solid var(--doc-brand-moss)',
              }}
            />
          </div>
        </div>
      );
    case '/components/split-panel':
      return (
        <div
          style={{
            width: '160px',
            height: '58px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '42% 6px 1fr',
          }}
        >
          <div
            style={{
              background: 'var(--doc-bg-subtle)',
              padding: '6px',
              fontSize: '0.6rem',
              color: 'var(--doc-text-secondary)',
            }}
          >
            Start
          </div>
          <div
            style={{
              background: 'var(--doc-brand-moss-subtle-bg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                width: '2px',
                height: '20px',
                borderRadius: '9999px',
                background: 'var(--doc-brand-moss)',
              }}
            />
          </div>
          <div
            style={{
              padding: '6px',
              fontSize: '0.6rem',
              color: 'var(--doc-text-secondary)',
            }}
          >
            End
          </div>
        </div>
      );
    case '/components/typography':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', width: '150px' }}>
          <span
            style={{
              fontSize: '0.95rem',
              fontWeight: 600,
              color: 'var(--doc-text-primary)',
              lineHeight: 1.15,
            }}
          >
            Heading Aa
          </span>
          <span style={{ fontSize: '0.7rem', color: 'var(--doc-text-secondary)' }}>
            EDS v2 body copy
          </span>
          <span
            style={{
              fontSize: '0.58rem',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: 'var(--doc-text-accent)',
              fontWeight: 600,
            }}
          >
            OVERLINE
          </span>
        </div>
      );
    case '/components/banner':
      return (
        <div
          style={{
            width: '164px',
            padding: '6px 9px',
            borderRadius: '4px',
            background: '#d5eaf4',
            border: '1px solid #0084c4',
            color: '#004f75',
            fontSize: '0.68rem',
            fontWeight: 500,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '6px',
          }}
        >
          <span>ⓘ Sync completed</span>
          <span style={{ opacity: 0.7 }}>×</span>
        </div>
      );
    case '/components/card':
      return (
        <div
          style={{
            width: '154px',
            padding: '8px 10px',
            borderRadius: '4px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            boxShadow: 'var(--doc-shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--doc-text-primary)' }}>
            Asset Card
          </span>
          <span style={{ fontSize: '0.64rem', color: 'var(--doc-text-secondary)' }}>
            Header, content &amp; actions
          </span>
        </div>
      );
    case '/components/badge-chip':
      return (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span
            style={{
              padding: '3px 9px',
              borderRadius: '9999px',
              background: '#e6faec',
              color: '#206b2e',
              fontSize: '0.7rem',
              fontWeight: 600,
              border: '1px solid #4bb748',
            }}
          >
            Operational
          </span>
          <span
            style={{
              padding: '3px 9px',
              borderRadius: '9999px',
              border: '1px solid var(--doc-border-accent)',
              color: 'var(--doc-text-accent)',
              fontSize: '0.7rem',
              fontWeight: 600,
            }}
          >
            North Sea ×
          </span>
        </div>
      );
    case '/components/avatar':
      return (
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <span
            style={{
              position: 'relative',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              background: 'var(--doc-brand-moss)',
              color: 'var(--doc-text-on-accent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.78rem',
              fontWeight: 600,
            }}
          >
            JS
            <span
              style={{
                position: 'absolute',
                right: '-1px',
                top: '-1px',
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#207720',
                border: '2px solid var(--doc-bg-stage)',
              }}
            />
          </span>
          <span
            style={{
              width: '56px',
              height: '36px',
              borderRadius: '4px',
              background: 'linear-gradient(135deg, #206f77, #243746)',
            }}
          />
        </div>
      );
    case '/components/icon':
      return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 24px)', gap: '8px' }}>
          {['★', '⚙', '⌕', '✓', '⚡', '◉'].map((glyph) => (
            <span
              key={glyph}
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '4px',
                border: '1px solid var(--doc-border-subtle)',
                background: 'var(--doc-bg-surface)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.72rem',
                color: 'var(--doc-text-accent)',
              }}
            >
              {glyph}
            </span>
          ))}
        </div>
      );
    case '/components/progress':
      return (
        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
          <span
            style={{
              width: '22px',
              height: '22px',
              borderRadius: '50%',
              border: '3px solid var(--doc-border-subtle)',
              borderTopColor: 'var(--doc-brand-moss)',
            }}
          />
          <span style={{ color: '#ff1243', fontSize: '1.1rem', lineHeight: 1 }}>✦</span>
          <span
            style={{
              width: '56px',
              height: '10px',
              borderRadius: '4px',
              background: 'var(--doc-border-default)',
            }}
          />
        </div>
      );
    case '/components/utilities':
      return (
        <div
          style={{
            width: '150px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            alignItems: 'center',
          }}
        >
          <div style={{ width: '100%', height: '1px', background: 'var(--doc-border-default)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
            <span
              style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                border: '1.5px solid var(--doc-brand-moss)',
                background: 'var(--doc-brand-moss-subtle-bg)',
              }}
            />
            <span
              style={{
                flex: 1,
                height: '2px',
                borderRadius: '1px',
                background: 'var(--doc-brand-moss)',
                opacity: 0.45,
              }}
            />
            <span
              style={{
                fontSize: '0.62rem',
                fontFamily: 'monospace',
                color: 'var(--doc-text-muted)',
              }}
            >
              100%
            </span>
          </div>
          <div style={{ width: '100%', height: '1px', background: 'var(--doc-border-default)' }} />
        </div>
      );
    case '/components/empty-state':
      return (
        <div
          style={{
            width: '158px',
            padding: '8px 10px',
            borderRadius: '6px',
            border: '1px dashed var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <span
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: 'var(--doc-brand-moss-subtle-bg)',
              color: 'var(--doc-text-accent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.65rem',
            }}
          >
            ⌕
          </span>
          <span style={{ fontSize: '0.66rem', fontWeight: 600, color: 'var(--doc-text-primary)' }}>
            No matching results
          </span>
          <span
            style={{
              padding: '2px 7px',
              borderRadius: '3px',
              border: '1px solid var(--doc-border-accent)',
              color: 'var(--doc-text-accent)',
              fontSize: '0.58rem',
              fontWeight: 600,
            }}
          >
            Reset filters
          </span>
        </div>
      );
    case '/components/image-compare':
      return (
        <div
          style={{
            width: '158px',
            height: '58px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            position: 'relative',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
          }}
        >
          <div style={{ background: 'linear-gradient(135deg, #243746, #3e5b6e)' }} />
          <div style={{ background: 'linear-gradient(135deg, #007079, #3ea8a8)' }} />
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: '50%',
              width: '2px',
              background: '#fff',
              transform: 'translateX(-50%)',
            }}
          />
          <span
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: '#fff',
              border: '2px solid var(--doc-brand-moss)',
              color: 'var(--doc-brand-moss)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.56rem',
              fontWeight: 700,
            }}
          >
            ⇄
          </span>
        </div>
      );
    case '/components/list':
      return (
        <div
          style={{
            width: '156px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            overflow: 'hidden',
          }}
        >
          {['Overview', 'Assets', 'Permissions'].map((row, idx) => (
            <div
              key={row}
              style={{
                padding: '4px 8px',
                fontSize: '0.66rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: idx === 1 ? 'var(--doc-brand-moss-subtle-bg)' : 'transparent',
                color: idx === 1 ? 'var(--doc-text-accent)' : 'var(--doc-text-secondary)',
                fontWeight: idx === 1 ? 600 : 400,
                borderTop: idx > 0 ? '1px solid var(--doc-border-subtle)' : 'none',
              }}
            >
              <span>{row}</span>
              <span style={{ opacity: 0.6 }}>{idx === 1 ? '✓' : '›'}</span>
            </div>
          ))}
        </div>
      );
    case '/components/overlays':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <span
            style={{
              padding: '3px 9px',
              borderRadius: '4px',
              border: '1px solid var(--doc-border-accent)',
              background: 'var(--doc-bg-surface)',
              color: 'var(--doc-text-accent)',
              fontSize: '0.66rem',
              fontWeight: 600,
            }}
          >
            Actions ▾
          </span>
          <div
            style={{
              padding: '5px 9px',
              borderRadius: '6px',
              border: '1px solid var(--doc-border-default)',
              background: 'var(--doc-bg-surface)',
              boxShadow: 'var(--doc-shadow-sm)',
              fontSize: '0.64rem',
              color: 'var(--doc-text-secondary)',
              display: 'flex',
              gap: '8px',
            }}
          >
            <span>Edit</span>
            <span style={{ color: 'var(--doc-border-default)' }}>·</span>
            <span>Share</span>
            <span style={{ color: 'var(--doc-border-default)' }}>·</span>
            <span style={{ color: '#bc002a' }}>Delete</span>
          </div>
        </div>
      );
    case '/components/tooltip':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>
          <span
            style={{
              padding: '3px 8px',
              borderRadius: '4px',
              background: 'var(--doc-text-primary)',
              color: 'var(--doc-bg-surface)',
              fontSize: '0.62rem',
              fontWeight: 600,
            }}
          >
            Deploy to prod
          </span>
          <span
            style={{
              padding: '3px 10px',
              borderRadius: '4px',
              border: '1px solid var(--doc-border-accent)',
              color: 'var(--doc-text-accent)',
              fontSize: '0.66rem',
              fontWeight: 600,
            }}
          >
            Hover me
          </span>
        </div>
      );
    case '/components/dialog':
      return (
        <div
          style={{
            width: '154px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            boxShadow: 'var(--doc-shadow-sm)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              padding: '5px 8px',
              borderBottom: '1px solid var(--doc-border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontSize: '0.66rem',
              fontWeight: 600,
              color: 'var(--doc-text-primary)',
            }}
          >
            <span>Publish plan</span>
            <span style={{ color: 'var(--doc-text-muted)' }}>✕</span>
          </div>
          <div
            style={{
              padding: '6px 8px',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '5px',
            }}
          >
            <span
              style={{
                padding: '2px 7px',
                borderRadius: '3px',
                border: '1px solid var(--doc-border-default)',
                fontSize: '0.6rem',
                color: 'var(--doc-text-secondary)',
              }}
            >
              Cancel
            </span>
            <span
              style={{
                padding: '2px 7px',
                borderRadius: '3px',
                background: 'var(--doc-brand-moss)',
                color: 'var(--doc-text-on-accent)',
                fontSize: '0.6rem',
                fontWeight: 600,
              }}
            >
              Confirm
            </span>
          </div>
        </div>
      );
    case '/components/side-sheet':
      return (
        <div
          style={{
            width: '154px',
            height: '58px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'rgba(0, 0, 0, 0.14)',
            overflow: 'hidden',
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          <div
            style={{
              width: '104px',
              height: '100%',
              background: 'var(--doc-bg-surface)',
              borderLeft: '2px solid var(--doc-brand-moss)',
              padding: '6px 7px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.64rem',
                fontWeight: 600,
                color: 'var(--doc-text-primary)',
              }}
            >
              <span>Inspector</span>
              <span style={{ color: 'var(--doc-text-muted)' }}>✕</span>
            </div>
            <div
              style={{
                height: '5px',
                width: '78%',
                borderRadius: '2px',
                background: 'var(--doc-border-subtle)',
              }}
            />
            <div
              style={{
                height: '5px',
                width: '56%',
                borderRadius: '2px',
                background: 'var(--doc-border-subtle)',
              }}
            />
          </div>
        </div>
      );
    case '/components/tabs':
      return (
        <div
          style={{
            width: '158px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid var(--doc-border-subtle)',
              fontSize: '0.62rem',
            }}
          >
            <span
              style={{
                padding: '5px 8px',
                fontWeight: 600,
                color: 'var(--doc-text-accent)',
                borderBottom: '2px solid var(--doc-brand-moss)',
              }}
            >
              Overview
            </span>
            <span style={{ padding: '5px 8px', color: 'var(--doc-text-muted)' }}>Details</span>
            <span
              style={{
                padding: '5px 8px',
                marginLeft: 'auto',
                color: 'var(--doc-text-muted)',
              }}
            >
              ⚙
            </span>
          </div>
          <div style={{ padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div
              style={{
                height: '5px',
                width: '82%',
                borderRadius: '2px',
                background: 'var(--doc-border-subtle)',
              }}
            />
            <div
              style={{
                height: '5px',
                width: '58%',
                borderRadius: '2px',
                background: 'var(--doc-border-subtle)',
              }}
            />
          </div>
        </div>
      );
    case '/components/stepper':
      return (
        <div
          style={{
            width: '158px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}
        >
          <span
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              border: '1.5px solid #4bb748',
              background: 'rgba(75, 183, 72, 0.14)',
              color: '#207720',
              fontSize: '0.62rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            ✓
          </span>
          <span style={{ flex: 1, height: '2px', background: '#4bb748' }} />
          <span
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: 'var(--doc-brand-moss)',
              color: 'var(--doc-text-on-accent)',
              fontSize: '0.62rem',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            2
          </span>
          <span style={{ flex: 1, height: '2px', background: 'var(--doc-border-default)' }} />
          <span
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              border: '1.5px solid var(--doc-border-default)',
              color: 'var(--doc-text-muted)',
              fontSize: '0.62rem',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            3
          </span>
        </div>
      );
    case '/components/context-selector':
      return (
        <div
          style={{
            width: '166px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-accent)',
            background: 'var(--doc-bg-surface)',
            padding: '5px 8px',
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
          }}
        >
          <span
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '4px',
              background: 'var(--doc-brand-moss-subtle-bg)',
              color: 'var(--doc-text-accent)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.68rem',
              fontWeight: 700,
              flex: '0 0 auto',
            }}
          >
            ≡
          </span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: '0.66rem',
                fontWeight: 600,
                color: 'var(--doc-text-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              Johan Sverdrup
            </div>
            <div style={{ fontSize: '0.58rem', color: 'var(--doc-text-muted)' }}>
              PDP Subsea · Stavanger
            </div>
          </div>
          <span style={{ fontSize: '0.66rem', color: 'var(--doc-text-accent)' }}>✕</span>
        </div>
      );
    case '/components/filter':
      return (
        <div
          style={{
            width: '166px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            padding: '6px 8px',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            <span
              style={{
                flex: 1,
                padding: '2px 5px',
                borderRadius: '3px',
                border: '1px solid var(--doc-border-subtle)',
                fontSize: '0.58rem',
                color: 'var(--doc-text-muted)',
              }}
            >
              ⌕ Search...
            </span>
            <span
              style={{
                padding: '2px 5px',
                borderRadius: '9999px',
                border: '1px solid var(--doc-border-accent)',
                color: 'var(--doc-text-accent)',
                fontSize: '0.56rem',
                fontWeight: 600,
              }}
            >
              Active ×
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '8px',
              fontSize: '0.58rem',
              color: 'var(--doc-text-secondary)',
            }}
          >
            <span>☑ Active (3)</span>
            <span>☐ Planned (2)</span>
          </div>
        </div>
      );
    case '/components/table':
      return (
        <div
          style={{
            width: '166px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            overflow: 'hidden',
            fontSize: '0.58rem',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.3fr 0.9fr 0.7fr',
              padding: '4px 6px',
              background: 'var(--doc-bg-subtle)',
              borderBottom: '1px solid var(--doc-border-default)',
              fontWeight: 700,
              color: 'var(--doc-text-primary)',
            }}
          >
            <span style={{ color: 'var(--doc-text-accent)' }}>Asset ↑</span>
            <span>Status</span>
            <span style={{ textAlign: 'right' }}>kboe/d</span>
          </div>
          {[
            { name: 'Sverdrup', status: 'Active', output: '755', striped: false },
            { name: 'Troll A', status: 'Active', output: '420', striped: true },
            { name: 'Snorre B', status: 'Maint.', output: '185', striped: false },
          ].map((row) => (
            <div
              key={row.name}
              style={{
                display: 'grid',
                gridTemplateColumns: '1.3fr 0.9fr 0.7fr',
                padding: '3px 6px',
                background: row.striped ? 'var(--doc-bg-subtle)' : 'transparent',
                borderBottom: '1px solid var(--doc-border-subtle)',
                color: 'var(--doc-text-secondary)',
              }}
            >
              <span style={{ fontWeight: 500, color: 'var(--doc-text-primary)' }}>{row.name}</span>
              <span>{row.status}</span>
              <span style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>
                {row.output}
              </span>
            </div>
          ))}
        </div>
      );
    case '/components/layout-page':
      return (
        <div
          style={{
            width: '154px',
            height: '58px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              height: '13px',
              background: 'var(--doc-brand-moss)',
              display: 'flex',
              alignItems: 'center',
              padding: '0 6px',
              gap: '3px',
            }}
          >
            <span
              style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#fff' }}
            />
            <span
              style={{
                width: '24px',
                height: '3px',
                borderRadius: '2px',
                background: 'rgba(255,255,255,0.75)',
              }}
            />
          </div>
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '38px 1fr' }}>
            <div
              style={{
                borderRight: '1px solid var(--doc-border-subtle)',
                background: 'var(--doc-bg-subtle)',
              }}
            />
            <div style={{ padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span
                style={{
                  width: '65%',
                  height: '5px',
                  borderRadius: '2px',
                  background: 'var(--doc-border-default)',
                }}
              />
              <span
                style={{
                  width: '90%',
                  height: '4px',
                  borderRadius: '2px',
                  background: 'var(--doc-border-subtle)',
                }}
              />
            </div>
          </div>
        </div>
      );
    case '/components/dates':
      return (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 10px',
            borderRadius: '6px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            fontFamily: 'monospace',
            fontSize: '0.68rem',
            color: 'var(--doc-text-primary)',
          }}
        >
          <span style={{ color: 'var(--doc-text-accent)', fontWeight: 700 }}>14 Oct</span>
          <span style={{ color: 'var(--doc-text-muted)' }}>→</span>
          <span>28 Oct</span>
          <span
            style={{
              padding: '1px 5px',
              borderRadius: '9999px',
              background: 'var(--doc-brand-moss-subtle-bg)',
              color: 'var(--doc-text-accent)',
              fontSize: '0.62rem',
            }}
          >
            14d
          </span>
        </div>
      );
    case '/components/people':
      return (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '5px 10px',
            borderRadius: '9999px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            fontSize: '0.72rem',
          }}
        >
          <span
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              background: '#eb0037',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.62rem',
              fontWeight: 700,
            }}
          >
            AL
          </span>
          <span>Ada Lovelace</span>
          <span style={{ color: 'var(--doc-text-muted)' }}>×</span>
        </div>
      );
    case '/packages/markdown':
      return (
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '170px' }}
        >
          <div
            style={{
              padding: '6px',
              borderRadius: '4px',
              border: '1px solid var(--doc-border-default)',
              background: 'var(--doc-bg-surface)',
              fontSize: '0.62rem',
              fontFamily: 'monospace',
            }}
          >
            # Docs
            <br />
            **Bold**
          </div>
          <div
            style={{
              padding: '6px',
              borderRadius: '4px',
              border: '1px solid var(--doc-border-accent)',
              background: 'var(--doc-bg-surface)',
              fontSize: '0.65rem',
            }}
          >
            <strong>Docs</strong>
            <div style={{ color: 'var(--doc-text-muted)' }}>Bold</div>
          </div>
        </div>
      );
    case '/packages/a2ui':
      return (
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '176px' }}
        >
          <div
            style={{
              padding: '6px',
              borderRadius: '4px',
              background: 'var(--doc-bg-code)',
              color: '#8cd2da',
              fontSize: '0.62rem',
              fontFamily: 'monospace',
            }}
          >
            {'{"A2UI":"1.0"}'}
          </div>
          <div
            style={{
              padding: '6px',
              borderRadius: '4px',
              border: '1px solid var(--doc-border-accent)',
              background: 'var(--doc-bg-surface)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span
              style={{
                padding: '2px 8px',
                borderRadius: '3px',
                background: 'var(--doc-brand-moss)',
                color: 'var(--doc-text-on-accent)',
                fontSize: '0.62rem',
                fontWeight: 600,
              }}
            >
              Approve
            </span>
          </div>
        </div>
      );
    default:
      return (
        <div
          style={{
            width: '140px',
            padding: '8px 10px',
            borderRadius: '4px',
            border: '1px solid var(--doc-border-default)',
            background: 'var(--doc-bg-surface)',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <span
            style={{
              height: '6px',
              width: '70%',
              borderRadius: '3px',
              background: 'var(--doc-brand-moss)',
            }}
          />
          <span
            style={{
              height: '5px',
              width: '92%',
              borderRadius: '3px',
              background: 'var(--doc-border-default)',
            }}
          />
        </div>
      );
  }
}

export function ComponentDirectory() {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const allItems = useMemo(
    () =>
      NAV_GROUPS.filter((g) => g.title !== 'Getting Started').flatMap((g) =>
        g.items.map((item) => ({ ...item, groupTitle: g.title })),
      ),
    [],
  );

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: allItems.length };
    for (const item of allItems) {
      map[item.groupTitle] = (map[item.groupTitle] ?? 0) + 1;
    }
    return map;
  }, [allItems]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      const catOk = category === 'All' || item.groupTitle === category;
      if (!catOk) {
        return false;
      }
      if (!q) {
        return true;
      }
      const blob = [item.label, item.description, item.groupTitle, ...(item.tags ?? [])]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }, [allItems, category, query]);

  return (
    <section id="directory" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
        <input
          type="search"
          aria-label="Filter component directory"
          className="doc-knob__input"
          style={{ width: '240px', maxWidth: '100%' }}
          placeholder="Filter modules & <fwc-*> tags…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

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
            {cat} ({counts[cat] ?? 0})
          </button>
        ))}
      </div>

      <div className="doc-grid-3">
        {items.map((item) => (
          <a key={item.href} href={withBase(item.href)} className="doc-card">
            <div className="doc-dir-card__preview" aria-hidden="true">
              <MiniPreview href={item.href} />
            </div>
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
                  flexWrap: 'nowrap',
                  alignItems: 'center',
                  gap: '4px',
                  marginTop: 'auto',
                  paddingTop: '6px',
                  overflow: 'hidden',
                }}
              >
                {item.tags.slice(0, 2).map((tag) => (
                  <code
                    key={tag}
                    style={{
                      fontSize: '0.7rem',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      minWidth: 0,
                    }}
                  >
                    &lt;{tag}&gt;
                  </code>
                ))}
                {item.tags.length > 2 && (
                  <span className="doc-pill" style={{ flexShrink: 0 }}>
                    +{item.tags.length - 2}
                  </span>
                )}
              </div>
            )}
          </a>
        ))}
      </div>
    </section>
  );
}
