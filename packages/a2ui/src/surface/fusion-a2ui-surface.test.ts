import type { ActionPayload, ProcessableMessage } from '@a2ui/web_core';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FUSION_A2UI_CATALOG_ID } from '../catalog/index.js';
import { FUSION_A2UI_SURFACE_TAG, type FusionA2uiSurface } from './index.js';

async function flushMicrotasks(ticks = 6): Promise<void> {
  for (let i = 0; i < ticks; i += 1) {
    await Promise.resolve();
  }
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('FusionA2uiSurface', () => {
  it('renders Fusion Badge and Button from A2UI v1.0 messages and dispatches actions', async () => {
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'demo-surface',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            status: 'Operational',
            release: 'v1.0.0',
          },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['status_badge', 'cta_button'],
            },
            {
              id: 'status_badge',
              component: 'Badge',
              text: { '@path': '/status' },
              tone: 'success',
              emphasis: 'strong',
            },
            {
              id: 'cta_label',
              component: 'Text',
              text: 'Approve release',
            },
            {
              id: 'cta_button',
              component: 'Button',
              variant: 'primary',
              child: 'cta_label',
              action: {
                event: {
                  name: 'approve_release',
                  context: {
                    release: { '@path': '/release' },
                  },
                },
              },
            },
          ],
        },
      },
    ];

    const surfaceEl = document.createElement(FUSION_A2UI_SURFACE_TAG) as FusionA2uiSurface;
    surfaceEl.messages = messages;
    document.body.append(surfaceEl);

    await surfaceEl.updateComplete;
    await flushMicrotasks();

    const innerSurface = surfaceEl.shadowRoot?.querySelector('a2ui-surface');
    expect(innerSurface).not.toBeNull();

    const badge = surfaceEl.shadowRoot?.querySelector('fusion-badge');
    expect(badge).not.toBeNull();
    expect(badge?.getAttribute('tone')).toBe('success');
    expect(badge?.getAttribute('emphasis')).toBe('strong');
    expect(badge?.textContent?.trim()).toBe('Operational');

    const button = surfaceEl.shadowRoot?.querySelector('fusion-button');
    expect(button).not.toBeNull();
    expect(button?.getAttribute('variant')).toBe('primary');

    const onAction = vi.fn();
    surfaceEl.addEventListener('fusion-a2ui-action', (event) => {
      onAction((event as CustomEvent<ActionPayload>).detail);
    });

    await button?.updateComplete;
    button?.shadowRoot?.querySelector('button')?.click();
    await flushMicrotasks();

    expect(onAction).toHaveBeenCalledTimes(1);
    expect(onAction.mock.calls[0]?.[0]).toMatchObject({
      name: 'approve_release',
      surfaceId: 'demo-surface',
      sourceComponentId: 'cta_button',
      context: {
        release: 'v1.0.0',
      },
    });
  });

  it('surfaces an error banner and dispatches fusion-a2ui-error on invalid payloads', async () => {
    const surfaceEl = document.createElement(FUSION_A2UI_SURFACE_TAG) as FusionA2uiSurface;
    const onError = vi.fn();
    surfaceEl.addEventListener('fusion-a2ui-error', onError);

    surfaceEl.messages = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'broken-surface',
          catalogId: 'https://example.invalid/missing-catalog',
          components: [],
        },
      },
    ];
    document.body.append(surfaceEl);

    await surfaceEl.updateComplete;

    expect(onError).toHaveBeenCalledTimes(1);
    const alert = surfaceEl.shadowRoot?.querySelector('[role="alert"]');
    expect(alert).not.toBeNull();
  });
});
