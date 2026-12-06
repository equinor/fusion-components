import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { A2uiSurface, FUSION_A2UI_CATALOG_ID, type ProcessableMessage } from './a2ui/index.js';
import * as rootExports from './index.js';
import {
  Avatar,
  Badge,
  Banner,
  Button,
  Card,
  Checkbox,
  Chip,
  CircularProgress,
  Dialog,
  Divider,
  EmptyState,
  FormField,
  Icon,
  IconButton,
  ImageCompare,
  SegmentedControl,
  SideSheet,
  Skeleton,
  Slider,
  SplitPanel,
  StarProgress,
  Step,
  Stepper,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
  TabProvider,
  Tabs,
  TextInput,
  Tooltip,
  Typography,
  useActiveTab,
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

function TabContextSwitcher() {
  const { activeTab, setActiveTab } = useActiveTab();
  return (
    <div>
      <span data-testid="active-idx">{activeTab}</span>
      <button type="button" onClick={() => setActiveTab('settings')}>
        Jump to settings
      </button>
    </div>
  );
}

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

    const el = container.querySelector('fwc-button');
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

    const el = container.querySelector('fwc-badge');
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

  it('keeps A2UI exports isolated to the dedicated /a2ui namespace', () => {
    expect('A2uiSurface' in rootExports).toBe(false);
    expect('FUSION_A2UI_CATALOG_ID' in rootExports).toBe(false);
  });

  it('renders Wave 1 form and display React wrappers and forwards events', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onCheckboxChange = vi.fn();
    const onSwitchChange = vi.fn();
    const onChipRemove = vi.fn();

    await act(async () => {
      root.render(
        <div>
          <FormField label="Opt in">
            <Checkbox onFusionChange={onCheckboxChange} />
          </FormField>
          <Switch onFusionChange={onSwitchChange} />
          <TextInput label="Asset" value="Johan Sverdrup" />
          <IconButton icon="settings" label="Settings" />
          <Avatar value="OR" />
          <Chip value="north-sea" removable onFusionRemove={onChipRemove}>
            North Sea
          </Chip>
          <Divider />
          <Icon name="check" />
          <Skeleton variant="text" />
          <CircularProgress value={80} />
          <StarProgress text="Syncing" />
        </div>,
      );
    });

    const checkbox = container.querySelector('fwc-checkbox');
    const toggle = container.querySelector('fwc-switch');
    const chip = container.querySelector('fwc-chip');

    await Promise.all([checkbox?.updateComplete, toggle?.updateComplete, chip?.updateComplete]);

    checkbox?.shadowRoot?.querySelector('input')?.click();
    toggle?.shadowRoot?.querySelector('button')?.click();
    chip?.shadowRoot?.querySelector('button')?.click();

    expect(onCheckboxChange).toHaveBeenCalledTimes(1);
    expect(onSwitchChange).toHaveBeenCalledTimes(1);
    expect(onChipRemove).toHaveBeenCalledTimes(1);
    expect(container.querySelector('fwc-textinput')).not.toBeNull();
    expect(container.querySelector('fwc-icon-button')).not.toBeNull();
    expect(container.querySelector('fwc-avatar')).not.toBeNull();
    expect(container.querySelector('fwc-divider')).not.toBeNull();
    expect(container.querySelector('fwc-icon')).not.toBeNull();
    expect(container.querySelector('fwc-skeleton')).not.toBeNull();
    expect(container.querySelector('fwc-circular-progress')).not.toBeNull();
    expect(container.querySelector('fwc-star-progress')).not.toBeNull();
  });

  it('renders Typography, Banner with compound helpers, and Card with compound helpers', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onBannerClose = vi.fn();
    const onCardClick = vi.fn();

    await act(async () => {
      root.render(
        <div>
          <Typography variant="h3" tone="accent" bold>
            North Sea Operations
          </Typography>
          <Banner tone="warning" dismissible onClose={onBannerClose}>
            <Banner.Icon variant="warning">
              <Icon name="warning_outlined" />
            </Banner.Icon>
            <Banner.Message>Scheduled maintenance tonight</Banner.Message>
            <Banner.Actions>
              <Button variant="outlined" size="sm">
                Details
              </Button>
            </Banner.Actions>
          </Banner>
          <Card variant="info" elevation="raised" interactive onFusionClick={onCardClick}>
            <Card.Media>
              <span>Hero</span>
            </Card.Media>
            <Card.Header>
              <Card.HeaderTitle>
                <Typography variant="h5">Johan Sverdrup</Typography>
              </Card.HeaderTitle>
            </Card.Header>
            <Card.Content>All systems nominal.</Card.Content>
            <Card.Actions>
              <Button variant="ghost" size="sm">
                Open
              </Button>
            </Card.Actions>
          </Card>
        </div>,
      );
    });

    const typo = container.querySelector('fwc-typography');
    const banner = container.querySelector('fwc-banner');
    const card = container.querySelector('fwc-card');

    expect(typo).not.toBeNull();
    expect(banner).not.toBeNull();
    expect(card).not.toBeNull();
    await Promise.all([typo?.updateComplete, banner?.updateComplete, card?.updateComplete]);

    expect(typo?.shadowRoot?.querySelector('h3.text')?.getAttribute('data-tone')).toBe('accent');
    expect(banner?.querySelector('[slot="icon"]')).not.toBeNull();
    expect(banner?.querySelector('[slot="actions"]')).not.toBeNull();
    expect(card?.querySelector('[slot="media"]')).not.toBeNull();
    expect(card?.querySelector('[slot="header"]')).not.toBeNull();
    expect(card?.querySelector('[slot="actions"]')).not.toBeNull();

    const dismiss = banner?.shadowRoot?.querySelector('fwc-icon-button');
    await dismiss?.updateComplete;
    dismiss?.shadowRoot?.querySelector('button')?.click();
    expect(onBannerClose).toHaveBeenCalledTimes(1);
    expect(onBannerClose.mock.calls[0]?.[0].detail.tone).toBe('warning');

    card?.shadowRoot?.querySelector<HTMLElement>('.card')?.click();
    expect(onCardClick).toHaveBeenCalledTimes(1);
    expect(onCardClick.mock.calls[0]?.[0].detail.variant).toBe('info');
  });

  it('renders compound Dialog wrapper and forwards onClose', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onClose = vi.fn();
    await act(async () => {
      root.render(
        <Dialog open isDismissable size="lg" onClose={onClose}>
          <Dialog.Header>
            <Dialog.Title>Publish plan</Dialog.Title>
          </Dialog.Header>
          <Dialog.CustomContent scrollable>
            <p>Review before publishing.</p>
          </Dialog.CustomContent>
          <Dialog.Actions>
            <Button variant="outlined">Cancel</Button>
            <Button variant="contained">Publish</Button>
          </Dialog.Actions>
        </Dialog>,
      );
    });

    const dialogEl = container.querySelector('fwc-dialog');
    expect(dialogEl).not.toBeNull();
    await dialogEl?.updateComplete;
    expect(dialogEl?.open).toBe(true);
    expect(dialogEl?.getAttribute('size')).toBe('lg');
    expect(dialogEl?.querySelector('[slot="header"] h2')?.textContent).toBe('Publish plan');
    expect(dialogEl?.querySelector('[slot="actions"]')).not.toBeNull();

    dialogEl?.shadowRoot?.querySelector<HTMLElement>('.close-btn')?.click();
    await dialogEl?.updateComplete;
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose.mock.calls[0]?.[0].detail.reason).toBe('close-button');
  });

  it('renders compound SideSheet wrapper matching fusion-react-side-sheet API', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onClose = vi.fn();
    await act(async () => {
      root.render(
        <SideSheet
          isOpen
          isDismissable
          minWidth={520}
          enableFullscreen
          animate={false}
          onClose={onClose}
        >
          <SideSheet.Indicator color="#007079" />
          <SideSheet.Title title="Artifact Inspector" />
          <SideSheet.SubTitle subTitle="Hindsight memory & graph" />
          <SideSheet.Actions>
            <IconButton icon="refresh" label="Refresh" />
          </SideSheet.Actions>
          <SideSheet.Content>
            <p>Details body</p>
          </SideSheet.Content>
        </SideSheet>,
      );
    });

    const sheetEl = container.querySelector('fwc-side-sheet');
    expect(sheetEl).not.toBeNull();
    await sheetEl?.updateComplete;
    expect(sheetEl?.open).toBe(true);
    expect(sheetEl?.animated).toBe(false);
    expect(sheetEl?.currentWidth).toBe(520);
    expect(sheetEl?.querySelector('[slot="title"]')?.textContent).toBe('Artifact Inspector');
    expect(sheetEl?.querySelector('[slot="subtitle"]')?.textContent).toBe(
      'Hindsight memory & graph',
    );
    expect(sheetEl?.querySelector('[slot="indicator"]')).not.toBeNull();
    expect(sheetEl?.querySelector('[slot="actions"]')).not.toBeNull();

    sheetEl?.shadowRoot?.querySelector<HTMLElement>('[part="close-button"]')?.click();
    await sheetEl?.updateComplete;
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onClose.mock.calls[0]?.[0].detail.reason).toBe('close-button');
  });

  it('renders compound Tabs wrapper, right-aligned tabs, and TabProvider with useActiveTab', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onChange = vi.fn();

    await act(async () => {
      root.render(
        <TabProvider id="workspace" activeTab="overview">
          <TabContextSwitcher />
          <Tabs onChange={onChange}>
            <Tab id="overview" title="Overview">
              <p>Overview panel</p>
            </Tab>
            <Tab id="details" title="Details">
              <p>Details panel</p>
            </Tab>
            <Tab id="settings" title="Settings" right>
              <p>Settings panel</p>
            </Tab>
          </Tabs>
        </TabProvider>,
      );
    });

    const tabsEl = container.querySelector('fwc-tabs');
    expect(tabsEl).not.toBeNull();
    await tabsEl?.updateComplete;

    const tabEls = Array.from(container.querySelectorAll('fwc-tab'));
    const panelEls = Array.from(container.querySelectorAll('fwc-tab-panel'));
    expect(tabEls).toHaveLength(3);
    expect(panelEls).toHaveLength(3);
    expect(tabEls[2]?.getAttribute('slot')).toBe('tab-right');

    // Click second tab
    await act(async () => {
      tabEls[1]?.click();
      await tabsEl?.updateComplete;
    });
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]?.[0].detail).toEqual({ index: 1, tabKey: 'details' });
    expect(container.querySelector('[data-testid="active-idx"]')?.textContent).toBe('1');

    // Switch via useActiveTab().setActiveTab
    await act(async () => {
      container.querySelector('button')?.click();
      await tabsEl?.updateComplete;
    });
    expect(container.querySelector('[data-testid="active-idx"]')?.textContent).toBe('2');
    expect(panelEls[2]?.active).toBe(true);
  });

  it('renders Stepper and Step preserving fusion-react-stepper onChange(stepKey, allSteps)', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onChange = vi.fn();
    await act(async () => {
      root.render(
        <Stepper initialStepKey="s1" divider onChange={onChange}>
          <Step stepKey="s1" title="Configure" description="Step 1">
            <p>Configure form</p>
          </Step>
          <Step stepKey="s2" title="Validate" description="Step 2">
            <p>Validate form</p>
          </Step>
          <Step stepKey="s3" title="Deploy" description="Step 3">
            <p>Deploy form</p>
          </Step>
        </Stepper>,
      );
    });

    const stepperEl = container.querySelector('fwc-stepper');
    expect(stepperEl).not.toBeNull();
    await stepperEl?.updateComplete;

    const nextBtn = stepperEl?.shadowRoot?.querySelector<HTMLButtonElement>('[part="next-button"]');
    await act(async () => {
      nextBtn?.click();
      await stepperEl?.updateComplete;
    });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]?.[0]).toBe('s2');
    expect(onChange.mock.calls[0]?.[1]).toHaveLength(3);
  });

  it('renders compound Table wrapper and forwards sort CustomEvents', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onTableSort = vi.fn();
    const onHeaderSort = vi.fn();

    expect(Table.Head).toBe(TableHead);
    expect(Table.Body).toBe(TableBody);
    expect(Table.Row).toBe(TableRow);
    expect(Table.HeaderCell).toBe(TableHeaderCell);
    expect(Table.Cell).toBe(TableCell);

    await act(async () => {
      root.render(
        <Table dense striped stickyHeader bordered caption="Field Status" onSort={onTableSort}>
          <Table.Head>
            <Table.Row>
              <Table.HeaderCell sortable column="asset" onSort={onHeaderSort}>
                Asset
              </Table.HeaderCell>
              <Table.HeaderCell align="right">Output (kboe/d)</Table.HeaderCell>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            <Table.Row selected interactive>
              <Table.Cell>Johan Sverdrup</Table.Cell>
              <Table.Cell align="right" numeric>
                755
              </Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table>,
      );
    });

    const tableEl = container.querySelector('fwc-table');
    const headerEl = container.querySelector('fwc-table-header-cell');
    const cellEl = container.querySelectorAll('fwc-table-cell')[1];
    expect(tableEl).not.toBeNull();
    expect(headerEl).not.toBeNull();
    await Promise.all([tableEl?.updateComplete, headerEl?.updateComplete, cellEl?.updateComplete]);

    expect(tableEl?.dense).toBe(true);
    expect(tableEl?.striped).toBe(true);
    expect(tableEl?.stickyHeader).toBe(true);
    expect(tableEl?.bordered).toBe(true);
    expect(cellEl?.numeric).toBe(true);

    const sortBtn = headerEl?.shadowRoot?.querySelector<HTMLButtonElement>('[part="sort-button"]');
    await act(async () => {
      sortBtn?.click();
      await headerEl?.updateComplete;
    });

    expect(onHeaderSort).toHaveBeenCalledTimes(1);
    expect(onHeaderSort.mock.calls[0]?.[0].detail).toEqual({
      column: 'asset',
      direction: 'ascending',
    });
    expect(onTableSort).toHaveBeenCalledTimes(1);
    expect(onTableSort.mock.calls[0]?.[0].detail).toEqual({
      column: 'asset',
      direction: 'ascending',
    });
  });

  it('renders Tooltip, EmptyState, and ImageCompare wrappers and forwards events', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onTooltipToggle = vi.fn();
    const onCompareChange = vi.fn();

    await act(async () => {
      root.render(
        <div>
          <Tooltip title="Save workspace" placement="bottom" onToggle={onTooltipToggle}>
            <Button>Save</Button>
          </Tooltip>
          <EmptyState
            heading="No alerts"
            description="Everything looks healthy."
            variant="info"
            compact
          >
            <Button slot="actions" variant="outlined">
              Refresh
            </Button>
          </EmptyState>
          <ImageCompare
            beforeLabel="Baseline"
            afterLabel="Current"
            position={40}
            onChange={onCompareChange}
          >
            <div slot="before">Before</div>
            <div slot="after">After</div>
          </ImageCompare>
        </div>,
      );
    });

    const tooltipEl = container.querySelector('fwc-tooltip');
    const emptyEl = container.querySelector('fwc-empty-state');
    const compareEl = container.querySelector('fwc-image-compare');

    expect(tooltipEl).not.toBeNull();
    expect(emptyEl).not.toBeNull();
    expect(compareEl).not.toBeNull();

    await Promise.all([
      tooltipEl?.updateComplete,
      emptyEl?.updateComplete,
      compareEl?.updateComplete,
    ]);

    expect(tooltipEl?.title).toBe('Save workspace');
    expect(tooltipEl?.hasAttribute('title')).toBe(false);
    tooltipEl?.shadowRoot
      ?.querySelector<HTMLElement>('.trigger')
      ?.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    await tooltipEl?.updateComplete;
    expect(tooltipEl?.open).toBe(true);
    expect(onTooltipToggle).toHaveBeenCalledTimes(1);
    expect(onTooltipToggle.mock.calls[0]?.[0].detail.open).toBe(true);

    expect(emptyEl?.shadowRoot?.querySelector('.heading')?.textContent).toBe('No alerts');
    expect(emptyEl?.shadowRoot?.querySelector('.container')?.getAttribute('data-variant')).toBe(
      'info',
    );
    expect(emptyEl?.shadowRoot?.querySelector('.actions')?.hasAttribute('hidden')).toBe(false);

    expect(compareEl?.position).toBe(40);
    compareEl?.shadowRoot
      ?.querySelector<HTMLElement>('[role="slider"]')
      ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await compareEl?.updateComplete;
    expect(compareEl?.position).toBe(42);
    expect(onCompareChange).toHaveBeenCalledTimes(1);
    expect(onCompareChange.mock.calls[0]?.[0].detail.position).toBe(42);
  });

  it('renders SplitPanel, SegmentedControl, and Slider React wrappers and forwards events', async () => {
    const container = document.createElement('div');
    document.body.append(container);
    const root = createRoot(container);
    activeUnmount = () => {
      act(() => root.unmount());
    };

    const onReposition = vi.fn();
    const onSegmentChange = vi.fn();
    const onSliderInput = vi.fn();
    const onSliderChange = vi.fn();

    await act(async () => {
      root.render(
        <div>
          <SplitPanel position={40} onReposition={onReposition}>
            <div slot="start">Start</div>
            <div slot="end">End</div>
          </SplitPanel>
          <SegmentedControl value="grid" label="View mode" onChange={onSegmentChange}>
            <SegmentedControl.Item value="list">List</SegmentedControl.Item>
            <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>
          </SegmentedControl>
          <Slider
            label="Opacity"
            min={0}
            max={100}
            value={60}
            showValue
            unit="%"
            onInput={onSliderInput}
            onChange={onSliderChange}
          />
        </div>,
      );
    });

    const splitEl = container.querySelector('fwc-split-panel');
    const segEl = container.querySelector('fwc-segmented-control');
    const segItems = Array.from(container.querySelectorAll('fwc-segmented-control-item'));
    const sliderEl = container.querySelector('fwc-slider');

    expect(splitEl).not.toBeNull();
    expect(segEl).not.toBeNull();
    expect(segItems).toHaveLength(2);
    expect(sliderEl).not.toBeNull();

    await Promise.all([
      splitEl?.updateComplete,
      segEl?.updateComplete,
      ...segItems.map((i) => i.updateComplete),
      sliderEl?.updateComplete,
    ]);

    splitEl?.shadowRoot
      ?.querySelector<HTMLElement>('[role="separator"]')
      ?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(onReposition).toHaveBeenCalledTimes(1);
    expect(onReposition.mock.calls[0]?.[0].detail.position).toBe(42);

    segItems[0]?.shadowRoot?.querySelector('button')?.click();
    expect(onSegmentChange).toHaveBeenCalledTimes(1);
    expect(onSegmentChange.mock.calls[0]?.[0].detail.value).toBe('list');

    const range = sliderEl?.shadowRoot?.querySelector<HTMLInputElement>('input[type="range"]');
    expect(range).not.toBeNull();
    if (range) {
      range.value = '85';
      range.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      range.dispatchEvent(new Event('change', { bubbles: true }));
    }
    expect(onSliderInput).toHaveBeenCalledTimes(1);
    expect(onSliderInput.mock.calls[0]?.[0].detail.value).toBe(85);
    expect(onSliderChange).toHaveBeenCalledTimes(1);
    expect(onSliderChange.mock.calls[0]?.[0].detail.value).toBe(85);
  });
});
