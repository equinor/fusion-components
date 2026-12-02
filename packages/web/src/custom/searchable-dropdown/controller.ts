import { Task } from '@lit/task';
import type { ReactiveController } from 'lit';
import {
  type ExplicitEventTarget,
  SearchableDropdownConnectEvent,
  type SearchableDropdownControllerHost,
  type SearchableDropdownResolver,
  type SearchableDropdownResult,
  SearchableDropdownSelectEvent,
} from './types.js';

/**
 * Reactive controller powering `<fusion-searchable-dropdown>`.
 * Manages provider discovery, debounced search queries via `@lit/task`,
 * selection state, keyboard navigation, and click-outside dismissal.
 */
export class SearchableDropdownController implements ReactiveController {
  protected disconnectProvider?: VoidFunction;
  protected timer?: ReturnType<typeof setTimeout>;
  protected _isOpen = false;
  protected resolver?: SearchableDropdownResolver;

  public result?: SearchableDropdownResult;
  public task: Task<[string], SearchableDropdownResult>;

  #externalCloseHandler?: (e: MouseEvent | KeyboardEvent) => void;
  #host: SearchableDropdownControllerHost;
  #queryString = '';
  #initialItems: SearchableDropdownResult = [];

  constructor(host: SearchableDropdownControllerHost) {
    this.#host = host;
    this.#host.addController(this);
    this.handleSelect = this.handleSelect.bind(this);
    this.handleKeyup = this.handleKeyup.bind(this);

    this.task = new Task<[string], SearchableDropdownResult>(
      this.#host,
      async ([qs]: [string]): Promise<SearchableDropdownResult> => {
        if (!this.resolver?.searchQuery) {
          return [];
        }
        let result: SearchableDropdownResult;
        if (!qs) {
          if (this.#initialItems.length) {
            result = this.#initialItems;
          } else {
            result = [{ id: 'initial', title: this.#host.initialText, isDisabled: true }];
          }
        } else {
          result = await this.resolver.searchQuery(qs);
          if (!result.length) {
            result = [{ id: 'no-result', title: this.#host.noContentText, isDisabled: true }];
          }
        }

        this.result = result;
        return result;
      },
      () => [this.#queryString],
    );
  }

  public updateResolver = (resolver?: SearchableDropdownResolver): void => {
    this.resolver = resolver;

    if (resolver?.initialResult) {
      this.#initialItems = resolver.initialResult;
    }

    if (resolver?.closeHandler) {
      this.#externalCloseHandler = resolver.closeHandler;
    }

    if (resolver) {
      void this.task.run([this.#queryString]);
    }

    this.#host.requestUpdate();
  };

  public hostConnected(): void {
    requestAnimationFrame(() => {
      if (this.#host.textInputElement && this.#host.autofocus) {
        this.#host.textInputElement.focus();
      }
    });

    const event = new SearchableDropdownConnectEvent({
      detail: {
        disconnectedCallback: (callback) => {
          this.disconnectProvider = callback;
        },
        updateResolver: this.updateResolver,
      },
      bubbles: true,
      composed: true,
      cancelable: false,
    });
    this.#host.dispatchEvent(event);

    document.body.addEventListener('click', this._handleGlobalClick);
  }

  public hostDisconnected(): void {
    if (this.disconnectProvider) {
      this.disconnectProvider();
    }
    if (this.timer) {
      clearTimeout(this.timer);
    }
    document.body.removeEventListener('click', this._handleGlobalClick);
    document.body.removeEventListener('keyup', this._handleGlobalKeyUp);
  }

  private _handleGlobalClick = (e: MouseEvent): void => {
    const path = e.composedPath?.() ?? [];
    if (path.includes(this.#host as unknown as EventTarget)) {
      return;
    }
    if (e.target && e.target !== (this.#host as unknown as EventTarget)) {
      this.isOpen = false;
    }
  };

  private _handleGlobalKeyUp = (e: KeyboardEvent): void => {
    if (e.key === 'Escape') {
      if (this.#host.textInputElement) {
        this.isOpen = false;
      }
    } else if (e.key === 'Tab') {
      if (document.activeElement?.id !== this.#host.id) {
        this.isOpen = false;
      }
    }
  };

  public updateSelectedByProp(): void {
    const { selectedId } = this.#host;
    this.#host.selectedItems.clear();

    if (selectedId) {
      const results = this.flatResult;
      const item = results.find((entry) => entry.id === selectedId);
      if (item) {
        this.#host.selectedItems.add(item.id);
      }
    }

    this.setHostValue();
  }

  private setHostValue(): void {
    this.#host.value = this.allSelectedItems.map((item) => item.title).join(', ');
  }

  private get allSelectedItems(): SearchableDropdownResult {
    return this.flatResult.filter((item) => this.#host.selectedItems.has(item.id));
  }

  private get flatResult(): SearchableDropdownResult {
    if (!this.result) {
      return [];
    }

    return this.result.reduce((acc: SearchableDropdownResult, item) => {
      if (item.type === 'divider') {
        return acc;
      }
      if (item.type === 'section' && item.children) {
        acc.push(...item.children);
        return acc;
      }
      acc.push(item);
      return acc;
    }, []);
  }

  public handleSelect(event: ExplicitEventTarget): void {
    event.stopPropagation();

    if (event.explicitOriginalTarget && event.explicitOriginalTarget.type === 'checkbox') {
      return;
    }

    const results = this.flatResult;
    if (!results.length) {
      return;
    }

    const chosen = results[event.detail.index];
    if (!chosen?.id) {
      return;
    }

    const { id } = chosen;
    if (this.#host.selectedItems.has(id)) {
      this.#host.selectedItems.delete(id);
    } else {
      if (!this.#host.multiple) {
        this.#host.selectedItems.clear();
      }
      this.#host.selectedItems.add(id);
    }

    this.setHostValue();

    if (!this.#host.multiple) {
      this.isOpen = false;
    }

    this.#host.dispatchEvent(
      new SearchableDropdownSelectEvent({
        detail: {
          selected: this.allSelectedItems,
        },
        bubbles: true,
        composed: true,
      }),
    );
  }

  public closeClick = (e: MouseEvent | KeyboardEvent): void => {
    if (e.type === 'keydown') {
      const me = e as KeyboardEvent;
      if (me.key !== 'Enter' && me.key !== 'Space' && me.key !== ' ') {
        return;
      }
      this.#host.trailingIconElement?.blur();
    }

    this.#host.textInputElement?.blur();
    this.#host.selectedItems.clear();
    this.setHostValue();
    this.#queryString = '';
    this.isOpen = false;

    if (this.#externalCloseHandler) {
      this.#externalCloseHandler(e);
    }

    const ddClosedEvent = new CustomEvent<{ date: number }>('dropdownClosed', {
      detail: { date: Date.now() },
      bubbles: true,
      composed: true,
    });
    this.#host.dispatchEvent(ddClosedEvent);
  };

  public set isOpen(state: boolean) {
    this._isOpen = state;

    if (this.#host.selectedItems.size) {
      void this.task.run();
    }

    if (this._isOpen) {
      document.body.addEventListener('keyup', this._handleGlobalKeyUp);
    } else {
      document.body.removeEventListener('keyup', this._handleGlobalKeyUp);
      this.#host.textInputElement?.blur();
    }

    this.#host.requestUpdate();
  }

  public get isOpen(): boolean {
    return this._isOpen;
  }

  public handleKeyup(event: KeyboardEvent): void {
    const target = event.target as HTMLInputElement;
    if (event.key === 'ArrowDown' || event.key === 'Enter') {
      if (this._isOpen && this.result?.length) {
        this.#host.listElement?.focusItemAtIndex(0);
      }
      return;
    }

    if (this.timer) {
      clearTimeout(this.timer);
    }

    const nextQuery = (target?.value ?? '').trim().toLowerCase();
    this.timer = setTimeout(() => {
      this.#queryString = nextQuery;
      this.#host.requestUpdate();
    }, 250);
  }

  /** Programmatically trigger a search immediately (useful for tests/integrations). */
  public search(queryString: string): Promise<void> {
    this.#queryString = queryString.trim().toLowerCase();
    return this.task.run([this.#queryString]);
  }
}

export default SearchableDropdownController;
