import { afterEach, describe, expect, it, vi } from 'vitest';
import { FUSION_SLIDER_TAG, type FusionSlider, type FusionSliderChangeDetail } from './index.js';

describe('fwc-slider', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders native range input with ARIA bounds, label, and formatted value output', async () => {
    const el = document.createElement(FUSION_SLIDER_TAG) as FusionSlider;
    el.min = 0;
    el.max = 200;
    el.step = 5;
    el.value = 75;
    el.label = 'Opacity';
    el.unit = '%';
    el.showValue = true;
    document.body.append(el);
    await el.updateComplete;

    const input = el.shadowRoot?.querySelector<HTMLInputElement>('input[type="range"]');
    expect(input).not.toBeNull();
    expect(input?.getAttribute('aria-valuemin')).toBe('0');
    expect(input?.getAttribute('aria-valuemax')).toBe('200');
    expect(input?.getAttribute('aria-valuenow')).toBe('75');
    expect(input?.getAttribute('aria-valuetext')).toBe('75%');
    expect(el.shadowRoot?.querySelector('label')?.textContent).toBe('Opacity');
    expect(el.shadowRoot?.querySelector('output')?.textContent).toBe('75%');
  });

  it('supports custom outputFormatter and emits typed input and change events', async () => {
    const el = document.createElement(FUSION_SLIDER_TAG) as FusionSlider;
    el.min = 0;
    el.max = 100;
    el.value = 40;
    el.showValue = true;
    el.outputFormatter = (v) => `${v} bar`;
    document.body.append(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('output')?.textContent).toBe('40 bar');

    const inputEvents: FusionSliderChangeDetail[] = [];
    const changeEvents: FusionSliderChangeDetail[] = [];
    el.addEventListener('input', (e) => {
      inputEvents.push((e as unknown as CustomEvent<FusionSliderChangeDetail>).detail);
    });
    el.addEventListener('change', (e) => {
      changeEvents.push((e as CustomEvent<FusionSliderChangeDetail>).detail);
    });

    const input = el.shadowRoot?.querySelector<HTMLInputElement>('input[type="range"]');
    expect(input).not.toBeNull();
    if (input) {
      input.value = '82';
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    await el.updateComplete;

    expect(el.value).toBe(82);
    expect(el.shadowRoot?.querySelector('output')?.textContent).toBe('82 bar');
    expect(inputEvents).toEqual([{ value: 82 }]);
    expect(changeEvents).toEqual([{ value: 82 }]);
  });

  it('disables native range input and ignores events when disabled', async () => {
    const el = document.createElement(FUSION_SLIDER_TAG) as FusionSlider;
    el.value = 50;
    el.disabled = true;
    document.body.append(el);
    await el.updateComplete;

    const onInput = vi.fn();
    el.addEventListener('input', onInput);

    const input = el.shadowRoot?.querySelector<HTMLInputElement>('input[type="range"]');
    expect(input?.disabled).toBe(true);
    if (input) {
      input.value = '90';
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    }
    await el.updateComplete;

    expect(el.value).toBe(50);
    expect(onInput).not.toHaveBeenCalled();
  });
});
