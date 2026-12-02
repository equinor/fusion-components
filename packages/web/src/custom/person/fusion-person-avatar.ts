import { autoPlacement, autoUpdate, computePosition, offset, shift } from '@floating-ui/dom';
import { type CSSResult, css, html, type TemplateResult } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { when } from 'lit/directives/when.js';
import { defineFusionIcon } from '../../lib/icon/fusion-icon.js';
import { defineFusionSkeleton } from '../../lib/skeleton/fusion-skeleton.js';
import { PersonBaseElement } from './base.js';
import { defineFusionPersonCard } from './fusion-person-card.js';
import type { PersonAvatarSize, PersonCardTrigger, PersonInfo } from './types.js';
import { createInitialsAvatarUrl, mapResolveToPersonInfo } from './utils.js';

export const FUSION_PERSON_AVATAR_TAG = 'fusion-person-avatar';

const clickOutside = (e: MouseEvent): void => {
  for (const el of FusionPersonAvatar.openedPersonAvatars) {
    if (el && el !== e.target) {
      FusionPersonAvatar.hideFloating(el);
    }
  }
};

const avatarStyle: CSSResult = css`
  :host {
    --fwc-avatar-size: 3.5rem;
    --fusion-avatar-size: var(--fwc-avatar-size);
    display: inline-flex;
  }
  :host([size='x-small']) {
    --fwc-avatar-size: 1.25rem;
  }
  :host([size='small']) {
    --fwc-avatar-size: 1.9rem;
  }
  :host([size='large']) {
    --fwc-avatar-size: 5rem;
  }

  #root {
    position: relative;
    display: inline-flex;
  }
  #root.disabled {
    opacity: 0.5;
  }

  #avatar-element-container {
    position: relative;
    width: var(--fwc-avatar-size);
    height: var(--fwc-avatar-size);
  }
  #avatar-element-container img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    display: block;
  }

  #floating {
    position: absolute;
    width: max-content;
    top: 0;
    left: 0;
    z-index: 10000;
  }

  #avatar-badge {
    color: #ffffff;
    position: absolute;
    right: -0.25em;
    bottom: 0;
    font-size: calc(var(--fwc-avatar-size) / 5);
    border-radius: 100%;
    padding: 0.1em;
    display: flex;
    justify-content: center;
  }
`;

/**
 * Element for displaying a person's avatar with optional admin/app badge and
 * floating `<fusion-person-card>` preview on hover or click.
 *
 * @element fusion-person-avatar
 */
export class FusionPersonAvatar extends PersonBaseElement {
  static override styles: CSSResult[] = [avatarStyle];

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, 'picture-src', 'show-letter'];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'picture-src') {
      this.pictureSrc = newVal ?? undefined;
    } else if (name === 'show-letter') {
      this.showLetter = newVal !== null;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({ type: String, reflect: true })
  size?: PersonAvatarSize;

  @property({ type: String, reflect: true })
  pictureSrc?: string;

  @property({ type: Boolean, reflect: true })
  clickable?: boolean;

  @property({ type: String, attribute: 'trigger', reflect: true })
  trigger: PersonCardTrigger = 'hover';

  @property({ type: Boolean })
  disabled?: boolean;

  @property({ type: Boolean })
  showLetter?: boolean;

  @state()
  isFloatingOpen = false;

  @query('#floating')
  public floating!: HTMLDivElement;

  @query('#root')
  public root!: HTMLDivElement;

  static openedPersonAvatars: FusionPersonAvatar[] = [];

  cleanup: VoidFunction = () => {};

  protected hideFloatingTask?: ReturnType<typeof setTimeout>;
  protected showFloatingTask?: ReturnType<typeof setTimeout>;

  handleFloatingUi(): VoidFunction {
    const root = this.root;
    const floating = this.floating;
    if (!root || !floating) {
      return () => {};
    }

    const update = (): void => {
      void computePosition(root, floating, {
        placement: 'bottom-start',
        middleware: [
          offset(5),
          autoPlacement({
            allowedPlacements: ['bottom-start', 'top-start'],
          }),
          shift({ padding: 5 }),
        ],
      }).then(({ x, y }) => {
        Object.assign(floating.style, {
          left: `${x}px`,
          top: `${y}px`,
        });
      });
    };
    return autoUpdate(root, floating, update);
  }

  protected renderBadge(person: Partial<PersonInfo>): TemplateResult {
    if (person.applicationId || person.accountType === 'Admin') {
      const badgeIcon = person.applicationId ? 'apps' : 'star_filled';
      return html`
        <div
          slot="badge"
          id="avatar-badge"
          style="background-color: ${person.avatarColor ?? '#007079'};"
        >
          <fusion-icon icon=${badgeIcon}></fusion-icon>
        </div>
      `;
    }
    return html``;
  }

  protected renderImage(person: Partial<PersonInfo>): TemplateResult {
    const src =
      this.pictureSrc ||
      person.avatarUrl ||
      createInitialsAvatarUrl(person.name, person.avatarColor);
    return html`<img src=${src} alt=${person.name ?? ''} />`;
  }

  protected renderAvatarElement(details: Partial<PersonInfo>, trigger = true): TemplateResult {
    if (!trigger) {
      return html`
        <div id="avatar-element-container" @click=${this.handleOnClick}>
          ${this.renderImage(details)} ${this.renderBadge(details)}
        </div>
      `;
    }

    return html`
      <div
        id="avatar-element-container"
        @click=${this.handleOnClick}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        ${this.renderImage(details)} ${this.renderBadge(details)}
      </div>
    `;
  }

  protected override render(): TemplateResult {
    if (!this.tasks) {
      return this.renderImagePlaceholder();
    }
    const classes = classMap({
      disabled: this.disabled ?? false,
    });
    return html`
      <div id="root" class=${classes}>
        ${this.tasks.resolve.render({
          complete: (details) => {
            const firstDetail = details[0];
            const person = firstDetail ? mapResolveToPersonInfo(firstDetail) : this.dataSource;
            if (!person) {
              return this.renderImagePlaceholder(true);
            }
            return html`
              ${this.renderAvatarElement(person)}
              <div
                id="floating"
                @mouseover=${this.handleFloatingMouseOver}
                @mouseout=${this.handleFloatingMouseOut}
              >
                <slot name="floating">
                  ${when(
                    this.isFloatingOpen,
                    () => html`
                      <fusion-person-card
                        @click=${(e: MouseEvent) => e.stopPropagation()}
                        .dataSource=${person}
                      >
                        <div slot="avatar">${this.renderAvatarElement(person, false)}</div>
                      </fusion-person-card>
                    `,
                  )}
                </slot>
              </div>
            `;
          },
          pending: () => html`${this.renderImagePlaceholder(true)}`,
          error: () => html`${this.renderImagePlaceholder(false)}`,
        })}
      </div>
    `;
  }

  public renderImagePlaceholder(inactive?: boolean): TemplateResult {
    return html`
      <fusion-skeleton
        size=${this.size ?? 'medium'}
        variant="circle"
        icon="image"
        ?inactive=${inactive}
      ></fusion-skeleton>
    `;
  }

  public getToolbarPlaceholderIconSize(size: string): string {
    return size === 'small' ? 'x-small' : 'small';
  }

  static hideFloating(el: FusionPersonAvatar): void {
    window.removeEventListener('click', clickOutside);
    el.isFloatingOpen = false;
    el.cleanup();
    el.cleanup = () => {};
    const index = FusionPersonAvatar.openedPersonAvatars.indexOf(el);
    if (index !== -1) {
      FusionPersonAvatar.openedPersonAvatars.splice(index, 1);
    }
  }

  static hideAllFloating(): void {
    for (const el of [...FusionPersonAvatar.openedPersonAvatars]) {
      FusionPersonAvatar.hideFloating(el);
    }
  }

  showFloating(): void {
    FusionPersonAvatar.openedPersonAvatars.push(this);
    window.addEventListener('click', clickOutside);
    this.isFloatingOpen = true;
    this.cleanup = this.handleFloatingUi();
  }

  protected handleOnClick(e: MouseEvent): void {
    if (this.trigger === 'click' && !this.disabled) {
      FusionPersonAvatar.hideAllFloating();
      if (
        e.target &&
        (e.target as Node).getRootNode() instanceof ShadowRoot &&
        ((e.target as Node).getRootNode() as ShadowRoot).host === this
      ) {
        e.stopPropagation();
      }
      this.showFloating();
    }
  }

  protected clearHideFloatingTask(): void {
    if (this.hideFloatingTask) {
      clearTimeout(this.hideFloatingTask);
    }
    this.hideFloatingTask = undefined;
  }

  protected invokeHideFloatingTask(): void {
    this.hideFloatingTask = setTimeout(() => {
      FusionPersonAvatar.hideAllFloating();
      this.clearHideFloatingTask();
    }, 500);
  }

  protected clearShowFloatingTask(): void {
    if (this.showFloatingTask) {
      clearTimeout(this.showFloatingTask);
    }
    this.showFloatingTask = undefined;
  }

  protected invokeShowFloatingTask(): void {
    this.showFloatingTask = setTimeout(() => {
      this.showFloating();
      this.clearShowFloatingTask();
    }, 500);
  }

  protected handleMouseOver(_e: MouseEvent): void {
    this.clearHideFloatingTask();
    if (this.trigger === 'hover' && !this.isFloatingOpen && !this.disabled) {
      FusionPersonAvatar.hideAllFloating();
      this.invokeShowFloatingTask();
    }
  }

  protected handleMouseOut(_e: MouseEvent): void {
    if (this.showFloatingTask) {
      this.clearShowFloatingTask();
      return;
    }
    if (this.trigger === 'hover' && this.isFloatingOpen && !this.disabled) {
      this.invokeHideFloatingTask();
    }
  }

  protected handleFloatingMouseOver(): void {
    if (this.trigger === 'hover' && this.isFloatingOpen && !this.disabled) {
      this.clearHideFloatingTask();
    }
  }

  protected handleFloatingMouseOut(): void {
    if (this.trigger === 'hover' && this.isFloatingOpen && !this.disabled) {
      this.invokeHideFloatingTask();
    }
  }
}

export function defineFusionPersonAvatar(): void {
  defineFusionIcon();
  defineFusionSkeleton();
  defineFusionPersonCard();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_PERSON_AVATAR_TAG)) {
    customElements.define(FUSION_PERSON_AVATAR_TAG, FusionPersonAvatar);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_PERSON_AVATAR_TAG]: FusionPersonAvatar;
  }
}
