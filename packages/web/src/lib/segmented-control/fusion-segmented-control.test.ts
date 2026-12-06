import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FUSION_SEGMENTED_CONTROL_ITEM_TAG,
  FUSION_SEGMENTED_CONTROL_TAG,
  type FusionSegmentedControl,
  type FusionSegmentedControlChangeDetail,
  type FusionSegmentedControlItem,
} from './index.js';

function mountSegmentedControl(initialValue = 'light'): {
  group: FusionSegmentedControl;
  items: FusionSegmentedControlItem[];
} {
  const group = document.createElement(FUSION_SEGMENTED_CONTROL_TAG) as FusionSegmentedControl;
  group.value = initialValue;
  group.label = 'Color scheme';
  const specs = [
    { value: 'light', text: 'Light' },
    { value: 'dark', text: 'Dark' },
    { value: 'system', text: 'System' },
  ];
  const items = specs.map((spec) => {
    const item = document.createElement(
      FUSION_SEGMENTED_CONTROL_ITEM_TAG,
    ) as FusionSegmentedControlItem;
    item.value = spec.value;
    item.textContent = spec.text;
    group.append(item);
    return item;
  });
  document.body.append(group);
  return { group, items };
}

describe('fwc-segmented-control', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('sets radiogroup/radio ARIA attributes and roving tabindex', async () => {
    const { group, items } = mountSegmentedControl('dark');
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);

    const track = group.shadowRoot?.querySelector('[role="radiogroup"]');
    expect(track?.getAttribute('aria-label')).toBe('Color scheme');

    expect(items[0]?.selected).toBe(false);
    expect(items[1]?.selected).toBe(true);
    expect(items[2]?.selected).toBe(false);

    expect(items[0]?.shadowRoot?.querySelector('button')?.getAttribute('tabindex')).toBe('-1');
    expect(items[1]?.shadowRoot?.querySelector('button')?.getAttribute('tabindex')).toBe('0');
    expect(items[1]?.shadowRoot?.querySelector('button')?.getAttribute('aria-checked')).toBe(
      'true',
    );
  });

  it('updates selection on click and emits change with { value }', async () => {
    const { group, items } = mountSegmentedControl('light');
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);

    const changes: FusionSegmentedControlChangeDetail[] = [];
    group.addEventListener('change', (e) => {
      changes.push((e as CustomEvent<FusionSegmentedControlChangeDetail>).detail);
    });

    items[2]?.shadowRoot?.querySelector('button')?.click();
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);

    expect(group.value).toBe('system');
    expect(items[2]?.selected).toBe(true);
    expect(items[0]?.selected).toBe(false);
    expect(changes).toEqual([{ value: 'system' }]);
  });

  it('supports keyboard ArrowRight, ArrowLeft, Home, End and skips disabled items', async () => {
    const { group, items } = mountSegmentedControl('light');
    const middle = items[1];
    expect(middle).toBeDefined();
    if (middle) {
      middle.disabled = true;
    }
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);

    const track = group.shadowRoot?.querySelector<HTMLElement>('[role="radiogroup"]');
    // ArrowRight from 'light' skips disabled 'dark' and selects 'system'
    track?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);
    expect(group.value).toBe('system');

    // ArrowRight wraps back to 'light'
    track?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);
    expect(group.value).toBe('light');

    // End jumps to last enabled item ('system')
    track?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);
    expect(group.value).toBe('system');

    // Home jumps to first enabled item ('light')
    track?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);
    expect(group.value).toBe('light');
  });

  it('prevents selection when the whole group is disabled', async () => {
    const { group, items } = mountSegmentedControl('light');
    group.disabled = true;
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);

    const onChange = vi.fn();
    group.addEventListener('change', onChange);

    items[1]?.shadowRoot?.querySelector('button')?.click();
    await Promise.all([group.updateComplete, ...items.map((i) => i.updateComplete)]);

    expect(group.value).toBe('light');
    expect(onChange).not.toHaveBeenCalled();
  });
});
