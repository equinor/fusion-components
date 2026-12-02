import { afterEach, describe, expect, it, vi } from 'vitest';
import { FUSION_BUTTON_TAG, type FusionButton, type FusionButtonClickDetail } from './index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('FusionButton', () => {
  it('registers the custom element and renders defaults', async () => {
    const el = document.createElement(FUSION_BUTTON_TAG) as FusionButton;
    el.textContent = 'Deploy';
    document.body.append(el);
    await el.updateComplete;

    const nativeButton = el.shadowRoot?.querySelector('button');
    expect(nativeButton).not.toBeNull();
    expect(nativeButton?.dataset.variant).toBe('primary');
    expect(nativeButton?.dataset.size).toBe('md');
    expect(nativeButton?.disabled).toBe(false);
  });

  it('dispatches fusion-click with variant detail when clicked', async () => {
    const el = document.createElement(FUSION_BUTTON_TAG) as FusionButton;
    el.variant = 'danger';
    el.textContent = 'Delete';
    document.body.append(el);
    await el.updateComplete;

    const listener = vi.fn();
    el.addEventListener('fusion-click', (event) => {
      listener((event as CustomEvent<FusionButtonClickDetail>).detail);
    });

    el.shadowRoot?.querySelector('button')?.click();

    expect(listener).toHaveBeenCalledTimes(1);
    expect(listener.mock.calls[0]?.[0]).toMatchObject({ variant: 'danger' });
  });

  it('does not dispatch fusion-click when disabled', async () => {
    const el = document.createElement(FUSION_BUTTON_TAG) as FusionButton;
    el.disabled = true;
    el.textContent = 'Disabled';
    document.body.append(el);
    await el.updateComplete;

    const listener = vi.fn();
    el.addEventListener('fusion-click', listener);

    el.shadowRoot?.querySelector('button')?.click();
    expect(listener).not.toHaveBeenCalled();
  });
});
