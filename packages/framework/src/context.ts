import type { FrameworkConfigurator, Fusion } from '@equinor/fusion-framework';
import { ContextConsumer, createContext } from '@lit/context';
import type { ReactiveController, ReactiveControllerHost } from 'lit';

/**
 * Global symbol key shared across bundles so multiple micro-frontends or
 * standalone ES bundles resolve the same `@lit/context` key.
 */
export const FUSION_FRAMEWORK_CONTEXT_KEY = Symbol.for('fusion.framework');

/**
 * Lit context distributing a Fusion Framework instance (`Fusion`) to descendant
 * providers, loaders, and smart components.
 */
export const fusionFrameworkContext = createContext<Fusion | undefined>(
  FUSION_FRAMEWORK_CONTEXT_KEY,
);

/**
 * Contract implemented by declarative `<fwc-framework-*>` module elements placed
 * inside `<fwc-framework>`'s `slot="modules"`.
 */
export interface FusionFrameworkModuleElement extends HTMLElement {
  configure(configurator: FrameworkConfigurator): void | Promise<void>;
}

/**
 * Type guard checking whether a DOM node implements {@link FusionFrameworkModuleElement}.
 */
export function isFusionFrameworkModuleElement(el: unknown): el is FusionFrameworkModuleElement {
  return (
    typeof el === 'object' &&
    el !== null &&
    'configure' in el &&
    typeof (el as FusionFrameworkModuleElement).configure === 'function'
  );
}

/**
 * Safely reads `window.Fusion` when running in a Fusion Portal or browser host
 * without an ancestor `<fwc-framework>` provider.
 */
export function getWindowFusion(): Fusion | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }
  const candidate = (window as unknown as { Fusion?: Fusion }).Fusion;
  return candidate?.modules ? candidate : undefined;
}

export interface FusionFrameworkControllerOptions {
  /** Whether to fall back to `window.Fusion` when no `@lit/context` provider responds (default: `true`). */
  fallbackToWindow?: boolean;
  /** Invoked whenever the resolved `Fusion` instance changes. */
  onChange?: (fusion: Fusion | undefined) => void;
}

/**
 * Lit `ReactiveController` that subscribes to {@link fusionFrameworkContext}
 * with an optional `window.Fusion` fallback.
 */
export class FusionFrameworkController implements ReactiveController {
  readonly #host: ReactiveControllerHost & HTMLElement;
  readonly #fallbackToWindow: boolean;
  readonly #onChange?: (fusion: Fusion | undefined) => void;
  readonly #consumer: ContextConsumer<
    typeof fusionFrameworkContext,
    ReactiveControllerHost & HTMLElement
  >;
  #value: Fusion | undefined;

  constructor(
    host: ReactiveControllerHost & HTMLElement,
    options?: FusionFrameworkControllerOptions,
  ) {
    this.#host = host;
    this.#fallbackToWindow = options?.fallbackToWindow ?? true;
    this.#onChange = options?.onChange;
    this.#host.addController(this);

    this.#consumer = new ContextConsumer(this.#host, {
      context: fusionFrameworkContext,
      subscribe: true,
      callback: (value) => {
        this.#updateValue(value ?? (this.#fallbackToWindow ? getWindowFusion() : undefined));
      },
    });
  }

  /** Currently resolved Fusion Framework instance, if available. */
  public get value(): Fusion | undefined {
    return (
      this.#value ??
      this.#consumer.value ??
      (this.#fallbackToWindow ? getWindowFusion() : undefined)
    );
  }

  public hostConnected(): void {
    if (!this.#value && this.#fallbackToWindow) {
      const globalFusion = getWindowFusion();
      if (globalFusion) {
        this.#updateValue(globalFusion);
      }
    }
  }

  #updateValue(next: Fusion | undefined): void {
    if (this.#value === next) {
      return;
    }
    this.#value = next;
    this.#onChange?.(next);
    this.#host.requestUpdate();
  }
}
