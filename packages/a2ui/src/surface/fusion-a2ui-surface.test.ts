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

    const badge = surfaceEl.shadowRoot?.querySelector('fwc-badge');
    expect(badge).not.toBeNull();
    expect(badge?.getAttribute('tone')).toBe('success');
    expect(badge?.getAttribute('emphasis')).toBe('strong');
    expect(badge?.textContent?.trim()).toBe('Operational');

    const button = surfaceEl.shadowRoot?.querySelector('fwc-button');
    expect(button).not.toBeNull();
    expect(button?.getAttribute('variant')).toBe('primary');

    // Verify A2UI button styles force on-emphasis text color onto slotted a2ui-basic-text
    const a2uiBtnHost = surfaceEl.shadowRoot?.querySelector('fwc-a2ui-button');
    const a2uiBtnStyles = (
      a2uiBtnHost?.constructor as { styles?: { cssText?: string } } | undefined
    )?.styles?.cssText;
    expect(a2uiBtnStyles).toContain('--_a2ui-text-color');
    expect(a2uiBtnStyles).toContain('--eds-color-text-accent-strong-on-emphasis');
    expect(a2uiBtnStyles).toContain('--eds-color-text-danger-strong-on-emphasis');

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

  it('renders Fusion CheckBox, TextField, Divider, and Icon overrides with data bindings', async () => {
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'wave1-form',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            title: 'Deploy v2',
            notes: 'Verify EDS tokens',
            confirmed: false,
          },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['header_icon', 'title_field', 'notes_field', 'sep', 'confirm_box'],
            },
            {
              id: 'header_icon',
              component: 'Icon',
              name: 'checkCircle',
            },
            {
              id: 'title_field',
              component: 'TextField',
              label: 'Release title',
              value: { '@path': '/title' },
            },
            {
              id: 'notes_field',
              component: 'TextField',
              label: 'Release notes',
              variant: 'longText',
              value: { '@path': '/notes' },
            },
            {
              id: 'sep',
              component: 'Divider',
              axis: 'horizontal',
            },
            {
              id: 'confirm_box',
              component: 'CheckBox',
              label: 'Confirm rollout',
              value: { '@path': '/confirmed' },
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

    const icon = surfaceEl.shadowRoot?.querySelector('fwc-icon');
    expect(icon?.getAttribute('name')).toBe('check_circle_outlined');

    const textInput = surfaceEl.shadowRoot?.querySelector('fwc-textinput');
    expect(textInput).not.toBeNull();
    // Narrow custom element instance queried from Shadow DOM to read its reactive value property
    const textInputEl = textInput as unknown as { value: string };
    expect(textInputEl.value).toBe('Deploy v2');

    const textArea = surfaceEl.shadowRoot?.querySelector('fwc-textarea');
    expect(textArea).not.toBeNull();
    // Narrow custom element instance queried from Shadow DOM to read its reactive value property
    const textAreaEl = textArea as unknown as { value: string };
    expect(textAreaEl.value).toBe('Verify EDS tokens');

    const divider = surfaceEl.shadowRoot?.querySelector('fwc-divider');
    expect(divider?.getAttribute('orientation')).toBe('horizontal');

    const checkbox = surfaceEl.shadowRoot?.querySelector('fwc-checkbox');
    expect(checkbox).not.toBeNull();
    const dataChanges: Record<string, unknown>[] = [];
    surfaceEl.addEventListener('fusion-a2ui-data-change', (event) => {
      dataChanges.push(
        (event as CustomEvent<{ dataModel: Record<string, unknown> }>).detail.dataModel,
      );
    });
    // Narrow custom element instance queried from Shadow DOM to await Lit updateComplete
    const checkboxEl = checkbox as unknown as { updateComplete: Promise<boolean> };
    await checkboxEl.updateComplete;
    checkbox?.shadowRoot?.querySelector('input')?.click();
    await flushMicrotasks();

    // Narrow upstream a2ui-surface element to inspect its internal surface data model in unit test
    const innerSurface = surfaceEl.shadowRoot?.querySelector('a2ui-surface') as unknown as {
      surface?: { dataModel: { get: (path: string) => unknown } };
    };
    expect(innerSurface?.surface?.dataModel.get('/confirmed')).toBe(true);
    expect(surfaceEl.getDataModel()?.confirmed).toBe(true);
    expect(dataChanges.at(-1)?.confirmed).toBe(true);
  });
});
