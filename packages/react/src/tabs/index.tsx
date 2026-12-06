import {
  FUSION_TAB_PANEL_TAG,
  FUSION_TAB_TAG,
  FUSION_TABS_TAG,
  FusionTab,
  type FusionTabAlign,
  FusionTabPanel,
  FusionTabs,
  type FusionTabsChangeDetail,
  type FusionTabsVariant,
} from '@equinor/fusion-components-web/tabs';
import { createComponent, type EventName } from '@lit/react';
import * as React from 'react';

const BaseTabs = /* @__PURE__ */ createComponent({
  tagName: FUSION_TABS_TAG,
  elementClass: FusionTabs,
  react: React,
  events: {
    // EventName casts are required by @lit/react to type custom element event handlers.
    onChange: 'change' as EventName<CustomEvent<FusionTabsChangeDetail>>,
  },
});

const BaseTab = /* @__PURE__ */ createComponent({
  tagName: FUSION_TAB_TAG,
  elementClass: FusionTab,
  react: React,
});

const BaseTabPanel = /* @__PURE__ */ createComponent({
  tagName: FUSION_TAB_PANEL_TAG,
  elementClass: FusionTabPanel,
  react: React,
});

export interface TabContextValue {
  readonly activeTab: number;
  readonly activeTabKey?: string;
  readonly tabs: readonly string[];
  readonly setActiveTabIndex: (tabIndex: number) => void;
  readonly setActiveTab: (tabId: string) => void;
  readonly registerTabs: (tabKeys: string[]) => void;
  readonly urlParam?: string;
}

const TabContext = React.createContext<TabContextValue | undefined>(undefined);

export interface UseActiveTab {
  readonly activeTab: number;
  readonly activeTabKey?: string;
  readonly setActiveTabIndex: (tabIndex: number) => void;
  readonly setActiveTab: (tabId: string) => void;
}

/**
 * Returns the active tab state and navigation setters from the nearest `<TabProvider>`.
 */
export function useActiveTab(): UseActiveTab {
  const ctx = React.useContext(TabContext);
  if (!ctx) {
    throw new Error('useActiveTab must be used within a TabProvider');
  }
  return {
    activeTab: ctx.activeTab,
    activeTabKey: ctx.activeTabKey,
    setActiveTabIndex: ctx.setActiveTabIndex,
    setActiveTab: ctx.setActiveTab,
  };
}

export interface TabProps {
  /** Unique key identifying this tab (alias for `tabKey`). */
  readonly id?: string;
  /** Unique key identifying this tab. */
  readonly tabKey?: string;
  /** Tab label rendered in the tab strip. Falls back to `children` in explicit `<Tab>` + `<TabPanel>` mode. */
  readonly title?: React.ReactNode;
  /** Optional panel content component (upstream `fusion-react-tabs` compatibility). */
  readonly component?: React.ReactNode;
  /** Aligns this tab to the right side of the tab strip (shorthand for `align="right"`). */
  readonly right?: boolean;
  /** Horizontal alignment inside the tab strip. */
  readonly align?: FusionTabAlign;
  /** Disables user selection of this tab. */
  readonly disabled?: boolean;
  /** Marks the tab as active when used standalone. */
  readonly active?: boolean;
  /** Panel content (in compound `<Tabs><Tab title="...">{content}</Tab></Tabs>` mode) or tab label (with `<TabPanel>`). */
  readonly children?: React.ReactNode;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

/**
 * Tab item for `<Tabs>` and `<TabProvider>`.
 * Supports both compound `<Tab title="Overview"><PanelContent /></Tab>` ergonomics
 * and explicit `<Tab tabKey="overview">Overview</Tab>` paired with `<TabPanel tabKey="overview">`.
 */
export function Tab({
  id,
  tabKey,
  title,
  right,
  align,
  disabled,
  active,
  children,
  className,
  style,
}: TabProps): React.ReactElement {
  const resolvedKey = tabKey ?? id;
  const resolvedAlign: FusionTabAlign = align ?? (right ? 'right' : 'left');
  return (
    <BaseTab
      tabKey={resolvedKey}
      title={typeof title === 'string' ? title : undefined}
      align={resolvedAlign}
      disabled={disabled}
      active={active}
      className={className}
      style={style}
    >
      {title ?? children}
    </BaseTab>
  );
}

export type TabPanelProps = React.ComponentProps<typeof BaseTabPanel>;

/**
 * Tab panel container for explicit `<Tab>` + `<TabPanel>` composition.
 */
export const TabPanel = BaseTabPanel;

export interface TabsProps {
  readonly activeIndex?: number;
  readonly activeTab?: string | number;
  readonly variant?: FusionTabsVariant;
  readonly scrollable?: boolean;
  readonly displayLine?: boolean;
  readonly panelHeight?: string | number;
  /** Alias for `panelHeight` (upstream `fusion-react-tabs` compatibility). */
  readonly height?: string | number;
  /** Optional URL query parameter name to sync with the active tab. */
  readonly urlParam?: string;
  readonly onChange?: (event: CustomEvent<FusionTabsChangeDetail>) => void;
  readonly children?: React.ReactNode;
  readonly className?: string;
  readonly style?: React.CSSProperties;
}

function isTabElement(node: React.ReactNode): node is React.ReactElement<TabProps> {
  return React.isValidElement(node) && node.type === Tab;
}

function isTabPanelElement(node: React.ReactNode): node is React.ReactElement<TabPanelProps> {
  return React.isValidElement(node) && node.type === TabPanel;
}

function normalizeHeight(value?: string | number): string | undefined {
  if (value === undefined) {
    return undefined;
  }
  return typeof value === 'number' ? `${value}px` : value;
}

/**
 * Accessible EDS v2 Tabs component wrapping `<fwc-tabs>`.
 * Automatically supports both compound `<Tabs><Tab title="..."><content/></Tab></Tabs>`
 * and explicit `<Tabs><Tab>...</Tab><TabPanel>...</TabPanel></Tabs>` composition.
 */
export function Tabs({
  activeIndex,
  activeTab,
  variant = 'default',
  scrollable = false,
  displayLine = true,
  panelHeight,
  height,
  urlParam,
  onChange,
  children,
  className,
  style,
}: TabsProps): React.ReactElement {
  const ctx = React.useContext(TabContext);
  const childArray = React.Children.toArray(children);

  const hasExplicitPanels = childArray.some(isTabPanelElement);
  const tabElements = childArray.filter(isTabElement);
  const useCompoundMode =
    !hasExplicitPanels &&
    tabElements.length > 0 &&
    tabElements.every(
      (el) =>
        el.props.title !== undefined ||
        el.props.component !== undefined ||
        el.props.children !== undefined,
    );

  const orderedCompoundTabs = React.useMemo(() => {
    if (!useCompoundMode) {
      return [];
    }
    const left: React.ReactElement<TabProps>[] = [];
    const right: React.ReactElement<TabProps>[] = [];
    for (const el of tabElements) {
      if (el.props.right || el.props.align === 'right') {
        right.push(el);
      } else {
        left.push(el);
      }
    }
    return [...left, ...right];
  }, [useCompoundMode, tabElements]);

  const tabKeysSignature = React.useMemo(() => {
    const source = useCompoundMode ? orderedCompoundTabs : tabElements;
    return source.map((el, idx) => el.props.tabKey ?? el.props.id ?? String(idx)).join('\u0000');
  }, [useCompoundMode, orderedCompoundTabs, tabElements]);

  const registerTabs = ctx?.registerTabs;
  React.useEffect(() => {
    if (!registerTabs) {
      return;
    }
    const keys = tabKeysSignature ? tabKeysSignature.split('\u0000') : [];
    registerTabs(keys);
  }, [registerTabs, tabKeysSignature]);

  const effectiveActiveIndex = activeIndex ?? (ctx ? ctx.activeTab : undefined);
  const effectiveActiveTab = activeTab ?? (ctx ? ctx.activeTabKey : undefined);
  const effectiveUrlParam = urlParam ?? ctx?.urlParam;
  const resolvedPanelHeight = normalizeHeight(panelHeight ?? height);

  const handleChange = React.useCallback(
    (event: CustomEvent<FusionTabsChangeDetail>) => {
      if (ctx) {
        if (event.detail.tabKey !== undefined) {
          ctx.setActiveTab(event.detail.tabKey);
        } else {
          ctx.setActiveTabIndex(event.detail.index);
        }
      }
      onChange?.(event);
    },
    [ctx, onChange],
  );

  const baseTabsProps = {
    ...(effectiveActiveIndex !== undefined ? { activeIndex: effectiveActiveIndex } : {}),
    ...(effectiveActiveTab !== undefined ? { activeTab: effectiveActiveTab } : {}),
    variant,
    scrollable,
    displayLine,
    panelHeight: resolvedPanelHeight,
    urlParam: effectiveUrlParam,
    onChange: handleChange,
    className,
    style,
  };

  if (useCompoundMode) {
    return (
      <BaseTabs {...baseTabsProps}>
        {orderedCompoundTabs.map((el, idx) => {
          const key = el.props.tabKey ?? el.props.id ?? `tab-${idx}`;
          const align: FusionTabAlign = el.props.align ?? (el.props.right ? 'right' : 'left');
          return (
            <BaseTab
              key={`${key}-tab`}
              tabKey={key}
              align={align}
              disabled={el.props.disabled}
              className={el.props.className}
              style={el.props.style}
            >
              {el.props.title ?? key}
            </BaseTab>
          );
        })}
        {orderedCompoundTabs.map((el, idx) => {
          const key = el.props.tabKey ?? el.props.id ?? `tab-${idx}`;
          return (
            <BaseTabPanel key={`${key}-panel`} tabKey={key}>
              {el.props.component ?? el.props.children}
            </BaseTabPanel>
          );
        })}
      </BaseTabs>
    );
  }

  return <BaseTabs {...baseTabsProps}>{children}</BaseTabs>;
}

export interface TabProviderProps {
  /** Unique identifier for this tab group (also used as URL query key when `syncUrl` is enabled). */
  readonly id?: string;
  /** Initial or controlled active tab key or numeric index. */
  readonly activeTab?: string | number;
  readonly variant?: FusionTabsVariant;
  readonly scrollable?: boolean;
  readonly displayLine?: boolean;
  readonly height?: string | number;
  readonly panelHeight?: string | number;
  /** Optional URL query parameter name to sync with active tab state. */
  readonly urlParam?: string;
  /** When true, syncs active tab to URL query parameter (`urlParam ?? id`). */
  readonly syncUrl?: boolean;
  readonly onChange?: (event: CustomEvent<FusionTabsChangeDetail>) => void;
  readonly children?: React.ReactNode;
}

function readInitialUrlTab(paramName?: string): string | null {
  if (!paramName || typeof window === 'undefined') {
    return null;
  }
  try {
    return new URLSearchParams(window.location.search).get(paramName);
  } catch {
    return null;
  }
}

function writeUrlTab(paramName: string | undefined, value: string): void {
  if (!paramName || typeof window === 'undefined' || !window.history?.replaceState) {
    return;
  }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set(paramName, value);
    window.history.replaceState(window.history.state, '', url.toString());
  } catch {
    // Ignore restricted history environments
  }
}

function TabProviderBase({
  id,
  activeTab: activeTabProp,
  variant = 'default',
  scrollable = false,
  displayLine = true,
  height,
  panelHeight,
  urlParam,
  syncUrl = false,
  onChange,
  children,
}: TabProviderProps): React.ReactElement {
  const effectiveUrlParam = urlParam ?? (syncUrl && id ? id : undefined);
  const [tabs, setTabs] = React.useState<string[]>([]);

  const resolveInitialIndex = React.useCallback(
    (tabList: string[], target?: string | number): number => {
      if (typeof target === 'number' && Number.isInteger(target) && target >= 0) {
        return target;
      }
      if (typeof target === 'string') {
        const byKey = tabList.indexOf(target);
        if (byKey !== -1) {
          return byKey;
        }
        if (/^\d+$/.test(target)) {
          return Number.parseInt(target, 10);
        }
      }
      return 0;
    },
    [],
  );

  const [activeIndex, setActiveIndex] = React.useState<number>(() => {
    const fromUrl = readInitialUrlTab(effectiveUrlParam);
    if (fromUrl !== null && /^\d+$/.test(fromUrl)) {
      return Number.parseInt(fromUrl, 10);
    }
    return typeof activeTabProp === 'number' ? activeTabProp : 0;
  });

  const [pendingKey, setPendingKey] = React.useState<string | undefined>(() => {
    const fromUrl = readInitialUrlTab(effectiveUrlParam);
    if (fromUrl !== null) {
      return fromUrl;
    }
    return typeof activeTabProp === 'string' ? activeTabProp : undefined;
  });

  React.useEffect(() => {
    if (activeTabProp === undefined) {
      return;
    }
    if (typeof activeTabProp === 'number') {
      setActiveIndex(activeTabProp);
      setPendingKey(tabs[activeTabProp]);
    } else {
      const idx = tabs.indexOf(activeTabProp);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
      setPendingKey(activeTabProp);
    }
  }, [activeTabProp, tabs]);

  const registerTabs = React.useCallback(
    (nextTabs: string[]) => {
      setTabs((prev) => {
        if (prev.length === nextTabs.length && prev.every((k, i) => k === nextTabs[i])) {
          return prev;
        }
        return nextTabs;
      });
      if (pendingKey !== undefined) {
        const idx = resolveInitialIndex(nextTabs, pendingKey);
        if (idx >= 0 && idx < nextTabs.length) {
          setActiveIndex(idx);
        }
      }
    },
    [pendingKey, resolveInitialIndex],
  );

  const setActiveTabIndex = React.useCallback(
    (tabIndex: number) => {
      setActiveIndex(tabIndex);
      const key = tabs[tabIndex];
      setPendingKey(key);
      if (effectiveUrlParam) {
        writeUrlTab(effectiveUrlParam, key ?? String(tabIndex));
      }
    },
    [tabs, effectiveUrlParam],
  );

  const setActiveTab = React.useCallback(
    (tabId: string) => {
      setPendingKey(tabId);
      const idx = tabs.indexOf(tabId);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
      if (effectiveUrlParam) {
        writeUrlTab(effectiveUrlParam, tabId);
      }
    },
    [tabs, effectiveUrlParam],
  );

  const activeTabKey = tabs[activeIndex] ?? pendingKey;

  const contextValue = React.useMemo<TabContextValue>(
    () => ({
      activeTab: activeIndex,
      activeTabKey,
      tabs,
      setActiveTabIndex,
      setActiveTab,
      registerTabs,
      urlParam: effectiveUrlParam,
    }),
    [
      activeIndex,
      activeTabKey,
      tabs,
      setActiveTabIndex,
      setActiveTab,
      registerTabs,
      effectiveUrlParam,
    ],
  );

  const childArray = React.Children.toArray(children);
  const allChildrenAreTabs = childArray.length > 0 && childArray.every(isTabElement);

  return (
    <TabContext.Provider value={contextValue}>
      {allChildrenAreTabs ? (
        <Tabs
          variant={variant}
          scrollable={scrollable}
          displayLine={displayLine}
          panelHeight={panelHeight ?? height}
          urlParam={effectiveUrlParam}
          onChange={onChange}
        >
          {children}
        </Tabs>
      ) : (
        children
      )}
    </TabContext.Provider>
  );
}

/**
 * Context provider for coordinated tab navigation and `useActiveTab()`.
 * When given `<Tab>` children directly, automatically renders `<Tabs>`.
 */
export const TabProvider = /* @__PURE__ */ Object.assign(TabProviderBase, {
  Tab,
});

export type { FusionTabAlign, FusionTabsChangeDetail, FusionTabsVariant };
