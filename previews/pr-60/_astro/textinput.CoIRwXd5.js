import{Ap as e,Dp as t,Fp as n,Lp as r,Mp as i,Np as a,Op as o,kp as s,r as c}from"./fusion-icon.CHFsTmc7.js";import{a as ee,i as te,o as l,r as ne}from"./unsafe-html.mffBDy01.js";import{O as re,S as u,c as ie,l as ae,o as oe,p as se,r as ce,s as le,u as ue}from"./fusion-textinput.qtQ9L33P.js";var d=`important`,de=` !`+d,f=ne(class extends te{constructor(e){if(super(e),e.type!==ee.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(de);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?d:``):n[e]=r}}return i}}),p=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},m=`fwc-banner`,fe={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`,success:`check_circle_outlined`,neutral:`info_circle`};function pe(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var h=class extends s{constructor(){super(...arguments),this.dismissible=!1,this.closeLabel=`Dismiss`}static{this.styles=r`
    :host {
      display: block;
      font-family: inherit;
    }

    .banner {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm, 0.75rem);
      padding-block: var(--eds-spacing-inset-sm-vertical-squared, 0.75rem);
      padding-inline: var(--eds-spacing-inset-md-horizontal, 1rem);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      border: 1px solid var(--eds-color-border-info-medium, #0084c4);
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
      box-sizing: border-box;
    }

    .banner[data-tone='info'] {
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      border-color: var(--eds-color-border-info-medium, #0084c4);
      --_banner-icon-color: var(--eds-color-text-info-subtle, #004f75);
    }

    .banner[data-tone='warning'] {
      background-color: var(--eds-color-bg-warning-surface, #ffe7d6);
      border-color: var(--eds-color-border-warning-medium, #ff9200);
      --_banner-icon-color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .banner[data-tone='danger'] {
      background-color: var(--eds-color-bg-danger-surface, #ffc1c1);
      border-color: var(--eds-color-border-danger-medium, #eb0000);
      --_banner-icon-color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .banner[data-tone='success'] {
      background-color: var(--eds-color-bg-success-surface, #e6faec);
      border-color: var(--eds-color-border-success-medium, #4bb748);
      --_banner-icon-color: var(--eds-color-text-success-subtle, #206b2e);
    }

    .banner[data-tone='neutral'] {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-neutral-medium, #bebebe);
      --_banner-icon-color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--_banner-icon-color, var(--eds-color-text-info-subtle, #004f75));
      --fusion-icon-size: 20px;
    }

    .message {
      flex: 1 1 auto;
      min-width: 0;
    }

    .actions {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      flex-shrink: 0;
    }

    .actions[hidden] {
      display: none;
    }
  `}get effectiveTone(){return this.tone??this.variant??`info`}handleActionsSlotChange(){this.requestUpdate()}handleDismiss(){let e={tone:this.effectiveTone};this.dispatchEvent(new CustomEvent(`close`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:e,bubbles:!0,composed:!0}))}render(){let t=this.effectiveTone,n=this.icon??fe[t],r=t===`danger`||t===`warning`,i=t===`danger`?`assertive`:`polite`,o=pe(this,`actions`);return a`
      <div
        class="banner"
        part="banner"
        role=${r?`alert`:`status`}
        aria-live=${i}
        data-tone=${t}
      >
        <span class="icon" part="icon">
          <slot name="icon">
            ${n?a`<fwc-icon name=${n}></fwc-icon>`:e}
          </slot>
        </span>

        <div class="message" part="message">
          <slot>${this.message??e}</slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!o&&!this.dismissible}>
          <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          ${this.dismissible?a`
                  <fwc-icon-button
                    part="dismiss"
                    icon="close"
                    size="x-small"
                    color="neutral"
                    label=${this.closeLabel}
                    @fusion-click=${this.handleDismiss}
                  ></fwc-icon-button>
                `:e}
        </div>
      </div>
    `}};p([o({type:String,reflect:!0})],h.prototype,`tone`,void 0),p([o({type:String,reflect:!0})],h.prototype,`variant`,void 0),p([o({type:String,reflect:!0})],h.prototype,`icon`,void 0),p([o({type:String})],h.prototype,`message`,void 0),p([o({type:Boolean,reflect:!0})],h.prototype,`dismissible`,void 0),p([o({type:String,attribute:`close-label`})],h.prototype,`closeLabel`,void 0);function me(){c(),re(),typeof customElements<`u`&&!customElements.get(`fwc-banner`)&&customElements.define(m,h)}me();var g=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},he=`fwc-card`;function _(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function ge(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var v=class extends s{constructor(){super(...arguments),this.variant=`default`,this.elevation=`none`,this.padding=`md`,this.interactive=!1,this.clickable=!1}static{this.styles=r`
    :host {
      display: block;
      font-family: inherit;
      --_card-pad-y: var(--eds-spacing-inset-md-vertical-squared, 1rem);
      --_card-pad-x: var(--eds-spacing-inset-md-horizontal, 1rem);
    }

    :host([padding='none']) {
      --_card-pad-y: 0;
      --_card-pad-x: 0;
    }

    :host([padding='sm']) {
      --_card-pad-y: var(--eds-spacing-inset-sm-vertical-squared, 0.75rem);
      --_card-pad-x: var(--eds-spacing-inset-sm-horizontal, 0.75rem);
    }

    :host([padding='lg']) {
      --_card-pad-y: var(--eds-spacing-inset-lg-vertical-squared, 1.25rem);
      --_card-pad-x: var(--eds-spacing-inset-lg-horizontal, 1.25rem);
    }

    .card {
      display: flex;
      flex-direction: column;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      overflow: hidden;
      box-sizing: border-box;
      transition:
        border-color 140ms ease,
        box-shadow 140ms ease,
        background-color 140ms ease;
    }

    /* ── Semantic variants ── */
    .card[data-variant='info'] {
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      border-color: var(--eds-color-border-info-subtle, #8cc3df);
    }

    .card[data-variant='warning'] {
      background-color: var(--eds-color-bg-warning-surface, #ffe7d6);
      border-color: var(--eds-color-border-warning-subtle, #f7b87a);
    }

    .card[data-variant='danger'] {
      background-color: var(--eds-color-bg-danger-surface, #ffc1c1);
      border-color: var(--eds-color-border-danger-subtle, #f29a9a);
    }

    .card[data-variant='success'] {
      background-color: var(--eds-color-bg-success-surface, #e6faec);
      border-color: var(--eds-color-border-success-subtle, #8ed89a);
    }

    /* ── Elevation ── */
    .card[data-elevation='raised'] {
      box-shadow: var(
        --eds-elevation-low,
        0px 1px 8px 0px rgba(0, 0, 0, 0.2),
        0px 4px 8px 3px rgba(0, 0, 0, 0.12)
      );
    }

    .card[data-elevation='overlay'] {
      box-shadow: var(
        --eds-elevation-high,
        0px 4px 12px 0px rgba(0, 0, 0, 0.2),
        0px 12px 16px 6px rgba(0, 0, 0, 0.12)
      );
    }

    /* ── Interactive affordance ── */
    .card[data-interactive] {
      cursor: pointer;
    }

    .card[data-interactive]:hover {
      border-color: var(--eds-color-border-accent-strong, #21767e);
    }

    .card[data-interactive]:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #6fb6e9);
      outline-offset: 2px;
    }

    /* ── Sections ── */
    .media[hidden],
    .header[hidden],
    .body[hidden],
    .actions[hidden] {
      display: none;
    }

    .media ::slotted(*) {
      display: block;
      width: 100%;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 0.75rem);
      padding-block-start: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }

    .header-titles {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-4xs, 0.125rem);
      min-width: 0;
    }

    .heading {
      margin: 0;
      font-size: var(--eds-typography-header-md-font-size, 1rem);
      line-height: var(--eds-typography-header-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-header-md-font-weight-bolder, 500);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .subheading {
      margin: 0;
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      line-height: var(--eds-typography-ui-body-sm-line-height-default, 1rem);
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .body {
      flex: 1 1 auto;
      padding-block: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }

    .actions {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      padding-block-end: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }
  `}get isInteractive(){return this.interactive||this.clickable}handleSlotChange(){this.requestUpdate()}emitClick(e){if(!this.isInteractive)return;let t={variant:this.variant,originalEvent:e};this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:t,bubbles:!0,composed:!0}))}handleClick(e){this.emitClick(e)}handleKeyDown(e){this.isInteractive&&e.target===e.currentTarget&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.emitClick(e))}render(){let t=_(this,`media`),n=_(this,`header`),r=ge(this),i=_(this,`actions`),o=n||!!this.heading||!!this.subheading,s=this.isInteractive;return a`
      <div
        class="card"
        part="card"
        data-variant=${this.variant}
        data-elevation=${this.elevation}
        ?data-interactive=${s}
        role=${s?`button`:e}
        tabindex=${s?`0`:e}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="media" part="media" ?hidden=${!t}>
          <slot name="media" @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="header" part="header" ?hidden=${!o}>
          <slot name="header" @slotchange=${this.handleSlotChange}>
            <div class="header-titles">
              ${this.heading?a`<h3 class="heading" part="heading">${this.heading}</h3>`:e}
              ${this.subheading?a`<p class="subheading" part="subheading">${this.subheading}</p>`:e}
            </div>
          </slot>
        </div>

        <div class="body" part="body" ?hidden=${!r&&(o||t||i)}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!i}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};g([o({type:String,reflect:!0})],v.prototype,`variant`,void 0),g([o({type:String,reflect:!0})],v.prototype,`elevation`,void 0),g([o({type:String,reflect:!0})],v.prototype,`padding`,void 0),g([o({type:Boolean,reflect:!0})],v.prototype,`interactive`,void 0),g([o({type:Boolean,reflect:!0})],v.prototype,`clickable`,void 0),g([o({type:String})],v.prototype,`heading`,void 0),g([o({type:String})],v.prototype,`subheading`,void 0);function _e(){typeof customElements<`u`&&!customElements.get(`fwc-card`)&&customElements.define(he,v)}_e(),se();var y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ve=`fwc-menu`,b=class extends s{constructor(){super(...arguments),this.open=!1,this.anchor=null,this.placement=`bottom-start`,this.multi=!1,this.activatable=!1,this.fullwidth=!1,this.stayOpenOnBodyClick=!1,this.innerRole=`menu`,this.innerAriaLabel=null,this.handleDocumentPointerDown=e=>{if(!this.open||this.stayOpenOnBodyClick)return;let t=e.composedPath();t.includes(this)||this.anchor&&t.includes(this.anchor)||(this.open=!1)},this.handleDocumentKeydown=e=>{this.open&&e.key===`Escape`&&(this.open=!1)}}static{this.styles=r`
    :host {
      display: contents;
      font-family: inherit;
    }

    .surface {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--fusion-menu-z-index, 1100);
      width: max-content;
      min-width: var(--fusion-menu-min-width, 112px);
      max-height: var(--fusion-menu-max-height, 20rem);
      overflow-y: auto;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      box-shadow: var(--eds-elevation-high, 0 5px 5px -3px rgba(0, 0, 0, 0.2), 0 8px 10px 1px rgba(0, 0, 0, 0.14));
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transform: translateY(-4px);
      transition: opacity 120ms ease, transform 120ms ease;
    }

    .surface.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: translateY(0);
    }

    .surface.inline {
      position: relative;
      top: auto;
      left: auto;
      transform: none;
      width: max-content;
    }

    .surface.inline:not(.open) {
      display: none;
    }

    :host([fullwidth]) .surface.inline {
      width: 100%;
    }
  `}get items(){return Array.from(this.children).filter(e=>e instanceof u)}get selected(){let e=this.items.filter(e=>e.selected);return this.multi?e:e[0]??null}get index(){if(this.multi){let e=new Set;return this.items.forEach((t,n)=>{t.selected&&e.add(n)}),e}return this.items.findIndex(e=>e.selected)}show(){this.open=!0}close(){this.open=!1}select(e){this.listEl?.select(e)}disconnectedCallback(){super.disconnectedCallback(),this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown),document.removeEventListener(`keydown`,this.handleDocumentKeydown)}updated(e){e.has(`open`)?this.open?(this.startPositioning(),document.addEventListener(`pointerdown`,this.handleDocumentPointerDown),document.addEventListener(`keydown`,this.handleDocumentKeydown),this.dispatchEvent(new CustomEvent(`opened`,{bubbles:!0,composed:!0}))):(this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown),document.removeEventListener(`keydown`,this.handleDocumentKeydown),e.get(`open`)===!0&&this.dispatchEvent(new CustomEvent(`closed`,{bubbles:!0,composed:!0}))):this.open&&(e.has(`anchor`)||e.has(`placement`)||e.has(`fullwidth`))&&this.startPositioning()}startPositioning(){this.stopPositioning();let e=this.surfaceEl;if(!e||!this.anchor)return;let t=this.anchor,n=()=>{if(this.fullwidth){let n=`${t.getBoundingClientRect().width}px`;e.style.width=n,e.style.minWidth=n}else e.style.width=``,e.style.minWidth=``;le(t,e,{placement:this.placement,strategy:`fixed`,middleware:[ae(4),ie(),ue({padding:8})]}).then(({x:t,y:n})=>{e.style.left=`${t}px`,e.style.top=`${n}px`})};this.cleanupAutoUpdate=oe(t,e,n),n()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}handleAction(e){this.multi||(this.open=!1),this.dispatchEvent(new CustomEvent(`action`,{detail:e.detail,bubbles:!0,composed:!0}))}render(){let e=this.anchor?``:`inline`;return a`
      <div class="surface ${this.open?`open`:``} ${e}" part="surface">
        <fwc-list
          .multi=${this.multi}
          .activatable=${this.activatable}
          .innerRole=${this.innerRole}
          .innerAriaLabel=${this.innerAriaLabel}
          wrap-focus
          @action=${this.handleAction}
        >
          <slot></slot>
        </fwc-list>
      </div>
    `}};y([o({type:Boolean,reflect:!0})],b.prototype,`open`,void 0),y([o({attribute:!1})],b.prototype,`anchor`,void 0),y([o({type:String,reflect:!0})],b.prototype,`placement`,void 0),y([o({type:Boolean,reflect:!0})],b.prototype,`multi`,void 0),y([o({type:Boolean,reflect:!0})],b.prototype,`activatable`,void 0),y([o({type:Boolean,reflect:!0})],b.prototype,`fullwidth`,void 0),y([o({type:Boolean,attribute:`stay-open-on-body-click`})],b.prototype,`stayOpenOnBodyClick`,void 0),y([o({type:String,attribute:`inner-role`})],b.prototype,`innerRole`,void 0),y([o({type:String,attribute:`inner-aria-label`})],b.prototype,`innerAriaLabel`,void 0),y([l(`.surface`)],b.prototype,`surfaceEl`,void 0),y([l(`fwc-list`)],b.prototype,`listEl`,void 0);function ye(){se(),typeof customElements<`u`&&!customElements.get(`fwc-menu`)&&customElements.define(ve,b)}var x=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},be=`fwc-select`,S=class extends s{constructor(){super(...arguments),this.label=``,this.value=``,this.name=``,this.placeholder=``,this.outlined=!1,this.dense=!1,this.disabled=!1,this.required=!1,this.invalid=!1,this.helper=``,this.validationMessage=``,this.menuOpen=!1,this.selectedText=``,this.handleItemSelected=e=>{let t=e.detail?.item??(e.target instanceof u?e.target:null);if(!t)return;let n=this.items.indexOf(t);n<0||(e.stopPropagation(),this.selectItemAtIndex(n,!0))}}static{this.styles=r`
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-2xs);
      min-width: 12rem;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
    }

    .label {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--eds-color-text-neutral-subtle);
    }

    .trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-xs);
      min-height: 2.5rem;
      padding: 0 var(--eds-spacing-horizontal-sm);
      border: 0;
      border-bottom: 1px solid var(--eds-color-border-neutral-strong);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px)
        var(--eds-spacing-border-radius-rounded, 4px) 0 0;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-family: inherit;
      font-size: 0.875rem;
      cursor: pointer;
      box-sizing: border-box;
      text-align: left;
      width: 100%;
    }

    :host([outlined]) .trigger {
      border: 1px solid var(--eds-color-border-neutral-strong);
      border-radius: var(--eds-spacing-border-radius-rounded);
      background-color: var(--eds-color-bg-neutral-surface);
    }

    :host([dense]) .trigger {
      min-height: 2rem;
      font-size: 0.8125rem;
    }

    .trigger:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 1px;
    }

    :host([invalid]) .trigger {
      border-color: var(--eds-color-border-danger-strong);
    }

    :host([disabled]) .trigger {
      cursor: not-allowed;
      background-color: var(--eds-color-bg-disabled);
      color: var(--eds-color-text-disabled);
      border-color: var(--eds-color-border-disabled);
    }

    .value {
      flex: 1 1 auto;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .placeholder {
      color: var(--eds-color-text-neutral-subtle);
    }

    .caret {
      flex: 0 0 auto;
      color: var(--eds-color-text-neutral-subtle);
      transition: transform 120ms ease;
    }

    .caret.open {
      transform: rotate(180deg);
    }

    .helper {
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    :host([invalid]) .helper {
      color: var(--eds-color-text-danger-subtle, #a50827);
    }
  `}get items(){return Array.from(this.children).filter(e=>e instanceof u)}get index(){return this.items.findIndex(e=>e.selected)}connectedCallback(){super.connectedCallback(),this.addEventListener(`request-selected`,this.handleItemSelected)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`request-selected`,this.handleItemSelected)}firstUpdated(){this.syncSelectionFromValue()}updated(e){e.has(`value`)&&this.syncSelectionFromValue()}syncSelectionFromValue(){let e=this.items,t;for(let n of e){let e=n.selected||n.hasAttribute(`selected`),r=this.value===``?e:n.value===this.value;n.selected=r,r&&!t&&(t=n)}let n=t?.text||t?.textContent?.trim()||``;this.selectedText=n,t&&this.value===``&&(this.value=t.value||n)}handleTriggerClick(){this.disabled||(this.menuOpen=!this.menuOpen)}handleTriggerKeydown(e){this.disabled||(e.key===`ArrowDown`||e.key===`Enter`||e.key===` `?(e.preventDefault(),this.menuOpen=!0):e.key===`Escape`&&(this.menuOpen=!1))}selectItemAtIndex(e,t){let n=this.items,r=n[e];if(!r)return;n.forEach((t,n)=>{t.selected=n===e});let i=r.text||r.textContent?.trim()||``;if(this.value=r.value||i,this.selectedText=i,this.menuOpen=!1,t){let t={value:this.value,index:e};this.dispatchEvent(new CustomEvent(`selected`,{detail:t,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`change`,{detail:t,bubbles:!0,composed:!0}))}}handleMenuSelected(e){e.stopPropagation();let t=e.detail?.diff?.added,n=Array.isArray(t)&&t.length>0?t[0]:typeof e.detail?.index==`number`?e.detail.index:e.detail?.index instanceof Set?[...e.detail.index][0]:-1;typeof n==`number`&&n>=0&&this.selectItemAtIndex(n,!0)}handleMenuClosed(){this.menuOpen=!1}render(){let t=this.invalid&&this.validationMessage?this.validationMessage:this.helper;return a`
      ${this.label?a`<span class="label" part="label">${this.label}${this.required?` *`:``}</span>`:e}
      <button
        type="button"
        class="trigger"
        part="trigger"
        role="combobox"
        aria-expanded=${String(this.menuOpen)}
        aria-haspopup="listbox"
        aria-invalid=${String(this.invalid)}
        ?disabled=${this.disabled}
        @click=${this.handleTriggerClick}
        @keydown=${this.handleTriggerKeydown}
      >
        ${this.icon?a`<fwc-icon name=${this.icon}></fwc-icon>`:e}
        <span class="value ${this.selectedText?``:`placeholder`}">
          ${this.selectedText||this.placeholder||`\xA0`}
        </span>
        <fwc-icon
          class="caret ${this.menuOpen?`open`:``}"
          name="chevron_down"
        ></fwc-icon>
      </button>
      <fwc-menu
        .open=${this.menuOpen}
        .anchor=${this.triggerEl??null}
        fullwidth
        inner-role="listbox"
        @selected=${this.handleMenuSelected}
        @closed=${this.handleMenuClosed}
      >
        <slot @slotchange=${this.syncSelectionFromValue}></slot>
      </fwc-menu>
      ${t?a`<span class="helper" part="helper">${t}</span>`:e}
    `}};x([o({type:String})],S.prototype,`label`,void 0),x([o({type:String,reflect:!0})],S.prototype,`value`,void 0),x([o({type:String})],S.prototype,`name`,void 0),x([o({type:String})],S.prototype,`placeholder`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`outlined`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`dense`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`disabled`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`required`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`invalid`,void 0),x([o({type:String})],S.prototype,`helper`,void 0),x([o({type:String,attribute:`validation-message`})],S.prototype,`validationMessage`,void 0),x([o({type:String})],S.prototype,`icon`,void 0),x([t()],S.prototype,`menuOpen`,void 0),x([t()],S.prototype,`selectedText`,void 0),x([l(`.trigger`)],S.prototype,`triggerEl`,void 0);function xe(){c(),ye(),typeof customElements<`u`&&!customElements.get(`fwc-select`)&&customElements.define(be,S)}xe();var C=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Se=`fwc-divider`,w=class extends s{constructor(){super(...arguments),this.orientation=`horizontal`,this.variant=`full`,this.spacing=`medium`,this.color=`subtle`}static{this.styles=r`
    :host {
      display: block;
      width: 100%;
    }

    :host([orientation='vertical']) {
      display: inline-flex;
      width: auto;
      height: 100%;
      align-self: stretch;
    }

    .line {
      border: 0;
      margin: 0;
      background-color: var(--eds-color-border-neutral-subtle);
      width: 100%;
      height: 1px;
    }

    .line[data-color='medium'] {
      background-color: var(--eds-color-border-neutral-medium);
    }

    .line[data-color='strong'] {
      background-color: var(--eds-color-border-neutral-strong);
    }

    .line[data-orientation='horizontal'][data-spacing='small'] {
      margin-block: var(--eds-spacing-vertical-xs);
    }

    .line[data-orientation='horizontal'][data-spacing='medium'] {
      margin-block: var(--eds-spacing-vertical-md);
    }

    .line[data-orientation='horizontal'][data-spacing='large'] {
      margin-block: var(--eds-spacing-vertical-lg);
    }

    .line[data-orientation='horizontal'][data-variant='medium'] {
      margin-inline: var(--eds-spacing-horizontal-md);
      width: calc(100% - 2 * var(--eds-spacing-horizontal-md));
    }

    .line[data-orientation='horizontal'][data-variant='list'] {
      margin-inline-start: var(--eds-spacing-horizontal-2xl);
      width: calc(100% - var(--eds-spacing-horizontal-2xl));
    }

    .line[data-orientation='vertical'] {
      width: 1px;
      height: auto;
      min-height: 1rem;
    }

    .line[data-orientation='vertical'][data-spacing='small'] {
      margin-inline: var(--eds-spacing-horizontal-xs);
    }

    .line[data-orientation='vertical'][data-spacing='medium'] {
      margin-inline: var(--eds-spacing-horizontal-md);
    }

    .line[data-orientation='vertical'][data-spacing='large'] {
      margin-inline: var(--eds-spacing-horizontal-lg);
    }
  `}render(){return a`
      <div
        class="line"
        part="line"
        role="separator"
        aria-orientation=${this.orientation}
        data-orientation=${this.orientation}
        data-variant=${this.variant}
        data-spacing=${this.spacing}
        data-color=${this.color}
      ></div>
    `}};C([o({type:String,reflect:!0})],w.prototype,`orientation`,void 0),C([o({type:String,reflect:!0})],w.prototype,`variant`,void 0),C([o({type:String,reflect:!0})],w.prototype,`spacing`,void 0),C([o({type:String,reflect:!0})],w.prototype,`color`,void 0);function T(){typeof customElements<`u`&&!customElements.get(`fwc-divider`)&&customElements.define(Se,w)}T();var E=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},D=`fwc-empty-state`,Ce={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`};function O(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function we(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var k=class extends s{constructor(){super(...arguments),this.heading=``,this.description=``,this.variant=`neutral`,this.compact=!1}static{this.styles=r`
    :host {
      display: block;
      font-family: inherit;
    }

    [hidden] {
      display: none;
    }

    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--eds-spacing-vertical-sm, 0.75rem);
      padding-block: var(--fusion-empty-state-pad-y, 2.5rem);
      padding-inline: var(--fusion-empty-state-pad-x, 1.5rem);
      border-radius: var(
        --fusion-empty-state-radius,
        var(--eds-spacing-border-radius-rounded, 0.5rem)
      );
      border: 1px dashed var(--eds-color-border-neutral-subtle, #d4d4d4);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      box-sizing: border-box;
      --_es-icon-bg: var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1);
      --_es-icon-color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .container[data-compact] {
      gap: var(--eds-spacing-vertical-xs, 0.5rem);
      padding-block: var(--fusion-empty-state-compact-pad-y, 1.25rem);
      padding-inline: var(--fusion-empty-state-compact-pad-x, 1rem);
    }

    .container[data-variant='info'] {
      border-color: var(--eds-color-border-info-subtle, #8cc3df);
      --_es-icon-bg: var(--eds-color-bg-info-surface, #d5eaf4);
      --_es-icon-color: var(--eds-color-text-info-subtle, #004f75);
    }

    .container[data-variant='warning'] {
      border-color: var(--eds-color-border-warning-subtle, #f7b87a);
      --_es-icon-bg: var(--eds-color-bg-warning-surface, #ffe7d6);
      --_es-icon-color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .container[data-variant='danger'] {
      border-color: var(--eds-color-border-danger-subtle, #f29a9a);
      --_es-icon-bg: var(--eds-color-bg-danger-surface, #ffc1c1);
      --_es-icon-color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .icon-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: 9999px;
      background-color: var(--_es-icon-bg);
      color: var(--_es-icon-color);
      flex-shrink: 0;
      --fusion-icon-size: 24px;
    }

    .container[data-compact] .icon-wrap {
      width: 36px;
      height: 36px;
      --fusion-icon-size: 18px;
    }

    .heading {
      margin: 0;
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      font-size: var(--eds-typography-header-lg-font-size, 1.125rem);
      line-height: var(--eds-typography-header-lg-line-height-default, 1.5rem);
      font-weight: 600;
    }

    .container[data-compact] .heading {
      font-size: var(--eds-typography-ui-body-lg-font-size, 0.95rem);
      line-height: 1.35rem;
    }

    .description {
      margin: 0;
      max-width: 46ch;
      color: var(--eds-color-text-neutral-subtle, #565656);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.35rem);
    }

    .container[data-compact] .description {
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.8125rem);
    }

    .body {
      max-width: 48ch;
      color: var(--eds-color-text-neutral-subtle, #565656);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.35rem);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      margin-top: var(--eds-spacing-vertical-2xs, 0.25rem);
    }
  `}handleSlotChange(){this.requestUpdate()}render(){let t=this.icon||Ce[this.variant],n=O(this,`icon`)||!!t,r=we(this),i=O(this,`actions`),o=this.variant===`danger`?`alert`:`status`;return a`
      <div
        class="container"
        part="container"
        role=${o}
        data-variant=${this.variant}
        ?data-compact=${this.compact}
      >
        <div class="icon-wrap" part="icon" ?hidden=${!n}>
          <slot name="icon" @slotchange=${this.handleSlotChange}>
            ${t?a`<fwc-icon name=${t}></fwc-icon>`:e}
          </slot>
        </div>

        ${this.heading?a`<h3 class="heading" part="heading">${this.heading}</h3>`:e}

        ${this.description?a`<p class="description" part="description">${this.description}</p>`:e}

        <div class="body" part="body" ?hidden=${!r}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!i}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};E([o({type:String})],k.prototype,`heading`,void 0),E([o({type:String})],k.prototype,`description`,void 0),E([o({type:String,reflect:!0})],k.prototype,`icon`,void 0),E([o({type:String,reflect:!0})],k.prototype,`variant`,void 0),E([o({type:Boolean,reflect:!0})],k.prototype,`compact`,void 0);function Te(){c(),typeof customElements<`u`&&!customElements.get(`fwc-empty-state`)&&customElements.define(D,k)}Te();var A=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},j=`fwc-dialog`,M={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},N=class extends s{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.closable=!0,this.size=`md`,this.hasHeaderSlot=!1,this.hasActionsSlot=!1,this.isSyncingClose=!1,this.handleDocumentKeyDown=e=>{this.open&&e.key===`Escape`&&(e.preventDefault(),this.handleEscapeAttempt())}}static{this.styles=r`
    :host {
      display: contents;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --_dialog-width: min(560px, calc(100vw - 2rem));
    }

    :host([size='sm']) {
      --_dialog-width: min(420px, calc(100vw - 2rem));
    }

    :host([size='md']) {
      --_dialog-width: min(560px, calc(100vw - 2rem));
    }

    :host([size='lg']) {
      --_dialog-width: min(780px, calc(100vw - 2rem));
    }

    :host([size='full']) {
      --_dialog-width: calc(100vw - 3rem);
    }

    dialog.dialog {
      padding: 0;
      margin: auto;
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      box-shadow: var(
        --eds-elevation-high,
        0 7px 8px -4px rgba(0, 0, 0, 0.2),
        0 12px 17px 2px rgba(0, 0, 0, 0.14),
        0 5px 22px 4px rgba(0, 0, 0, 0.12)
      );
      width: var(--fwc-dialog-width, var(--_dialog-width));
      max-width: var(--fwc-dialog-max-width, calc(100vw - 2rem));
      max-height: var(--fwc-dialog-max-height, calc(100vh - 3rem));
      overflow: hidden;
      box-sizing: border-box;
    }

    dialog.dialog[open] {
      display: flex;
      flex-direction: column;
    }

    dialog.dialog::backdrop {
      background: var(--fwc-dialog-backdrop, rgba(0, 0, 0, 0.48));
    }

    .surface {
      display: flex;
      flex-direction: column;
      max-height: var(--fwc-dialog-max-height, calc(100vh - 3rem));
      width: 100%;
      min-height: 0;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      padding: var(--eds-spacing-vertical-md, 16px) var(--eds-spacing-horizontal-lg, 24px);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
    }

    .header[hidden] {
      display: none;
    }

    .header-content {
      flex: 1 1 auto;
      min-width: 0;
    }

    .heading {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 500;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .close-btn {
      flex-shrink: 0;
      margin-inline-end: -6px;
    }

    .body {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: var(--eds-spacing-vertical-md, 16px) var(--eds-spacing-horizontal-lg, 24px);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: 0.9375rem;
      line-height: 1.5;
    }

    .actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      padding: var(--eds-spacing-vertical-sm, 12px) var(--eds-spacing-horizontal-lg, 24px);
      border-top: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
    }

    .actions[hidden] {
      display: none;
    }
  `}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get showClose(){return this.closable}set showClose(e){this.closable=!!e}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.closeNativeDialog()}firstUpdated(){this.syncSlotPresence()}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.openNativeDialog(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.closeNativeDialog()))}show(){this.open=!0}showModal(){this.open=!0}close(e=`api`){this.requestClose(e)}openNativeDialog(){let e=this.dialogEl;if(e&&!e.open){if(typeof e.showModal==`function`)try{e.showModal();return}catch{}e.setAttribute(`open`,``)}}closeNativeDialog(){let e=this.dialogEl;if(e){if(typeof e.close==`function`&&e.open){this.isSyncingClose=!0;try{e.close()}catch{e.removeAttribute(`open`)}finally{this.isSyncingClose=!1}}else e.hasAttribute(`open`)&&e.removeAttribute(`open`)}}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}handleEscapeAttempt(){if(!this.open||!this.dismissible)return;let e=new CustomEvent(`cancel`,{bubbles:!1,composed:!0,cancelable:!0});this.dispatchEvent(e)&&this.requestClose(`escape`)}handleNativeCancel(e){e.preventDefault(),this.handleEscapeAttempt()}handleNativeClose(){!this.isSyncingClose&&this.open&&this.requestClose(`api`)}handleDialogClick(e){this.dismissible&&this.open&&e.target===this.dialogEl&&this.requestClose(`backdrop`)}handleCloseButtonClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.closeNativeDialog();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasHeaderSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="header"]`)),this.hasActionsSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="actions"]`))}handleHeaderSlotChange(e){this.hasHeaderSlot=this.slotHasContent(e.target)}handleActionsSlotChange(e){this.hasActionsSlot=this.slotHasContent(e.target)}render(){let t=this.hasHeaderSlot||!!this.heading||this.closable;return a`
      <dialog
        class="dialog"
        part="dialog"
        aria-modal="true"
        aria-label=${!this.hasHeaderSlot&&this.heading?this.heading:e}
        @cancel=${this.handleNativeCancel}
        @close=${this.handleNativeClose}
        @click=${this.handleDialogClick}
      >
        <div class="surface" part="surface">
          <div class="header" part="header" ?hidden=${!t}>
            <div class="header-content">
              <slot name="header" @slotchange=${this.handleHeaderSlotChange}>
                ${this.heading?a`<h2 class="heading" part="heading">${this.heading}</h2>`:e}
              </slot>
            </div>
            ${this.closable?a`
                    <fwc-icon-button
                      class="close-btn"
                      part="close-button"
                      icon="close"
                      size="small"
                      color="neutral"
                      label="Close dialog"
                      @click=${this.handleCloseButtonClick}
                    ></fwc-icon-button>
                  `:e}
          </div>
          <div class="body" part="body">
            <slot></slot>
          </div>
          <div class="actions" part="actions" ?hidden=${!this.hasActionsSlot}>
            <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          </div>
        </div>
      </dialog>
    `}};A([o({type:Boolean,reflect:!0})],N.prototype,`open`,void 0),A([o({converter:M,reflect:!0})],N.prototype,`dismissible`,void 0),A([o({attribute:`is-dismissable`,converter:M})],N.prototype,`isDismissable`,null),A([o({converter:M,reflect:!0})],N.prototype,`closable`,void 0),A([o({attribute:`show-close`,converter:M})],N.prototype,`showClose`,null),A([o({type:String,reflect:!0})],N.prototype,`size`,void 0),A([o({type:String})],N.prototype,`heading`,void 0),A([t()],N.prototype,`hasHeaderSlot`,void 0),A([t()],N.prototype,`hasActionsSlot`,void 0),A([l(`dialog.dialog`)],N.prototype,`dialogEl`,void 0);function Ee(){re(),typeof customElements<`u`&&!customElements.get(`fwc-dialog`)&&customElements.define(j,N)}Ee();var P=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},De=`fwc-slider`,Oe=0;function ke(e,t,n){return n<=t?t:Math.min(n,Math.max(t,e))}var F=class extends s{constructor(){super(...arguments),this.inputId=`fwc-slider-${++Oe}`,this.min=0,this.max=100,this.step=1,this.value=50,this.label=``,this.showValue=!1,this.unit=``,this.disabled=!1}static{this.styles=r`
    :host {
      display: block;
      width: 100%;
      min-width: 160px;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      box-sizing: border-box;
    }

    :host([disabled]) {
      color: var(--eds-color-text-disabled, #bebebe);
    }

    .base {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-3xs, 6px);
      width: 100%;
    }

    .header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      min-height: 1.125rem;
    }

    .label {
      font-size: 0.75rem;
      font-weight: 500;
      line-height: 1.333;
      color: var(--eds-color-text-neutral-subtle, #565656);
      cursor: pointer;
    }

    :host([disabled]) .label {
      color: var(--eds-color-text-disabled, #bebebe);
      cursor: not-allowed;
    }

    .value {
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.333;
      font-variant-numeric: tabular-nums;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      margin-inline-start: auto;
    }

    :host([disabled]) .value {
      color: var(--eds-color-text-disabled, #bebebe);
    }

    .control {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      height: 24px;
    }

    .track {
      position: absolute;
      left: 0;
      right: 0;
      height: 4px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, #dcdcdc);
      overflow: hidden;
      pointer-events: none;
    }

    :host([disabled]) .track {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
    }

    .fill {
      height: 100%;
      border-radius: inherit;
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      transition: background-color 120ms ease;
    }

    :host([disabled]) .fill {
      background-color: var(--eds-color-border-disabled, #bebebe);
    }

    input[type='range'] {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 24px;
      margin: 0;
      padding: 0;
      background: transparent;
      appearance: none;
      -webkit-appearance: none;
      cursor: pointer;
      outline: none;
    }

    input[type='range']:disabled {
      cursor: not-allowed;
    }

    input[type='range']::-webkit-slider-runnable-track {
      height: 4px;
      background: transparent;
      border: 0;
    }

    input[type='range']::-moz-range-track {
      height: 4px;
      background: transparent;
      border: 0;
    }

    input[type='range']::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      margin-top: -7px;
      border-radius: 50%;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 2px solid var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    input[type='range']::-moz-range-thumb {
      width: 18px;
      height: 18px;
      box-sizing: border-box;
      border-radius: 50%;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 2px solid var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    input[type='range']:hover:not(:disabled)::-webkit-slider-thumb {
      border-color: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      box-shadow: 0 0 0 4px var(--eds-color-bg-accent-fill-muted-default, rgba(0, 112, 121, 0.16));
    }

    input[type='range']:hover:not(:disabled)::-moz-range-thumb {
      border-color: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      box-shadow: 0 0 0 4px var(--eds-color-bg-accent-fill-muted-default, rgba(0, 112, 121, 0.16));
    }

    input[type='range']:active:not(:disabled)::-webkit-slider-thumb {
      transform: scale(1.06);
      border-color: var(--eds-color-bg-accent-fill-emphasis-active, #004f55);
      box-shadow: 0 0 0 5px var(--eds-color-bg-accent-fill-muted-hover, rgba(0, 112, 121, 0.24));
    }

    input[type='range']:active:not(:disabled)::-moz-range-thumb {
      transform: scale(1.06);
      border-color: var(--eds-color-bg-accent-fill-emphasis-active, #004f55);
      box-shadow: 0 0 0 5px var(--eds-color-bg-accent-fill-muted-hover, rgba(0, 112, 121, 0.24));
    }

    input[type='range']:focus-visible::-webkit-slider-thumb {
      box-shadow:
        0 0 0 2px var(--eds-color-bg-neutral-surface, #ffffff),
        0 0 0 4px var(--eds-color-border-focus, #007079);
    }

    input[type='range']:focus-visible::-moz-range-thumb {
      box-shadow:
        0 0 0 2px var(--eds-color-bg-neutral-surface, #ffffff),
        0 0 0 4px var(--eds-color-border-focus, #007079);
    }

    input[type='range']:disabled::-webkit-slider-thumb {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-disabled, #bebebe);
      box-shadow: none;
    }

    input[type='range']:disabled::-moz-range-thumb {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-disabled, #bebebe);
      box-shadow: none;
    }
  `}focus(e){this.inputEl?.focus(e)}formatDisplayValue(e){return typeof this.outputFormatter==`function`?this.outputFormatter(e):this.unit?`${e}${this.unit}`:String(e)}handleInput(e){if(e.stopPropagation(),this.disabled)return;let t=e.target,n=Number(t.value);Number.isFinite(n)&&(this.value=n),this.dispatchEvent(new CustomEvent(`input`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleChange(e){if(e.stopPropagation(),this.disabled)return;let t=e.target,n=Number(t.value);Number.isFinite(n)&&(this.value=n),this.dispatchEvent(new CustomEvent(`change`,{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){let t=ke(this.value,this.min,this.max),n=this.max-this.min,r=n>0?(t-this.min)/n*100:0,i=this.formatDisplayValue(t),o=!!this.label||this.showValue,s=this.outputFormatter||this.unit?i:void 0;return a`
      <div class="base" part="base">
        ${o?a`
                <div class="header" part="header">
                  ${this.label?a`<label class="label" part="label" for=${this.inputId}>${this.label}</label>`:e}
                  ${this.showValue?a`<output class="value" part="value" for=${this.inputId}>${i}</output>`:e}
                </div>
              `:e}
        <div class="control">
          <div class="track" part="track" aria-hidden="true">
            <div class="fill" part="fill" style=${f({width:`${r}%`})}></div>
          </div>
          <input
            id=${this.inputId}
            part="input"
            type="range"
            min=${String(this.min)}
            max=${String(this.max)}
            step=${String(this.step)}
            .value=${String(t)}
            ?disabled=${this.disabled}
            aria-label=${this.label||e}
            aria-valuemin=${String(this.min)}
            aria-valuemax=${String(this.max)}
            aria-valuenow=${String(t)}
            aria-valuetext=${s??e}
            @input=${this.handleInput}
            @change=${this.handleChange}
          />
        </div>
      </div>
    `}};P([o({type:Number})],F.prototype,`min`,void 0),P([o({type:Number})],F.prototype,`max`,void 0),P([o({type:Number})],F.prototype,`step`,void 0),P([o({type:Number})],F.prototype,`value`,void 0),P([o({type:String})],F.prototype,`label`,void 0),P([o({type:Boolean,reflect:!0,attribute:`show-value`})],F.prototype,`showValue`,void 0),P([o({type:String})],F.prototype,`unit`,void 0),P([o({type:Boolean,reflect:!0})],F.prototype,`disabled`,void 0),P([o({attribute:!1})],F.prototype,`outputFormatter`,void 0),P([l(`input`)],F.prototype,`inputEl`,void 0);function Ae(){typeof customElements<`u`&&!customElements.get(`fwc-slider`)&&customElements.define(De,F)}Ae();var I=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},je=`fwc-table`,L=class extends s{constructor(){super(...arguments),this.dense=!1,this.striped=!1,this.stickyHeader=!1,this.bordered=!1,this.caption=``}static{this.styles=r`
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      --_fwc-table-cell-padding-y: var(--fwc-table-cell-padding-y, 0.75rem);
      --_fwc-table-cell-padding-x: var(--fwc-table-cell-padding-x, 1rem);
      --_fwc-table-header-padding-y: var(--fwc-table-header-padding-y, 0.75rem);
      --_fwc-table-font-size: var(--fwc-table-font-size, 0.875rem);
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-surface, #ffffff);
      --_fwc-table-header-position: static;
      --_fwc-table-header-z-index: auto;
      --_fwc-table-header-shadow: none;
      --_fwc-table-cell-border-inline: none;
    }

    :host([dense]) {
      --_fwc-table-cell-padding-y: var(--fwc-table-dense-cell-padding-y, 0.375rem);
      --_fwc-table-cell-padding-x: var(--fwc-table-dense-cell-padding-x, 0.75rem);
      --_fwc-table-header-padding-y: var(--fwc-table-dense-header-padding-y, 0.5rem);
      --_fwc-table-font-size: var(--fwc-table-dense-font-size, 0.8125rem);
    }

    :host([striped]) {
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    :host([sticky-header]) {
      --_fwc-table-header-position: sticky;
      --_fwc-table-header-z-index: 2;
      --_fwc-table-header-shadow: inset 0 -1px 0 var(--eds-color-border-neutral-medium, #bebebe);
    }

    :host([bordered]) {
      --_fwc-table-cell-border-inline: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .caption {
      flex: 0 0 auto;
      padding: 0 0 var(--eds-spacing-vertical-xs, 0.5rem) 0;
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.4;
      color: var(--eds-color-text-neutral-subtle, #565656);
      text-align: left;
    }

    .scroll-container {
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      max-height: var(--fwc-table-max-height, none);
      overflow: auto;
      box-sizing: border-box;
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
    }

    .table {
      display: table;
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: var(--_fwc-table-font-size);
      line-height: 1.43;
    }

    slot {
      display: contents;
    }
  `}render(){let t=this.caption.trim().length>0;return a`
      ${t?a`<div id="caption" class="caption" part="caption">${this.caption}</div>`:e}
      <div class="scroll-container" part="scroll-container">
        <div
          class="table"
          part="table"
          role="table"
          aria-labelledby=${t?`caption`:e}
        >
          <slot></slot>
        </div>
      </div>
    `}};I([o({type:Boolean,reflect:!0})],L.prototype,`dense`,void 0),I([o({type:Boolean,reflect:!0})],L.prototype,`striped`,void 0),I([o({type:Boolean,reflect:!0,attribute:`sticky-header`})],L.prototype,`stickyHeader`,void 0),I([o({type:Boolean,reflect:!0})],L.prototype,`bordered`,void 0),I([o({type:String,reflect:!0})],L.prototype,`caption`,void 0);function Me(){typeof customElements<`u`&&!customElements.get(`fwc-table`)&&customElements.define(je,L)}var Ne=`fwc-table-body`,Pe=class extends s{static{this.styles=r`
    :host {
      display: table-row-group;
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`rowgroup`)}render(){return a`<slot></slot>`}};function Fe(){typeof customElements<`u`&&!customElements.get(`fwc-table-body`)&&customElements.define(Ne,Pe)}var Ie=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Le=`fwc-table-cell`,R=class extends s{constructor(){super(...arguments),this.align=`left`,this.numeric=!1}static{this.styles=r`
    :host {
      display: table-cell;
      vertical-align: middle;
      box-sizing: border-box;
      padding: var(--_fwc-table-cell-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      font-size: var(--_fwc-table-font-size, 0.875rem);
      line-height: 1.43;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      background-color: var(--_fwc-table-row-bg, var(--eds-color-bg-neutral-surface, #ffffff));
      border-bottom: var(
        --_fwc-table-cell-border-bottom,
        1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)
      );
      border-inline-end: var(--_fwc-table-cell-border-inline, none);
      text-align: left;
    }

    :host(:last-child) {
      border-inline-end: none;
    }

    :host([align='center']) {
      text-align: center;
    }

    :host([align='right']) {
      text-align: right;
    }

    :host([numeric]) {
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`cell`)}render(){return a`<slot></slot>`}};Ie([o({type:String,reflect:!0})],R.prototype,`align`,void 0),Ie([o({type:Boolean,reflect:!0})],R.prototype,`numeric`,void 0);function Re(){typeof customElements<`u`&&!customElements.get(`fwc-table-cell`)&&customElements.define(Le,R)}var ze=`fwc-table-head`,Be=class extends s{static{this.styles=r`
    :host {
      display: table-header-group;
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`rowgroup`)}render(){return a`<slot></slot>`}};function Ve(){typeof customElements<`u`&&!customElements.get(`fwc-table-head`)&&customElements.define(ze,Be)}var z=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},He=`fwc-table-header-cell`,B=class extends s{constructor(){super(...arguments),this.sortable=!1,this.sortDirection=`none`,this.align=`left`,this.column=``,this.handleClick=()=>{this.triggerSort()},this.handleKeyDown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.triggerSort())}}static{this.styles=r`
    :host {
      display: table-cell;
      vertical-align: middle;
      box-sizing: border-box;
      position: var(--_fwc-table-header-position, static);
      top: 0;
      z-index: var(--_fwc-table-header-z-index, auto);
      box-shadow: var(--_fwc-table-header-shadow, none);
      background-color: var(--eds-color-bg-neutral-canvas, #f7f7f7);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: var(--_fwc-table-font-size, 0.875rem);
      font-weight: 600;
      line-height: 1.35;
      text-align: left;
      white-space: nowrap;
      border-bottom: 1px solid var(--eds-color-border-neutral-medium, #bebebe);
      border-inline-end: var(--_fwc-table-cell-border-inline, none);
      padding: var(--_fwc-table-header-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host(:last-child) {
      border-inline-end: none;
    }

    :host([sortable]) {
      padding: 0;
    }

    :host([align='center']) {
      text-align: center;
    }

    :host([align='right']) {
      text-align: right;
    }

    .content {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
    }

    .sort-button {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 0.375rem;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: var(--_fwc-table-header-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      letter-spacing: inherit;
      text-align: inherit;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      box-sizing: border-box;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host([align='center']) .sort-button {
      justify-content: center;
    }

    :host([align='right']) .sort-button {
      /* row-reverse flips the main axis so flex-start aligns flush right */
      justify-content: flex-start;
      flex-direction: row-reverse;
    }

    .sort-button:hover {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #e8e8e8);
    }

    .sort-button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -2px;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
    }

    :host([sort-direction='ascending']) .sort-button,
    :host([sort-direction='descending']) .sort-button {
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    .sort-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1rem;
      height: 1rem;
      flex: 0 0 auto;
      opacity: 0.45;
      transition: opacity 120ms ease;
    }

    .sort-button:hover .sort-icon {
      opacity: 0.85;
    }

    :host([sort-direction='ascending']) .sort-icon,
    :host([sort-direction='descending']) .sort-icon {
      opacity: 1;
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    .sort-icon svg {
      width: 1rem;
      height: 1rem;
      display: block;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`columnheader`),this.syncAria()}willUpdate(){this.syncAria()}syncAria(){this.sortable?this.setAttribute(`aria-sort`,this.sortDirection):this.removeAttribute(`aria-sort`)}resolveColumnName(){let e=this.column.trim();return e.length>0?e:this.textContent?.trim()??``}triggerSort(){if(!this.sortable)return;let e=this.sortDirection===`ascending`?`descending`:`ascending`;this.sortDirection=e,this.dispatchEvent(new CustomEvent(`sort`,{detail:{column:this.resolveColumnName(),direction:e},bubbles:!0,composed:!0}))}renderSortIcon(){return this.sortDirection===`ascending`?n`
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3.25L12.25 7.75H3.75L8 3.25Z" fill="currentColor" />
          <path d="M8 12.75L4.5 9.25H11.5L8 12.75Z" fill="currentColor" opacity="0.25" />
        </svg>
      `:this.sortDirection===`descending`?n`
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3.25L11.5 6.75H4.5L8 3.25Z" fill="currentColor" opacity="0.25" />
          <path d="M8 12.75L3.75 8.25H12.25L8 12.75Z" fill="currentColor" />
        </svg>
      `:n`
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 3.25L11.5 6.75H4.5L8 3.25Z" fill="currentColor" />
        <path d="M8 12.75L4.5 9.25H11.5L8 12.75Z" fill="currentColor" />
      </svg>
    `}render(){return this.sortable?a`
      <button
        type="button"
        class="sort-button"
        part="sort-button"
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <span class="label" part="label">
          <slot></slot>
        </span>
        <span class="sort-icon" part="sort-icon" aria-hidden="true">
          ${this.renderSortIcon()}
        </span>
      </button>
    `:a`
        <span class="content" part="label">
          <slot></slot>
        </span>
      `}};z([o({type:Boolean,reflect:!0})],B.prototype,`sortable`,void 0),z([o({type:String,reflect:!0,attribute:`sort-direction`})],B.prototype,`sortDirection`,void 0),z([o({type:String,reflect:!0})],B.prototype,`align`,void 0),z([o({type:String,reflect:!0})],B.prototype,`column`,void 0);function Ue(){typeof customElements<`u`&&!customElements.get(`fwc-table-header-cell`)&&customElements.define(He,B)}var We=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ge=`fwc-table-row`,V=class extends s{constructor(){super(...arguments),this.selected=!1,this.interactive=!1}static{this.styles=r`
    :host {
      display: table-row;
      --_fwc-table-row-bg: var(--eds-color-bg-neutral-surface, #ffffff);
      background-color: var(--_fwc-table-row-bg);
      transition: background-color 120ms ease;
    }

    :host(:nth-child(even)) {
      --_fwc-table-row-bg: var(
        --_fwc-table-stripe-bg,
        var(--eds-color-bg-neutral-surface, #ffffff)
      );
    }

    :host(:last-child) {
      --_fwc-table-cell-border-bottom: none;
    }

    :host([interactive]) {
      cursor: pointer;
    }

    :host([interactive]:hover) {
      --_fwc-table-row-bg: var(--eds-color-bg-neutral-fill-muted-hover, #e8e8e8);
    }

    :host([selected]) {
      --_fwc-table-row-bg: var(--eds-color-bg-accent-fill-muted-default, #deedee);
    }

    :host([selected][interactive]:hover) {
      --_fwc-table-row-bg: var(--eds-color-bg-accent-fill-muted-hover, #c9e1e2);
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`row`),this.syncAria()}willUpdate(){this.syncAria()}syncAria(){this.selected?this.setAttribute(`aria-selected`,`true`):this.removeAttribute(`aria-selected`)}render(){return a`<slot></slot>`}};We([o({type:Boolean,reflect:!0})],V.prototype,`selected`,void 0),We([o({type:Boolean,reflect:!0})],V.prototype,`interactive`,void 0);function Ke(){typeof customElements<`u`&&!customElements.get(`fwc-table-row`)&&customElements.define(Ge,V)}Me(),Ve(),Fe(),Ke(),Ue(),Re();var H=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},U=`fwc-tab`,qe=0,W=class extends s{constructor(){super(...arguments),this.title=``,this.align=`left`,this.disabled=!1,this.active=!1,this.handleHostClick=e=>{this.disabled?(e.preventDefault(),e.stopPropagation()):this.dispatchEvent(new CustomEvent(`fwc-tab-select`,{detail:{tab:this},bubbles:!0,composed:!0}))}}static{this.styles=r`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      min-height: 2.75rem;
      padding: 0 var(--eds-spacing-horizontal-md, 16px);
      box-sizing: border-box;
      font-family: inherit;
      font-size: 0.9375rem;
      font-weight: 500;
      line-height: 1.25;
      color: var(--eds-color-text-neutral-subtle, #565656);
      background-color: transparent;
      cursor: pointer;
      user-select: none;
      outline: none;
      white-space: nowrap;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      bottom: 0;
      height: 2px;
      background-color: transparent;
      transition: background-color 120ms ease;
    }

    :host(:hover:not([disabled])) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, rgba(0, 112, 121, 0.08));
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host([active]) {
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    :host([active])::after {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }

    :host([active]:hover:not([disabled])) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }

    :host(:focus-visible) {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -2px;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
    }

    :host([disabled]) {
      color: var(--eds-color-text-disabled, #6f6f6f);
      cursor: not-allowed;
      pointer-events: none;
      opacity: 0.65;
    }

    .label {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tab`),this.id||=(qe+=1,`fwc-tab-${qe}`),this.syncSlot(),this.syncAria(),this.addEventListener(`click`,this.handleHostClick)}disconnectedCallback(){this.removeEventListener(`click`,this.handleHostClick),super.disconnectedCallback()}willUpdate(){this.syncSlot(),this.syncAria()}syncSlot(){let e=this.align===`right`?`tab-right`:`tab`;this.getAttribute(`slot`)!==e&&this.setAttribute(`slot`,e)}syncAria(){this.setAttribute(`aria-selected`,this.active?`true`:`false`),this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.setAttribute(`tabindex`,!this.disabled&&this.active?`0`:`-1`)}render(){return a`
      <span class="label" part="label">
        <slot>${this.title}</slot>
      </span>
    `}};H([o({type:String,reflect:!0,attribute:`tab-key`})],W.prototype,`tabKey`,void 0),H([o({type:String,reflect:!0})],W.prototype,`title`,void 0),H([o({type:String,reflect:!0})],W.prototype,`align`,void 0),H([o({type:Boolean,reflect:!0})],W.prototype,`disabled`,void 0),H([o({type:Boolean,reflect:!0})],W.prototype,`active`,void 0);function Je(){typeof customElements<`u`&&!customElements.get(`fwc-tab`)&&customElements.define(U,W)}var Ye=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},G=`fwc-tab-panel`,Xe=0,K=class extends s{constructor(){super(...arguments),this.active=!1}static{this.styles=r`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      padding-top: var(--fwc-tab-panel-padding-top, var(--eds-spacing-vertical-md, 16px));
    }

    :host(:not([active])) {
      display: none;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tabpanel`),this.id||=(Xe+=1,`fwc-tab-panel-${Xe}`),this.hasAttribute(`slot`)||this.setAttribute(`slot`,`panel`),this.syncVisibility()}willUpdate(){this.syncVisibility()}syncVisibility(){this.hidden=!this.active}render(){return a`<slot></slot>`}};Ye([o({type:String,reflect:!0,attribute:`tab-key`})],K.prototype,`tabKey`,void 0),Ye([o({type:Boolean,reflect:!0})],K.prototype,`active`,void 0);function Ze(){typeof customElements<`u`&&!customElements.get(`fwc-tab-panel`)&&customElements.define(G,K)}var q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Qe=`fwc-tabs`,$e={fromAttribute:e=>e!==null&&e!==`false`,toAttribute:e=>e?``:null},J=class extends s{constructor(){super(...arguments),this.activeIndex=0,this.variant=`default`,this.scrollable=!1,this.displayLine=!0,this.initializedUrlSync=!1,this.handlePopState=()=>{let e=this.readUrlParamValue();if(e===null)return;let t=this.resolveTabIndex(e);t!==-1&&t!==this.activeIndex&&this.activateIndex(t,{emit:!0,focus:!1,syncUrl:!1})},this.handleTabSelectEvent=e=>{e.stopPropagation();let t=this.getOrderedTabs().indexOf(e.detail.tab);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})},this.handleKeyDown=e=>{if(e.defaultPrevented)return;let t=this.getOrderedTabs();if(t.length===0)return;let n=e.composedPath(),r=this.shadowRoot?.querySelector(`[role="tablist"]`),i=t.findIndex(e=>n.includes(e));if(!(i!==-1||r&&n.includes(r)))return;let a=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0,o=i===-1?a:i,s;switch(e.key){case`ArrowRight`:s=this.findNextEnabledIndex(t,o,1);break;case`ArrowLeft`:s=this.findNextEnabledIndex(t,o,-1);break;case`Home`:s=t.findIndex(e=>!e.disabled);break;case`End`:for(let e=t.length-1;e>=0;--e)if(!t[e]?.disabled){s=e;break}break;case`Enter`:case` `:i!==-1&&!t[i]?.disabled&&(e.preventDefault(),this.activateIndex(i,{emit:!0,focus:!0}));return;default:return}s!==void 0&&s!==-1&&(e.preventDefault(),this.activateIndex(s,{emit:!0,focus:!0}))}}static{this.styles=r`
    :host {
      display: block;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .tablist {
      display: flex;
      align-items: stretch;
      position: relative;
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: thin;
    }

    :host([display-line]) .tablist {
      border-bottom: 2px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    :host([display-line]) ::slotted(fwc-tab) {
      margin-bottom: -2px;
    }

    ::slotted(fwc-tab) {
      flex-shrink: 0;
    }

    :host([variant='fullWidth']) ::slotted(fwc-tab) {
      flex: 1 1 0;
    }

    :host([variant='fullWidth']) .spacer {
      display: none;
    }

    :host([variant='minWidth']) ::slotted(fwc-tab) {
      flex: 0 1 auto;
      min-width: 0;
      padding-inline: var(--eds-spacing-horizontal-sm, 12px);
    }

    .spacer {
      flex: 1 1 auto;
      min-width: 0;
      pointer-events: none;
    }

    .panels {
      display: block;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.addEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.addEventListener(`popstate`,this.handlePopState)}disconnectedCallback(){this.removeEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.removeEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.removeEventListener(`popstate`,this.handlePopState),super.disconnectedCallback()}firstUpdated(){this.initializeFromUrlOrProps(),this.syncChildren()}updated(e){if(super.updated(e),e.has(`activeTab`)||e.has(`activeIndex`)||e.has(`urlParam`)){if(e.has(`urlParam`)&&this.urlParam&&!this.initializedUrlSync)this.initializeFromUrlOrProps();else if(e.has(`activeTab`)&&this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&e!==this.activeIndex&&(this.activeIndex=e)}else if(e.has(`activeIndex`)){let e=this.getOrderedTabs()[this.activeIndex];e&&(this.activeTab=e.tabKey??this.activeIndex)}this.syncChildren()}}selectTab(e){let t=this.resolveTabIndex(e);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})}getOrderedTabs(){let e=Array.from(this.children).filter(e=>e.tagName.toLowerCase()===U),t=[],n=[];for(let r of e)r.align===`right`?n.push(r):t.push(r);return[...t,...n]}getPanels(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===G)}resolveTabIndex(e){let t=this.getOrderedTabs();if(t.length===0)return-1;if(typeof e==`string`){let n=t.findIndex(t=>t.tabKey===e);if(n!==-1)return n;if(/^\d+$/.test(e)){let n=Number.parseInt(e,10);if(n>=0&&n<t.length)return n}return-1}return typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<t.length?e:-1}readUrlParamValue(){if(!this.urlParam||typeof window>`u`)return null;try{return new URLSearchParams(window.location.search).get(this.urlParam)}catch{return null}}writeUrlParamValue(e){if(this.urlParam&&typeof window<`u`&&window.history?.replaceState)try{let t=new URL(window.location.href);t.searchParams.set(this.urlParam,e),window.history.replaceState(window.history.state,``,t.toString())}catch{}}initializeFromUrlOrProps(){let e=this.getOrderedTabs();if(e.length!==0){if(!this.initializedUrlSync&&this.urlParam){this.initializedUrlSync=!0;let t=this.readUrlParamValue();if(t!==null){let n=this.resolveTabIndex(t);if(n!==-1){this.activeIndex=n,this.activeTab=e[n]?.tabKey??n;return}}}if(this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&(this.activeIndex=e)}else typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)||(this.activeIndex=0)}}handleSlotChange(){this.getOrderedTabs().length!==0&&(this.initializeFromUrlOrProps(),this.syncChildren())}activateIndex(e,t){let n=this.getOrderedTabs()[e];if(!n||n.disabled)return;let r=e!==this.activeIndex;this.activeIndex=e,this.activeTab=n.tabKey??e,this.syncChildren(),t.focus&&(n.focus(),n.scrollIntoView?.({block:`nearest`,inline:`nearest`})),t.syncUrl!==!1&&this.urlParam&&this.writeUrlParamValue(n.tabKey??String(e)),t.emit&&r&&this.dispatchEvent(new CustomEvent(`change`,{detail:{index:e,...n.tabKey===void 0?{}:{tabKey:n.tabKey}},bubbles:!0,composed:!0}))}syncChildren(){let e=this.getOrderedTabs(),t=this.getPanels();if(e.length===0)return;let n=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0;(n<0||n>=e.length)&&(n=0);let r=e[n]?.tabKey;e.forEach((e,r)=>{e.active=r===n;let i=e.tabKey===void 0?t[r]:t.find(t=>t.tabKey===e.tabKey)??t[r];i&&(i.id&&e.setAttribute(`aria-controls`,i.id),e.id&&i.setAttribute(`aria-labelledby`,e.id))}),t.forEach((e,t)=>{e.active=r!==void 0&&e.tabKey!==void 0?e.tabKey===r:t===n})}findNextEnabledIndex(e,t,n){let r=e.length;for(let i=1;i<=r;i+=1){let a=(t+n*i+r)%r;if(!e[a]?.disabled)return a}return t}render(){let e=this.panelHeight?`height: ${this.panelHeight}; overflow-y: auto; overflow-x: hidden;`:``;return a`
      <div class="tablist" role="tablist" part="tablist" @keydown=${this.handleKeyDown}>
        <slot name="tab" @slotchange=${this.handleSlotChange}></slot>
        <span class="spacer" aria-hidden="true"></span>
        <slot name="tab-right" @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div class="panels" part="panels" style=${e}>
        <slot name="panel" @slotchange=${this.handleSlotChange}></slot>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};q([o({type:Number,reflect:!0,attribute:`active-index`})],J.prototype,`activeIndex`,void 0),q([o({attribute:`active-tab`})],J.prototype,`activeTab`,void 0),q([o({type:String,reflect:!0})],J.prototype,`variant`,void 0),q([o({type:Boolean,reflect:!0})],J.prototype,`scrollable`,void 0),q([o({reflect:!0,attribute:`display-line`,converter:$e})],J.prototype,`displayLine`,void 0),q([o({type:String,attribute:`panel-height`})],J.prototype,`panelHeight`,void 0),q([o({type:String,attribute:`url-param`})],J.prototype,`urlParam`,void 0);function et(){Je(),Ze(),typeof customElements<`u`&&!customElements.get(`fwc-tabs`)&&customElements.define(Qe,J)}et(),Je(),Ze();var Y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},X=`fwc-typography`,tt={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,ingress:`p`,body_short:`p`,body_long:`p`,body_short_bold:`p`,body_short_italic:`p`,body_short_link:`p`,body_long_bold:`p`,body_long_italic:`p`,body_long_link:`p`,caption:`span`,overline:`span`,meta:`span`},Z=class extends s{constructor(){super(...arguments),this.variant=`body_short`,this.bold=!1,this.italic=!1,this.noWrap=!1,this.nowrap=!1}static{this.styles=r`
    :host {
      display: block;
      margin: 0;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host([data-inline]) {
      display: inline;
    }

    :host([no-wrap]),
    :host([nowrap]),
    :host([lines]) {
      display: block;
    }

    .text {
      margin: 0;
      padding: 0;
      font-family: inherit;
      color: inherit;
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-ui-body-md-font-weight-normal, 400);
      letter-spacing: var(--eds-typography-ui-body-md-tracking-normal, 0);
    }

    /* ── Variants ── */
    .text[data-variant='h1'] {
      font-size: var(--eds-typography-header-4xl-font-size, 2rem);
      line-height: var(--eds-typography-header-5xl-line-height-default, 2.25rem);
      font-weight: var(--eds-typography-header-4xl-font-weight-normal, 400);
    }

    .text[data-variant='h2'] {
      font-size: var(--eds-typography-header-3xl-font-size, 1.75rem);
      line-height: var(--eds-typography-header-3xl-line-height-default, 2rem);
      font-weight: var(--eds-typography-header-3xl-font-weight-normal, 400);
    }

    .text[data-variant='h3'] {
      font-size: var(--eds-typography-header-2xl-font-size, 1.5rem);
      line-height: var(--eds-typography-header-2xl-line-height-default, 1.75rem);
      font-weight: var(--eds-typography-header-2xl-font-weight-normal, 400);
    }

    .text[data-variant='h4'] {
      font-size: var(--eds-typography-header-xl-font-size, 1.3125rem);
      line-height: var(--eds-typography-header-xl-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-header-xl-font-weight-normal, 400);
    }

    .text[data-variant='h5'] {
      font-size: var(--eds-typography-header-lg-font-size, 1.125rem);
      line-height: var(--eds-typography-header-lg-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-header-lg-font-weight-bolder, 500);
    }

    .text[data-variant='h6'] {
      font-size: var(--eds-typography-header-md-font-size, 1rem);
      line-height: var(--eds-typography-header-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-header-md-font-weight-bolder, 500);
    }

    .text[data-variant='ingress'] {
      font-size: var(--eds-typography-ui-body-xl-font-size, 1.125rem);
      line-height: var(--eds-typography-ui-body-xl-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-ui-body-xl-font-weight-normal, 400);
    }

    .text[data-variant='body_short'],
    .text[data-variant='body_short_bold'],
    .text[data-variant='body_short_italic'],
    .text[data-variant='body_short_link'] {
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
    }

    .text[data-variant='body_long'],
    .text[data-variant='body_long_bold'],
    .text[data-variant='body_long_italic'],
    .text[data-variant='body_long_link'] {
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-lg-line-height-default, 1.5rem);
    }

    .text[data-variant='body_short_bold'],
    .text[data-variant='body_long_bold'] {
      font-weight: 700;
    }

    .text[data-variant='body_short_italic'],
    .text[data-variant='body_long_italic'] {
      font-style: italic;
    }

    .text[data-variant='body_short_link'],
    .text[data-variant='body_long_link'] {
      color: var(--eds-color-text-link, #0070a9);
      text-decoration: underline;
    }

    .text[data-variant='caption'] {
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      line-height: var(--eds-typography-ui-body-sm-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-sm-font-weight-bolder, 500);
    }

    .text[data-variant='overline'] {
      font-size: var(--eds-typography-ui-body-xs-font-size, 0.656rem);
      line-height: var(--eds-typography-ui-body-xs-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-xs-font-weight-bolder, 500);
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .text[data-variant='meta'] {
      font-size: var(--eds-typography-ui-body-xs-font-size, 0.656rem);
      line-height: var(--eds-typography-ui-body-xs-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-xs-font-weight-normal, 400);
    }

    /* ── Semantic colors (step-12 colored text for Light & Dark WCAG contrast) ── */
    .text[data-tone='default'],
    .text[data-tone='strong'] {
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .text[data-tone='subtle'] {
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .text[data-tone='primary'],
    .text[data-tone='accent'] {
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    .text[data-tone='danger'] {
      color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .text[data-tone='warning'] {
      color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .text[data-tone='success'] {
      color: var(--eds-color-text-success-subtle, #206b2e);
    }

    .text[data-tone='disabled'] {
      color: var(--eds-color-text-disabled, #aeaeae);
    }

    /* ── Modifiers ── */
    :host([bold]) .text {
      font-weight: 700;
    }

    :host([italic]) .text {
      font-style: italic;
    }

    :host([no-wrap]) .text,
    :host([nowrap]) .text {
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .text[data-clamped] {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: var(--_fwc-lines);
      overflow: hidden;
    }
  `}resolveTag(){return this.as?this.as:tt[this.variant]??`p`}resolveTone(){let e=this.tone??this.color;if(e)return e;if(this.variant!==`body_short_link`&&this.variant!==`body_long_link`)return`default`}willUpdate(){let e=this.resolveTag(),t=this.lines,n=typeof t==`number`&&Number.isFinite(t)&&t>0,r=e===`span`&&!this.noWrap&&!this.nowrap&&!n;this.toggleAttribute(`data-inline`,r)}render(){let e=this.resolveTag(),t=this.resolveTone(),n=this.lines,r=typeof n==`number`&&Number.isFinite(n)&&n>0,i=r?`--_fwc-lines: ${Math.floor(n)};`:``,o=a`<slot></slot>`;switch(e){case`h1`:return a`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h1>`;case`h2`:return a`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h2>`;case`h3`:return a`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h3>`;case`h4`:return a`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h4>`;case`h5`:return a`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h5>`;case`h6`:return a`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h6>`;case`span`:return a`<span class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</span>`;case`div`:return a`<div class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</div>`;default:return a`<p class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</p>`}}};Y([o({type:String,reflect:!0})],Z.prototype,`variant`,void 0),Y([o({type:String,reflect:!0})],Z.prototype,`as`,void 0),Y([o({type:String,reflect:!0})],Z.prototype,`color`,void 0),Y([o({type:String,reflect:!0})],Z.prototype,`tone`,void 0),Y([o({type:Boolean,reflect:!0})],Z.prototype,`bold`,void 0),Y([o({type:Boolean,reflect:!0})],Z.prototype,`italic`,void 0),Y([o({type:Number,reflect:!0})],Z.prototype,`lines`,void 0),Y([o({type:Boolean,reflect:!0,attribute:`no-wrap`})],Z.prototype,`noWrap`,void 0),Y([o({type:Boolean,reflect:!0})],Z.prototype,`nowrap`,void 0);function nt(){typeof customElements<`u`&&!customElements.get(`fwc-typography`)&&customElements.define(X,Z)}nt();var Q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},rt=`fwc-textarea`,$=class extends s{constructor(){super(...arguments),this.outlined=!1,this.invalid=!1,this.name=``,this.value=``,this.rows=3,this.variant=`filled`,this.helperPersistent=!1,this.errorMessage=``,this.disabled=!1,this.readonly=!1,this.required=!1,this.charCounter=!1,this.resize=`vertical`,this.isFocused=!1,this.validationError=``,this.textareaId=`fusion-textarea-${Math.random().toString(36).slice(2,9)}`}static{this.styles=r`
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-4xs);
      min-width: 220px;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
    }

    :host([disabled]) {
      pointer-events: none;
    }

    .label {
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--eds-color-text-neutral-subtle);
    }

    textarea {
      width: 100%;
      box-sizing: border-box;
      padding-block: var(--eds-spacing-vertical-xs, 8px);
      padding-inline: var(--eds-spacing-horizontal-sm, 12px);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px)
        var(--eds-spacing-border-radius-rounded, 4px) 0 0;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid transparent;
      border-bottom: 1px solid var(--eds-color-border-neutral-strong, #696969);
      color: inherit;
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.5;
      outline: 0;
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease;
    }

    :host([variant='outlined']) textarea,
    :host([outlined]) textarea {
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 1px solid var(--eds-color-border-neutral-medium, #6f6f6f);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
    }

    textarea::placeholder {
      color: var(--eds-color-text-neutral-subtle);
    }

    textarea:focus {
      border-color: var(--eds-color-border-accent-strong);
      box-shadow: inset 0 -1px 0 0 var(--eds-color-border-accent-strong);
    }

    :host([variant='outlined']) textarea:focus,
    :host([outlined]) textarea:focus {
      box-shadow: 0 0 0 1px var(--eds-color-border-focus);
    }

    textarea[aria-invalid='true'] {
      border-color: var(--eds-color-border-danger-strong, #c6002d);
      box-shadow: inset 0 -1px 0 0 var(--eds-color-border-danger-strong, #c6002d);
    }

    textarea:disabled {
      background-color: var(--eds-color-bg-disabled);
      border-color: var(--eds-color-border-disabled);
      color: var(--eds-color-text-disabled);
      cursor: not-allowed;
    }

    .meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
      min-height: 1rem;
    }

    .meta[data-invalid='true'] {
      color: var(--eds-color-text-danger-subtle, #a50827);
    }
  `}static get observedAttributes(){return[...super.observedAttributes,`errormessage`,`validationmessage`,`validation-message`,`charcounter`,`maxlength`,`helperpersistent`]}attributeChangedCallback(e,t,n){if(e===`errormessage`||e===`validationmessage`||e===`validation-message`)this.errorMessage=n??``;else if(e===`charcounter`)this.charCounter=n!==null&&n!==`false`;else if(e===`maxlength`){let e=n===null?NaN:Number(n);this.maxLength=Number.isFinite(e)?e:void 0}else e===`helperpersistent`&&(this.helperPersistent=n!==null&&n!==`false`);super.attributeChangedCallback(e,t,n)}focus(e){this.textareaEl?.focus(e)}setCustomValidity(e){this.textareaEl?.setCustomValidity(e),this.validationError=e}clearValidity(){this.textareaEl?.setCustomValidity(``),this.validationError=``}checkValidity(){if(!this.textareaEl)return!this.errorMessage&&!this.validationError;let e=this.textareaEl.checkValidity();return this.validationError=e?``:this.textareaEl.validationMessage,e}reportValidity(){let e=this.checkValidity();return e||this.dispatchEvent(new Event(`invalid`,{bubbles:!1,composed:!0})),e}updated(e){e.has(`errorMessage`)&&this.setCustomValidity(this.errorMessage)}handleInput(e){let t=e.target;this.value=t.value,this.validationError&&!this.errorMessage&&this.checkValidity(),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-input`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleChange(e){let t=e.target;this.value=t.value,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-change`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleBlur(){this.isFocused=!1,this.reportValidity()}render(){let t=this.errorMessage||this.validationError,n=!!(this.invalid||t),r=n||this.helperPersistent||this.isFocused,i=n?t:r?this.helper??``:``,o=this.charCounter&&typeof this.maxLength==`number`,s=!!i||o;return a`
      ${this.label?a`<label class="label" part="label" for=${this.textareaId}>${this.label}</label>`:e}
      <textarea
        id=${this.textareaId}
        part="textarea"
        name=${this.name||e}
        rows=${this.rows}
        cols=${this.cols??e}
        .value=${this.value}
        placeholder=${this.placeholder??e}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        maxlength=${this.maxLength??e}
        aria-invalid=${n?`true`:e}
        style="resize: ${this.resize};"
        @focus=${()=>{this.isFocused=!0}}
        @blur=${this.handleBlur}
        @input=${this.handleInput}
        @change=${this.handleChange}
      ></textarea>
      ${s?a`
              <div class="meta" part="meta" data-invalid=${String(n)}>
                <span>${i}</span>
                ${o?a`<span>${this.value.length} / ${this.maxLength}</span>`:e}
              </div>
            `:e}
    `}};Q([o({type:Boolean,reflect:!0})],$.prototype,`outlined`,void 0),Q([o({type:Boolean,reflect:!0})],$.prototype,`invalid`,void 0),Q([o({type:String,reflect:!0})],$.prototype,`name`,void 0),Q([o({type:String})],$.prototype,`value`,void 0),Q([o({type:Number})],$.prototype,`rows`,void 0),Q([o({type:Number})],$.prototype,`cols`,void 0),Q([o({type:String,reflect:!0})],$.prototype,`variant`,void 0),Q([o({type:String})],$.prototype,`label`,void 0),Q([o({type:String})],$.prototype,`placeholder`,void 0),Q([o({type:String})],$.prototype,`helper`,void 0),Q([o({type:Boolean,attribute:`helper-persistent`,reflect:!0})],$.prototype,`helperPersistent`,void 0),Q([o({type:String,attribute:`error-message`})],$.prototype,`errorMessage`,void 0),Q([o({type:Boolean,reflect:!0})],$.prototype,`disabled`,void 0),Q([o({type:Boolean,reflect:!0})],$.prototype,`readonly`,void 0),Q([o({type:Boolean,reflect:!0})],$.prototype,`required`,void 0),Q([o({type:Number,attribute:`max-length`})],$.prototype,`maxLength`,void 0),Q([o({type:Boolean,attribute:`char-counter`})],$.prototype,`charCounter`,void 0),Q([o({type:String})],$.prototype,`resize`,void 0),Q([t()],$.prototype,`isFocused`,void 0),Q([t()],$.prototype,`validationError`,void 0),Q([l(`textarea`)],$.prototype,`textareaEl`,void 0);function it(){typeof customElements<`u`&&!customElements.get(`fwc-textarea`)&&customElements.define(rt,$)}it(),ce();export{w as A,h as B,De as C,D,N as E,b as F,ye as I,he as L,be as M,S as N,k as O,ve as P,v as R,L as S,j as T,f as V,Le as _,Qe as a,Pe as b,K as c,Ge as d,V as f,Be as g,ze as h,Z as i,T as j,Se as k,U as l,B as m,$ as n,J as o,He as p,X as r,G as s,rt as t,W as u,R as v,F as w,je as x,Ne as y,m as z};