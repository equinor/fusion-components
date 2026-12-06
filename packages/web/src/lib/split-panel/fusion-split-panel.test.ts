import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FUSION_SPLIT_PANEL_TAG,
  type FusionSplitPanel,
  type FusionSplitPanelRepositionDetail,
} from './index.js';

describe('fwc-split-panel', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders start/end slots and a focusable separator with ARIA bounds', async () => {
    const el = document.createElement(FUSION_SPLIT_PANEL_TAG) as FusionSplitPanel;
    el.innerHTML = '<div slot="start">Start</div><div slot="end">End</div>';
    document.body.append(el);
    await el.updateComplete;

    const divider = el.shadowRoot?.querySelector<HTMLElement>('[role="separator"]');
    expect(divider).not.toBeNull();
    expect(divider?.getAttribute('tabindex')).toBe('0');
    expect(divider?.getAttribute('aria-orientation')).toBe('vertical');
    expect(divider?.getAttribute('aria-valuenow')).toBe('50');
    expect(divider?.getAttribute('aria-valuemin')).toBe('15');
    expect(divider?.getAttribute('aria-valuemax')).toBe('85');
  });

  it('resizes via keyboard arrows, Shift+Arrow, Home, and End and emits reposition', async () => {
    const el = document.createElement(FUSION_SPLIT_PANEL_TAG) as FusionSplitPanel;
    document.body.append(el);
    await el.updateComplete;

    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 0,
      left: 0,
      top: 0,
      right: 1000,
      bottom: 400,
      width: 1000,
      height: 400,
      toJSON: () => ({}),
    });

    const events: FusionSplitPanelRepositionDetail[] = [];
    el.addEventListener('reposition', (e) => {
      events.push((e as CustomEvent<FusionSplitPanelRepositionDetail>).detail);
    });

    const divider = el.shadowRoot?.querySelector<HTMLElement>('[role="separator"]');
    divider?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await el.updateComplete;
    expect(el.position).toBe(52);
    expect(events.at(-1)).toEqual({ position: 52, positionInPixels: 520 });

    divider?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowLeft', shiftKey: true, bubbles: true }),
    );
    await el.updateComplete;
    expect(el.position).toBe(42);

    divider?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    await el.updateComplete;
    expect(el.position).toBe(15);

    divider?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await el.updateComplete;
    expect(el.position).toBe(85);
  });

  it('supports vertical orientation, pixel sizing, snap, and pointer drag with dragging attribute', async () => {
    const el = document.createElement(FUSION_SPLIT_PANEL_TAG) as FusionSplitPanel;
    el.orientation = 'vertical';
    el.positionInPixels = 200;
    el.min = 120;
    el.max = 500;
    el.snap = '320px';
    el.snapThreshold = 15;
    document.body.append(el);
    await el.updateComplete;

    vi.spyOn(el, 'getBoundingClientRect').mockReturnValue({
      x: 0,
      y: 100,
      left: 0,
      top: 100,
      right: 600,
      bottom: 700,
      width: 600,
      height: 600,
      toJSON: () => ({}),
    });

    const divider = el.shadowRoot?.querySelector<HTMLElement>('[role="separator"]');
    expect(divider?.getAttribute('aria-orientation')).toBe('horizontal');

    divider?.dispatchEvent(new PointerEvent('pointerdown', { button: 0, pointerId: 1 }));
    await el.updateComplete;
    expect(el.dragging).toBe(true);
    expect(el.hasAttribute('dragging')).toBe(true);

    // 410 - top(100) = 310px -> within 15px of 320px snap target
    divider?.dispatchEvent(new PointerEvent('pointermove', { clientY: 410, pointerId: 1 }));
    await el.updateComplete;
    expect(el.positionInPixels).toBe(320);

    divider?.dispatchEvent(new PointerEvent('pointerup', { pointerId: 1 }));
    await el.updateComplete;
    expect(el.dragging).toBe(false);
    expect(el.hasAttribute('dragging')).toBe(false);
  });

  it('ignores keyboard and pointer interaction when disabled', async () => {
    const el = document.createElement(FUSION_SPLIT_PANEL_TAG) as FusionSplitPanel;
    el.disabled = true;
    document.body.append(el);
    await el.updateComplete;

    const onReposition = vi.fn();
    el.addEventListener('reposition', onReposition);

    const divider = el.shadowRoot?.querySelector<HTMLElement>('[role="separator"]');
    expect(divider?.getAttribute('tabindex')).toBe('-1');
    divider?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    divider?.dispatchEvent(new PointerEvent('pointerdown', { button: 0, pointerId: 1 }));
    await el.updateComplete;

    expect(el.position).toBe(50);
    expect(el.dragging).toBe(false);
    expect(onReposition).not.toHaveBeenCalled();
  });
});
