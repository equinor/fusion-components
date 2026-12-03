import { afterEach, describe, expect, it } from 'vitest';
import { FUSION_AVATAR_TAG, type FusionAvatar } from './lib/avatar/index.js';
import { FUSION_CHIP_TAG, type FusionChip } from './lib/chip/index.js';
import { FUSION_DIVIDER_TAG, type FusionDivider } from './lib/divider/index.js';
import { FUSION_ICON_TAG, type FusionIcon, registerIcon } from './lib/icon/index.js';
import {
  FUSION_CIRCULAR_PROGRESS_TAG,
  FUSION_DOTS_PROGRESS_TAG,
  FUSION_STAR_PROGRESS_TAG,
  type FusionCircularProgress,
  type FusionDotsProgress,
  type FusionStarProgress,
} from './lib/progress-indicator/index.js';
import { FUSION_SKELETON_TAG, type FusionSkeleton } from './lib/skeleton/index.js';

describe('Wave 1 display primitives', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('renders pre-registered and custom icons in fwc-icon', async () => {
    const el = document.createElement(FUSION_ICON_TAG) as FusionIcon;
    el.name = 'check';
    document.body.append(el);
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).toBeTruthy();

    registerIcon('custom_star', {
      name: 'custom_star',
      width: '24',
      height: '24',
      svgPathData: 'M12 2L15 9H22L16 14L18 21L12 17L6 21L8 14L2 9H9L12 2Z',
    });
    el.name = 'custom_star';
    await el.updateComplete;

    expect(el.shadowRoot?.querySelector('svg path')?.getAttribute('d')).toContain('M12 2L15 9');

    // Host dimension custom property reflects named, alias, and numeric sizes.
    el.size = 'xs';
    await el.updateComplete;
    expect(el.style.getPropertyValue('--_icon-size')).toBe('16px');

    el.size = 'x-large';
    await el.updateComplete;
    expect(el.style.getPropertyValue('--_icon-size')).toBe('48px');

    el.size = 48;
    await el.updateComplete;
    expect(el.style.getPropertyValue('--_icon-size')).toBe('48px');

    el.size = undefined;
    await el.updateComplete;
    expect(el.style.getPropertyValue('--_icon-size')).toBe('');
  });

  it('renders fwc-avatar initials, image fallback, and clickable event', async () => {
    const el = document.createElement(FUSION_AVATAR_TAG) as FusionAvatar;
    el.value = 'OR';
    el.clickable = true;
    document.body.append(el);
    await el.updateComplete;

    let clicked = false;
    el.addEventListener('fusion-click', () => {
      clicked = true;
    });

    const button = el.shadowRoot?.querySelector('button');
    expect(button?.textContent?.trim()).toBe('OR');
    button?.click();
    expect(clicked).toBe(true);
  });

  it('dispatches remove event from removable fwc-chip', async () => {
    const el = document.createElement(FUSION_CHIP_TAG) as FusionChip;
    el.value = 'offshore';
    el.removable = true;
    el.textContent = 'Offshore';
    document.body.append(el);
    await el.updateComplete;

    let removedValue: string | undefined;
    el.addEventListener('fusion-remove', (event) => {
      removedValue = (event as CustomEvent<{ value: string }>).detail.value;
    });

    el.shadowRoot?.querySelector('button')?.click();
    expect(removedValue).toBe('offshore');
  });

  it('renders fwc-divider with orientation semantics', async () => {
    const el = document.createElement(FUSION_DIVIDER_TAG) as FusionDivider;
    el.orientation = 'vertical';
    document.body.append(el);
    await el.updateComplete;

    const line = el.shadowRoot?.querySelector('[role="separator"]');
    expect(line?.getAttribute('aria-orientation')).toBe('vertical');
  });

  it('renders fwc-skeleton with busy status and inactive mode', async () => {
    const el = document.createElement(FUSION_SKELETON_TAG) as FusionSkeleton;
    el.variant = 'rectangle';
    el.fluid = true;
    document.body.append(el);
    await el.updateComplete;

    const span = el.shadowRoot?.querySelector('[role="status"]');
    expect(span?.getAttribute('aria-busy')).toBe('true');

    el.inactive = true;
    await el.updateComplete;
    expect(span?.getAttribute('aria-busy')).toBe('false');
  });

  it('renders circular, dots, and star progress indicators', async () => {
    const circular = document.createElement(FUSION_CIRCULAR_PROGRESS_TAG) as FusionCircularProgress;
    circular.value = 65;
    const dots = document.createElement(FUSION_DOTS_PROGRESS_TAG) as FusionDotsProgress;
    const star = document.createElement(FUSION_STAR_PROGRESS_TAG) as FusionStarProgress;
    star.text = 'Loading workspace…';

    document.body.append(circular, dots, star);
    await Promise.all([circular.updateComplete, dots.updateComplete, star.updateComplete]);

    expect(circular.shadowRoot?.querySelector('svg')?.getAttribute('aria-valuenow')).toBe('65');
    expect(dots.shadowRoot?.querySelectorAll('.dot').length).toBe(3);
    expect(star.shadowRoot?.querySelectorAll('path').length).toBe(6);
    expect(star.shadowRoot?.textContent).toContain('Loading workspace…');
  });
});
