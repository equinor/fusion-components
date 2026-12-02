import { ContextConsumer } from '@lit/context';
import {
  type CSSResult,
  css,
  html,
  LitElement,
  type ReactiveController,
  type TemplateResult,
  unsafeCSS,
} from 'lit';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { when } from 'lit/directives/when.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import { theme } from '../../styles/theme.js';
import { defineFusionPersonAvatar } from '../person/fusion-person-avatar.js';
import type { PersonInfo } from '../person/types.js';
import { pickerContext } from './context.js';
import type { ListItemElementProps } from './types.js';

export const FUSION_PEOPLE_PICKER_LIST_ITEM_TAG = 'fusion-people-picker-list-item';

export class NavigateListItemEvent extends CustomEvent<{
  direction: number;
  sourceElement: FusionPeoplePickerListItem;
}> {
  constructor(direction: number, sourceElement: FusionPeoplePickerListItem) {
    super('navigate-list-item', {
      detail: { direction, sourceElement },
      bubbles: true,
      composed: true,
    });
  }
}

class ListItemNavigateController implements ReactiveController {
  #host: FusionPeoplePickerListItem;

  constructor(host: FusionPeoplePickerListItem) {
    this.#host = host;
    this.#host.addController(this);
  }

  hostDisconnected(): void {
    this.#host.removeController(this);
  }

  navigateToAdjacentItem(direction: number): void {
    this.#host.dispatchEvent(new NavigateListItemEvent(direction, this.#host));
  }
}

export const listItemStyle: CSSResult = css`
  :host {
    display: block;
  }

  #item {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    gap: 1rem;
    margin: 0;
    padding: 0.5rem;
    cursor: pointer;
  }

  #item:hover,
  #item:focus {
    background: ${unsafeCSS(theme.colors.interactive.primary__selected_hover.getVariable('color'))};
  }

  #item:focus {
    outline: 2px inset ${unsafeCSS(theme.colors.interactive.focus.getVariable('color'))};
  }

  #item.selected {
    background: ${unsafeCSS(theme.colors.interactive.secondary__highlight.getVariable('color'))};
  }

  #item.selected:hover,
  #item.selected:focus {
    background: ${unsafeCSS(theme.colors.interactive.danger__highlight.getVariable('color'))};
  }

  #item-name {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  #item-name p {
    margin: 0.1rem 0 0 0;
    font-size: 0.8rem;
  }

  #item-name p:first-child {
    font-size: 0.875rem;
    margin-top: 0;
    font-weight: ${unsafeCSS(theme.typography.paragraph.body_short_bold.getVariable('fontWeight'))};
  }

  #item-name p:last-child {
    font-size: 0.625rem;
  }

  #expired {
    color: ${unsafeCSS(theme.colors.interactive.danger__text.getVariable('color'))};
  }
`;

export class FusionPeoplePickerListItem extends LitElement implements ListItemElementProps {
  static override styles: CSSResult[] = [listItemStyle];

  private _context = new ContextConsumer(this, { context: pickerContext, subscribe: true });

  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  protected controllers = {
    navigate: new ListItemNavigateController(this),
  };

  @property({
    type: Object,
    converter(value) {
      try {
        return JSON.parse(value ?? '{}');
      } catch {
        return value;
      }
    },
  })
  dataSource: PersonInfo = {} as PersonInfo;

  selectAction(): void {
    if (this.dataSource.azureId === 'no-results-found') {
      return;
    }

    if (this._context.value?.selected?.selectedPeople.has(this.dataSource.azureId)) {
      this._context.value?.selected?.removePerson(this.dataSource.azureId);
    } else {
      this._context.value?.selected?.addPerson(this.dataSource);
    }
  }

  handleSelectClick(): void {
    this.selectAction();
  }

  handleSelectKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.selectAction();
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      this.controllers.navigate.navigateToAdjacentItem(direction);
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      this.dispatchEvent(new CustomEvent('navigate-to-search', { bubbles: true, composed: true }));
    }
  }

  renderSubtitle(person: Partial<PersonInfo>): TemplateResult {
    const subtitle = this._context.value?.subtitle ?? '';

    if (!subtitle || person.isExpired) {
      return html``;
    }

    if (subtitle in person && person[subtitle]) {
      return html`<p>${person[subtitle]}</p>`;
    }

    return html``;
  }

  renderSecondarySubtitle(person: Partial<PersonInfo>): TemplateResult {
    if (person.isExpired) {
      return html`<p id="expired">Account expired</p>`;
    }

    const secondarySubtitle = this._context.value?.secondarySubtitle ?? '';

    if (!secondarySubtitle) {
      return html``;
    }

    if (secondarySubtitle in person && person[secondarySubtitle]) {
      return html`<p>${person[secondarySubtitle]}</p>`;
    }

    return html``;
  }

  override render(): TemplateResult {
    const cssClasses = {
      selected: this._context.value?.selected?.selectedPeople.has(this.dataSource.azureId) ?? false,
    };
    return html`
      <div
        id="item"
        tabindex="0"
        class=${classMap(cssClasses)}
        @click=${this.handleSelectClick}
        @keydown=${this.handleSelectKeyDown}
      >
        <div id="item-avatar">
          ${when(
            this.dataSource.azureId !== 'no-results-found',
            () =>
              html`<fusion-person-avatar .dataSource=${this.dataSource} size="small"></fusion-person-avatar>`,
          )}
        </div>
        <div id="item-name">
          <p>${this.dataSource.name || this.dataSource.applicationName || 'No name available'}</p>
          ${this.renderSubtitle(this.dataSource)} ${this.renderSecondarySubtitle(this.dataSource)}
        </div>
      </div>
    `;
  }
}

export function defineFusionPeoplePickerListItem(): void {
  defineFusionPersonAvatar();
  defineFusionIcon();
  if (
    typeof customElements !== 'undefined' &&
    !customElements.get(FUSION_PEOPLE_PICKER_LIST_ITEM_TAG)
  ) {
    customElements.define(FUSION_PEOPLE_PICKER_LIST_ITEM_TAG, FusionPeoplePickerListItem);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_PICKER_LIST_ITEM_TAG]: FusionPeoplePickerListItem;
  }
}
