import {
  Badge,
  Button,
  Checkbox,
  Chip,
  CircularProgress,
  FormField,
  PersonAvatar,
  PersonProvider,
  Switch,
} from '@equinor/fusion-components-react';
import { createMockPersonResolver, MOCK_PEOPLE } from '@equinor/fusion-components-web/person/mock';
import { useMemo, useState } from 'react';

const INITIAL_TAGS = ['EDS v2', 'Lit 3', 'Zero MWC'];

export function HeroPreview() {
  const [status, setStatus] = useState<'Operational' | 'Deploying' | 'Deployed'>('Operational');
  const [autoSync, setAutoSync] = useState(true);
  const [strictTokens, setStrictTokens] = useState(true);
  const [ownerIdx, setOwnerIdx] = useState(0);
  const [tags, setTags] = useState<string[]>(INITIAL_TAGS);
  const [cardTheme, setCardTheme] = useState<'inherit' | 'light' | 'dark'>('inherit');

  const resolver = useMemo(() => createMockPersonResolver({ delayMs: 0 }), []);
  const owner = MOCK_PEOPLE[ownerIdx] ?? MOCK_PEOPLE[0];

  const handleDeploy = () => {
    if (status === 'Deploying') {
      return;
    }
    setStatus('Deploying');
    setTimeout(() => {
      setStatus('Deployed');
    }, 650);
  };

  const handleReset = () => {
    setStatus('Operational');
    setTags(INITIAL_TAGS);
    setOwnerIdx(0);
    setAutoSync(true);
    setStrictTokens(true);
  };

  return (
    <PersonProvider resolver={resolver}>
      <div
        className="doc-hero-card"
        data-color-scheme={cardTheme === 'inherit' ? undefined : cardTheme}
        style={
          cardTheme === 'dark'
            ? { backgroundColor: '#171e24', color: '#f2f7fa' }
            : cardTheme === 'light'
              ? { backgroundColor: '#ffffff', color: '#1d1d1d' }
              : undefined
        }
      >
        <div className="doc-hero-card__head">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
            <PersonAvatar azureId={owner.azureId} dataSource={owner} size="small" trigger="none" />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  lineHeight: 1.25,
                  whiteSpace: 'nowrap',
                }}
              >
                Johan Sverdrup
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--doc-text-muted)' }}>
                Phase 2 · {owner.name}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Badge tone={status === 'Deploying' ? 'info' : 'success'} emphasis="subtle" size="sm">
              {status}
            </Badge>
            <button
              type="button"
              className="doc-segmented__btn"
              title="Toggle mini-card theme"
              aria-label="Toggle mini-card theme"
              onClick={() => setCardTheme((cur) => (cur === 'dark' ? 'light' : 'dark'))}
            >
              {cardTheme === 'dark' ? '☀' : '☾'}
            </button>
          </div>
        </div>

        <div className="doc-hero-card__body">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            {status === 'Deploying' && <CircularProgress size="x-small" color="primary" />}
            {tags.map((tag) => (
              <Chip
                key={tag}
                value={tag}
                variant="outlined"
                color="primary"
                size="small"
                removable
                onFusionRemove={() => setTags((prev) => prev.filter((t) => t !== tag))}
              />
            ))}
            <button
              type="button"
              className="doc-preset-chip"
              onClick={() => setOwnerIdx((idx) => (idx + 1) % 3)}
            >
              Swap owner
            </button>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '16px',
              fontSize: '0.84375rem',
            }}
          >
            <FormField label="Auto-sync">
              <Switch
                selected={autoSync}
                onFusionChange={(e) => setAutoSync(Boolean(e.detail?.selected))}
              />
            </FormField>
            <FormField label="Strict tokens">
              <Checkbox
                checked={strictTokens}
                onFusionChange={(e) => setStrictTokens(Boolean(e.detail?.checked))}
              />
            </FormField>
          </div>
        </div>

        <div className="doc-hero-card__foot">
          <span>
            100% live <code>&lt;fwc-*&gt;</code> · EDS v2.3.2
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Button variant="outlined" size="sm" onFusionClick={handleReset}>
              Reset
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={status === 'Deploying'}
              onFusionClick={handleDeploy}
            >
              {status === 'Deploying'
                ? 'Deploying…'
                : status === 'Deployed'
                  ? 'Deployed ✓'
                  : 'Trigger deploy'}
            </Button>
          </div>
        </div>
      </div>
    </PersonProvider>
  );
}
