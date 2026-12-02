import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  A2uiSurface,
  Badge,
  Button,
  FUSION_A2UI_CATALOG_ID,
  type ProcessableMessage,
} from './index.js';

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean | undefined;
}

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function flushMicrotasks(ticks = 6): Promise<void> {
  for (let i = 0; i < ticks; i += 1) {
    await Promise.resolve();
  }
}

let activeUnmount: (() => void) | undefined;

afterEach(() => {
  activeUnmount?.();
  activeUnmount = undefined;
  document.body.innerHTML = '';
});

describe('Fusion React wrappers', () => {
  it('renders Button and forwards onFusionClick events', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onFusionClick = vi.fn();
    await act(async () => {
      root.render(
        <Button variant="primary" size="lg" onFusionClick={onFusionClick}>
          Launch
        </Button>,
      );
    });

    const el = container.querySelector('fusion-button');
    expect(el).not.toBeNull();
    await el?.updateComplete;
    expect(el?.getAttribute('variant')).toBe('primary');
    expect(el?.getAttribute('size')).toBe('lg');

    el?.shadowRoot?.querySelector('button')?.click();
    expect(onFusionClick).toHaveBeenCalledTimes(1);
    expect(onFusionClick.mock.calls[0]?.[0].detail.variant).toBe('primary');
  });

  it('renders Badge with EDS semantic tone and emphasis', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    await act(async () => {
      root.render(
        <Badge tone="info" emphasis="strong" size="sm">
          Beta
        </Badge>,
      );
    });

    const el = container.querySelector('fusion-badge');
    expect(el).not.toBeNull();
    await el?.updateComplete;
    expect(el?.getAttribute('tone')).toBe('info');
    expect(el?.getAttribute('emphasis')).toBe('strong');
    expect(el?.textContent).toBe('Beta');
  });

  it('renders A2uiSurface and forwards onAction events from nested Fusion buttons', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'react_surface',
          catalogId: FUSION_A2UI_CATALOG_ID,
          components: [
            { id: 'root', component: 'Column', children: ['action_btn'] },
            { id: 'action_label', component: 'Text', text: 'Run check' },
            {
              id: 'action_btn',
              component: 'Button',
              variant: 'primary',
              child: 'action_label',
              action: {
                event: {
                  name: 'run_check',
                },
              },
            },
          ],
        },
      },
    ];

    const onAction = vi.fn();
    await act(async () => {
      root.render(<A2uiSurface messages={messages} onAction={onAction} />);
    });

    const surfaceEl = container.querySelector('fusion-a2ui-surface');
    expect(surfaceEl).not.toBeNull();
    await surfaceEl?.updateComplete;
    await flushMicrotasks();

    const button = surfaceEl?.shadowRoot?.querySelector('fusion-button');
    expect(button).not.toBeNull();
    await button?.updateComplete;
    button?.shadowRoot?.querySelector('button')?.click();
    await flushMicrotasks();

    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onAction.mock.calls[0]?.[0].detail.name).toBe('run_check');
  });
});
