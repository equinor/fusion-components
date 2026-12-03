import {
  accessible,
  add,
  alarm,
  apps,
  arrow_back,
  arrow_drop_down,
  arrow_drop_up,
  arrow_forward,
  blocked,
  calendar,
  call,
  camera,
  car,
  check,
  check_circle_outlined,
  chevron_down,
  chevron_left,
  chevron_right,
  chevron_up,
  close,
  code,
  comment_chat,
  comment_more,
  computer,
  copy,
  delete_to_trash,
  done,
  download,
  edit,
  email,
  error_outlined,
  external_link,
  face,
  favorite_filled,
  favorite_outlined,
  filter_alt,
  format_bold,
  format_clear,
  format_italics,
  format_list_bulleted,
  format_list_numbered,
  format_quote,
  format_strikethrough,
  help_outline,
  home,
  type IconData,
  image,
  info_circle,
  launch,
  link,
  list,
  lock,
  menu,
  more_vertical,
  notifications,
  pause,
  person,
  phone,
  place,
  play,
  redo,
  refresh,
  search,
  settings,
  share,
  star_filled,
  star_outlined,
  stop,
  table_chart,
  title,
  undo,
  upload,
  view_week,
  visibility,
  visibility_off,
  warning_outlined,
  wifi,
  wifi_off,
  world,
} from '@equinor/eds-icons';
import { css, html, LitElement, nothing, svg } from 'lit';
import { property } from 'lit/decorators.js';

export const FUSION_ICON_TAG = 'fwc-icon';

export type FusionIconName = string;
export type FusionIconSize =
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | 'x-small'
  | 'small'
  | 'medium'
  | 'large'
  | 'x-large'
  | number;

export interface FusionIconData {
  name?: string;
  width: string | number;
  height: string | number;
  svgPathData: string | string[];
}

const iconRegistry = new Map<string, FusionIconData>();

const CORE_EDS_ICONS: Record<string, IconData> = {
  accessible,
  add,
  alarm,
  apps,
  arrow_back,
  arrow_drop_down,
  arrow_drop_up,
  arrow_forward,
  blocked,
  calendar,
  call,
  camera,
  car,
  check,
  check_circle_outlined,
  chevron_down,
  chevron_left,
  chevron_right,
  chevron_up,
  close,
  code,
  comment_chat,
  comment_more,
  computer,
  copy,
  delete_to_trash,
  done,
  download,
  edit,
  email,
  error_outlined,
  external_link,
  face,
  favorite_filled,
  favorite_outlined,
  filter_alt,
  format_bold,
  format_clear,
  format_italics,
  format_list_bulleted,
  format_list_numbered,
  format_quote,
  format_strikethrough,
  help_outline,
  home,
  image,
  info_circle,
  launch,
  link,
  list,
  location: place,
  lock,
  menu,
  more_vertical,
  notifications,
  pause,
  person,
  phone,
  place,
  play,
  redo,
  refresh,
  search,
  settings,
  share,
  star_filled,
  star_outlined,
  stop,
  table_chart,
  title,
  undo,
  upload,
  view_week,
  visibility,
  visibility_off,
  warning_outlined,
  wifi,
  wifi_off,
  world,
};

for (const [iconName, iconData] of Object.entries(CORE_EDS_ICONS)) {
  iconRegistry.set(iconName, iconData);
}

/** Registers a single icon definition in the `<fwc-icon>` registry. */
export function registerIcon(name: string, data: FusionIconData): void {
  iconRegistry.set(name, data);
}

/** Registers multiple EDS or custom icon definitions in the `<fwc-icon>` registry. */
export function registerIcons(icons: Record<string, FusionIconData>): void {
  for (const [iconName, data] of Object.entries(icons)) {
    iconRegistry.set(iconName, data);
  }
}

/** Looks up a registered icon by name. */
export function getIcon(name: string): FusionIconData | undefined {
  return iconRegistry.get(name);
}

/** Returns the list of currently registered icon names. */
export function listRegisteredIcons(): string[] {
  return [...iconRegistry.keys()];
}

const SIZE_MAP: Record<Exclude<FusionIconSize, number>, string> = {
  xs: '16px',
  sm: '18px',
  md: '24px',
  lg: '32px',
  xl: '48px',
  'x-small': '16px',
  small: '18px',
  medium: '24px',
  large: '32px',
  'x-large': '48px',
};

/**
 * Fusion icon component powered by tree-shakeable EDS icon definitions.
 *
 * Accepts either a registered icon `name` (or `icon` alias), direct EDS `data`,
 * raw `svgPathData`, or slotted SVG content.
 *
 * @element fwc-icon
 * @slot - Fallback custom SVG content when no icon name or data is provided.
 */
export class FusionIcon extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      line-height: 0;
      width: var(--fusion-icon-size, var(--fwc-icon-size, var(--_icon-size, 1.5em)));
      height: var(--fusion-icon-size, var(--fwc-icon-size, var(--_icon-size, 1.5em)));
      color: currentColor;
      flex-shrink: 0;
    }

    ::slotted(svg),
    svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
      display: block;
    }
  `;

  /** Registered icon name (for example `search`, `close`, `settings`). */
  @property({ type: String, reflect: true })
  name?: string;

  /** Backwards-compatible alias for `name` (matches `fwc-icon`). */
  @property({ type: String, reflect: true })
  icon?: string;

  /** Direct tree-shakeable EDS `IconData` object. */
  @property({ attribute: false })
  data?: FusionIconData;

  /** Optional raw SVG `<path d="...">` string (24x24 viewBox). */
  @property({ type: String, attribute: 'svg-path-data' })
  svgPathData?: string;

  /** Preset size token or pixel number. Omit to inherit `1.5em` (like `fwc-icon`). */
  @property({ reflect: true })
  size?: FusionIconSize;

  /** Optional icon type (e.g. `eds`), preserved for upstream `fwc-icon` compatibility. */
  @property({ type: String })
  type?: string;

  /** Accessible label. Omit for purely decorative icons (`aria-hidden="true"`). */
  @property({ type: String })
  label?: string;

  private resolveIconData(): FusionIconData | undefined {
    if (this.data) {
      return this.data;
    }
    if (this.svgPathData) {
      return { width: 24, height: 24, svgPathData: this.svgPathData };
    }
    const lookup = this.name ?? this.icon;
    if (lookup) {
      return iconRegistry.get(lookup);
    }
    return undefined;
  }

  private resolveDimension(): string | undefined {
    if (this.size === undefined || this.size === null || String(this.size) === '') {
      return undefined;
    }
    if (typeof this.size === 'number' && Number.isFinite(this.size)) {
      return `${this.size}px`;
    }
    const raw = String(this.size);
    const asNumber = Number(raw);
    if (raw !== '' && Number.isFinite(asNumber) && asNumber > 0) {
      return `${asNumber}px`;
    }
    return SIZE_MAP[this.size as Exclude<FusionIconSize, number>] ?? SIZE_MAP.md;
  }

  protected override updated(changed: Map<PropertyKey, unknown>): void {
    if (changed.has('size')) {
      const dim = this.resolveDimension();
      if (dim) {
        this.style.setProperty('--_icon-size', dim);
      } else {
        this.style.removeProperty('--_icon-size');
      }
    }
  }

  override render() {
    const resolved = this.resolveIconData();
    const isDecorative = !this.label;

    if (!resolved) {
      return html`<slot></slot>`;
    }

    const paths = Array.isArray(resolved.svgPathData)
      ? resolved.svgPathData
      : [resolved.svgPathData];

    return svg`
      <svg
        part="svg"
        viewBox="0 0 ${resolved.width} ${resolved.height}"
        role=${this.label ? 'img' : nothing}
        aria-label=${this.label ?? nothing}
        aria-hidden=${isDecorative ? 'true' : nothing}
      >
        ${paths.map((d) => svg`<path fill-rule="evenodd" clip-rule="evenodd" d=${d}></path>`)}
      </svg>
    `;
  }
}

export function defineFusionIcon(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_ICON_TAG)) {
    customElements.define(FUSION_ICON_TAG, FusionIcon);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_ICON_TAG]: FusionIcon;
  }
}
