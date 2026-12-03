import {
  type CSSResult,
  html,
  LitElement,
  nothing,
  type PropertyValues,
  type TemplateResult,
} from 'lit';
import { property, query } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { unsafeSVG } from 'lit/directives/unsafe-svg.js';
import { defineFusionDivider } from '../../lib/divider/fusion-divider.js';
import { defineFusionIcon, type FusionIcon } from '../../lib/icon/fusion-icon.js';
import { defineFusionList, type FusionList } from '../../lib/list/fusion-list.js';
import { defineFusionDotsProgress } from '../../lib/progress-indicator/fusion-dots-progress.js';
import {
  defineFusionTextInput,
  type FusionTextInput,
} from '../../lib/textinput/fusion-textinput.js';
import { SearchableDropdownController } from './controller.js';
import { sddStyles } from './element.css.js';
import { defineFusionSearchableDropdownProvider } from './fusion-searchable-dropdown-provider.js';
import type {
  SearchableDropdownControllerHost,
  SearchableDropdownIconType,
  SearchableDropdownProps,
  SearchableDropdownResolver,
  SearchableDropdownResult,
  SearchableDropdownResultItem,
} from './types.js';

export const FUSION_SEARCHABLE_DROPDOWN_TAG = 'fusion-searchable-dropdown';

/**
 * Searchable dropdown supporting single and multiple selection, async resolvers,
 * section groups, dividers, inline SVG/HTML graphics, and ancestor
 * `<fusion-searchable-dropdown-provider>` discovery.
 *
 * @element fusion-searchable-dropdown
 * @fires select - Dispatched with `{ selected: SearchableDropdownResult }`.
 * @fires dropdownClosed - Dispatched when the user clicks the trailing close button.
 */
export class FusionSearchableDropdown
  extends LitElement
  implements SearchableDropdownProps, SearchableDropdownControllerHost
{
  static override styles: CSSResult[] = [sddStyles];

  public controller: SearchableDropdownController;

  static override get observedAttributes(): string[] {
    return [
      ...super.observedAttributes,
      'select-text-on-focus',
      'leading-icon',
      'trailing-icon',
      'dropdown-height',
      'initial-text',
      'no-content-text',
      'selected-id',
    ];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'select-text-on-focus') {
      this.selectTextOnFocus = newVal !== null && newVal !== 'false';
    } else if (name === 'leading-icon' && newVal !== null) {
      this.leadingIcon = newVal;
    } else if (name === 'trailing-icon' && newVal !== null) {
      this.trailingIcon = newVal;
    } else if (name === 'dropdown-height' && newVal !== null) {
      this.dropdownHeight = newVal;
    } else if (name === 'initial-text' && newVal !== null) {
      this.initialText = newVal;
    } else if (name === 'no-content-text' && newVal !== null) {
      this.noContentText = newVal;
    } else if (name === 'selected-id') {
      this.selectedId = newVal ?? undefined;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: Boolean, reflect: true })
  override autofocus = false;

  @property({ type: Boolean })
  selectTextOnFocus = false;

  @property({ type: Boolean })
  disabled = false;

  @property({ type: String })
  dropdownHeight = '250px';

  @property({ type: String })
  graphic?: string;

  @property({ type: String })
  initialText = 'Start typing to search';

  @property({ type: String })
  noContentText = 'No results found';

  @property({ type: String })
  label?: string;

  @property({ type: String })
  leadingIcon = 'search';

  @property({ type: String })
  meta?: string;

  @property({ type: Boolean })
  multiple = false;

  @property({ type: String })
  placeholder = '';

  @property({ type: String })
  selectedId?: string;

  @property({ type: String })
  trailingIcon = 'close';

  @property({ type: String })
  value = '';

  @property({ type: String })
  variant = 'page';

  @property({ attribute: false })
  resolver?: SearchableDropdownResolver;

  @query('fusion-textinput')
  public textInputElement!: FusionTextInput;

  @query('fusion-list')
  public listElement!: FusionList;

  @query('fusion-icon[slot="trailing"]')
  public trailingIconElement!: FusionIcon;

  public selectedItems = new Set<SearchableDropdownResultItem['id']>();

  constructor() {
    super();
    this.controller = new SearchableDropdownController(this);
  }

  protected override updated(changedProperties: PropertyValues): void {
    super.updated(changedProperties);
    if (changedProperties.has('resolver') && this.resolver) {
      this.controller.updateResolver(this.resolver);
    }
    if (changedProperties.has('selectedId')) {
      this.controller.updateSelectedByProp();
    }
  }

  protected renderResultItem(item: SearchableDropdownResultItem): TemplateResult {
    const isTwoLine = Boolean(item.subTitle);
    const meta = item.meta || this.meta;
    const graphic = item.graphic || this.graphic;

    if (item.type === 'divider') {
      return html`<fusion-divider color="medium"></fusion-divider>`;
    }

    if (meta === 'check') {
      return html`
        <fusion-check-list-item
          ?disabled=${Boolean(item.isDisabled)}
          ?selected=${this.selectedItems.has(item.id) || Boolean(item.isSelected)}
          ?twoline=${isTwoLine}
          graphic=${graphic ? 'icon' : nothing}
          value=${item.id}
        >
          ${this.renderItemGraphic(graphic, item.graphicType)}
          <div class="item-text ${item.isError ? 'item-error' : ''}">
            <span class="item-title">${item.title}</span>
            ${isTwoLine ? html`<span class="item-subtitle">${item.subTitle}</span>` : nothing}
          </div>
        </fusion-check-list-item>
      `;
    }

    return html`
      <fusion-list-item
        ?disabled=${Boolean(item.isDisabled)}
        ?selected=${this.selectedItems.has(item.id) || Boolean(item.isSelected)}
        ?twoline=${isTwoLine}
        graphic=${graphic ? 'icon' : nothing}
        ?has-meta=${Boolean(meta)}
        value=${item.id}
      >
        ${this.renderItemGraphic(graphic, item.graphicType)}
        <div class="item-text ${item.isError ? 'item-error' : ''}">
          <span class="item-title">${item.title}</span>
          ${isTwoLine ? html`<span class="item-subtitle">${item.subTitle}</span>` : nothing}
        </div>
        ${this.renderItemMeta(meta, item.metaType)}
      </fusion-list-item>
    `;
  }

  protected renderItemGraphic(
    graphic?: string,
    graphicType?: SearchableDropdownIconType,
  ): TemplateResult | typeof nothing {
    if (!graphic) {
      return nothing;
    }
    if (graphicType === 'inline-svg') {
      return html`<span slot="graphic">${unsafeSVG(graphic)}</span>`;
    }
    if (graphicType === 'inline-html') {
      return html`<span slot="graphic">${unsafeHTML(graphic)}</span>`;
    }
    return html`<fusion-icon slot="graphic" icon=${graphic}></fusion-icon>`;
  }

  protected renderItemMeta(
    meta?: string,
    metaType?: SearchableDropdownIconType,
  ): TemplateResult | typeof nothing {
    if (!meta) {
      return nothing;
    }
    if (metaType === 'inline-svg') {
      return html`<span slot="meta">${unsafeSVG(meta)}</span>`;
    }
    if (metaType === 'inline-html') {
      return html`<span slot="meta">${unsafeHTML(meta)}</span>`;
    }
    return html`<fusion-icon slot="meta" icon=${meta}></fusion-icon>`;
  }

  protected renderResult(result: SearchableDropdownResult): TemplateResult {
    return html`
      <div class="list">
        <div class="list-scroll" style="max-height: ${this.dropdownHeight};">
          <fusion-list
            ?activatable=${!this.multiple}
            ?multi=${this.multiple}
            @action=${this.controller.handleSelect}
          >
            ${result.map((item) => {
              if (item.type === 'section') {
                return html`
                  <div class="section-title">${item.title}</div>
                  ${item.children?.map((child) => this.renderResultItem(child))}
                `;
              }
              return this.renderResultItem(item);
            })}
          </fusion-list>
        </div>
      </div>
    `;
  }

  protected renderCloseIcon(): TemplateResult | typeof nothing {
    if (!this.controller.isOpen && !this.value) {
      return nothing;
    }
    return html`
      <fusion-icon
        aria-label="close"
        class="interactive"
        icon=${this.trailingIcon}
        slot="trailing"
        tabindex="0"
        @click=${this.controller.closeClick}
        @keydown=${this.controller.closeClick}
      ></fusion-icon>
    `;
  }

  protected renderLoading(): TemplateResult {
    return html`
      <div class="list">
        <div class="list-scroll" style="max-height: ${this.dropdownHeight};">
          <fusion-list>
            <fusion-list-item disabled>
              <fusion-dots-progress color="primary"></fusion-dots-progress>
            </fusion-list-item>
          </fusion-list>
        </div>
      </div>
    `;
  }

  protected renderDropdown(): TemplateResult | typeof nothing {
    if (!this.controller.isOpen) {
      return nothing;
    }
    return html`
      ${this.controller.task.render({
        initial: () => this.renderLoading(),
        pending: () => this.renderLoading(),
        complete: (result) => this.renderResult(result),
        error: (err: unknown) => html`
          <div class="list">
            <div class="list-scroll">
              <fusion-list>
                <fusion-list-item disabled>
                  <span class="item-error">${String(err)}</span>
                </fusion-list-item>
              </fusion-list>
            </div>
          </div>
        `,
      })}
    `;
  }

  protected override render(): TemplateResult {
    const isOutlined = this.variant === 'page-outlined';
    const isDense =
      this.variant === 'page-dense' ||
      this.variant === 'header' ||
      this.variant === 'header-filled';

    return html`
      <div class="input variant-${this.variant}">
        <fusion-textinput
          .value=${this.value}
          ?dense=${isDense}
          ?disabled=${this.disabled}
          ?outlined=${isOutlined}
          variant=${isOutlined ? 'outlined' : 'filled'}
          icon=${ifDefined(this.leadingIcon)}
          label=${ifDefined(this.label)}
          placeholder=${ifDefined(this.placeholder)}
          @click=${(e: MouseEvent) => {
            e.stopPropagation();
            if (!this.disabled) {
              this.controller.isOpen = true;
            }
          }}
          @focus=${() => {
            if (!this.disabled) {
              this.controller.isOpen = true;
              if (this.selectTextOnFocus && this.textInputElement) {
                this.textInputElement.select();
              }
            }
          }}
          @keyup=${this.controller.handleKeyup}
          @input=${(e: Event) => {
            const target = e.target as FusionTextInput;
            this.value = target.value;
            if (!this.controller.isOpen && !this.disabled) {
              this.controller.isOpen = true;
            }
          }}
        >
          <slot name="leading" slot="leading"></slot>
          <slot name="trailing" slot="trailing">${this.renderCloseIcon()}</slot>
        </fusion-textinput>
        ${this.renderDropdown()}
      </div>
    `;
  }
}

export function defineFusionSearchableDropdown(): void {
  defineFusionDivider();
  defineFusionIcon();
  defineFusionList();
  defineFusionDotsProgress();
  defineFusionTextInput();
  defineFusionSearchableDropdownProvider();
  if (
    typeof customElements !== 'undefined' &&
    !customElements.get(FUSION_SEARCHABLE_DROPDOWN_TAG)
  ) {
    customElements.define(FUSION_SEARCHABLE_DROPDOWN_TAG, FusionSearchableDropdown);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_SEARCHABLE_DROPDOWN_TAG]: FusionSearchableDropdown;
  }
}
