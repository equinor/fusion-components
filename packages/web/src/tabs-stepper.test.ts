import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FUSION_STEP_TAG,
  FUSION_STEPPER_TAG,
  type FusionStep,
  type FusionStepper,
  type FusionStepperChangeDetail,
} from './lib/stepper/index.js';
import {
  FUSION_TAB_PANEL_TAG,
  FUSION_TAB_TAG,
  FUSION_TABS_TAG,
  type FusionTab,
  type FusionTabPanel,
  FusionTabs,
  type FusionTabsChangeDetail,
} from './lib/tabs/index.js';

afterEach(() => {
  document.body.innerHTML = '';
  window.history.replaceState(null, '', '/');
});

function mustFind<T extends Element>(root: ParentNode | null | undefined, selector: string): T {
  const el = root?.querySelector<T>(selector);
  if (!el) {
    throw new Error(`Expected element matching "${selector}"`);
  }
  return el;
}

describe('FusionTabs (<fwc-tabs>, <fwc-tab>, <fwc-tab-panel>)', () => {
  it('wires ARIA attributes, activates first panel, and switches on click', async () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-tabs>
        <fwc-tab tab-key="overview">Overview</fwc-tab>
        <fwc-tab tab-key="details">Details</fwc-tab>
        <fwc-tab tab-key="locked" disabled>Locked</fwc-tab>
        <fwc-tab tab-key="settings" align="right">Settings</fwc-tab>
        <fwc-tab-panel tab-key="overview">Overview Body</fwc-tab-panel>
        <fwc-tab-panel tab-key="details">Details Body</fwc-tab-panel>
        <fwc-tab-panel tab-key="locked">Locked Body</fwc-tab-panel>
        <fwc-tab-panel tab-key="settings">Settings Body</fwc-tab-panel>
      </fwc-tabs>
    `;
    document.body.append(container);

    const tabs = mustFind<FusionTabs>(container, FUSION_TABS_TAG);
    const tabEls = Array.from(container.querySelectorAll<FusionTab>(FUSION_TAB_TAG));
    const panelEls = Array.from(container.querySelectorAll<FusionTabPanel>(FUSION_TAB_PANEL_TAG));
    await tabs.updateComplete;
    await Promise.all([...tabEls, ...panelEls].map((el) => el.updateComplete));

    expect(tabs.shadowRoot?.querySelector('[role="tablist"]')).not.toBeNull();
    expect(tabEls[0]?.getAttribute('role')).toBe('tab');
    expect(tabEls[0]?.getAttribute('aria-selected')).toBe('true');
    expect(tabEls[0]?.getAttribute('aria-controls')).toBe(panelEls[0]?.id);
    expect(panelEls[0]?.getAttribute('role')).toBe('tabpanel');
    expect(panelEls[0]?.getAttribute('aria-labelledby')).toBe(tabEls[0]?.id);
    expect(panelEls[0]?.active).toBe(true);
    expect(panelEls[1]?.active).toBe(false);
    expect(tabEls[3]?.getAttribute('slot')).toBe('tab-right');

    const onChange = vi.fn();
    tabs.addEventListener('change', (e) =>
      onChange((e as CustomEvent<FusionTabsChangeDetail>).detail),
    );

    // Clicking a disabled tab should be ignored
    tabEls[2]?.click();
    await tabs.updateComplete;
    expect(onChange).not.toHaveBeenCalled();
    expect(tabs.activeIndex).toBe(0);

    // Clicking an enabled tab switches active tab & panel
    tabEls[1]?.click();
    await tabs.updateComplete;
    expect(tabs.activeIndex).toBe(1);
    expect(tabs.activeTab).toBe('details');
    expect(panelEls[0]?.active).toBe(false);
    expect(panelEls[1]?.active).toBe(true);
    expect(onChange).toHaveBeenCalledWith({ index: 1, tabKey: 'details' });
  });

  it('supports ArrowRight, ArrowLeft, Home, and End keyboard navigation skipping disabled tabs', async () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-tabs>
        <fwc-tab tab-key="a">A</fwc-tab>
        <fwc-tab tab-key="b" disabled>B</fwc-tab>
        <fwc-tab tab-key="c">C</fwc-tab>
        <fwc-tab tab-key="d">D</fwc-tab>
        <fwc-tab-panel tab-key="a">Panel A</fwc-tab-panel>
        <fwc-tab-panel tab-key="b">Panel B</fwc-tab-panel>
        <fwc-tab-panel tab-key="c">Panel C</fwc-tab-panel>
        <fwc-tab-panel tab-key="d">Panel D</fwc-tab-panel>
      </fwc-tabs>
    `;
    document.body.append(container);

    const tabs = mustFind<FusionTabs>(container, FUSION_TABS_TAG);
    const tabEls = Array.from(container.querySelectorAll<FusionTab>(FUSION_TAB_TAG));
    await tabs.updateComplete;

    const tablist = mustFind<HTMLElement>(tabs.shadowRoot, '[role="tablist"]');
    tabEls[0]?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await tabs.updateComplete;
    expect(tabs.activeIndex).toBe(2);
    expect(tabs.activeTab).toBe('c');

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await tabs.updateComplete;
    expect(tabs.activeIndex).toBe(3);

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await tabs.updateComplete;
    expect(tabs.activeIndex).toBe(0);

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await tabs.updateComplete;
    expect(tabs.activeIndex).toBe(3);

    tablist.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    await tabs.updateComplete;
    expect(tabs.activeIndex).toBe(0);
  });

  it('syncs active tab with URL query parameter when urlParam is set', async () => {
    window.history.replaceState(null, '', '/?section=metrics');
    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-tabs url-param="section" variant="fullWidth" panel-height="200px">
        <fwc-tab tab-key="summary">Summary</fwc-tab>
        <fwc-tab tab-key="metrics">Metrics</fwc-tab>
        <fwc-tab-panel tab-key="summary">Summary</fwc-tab-panel>
        <fwc-tab-panel tab-key="metrics">Metrics</fwc-tab-panel>
      </fwc-tabs>
    `;
    document.body.append(container);

    const tabs = mustFind<FusionTabs>(container, FUSION_TABS_TAG);
    const tabEls = Array.from(container.querySelectorAll<FusionTab>(FUSION_TAB_TAG));
    await tabs.updateComplete;

    expect(tabs.activeIndex).toBe(1);
    expect(tabs.activeTab).toBe('metrics');

    tabEls[0]?.click();
    await tabs.updateComplete;
    expect(new URLSearchParams(window.location.search).get('section')).toBe('summary');
  });

  it('constrains tablist width and enables horizontal scroll to avoid mobile overflow', () => {
    const cssText = Array.isArray(FusionTabs.styles)
      ? FusionTabs.styles.map((s) => s.toString()).join('\n')
      : FusionTabs.styles.toString();
    expect(cssText).toContain('max-width: 100%');
    expect(cssText).toContain('overflow-x: auto');
  });
});

describe('FusionStepper (<fwc-stepper>, <fwc-step>)', () => {
  it('navigates via Next/Prev skipping disabled steps and emits change with allSteps', async () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-stepper initial-step-key="s1" divider>
        <fwc-step step-key="s1" title="Configure" description="First step">Step 1 Content</fwc-step>
        <fwc-step step-key="s2" title="Skipped" disabled>Step 2 Content</fwc-step>
        <fwc-step step-key="s3" title="Deploy" description="Final step">
          <span slot="badge">★</span>
          Step 3 Content
        </fwc-step>
      </fwc-stepper>
    `;
    document.body.append(container);

    const stepper = mustFind<FusionStepper>(container, FUSION_STEPPER_TAG);
    const steps = Array.from(container.querySelectorAll<FusionStep>(FUSION_STEP_TAG));
    await stepper.updateComplete;
    await Promise.all(steps.map((s) => s.updateComplete));

    expect(steps[0]?.active).toBe(true);
    expect(steps[2]?.active).toBe(false);

    const prevBtn = mustFind<HTMLButtonElement>(stepper.shadowRoot, '[part="prev-button"]');
    const nextBtn = mustFind<HTMLButtonElement>(stepper.shadowRoot, '[part="next-button"]');
    expect(prevBtn.disabled).toBe(true);
    expect(nextBtn.disabled).toBe(false);

    const customBadge = stepper.shadowRoot?.querySelector('[data-step-key="s3"] [part="badge"]');
    expect(customBadge?.textContent?.trim()).toBe('★');

    const onChange = vi.fn();
    stepper.addEventListener('change', (e) =>
      onChange((e as CustomEvent<FusionStepperChangeDetail>).detail),
    );

    nextBtn.click();
    await stepper.updateComplete;

    expect(stepper.activeStepKey).toBe('s3');
    expect(steps[0]?.active).toBe(false);
    expect(steps[2]?.active).toBe(true);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0]?.[0].stepKey).toBe('s3');
    expect(onChange.mock.calls[0]?.[0].allSteps).toHaveLength(3);

    prevBtn.click();
    await stepper.updateComplete;
    expect(stepper.activeStepKey).toBe('s1');
  });

  it('enforces forceOrder by blocking direct step clicks and marking prior steps done', async () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-stepper initial-step-key="a" force-order vertical-steps>
        <fwc-step step-key="a" title="Step A">A</fwc-step>
        <fwc-step step-key="b" title="Step B">B</fwc-step>
        <fwc-step step-key="c" title="Step C">C</fwc-step>
      </fwc-stepper>
    `;
    document.body.append(container);

    const stepper = mustFind<FusionStepper>(container, FUSION_STEPPER_TAG);
    await stepper.updateComplete;

    const stepCBtn = mustFind<HTMLButtonElement>(stepper.shadowRoot, '[data-step-key="c"]');
    expect(stepCBtn.getAttribute('aria-disabled')).toBe('true');
    expect(stepCBtn.getAttribute('data-clickable')).toBe('false');
    stepCBtn.click();
    await stepper.updateComplete;
    expect(stepper.activeStepKey).toBe('a');

    stepper.next();
    await stepper.updateComplete;
    expect(stepper.activeStepKey).toBe('b');

    const badgeA = stepper.shadowRoot?.querySelector('[data-step-key="a"] [part="badge"]');
    expect(badgeA?.getAttribute('data-state')).toBe('done');

    // Disabling forceOrder restores interactive step buttons without aria-disabled
    stepper.forceOrder = false;
    await stepper.updateComplete;
    expect(stepCBtn.hasAttribute('aria-disabled')).toBe(false);
    expect(stepCBtn.getAttribute('data-clickable')).toBe('true');
  });

  it('supports controlled stepKey and hideNavButtons', async () => {
    const container = document.createElement('div');
    container.innerHTML = `
      <fwc-stepper step-key="a" hide-nav-buttons>
        <fwc-step step-key="a" title="Alpha">Alpha</fwc-step>
        <fwc-step step-key="b" title="Beta">Beta</fwc-step>
      </fwc-stepper>
    `;
    document.body.append(container);

    const stepper = mustFind<FusionStepper>(container, FUSION_STEPPER_TAG);
    await stepper.updateComplete;

    expect(stepper.shadowRoot?.querySelector('[part="prev-button"]')).toBeNull();

    const emitted: string[] = [];
    stepper.addEventListener('change', (e) => {
      emitted.push((e as CustomEvent<FusionStepperChangeDetail>).detail.stepKey);
    });

    const stepBBtn = mustFind<HTMLButtonElement>(stepper.shadowRoot, '[data-step-key="b"]');
    stepBBtn.click();
    await stepper.updateComplete;

    expect(emitted).toEqual(['b']);
    // Controlled stepKey remains 'a' until parent updates it
    expect(stepper.activeStepKey).toBe('a');

    stepper.stepKey = 'b';
    await stepper.updateComplete;
    expect(stepper.activeStepKey).toBe('b');
  });
});
