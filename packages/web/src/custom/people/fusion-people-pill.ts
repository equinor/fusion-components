import { ContextConsumer } from '@lit/context';
import { type CSSResult, css, html, LitElement, type TemplateResult, unsafeCSS } from 'lit';
import { property } from 'lit/decorators.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import { theme } from '../../styles/theme.js';
import { defineFusionPersonAvatar } from '../person/fusion-person-avatar.js';
import type { PersonInfo } from '../person/types.js';
import { pickerContext } from './context.js';
import type { PillElementProps } from './types.js';

export const FUSION_PEOPLE_PILL_TAG = 'fusion-people-pill';

export const pillStyle: CSSResult = css`
  :host {
    display: inline-block;
  }

  #people-pill {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    gap: 0.5rem;
    height: 30px;
    border-radius: calc(var(--fwc-avatar-size, 3.5rem) * 0.5);
    background-color: ${unsafeCSS(theme.colors.ui.background__light.getVariable('color'))};
    border: 1px solid transparent;
  }

  #people-pill:hover,
  #people-pill:focus-within {
    border-color: ${unsafeCSS(theme.colors.interactive.disabled__border.getVariable('color'))};
  }

  #people-pill-avatar {
    position: relative;
    top: 1.7px;
  }

  #people-pill-name {
    max-width: 140px;
  }

  #people-pill-name p {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    margin: 0;
    font-size: 0.75rem;
  }

  #people-pill-name p:first-child {
    font-weight: ${unsafeCSS(theme.typography.paragraph.body_short_bold.getVariable('fontWeight'))};
  }

  #subtitle-expired {
    color: ${unsafeCSS(theme.colors.interactive.danger__text.getVariable('color'))};
  }

  #people-pill-delete button {
    --fusion-close-btn-padding: calc(${unsafeCSS(theme.typography.paragraph.body_short.getVariable('fontSize'))} * 0.4);
    background: none;
    outline: none;
    padding: var(--fusion-close-btn-padding);
    margin: var(--fusion-close-btn-margin, 0);
    color: ${unsafeCSS(theme.colors.text.static_icons__secondary.getVariable('color'))};
    border: none;
    border-radius: 100%;
    line-height: 0;
    font-size: 0.75rem;
    cursor: pointer;
  }

  #people-pill-delete button:hover,
  #people-pill-delete button:focus {
    background: ${unsafeCSS(theme.colors.interactive.primary__hover_alt.value.hex)};
  }

  #people-pill-delete button:active {
    background: ${unsafeCSS(theme.colors.interactive.primary__selected_highlight.getVariable('color'))};
  }
`;

export class FusionPeoplePill extends LitElement implements PillElementProps {
  static override styles: CSSResult[] = [pillStyle];

  private _context = new ContextConsumer(this, { context: pickerContext, subscribe: true });

  @property({
    type: Object,
    converter(value) {
      try {
        return JSON.parse(value ?? '{}');
      } catch {
        return {};
      }
    },
  })
  dataSource: PersonInfo = {} as PersonInfo;

  personSubtitle(person: Partial<PersonInfo>): TemplateResult | undefined {
    if (person.isExpired) {
      return html`<p id="subtitle-expired">Account expired</p>`;
    }

    const subtitle = this._context.value?.subtitle;

    if (!subtitle) {
      return undefined;
    }

    if (subtitle in person && person[subtitle]) {
      return html`<p>${person[subtitle]}</p>`;
    }

    return undefined;
  }

  deleteButton(azureId: string): TemplateResult {
    if (!this._context.value?.editable) {
      return html`<span>&nbsp;</span>`;
    }

    return html`
      <button
        type="button"
        aria-label=${`Remove ${this.dataSource.name || 'person'}`}
        @click=${() => this._context.value?.selected?.removePerson(azureId)}
      >
        <fusion-icon name="close"></fusion-icon>
      </button>
    `;
  }

  override render(): TemplateResult {
    return html`
      <div id="people-pill">
        <div id="people-pill-avatar">
          <fusion-person-avatar .dataSource=${this.dataSource} size="small"></fusion-person-avatar>
        </div>
        <div id="people-pill-name">
          <p>${this.dataSource.name || this.dataSource.applicationName || 'No name available'}</p>
          ${this.personSubtitle(this.dataSource)}
        </div>
        <div id="people-pill-delete">${this.deleteButton(this.dataSource.azureId)}</div>
      </div>
    `;
  }
}

export function defineFusionPeoplePill(): void {
  defineFusionPersonAvatar();
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PEOPLE_PILL_TAG)) {
    customElements.define(FUSION_PEOPLE_PILL_TAG, FusionPeoplePill);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PEOPLE_PILL_TAG]: FusionPeoplePill;
  }
}
