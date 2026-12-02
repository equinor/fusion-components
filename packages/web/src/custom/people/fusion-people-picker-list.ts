import { ContextConsumer } from '@lit/context';
import { type CSSResult, css, html, LitElement, type ReactiveController, unsafeCSS } from 'lit';
import { property, queryAll } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { defineFusionCheckbox, type FusionCheckbox } from '../../lib/checkbox/fusion-checkbox.js';
import { defineFusionFormField } from '../../lib/formfield/fusion-formfield.js';
import { theme } from '../../styles/theme.js';
import type { PersonInfo } from '../person/types.js';
import { pickerContext } from './context.js';
import {
  defineFusionPeoplePickerListItem,
  type FusionPeoplePickerListItem,
  type NavigateListItemEvent,
} from './fusion-people-picker-list-item.js';
import type { ListElementProps } from './types.js';

export const FUSION_PEOPLE_PICKER_LIST_TAG = 'fusion-people-picker-list';

class ListNavigateController implements ReactiveController {
  #host: FusionPeoplePickerList;

  constructor(host: FusionPeoplePickerList) {
    this.#host = host;
    this.#host.addController(this);
  }

  hostConnected(): void {
    this.#host.addEventListener('navigate-list-item', this.handleNavigateListItem as EventListener);
  }

  hostDisconnected(): void {
    this.#host.removeEventListener(
      'navigate-list-item',
      this.handleNavigateListItem as EventListener,
    );
    this.#host.removeController(this);
  }

  focusItemAtIndex(index: number): void {
    const items = this.#host.listItems;
    if (index >= 0 && index < items.length) {
      items[index]?.focus();
    }
  }

  private handleNavigateListItem = (event: NavigateListItemEvent): void => {
    event.stopPropagation();
    const items = Array.from(this.#host.listItems);
    const sourceElement = event.detail.sourceElement;
    if (
      !sourceElement ||
      (sourceElement.tagName !== 'FUSION-PEOPLE-PICKER-LIST-ITEM' &&
        sourceElement.tagName !== 'FWC-PEOPLE-PICKER-LIST-ITEM')
    ) {
      return;
    }

    const currentIndex = items.indexOf(sourceElement);

    if (currentIndex === 0 && event.detail.direction === -1) {
      this.#host.dispatchEvent(
        new CustomEvent('navigate-to-search', {
          bubbles: true,
          composed: true,
        }),
      );
      return;
    }

    if (currentIndex === -1) return;

    this.focusItemAtIndex(currentIndex + event.detail.direction);
  };
}

export const listStyle: CSSResult = css`
  :host {
    display: block;
  }
  #root {
    position: relative;
  }
  #list {
    background-color: ${unsafeCSS(theme.colors.ui.background__default.getVariable('color'))};
    border: 1px solid ${unsafeCSS(theme.colors.ui.background__medium.getVariable('color'))};
    border-radius: 2px;
    opacity: 0;
    filter: drop-shadow(0 3px 3px rgba(55, 55, 55, 0.1));
    overflow-y: auto;
  }
  #list.active {
    opacity: 1;
  }
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  #search-meta {
    position: absolute;
    bottom: 0.4rem;
    right: 1.4rem;
    background-color: ${unsafeCSS(theme.colors.ui.background__default.getVariable('color'))};
    color: ${unsafeCSS(theme.colors.text.static_icons__tertiary.getVariable('color'))};
    font-size: 0.75em;
    padding: 0.2em 1em;
    line-height: 1;
    border-radius: 6px;
    box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    gap: 0.5em;
  }
  #search-meta p {
    margin: 0;
  }
  #search-meta label {
    display: flex;
    align-items: center;
    gap: 0.25em;
    font-size: 0.95em;
    cursor: pointer;
  }
`;

export class FusionPeoplePickerList extends LitElement implements ListElementProps {
  static override styles: CSSResult[] = [listStyle];

  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  private _context = new ContextConsumer(this, { context: pickerContext, subscribe: true });

  controllers = {
    navigate: new ListNavigateController(this),
  };

  @property({
    type: Array,
    converter: (value: string | null) => {
      if (!value) return [];
      try {
        return JSON.parse(value);
      } catch {
        return [];
      }
    },
  })
  dataSources: PersonInfo[] = [];

  @property({ type: Number })
  maxHeight = 250;

  @property({ type: String })
  totalCount = '0/0';

  @queryAll('fusion-people-picker-list-item')
  listItems!: NodeListOf<FusionPeoplePickerListItem>;

  renderListItems() {
    return this.dataSources.map(
      (dataSource) => html`
        <li>
          <fusion-people-picker-list-item .dataSource=${dataSource} tabindex="0">
          </fusion-people-picker-list-item>
        </li>
      `,
    );
  }

  renderTotalCount() {
    if (this.dataSources.length === 0) {
      return html``;
    }

    return html`
      <div id="search-meta">
        <p>Displaying ${this.totalCount} results</p>
        |
        <label title="Include system accounts in search results">
          <fusion-checkbox
            style="--fusion-checkbox-size: 12px; --fusion-checkbox-spacing: 2px;"
            .checked=${this._context.value?.systemAccounts ?? false}
            @change=${(e: Event) => {
              this.dispatchEvent(
                new CustomEvent('toggle-system-accounts', {
                  detail: {
                    systemAccounts: (e.target as FusionCheckbox).checked,
                  },
                  bubbles: true,
                  composed: true,
                }),
              );
            }}
          ></fusion-checkbox>
          System accounts
        </label>
      </div>
    `;
  }

  override render() {
    const cssClasses = classMap({
      active: this.dataSources.length > 0,
    });

    return html`
      <div id="root">
        <div id="list" class=${cssClasses} style="max-height: ${this.maxHeight}px;">
          <ul>
            ${this.renderListItems()}
          </ul>
        </div>

        ${this.renderTotalCount()}
      </div>
    `;
  }
}

export function defineFusionPeoplePickerList(): void {
  defineFusionPeoplePickerListItem();
  defineFusionFormField();
  defineFusionCheckbox();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PEOPLE_PICKER_LIST_TAG)) {
    customElements.define(FUSION_PEOPLE_PICKER_LIST_TAG, FusionPeoplePickerList);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_PICKER_LIST_TAG]: FusionPeoplePickerList;
  }
}
