import { afterEach, describe, expect, it, vi } from 'vitest';
import { FUSION_BANNER_TAG, type FusionBanner, type FusionBannerCloseDetail } from './index.js';

describe('fwc-banner', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('defaults to info tone with info_circle icon, role="status", and message fallback', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_BANNER_TAG) as FusionBanner;
    el.message = 'Maintenance window starts at 22:00 UTC.';
    document.body.append(el);
    await el.updateComplete;

    const banner = el.shadowRoot?.querySelector('.banner');
    expect(banner?.getAttribute('data-tone')).toBe('info');
    expect(banner?.getAttribute('role')).toBe('status');
    expect(banner?.getAttribute('aria-live')).toBe('polite');
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe('info_circle');
    expect(el.shadowRoot?.textContent).toContain('Maintenance window starts at 22:00 UTC.');
  });

  it('maps tones to default icons and alert roles, and supports custom icon and variant alias', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_BANNER_TAG) as FusionBanner;
    el.variant = 'danger';
    document.body.append(el);
    await el.updateComplete;

    const banner = el.shadowRoot?.querySelector('.banner');
    expect(banner?.getAttribute('data-tone')).toBe('danger');
    expect(banner?.getAttribute('role')).toBe('alert');
    expect(banner?.getAttribute('aria-live')).toBe('assertive');
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe('error_outlined');

    el.tone = 'warning';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.banner')?.getAttribute('role')).toBe('alert');
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe('warning_outlined');

    el.tone = 'success';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('.banner')?.getAttribute('role')).toBe('status');
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe(
      'check_circle_outlined',
    );

    el.icon = 'notifications';
    await el.updateComplete;
    expect(el.shadowRoot?.querySelector('fwc-icon')?.getAttribute('name')).toBe('notifications');
  });

  it('renders actions slot and dispatches close and fusion-close when dismissible', async () => {
    // Tag is registered by importing ./index.js
    const el = document.createElement(FUSION_BANNER_TAG) as FusionBanner;
    el.tone = 'warning';
    el.dismissible = true;
    el.innerHTML = '<span>Unsaved edits</span><button slot="actions" type="button">Retry</button>';
    document.body.append(el);
    await el.updateComplete;

    const actionsWrap = el.shadowRoot?.querySelector('.actions');
    expect(actionsWrap?.hasAttribute('hidden')).toBe(false);

    const onClose = vi.fn();
    const onFusionClose = vi.fn();
    el.addEventListener('close', (event) => {
      // CustomEvent detail carries the dismissed banner tone
      onClose((event as CustomEvent<FusionBannerCloseDetail>).detail);
    });
    el.addEventListener('fusion-close', (event) => {
      // CustomEvent detail carries the dismissed banner tone
      onFusionClose((event as CustomEvent<FusionBannerCloseDetail>).detail);
    });

    const dismissBtn = el.shadowRoot?.querySelector('fwc-icon-button');
    expect(dismissBtn).not.toBeNull();
    await dismissBtn?.updateComplete;
    dismissBtn?.shadowRoot?.querySelector('button')?.click();

    expect(onClose).toHaveBeenCalledWith({ tone: 'warning' });
    expect(onFusionClose).toHaveBeenCalledWith({ tone: 'warning' });
  });
});
