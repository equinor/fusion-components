import { css, html, LitElement, type PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';
import {
  defineFusionTab,
  FUSION_TAB_TAG,
  type FusionTab,
  type FusionTabSelectRequestDetail,
} from './fusion-tab.js';
import {
  defineFusionTabPanel,
  FUSION_TAB_PANEL_TAG,
  type FusionTabPanel,
} from './fusion-tab-panel.js';

export const FUSION_TABS_TAG = 'fwc-tabs';

export type FusionTabsVariant = 'default' | 'fullWidth' | 'minWidth';

export interface FusionTabsChangeDetail {
  index: number;
  tabKey?: string;
}

const displayLineConverter = {
  fromAttribute: (value: string | null): boolean => value !== null && value !== 'false',
  toAttribute: (value: boolean): string | null => (value ? '' : null),
};

/**
 * Accessible tabs container coordinating `<fwc-tab>` triggers and `<fwc-tab-panel>` content.
 * Supports left/right tab alignment, scrollable tab strips, `fullWidth` and `minWidth` variants,
 * bottom divider line, fixed panel heights, WAI-ARIA keyboard navigation, and optional URL query sync.
 *
 * @element fwc-tabs
 * @slot tab - Left-aligned `<fwc-tab>` elements (assigned automatically).
 * @slot tab-right - Right-aligned `<fwc-tab align="right">` elements (assigned automatically).
 * @slot panel - `<fwc-tab-panel>` elements (assigned automatically).
 * @fires change - Dispatched when the active tab changes with `{ index, tabKey }`.
 */
export class FusionTabs extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .tablist {
      display: flex;
      align-items: stretch;
      position: relative;
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: thin;
    }

    :host([display-line]) .tablist {
      border-bottom: 2px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    :host([display-line]) ::slotted(fwc-tab) {
      margin-bottom: -2px;
    }

    ::slotted(fwc-tab) {
      flex-shrink: 0;
    }

    :host([variant='fullWidth']) ::slotted(fwc-tab) {
      flex: 1 1 0;
    }

    :host([variant='fullWidth']) .spacer {
      display: none;
    }

    :host([variant='minWidth']) ::slotted(fwc-tab) {
      flex: 0 1 auto;
      min-width: 0;
      padding-inline: var(--eds-spacing-horizontal-sm, 12px);
    }

    .spacer {
      flex: 1 1 auto;
      min-width: 0;
      pointer-events: none;
    }

    .panels {
      display: block;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }
  `;

  @property({ type: Number, reflect: true, attribute: 'active-index' })
  activeIndex = 0;

  @property({ attribute: 'active-tab' })
  activeTab?: string | number;

  @property({ type: String, reflect: true })
  variant: FusionTabsVariant = 'default';

  @property({ type: Boolean, reflect: true })
  scrollable = false;

  @property({
    reflect: true,
    attribute: 'display-line',
    converter: displayLineConverter,
  })
  displayLine = true;

  @property({ type: String, attribute: 'panel-height' })
  panelHeight?: string;

  @property({ type: String, attribute: 'url-param' })
  urlParam?: string;

  private initializedUrlSync = false;

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('fwc-tab-select', this.handleTabSelectEvent as EventListener);
    this.addEventListener('keydown', this.handleKeyDown);
    if (typeof window !== 'undefined') {
      window.addEventListener('popstate', this.handlePopState);
    }
  }

  override disconnectedCallback(): void {
    this.removeEventListener('fwc-tab-select', this.handleTabSelectEvent as EventListener);
    this.removeEventListener('keydown', this.handleKeyDown);
    if (typeof window !== 'undefined') {
      window.removeEventListener('popstate', this.handlePopState);
    }
    super.disconnectedCallback();
  }

  protected override firstUpdated(): void {
    this.initializeFromUrlOrProps();
    this.syncChildren();
  }

  protected override updated(changedProperties: PropertyValues<this>): void {
    super.updated(changedProperties);
    if (
      changedProperties.has('activeTab') ||
      changedProperties.has('activeIndex') ||
      changedProperties.has('urlParam')
    ) {
      if (changedProperties.has('urlParam') && this.urlParam && !this.initializedUrlSync) {
        this.initializeFromUrlOrProps();
      } else if (changedProperties.has('activeTab') && this.activeTab !== undefined) {
        const resolved = this.resolveTabIndex(this.activeTab);
        if (resolved !== -1 && resolved !== this.activeIndex) {
          this.activeIndex = resolved;
        }
      } else if (changedProperties.has('activeIndex')) {
        const currentTab = this.getOrderedTabs()[this.activeIndex];
        if (currentTab) {
          this.activeTab = currentTab.tabKey ?? this.activeIndex;
        }
      }
      this.syncChildren();
    }
  }

  /** Programmatically selects a tab by numeric index or `tabKey`. */
  public selectTab(keyOrIndex: string | number): void {
    const index = this.resolveTabIndex(keyOrIndex);
    if (index !== -1) {
      this.activateIndex(index, { emit: true, focus: false });
    }
  }

  private getOrderedTabs(): FusionTab[] {
    const directTabs = Array.from(this.children).filter(
      (el): el is FusionTab => el.tagName.toLowerCase() === FUSION_TAB_TAG,
    );
    const left: FusionTab[] = [];
    const right: FusionTab[] = [];
    for (const tab of directTabs) {
      if (tab.align === 'right') {
        right.push(tab);
      } else {
        left.push(tab);
      }
    }
    return [...left, ...right];
  }

  private getPanels(): FusionTabPanel[] {
    return Array.from(this.children).filter(
      (el): el is FusionTabPanel => el.tagName.toLowerCase() === FUSION_TAB_PANEL_TAG,
    );
  }

  private resolveTabIndex(keyOrIndex: string | number): number {
    const tabs = this.getOrderedTabs();
    if (tabs.length === 0) {
      return -1;
    }

    if (typeof keyOrIndex === 'string') {
      const byKey = tabs.findIndex((t) => t.tabKey === keyOrIndex);
      if (byKey !== -1) {
        return byKey;
      }
      if (/^\d+$/.test(keyOrIndex)) {
        const parsed = Number.parseInt(keyOrIndex, 10);
        if (parsed >= 0 && parsed < tabs.length) {
          return parsed;
        }
      }
      return -1;
    }

    if (typeof keyOrIndex === 'number' && Number.isInteger(keyOrIndex)) {
      if (keyOrIndex >= 0 && keyOrIndex < tabs.length) {
        return keyOrIndex;
      }
    }
    return -1;
  }

  private readUrlParamValue(): string | null {
    if (!this.urlParam || typeof window === 'undefined') {
      return null;
    }
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get(this.urlParam);
    } catch {
      return null;
    }
  }

  private writeUrlParamValue(value: string): void {
    if (!this.urlParam || typeof window === 'undefined' || !window.history?.replaceState) {
      return;
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set(this.urlParam, value);
      window.history.replaceState(window.history.state, '', url.toString());
    } catch {
      // Ignore restricted history/URL environments
    }
  }

  private readonly handlePopState = (): void => {
    const paramValue = this.readUrlParamValue();
    if (paramValue === null) {
      return;
    }
    const index = this.resolveTabIndex(paramValue);
    if (index !== -1 && index !== this.activeIndex) {
      this.activateIndex(index, { emit: true, focus: false, syncUrl: false });
    }
  };

  private readonly handleTabSelectEvent = (
    event: CustomEvent<FusionTabSelectRequestDetail>,
  ): void => {
    event.stopPropagation();
    const tabs = this.getOrderedTabs();
    const index = tabs.indexOf(event.detail.tab);
    if (index !== -1) {
      this.activateIndex(index, { emit: true, focus: false });
    }
  };

  private initializeFromUrlOrProps(): void {
    const tabs = this.getOrderedTabs();
    if (tabs.length === 0) {
      return;
    }

    if (!this.initializedUrlSync && this.urlParam) {
      this.initializedUrlSync = true;
      const paramValue = this.readUrlParamValue();
      if (paramValue !== null) {
        const fromUrl = this.resolveTabIndex(paramValue);
        if (fromUrl !== -1) {
          this.activeIndex = fromUrl;
          this.activeTab = tabs[fromUrl]?.tabKey ?? fromUrl;
          return;
        }
      }
    }

    if (this.activeTab !== undefined) {
      const fromProp = this.resolveTabIndex(this.activeTab);
      if (fromProp !== -1) {
        this.activeIndex = fromProp;
      }
    } else if (typeof this.activeIndex !== 'number' || !Number.isInteger(this.activeIndex)) {
      this.activeIndex = 0;
    }
  }

  private handleSlotChange(): void {
    const tabs = this.getOrderedTabs();
    if (tabs.length === 0) {
      return;
    }

    this.initializeFromUrlOrProps();
    this.syncChildren();
  }

  private activateIndex(
    index: number,
    options: { emit: boolean; focus: boolean; syncUrl?: boolean },
  ): void {
    const tabs = this.getOrderedTabs();
    const target = tabs[index];
    if (!target || target.disabled) {
      return;
    }

    const changed = index !== this.activeIndex;
    this.activeIndex = index;
    this.activeTab = target.tabKey ?? index;
    this.syncChildren();

    if (options.focus) {
      target.focus();
      target.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
    }

    if (options.syncUrl !== false && this.urlParam) {
      this.writeUrlParamValue(target.tabKey ?? String(index));
    }

    if (options.emit && changed) {
      this.dispatchEvent(
        new CustomEvent<FusionTabsChangeDetail>('change', {
          detail: {
            index,
            ...(target.tabKey !== undefined ? { tabKey: target.tabKey } : {}),
          },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  private syncChildren(): void {
    const tabs = this.getOrderedTabs();
    const panels = this.getPanels();
    if (tabs.length === 0) {
      return;
    }

    let resolvedIndex =
      typeof this.activeIndex === 'number' && Number.isInteger(this.activeIndex)
        ? this.activeIndex
        : 0;
    if (resolvedIndex < 0 || resolvedIndex >= tabs.length) {
      resolvedIndex = 0;
    }

    const activeTabEl = tabs[resolvedIndex];
    const activeTabKey = activeTabEl?.tabKey;

    tabs.forEach((tab, idx) => {
      const isActive = idx === resolvedIndex;
      tab.active = isActive;

      const matchingPanel =
        tab.tabKey !== undefined
          ? (panels.find((panel) => panel.tabKey === tab.tabKey) ?? panels[idx])
          : panels[idx];

      if (matchingPanel) {
        if (matchingPanel.id) {
          tab.setAttribute('aria-controls', matchingPanel.id);
        }
        if (tab.id) {
          matchingPanel.setAttribute('aria-labelledby', tab.id);
        }
      }
    });

    panels.forEach((panel, idx) => {
      const isActive =
        activeTabKey !== undefined && panel.tabKey !== undefined
          ? panel.tabKey === activeTabKey
          : idx === resolvedIndex;
      panel.active = isActive;
    });
  }

  private findNextEnabledIndex(tabs: FusionTab[], startIndex: number, step: 1 | -1): number {
    const count = tabs.length;
    for (let offset = 1; offset <= count; offset += 1) {
      const candidate = (startIndex + step * offset + count) % count;
      if (!tabs[candidate]?.disabled) {
        return candidate;
      }
    }
    return startIndex;
  }

  private readonly handleKeyDown = (event: KeyboardEvent): void => {
    if (event.defaultPrevented) {
      return;
    }
    const tabs = this.getOrderedTabs();
    if (tabs.length === 0) {
      return;
    }

    const path = event.composedPath();
    const tablistEl = this.shadowRoot?.querySelector('[role="tablist"]');
    const focusedIndex = tabs.findIndex((tab) => path.includes(tab));
    const inTablist = focusedIndex !== -1 || Boolean(tablistEl && path.includes(tablistEl));
    if (!inTablist) {
      return;
    }

    const fallbackIndex =
      typeof this.activeIndex === 'number' && Number.isInteger(this.activeIndex)
        ? this.activeIndex
        : 0;
    const currentIndex = focusedIndex !== -1 ? focusedIndex : fallbackIndex;

    let nextIndex: number | undefined;
    switch (event.key) {
      case 'ArrowRight':
        nextIndex = this.findNextEnabledIndex(tabs, currentIndex, 1);
        break;
      case 'ArrowLeft':
        nextIndex = this.findNextEnabledIndex(tabs, currentIndex, -1);
        break;
      case 'Home':
        nextIndex = tabs.findIndex((tab) => !tab.disabled);
        break;
      case 'End':
        for (let i = tabs.length - 1; i >= 0; i -= 1) {
          if (!tabs[i]?.disabled) {
            nextIndex = i;
            break;
          }
        }
        break;
      case 'Enter':
      case ' ':
        if (focusedIndex !== -1 && !tabs[focusedIndex]?.disabled) {
          event.preventDefault();
          this.activateIndex(focusedIndex, { emit: true, focus: true });
        }
        return;
      default:
        return;
    }

    if (nextIndex !== undefined && nextIndex !== -1) {
      event.preventDefault();
      this.activateIndex(nextIndex, { emit: true, focus: true });
    }
  };

  override render() {
    const panelStyle = this.panelHeight
      ? `height: ${this.panelHeight}; overflow-y: auto; overflow-x: hidden;`
      : '';

    return html`
      <div class="tablist" role="tablist" part="tablist" @keydown=${this.handleKeyDown}>
        <slot name="tab" @slotchange=${this.handleSlotChange}></slot>
        <span class="spacer" aria-hidden="true"></span>
        <slot name="tab-right" @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div class="panels" part="panels" style=${panelStyle}>
        <slot name="panel" @slotchange=${this.handleSlotChange}></slot>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `;
  }
}

export function defineFusionTabs(): void {
  defineFusionTab();
  defineFusionTabPanel();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_TABS_TAG)) {
    customElements.define(FUSION_TABS_TAG, FusionTabs);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_TABS_TAG]: FusionTabs;
  }
}
