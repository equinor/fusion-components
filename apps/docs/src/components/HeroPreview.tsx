import { Badge, Button, Checkbox, Chip, FormField, Switch } from '@equinor/fusion-components-react';
import { useState } from 'react';

export function HeroPreview() {
  const [status, setStatus] = useState<'Operational' | 'Deploying'>('Operational');
  const [autoSync, setAutoSync] = useState(true);
  const [strictTokens, setStrictTokens] = useState(true);

  return (
    <div className="doc-hero__preview">
      <div className="doc-hero__preview-head">
        <span>Live EDS v2 Primitives</span>
        <Badge tone={status === 'Operational' ? 'success' : 'info'} emphasis="subtle" size="sm">
          {status}
        </Badge>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
        <Button
          variant="primary"
          size="sm"
          onFusionClick={() =>
            setStatus((prev) => (prev === 'Operational' ? 'Deploying' : 'Operational'))
          }
        >
          {status === 'Operational' ? 'Trigger deploy' : 'Mark ready'}
        </Button>
        <Button variant="outlined" size="sm" onFusionClick={() => setStatus('Operational')}>
          Reset
        </Button>
        <Chip value="EDS v2" variant="filled" color="primary" size="small" />
      </div>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '16px',
          paddingTop: '10px',
          borderTop: '1px solid var(--doc-border-subtle)',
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
  );
}
