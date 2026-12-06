import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  A2uiSurface,
  createFusionCatalog,
  FUSION_A2UI_CATALOG_ID,
  fusionCatalog,
  type ProcessableMessage,
} from './index.js';
import * as surfaceEntry from './surface.js';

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

describe('A2uiSurface React wrapper', () => {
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

    const surfaceEl = container.querySelector('fwc-a2ui-surface');
    expect(surfaceEl).not.toBeNull();
    await surfaceEl?.updateComplete;
    await flushMicrotasks();

    const button = surfaceEl?.shadowRoot?.querySelector('fwc-button');
    expect(button).not.toBeNull();
    await button?.updateComplete;
    button?.shadowRoot?.querySelector('button')?.click();
    await flushMicrotasks();

    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onAction.mock.calls[0]?.[0].detail.name).toBe('run_check');
  });

  it('forwards onError events when an invalid A2UI payload is supplied', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onError = vi.fn();
    await act(async () => {
      root.render(
        <A2uiSurface
          messages={[
            {
              version: '1.0',
              createSurface: {
                surfaceId: 'broken_surface',
                catalogId: 'https://example.invalid/missing-catalog',
                components: [],
              },
            },
          ]}
          onError={onError}
        />,
      );
    });

    const surfaceEl = container.querySelector('fwc-a2ui-surface');
    expect(surfaceEl).not.toBeNull();
    await surfaceEl?.updateComplete;

    expect(onError).toHaveBeenCalledTimes(1);
  });

  it('re-exports Fusion catalog helpers from both root and ./surface entrypoints', () => {
    expect(surfaceEntry.A2uiSurface).toBe(A2uiSurface);
    expect(surfaceEntry.FUSION_A2UI_CATALOG_ID).toBe(FUSION_A2UI_CATALOG_ID);
    expect(surfaceEntry.fusionCatalog).toBe(fusionCatalog);
    expect(surfaceEntry.createFusionCatalog).toBe(createFusionCatalog);
    expect(createFusionCatalog().id).toBe(FUSION_A2UI_CATALOG_ID);
  });
});
