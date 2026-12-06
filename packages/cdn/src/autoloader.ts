/**
 * Automatic lazy loader for Equinor Fusion custom elements (`fwc-*`, `fwc-a2ui-*`,
 * and `fwc-framework-*`).
 *
 * Watches the document for undefined Fusion tags via `MutationObserver` and
 * dynamically imports only the code-split modules actually present in the DOM.
 */

export const TAG_MODULE_MAP: Readonly<Record<string, string>> = {
  // Core theme & UI primitives
  'fwc-theme': './theme.js',
  'fwc-avatar': './avatar.js',
  'fwc-badge': './badge.js',
  'fwc-banner': './banner.js',
  'fwc-button': './button.js',
  'fwc-link-button': './button.js',
  'fwc-card': './card.js',
  'fwc-checkbox': './checkbox.js',
  'fwc-chip': './chip.js',
  'fwc-dialog': './dialog.js',
  'fwc-divider': './divider.js',
  'fwc-empty-state': './empty-state.js',
  'fwc-formfield': './formfield.js',
  'fwc-icon': './icon.js',
  'fwc-icon-button': './icon-button.js',
  'fwc-icon-button-toggle': './icon-button.js',
  'fwc-image-compare': './image-compare.js',
  'fwc-list': './list.js',
  'fwc-list-item': './list.js',
  'fwc-check-list-item': './list.js',
  'fwc-radio-list-item': './list.js',
  'fwc-menu': './menu.js',
  'fwc-popover': './popover.js',
  'fwc-circular-progress': './progress-indicator.js',
  'fwc-dots-progress': './progress-indicator.js',
  'fwc-star-progress': './progress-indicator.js',
  'fwc-radio': './radio.js',
  'fwc-ripple': './ripple.js',
  'fwc-segmented-control': './segmented-control.js',
  'fwc-segmented-control-item': './segmented-control.js',
  'fwc-select': './select.js',
  'fwc-side-sheet': './side-sheet.js',
  'fwc-skeleton': './skeleton.js',
  'fwc-skeleton-wrapper': './skeleton.js',
  'fwc-slider': './slider.js',
  'fwc-split-panel': './split-panel.js',
  'fwc-step': './stepper.js',
  'fwc-stepper': './stepper.js',
  'fwc-switch': './switch.js',
  'fwc-table': './table.js',
  'fwc-table-head': './table.js',
  'fwc-table-body': './table.js',
  'fwc-table-row': './table.js',
  'fwc-table-header-cell': './table.js',
  'fwc-table-cell': './table.js',
  'fwc-tab': './tabs.js',
  'fwc-tab-panel': './tabs.js',
  'fwc-tabs': './tabs.js',
  'fwc-textarea': './textarea.js',
  'fwc-textinput': './textinput.js',
  'fwc-tooltip': './tooltip.js',
  'fwc-typography': './typography.js',

  // Fusion custom & domain components
  'fwc-context-selector': './context-selector.js',
  'fwc-datetime': './date.js',
  'fwc-daterange': './date.js',
  'fwc-intersection': './intersection.js',
  'fwc-layout': './layout.js',
  'fwc-page': './page.js',
  'fwc-page-header': './page.js',
  'fwc-picture': './picture.js',
  'fwc-searchable-dropdown': './searchable-dropdown.js',
  'fwc-searchable-dropdown-provider': './searchable-dropdown.js',
  'fwc-person-provider': './person.js',
  'fwc-person-avatar': './person.js',
  'fwc-person-card': './person.js',
  'fwc-person-card-manager': './person.js',
  'fwc-person-card-additional-info': './person.js',
  'fwc-person-list-item': './person.js',
  'fwc-person-table-cell': './person.js',
  'fwc-person-select': './person.js',
  'fwc-people-picker': './people.js',
  'fwc-people-viewer': './people.js',
  'fwc-people-pill': './people.js',
  'fwc-people-view-mode': './people.js',
  'fwc-people-picker-search': './people.js',
  'fwc-people-picker-list': './people.js',
  'fwc-people-picker-list-item': './people.js',

  // Heavy optional packages (lazy-loaded ONLY when present in the DOM)
  'fwc-markdown-editor': './markdown/editor.js',
  'fwc-markdown-viewer': './markdown/viewer.js',
  'fwc-a2ui-surface': './a2ui/surface.js',

  // Fusion Framework declarative loaders & connected providers
  'fwc-framework': './framework/index.js',
  'fwc-framework-http': './framework/http.js',
  'fwc-framework-app-module': './framework/app.js',
  'fwc-framework-app-loader': './framework/app.js',
  'fwc-framework-person-provider': './framework/person-provider.js',
  'fwc-framework-a2ui-host': './framework/a2ui-host.js',
};

let basePath = new URL('.', import.meta.url).href;
const inFlight = new Map<string, Promise<unknown>>();
let customImporter: ((url: string) => Promise<unknown>) | undefined;

/** Overrides the base URL used to resolve lazy-loaded component modules. */
export function setBasePath(url: string): void {
  basePath = url.endsWith('/') ? url : `${url}/`;
}

/** Returns the current base URL used to resolve lazy-loaded component modules. */
export function getBasePath(): string {
  return basePath;
}

/** @internal Allows unit tests to intercept dynamic imports without network I/O. */
export function _setImporterForTesting(importer?: (url: string) => Promise<unknown>): void {
  customImporter = importer;
  inFlight.clear();
}

function loadModule(relativePath: string): Promise<unknown> {
  const url = new URL(relativePath, basePath).href;
  const existing = inFlight.get(url);
  if (existing) {
    return existing;
  }
  const promise = (customImporter ? customImporter(url) : import(/* @vite-ignore */ url)).catch(
    (err) => {
      inFlight.delete(url);
      console.error(`[fwc-autoloader] Failed to load ${url}:`, err);
    },
  );
  inFlight.set(url, promise);
  return promise;
}

/**
 * Scans `root` (the document, a subtree, or a ShadowRoot) for undefined Fusion
 * custom elements and dynamically imports their corresponding modules.
 */
export async function discover(
  root: ParentNode | Element = document.documentElement,
): Promise<void> {
  if (!root || typeof customElements === 'undefined') {
    return;
  }

  const modulesToLoad = new Set<string>();

  const inspectTag = (tagName: string) => {
    const lower = tagName.toLowerCase();
    const rel = TAG_MODULE_MAP[lower];
    if (rel && !customElements.get(lower)) {
      modulesToLoad.add(rel);
    }
  };

  if ('tagName' in root && typeof root.tagName === 'string') {
    inspectTag(root.tagName);
  }

  const elements = root.querySelectorAll?.('*');
  if (elements) {
    for (const el of elements) {
      if (el.tagName.includes('-')) {
        inspectTag(el.tagName);
      }
    }
  }

  if (modulesToLoad.size === 0) {
    return;
  }

  await Promise.all([...modulesToLoad].map((rel) => loadModule(rel)));
}

let observerStarted = false;

/** Starts automatic DOM discovery via `MutationObserver` (idempotent). */
export function startAutoloader(): void {
  if (
    observerStarted ||
    typeof document === 'undefined' ||
    typeof MutationObserver === 'undefined'
  ) {
    return;
  }
  observerStarted = true;

  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      for (const node of mutation.addedNodes) {
        if (node.nodeType === 1) {
          void discover(node as Element);
        }
      }
    }
  });

  const attach = () => {
    if (!document.documentElement) {
      return;
    }
    void discover(document.documentElement);
    observer.observe(document.documentElement, { childList: true, subtree: true });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attach, { once: true });
  } else {
    attach();
  }
}

// Auto-start when loaded in a browser page (skip under Vitest/Node unit tests unless explicitly called).
if (
  typeof window !== 'undefined' &&
  typeof document !== 'undefined' &&
  !(globalThis as unknown as { __VITEST_WORKER__?: unknown }).__VITEST_WORKER__
) {
  startAutoloader();
}
