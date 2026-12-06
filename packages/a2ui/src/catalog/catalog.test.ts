import type { ProcessableMessage } from '@a2ui/web_core';
import { afterEach, describe, expect, it } from 'vitest';
import { FUSION_A2UI_SURFACE_TAG, type FusionA2uiSurface } from '../surface/index.js';
import { createFusionCatalog, FUSION_A2UI_CATALOG_ID } from './index.js';

async function flushMicrotasks(ticks = 8): Promise<void> {
  for (let i = 0; i < ticks; i += 1) {
    await Promise.resolve();
  }
}

function getDataModel(
  surfaceEl: FusionA2uiSurface,
): { get: (path: string) => unknown } | undefined {
  // Narrow upstream a2ui-surface element to inspect its bound dataModel in tests.
  const innerSurface = surfaceEl.shadowRoot?.querySelector('a2ui-surface') as unknown as {
    surface?: { dataModel: { get: (path: string) => unknown } };
  } | null;
  return innerSurface?.surface?.dataModel;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('createFusionCatalog()', () => {
  it('registers all EDS v2 basicCatalog overrides and Fusion domain extensions', () => {
    const catalog = createFusionCatalog();
    expect(catalog.id).toBe(FUSION_A2UI_CATALOG_ID);

    const expectedTags: Record<string, string> = {
      // Standard A2UI v1.0 basicCatalog overrides
      Button: 'fwc-a2ui-button',
      Card: 'fwc-a2ui-card',
      CheckBox: 'fwc-a2ui-checkbox',
      ChoicePicker: 'fwc-a2ui-choice-picker',
      Divider: 'fwc-a2ui-divider',
      Icon: 'fwc-a2ui-icon',
      Modal: 'fwc-a2ui-modal',
      Slider: 'fwc-a2ui-slider',
      Tabs: 'fwc-a2ui-tabs',
      Text: 'fwc-a2ui-text',
      TextField: 'fwc-a2ui-textfield',
      // Fusion A2UI extensions
      Badge: 'fwc-a2ui-badge',
      Banner: 'fwc-a2ui-banner',
      EmptyState: 'fwc-a2ui-empty-state',
      Switch: 'fwc-a2ui-switch',
      Table: 'fwc-a2ui-table',
    };

    for (const [name, tagName] of Object.entries(expectedTags)) {
      const entry = catalog.components.get(name) as { tagName?: string } | undefined;
      expect(entry, `Expected catalog to include ${name}`).toBeDefined();
      expect(entry?.tagName).toBe(tagName);
    }
  });
});

describe('Expanded Fusion A2UI catalog rendering & bindings', () => {
  it('renders Text, Card, Banner, and EmptyState with EDS v2 web components', async () => {
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'content-surface',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            heading: 'Deployment Summary',
            notice: 'All staging smoke tests passed.',
            emptyHeading: 'No active incidents',
          },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['alert_banner', 'summary_card', 'zero_state'],
            },
            {
              id: 'alert_banner',
              component: 'Banner',
              variant: 'success',
              icon: 'checkCircle',
              message: { '@path': '/notice' },
            },
            {
              id: 'card_title',
              component: 'Text',
              variant: 'h3',
              text: { '@path': '/heading' },
            },
            {
              id: 'card_caption',
              component: 'Text',
              variant: 'caption',
              text: 'Region: Norway East',
            },
            {
              id: 'card_body',
              component: 'Text',
              variant: 'body',
              text: 'Ready to promote.',
            },
            {
              id: 'card_content',
              component: 'Column',
              children: ['card_title', 'card_caption', 'card_body'],
            },
            {
              id: 'summary_card',
              component: 'Card',
              elevation: 'raised',
              heading: 'Release Card',
              child: 'card_content',
            },
            {
              id: 'zero_state',
              component: 'EmptyState',
              heading: { '@path': '/emptyHeading' },
              description: 'Operational metrics are within SLO targets.',
              icon: 'checkCircle',
              variant: 'info',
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

    const banner = surfaceEl.shadowRoot?.querySelector('fwc-banner');
    expect(banner).not.toBeNull();
    expect(banner?.getAttribute('variant')).toBe('success');
    expect(banner?.getAttribute('icon')).toBe('check_circle_outlined');
    expect((banner as unknown as { message?: string }).message).toBe(
      'All staging smoke tests passed.',
    );

    const card = surfaceEl.shadowRoot?.querySelector('fwc-card');
    expect(card).not.toBeNull();
    expect(card?.getAttribute('elevation')).toBe('raised');

    const typographies = Array.from(surfaceEl.shadowRoot?.querySelectorAll('fwc-typography') ?? []);
    expect(typographies.length).toBe(3);
    expect(typographies[0]?.getAttribute('variant')).toBe('h3');
    expect(typographies[0]?.textContent?.trim()).toBe('Deployment Summary');
    expect(typographies[1]?.getAttribute('variant')).toBe('caption');
    expect(typographies[1]?.getAttribute('tone')).toBe('subtle');
    expect(typographies[2]?.getAttribute('variant')).toBe('body_short');

    const emptyState = surfaceEl.shadowRoot?.querySelector('fwc-empty-state');
    expect(emptyState).not.toBeNull();
    expect(emptyState?.getAttribute('variant')).toBe('info');
    expect(emptyState?.getAttribute('icon')).toBe('check_circle_outlined');
    expect((emptyState as unknown as { heading?: string }).heading).toBe('No active incidents');
  });

  it('renders Tabs and switches active panel on tab selection', async () => {
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'tabs-surface',
          catalogId: FUSION_A2UI_CATALOG_ID,
          components: [
            {
              id: 'root',
              component: 'Tabs',
              tabs: [
                { title: 'Overview', child: 'panel_one' },
                { title: 'Metrics', child: 'panel_two' },
              ],
            },
            { id: 'panel_one', component: 'Text', text: 'Overview content' },
            { id: 'panel_two', component: 'Text', text: 'Metrics content' },
          ],
        },
      },
    ];

    const surfaceEl = document.createElement(FUSION_A2UI_SURFACE_TAG) as FusionA2uiSurface;
    surfaceEl.messages = messages;
    document.body.append(surfaceEl);
    await surfaceEl.updateComplete;
    await flushMicrotasks();

    const tabsEl = surfaceEl.shadowRoot?.querySelector('fwc-tabs');
    expect(tabsEl).not.toBeNull();

    const tabEls = Array.from(surfaceEl.shadowRoot?.querySelectorAll('fwc-tab') ?? []);
    const panelEls = Array.from(surfaceEl.shadowRoot?.querySelectorAll('fwc-tab-panel') ?? []);
    expect(tabEls.length).toBe(2);
    expect(panelEls.length).toBe(2);
    expect(tabEls[0]?.hasAttribute('active')).toBe(true);
    expect(panelEls[0]?.hasAttribute('active')).toBe(true);
    expect(panelEls[1]?.hasAttribute('active')).toBe(false);

    tabEls[1]?.click();
    await flushMicrotasks();

    expect(tabEls[1]?.hasAttribute('active')).toBe(true);
    expect(panelEls[1]?.hasAttribute('active')).toBe(true);
    expect(panelEls[0]?.hasAttribute('active')).toBe(false);
  });

  it('ignores bubbling change events from descendant controls inside Tabs', async () => {
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'tabs-bubbling-surface',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: { flag: false, note: '' },
          components: [
            {
              id: 'root',
              component: 'Tabs',
              tabs: [
                { title: 'Controls', child: 'panel_controls' },
                { title: 'Details', child: 'panel_details' },
              ],
            },
            {
              id: 'panel_controls',
              component: 'Column',
              children: ['panel_switch', 'panel_note'],
            },
            {
              id: 'panel_switch',
              component: 'Switch',
              label: 'Auto-rollback',
              value: { '@path': '/flag' },
            },
            {
              id: 'panel_note',
              component: 'TextField',
              label: 'Change note',
              variant: 'longText',
              value: { '@path': '/note' },
            },
            { id: 'panel_details', component: 'Text', text: 'Details content' },
          ],
        },
      },
    ];

    const surfaceEl = document.createElement(FUSION_A2UI_SURFACE_TAG) as FusionA2uiSurface;
    surfaceEl.messages = messages;
    document.body.append(surfaceEl);
    await surfaceEl.updateComplete;
    await flushMicrotasks();

    const tabsEl = surfaceEl.shadowRoot?.querySelector('fwc-tabs') as
      | (HTMLElement & { activeIndex: number })
      | null;
    expect(tabsEl).not.toBeNull();
    expect(tabsEl?.activeIndex).toBe(0);

    const innerControl = surfaceEl.shadowRoot?.querySelector('fwc-switch');
    expect(innerControl).not.toBeNull();

    const errors: unknown[] = [];
    const onError = (event: ErrorEvent) => {
      errors.push(event.error ?? event.message);
    };
    window.addEventListener('error', onError);

    try {
      expect(() => {
        innerControl?.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
        innerControl?.dispatchEvent(
          new CustomEvent('change', { bubbles: true, composed: true, detail: { value: 42 } }),
        );
      }).not.toThrow();
      await flushMicrotasks();
    } finally {
      window.removeEventListener('error', onError);
    }

    expect(errors).toEqual([]);
    expect(tabsEl?.activeIndex).toBe(0);
  });

  it('renders Modal trigger and opens/closes <fwc-dialog> with content child', async () => {
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'modal-surface',
          catalogId: FUSION_A2UI_CATALOG_ID,
          components: [
            {
              id: 'root',
              component: 'Modal',
              heading: 'Confirm Rollout',
              trigger: 'open_btn',
              content: 'dialog_body',
            },
            { id: 'open_lbl', component: 'Text', text: 'Open details' },
            {
              id: 'open_btn',
              component: 'Button',
              variant: 'secondary',
              child: 'open_lbl',
              action: { event: { name: 'noop' } },
            },
            { id: 'dialog_body', component: 'Text', text: 'Production rollout checklist' },
          ],
        },
      },
    ];

    const surfaceEl = document.createElement(FUSION_A2UI_SURFACE_TAG) as FusionA2uiSurface;
    surfaceEl.messages = messages;
    document.body.append(surfaceEl);
    await surfaceEl.updateComplete;
    await flushMicrotasks();

    const dialog = surfaceEl.shadowRoot?.querySelector('fwc-dialog') as
      | (HTMLElement & {
          open: boolean;
          close: (reason?: string) => void;
          updateComplete: Promise<boolean>;
        })
      | null;
    expect(dialog).not.toBeNull();
    expect(dialog?.open).toBe(false);

    const triggerButton = surfaceEl.shadowRoot?.querySelector('fwc-button');
    expect(triggerButton).not.toBeNull();
    await (triggerButton as unknown as { updateComplete: Promise<boolean> }).updateComplete;
    triggerButton?.shadowRoot?.querySelector('button')?.click();
    await flushMicrotasks();

    expect(dialog?.open).toBe(true);
    expect(dialog?.textContent).toContain('Production rollout checklist');

    dialog?.close('close-button');
    await flushMicrotasks();
    expect(dialog?.open).toBe(false);
  });

  it('binds Slider and Switch two-way to A2UI dataModel', async () => {
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'controls-surface',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            canaryPercent: 25,
            autoRollback: false,
          },
          components: [
            {
              id: 'root',
              component: 'Column',
              children: ['canary_slider', 'rollback_switch'],
            },
            {
              id: 'canary_slider',
              component: 'Slider',
              label: 'Canary traffic (%)',
              min: 0,
              max: 100,
              steps: 20,
              value: { '@path': '/canaryPercent' },
            },
            {
              id: 'rollback_switch',
              component: 'Switch',
              label: 'Auto-rollback on SLO breach',
              value: { '@path': '/autoRollback' },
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

    const slider = surfaceEl.shadowRoot?.querySelector('fwc-slider') as
      | (HTMLElement & { value: number; step: number; updateComplete: Promise<boolean> })
      | null;
    expect(slider).not.toBeNull();
    expect(slider?.value).toBe(25);
    expect(slider?.step).toBe(5);

    await slider?.updateComplete;
    const rangeInput = slider?.shadowRoot?.querySelector(
      'input[type="range"]',
    ) as HTMLInputElement | null;
    expect(rangeInput).not.toBeNull();
    if (rangeInput) {
      rangeInput.value = '60';
      rangeInput.dispatchEvent(new Event('input', { bubbles: true }));
    }
    await flushMicrotasks();

    expect(getDataModel(surfaceEl)?.get('/canaryPercent')).toBe(60);

    const switchEl = surfaceEl.shadowRoot?.querySelector('fwc-switch') as
      | (HTMLElement & { selected: boolean; updateComplete: Promise<boolean> })
      | null;
    expect(switchEl).not.toBeNull();
    expect(switchEl?.selected).toBe(false);

    await switchEl?.updateComplete;
    switchEl?.shadowRoot?.querySelector('button')?.click();
    await flushMicrotasks();

    expect(getDataModel(surfaceEl)?.get('/autoRollback')).toBe(true);
  });

  it('renders Table from data-bound paths and supports sorting', async () => {
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'table-surface',
          catalogId: FUSION_A2UI_CATALOG_ID,
          dataModel: {
            tableCaption: 'Cluster Services',
            services: [
              { name: 'Gateway', latencyMs: 42, status: 'Healthy' },
              { name: 'Analytics', latencyMs: 120, status: 'Degraded' },
              { name: 'Auth', latencyMs: 18, status: 'Healthy' },
            ],
          },
          components: [
            {
              id: 'root',
              component: 'Table',
              caption: { '@path': '/tableCaption' },
              dense: true,
              striped: true,
              columns: [
                { key: 'name', label: 'Service', sortable: true },
                { key: 'latencyMs', label: 'Latency (ms)', numeric: true, sortable: true },
                { key: 'status', label: 'Status' },
              ],
              rows: { '@path': '/services' },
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

    const table = surfaceEl.shadowRoot?.querySelector('fwc-table');
    expect(table).not.toBeNull();
    expect(table?.hasAttribute('dense')).toBe(true);
    expect(table?.hasAttribute('striped')).toBe(true);
    expect(table?.getAttribute('caption')).toBe('Cluster Services');

    const bodyRows = () =>
      Array.from(surfaceEl.shadowRoot?.querySelectorAll('fwc-table-body fwc-table-row') ?? []).map(
        (row) => row.querySelector('fwc-table-cell')?.textContent?.trim(),
      );
    expect(bodyRows()).toEqual(['Gateway', 'Analytics', 'Auth']);

    const latencyHeader = surfaceEl.shadowRoot?.querySelector(
      'fwc-table-header-cell[column="latencyMs"]',
    ) as (HTMLElement & { updateComplete: Promise<boolean> }) | null;
    expect(latencyHeader).not.toBeNull();
    await latencyHeader?.updateComplete;
    latencyHeader?.shadowRoot?.querySelector('button')?.click();
    await flushMicrotasks();

    expect(bodyRows()).toEqual(['Auth', 'Gateway', 'Analytics']);
  });
});
