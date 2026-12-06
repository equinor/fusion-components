import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FUSION_IMAGE_COMPARE_TAG,
  type FusionImageCompare,
  type FusionImageCompareChangeDetail,
} from './index.js';

describe('fwc-image-compare', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders before/after image properties, labels, checkerboard, and slider ARIA defaults', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_IMAGE_COMPARE_TAG) as FusionImageCompare;
    el.beforeSrc = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>';
    el.afterSrc = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>';
    el.beforeAlt = 'Baseline snapshot';
    el.afterAlt = 'PR snapshot';
    document.body.append(el);
    await el.updateComplete;

    expect(el.position).toBe(50);
    expect(el.checkerboard).toBe(true);
    expect(el.shadowRoot?.querySelector('.layer-before img')?.getAttribute('alt')).toBe(
      'Baseline snapshot',
    );
    expect(el.shadowRoot?.querySelector('.layer-after img')?.getAttribute('alt')).toBe(
      'PR snapshot',
    );
    expect(el.shadowRoot?.querySelector('.label-before')?.textContent).toBe('Before');
    expect(el.shadowRoot?.querySelector('.label-after')?.textContent).toBe('After');

    const slider = el.shadowRoot?.querySelector('[role="slider"]');
    expect(slider?.getAttribute('aria-valuemin')).toBe('0');
    expect(slider?.getAttribute('aria-valuemax')).toBe('100');
    expect(slider?.getAttribute('aria-valuenow')).toBe('50');
    expect(slider?.getAttribute('tabindex')).toBe('0');
  });

  it('supports keyboard ArrowRight, Shift+ArrowLeft, Home, and End with change events', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_IMAGE_COMPARE_TAG) as FusionImageCompare;
    document.body.append(el);
    await el.updateComplete;

    const positions: number[] = [];
    el.addEventListener('change', (event) => {
      // CustomEvent detail carries updated split position
      positions.push((event as CustomEvent<FusionImageCompareChangeDetail>).detail.position);
    });

    const slider = el.shadowRoot?.querySelector<HTMLElement>('[role="slider"]');
    slider?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await el.updateComplete;
    expect(el.position).toBe(52);

    slider?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowLeft', shiftKey: true, bubbles: true }),
    );
    await el.updateComplete;
    expect(el.position).toBe(42);

    slider?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    await el.updateComplete;
    expect(el.position).toBe(0);

    slider?.dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    await el.updateComplete;
    expect(el.position).toBe(100);

    expect(positions).toEqual([52, 42, 0, 100]);
  });

  it('updates position via Pointer Events drag and ignores interaction when disabled', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_IMAGE_COMPARE_TAG) as FusionImageCompare;
    el.innerHTML = '<div slot="before">Before</div><div slot="after">After</div>';
    document.body.append(el);
    await el.updateComplete;

    const stage = el.shadowRoot?.querySelector<HTMLElement>('.stage');
    expect(stage).not.toBeNull();
    if (stage) {
      vi.spyOn(stage, 'getBoundingClientRect').mockReturnValue({
        left: 100,
        top: 0,
        right: 300,
        bottom: 200,
        width: 200,
        height: 200,
        x: 100,
        y: 0,
        toJSON: () => ({}),
      });
    }

    const onChange = vi.fn();
    el.addEventListener('change', onChange);

    stage?.dispatchEvent(
      new PointerEvent('pointerdown', { button: 0, clientX: 250, pointerId: 1, bubbles: true }),
    );
    await el.updateComplete;
    expect(el.position).toBe(75);
    expect(onChange).toHaveBeenCalledTimes(1);

    stage?.dispatchEvent(new PointerEvent('pointermove', { clientX: 150, pointerId: 1 }));
    await el.updateComplete;
    expect(el.position).toBe(25);

    stage?.dispatchEvent(new PointerEvent('pointerup', { clientX: 150, pointerId: 1 }));

    el.disabled = true;
    await el.updateComplete;
    stage?.dispatchEvent(
      new PointerEvent('pointerdown', { button: 0, clientX: 280, pointerId: 2, bubbles: true }),
    );
    await el.updateComplete;
    expect(el.position).toBe(25);
  });
});
