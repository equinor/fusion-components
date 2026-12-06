import type { ProcessableMessage } from '@equinor/fusion-components-web-a2ui';
import { FUSION_A2UI_CATALOG_ID } from '@equinor/fusion-components-web-a2ui';
import type { Fusion } from '@equinor/fusion-framework';
import { AppConfig, type AppManifest } from '@equinor/fusion-framework-module-app';
import { LitElement } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import './index.js';
import type { FwcFrameworkA2uiHostElement } from './a2ui/fwc-framework-a2ui-host.js';
import type {
  FwcAppLoadedDetail,
  FwcFrameworkAppLoaderElement,
} from './app/fwc-framework-app-loader.js';
import { FusionFrameworkController } from './context.js';
import type { FwcFrameworkElement, FwcFrameworkReadyDetail } from './framework/fwc-framework.js';
import type { FwcFrameworkAppModuleElement } from './modules/fwc-framework-app-module.js';
import type { FwcFrameworkHttpElement } from './modules/fwc-framework-http.js';
import type { FwcFrameworkPersonProviderElement } from './providers/fwc-framework-person-provider.js';

const cwd = (globalThis as unknown as { process?: { cwd: () => string } }).process?.cwd() ?? '';
const DEMO_APP_DIR = `${cwd}/test`;

class ContextProbeElement extends LitElement {
  readonly frameworkCtrl = new FusionFrameworkController(this, { fallbackToWindow: false });
}

if (!customElements.get('test-framework-probe')) {
  customElements.define('test-framework-probe', ContextProbeElement);
}

function waitForEvent<T = unknown>(
  target: EventTarget,
  eventName: string,
  errorEventName?: string,
  timeoutMs = 4000,
): Promise<CustomEvent<T>> {
  return new Promise((resolvePromise, reject) => {
    const cleanup = () => {
      clearTimeout(timer);
      target.removeEventListener(eventName, handler);
      if (errorEventName) {
        target.removeEventListener(errorEventName, errHandler);
      }
    };

    const timer = setTimeout(() => {
      cleanup();
      reject(new Error(`Timed out waiting for event "${eventName}"`));
    }, timeoutMs);

    const handler = (event: Event) => {
      cleanup();
      resolvePromise(event as CustomEvent<T>);
    };

    const errHandler = (event: Event) => {
      cleanup();
      const detail = (event as CustomEvent<{ error?: unknown }>).detail;
      reject(
        detail?.error instanceof Error
          ? detail.error
          : new Error(`Received "${errorEventName}": ${String(detail?.error ?? detail)}`),
      );
    };

    target.addEventListener(eventName, handler);
    if (errorEventName) {
      target.addEventListener(errorEventName, errHandler);
    }
  });
}

function createDemoManifest(appKey: string, displayName: string): AppManifest {
  return {
    appKey,
    displayName,
    description: `${displayName} fixture`,
    type: 'standalone',
    build: {
      version: '1.0.0',
      assetPath: DEMO_APP_DIR,
      entryPoint: 'demo-app.mjs',
    },
  };
}

afterEach(() => {
  document.body.replaceChildren();
  (globalThis as unknown as { __FWC_DEMO_APP_TEARDOWNS__?: string[] }).__FWC_DEMO_APP_TEARDOWNS__ =
    undefined;
});

describe('@equinor/fusion-components-web-framework', () => {
  it('boots <fwc-framework auth-mode="mock"> and delivers Fusion via @lit/context', async () => {
    const host = document.createElement('fwc-framework') as FwcFrameworkElement;
    host.authMode = 'mock';

    const probe = document.createElement('test-framework-probe') as ContextProbeElement;
    host.appendChild(probe);

    const readyPromise = waitForEvent<FwcFrameworkReadyDetail>(host, 'fwc-framework-ready');
    document.body.appendChild(host);

    const readyEvent = await readyPromise;
    await host.updateComplete;
    await probe.updateComplete;

    expect(readyEvent.detail.fusion).toBeDefined();
    expect(readyEvent.detail.fusion.modules.auth).toBeDefined();
    expect(readyEvent.detail.fusion.modules.http).toBeDefined();
    expect(probe.frameworkCtrl.value).toBe(readyEvent.detail.fusion);
  });

  it('registers named HTTP clients via <fwc-framework-http slot="modules">', async () => {
    const host = document.createElement('fwc-framework') as FwcFrameworkElement;
    host.authMode = 'mock';

    const httpMod = document.createElement('fwc-framework-http') as FwcFrameworkHttpElement;
    httpMod.setAttribute('slot', 'modules');
    httpMod.setAttribute('name', 'chat-api');
    httpMod.setAttribute('base-uri', 'https://chat.example.com');
    httpMod.setAttribute('scopes', 'api://chat/.default, User.Read');
    host.appendChild(httpMod);

    const readyPromise = waitForEvent<FwcFrameworkReadyDetail>(host, 'fwc-framework-ready');
    document.body.appendChild(host);

    const { detail } = await readyPromise;
    expect(detail.fusion.modules.http.hasClient('chat-api')).toBe(true);
    const client = detail.fusion.modules.http.createClient('chat-api');
    expect(client.uri).toBe('https://chat.example.com');
  });

  it('loads, mounts, renders, and tears down an app via <fwc-framework-app-module> and <fwc-framework-app-loader>', async () => {
    const teardowns: string[] = [];
    (globalThis as unknown as { __FWC_DEMO_APP_TEARDOWNS__: string[] }).__FWC_DEMO_APP_TEARDOWNS__ =
      teardowns;

    const host = document.createElement('fwc-framework') as FwcFrameworkElement;
    host.authMode = 'mock';

    const appMod = document.createElement(
      'fwc-framework-app-module',
    ) as FwcFrameworkAppModuleElement;
    appMod.setAttribute('slot', 'modules');
    appMod.assetUri = '/';
    appMod.mock = true;
    appMod.mockManifest = createDemoManifest('demo-app', 'Demo Portal App');
    appMod.mockConfig = new AppConfig({
      environment: { envName: 'vitest' },
      endpoints: {},
    });
    host.appendChild(appMod);

    const loader = document.createElement(
      'fwc-framework-app-loader',
    ) as FwcFrameworkAppLoaderElement;
    loader.appKey = 'demo-app';
    host.appendChild(loader);

    const loadedPromise = waitForEvent<FwcAppLoadedDetail>(
      loader,
      'fwc-app-loaded',
      'fwc-app-error',
    );
    document.body.appendChild(host);

    const loadedEvent = await loadedPromise;
    await loader.updateComplete;

    expect(loadedEvent.detail.appKey).toBe('demo-app');
    expect(loadedEvent.detail.manifest.displayName).toBe('Demo Portal App');

    const mounted = loader.querySelector('.demo-app-root') as HTMLElement | null;
    expect(mounted).not.toBeNull();
    expect(mounted?.dataset.appKey).toBe('demo-app');
    expect(mounted?.dataset.hasFusion).toBe('true');
    expect(mounted?.textContent).toContain('Mounted Demo Portal App (vitest)');

    // Switching appKey triggers teardown on the previous app before loading the next.
    loader.appKey = '';
    await loader.updateComplete;
    expect(teardowns).toEqual(['demo-app']);
    expect(loader.querySelector('.demo-app-root')).toBeNull();

    // Re-mount and verify disconnect triggers teardown as well.
    const reloadedPromise = waitForEvent<FwcAppLoadedDetail>(
      loader,
      'fwc-app-loaded',
      'fwc-app-error',
    );
    loader.appKey = 'demo-app';
    await reloadedPromise;
    await loader.updateComplete;
    expect(loader.querySelector('.demo-app-root')).not.toBeNull();

    loader.remove();
    expect(teardowns).toEqual(['demo-app', 'demo-app']);
    expect(loader.querySelector('.demo-app-root')).toBeNull();
  });

  it('delegates auth.acquireAccessToken to .tokenProvider when auth-mode="token-provider"', async () => {
    const tokenProvider = vi.fn(async (scopes: string[]) => `tok:${scopes.join(',')}`);

    const host = document.createElement('fwc-framework') as FwcFrameworkElement;
    host.authMode = 'token-provider';
    host.tokenProvider = tokenProvider;

    const readyPromise = waitForEvent<FwcFrameworkReadyDetail>(
      host,
      'fwc-framework-ready',
      'fwc-framework-error',
    );
    document.body.appendChild(host);

    const { detail } = await readyPromise;
    const token = await detail.fusion.modules.auth.acquireAccessToken({
      request: { scopes: ['api://fusion-core/.default'] },
    });

    expect(tokenProvider).toHaveBeenCalledWith(['api://fusion-core/.default']);
    expect(token).toBe('tok:api://fusion-core/.default');
  });

  it('provides an externally supplied .framework via context without disposing it on disconnect', async () => {
    const disposeSpy = vi.fn();
    const externalFusion = {
      modules: {
        dispose: disposeSpy,
      },
    } as unknown as Fusion;

    const host = document.createElement('fwc-framework') as FwcFrameworkElement;
    host.framework = externalFusion;

    const probe = document.createElement('test-framework-probe') as ContextProbeElement;
    host.appendChild(probe);

    const readyPromise = waitForEvent<FwcFrameworkReadyDetail>(host, 'fwc-framework-ready');
    document.body.appendChild(host);

    const { detail } = await readyPromise;
    await probe.updateComplete;

    expect(detail.fusion).toBe(externalFusion);
    expect(probe.frameworkCtrl.value).toBe(externalFusion);

    host.remove();
    expect(disposeSpy).not.toHaveBeenCalled();
  });

  it('bridges <fwc-framework-person-provider> and <fwc-framework-a2ui-host> with action relay', async () => {
    const host = document.createElement('fwc-framework') as FwcFrameworkElement;
    host.authMode = 'mock';

    const personProvider = document.createElement(
      'fwc-framework-person-provider',
    ) as FwcFrameworkPersonProviderElement;
    host.appendChild(personProvider);

    const a2uiHost = document.createElement(
      'fwc-framework-a2ui-host',
    ) as FwcFrameworkA2uiHostElement;
    const messages: ProcessableMessage[] = [
      {
        version: '1.0',
        createSurface: {
          surfaceId: 'framework-test',
          catalogId: FUSION_A2UI_CATALOG_ID,
          components: [
            { id: 'root', component: 'Column', children: ['btn'] },
            { id: 'lbl', component: 'Text', text: 'Run Check' },
            {
              id: 'btn',
              component: 'Button',
              variant: 'primary',
              child: 'lbl',
              action: { event: { name: 'run_check' } },
            },
          ],
        },
      },
    ];
    a2uiHost.messages = messages;
    host.appendChild(a2uiHost);

    const readyPromise = waitForEvent<FwcFrameworkReadyDetail>(host, 'fwc-framework-ready');
    document.body.appendChild(host);

    const { detail } = await readyPromise;
    await personProvider.updateComplete;
    await a2uiHost.updateComplete;

    // Wait a microtask for async resolver sync inside person-provider.
    await new Promise((r) => setTimeout(r, 20));
    await personProvider.updateComplete;

    const innerPersonProvider = personProvider.shadowRoot?.querySelector('fwc-person-provider') as
      | (HTMLElement & { resolver?: { search?: (args: { search: string }) => unknown } })
      | null;
    expect(innerPersonProvider?.resolver).toBeDefined();

    expect(a2uiHost.fusion).toBe(detail.fusion);

    const innerSurface = a2uiHost.shadowRoot?.querySelector('fwc-a2ui-surface');
    expect(innerSurface).not.toBeNull();

    const actionPromise = waitForEvent<{ name: string }>(a2uiHost, 'fusion-a2ui-action');
    innerSurface?.dispatchEvent(
      new CustomEvent('fusion-a2ui-action', {
        detail: { name: 'run_check', context: {} },
        bubbles: true,
        composed: true,
      }),
    );
    const relayed = await actionPromise;
    expect(relayed.detail.name).toBe('run_check');
  });
});
