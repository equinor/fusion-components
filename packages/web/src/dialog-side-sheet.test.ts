import { afterEach, describe, expect, it, vi } from 'vitest';
import './lib/dialog/index.js';
import './lib/side-sheet/index.js';
import type { FusionDialog, FusionDialogCloseDetail } from './lib/dialog/fusion-dialog.js';
import type {
  FusionSideSheet,
  FusionSideSheetCloseDetail,
  FusionSideSheetResizeDetail,
} from './lib/side-sheet/fusion-side-sheet.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('fwc-dialog', () => {
  it('opens and closes cleanly while syncing open state and native dialog attribute', async () => {
    const dialog = document.createElement('fwc-dialog') as FusionDialog;
    dialog.heading = 'Confirm delete';
    dialog.innerHTML = '<p>Are you sure?</p><button slot="actions">Confirm</button>';
    document.body.append(dialog);
    await dialog.updateComplete;

    const native = dialog.shadowRoot?.querySelector('dialog');
    expect(native?.hasAttribute('open')).toBe(false);

    dialog.open = true;
    await dialog.updateComplete;
    expect(native?.hasAttribute('open')).toBe(true);
    expect(dialog.shadowRoot?.querySelector('.heading')?.textContent).toBe('Confirm delete');
    expect(dialog.shadowRoot?.querySelector('.actions')?.hasAttribute('hidden')).toBe(false);

    const onClose = vi.fn();
    const onFusionClose = vi.fn();
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('fusion-close', onFusionClose);

    dialog.shadowRoot?.querySelector<HTMLElement>('.close-btn')?.click();
    await dialog.updateComplete;

    expect(dialog.open).toBe(false);
    expect(native?.hasAttribute('open')).toBe(false);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(onFusionClose).toHaveBeenCalledTimes(1);
    const closeEvent = onClose.mock.calls[0]?.[0] as
      | CustomEvent<FusionDialogCloseDetail>
      | undefined;
    expect(closeEvent?.detail.reason).toBe('close-button');
  });

  it('supports Escape and backdrop dismissal when dismissible, and blocks when false', async () => {
    const dialog = document.createElement('fwc-dialog') as FusionDialog;
    dialog.open = true;
    document.body.append(dialog);
    await dialog.updateComplete;

    const closeReasons: string[] = [];
    dialog.addEventListener('close', (e) => {
      closeReasons.push((e as CustomEvent<FusionDialogCloseDetail>).detail.reason);
    });

    // Escape dismisses when dismissible=true
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    await dialog.updateComplete;
    expect(dialog.open).toBe(false);
    expect(closeReasons).toEqual(['escape']);

    // Reopen and test backdrop click (clicking native <dialog> directly)
    dialog.open = true;
    await dialog.updateComplete;
    const native = dialog.shadowRoot?.querySelector('dialog');
    native?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await dialog.updateComplete;
    expect(dialog.open).toBe(false);
    expect(closeReasons).toEqual(['escape', 'backdrop']);

    // Reopen with isDismissable=false -> Escape and backdrop must not close
    dialog.isDismissable = false;
    dialog.open = true;
    await dialog.updateComplete;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    native?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await dialog.updateComplete;
    expect(dialog.open).toBe(true);
    expect(closeReasons).toEqual(['escape', 'backdrop']);
  });

  it('reflects size presets and supports cancelable Escape cancel event', async () => {
    const dialog = document.createElement('fwc-dialog') as FusionDialog;
    dialog.size = 'lg';
    dialog.open = true;
    document.body.append(dialog);
    await dialog.updateComplete;

    expect(dialog.getAttribute('size')).toBe('lg');

    dialog.addEventListener('cancel', (e) => e.preventDefault());
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    await dialog.updateComplete;
    expect(dialog.open).toBe(true);
  });
});

describe('fwc-side-sheet', () => {
  it('renders panel, indicator, heading, sub-heading, and closes via scrim, Escape, and close button', async () => {
    const sheet = document.createElement('fwc-side-sheet') as FusionSideSheet;
    sheet.heading = 'Asset details';
    sheet.subHeading = 'North Sea';
    sheet.indicatorColor = '#007079';
    sheet.innerHTML = '<p>Sheet body</p>';
    document.body.append(sheet);
    await sheet.updateComplete;

    expect(sheet.shadowRoot?.querySelector('.panel')).toBeNull();

    sheet.isOpen = true;
    await sheet.updateComplete;
    expect(sheet.open).toBe(true);
    expect(sheet.shadowRoot?.querySelector('.title')?.textContent).toBe('Asset details');
    expect(sheet.shadowRoot?.querySelector('.subtitle')?.textContent).toBe('North Sea');
    expect(
      sheet.shadowRoot?.querySelector<HTMLElement>('.indicator')?.style.backgroundColor,
    ).toMatch(/^(#007079|rgb\(0, 112, 121\))$/i);

    const reasons: string[] = [];
    sheet.addEventListener('fusion-close', (e) => {
      reasons.push((e as CustomEvent<FusionSideSheetCloseDetail>).detail.reason);
    });

    // Scrim click closes
    sheet.shadowRoot?.querySelector<HTMLElement>('.scrim')?.click();
    await sheet.updateComplete;
    expect(sheet.open).toBe(false);
    expect(reasons).toEqual(['backdrop']);

    // Escape closes
    sheet.open = true;
    await sheet.updateComplete;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    await sheet.updateComplete;
    expect(sheet.open).toBe(false);
    expect(reasons).toEqual(['backdrop', 'escape']);

    // Non-dismissible ignores Escape and scrim
    sheet.isDismissable = false;
    sheet.open = true;
    await sheet.updateComplete;
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    sheet.shadowRoot?.querySelector<HTMLElement>('.scrim')?.click();
    await sheet.updateComplete;
    expect(sheet.open).toBe(true);

    // Close button still closes
    sheet.shadowRoot?.querySelector<HTMLElement>('[part="close-button"]')?.click();
    await sheet.updateComplete;
    expect(sheet.open).toBe(false);
    expect(reasons).toEqual(['backdrop', 'escape', 'close-button']);
  });

  it('supports pointer drag resizing clamped between minWidth and maxWidth/viewport', async () => {
    const sheet = document.createElement('fwc-side-sheet') as FusionSideSheet;
    sheet.minWidth = 400;
    sheet.maxWidth = 700;
    sheet.open = true;
    document.body.append(sheet);
    await sheet.updateComplete;

    expect(sheet.currentWidth).toBe(400);

    const resizeSpy = vi.fn();
    sheet.addEventListener('fusion-resize', resizeSpy);

    const handle = sheet.shadowRoot?.querySelector<HTMLElement>('.resize-handle');
    expect(handle).not.toBeNull();

    // Drag left by 150px -> 400 + 150 = 550
    handle?.dispatchEvent(
      new PointerEvent('pointerdown', { clientX: 600, button: 0, bubbles: true }),
    );
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: 450 }));
    window.dispatchEvent(new PointerEvent('pointerup', { clientX: 450 }));
    await sheet.updateComplete;

    expect(sheet.currentWidth).toBe(550);
    expect(resizeSpy).toHaveBeenCalledTimes(1);
    const resizeEvent = resizeSpy.mock.calls[0]?.[0] as
      | CustomEvent<FusionSideSheetResizeDetail>
      | undefined;
    expect(resizeEvent?.detail.width).toBe(550);

    // Drag far left -> clamps to maxWidth (700)
    handle?.dispatchEvent(
      new PointerEvent('pointerdown', { clientX: 500, button: 0, bubbles: true }),
    );
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: 0 }));
    window.dispatchEvent(new PointerEvent('pointerup', { clientX: 0 }));
    await sheet.updateComplete;
    expect(sheet.currentWidth).toBe(700);

    // Drag far right -> clamps to minWidth (400)
    handle?.dispatchEvent(
      new PointerEvent('pointerdown', { clientX: 200, button: 0, bubbles: true }),
    );
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: 900 }));
    window.dispatchEvent(new PointerEvent('pointerup', { clientX: 900 }));
    await sheet.updateComplete;
    expect(sheet.currentWidth).toBe(400);
  });

  it('toggles fullscreen mode when enableFullscreen is enabled', async () => {
    const sheet = document.createElement('fwc-side-sheet') as FusionSideSheet;
    sheet.enableFullscreen = true;
    sheet.open = true;
    document.body.append(sheet);
    await sheet.updateComplete;

    const fsButton = sheet.shadowRoot?.querySelector<HTMLElement>('[part="fullscreen-button"]');
    expect(fsButton).not.toBeNull();
    expect(sheet.isFullscreen).toBe(false);

    fsButton?.click();
    await sheet.updateComplete;
    expect(sheet.isFullscreen).toBe(true);
    expect(sheet.shadowRoot?.querySelector('.panel')?.classList.contains('fullscreen')).toBe(true);

    fsButton?.click();
    await sheet.updateComplete;
    expect(sheet.isFullscreen).toBe(false);
  });
});
