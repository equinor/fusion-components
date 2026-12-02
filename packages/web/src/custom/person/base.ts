import { IntersectionController } from '@lit-labs/observers/intersection-controller.js';
import { LitElement, type PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { PersonResolveTask } from './tasks.js';
import type { PersonInfo } from './types.js';

export interface PersonBaseElementProps {
  /** @deprecated Use resolveId instead. */
  azureId?: string;
  /** @deprecated Use resolveId instead. */
  upn?: string;
  dataSource?: PersonInfo;
  resolveId?: string;
}

const isSyntheticDomEnvironment = (): boolean => {
  if (typeof IntersectionObserver === 'undefined') {
    return true;
  }
  if (typeof navigator !== 'undefined' && /HappyDOM|jsdom/i.test(navigator.userAgent)) {
    return true;
  }
  return false;
};

/**
 * Shared base element for person display components (`avatar`, `card`, `list-item`, `table-cell`).
 * Resolves person identity lazily once intersecting the viewport (or immediately in synthetic test DOMs).
 */
export abstract class PersonBaseElement extends LitElement implements PersonBaseElementProps {
  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, 'azure-id', 'resolve-id'];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'azure-id') {
      this.azureId = newVal ?? undefined;
    } else if (name === 'resolve-id') {
      this.resolveId = newVal ?? undefined;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: String })
  public azureId?: string;

  @property({ type: String })
  public upn?: string;

  @property({ type: String })
  public resolveId?: string;

  @property({ type: Object })
  public dataSource?: PersonInfo;

  @state()
  public resolveIds: string[] = [];

  @state()
  protected intersected = false;

  public tasks?: {
    resolve: PersonResolveTask;
  };

  protected controllers: {
    observer?: IntersectionController;
  } = {};

  constructor() {
    super();
    if (!isSyntheticDomEnvironment()) {
      this.controllers.observer = new IntersectionController(this, {
        callback: (entries) => {
          if (!this.intersected && entries.some((entry) => entry.isIntersecting)) {
            this.activateResolveTask();
          }
        },
      });
    }
  }

  protected activateResolveTask(): void {
    if (this.intersected) {
      return;
    }
    this.intersected = true;
    this.controllers.observer?.unobserve(this);
    this.tasks = {
      resolve: new PersonResolveTask(this),
    };
  }

  override connectedCallback(): void {
    super.connectedCallback();
    if (isSyntheticDomEnvironment() || this.dataSource?.avatarUrl) {
      this.activateResolveTask();
    }
  }

  protected override updated(changes: PropertyValues): void {
    super.updated(changes);
    if (
      changes.has('dataSource') ||
      changes.has('resolveId') ||
      changes.has('azureId') ||
      changes.has('upn')
    ) {
      if (this.dataSource?.azureId && !this.dataSource.avatarUrl) {
        this.resolveIds = [this.dataSource.azureId];
      } else if (this.resolveId) {
        this.resolveIds = [this.resolveId];
      } else if (this.azureId) {
        this.resolveIds = [this.azureId];
      } else if (this.upn) {
        this.resolveIds = [this.upn];
      } else {
        this.resolveIds = [];
      }
      if (this.dataSource?.avatarUrl && !this.intersected) {
        this.activateResolveTask();
      }
    }
  }
}

export default PersonBaseElement;
