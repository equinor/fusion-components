import { html, LitElement, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import { themeTokensCss } from './theme-tokens.generated.js';

export const FUSION_THEME_TAG = 'fwc-theme';

export type FusionColorScheme = 'light' | 'dark' | 'auto';
export type FusionThemeDensity = 'spacious' | 'comfortable';

const EQUINOR_FONT_LINK_ID = 'fwc-equinor-font-css';
const EQUINOR_FONT_HREF = 'https://cdn.eds.equinor.com/font/equinor-font.css';

/**
 * Scoped Equinor Design System v2 token provider web component.
 *
 * Adopts EDS v2 CSS custom properties on `:host` via Lit's constructable
 * `CSSStyleSheet`, so descendants inherit full Light/Dark/Auto EDS v2 tokens
 * with zero global `:root` pollution and zero external `<link>` tags required.
 * Nested `<fwc-theme color-scheme="dark">` inside `<fwc-theme color-scheme="light">`
 * (and vice versa) re-binds all semantic color aliases automatically.
 *
 * @element fwc-theme
 * @slot - Components inheriting the scoped EDS v2 theme tokens.
 */
export class FusionTheme extends LitElement {
  static override styles = [themeTokensCss];

  /** Active EDS v2 color scheme (`"light"`, `"dark"`, or `"auto"` matching OS preference). */
  @property({ type: String, attribute: 'color-scheme', reflect: true })
  colorScheme: FusionColorScheme = 'light';

  /** EDS v2 spacing density (`"spacious"` or `"comfortable"`). */
  @property({ type: String, reflect: true })
  density: FusionThemeDensity = 'spacious';

  /**
   * Opt-in flag to inject the Equinor web font stylesheet into `document.head`.
   * Defaults to `false` so offline, sandboxed, and strict-CSP hosts never make
   * unexpected external font network requests.
   */
  @property({ type: Boolean, attribute: 'load-font', reflect: true })
  loadFont = false;

  #mediaQuery?: MediaQueryList;
  #onMediaChange = () => {
    this.#syncDataAttributes();
  };

  override connectedCallback(): void {
    super.connectedCallback();
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      this.#mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      this.#mediaQuery.addEventListener?.('change', this.#onMediaChange);
    }
    this.#syncDataAttributes();
    if (this.loadFont) {
      this.#ensureEquinorFont();
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.#mediaQuery?.removeEventListener?.('change', this.#onMediaChange);
    this.#mediaQuery = undefined;
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('colorScheme') || changed.has('density')) {
      this.#syncDataAttributes();
    }
    if (changed.has('loadFont') && this.loadFont) {
      this.#ensureEquinorFont();
    }
  }

  #syncDataAttributes(): void {
    const resolvedScheme =
      this.colorScheme === 'auto'
        ? this.#mediaQuery?.matches
          ? 'dark'
          : 'light'
        : this.colorScheme;

    if (this.getAttribute('data-color-scheme') !== resolvedScheme) {
      this.setAttribute('data-color-scheme', resolvedScheme);
    }
    if (this.getAttribute('data-density') !== this.density) {
      this.setAttribute('data-density', this.density);
    }
  }

  #ensureEquinorFont(): void {
    if (typeof document === 'undefined' || document.getElementById(EQUINOR_FONT_LINK_ID)) {
      return;
    }
    const link = document.createElement('link');
    link.id = EQUINOR_FONT_LINK_ID;
    link.rel = 'stylesheet';
    link.href = EQUINOR_FONT_HREF;
    document.head.appendChild(link);
  }

  override render() {
    return html`<slot></slot>`;
  }
}

export function defineFusionTheme(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_THEME_TAG)) {
    customElements.define(FUSION_THEME_TAG, FusionTheme);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_THEME_TAG]: FusionTheme;
  }
}
