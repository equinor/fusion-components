import { type CSSResult, css, html, LitElement, type PropertyValues, unsafeCSS } from 'lit';
import { property, query } from 'lit/decorators.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import { theme } from '../../styles/theme.js';
import type { SearchElementProps } from './types.js';

export const FUSION_PEOPLE_PICKER_SEARCH_TAG = 'fusion-people-picker-search';

export class ClearInputEvent extends CustomEvent<void> {
  static readonly eventName = 'clearinput';
  constructor(args?: CustomEventInit<void>) {
    super(ClearInputEvent.eventName, args);
  }
}

export const searchStyle: CSSResult = css`
  :host {
    display: block;
    width: 225px;
    --search-input-height: 30px;
  }
  #input {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    outline: none;
    display: flex;
    width: 100%;
    height: var(--search-input-height);
    background: ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
    border: 1px solid transparent;
    border-radius: calc(var(--fwc-avatar-size, 3.5rem) * 0.5);
  }
  #input:hover,
  #input:focus-within {
    border-color: ${unsafeCSS(theme.colors.interactive.disabled__border.getVariable('color'))};
  }

  input {
    flex: 1;
    min-width: 0;
    font-family: ${unsafeCSS(theme.typography.paragraph.body_short.getVariable('fontFamily'))};
    font-size: 1rem;
    line-height: 1.5;
    letter-spacing: 0.025em;
    padding: 0 5px 0 12px;
    background: transparent;
    border: none;
    outline: none;
  }

  #clear-button-container {
    position: relative;
    height: var(--search-input-height);
    width: var(--search-input-height);
    flex-shrink: 0;
  }

  #clear-button {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: none;
    outline: none;
    color: ${unsafeCSS(theme.colors.text.static_icons__secondary.getVariable('color'))};
    border: none;
    border-radius: 100%;
    line-height: 0;
    font-size: 0.75rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  #clear-button:hover,
  #clear-button:focus {
    background: ${unsafeCSS(theme.colors.interactive.primary__hover_alt.value.hex)};
  }

  #clear-button:active {
    background: ${unsafeCSS(theme.colors.interactive.primary__selected_highlight.getVariable('color'))};
  }
`;

export class FusionPeoplePickerSearch extends LitElement implements SearchElementProps {
  static override styles: CSSResult[] = [searchStyle];

  static override shadowRootOptions = {
    ...LitElement.shadowRootOptions,
    delegatesFocus: true,
  };

  @property({ type: String, reflect: true })
  value = '';

  @property({ type: String })
  placeholder = 'Start typing name';

  @query('input#people-search')
  inputElement?: HTMLInputElement;

  protected override updated(changedProperties: PropertyValues): void {
    if (changedProperties.has('value') && this.inputElement) {
      this.inputElement.value = this.value;
    }
  }

  private handleFocus = (): void => {
    if (this.inputElement) {
      const searchLength = this.inputElement.value.length;
      this.inputElement.setSelectionRange(searchLength, searchLength);
    }
  };

  override connectedCallback(): void {
    super.connectedCallback();
    this.addEventListener('focus', this.handleFocus);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.removeEventListener('focus', this.handleFocus);
  }

  handleInput(event: InputEvent): void {
    this.value = (event.target as HTMLInputElement).value;
  }

  /** Clears the input field by setting the value property to an empty string. */
  public clear(): void {
    this.value = '';
    if (this.inputElement) {
      this.inputElement.value = '';
      this.inputElement.focus();
    }
  }

  clearInput(): void {
    this.clear();
    this.dispatchEvent(new ClearInputEvent());
  }

  override render() {
    return html`
      <div id="input">
        <input
          type="text"
          id="people-search"
          .value=${this.value}
          placeholder=${this.placeholder}
          @input=${this.handleInput}
        />
        <div id="clear-button-container">
          ${
            this.value
              ? html`<button
                  id="clear-button"
                  type="button"
                  aria-label="Clear search"
                  @click=${this.clearInput}
                >
                  <fusion-icon name="close"></fusion-icon>
                </button>`
              : html``
          }
        </div>
      </div>
    `;
  }
}

export function defineFusionPeoplePickerSearch(): void {
  defineFusionIcon();
  if (
    typeof customElements !== 'undefined' &&
    !customElements.get(FUSION_PEOPLE_PICKER_SEARCH_TAG)
  ) {
    customElements.define(FUSION_PEOPLE_PICKER_SEARCH_TAG, FusionPeoplePickerSearch);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_PICKER_SEARCH_TAG]: FusionPeoplePickerSearch;
  }
}
