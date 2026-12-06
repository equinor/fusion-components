import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Dp as n,Fp as r,Lp as i,Np as a,Op as o,a as s,ba as c,kp as l,r as u,xa as d}from"./fusion-icon.CHFsTmc7.js";import{t as f}from"./create-component.WATJux6N.js";import{t as p}from"./react.CV8pkG9t.js";import{a as ee,c as m,i as h,l as te,n as g,o as ne,r as re,s as ie,t as ae,u as oe}from"./switch.BOQETW6Y.js";import{t as se}from"./jsx-runtime.DeJmsdMv.js";import{c as ce,f as le,i as ue,l as de,m as fe,o as pe,p as me,s as he,t as ge,u as _e}from"./element.css.DqO072zh.js";import{a as ve,c as ye,d as be,i as xe,l as Se,n as _,o as Ce,r as we,s as Te,t as Ee,u as De}from"./textinput.cnUJiHfq.js";import{T as v,_ as Oe,b as ke,d as Ae,f as je,g as Me,h as Ne,m as Pe,n as Fe,p as Ie,r as y,t as Le,u as Re,v as ze,x as Be,y as Ve}from"./fusion-textinput.jqmlLrZi.js";import{n as He,o as b,r as Ue,t as We}from"./unsafe-html.mffBDy01.js";import{t as Ge}from"./popover.DihDMjjv.js";import{t as Ke}from"./icon.BwBFI5rV.js";import{t as qe}from"./clipboard.TX1oMr84.js";import{t as Je}from"./ApiReference.BVOUGT1g.js";import{CodeTabs as Ye}from"./CodeTabs.Brny4HHg.js";import{t as Xe}from"./EventLogStrip.B4x8EyIk.js";var x=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ze=`fwc-avatar`,S=class extends l{constructor(){super(...arguments),this.alt=``,this.value=``,this.size=`medium`,this.color=`primary`,this.clickable=!1,this.border=!1,this.elevated=!1,this.disabled=!1,this.imageFailed=!1}static{this.styles=i`
    :host {
      display: inline-flex;
      position: relative;
      vertical-align: middle;
      font-family: inherit;
      --fwc-avatar-background: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-avatar-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --fwc-avatar-size: 3.5rem;
      --fwc-avatar-border-size: 3px;
    }

    :host(:not([border])) {
      --fwc-avatar-ink-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    :host([color='primary']),
    :host([color='accent']) {
      --fwc-avatar-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    :host([color='secondary']),
    :host([color='neutral']) {
      --fwc-avatar-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    :host([color='info']) {
      --fwc-avatar-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
    }

    :host([color='success']) {
      --fwc-avatar-color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    :host([color='danger']) {
      --fwc-avatar-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    :host([color='warning']) {
      --fwc-avatar-color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    :host([color='disabled']) {
      --fwc-avatar-color: var(--eds-color-text-disabled, #aeaeae);
    }

    :host([size='x-small']) {
      --fwc-avatar-size: 1.25rem;
      --fwc-avatar-border-size: 1px;
    }

    :host([size='small']) {
      --fwc-avatar-size: 2rem;
      --fwc-avatar-border-size: 2px;
    }

    :host([size='medium']) {
      --fwc-avatar-size: 3.5rem;
      --fwc-avatar-border-size: 3px;
    }

    :host([size='large']) {
      --fwc-avatar-size: 5rem;
      --fwc-avatar-border-size: 4px;
    }

    :host([elevated]) .avatar {
      box-shadow: 2px 3px 5px 0 var(--fwc-avatar-shadow-color, rgba(0, 0, 0, 0.5));
    }

    .avatar {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--fwc-avatar-size);
      height: var(--fwc-avatar-size);
      font-size: calc(var(--fwc-avatar-size) * 0.5);
      border-radius: 50%;
      overflow: hidden;
      border: 0 solid var(--fwc-avatar-color);
      padding: 0;
      font-family: inherit;
      font-weight: 400;
      line-height: 1;
      user-select: none;
      box-sizing: border-box;
      background-color: var(--fwc-avatar-color);
      color: var(--fwc-avatar-ink-color, var(--fwc-avatar-color));
      transition:
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    :host([border]) .avatar {
      border-width: var(--fwc-avatar-border-size);
      background-color: var(--fwc-avatar-background);
      border-color: var(--fwc-avatar-color);
      color: var(--fwc-avatar-ink-color, var(--fwc-avatar-color));
    }

    button.avatar {
      cursor: pointer;
    }

    button.avatar:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #206f77);
      outline-offset: 2px;
    }

    :host([disabled]) .avatar,
    button.avatar:disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .badge-slot {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      pointer-events: none;
    }
  `}willUpdate(e){e.has(`src`)&&(this.imageFailed=!1)}handleClick(){this.disabled||this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:{value:this.value},bubbles:!0,composed:!0}))}renderContent(){return this.src&&!this.imageFailed?a`
        <img
          src=${this.src}
          alt=${this.alt||this.value}
          @error=${()=>{this.imageFailed=!0}}
        />
      `:a`<slot>${this.value}</slot>`}render(){let e=this.clickable?a`
          <button
            class="avatar"
            part="avatar"
            type="button"
            data-size=${this.size}
            data-color=${this.color}
            ?disabled=${this.disabled}
            aria-label=${this.alt||this.value||t}
            @click=${this.handleClick}
          >
            ${this.renderContent()}
          </button>
        `:a`
          <span
            class="avatar"
            part="avatar"
            data-size=${this.size}
            data-color=${this.color}
            role=${this.alt?`img`:t}
            aria-label=${this.alt||t}
          >
            ${this.renderContent()}
          </span>
        `;return a`
      ${e}
      <span class="badge-slot" part="badge"><slot name="badge"></slot></span>
    `}};x([o({type:String})],S.prototype,`src`,void 0),x([o({type:String})],S.prototype,`alt`,void 0),x([o({type:String})],S.prototype,`value`,void 0),x([o({type:String,reflect:!0})],S.prototype,`size`,void 0),x([o({type:String,reflect:!0})],S.prototype,`color`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`clickable`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`border`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`elevated`,void 0),x([o({type:Boolean,reflect:!0})],S.prototype,`disabled`,void 0),x([n()],S.prototype,`imageFailed`,void 0);function Qe(){typeof customElements<`u`&&!customElements.get(`fwc-avatar`)&&customElements.define(Ze,S)}Qe();var C=e(p(),1),$e=f({tagName:Ze,elementClass:S,react:C,events:{onFusionClick:`fusion-click`}}),et=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},tt=`fwc-banner`,nt={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`,success:`check_circle_outlined`,neutral:`info_circle`};function rt(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var w=class extends l{constructor(){super(...arguments),this.dismissible=!1,this.closeLabel=`Dismiss`}static{this.styles=i`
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
  `}get effectiveTone(){return this.tone??this.variant??`info`}handleActionsSlotChange(){this.requestUpdate()}handleDismiss(){let e={tone:this.effectiveTone};this.dispatchEvent(new CustomEvent(`close`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.effectiveTone,n=this.icon??nt[e],r=e===`danger`||e===`warning`,i=e===`danger`?`assertive`:`polite`,o=rt(this,`actions`);return a`
      <div
        class="banner"
        part="banner"
        role=${r?`alert`:`status`}
        aria-live=${i}
        data-tone=${e}
      >
        <span class="icon" part="icon">
          <slot name="icon">
            ${n?a`<fwc-icon name=${n}></fwc-icon>`:t}
          </slot>
        </span>

        <div class="message" part="message">
          <slot>${this.message??t}</slot>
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
                `:t}
        </div>
      </div>
    `}};et([o({type:String,reflect:!0})],w.prototype,`tone`,void 0),et([o({type:String,reflect:!0})],w.prototype,`variant`,void 0),et([o({type:String,reflect:!0})],w.prototype,`icon`,void 0),et([o({type:String})],w.prototype,`message`,void 0),et([o({type:Boolean,reflect:!0})],w.prototype,`dismissible`,void 0),et([o({type:String,attribute:`close-label`})],w.prototype,`closeLabel`,void 0);function it(){u(),de(),typeof customElements<`u`&&!customElements.get(`fwc-banner`)&&customElements.define(tt,w)}it();var T=se();function at({variant:e,children:t,...n}){return(0,T.jsx)(`span`,{slot:`icon`,"data-variant":e,...n,children:t})}function ot({children:e,...t}){return(0,T.jsx)(`span`,{...t,children:e})}function st({children:e,...t}){return(0,T.jsx)(`div`,{slot:`actions`,...t,children:e})}var ct=Object.assign(f({tagName:tt,elementClass:w,react:C,events:{onClose:`close`,onFusionClose:`fusion-close`}}),{Icon:at,Message:ot,Actions:st}),E=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},lt=`fwc-card`;function ut(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function dt(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var D=class extends l{constructor(){super(...arguments),this.variant=`default`,this.elevation=`none`,this.padding=`md`,this.interactive=!1,this.clickable=!1}static{this.styles=i`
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
  `}get isInteractive(){return this.interactive||this.clickable}handleSlotChange(){this.requestUpdate()}emitClick(e){if(!this.isInteractive)return;let t={variant:this.variant,originalEvent:e};this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:t,bubbles:!0,composed:!0}))}handleClick(e){this.emitClick(e)}handleKeyDown(e){this.isInteractive&&e.target===e.currentTarget&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.emitClick(e))}render(){let e=ut(this,`media`),n=ut(this,`header`),r=dt(this),i=ut(this,`actions`),o=n||!!this.heading||!!this.subheading,s=this.isInteractive;return a`
      <div
        class="card"
        part="card"
        data-variant=${this.variant}
        data-elevation=${this.elevation}
        ?data-interactive=${s}
        role=${s?`button`:t}
        tabindex=${s?`0`:t}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="media" part="media" ?hidden=${!e}>
          <slot name="media" @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="header" part="header" ?hidden=${!o}>
          <slot name="header" @slotchange=${this.handleSlotChange}>
            <div class="header-titles">
              ${this.heading?a`<h3 class="heading" part="heading">${this.heading}</h3>`:t}
              ${this.subheading?a`<p class="subheading" part="subheading">${this.subheading}</p>`:t}
            </div>
          </slot>
        </div>

        <div class="body" part="body" ?hidden=${!r&&(o||e||i)}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!i}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};E([o({type:String,reflect:!0})],D.prototype,`variant`,void 0),E([o({type:String,reflect:!0})],D.prototype,`elevation`,void 0),E([o({type:String,reflect:!0})],D.prototype,`padding`,void 0),E([o({type:Boolean,reflect:!0})],D.prototype,`interactive`,void 0),E([o({type:Boolean,reflect:!0})],D.prototype,`clickable`,void 0),E([o({type:String})],D.prototype,`heading`,void 0),E([o({type:String})],D.prototype,`subheading`,void 0);function ft(){typeof customElements<`u`&&!customElements.get(`fwc-card`)&&customElements.define(lt,D)}ft();function pt({children:e,...t}){return(0,T.jsx)(`div`,{slot:`header`,...t,children:e})}function mt({children:e,style:t,...n}){return(0,T.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-4xs, 0.125rem)`,minWidth:0,...t},...n,children:e})}function ht({children:e,...t}){return(0,T.jsx)(`div`,{...t,children:e})}function gt({children:e,...t}){return(0,T.jsx)(`div`,{slot:`actions`,...t,children:e})}function _t({children:e,...t}){return(0,T.jsx)(`div`,{slot:`media`,...t,children:e})}var vt=Object.assign(f({tagName:lt,elementClass:D,react:C,events:{onFusionClick:`fusion-click`}}),{Header:pt,HeaderTitle:mt,Content:ht,Actions:gt,Media:_t}),yt=class extends We{};yt.directiveName=`unsafeSVG`,yt.resultType=2;var bt=Ue(yt),xt=class e extends CustomEvent{static{this.eventName=`select`}constructor(t){super(e.eventName,t)}},St=`fusion-searchable-dropdown-connect`,Ct=class e extends CustomEvent{static{this.eventName=St}constructor(t){super(e.eventName,t)}},wt=class{#e;#t;#n;#r;constructor(e){this._isOpen=!1,this.#n=``,this.#r=[],this.updateResolver=e=>{this.resolver=e,e?.initialResult&&(this.#r=e.initialResult),e?.closeHandler&&(this.#e=e.closeHandler),e&&this.task.run([this.#n]),this.#t.requestUpdate()},this._handleGlobalClick=e=>{(e.composedPath?.()??[]).includes(this.#t)||e.target&&e.target!==this.#t&&(this.isOpen=!1)},this._handleGlobalKeyUp=e=>{e.key===`Escape`?this.#t.textInputElement&&(this.isOpen=!1):e.key===`Tab`&&document.activeElement?.id!==this.#t.id&&(this.isOpen=!1)},this.closeClick=e=>{if(e.type===`keydown`){let t=e;if(t.key!==`Enter`&&t.key!==`Space`&&t.key!==` `)return;this.#t.trailingIconElement?.blur()}this.#t.textInputElement?.blur(),this.#t.selectedItems.clear(),this.setHostValue(),this.#n=``,this.isOpen=!1,this.#e&&this.#e(e);let t=new CustomEvent(`dropdownClosed`,{detail:{date:Date.now()},bubbles:!0,composed:!0});this.#t.dispatchEvent(t)},this.#t=e,this.#t.addController(this),this.handleSelect=this.handleSelect.bind(this),this.handleKeyup=this.handleKeyup.bind(this),this.task=new _e(this.#t,async([e])=>{if(!this.resolver?.searchQuery)return[];let t;return e?(t=await this.resolver.searchQuery(e),t.length||(t=[{id:`no-result`,title:this.#t.noContentText,isDisabled:!0}])):t=this.#r.length?this.#r:[{id:`initial`,title:this.#t.initialText,isDisabled:!0}],this.result=t,t},()=>[this.#n])}hostConnected(){requestAnimationFrame(()=>{this.#t.textInputElement&&this.#t.autofocus&&this.#t.textInputElement.focus()});let e=new Ct({detail:{disconnectedCallback:e=>{this.disconnectProvider=e},updateResolver:this.updateResolver},bubbles:!0,composed:!0,cancelable:!1});this.#t.dispatchEvent(e),document.body.addEventListener(`click`,this._handleGlobalClick)}hostDisconnected(){this.disconnectProvider&&this.disconnectProvider(),this.timer&&clearTimeout(this.timer),document.body.removeEventListener(`click`,this._handleGlobalClick),document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp)}updateSelectedByProp(){let{selectedId:e}=this.#t;if(this.#t.selectedItems.clear(),e){let t=this.flatResult.find(t=>t.id===e);t&&this.#t.selectedItems.add(t.id)}this.setHostValue()}setHostValue(){this.#t.value=this.allSelectedItems.map(e=>e.title).join(`, `)}get allSelectedItems(){return this.flatResult.filter(e=>this.#t.selectedItems.has(e.id))}get flatResult(){return this.result?this.result.reduce((e,t)=>t.type===`divider`?e:t.type===`section`&&t.children?(e.push(...t.children),e):(e.push(t),e),[]):[]}handleSelect(e){if(e.stopPropagation(),e.explicitOriginalTarget&&e.explicitOriginalTarget.type===`checkbox`)return;let t=this.flatResult;if(!t.length)return;let n=t[e.detail.index];if(!n?.id)return;let{id:r}=n;this.#t.selectedItems.has(r)?this.#t.selectedItems.delete(r):(this.#t.multiple||this.#t.selectedItems.clear(),this.#t.selectedItems.add(r)),this.setHostValue(),this.#t.multiple||(this.isOpen=!1),this.#t.dispatchEvent(new xt({detail:{selected:this.allSelectedItems},bubbles:!0,composed:!0}))}set isOpen(e){this._isOpen=e,this.#t.selectedItems.size&&this.task.run(),this._isOpen?document.body.addEventListener(`keyup`,this._handleGlobalKeyUp):(document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp),this.#t.textInputElement?.blur()),this.#t.requestUpdate()}get isOpen(){return this._isOpen}handleKeyup(e){let t=e.target;if(e.key===`ArrowDown`||e.key===`Enter`){this._isOpen&&this.result?.length&&this.#t.listElement?.focusItemAtIndex(0);return}this.timer&&clearTimeout(this.timer);let n=(t?.value??``).trim().toLowerCase();this.timer=setTimeout(()=>{this.#n=n,this.#t.requestUpdate()},250)}search(e){return this.#n=e.trim().toLowerCase(),this.task.run([this.#n])}},Tt=`fwc-searchable-dropdown-provider`,Et=class extends l{#e;#t;get resolver(){return this.#e}set resolver(e){this.#e=e,this.connectResolver(e)}constructor(){super(),this.#t=new Set,this.handleConnect=e=>{e.stopPropagation();let{updateResolver:t,disconnectedCallback:n}=e.detail;this.#t.add(t),n(()=>{this.#t.delete(t)}),t(this.#e)},this.addEventListener(St,this.handleConnect)}connectedCallback(){super.connectedCallback(),this.addEventListener(St,this.handleConnect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(St,this.handleConnect)}connectResolver(e){this.#e=e;for(let t of this.#t)t(e)}render(){return a`<slot></slot>`}};function Dt(){typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown-provider`)&&customElements.define(Tt,Et)}var O=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ot=`fwc-searchable-dropdown`,k=class extends l{static{this.styles=[ge]}static get observedAttributes(){return[...super.observedAttributes,`select-text-on-focus`,`leading-icon`,`trailing-icon`,`dropdown-height`,`initial-text`,`no-content-text`,`selected-id`]}attributeChangedCallback(e,t,n){e===`select-text-on-focus`?this.selectTextOnFocus=n!==null&&n!==`false`:e===`leading-icon`&&n!==null?this.leadingIcon=n:e===`trailing-icon`&&n!==null?this.trailingIcon=n:e===`dropdown-height`&&n!==null?this.dropdownHeight=n:e===`initial-text`&&n!==null?this.initialText=n:e===`no-content-text`&&n!==null?this.noContentText=n:e===`selected-id`&&(this.selectedId=n??void 0),super.attributeChangedCallback(e,t,n)}constructor(){super(),this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=``,this.trailingIcon=`close`,this.value=``,this.variant=`page`,this.selectedItems=new Set,this.controller=new wt(this)}updated(e){super.updated(e),e.has(`resolver`)&&this.resolver&&this.controller.updateResolver(this.resolver),e.has(`selectedId`)&&this.controller.updateSelectedByProp()}renderResultItem(e){let n=!!e.subTitle,r=e.meta||this.meta,i=e.graphic||this.graphic;return e.type===`divider`?a`<fwc-divider color="medium"></fwc-divider>`:r===`check`?a`
        <fwc-check-list-item
          ?disabled=${!!e.isDisabled}
          ?selected=${this.selectedItems.has(e.id)||!!e.isSelected}
          ?twoline=${n}
          graphic=${i?`icon`:t}
          value=${e.id}
        >
          ${this.renderItemGraphic(i,e.graphicType)}
          <div class="item-text ${e.isError?`item-error`:``}">
            <span class="item-title">${e.title}</span>
            ${n?a`<span class="item-subtitle">${e.subTitle}</span>`:t}
          </div>
        </fwc-check-list-item>
      `:a`
      <fwc-list-item
        ?disabled=${!!e.isDisabled}
        ?selected=${this.selectedItems.has(e.id)||!!e.isSelected}
        ?twoline=${n}
        graphic=${i?`icon`:t}
        ?has-meta=${!!r}
        value=${e.id}
      >
        ${this.renderItemGraphic(i,e.graphicType)}
        <div class="item-text ${e.isError?`item-error`:``}">
          <span class="item-title">${e.title}</span>
          ${n?a`<span class="item-subtitle">${e.subTitle}</span>`:t}
        </div>
        ${this.renderItemMeta(r,e.metaType)}
      </fwc-list-item>
    `}renderItemGraphic(e,n){return e?n===`inline-svg`?a`<span slot="graphic">${bt(e)}</span>`:n===`inline-html`?a`<span slot="graphic">${He(e)}</span>`:a`<fwc-icon slot="graphic" icon=${e}></fwc-icon>`:t}renderItemMeta(e,n){return e?n===`inline-svg`?a`<span slot="meta">${bt(e)}</span>`:n===`inline-html`?a`<span slot="meta">${He(e)}</span>`:a`<fwc-icon slot="meta" icon=${e}></fwc-icon>`:t}renderResult(e){return a`
      <div class="list">
        <div class="list-scroll" style="max-height: ${this.dropdownHeight};">
          <fwc-list
            ?activatable=${!this.multiple}
            ?multi=${this.multiple}
            @action=${this.controller.handleSelect}
          >
            ${e.map(e=>e.type===`section`?a`
                  <div class="section-title">${e.title}</div>
                  ${e.children?.map(e=>this.renderResultItem(e))}
                `:this.renderResultItem(e))}
          </fwc-list>
        </div>
      </div>
    `}renderCloseIcon(){return!this.controller.isOpen&&!this.value?t:a`
      <fwc-icon
        aria-label="close"
        class="interactive"
        icon=${this.trailingIcon}
        slot="trailing"
        tabindex="0"
        @click=${this.controller.closeClick}
        @keydown=${this.controller.closeClick}
      ></fwc-icon>
    `}renderLoading(){return a`
      <div class="list">
        <div class="list-scroll" style="max-height: ${this.dropdownHeight};">
          <fwc-list>
            <fwc-list-item disabled>
              <fwc-dots-progress color="primary"></fwc-dots-progress>
            </fwc-list-item>
          </fwc-list>
        </div>
      </div>
    `}renderDropdown(){return this.controller.isOpen?a`
      ${this.controller.task.render({initial:()=>this.renderLoading(),pending:()=>this.renderLoading(),complete:e=>this.renderResult(e),error:e=>a`
          <div class="list">
            <div class="list-scroll">
              <fwc-list>
                <fwc-list-item disabled>
                  <span class="item-error">${String(e)}</span>
                </fwc-list-item>
              </fwc-list>
            </div>
          </div>
        `})}
    `:t}render(){let e=this.variant===`page-outlined`,t=this.variant===`page-dense`||this.variant===`header`||this.variant===`header-filled`;return a`
      <div class="input variant-${this.variant}">
        <fwc-textinput
          .value=${this.value}
          ?dense=${t}
          ?disabled=${this.disabled}
          ?outlined=${e}
          variant=${e?`outlined`:`filled`}
          icon=${v(this.leadingIcon)}
          label=${v(this.label)}
          placeholder=${v(this.placeholder)}
          @click=${e=>{e.stopPropagation(),this.disabled||(this.controller.isOpen=!0)}}
          @focus=${()=>{this.disabled||(this.controller.isOpen=!0,this.selectTextOnFocus&&this.textInputElement&&this.textInputElement.select())}}
          @keyup=${this.controller.handleKeyup}
          @input=${e=>{let t=e.target;this.value=t.value,!this.controller.isOpen&&!this.disabled&&(this.controller.isOpen=!0)}}
        >
          <slot name="leading" slot="leading"></slot>
          <slot name="trailing" slot="trailing">${this.renderCloseIcon()}</slot>
        </fwc-textinput>
        ${this.renderDropdown()}
      </div>
    `}};O([o({type:Boolean,reflect:!0})],k.prototype,`autofocus`,void 0),O([o({type:Boolean})],k.prototype,`selectTextOnFocus`,void 0),O([o({type:Boolean})],k.prototype,`disabled`,void 0),O([o({type:String})],k.prototype,`dropdownHeight`,void 0),O([o({type:String})],k.prototype,`graphic`,void 0),O([o({type:String})],k.prototype,`initialText`,void 0),O([o({type:String})],k.prototype,`noContentText`,void 0),O([o({type:String})],k.prototype,`label`,void 0),O([o({type:String})],k.prototype,`leadingIcon`,void 0),O([o({type:String})],k.prototype,`meta`,void 0),O([o({type:Boolean})],k.prototype,`multiple`,void 0),O([o({type:String})],k.prototype,`placeholder`,void 0),O([o({type:String})],k.prototype,`selectedId`,void 0),O([o({type:String})],k.prototype,`trailingIcon`,void 0),O([o({type:String})],k.prototype,`value`,void 0),O([o({type:String})],k.prototype,`variant`,void 0),O([o({attribute:!1})],k.prototype,`resolver`,void 0),O([b(`fwc-textinput`)],k.prototype,`textInputElement`,void 0),O([b(`fwc-list`)],k.prototype,`listElement`,void 0),O([b(`fwc-icon[slot="trailing"]`)],k.prototype,`trailingIconElement`,void 0);function kt(){ve(),u(),je(),ue(),y(),Dt(),typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown`)&&customElements.define(Ot,k)}var At=`ctx-selector-clear`,jt=class e extends CustomEvent{static{this.eventName=At}constructor(t={date:Date.now()}){super(e.eventName,{bubbles:!0,composed:!0,cancelable:!0,detail:t})}},Mt={id:`default-context-placeholder`,title:`Select Context`,subTitle:`Context`,graphic:`list`,isDisabled:!0},A=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Nt=`fwc-context-selector`,j=class extends l{constructor(){super(...arguments),this.open=!1,this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=`Search context...`,this.trailingIcon=`close`,this.value=``,this.variant=`header`,this.activeItem=Mt,this._handleExternalClear=e=>{(e.composedPath?.()??[]).includes(this)||(this.activeItem=Mt,this.open=!1)},this._handleDocumentClick=e=>{this.open&&((e.composedPath?.()??[]).includes(this)||(this.open=!1))},this._handleDocumentKeydown=e=>{this.open&&e.key===`Escape`&&(this.open=!1)},this._openSearch=e=>{e.stopPropagation(),this.disabled||(this.open=!0)},this._handleDropdownSelect=e=>{let t=e.detail?.selected?.[0];t&&(this.activeItem=t),this.open=!1},this._handleDropdownClosed=()=>{this.open=!1},this._handleDropdownInput=()=>{let e=this.dropdownElement;if(!e)return;this.#e&&clearTimeout(this.#e);let t=e.value;this.#e=setTimeout(()=>{e.controller.search(t)},150)}}static{this.styles=i`
    :host {
      display: block;
      position: relative;
      width: 100%;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host([disabled]) {
      opacity: 0.6;
      pointer-events: none;
    }

    .root {
      position: relative;
      width: 100%;
    }

    .preview {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      width: 100%;
      min-height: 44px;
      padding: var(--eds-spacing-vertical-2xs, 0.25rem) var(--eds-spacing-horizontal-xs, 0.5rem);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      box-sizing: border-box;
      transition:
        border-color 120ms ease,
        background-color 120ms ease;
    }

    .preview:hover {
      border-color: var(--eds-color-border-accent-strong, #007079);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, #f7f7f7);
    }

    .preview:focus-within {
      border-color: var(--eds-color-border-accent-strong, #007079);
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 1px;
    }

    .leading {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      width: 28px;
      height: 28px;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--eds-color-bg-accent-fill-muted-default, #deedee);
      color: var(--eds-color-text-accent-subtle, #004f55);
    }

    .leading fwc-icon {
      --fusion-icon-size: 18px;
    }

    .trigger {
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 1px;
      padding: 2px 4px;
      margin: 0;
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
    }

    .trigger:focus-visible {
      outline: none;
    }

    .title {
      width: 100%;
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .title--placeholder {
      font-weight: 500;
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
    }

    .subtitle {
      width: 100%;
      font-size: 0.75rem;
      line-height: 1.25;
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .clear-btn {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      padding: 0;
      margin: 0;
      border: 1px solid transparent;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background: transparent;
      color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      cursor: pointer;
      transition:
        background-color 120ms ease,
        border-color 120ms ease;
    }

    .clear-btn:hover {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      border-color: var(--eds-color-border-accent-subtle, #97cacc);
    }

    .clear-btn:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 1px;
    }

    .clear-btn fwc-icon {
      --fusion-icon-size: 16px;
    }

    .dropdown-wrap {
      width: 100%;
    }
  `}#e;connectedCallback(){super.connectedCallback(),document.addEventListener(At,this._handleExternalClear),document.addEventListener(`click`,this._handleDocumentClick),document.addEventListener(`keydown`,this._handleDocumentKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(At,this._handleExternalClear),document.removeEventListener(`click`,this._handleDocumentClick),document.removeEventListener(`keydown`,this._handleDocumentKeydown),this.#e&&clearTimeout(this.#e)}willUpdate(e){super.willUpdate(e),e.has(`previewItem`)&&(this.activeItem=this.previewItem??Mt)}async updated(e){if(super.updated(e),e.has(`open`)&&this.open){await this.updateComplete;let e=this.dropdownElement;e&&(await e.updateComplete,e.controller.isOpen=!0,e.textInputElement?.focus())}}clear(e){e?.stopPropagation(),this.activeItem=Mt,this.open=!1,this.dropdownElement&&(this.dropdownElement.selectedItems.clear(),this.dropdownElement.value=``),this.dispatchEvent(new jt({date:Date.now()}))}render(){let e=!(!this.activeItem||this.activeItem.isDisabled);return this.open?a`
        <div class="root">
          <div class="dropdown-wrap" part="dropdown">
            <fwc-searchable-dropdown
              autofocus
              ?select-text-on-focus=${this.selectTextOnFocus}
              ?disabled=${this.disabled}
              dropdown-height=${this.dropdownHeight}
              graphic=${v(this.graphic)}
              initial-text=${this.initialText}
              no-content-text=${this.noContentText}
              label=${v(this.label)}
              leading-icon=${this.leadingIcon}
              meta=${v(this.meta)}
              ?multiple=${this.multiple}
              placeholder=${this.placeholder}
              selected-id=${v(this.selectedId)}
              trailing-icon=${this.trailingIcon}
              .value=${this.value}
              variant=${this.variant}
              .resolver=${this.resolver}
              @select=${this._handleDropdownSelect}
              @dropdownClosed=${this._handleDropdownClosed}
              @input=${this._handleDropdownInput}
            ></fwc-searchable-dropdown>
          </div>
        </div>
      `:a`
      <div class="root">
        <div class="preview" part="preview">
          <span class="leading" aria-hidden="true">
            <fwc-icon icon=${this.activeItem.graphic||`list`}></fwc-icon>
          </span>
          <button
            type="button"
            class="trigger"
            part="trigger"
            ?disabled=${this.disabled}
            aria-expanded="false"
            @click=${this._openSearch}
          >
            <span class="title ${e?``:`title--placeholder`}">
              ${this.activeItem.title??Mt.title}
            </span>
            ${this.activeItem.subTitle?a`<span class="subtitle">${this.activeItem.subTitle}</span>`:t}
          </button>
          ${e?a`
                  <button
                    type="button"
                    class="clear-btn"
                    part="clear-button"
                    aria-label="Clear context"
                    @click=${e=>this.clear(e)}
                  >
                    <fwc-icon icon="close"></fwc-icon>
                  </button>
                `:t}
        </div>
      </div>
    `}};A([o({attribute:!1})],j.prototype,`previewItem`,void 0),A([o({type:Boolean,reflect:!0})],j.prototype,`open`,void 0),A([o({type:Boolean,reflect:!0})],j.prototype,`autofocus`,void 0),A([o({type:Boolean,attribute:`select-text-on-focus`})],j.prototype,`selectTextOnFocus`,void 0),A([o({type:Boolean,reflect:!0})],j.prototype,`disabled`,void 0),A([o({type:String,attribute:`dropdown-height`})],j.prototype,`dropdownHeight`,void 0),A([o({type:String})],j.prototype,`graphic`,void 0),A([o({type:String,attribute:`initial-text`})],j.prototype,`initialText`,void 0),A([o({type:String,attribute:`no-content-text`})],j.prototype,`noContentText`,void 0),A([o({type:String})],j.prototype,`label`,void 0),A([o({type:String,attribute:`leading-icon`})],j.prototype,`leadingIcon`,void 0),A([o({type:String})],j.prototype,`meta`,void 0),A([o({type:Boolean})],j.prototype,`multiple`,void 0),A([o({type:String})],j.prototype,`placeholder`,void 0),A([o({type:String,attribute:`selected-id`})],j.prototype,`selectedId`,void 0),A([o({type:String,attribute:`trailing-icon`})],j.prototype,`trailingIcon`,void 0),A([o({type:String})],j.prototype,`value`,void 0),A([o({type:String})],j.prototype,`variant`,void 0),A([o({attribute:!1})],j.prototype,`resolver`,void 0),A([n()],j.prototype,`activeItem`,void 0),A([b(`fwc-searchable-dropdown`)],j.prototype,`dropdownElement`,void 0);function Pt(){u(),kt(),typeof customElements<`u`&&!customElements.get(`fwc-context-selector`)&&customElements.define(Nt,j)}Pt(),Dt(),kt();var Ft=f({tagName:Tt,elementClass:Et,react:C}),It=f({tagName:Ot,elementClass:k,react:C,events:{onSelect:`select`}});function Lt({resolver:e,children:t}){return(0,T.jsx)(Ft,{resolver:e,children:t})}var Rt=f({tagName:Nt,elementClass:j,react:C,events:{onSelect:`select`,onClearContext:At,onDropdownClosed:`dropdownClosed`}}),zt=6048e5,Bt=864e5,Vt=43200,Ht=1440,Ut=Symbol.for(`constructDateFrom`);function M(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&Ut in e?e[Ut](t):e instanceof Date?new e.constructor(t):new Date(t)}function N(e,t){return M(t||e,e)}var Wt={};function Gt(){return Wt}function Kt(e,t){let n=Gt(),r=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??n.weekStartsOn??n.locale?.options?.weekStartsOn??0,i=N(e,t?.in),a=i.getDay(),o=(a<r?7:0)+a-r;return i.setDate(i.getDate()-o),i.setHours(0,0,0,0),i}function qt(e,t){return Kt(e,{...t,weekStartsOn:1})}function Jt(e,t){let n=N(e,t?.in),r=n.getFullYear(),i=M(n,0);i.setFullYear(r+1,0,4),i.setHours(0,0,0,0);let a=qt(i),o=M(n,0);o.setFullYear(r,0,4),o.setHours(0,0,0,0);let s=qt(o);return n.getTime()>=a.getTime()?r+1:n.getTime()>=s.getTime()?r:r-1}function Yt(e){let t=N(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),+e-n}function Xt(e,...t){let n=M.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function Zt(e,t){let n=N(e,t?.in);return n.setHours(0,0,0,0),n}function Qt(e,t,n){let[r,i]=Xt(n?.in,e,t),a=Zt(r),o=Zt(i),s=+a-Yt(a),c=+o-Yt(o);return Math.round((s-c)/Bt)}function $t(e,t){let n=Jt(e,t),r=M(t?.in||e,0);return r.setFullYear(n,0,4),r.setHours(0,0,0,0),qt(r)}function P(e,t){let n=+N(e)-N(t);return n<0?-1:n>0?1:n}function en(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function tn(e){return!(!en(e)&&typeof e!=`number`||isNaN(+N(e)))}function nn(e,t,n){let[r,i]=Xt(n?.in,e,t),a=r.getFullYear()-i.getFullYear(),o=r.getMonth()-i.getMonth();return a*12+o}function rn(e){return t=>{let n=(e?Math[e]:Math.trunc)(t);return n===0?0:n}}function an(e,t){return+N(e)-N(t)}function on(e,t){let n=N(e,t?.in);return n.setHours(23,59,59,999),n}function sn(e,t){let n=N(e,t?.in),r=n.getMonth();return n.setFullYear(n.getFullYear(),r+1,0),n.setHours(23,59,59,999),n}function cn(e,t){let n=N(e,t?.in);return+on(n,t)==+sn(n,t)}function ln(e,t,n){let[r,i,a]=Xt(n?.in,e,e,t),o=P(i,a),s=Math.abs(nn(i,a));if(s<1)return 0;i.getMonth()===1&&i.getDate()>27&&i.setDate(30),i.setMonth(i.getMonth()-o*s);let c=P(i,a)===-o;cn(r)&&s===1&&P(r,a)===1&&(c=!1);let l=o*(s-+c);return l===0?0:l}function un(e,t,n){let r=an(e,t)/1e3;return rn(n?.roundingMethod)(r)}function dn(e,t){let n=N(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}var fn={lessThanXSeconds:{one:`less than a second`,other:`less than {{count}} seconds`},xSeconds:{one:`1 second`,other:`{{count}} seconds`},halfAMinute:`half a minute`,lessThanXMinutes:{one:`less than a minute`,other:`less than {{count}} minutes`},xMinutes:{one:`1 minute`,other:`{{count}} minutes`},aboutXHours:{one:`about 1 hour`,other:`about {{count}} hours`},xHours:{one:`1 hour`,other:`{{count}} hours`},xDays:{one:`1 day`,other:`{{count}} days`},aboutXWeeks:{one:`about 1 week`,other:`about {{count}} weeks`},xWeeks:{one:`1 week`,other:`{{count}} weeks`},aboutXMonths:{one:`about 1 month`,other:`about {{count}} months`},xMonths:{one:`1 month`,other:`{{count}} months`},aboutXYears:{one:`about 1 year`,other:`about {{count}} years`},xYears:{one:`1 year`,other:`{{count}} years`},overXYears:{one:`over 1 year`,other:`over {{count}} years`},almostXYears:{one:`almost 1 year`,other:`almost {{count}} years`}},pn=(e,t,n)=>{let r,i=fn[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,t.toString()),n?.addSuffix?n.comparison&&n.comparison>0?`in `+r:r+` ago`:r};function mn(e){return(t={})=>{let n=t.width?String(t.width):e.defaultWidth;return e.formats[n]||e.formats[e.defaultWidth]}}var hn={date:mn({formats:{full:`EEEE, MMMM do, y`,long:`MMMM do, y`,medium:`MMM d, y`,short:`MM/dd/yyyy`},defaultWidth:`full`}),time:mn({formats:{full:`h:mm:ss a zzzz`,long:`h:mm:ss a z`,medium:`h:mm:ss a`,short:`h:mm a`},defaultWidth:`full`}),dateTime:mn({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},gn={lastWeek:`'last' eeee 'at' p`,yesterday:`'yesterday at' p`,today:`'today at' p`,tomorrow:`'tomorrow at' p`,nextWeek:`eeee 'at' p`,other:`P`},_n=(e,t,n,r)=>gn[e];function F(e){return(t,n)=>{let r=n?.context?String(n.context):`standalone`,i;if(r===`formatting`&&e.formattingValues){let t=e.defaultFormattingWidth||e.defaultWidth,r=n?.width?String(n.width):t;i=e.formattingValues[r]||e.formattingValues[t]}else{let t=e.defaultWidth,r=n?.width?String(n.width):e.defaultWidth;i=e.values[r]||e.values[t]}let a=e.argumentCallback?e.argumentCallback(t):t;return i[a]}}var vn={ordinalNumber:(e,t)=>{let n=Number(e),r=n%100;if(r>20||r<10)switch(r%10){case 1:return n+`st`;case 2:return n+`nd`;case 3:return n+`rd`}return n+`th`},era:F({values:{narrow:[`B`,`A`],abbreviated:[`BC`,`AD`],wide:[`Before Christ`,`Anno Domini`]},defaultWidth:`wide`}),quarter:F({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1st quarter`,`2nd quarter`,`3rd quarter`,`4th quarter`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:F({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],wide:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]},defaultWidth:`wide`}),day:F({values:{narrow:[`S`,`M`,`T`,`W`,`T`,`F`,`S`],short:[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],abbreviated:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],wide:[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]},defaultWidth:`wide`}),dayPeriod:F({values:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`}},defaultWidth:`wide`,formattingValues:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`}},defaultFormattingWidth:`wide`})};function I(e){return(t,n={})=>{let r=n.width,i=r&&e.matchPatterns[r]||e.matchPatterns[e.defaultMatchWidth],a=t.match(i);if(!a)return null;let o=a[0],s=r&&e.parsePatterns[r]||e.parsePatterns[e.defaultParseWidth],c=Array.isArray(s)?bn(s,e=>e.test(o)):yn(s,e=>e.test(o)),l;l=e.valueCallback?e.valueCallback(c):c,l=n.valueCallback?n.valueCallback(l):l;let u=t.slice(o.length);return{value:l,rest:u}}}function yn(e,t){for(let n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&t(e[n]))return n}function bn(e,t){for(let n=0;n<e.length;n++)if(t(e[n]))return n}function xn(e){return(t,n={})=>{let r=t.match(e.matchPattern);if(!r)return null;let i=r[0],a=t.match(e.parsePattern);if(!a)return null;let o=e.valueCallback?e.valueCallback(a[0]):a[0];o=n.valueCallback?n.valueCallback(o):o;let s=t.slice(i.length);return{value:o,rest:s}}}var Sn={ordinalNumber:xn({matchPattern:/^(\d+)(th|st|nd|rd)?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:I({matchPatterns:{narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^b/i,/^(a|c)/i]},defaultParseWidth:`any`}),quarter:I({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:I({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:I({matchPatterns:{narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},defaultParseWidth:`any`}),dayPeriod:I({matchPatterns:{narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},defaultParseWidth:`any`})},Cn={code:`en-US`,formatDistance:pn,formatLong:hn,formatRelative:_n,localize:vn,match:Sn,options:{weekStartsOn:0,firstWeekContainsDate:1}};function wn(e,t){let n=N(e,t?.in);return Qt(n,dn(n))+1}function Tn(e,t){let n=N(e,t?.in),r=+qt(n)-$t(n);return Math.round(r/zt)+1}function En(e,t){let n=N(e,t?.in),r=n.getFullYear(),i=Gt(),a=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??i.firstWeekContainsDate??i.locale?.options?.firstWeekContainsDate??1,o=M(t?.in||e,0);o.setFullYear(r+1,0,a),o.setHours(0,0,0,0);let s=Kt(o,t),c=M(t?.in||e,0);c.setFullYear(r,0,a),c.setHours(0,0,0,0);let l=Kt(c,t);return+n>=+s?r+1:+n>=+l?r:r-1}function Dn(e,t){let n=Gt(),r=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??n.firstWeekContainsDate??n.locale?.options?.firstWeekContainsDate??1,i=En(e,t),a=M(t?.in||e,0);return a.setFullYear(i,0,r),a.setHours(0,0,0,0),Kt(a,t)}function On(e,t){let n=N(e,t?.in),r=+Kt(n,t)-Dn(n,t);return Math.round(r/zt)+1}function L(e,t){return(e<0?`-`:``)+Math.abs(e).toString().padStart(t,`0`)}var kn={y(e,t){let n=e.getFullYear(),r=n>0?n:1-n;return L(t===`yy`?r%100:r,t.length)},M(e,t){let n=e.getMonth();return t===`M`?String(n+1):L(n+1,2)},d(e,t){return L(e.getDate(),t.length)},a(e,t){let n=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.toUpperCase();case`aaa`:return n;case`aaaaa`:return n[0];default:return n===`am`?`a.m.`:`p.m.`}},h(e,t){return L(e.getHours()%12||12,t.length)},H(e,t){return L(e.getHours(),t.length)},m(e,t){return L(e.getMinutes(),t.length)},s(e,t){return L(e.getSeconds(),t.length)},S(e,t){let n=t.length,r=e.getMilliseconds();return L(Math.trunc(r*10**(n-3)),t.length)}},An={am:`am`,pm:`pm`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},jn={G:function(e,t,n){let r=+(e.getFullYear()>0);switch(t){case`G`:case`GG`:case`GGG`:return n.era(r,{width:`abbreviated`});case`GGGGG`:return n.era(r,{width:`narrow`});default:return n.era(r,{width:`wide`})}},y:function(e,t,n){if(t===`yo`){let t=e.getFullYear(),r=t>0?t:1-t;return n.ordinalNumber(r,{unit:`year`})}return kn.y(e,t)},Y:function(e,t,n,r){let i=En(e,r),a=i>0?i:1-i;return t===`YY`?L(a%100,2):t===`Yo`?n.ordinalNumber(a,{unit:`year`}):L(a,t.length)},R:function(e,t){return L(Jt(e),t.length)},u:function(e,t){return L(e.getFullYear(),t.length)},Q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`Q`:return String(r);case`QQ`:return L(r,2);case`Qo`:return n.ordinalNumber(r,{unit:`quarter`});case`QQQ`:return n.quarter(r,{width:`abbreviated`,context:`formatting`});case`QQQQQ`:return n.quarter(r,{width:`narrow`,context:`formatting`});default:return n.quarter(r,{width:`wide`,context:`formatting`})}},q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`q`:return String(r);case`qq`:return L(r,2);case`qo`:return n.ordinalNumber(r,{unit:`quarter`});case`qqq`:return n.quarter(r,{width:`abbreviated`,context:`standalone`});case`qqqqq`:return n.quarter(r,{width:`narrow`,context:`standalone`});default:return n.quarter(r,{width:`wide`,context:`standalone`})}},M:function(e,t,n){let r=e.getMonth();switch(t){case`M`:case`MM`:return kn.M(e,t);case`Mo`:return n.ordinalNumber(r+1,{unit:`month`});case`MMM`:return n.month(r,{width:`abbreviated`,context:`formatting`});case`MMMMM`:return n.month(r,{width:`narrow`,context:`formatting`});default:return n.month(r,{width:`wide`,context:`formatting`})}},L:function(e,t,n){let r=e.getMonth();switch(t){case`L`:return String(r+1);case`LL`:return L(r+1,2);case`Lo`:return n.ordinalNumber(r+1,{unit:`month`});case`LLL`:return n.month(r,{width:`abbreviated`,context:`standalone`});case`LLLLL`:return n.month(r,{width:`narrow`,context:`standalone`});default:return n.month(r,{width:`wide`,context:`standalone`})}},w:function(e,t,n,r){let i=On(e,r);return t===`wo`?n.ordinalNumber(i,{unit:`week`}):L(i,t.length)},I:function(e,t,n){let r=Tn(e);return t===`Io`?n.ordinalNumber(r,{unit:`week`}):L(r,t.length)},d:function(e,t,n){return t===`do`?n.ordinalNumber(e.getDate(),{unit:`date`}):kn.d(e,t)},D:function(e,t,n){let r=wn(e);return t===`Do`?n.ordinalNumber(r,{unit:`dayOfYear`}):L(r,t.length)},E:function(e,t,n){let r=e.getDay();switch(t){case`E`:case`EE`:case`EEE`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`EEEEE`:return n.day(r,{width:`narrow`,context:`formatting`});case`EEEEEE`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},e:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`e`:return String(a);case`ee`:return L(a,2);case`eo`:return n.ordinalNumber(a,{unit:`day`});case`eee`:return n.day(i,{width:`abbreviated`,context:`formatting`});case`eeeee`:return n.day(i,{width:`narrow`,context:`formatting`});case`eeeeee`:return n.day(i,{width:`short`,context:`formatting`});default:return n.day(i,{width:`wide`,context:`formatting`})}},c:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`c`:return String(a);case`cc`:return L(a,t.length);case`co`:return n.ordinalNumber(a,{unit:`day`});case`ccc`:return n.day(i,{width:`abbreviated`,context:`standalone`});case`ccccc`:return n.day(i,{width:`narrow`,context:`standalone`});case`cccccc`:return n.day(i,{width:`short`,context:`standalone`});default:return n.day(i,{width:`wide`,context:`standalone`})}},i:function(e,t,n){let r=e.getDay(),i=r===0?7:r;switch(t){case`i`:return String(i);case`ii`:return L(i,t.length);case`io`:return n.ordinalNumber(i,{unit:`day`});case`iii`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`iiiii`:return n.day(r,{width:`narrow`,context:`formatting`});case`iiiiii`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},a:function(e,t,n){let r=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`});case`aaa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`aaaaa`:return n.dayPeriod(r,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(r,{width:`wide`,context:`formatting`})}},b:function(e,t,n){let r=e.getHours(),i;switch(i=r===12?An.noon:r===0?An.midnight:r/12>=1?`pm`:`am`,t){case`b`:case`bb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`bbb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`bbbbb`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},B:function(e,t,n){let r=e.getHours(),i;switch(i=r>=17?An.evening:r>=12?An.afternoon:r>=4?An.morning:An.night,t){case`B`:case`BB`:case`BBB`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`BBBBB`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},h:function(e,t,n){if(t===`ho`){let t=e.getHours()%12;return t===0&&(t=12),n.ordinalNumber(t,{unit:`hour`})}return kn.h(e,t)},H:function(e,t,n){return t===`Ho`?n.ordinalNumber(e.getHours(),{unit:`hour`}):kn.H(e,t)},K:function(e,t,n){let r=e.getHours()%12;return t===`Ko`?n.ordinalNumber(r,{unit:`hour`}):L(r,t.length)},k:function(e,t,n){let r=e.getHours();return r===0&&(r=24),t===`ko`?n.ordinalNumber(r,{unit:`hour`}):L(r,t.length)},m:function(e,t,n){return t===`mo`?n.ordinalNumber(e.getMinutes(),{unit:`minute`}):kn.m(e,t)},s:function(e,t,n){return t===`so`?n.ordinalNumber(e.getSeconds(),{unit:`second`}):kn.s(e,t)},S:function(e,t){return kn.S(e,t)},X:function(e,t,n){let r=e.getTimezoneOffset();if(r===0)return`Z`;switch(t){case`X`:return Nn(r);case`XXXX`:case`XX`:return Pn(r);default:return Pn(r,`:`)}},x:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`x`:return Nn(r);case`xxxx`:case`xx`:return Pn(r);default:return Pn(r,`:`)}},O:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`O`:case`OO`:case`OOO`:return`GMT`+Mn(r,`:`);default:return`GMT`+Pn(r,`:`)}},z:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`z`:case`zz`:case`zzz`:return`GMT`+Mn(r,`:`);default:return`GMT`+Pn(r,`:`)}},t:function(e,t,n){return L(Math.trunc(e/1e3),t.length)},T:function(e,t,n){return L(+e,t.length)}};function Mn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=Math.trunc(r/60),a=r%60;return a===0?n+String(i):n+String(i)+t+L(a,2)}function Nn(e,t){return e%60==0?(e>0?`-`:`+`)+L(Math.abs(e)/60,2):Pn(e,t)}function Pn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=L(Math.trunc(r/60),2),a=L(r%60,2);return n+i+t+a}var Fn=(e,t)=>{switch(e){case`P`:return t.date({width:`short`});case`PP`:return t.date({width:`medium`});case`PPP`:return t.date({width:`long`});default:return t.date({width:`full`})}},In=(e,t)=>{switch(e){case`p`:return t.time({width:`short`});case`pp`:return t.time({width:`medium`});case`ppp`:return t.time({width:`long`});default:return t.time({width:`full`})}},Ln={p:In,P:(e,t)=>{let n=e.match(/(P+)(p+)?/)||[],r=n[1],i=n[2];if(!i)return Fn(e,t);let a;switch(r){case`P`:a=t.dateTime({width:`short`});break;case`PP`:a=t.dateTime({width:`medium`});break;case`PPP`:a=t.dateTime({width:`long`});break;default:a=t.dateTime({width:`full`})}return a.replace(`{{date}}`,Fn(r,t)).replace(`{{time}}`,In(i,t))}},Rn=/^D+$/,zn=/^Y+$/,Bn=[`D`,`DD`,`YY`,`YYYY`];function Vn(e){return Rn.test(e)}function Hn(e){return zn.test(e)}function Un(e,t,n){let r=Wn(e,t,n);if(console.warn(r),Bn.includes(e))throw RangeError(r)}function Wn(e,t,n){let r=e[0]===`Y`?`years`:`days of the month`;return`Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}var Gn=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,Kn=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,qn=/^'([^]*?)'?$/,Jn=/''/g,Yn=/[a-zA-Z]/;function Xn(e,t,n){let r=Gt(),i=n?.locale??r.locale??Cn,a=n?.firstWeekContainsDate??n?.locale?.options?.firstWeekContainsDate??r.firstWeekContainsDate??r.locale?.options?.firstWeekContainsDate??1,o=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0,s=N(e,n?.in);if(!tn(s))throw RangeError(`Invalid time value`);let c=t.match(Kn).map(e=>{let t=e[0];return t===`p`||t===`P`?(0,Ln[t])(e,i.formatLong):e}).join(``).match(Gn).map(e=>{if(e===`''`)return{isToken:!1,value:`'`};let t=e[0];if(t===`'`)return{isToken:!1,value:Zn(e)};if(jn[t])return{isToken:!0,value:e};if(t.match(Yn))throw RangeError("Format string contains an unescaped latin alphabet character `"+t+"`");return{isToken:!1,value:e}});i.localize.preprocessor&&(c=i.localize.preprocessor(s,c));let l={firstWeekContainsDate:a,weekStartsOn:o,locale:i};return c.map(r=>{if(!r.isToken)return r.value;let a=r.value;return(!n?.useAdditionalWeekYearTokens&&Hn(a)||!n?.useAdditionalDayOfYearTokens&&Vn(a))&&Un(a,t,String(e)),(0,jn[a[0]])(s,a,i.localize,l)}).join(``)}function Zn(e){let t=e.match(qn);return t?t[1].replace(Jn,`'`):e}function Qn(e,t,n){let r=Gt(),i=n?.locale??r.locale??Cn,a=P(e,t);if(isNaN(a))throw RangeError(`Invalid time value`);let o=Object.assign({},n,{addSuffix:n?.addSuffix,comparison:a}),[s,c]=Xt(n?.in,...a>0?[t,e]:[e,t]),l=un(c,s),u=(Yt(c)-Yt(s))/1e3,d=Math.round((l-u)/60),f;if(d<2)return n?.includeSeconds?l<5?i.formatDistance(`lessThanXSeconds`,5,o):l<10?i.formatDistance(`lessThanXSeconds`,10,o):l<20?i.formatDistance(`lessThanXSeconds`,20,o):l<40?i.formatDistance(`halfAMinute`,0,o):l<60?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,1,o):d===0?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,d,o);if(d<45)return i.formatDistance(`xMinutes`,d,o);if(d<90)return i.formatDistance(`aboutXHours`,1,o);if(d<1440){let e=Math.round(d/60);return i.formatDistance(`aboutXHours`,e,o)}if(d<2520)return i.formatDistance(`xDays`,1,o);if(d<43200){let e=Math.round(d/Ht);return i.formatDistance(`xDays`,e,o)}if(d<86400)return f=Math.round(d/Vt),i.formatDistance(`aboutXMonths`,f,o);if(f=ln(c,s),f<12){let e=Math.round(d/Vt);return i.formatDistance(`xMonths`,e,o)}{let e=f%12,t=Math.trunc(f/12);return e<3?i.formatDistance(`aboutXYears`,t,o):e<9?i.formatDistance(`overXYears`,t,o):i.formatDistance(`almostXYears`,t+1,o)}}function $n(e,t,n){let[r,i]=Xt(n?.in,e,t),a=Gt(),o=n?.locale??a.locale??Cn,s=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??a.weekStartsOn??a.locale?.options?.weekStartsOn??0,c=Qt(r,i);if(isNaN(c))throw RangeError(`Invalid time value`);let l;return l=c<-6?`other`:c<-1?`lastWeek`:c<0?`yesterday`:c<1?`today`:c<2?`tomorrow`:c<7?`nextWeek`:`other`,Xn(r,o.formatRelative(l,r,i,{locale:o,weekStartsOn:s}),{locale:o,weekStartsOn:s})}var er={code:`en-GB`,formatDistance:pn,formatLong:{date:mn({formats:{full:`EEEE, d MMMM yyyy`,long:`d MMMM yyyy`,medium:`d MMM yyyy`,short:`dd/MM/yyyy`},defaultWidth:`full`}),time:mn({formats:{full:`HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:mn({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},formatRelative:_n,localize:vn,match:Sn,options:{weekStartsOn:1,firstWeekContainsDate:4}},tr={lessThanXSeconds:{one:`mindre enn ett sekund`,other:`mindre enn {{count}} sekunder`},xSeconds:{one:`ett sekund`,other:`{{count}} sekunder`},halfAMinute:`et halvt minutt`,lessThanXMinutes:{one:`mindre enn ett minutt`,other:`mindre enn {{count}} minutter`},xMinutes:{one:`ett minutt`,other:`{{count}} minutter`},aboutXHours:{one:`omtrent en time`,other:`omtrent {{count}} timer`},xHours:{one:`en time`,other:`{{count}} timer`},xDays:{one:`en dag`,other:`{{count}} dager`},aboutXWeeks:{one:`omtrent en uke`,other:`omtrent {{count}} uker`},xWeeks:{one:`en uke`,other:`{{count}} uker`},aboutXMonths:{one:`omtrent en måned`,other:`omtrent {{count}} måneder`},xMonths:{one:`en måned`,other:`{{count}} måneder`},aboutXYears:{one:`omtrent ett år`,other:`omtrent {{count}} år`},xYears:{one:`ett år`,other:`{{count}} år`},overXYears:{one:`over ett år`,other:`over {{count}} år`},almostXYears:{one:`nesten ett år`,other:`nesten {{count}} år`}},nr=(e,t,n)=>{let r,i=tr[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,String(t)),n?.addSuffix?n.comparison&&n.comparison>0?`om `+r:r+` siden`:r},rr={date:mn({formats:{full:`EEEE d. MMMM y`,long:`d. MMMM y`,medium:`d. MMM y`,short:`dd.MM.y`},defaultWidth:`full`}),time:mn({formats:{full:`'kl'. HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:mn({formats:{full:`{{date}} 'kl.' {{time}}`,long:`{{date}} 'kl.' {{time}}`,medium:`{{date}} {{time}}`,short:`{{date}} {{time}}`},defaultWidth:`full`})},ir={lastWeek:`'forrige' eeee 'kl.' p`,yesterday:`'i går kl.' p`,today:`'i dag kl.' p`,tomorrow:`'i morgen kl.' p`,nextWeek:`EEEE 'kl.' p`,other:`P`},ar={code:`nb`,formatDistance:nr,formatLong:rr,formatRelative:(e,t,n,r)=>ir[e],localize:{ordinalNumber:(e,t)=>Number(e)+`.`,era:F({values:{narrow:[`f.Kr.`,`e.Kr.`],abbreviated:[`f.Kr.`,`e.Kr.`],wide:[`før Kristus`,`etter Kristus`]},defaultWidth:`wide`}),quarter:F({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1. kvartal`,`2. kvartal`,`3. kvartal`,`4. kvartal`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:F({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`jan.`,`feb.`,`mars`,`apr.`,`mai`,`juni`,`juli`,`aug.`,`sep.`,`okt.`,`nov.`,`des.`],wide:[`januar`,`februar`,`mars`,`april`,`mai`,`juni`,`juli`,`august`,`september`,`oktober`,`november`,`desember`]},defaultWidth:`wide`}),day:F({values:{narrow:[`S`,`M`,`T`,`O`,`T`,`F`,`L`],short:[`sø`,`ma`,`ti`,`on`,`to`,`fr`,`lø`],abbreviated:[`søn`,`man`,`tir`,`ons`,`tor`,`fre`,`lør`],wide:[`søndag`,`mandag`,`tirsdag`,`onsdag`,`torsdag`,`fredag`,`lørdag`]},defaultWidth:`wide`}),dayPeriod:F({values:{narrow:{am:`a`,pm:`p`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},abbreviated:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morgenen`,afternoon:`på ettermiddagen`,evening:`på kvelden`,night:`på natten`}},defaultWidth:`wide`})},match:{ordinalNumber:xn({matchPattern:/^(\d+)\.?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:I({matchPatterns:{narrow:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,abbreviated:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,wide:/^(før Kristus|før vår tid|etter Kristus|vår tid)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^f/i,/^e/i]},defaultParseWidth:`any`}),quarter:I({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](\.)? kvartal/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:I({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mars?|apr|mai|juni?|juli?|aug|sep|okt|nov|des)\.?/i,wide:/^(januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^mai/i,/^jun/i,/^jul/i,/^aug/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:I({matchPatterns:{narrow:/^[smtofl]/i,short:/^(sø|ma|ti|on|to|fr|lø)/i,abbreviated:/^(søn|man|tir|ons|tor|fre|lør)/i,wide:/^(søndag|mandag|tirsdag|onsdag|torsdag|fredag|lørdag)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^s/i,/^m/i,/^ti/i,/^o/i,/^to/i,/^f/i,/^l/i]},defaultParseWidth:`any`}),dayPeriod:I({matchPatterns:{narrow:/^(midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten)|[ap])/i,any:/^([ap]\.?\s?m\.?|midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a(\.?\s?m\.?)?$/i,pm:/^p(\.?\s?m\.?)?$/i,midnight:/^midn/i,noon:/^midd/i,morning:/morgen/i,afternoon:/ettermiddag/i,evening:/kveld/i,night:/natt/i}},defaultParseWidth:`any`})},options:{weekStartsOn:1,firstWeekContainsDate:4}},or=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sr=`fwc-datetime`,cr={date:`PP`,datetime:`PPpp`,time:`p`,iso:`yyyy-MM-dd'T'HH:mm:ssXXX`},lr={"en-GB":er,enGB:er,"en-US":Cn,enUS:Cn,nb:ar,"nb-NO":ar,no:ar};function ur(e){return e?lr[e]??lr[e.replace(`_`,`-`)]??er:er}function dr(e){if(e==null||e===``)return;let t=e instanceof Date?e:new Date(e);return tn(t)?t:void 0}var fr={fromAttribute(e){return dr(e)},toAttribute(e){let t=dr(e);return t?t.toISOString():null}},pr={fromAttribute(e){if(e)return e in cr?cr[e]:e}},mr=class extends l{constructor(){super(...arguments),this.date=new Date,this.locale=`en-GB`}get resolvedDate(){return dr(this.date)}get formatted(){let e=this.resolvedDate;if(!e)return``;let t=this.format??`datetime`,n=t in cr?cr[t]:t,r=ur(this.locale);try{return Xn(e,n,{locale:r})}catch{return Xn(e,n,{locale:r,useAdditionalWeekYearTokens:!0,useAdditionalDayOfYearTokens:!0})}}createRenderRoot(){return this}render(){let e=this.resolvedDate?.toISOString();return a`<time datetime=${v(e)}>${this.formatted}</time>`}};or([o({reflect:!0,converter:fr})],mr.prototype,`date`,void 0),or([o({type:String,converter:pr})],mr.prototype,`format`,void 0),or([o({type:String})],mr.prototype,`locale`,void 0);function hr(){typeof customElements<`u`&&!customElements.get(`fwc-datetime`)&&customElements.define(sr,mr)}var R=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},gr=`fwc-daterange`,_r={fromAttribute(e){return dr(e)},toAttribute(e){let t=dr(e);return t?t.toISOString():null}},z=class extends l{constructor(){super(...arguments),this.from=new Date,this.variant=`datetime`,this.locale=`en-GB`,this.seconds=!1,this.weekstart=1,this.suffix=!1,this.capitalize=!1}createRenderRoot(){return this}get fromDate(){return dr(this.from)??new Date}get toDate(){return dr(this.to)}formatText(e){return this.capitalize&&e.length>0?e.charAt(0).toUpperCase()+e.slice(1):e}get distance(){return this.formatText(Qn(this.fromDate,this.toDate??new Date,{locale:ur(this.locale),addSuffix:this.suffix,includeSeconds:this.seconds}))}get relative(){return this.formatText($n(this.fromDate,this.toDate??new Date,{locale:ur(this.locale),weekStartsOn:this.weekstart}))}render(){let e=this.format!==void 0&&this.variant===`datetime`?`datetime`:this.variant;if(e===`distance`)return a`<span>${this.distance}</span>`;if(e===`relative`)return a`<span>${this.relative}</span>`;let n=this.toDate;return a`
      <fwc-datetime
        .date=${this.fromDate}
        locale=${this.locale}
        format=${v(this.format)}
      ></fwc-datetime>
      ${n?a`
              <span aria-hidden="true"> – </span>
              <fwc-datetime
                .date=${n}
                locale=${this.locale}
                format=${v(this.format)}
              ></fwc-datetime>
            `:t}
    `}};R([o({converter:_r})],z.prototype,`from`,void 0),R([o({converter:_r})],z.prototype,`to`,void 0),R([o({type:String,reflect:!0})],z.prototype,`variant`,void 0),R([o({type:String})],z.prototype,`format`,void 0),R([o({type:String,reflect:!0})],z.prototype,`locale`,void 0),R([o({type:Boolean})],z.prototype,`seconds`,void 0),R([o({type:Number})],z.prototype,`weekstart`,void 0),R([o({type:Boolean})],z.prototype,`suffix`,void 0),R([o({type:Boolean})],z.prototype,`capitalize`,void 0);function vr(){hr(),typeof customElements<`u`&&!customElements.get(`fwc-daterange`)&&customElements.define(gr,z)}hr(),vr();var yr=f({tagName:sr,elementClass:mr,react:C}),br=f({tagName:gr,elementClass:z,react:C}),B=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},xr=`fwc-dialog`,Sr={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},V=class extends l{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.closable=!0,this.size=`md`,this.hasHeaderSlot=!1,this.hasActionsSlot=!1,this.isSyncingClose=!1,this.handleDocumentKeyDown=e=>{this.open&&e.key===`Escape`&&(e.preventDefault(),this.handleEscapeAttempt())}}static{this.styles=i`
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
  `}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get showClose(){return this.closable}set showClose(e){this.closable=!!e}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.closeNativeDialog()}firstUpdated(){this.syncSlotPresence()}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.openNativeDialog(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.closeNativeDialog()))}show(){this.open=!0}showModal(){this.open=!0}close(e=`api`){this.requestClose(e)}openNativeDialog(){let e=this.dialogEl;if(e&&!e.open){if(typeof e.showModal==`function`)try{e.showModal();return}catch{}e.setAttribute(`open`,``)}}closeNativeDialog(){let e=this.dialogEl;if(e){if(typeof e.close==`function`&&e.open){this.isSyncingClose=!0;try{e.close()}catch{e.removeAttribute(`open`)}finally{this.isSyncingClose=!1}}else e.hasAttribute(`open`)&&e.removeAttribute(`open`)}}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}handleEscapeAttempt(){if(!this.open||!this.dismissible)return;let e=new CustomEvent(`cancel`,{bubbles:!1,composed:!0,cancelable:!0});this.dispatchEvent(e)&&this.requestClose(`escape`)}handleNativeCancel(e){e.preventDefault(),this.handleEscapeAttempt()}handleNativeClose(){!this.isSyncingClose&&this.open&&this.requestClose(`api`)}handleDialogClick(e){this.dismissible&&this.open&&e.target===this.dialogEl&&this.requestClose(`backdrop`)}handleCloseButtonClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.closeNativeDialog();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasHeaderSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="header"]`)),this.hasActionsSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="actions"]`))}handleHeaderSlotChange(e){this.hasHeaderSlot=this.slotHasContent(e.target)}handleActionsSlotChange(e){this.hasActionsSlot=this.slotHasContent(e.target)}render(){let e=this.hasHeaderSlot||!!this.heading||this.closable;return a`
      <dialog
        class="dialog"
        part="dialog"
        aria-modal="true"
        aria-label=${!this.hasHeaderSlot&&this.heading?this.heading:t}
        @cancel=${this.handleNativeCancel}
        @close=${this.handleNativeClose}
        @click=${this.handleDialogClick}
      >
        <div class="surface" part="surface">
          <div class="header" part="header" ?hidden=${!e}>
            <div class="header-content">
              <slot name="header" @slotchange=${this.handleHeaderSlotChange}>
                ${this.heading?a`<h2 class="heading" part="heading">${this.heading}</h2>`:t}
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
                  `:t}
          </div>
          <div class="body" part="body">
            <slot></slot>
          </div>
          <div class="actions" part="actions" ?hidden=${!this.hasActionsSlot}>
            <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          </div>
        </div>
      </dialog>
    `}};B([o({type:Boolean,reflect:!0})],V.prototype,`open`,void 0),B([o({converter:Sr,reflect:!0})],V.prototype,`dismissible`,void 0),B([o({attribute:`is-dismissable`,converter:Sr})],V.prototype,`isDismissable`,null),B([o({converter:Sr,reflect:!0})],V.prototype,`closable`,void 0),B([o({attribute:`show-close`,converter:Sr})],V.prototype,`showClose`,null),B([o({type:String,reflect:!0})],V.prototype,`size`,void 0),B([o({type:String})],V.prototype,`heading`,void 0),B([n()],V.prototype,`hasHeaderSlot`,void 0),B([n()],V.prototype,`hasActionsSlot`,void 0),B([b(`dialog.dialog`)],V.prototype,`dialogEl`,void 0);function Cr(){de(),typeof customElements<`u`&&!customElements.get(`fwc-dialog`)&&customElements.define(xr,V)}Cr();var wr=f({tagName:xr,elementClass:V,react:C,events:{onClose:`close`,onFusionClose:`fusion-close`,onCancel:`cancel`}});function Tr({children:e,...t}){return(0,T.jsx)(`div`,{slot:`header`,...t,children:e})}function Er({children:e,style:t,...n}){return(0,T.jsx)(`h2`,{style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...t},...n,children:e})}function Dr({children:e,scrollable:t,...n}){return(0,T.jsx)(`div`,{...n,children:e})}var Or=Dr;function kr({children:e,style:t,...n}){return(0,T.jsx)(`div`,{slot:`actions`,style:{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:`var(--eds-spacing-horizontal-xs, 8px)`,...t},...n,children:e})}var Ar=Object.assign(wr,{Header:Tr,Title:Er,CustomContent:Dr,Content:Or,Actions:kr}),jr=f({tagName:we,elementClass:xe,react:C});function Mr(e){return e==null?!1:typeof e==`string`?e.trim().length>0:e instanceof Set?e.size>0:Array.isArray(e)?e.length>0:!!e}function Nr(e,t,n,r){let i=e;for(let a of Object.values(t)){if(r?.includes(a.key))continue;let t=n[a.key];t!==void 0&&(i=a.filterFn(i,t,e))}return i}function Pr(e,t){switch(t.type){case`REGISTER_FILTER`:{let{filter:n}=t,r=e.filters[n.key],i=r&&r.title===n.title&&r.filterFn===n.filterFn&&r.initial===n.initial&&r.hasChanged===n.hasChanged,a=Object.hasOwn(e.selections,n.key);if(i&&(a||n.initial===void 0))return e;let o=!a&&n.initial!==void 0?{...e.selections,[n.key]:n.initial}:e.selections;return{filters:i?e.filters:{...e.filters,[n.key]:n},selections:o}}case`UNREGISTER_FILTER`:{if(!Object.hasOwn(e.filters,t.key))return e;let n={...e.filters};return delete n[t.key],{...e,filters:n}}case`SET_SELECTION`:return Object.is(e.selections[t.key],t.value)?e:{...e,selections:{...e.selections,[t.key]:t.value}};case`REMOVE_SELECTION`:{let n=e.selections[t.key];if(n===void 0)return e;if(t.value!==void 0&&n instanceof Set){let r=new Set(n);return r.delete(t.value),{...e,selections:{...e.selections,[t.key]:r}}}let r={...e.selections};return typeof n==`string`?r[t.key]=``:n instanceof Set?r[t.key]=new Set:delete r[t.key],{...e,selections:r}}case`CLEAR_SELECTIONS`:{let t={};for(let[n,r]of Object.entries(e.selections))typeof r==`string`?t[n]=``:r instanceof Set&&(t[n]=new Set);return{...e,selections:t}}default:return e}}var Fr=C.createContext(null);function Ir(){let e=C.useContext(Fr);if(!e)throw Error(`useFilterContext must be used within a <FilterProvider>.`);return e}function Lr({data:e,initialSelection:t,initialFilters:n,children:r}){let[i,a]=C.useReducer(Pr,void 0,()=>({filters:{...n??{}},selections:{...t??{}}})),o=C.useCallback(e=>{a({type:`REGISTER_FILTER`,filter:e})},[]),s=C.useCallback(e=>{a({type:`UNREGISTER_FILTER`,key:e})},[]),c=C.useCallback((e,t)=>{a({type:`SET_SELECTION`,key:e,value:t})},[]),l=C.useCallback((e,t)=>{a({type:`REMOVE_SELECTION`,key:e,value:t})},[]),u=C.useCallback(()=>{a({type:`CLEAR_SELECTIONS`})},[]),d=C.useMemo(()=>Nr(e,i.filters,i.selections),[e,i.filters,i.selections]),f=C.useMemo(()=>({source:e,data:d,filters:i.filters,selections:i.selections,registerFilter:o,unregisterFilter:s,setSelection:c,removeSelection:l,clearSelections:u}),[e,d,i.filters,i.selections,o,s,c,l,u]);return(0,T.jsx)(Fr.Provider,{value:f,children:r})}function Rr(e){let{registerFilter:t,unregisterFilter:n,setSelection:r}=Ir(),{key:i}=e;return C.useLayoutEffect(()=>{t(e)},[t,e]),C.useLayoutEffect(()=>()=>{n(i)},[n,i]),C.useCallback(e=>{r(i,e)},[r,i])}function zr(e){let{source:t,data:n,filters:r,selections:i}=Ir(),a=e?.exclude?.join(`\0`)??``;return C.useMemo(()=>a?Nr(t,r,i,e?.exclude):n,[n,a,r,e?.exclude,i,t])}function Br(e){let{selections:t}=Ir();return t[e]}function Vr(){let{filters:e,selections:t,clearSelections:n}=Ir(),r=C.useMemo(()=>{let n={};for(let r of Object.values(e)){let e=t[r.key];(r.hasChanged?r.hasChanged(e,r.initial):Mr(e))&&(n[r.key]=e)}return n},[e,t]);return{clear:n,hasChanges:Object.keys(r).length>0,changed:r}}function Hr(e,t){if(e&&typeof e==`object`)return t.split(`.`).reduce((e,t)=>{if(e&&typeof e==`object`&&t in e)return e[t]},e)}function Ur(e,t){if(typeof t==`function`){let n=t(e);return n?Array.isArray(n)?n:[n]:[]}let n=Hr(e,t);if(n==null||n===``)return[];if(Array.isArray(n))return n.filter(e=>e!=null&&e!==``).map(e=>({key:String(e),label:String(e)}));let r=String(n);return[{key:r,label:r}]}var Wr=(e,t)=>e.label.localeCompare(t.label);function Gr({filterKey:e,title:t,selector:n=e,enableAll:r=!1,initial:i,filterFn:a,sortFn:o=Wr,hideEmpty:s=!1,className:c,style:l}){let{source:u}=Ir(),d=zr({exclude:C.useMemo(()=>[e],[e])}),f=C.useMemo(()=>a||((e,t)=>!t||t.size===0?e:e.filter(e=>Ur(e,n).some(e=>t.has(e.key)))),[a,n]),p=Rr(C.useMemo(()=>({key:e,title:t??e,initial:i,filterFn:f,hasChanged:e=>!!(e&&e.size>0)}),[e,t,i,f])),m=Br(e),h=C.useMemo(()=>m??new Set,[m]),te=C.useMemo(()=>{let e=new Map;for(let t of u){let r=new Set;for(let i of Ur(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t?t.totalCount+=1:e.set(i.key,{label:i.label??i.key,totalCount:1,count:0})}}for(let t of d){let r=new Set;for(let i of Ur(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t&&(t.count+=1)}}let t=[];for(let[n,r]of e.entries()){let e=r.count===0&&!h.has(n);s&&e||t.push({key:n,label:r.label,count:r.count,totalCount:r.totalCount,inactive:e})}return t.sort(o)},[u,d,n,h,s,o]),g=C.useMemo(()=>te.map(e=>e.key),[te]),ne=g.length>0&&g.every(e=>h.has(e)),re=h.size>0&&!ne,ae=C.useCallback((e,t)=>{let n=new Set(h);t?n.add(e):n.delete(e),p(n)},[h,p]),oe=C.useCallback(e=>{p(e?new Set(g):new Set)},[g,p]);return(0,T.jsxs)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-3xs, 0.25rem)`,minWidth:`180px`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,...l},children:[t&&(0,T.jsx)(`div`,{style:{fontSize:`0.8125rem`,fontWeight:600,letterSpacing:`0.01em`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,paddingBottom:`var(--eds-spacing-vertical-3xs, 0.25rem)`,borderBottom:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`},children:t}),(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2px`,maxHeight:`220px`,overflowY:`auto`,paddingRight:`2px`},children:[r&&(0,T.jsxs)(`div`,{"data-filter-option":`all`,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`},children:[(0,T.jsx)(ee,{label:`Select all`,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,T.jsx)(ie,{name:`${e}-all`,checked:ne,indeterminate:re,reducedTouchTarget:!0,onFusionChange:e=>oe(e.detail.checked)})}),(0,T.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:d.length})]}),te.map(e=>{let t=h.has(e.key);return(0,T.jsxs)(`div`,{"data-filter-option":e.key,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`,opacity:e.inactive?.5:1},children:[(0,T.jsx)(ee,{label:e.label,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,T.jsx)(ie,{name:e.key,value:e.key,checked:t,reducedTouchTarget:!0,onFusionChange:t=>ae(e.key,t.detail.checked)})}),(0,T.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:e.count})]},e.key)})]})]})}function Kr({variant:e=`ghost`,color:t=`primary`,size:n=`sm`,icon:r=`refresh`,disabled:i=!1,className:a,style:o,children:s}){let{clear:c,hasChanges:l}=Vr();return(0,T.jsx)(m,{variant:e,color:t,size:n,icon:r,disabled:i||!l,className:a,style:o,"data-filter-clear":``,onFusionClick:c,children:s??`Clear filters`})}var qr={small:`var(--eds-spacing-horizontal-sm, 0.75rem)`,medium:`var(--eds-spacing-horizontal-md, 1rem)`,large:`var(--eds-spacing-horizontal-lg, 1.5rem)`};function Jr({spacing:e=`medium`,className:t,style:n,children:r,...i}){return(0,T.jsx)(`div`,{...i,className:t,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(190px, 1fr))`,gap:qr[e],alignItems:`start`,...n},children:r})}var Yr=f({tagName:Le,elementClass:Fe,react:C,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}});function Xr(e){return e==null?``:typeof e==`string`||typeof e==`number`||typeof e==`boolean`?String(e):Array.isArray(e)?e.map(Xr).join(` `):typeof e==`object`?Object.values(e).map(Xr).join(` `):``}function Zr(e,t){let n=t.trim().toLowerCase();return n?e.filter(e=>Xr(e).toLowerCase().includes(n)):e}function Qr({filterKey:e,title:t,label:n,placeholder:r=`Search...`,initial:i=``,filterFn:a,disabled:o=!1,variant:s=`outlined`,className:c,style:l}){let u=a??Zr,d=Rr(C.useMemo(()=>({key:e,title:t??n??`Search`,initial:i,filterFn:u,hasChanged:e=>!!(e&&e.trim().length>0)}),[e,t,n,i,u])),f=Br(e)??``;return(0,T.jsx)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,minWidth:`200px`,...l},children:(0,T.jsx)(Yr,{type:`search`,icon:`search`,dense:!0,variant:s,label:n,placeholder:r,disabled:o,value:f,onFusionInput:e=>d(e.detail.value),style:{width:`100%`}})})}function $r(e){if(e==null)return[];if(typeof e==`string`){let t=e.trim();return t?[t]:[]}return e instanceof Set?Array.from(e,e=>String(e)):Array.isArray(e)?e.map(e=>String(e)):[]}function ei({variant:e,color:t,size:n,chips:r,mode:i=`value`,className:a,style:o,...s}){let{filters:c,selections:l,removeSelection:u}=Ir(),d=e??r?.variant??`outlined`,f=t??r?.color??`primary`,p=n??r?.size??`medium`,ee=C.useMemo(()=>{let e=[];for(let t of Object.values(c)){let n=$r(l[t.key]);if(n.length===0)continue;let r=t.title??t.key;if(i===`group`)e.push({id:t.key,filterKey:t.key,filterTitle:r,label:`${r} (${n.length})`});else for(let i of n)e.push({id:`${t.key}:${i}`,filterKey:t.key,filterTitle:r,value:typeof l[t.key]==`string`?void 0:i,label:`${r}: ${i}`})}return e},[c,l,i]);return ee.length===0?null:(0,T.jsx)(`div`,{...s,className:a,"data-filter-selection-chips":``,style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,...o},children:ee.map(e=>(0,T.jsx)(ne,{value:e.id,removable:!0,variant:d,color:f,size:p,onFusionRemove:()=>u(e.filterKey,e.value),children:e.label},e.id))})}function ti({showBar:e=!0,showSelector:t=!1,showFilters:n=!0,showSelection:r=!0,selectedFilters:i,searchKey:a=`search`,searchPlaceholder:o=`Search...`,searchFn:s,className:c,style:l,children:u,...d}){let[f,p]=C.useState(n),[h,te]=C.useState(!1);C.useEffect(()=>{p(n)},[n]);let g=C.useMemo(()=>{let e=[];return C.Children.forEach(u,t=>{C.isValidElement(t)&&t.props.filterKey&&e.push({key:t.props.filterKey,title:t.props.title??t.props.filterKey,element:t})}),e},[u]),[ne,re]=C.useState(()=>new Set(i??g.map(e=>e.key)));C.useEffect(()=>{re(i?new Set(i):e=>{let t=new Set(e),n=!1;for(let e of g)t.has(e.key)||(t.add(e.key),n=!0);return n?t:e})},[g,i]);let ae=C.useCallback((e,t)=>{re(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r})},[]),oe=C.useMemo(()=>g.filter(e=>ne.has(e.key)).map(e=>e.element),[g,ne]),se=r===!0||r===`collapsed`&&!f;return(0,T.jsxs)(`div`,{...d,className:c,"data-filter-panel":``,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-sm, 0.75rem)`,padding:`var(--eds-spacing-inset-md-vertical-squared, 1rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.5rem)`,border:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`,backgroundColor:`var(--eds-color-bg-neutral-surface, #ffffff)`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,boxSizing:`border-box`,...l},children:[e&&(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-sm, 0.75rem)`},children:[(0,T.jsx)(Qr,{filterKey:a,title:`Search`,placeholder:o,filterFn:s,style:{flex:`1 1 220px`,maxWidth:`340px`}}),(0,T.jsxs)(`div`,{style:{marginLeft:`auto`,display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`},children:[(0,T.jsx)(Kr,{}),t&&g.length>0&&(0,T.jsxs)(Ge,{placement:`bottom-end`,show:h,onClose:()=>te(!1),children:[(0,T.jsx)(m,{variant:`outlined`,size:`sm`,icon:`filter_alt`,onFusionClick:()=>te(e=>!e),children:`Facets`}),(0,T.jsx)(`div`,{slot:`popover`,style:{display:`flex`,flexDirection:`column`,gap:`4px`,minWidth:`170px`},children:g.map(e=>(0,T.jsx)(ee,{label:e.title,nowrap:!0,children:(0,T.jsx)(ie,{checked:ne.has(e.key),reducedTouchTarget:!0,onFusionChange:t=>ae(e.key,t.detail.checked)})},e.key))})]}),g.length>0&&(0,T.jsx)(m,{variant:`outlined`,size:`sm`,icon:f?`chevron_up`:`chevron_down`,trailingIcon:!0,"data-filter-toggle":``,onFusionClick:()=>p(e=>!e),children:f?`Hide filters`:`Show filters`})]})]}),se&&(0,T.jsx)(ei,{}),g.length>0&&(0,T.jsxs)(`div`,{"data-filter-facets":``,"data-open":f?`true`:`false`,style:{display:f?`flex`:`none`,flexDirection:`column`,gap:`0.75rem`},children:[e&&(0,T.jsx)(jr,{color:`subtle`,spacing:`small`}),(0,T.jsx)(`div`,{style:{padding:`var(--eds-spacing-inset-sm-vertical-squared, 0.75rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.25rem)`,backgroundColor:`var(--eds-color-bg-neutral-canvas, #f7f7f7)`},children:(0,T.jsx)(Jr,{children:oe})})]})]})}var H=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ni=`fwc-icon-button-toggle`,U=class extends l{constructor(){super(...arguments),this.on=!1,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.ariaLabel=null}static{this.styles=i`
    :host {
      display: inline-flex;
      vertical-align: middle;
      --_size: 2.5rem;
      --_icon-size: 1.5rem;
      --_color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
    }

    :host([size='x-small']) {
      --_size: 1.5rem;
      --_icon-size: 1rem;
    }

    :host([size='small']) {
      --_size: 2rem;
      --_icon-size: 1.125rem;
    }

    :host([size='medium']) {
      --_size: 2.5rem;
      --_icon-size: 1.5rem;
    }

    :host([size='large']) {
      --_size: 3rem;
      --_icon-size: 1.75rem;
    }

    :host([size='x-large']) {
      --_size: 3.5rem;
      --_icon-size: 2.25rem;
    }

    :host([data-active-color='secondary']),
    :host([data-active-color='neutral']) {
      --_color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --_bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #dcdcdc);
      --_bg-active: var(--eds-color-bg-neutral-fill-muted-active, #bebebe);
    }

    :host([data-active-color='success']) {
      --_color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
      --_bg-hover: var(--eds-color-bg-success-fill-muted-hover, #c1e7c1);
      --_bg-active: var(--eds-color-bg-success-fill-muted-active, #a1d8a1);
    }

    :host([data-active-color='danger']) {
      --_color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --_bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffc1c1);
      --_bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffa3a3);
    }

    :host([data-active-color='warning']) {
      --_color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
      --_bg-hover: var(--eds-color-bg-warning-fill-muted-hover, #ffe7d6);
      --_bg-active: var(--eds-color-bg-warning-fill-muted-active, #ffd2b3);
    }

    :host([data-active-color='disabled']) {
      --_color: var(--eds-color-text-disabled, #bebebe);
      --_bg-hover: transparent;
      --_bg-active: transparent;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: var(--_size);
      height: var(--_size);
      padding: 0;
      border: 0;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      background-color: transparent;
      color: var(--_color);
      cursor: pointer;
      transition: background-color 120ms ease;
    }

    :host([rounded]) button {
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid currentColor;
    }

    button:hover:not(:disabled) {
      background-color: var(--_bg-hover);
    }

    button:active:not(:disabled) {
      background-color: var(--_bg-active);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    button:disabled {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled, #bebebe);
    }

    fwc-icon {
      --fusion-icon-size: var(--_icon-size);
      width: var(--_icon-size);
      height: var(--_icon-size);
    }

    ::slotted(svg),
    ::slotted(img) {
      width: var(--_icon-size);
      height: var(--_icon-size);
      fill: currentColor;
      object-fit: contain;
      display: block;
    }
  `}static get observedAttributes(){return[...super.observedAttributes,`onicon`,`officon`,`oncolor`,`offcolor`]}attributeChangedCallback(e,t,n){e===`onicon`?this.onIcon=n??void 0:e===`officon`?this.offIcon=n??void 0:e===`oncolor`?this.onColor=n??void 0:e===`offcolor`&&(this.offColor=n??void 0),super.attributeChangedCallback(e,t,n)}willUpdate(){let e=this.color??`primary`,t=this.on?this.onColor??e:this.offColor??e;this.dataset.activeColor=t}handleClick(){if(this.disabled)return;this.on=!this.on;let e={isOn:this.on};this.dispatchEvent(new CustomEvent(`change`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`icon-button-toggle-change`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.on?this.onIcon:this.offIcon,n=this.on?this.ariaLabelOn??this.ariaLabel:this.ariaLabelOff??this.ariaLabel;return a`
      <button
        part="button"
        type="button"
        ?disabled=${this.disabled}
        aria-pressed=${String(this.on)}
        aria-label=${v(n??void 0)}
        @click=${this.handleClick}
      >
        ${this.on?a`<slot name="onIcon">${e?a`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`:a`<slot name="offIcon">${e?a`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`}
      </button>
    `}};H([o({type:Boolean,reflect:!0})],U.prototype,`on`,void 0),H([o({type:String,attribute:`on-icon`})],U.prototype,`onIcon`,void 0),H([o({type:String,attribute:`off-icon`})],U.prototype,`offIcon`,void 0),H([o({type:String,reflect:!0})],U.prototype,`color`,void 0),H([o({type:String,attribute:`on-color`})],U.prototype,`onColor`,void 0),H([o({type:String,attribute:`off-color`})],U.prototype,`offColor`,void 0),H([o({type:String,reflect:!0})],U.prototype,`size`,void 0),H([o({type:Boolean,reflect:!0})],U.prototype,`rounded`,void 0),H([o({type:Boolean,reflect:!0})],U.prototype,`disabled`,void 0),H([o({type:String,attribute:`aria-label`})],U.prototype,`ariaLabel`,void 0),H([o({type:String,attribute:`aria-label-on`})],U.prototype,`ariaLabelOn`,void 0),H([o({type:String,attribute:`aria-label-off`})],U.prototype,`ariaLabelOff`,void 0);function ri(){u(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button-toggle`)&&customElements.define(ni,U)}de(),ri();var ii=f({tagName:he,elementClass:ce,react:C,events:{onFusionClick:`fusion-click`}}),ai=f({tagName:ni,elementClass:U,react:C,events:{onChange:`change`}}),oi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},si=`fwc-intersection`,ci=e=>{if(!e)return;let t=e.split(`,`).map(e=>Number.parseFloat(e.trim())).filter(e=>!Number.isNaN(e));if(t.length!==0)return t.length===1?t[0]:t},li=class extends l{constructor(){super(...arguments),this.disabled=!1,this.once=!1}get intersected(){return this.hasAttribute(`intersected`)}get options(){return{rootMargin:this.margin,threshold:this.threshold}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.disabled||this.attachObserver()}disconnectedCallback(){super.disconnectedCallback(),this.detachObserver()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`disabled`,`margin`,`threshold`].includes(e)&&t!==n&&(this.disabled?this.detachObserver():this.isConnected&&this.attachObserver())}attachObserver(){this.detachObserver(),typeof IntersectionObserver<`u`&&(this.observer=new IntersectionObserver(e=>{let t=e[0];if(!t)return;t.isIntersecting?(this.setAttribute(`intersected`,``),this.once&&this.detachObserver()):this.removeAttribute(`intersected`);let n={entry:t,intersected:t.isIntersecting};this.dispatchEvent(new CustomEvent(`intersect`,{detail:n,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-intersect`,{detail:n,bubbles:!0,composed:!0}))},this.options),this.observer.observe(this))}detachObserver(){this.observer?.disconnect(),this.observer=void 0}};oi([o({type:Boolean,reflect:!0})],li.prototype,`disabled`,void 0),oi([o({type:Boolean,reflect:!0})],li.prototype,`once`,void 0),oi([o({type:String})],li.prototype,`margin`,void 0),oi([o({converter:{fromAttribute:ci}})],li.prototype,`threshold`,void 0);function ui(){typeof customElements<`u`&&!customElements.get(`fwc-intersection`)&&customElements.define(si,li)}ui();var di=f({tagName:si,elementClass:li,react:C,events:{onIntersect:`intersect`}}),fi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},pi=`fwc-layout`,mi=class extends l{constructor(){super(...arguments),this.sidebar=!1}static{this.styles=i`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      font-family: inherit;
    }

    .layout {
      display: grid;
      grid-template-columns: 1fr;
      grid-template-rows: 1fr;
      height: 100%;
    }

    .layout.with-sidebar {
      grid-template-columns: min-content 1fr;
    }

    .sidebar {
      height: 100%;
      box-sizing: border-box;
    }

    .content {
      height: 100%;
      min-width: 0;
      box-sizing: border-box;
    }

    slot[name='content']::slotted(*),
    slot[name='sidebar']::slotted(*) {
      height: 100%;
    }
  `}render(){return a`
      <div class="layout ${this.sidebar?`with-sidebar`:``}" part="layout">
        ${this.sidebar?a`<aside class="sidebar" part="sidebar"><slot name="sidebar"></slot></aside>`:t}
        <div class="content" part="content">
          <slot name="content"></slot>
          <slot></slot>
        </div>
      </div>
    `}};fi([o({type:Boolean,reflect:!0})],mi.prototype,`sidebar`,void 0);function W(){typeof customElements<`u`&&!customElements.get(`fwc-layout`)&&customElements.define(pi,mi)}W();var hi=f({tagName:pi,elementClass:mi,react:C}),gi=f({tagName:Re,elementClass:Ae,react:C,events:{onAction:`action`,onSelected:`selected`}}),_i=f({tagName:ke,elementClass:Be,react:C}),vi=f({tagName:ze,elementClass:Ve,react:C}),yi=f({tagName:Ie,elementClass:Pe,react:C});De();var bi=f({tagName:ye,elementClass:Se,react:C,events:{onAction:`action`,onOpened:`opened`,onClosed:`closed`}}),xi=`fwc-page`,Si=class extends l{static{this.styles=i`
    :host {
      display: block;
      height: 100%;
      width: 100%;
      font-family: inherit;
    }

    .page {
      display: grid;
      grid-template-areas:
        'header'
        'main'
        'footer';
      grid-template-rows: auto 1fr auto;
      grid-template-columns: 1fr;
      height: 100%;
    }

    slot[name='header'] {
      grid-area: header;
    }

    main {
      grid-area: main;
      min-width: 0;
      overflow: hidden;
      overflow-y: auto;
    }

    slot[name='main']::slotted(:first-child) {
      min-height: 100%;
    }

    slot[name='footer'] {
      grid-area: footer;
    }
  `}render(){return a`
      <section class="page" part="page">
        <slot name="header"></slot>
        <main part="main">
          <slot name="main"></slot>
          <slot></slot>
        </main>
        <slot name="footer"></slot>
      </section>
    `}};function Ci(){typeof customElements<`u`&&!customElements.get(`fwc-page`)&&customElements.define(xi,Si)}var wi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ti=`fwc-page-header`,Ei=class extends l{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=i`
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 10;
      background-color: var(--eds-color-bg-neutral-surface);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle);
      color: var(--eds-color-text-neutral-strong);
      font-family: inherit;
    }

    header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      grid-template-areas:
        'breadcrumbs actions'
        'title actions'
        'toolbar toolbar';
      align-items: center;
      gap: var(--eds-spacing-vertical-2xs) var(--eds-spacing-horizontal-md);
      padding: var(--eds-spacing-vertical-md) var(--eds-spacing-horizontal-md);
      transition: padding 150ms ease;
    }

    header.collapsed {
      padding: var(--eds-spacing-vertical-xs) var(--eds-spacing-horizontal-md);
    }

    .breadcrumbs {
      grid-area: breadcrumbs;
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    .title {
      grid-area: title;
      font-size: 1.25rem;
      font-weight: 600;
      line-height: 1.3;
    }

    header.collapsed .title {
      font-size: 1rem;
    }

    .actions {
      grid-area: actions;
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
    }

    .toolbar {
      grid-area: toolbar;
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm);
    }
  `}render(){return a`
      <header class=${this.collapsed?`collapsed`:`expanded`} part="header">
        <div class="breadcrumbs"><slot name="breadcrumbs"></slot></div>
        <div class="title"><slot name="title"></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
        <div class="toolbar"><slot name="toolbar"></slot></div>
      </header>
    `}};wi([o({type:Boolean,reflect:!0})],Ei.prototype,`collapsed`,void 0);function Di(){typeof customElements<`u`&&!customElements.get(`fwc-page-header`)&&customElements.define(Ti,Ei)}Ci(),Di();var Oi=f({tagName:xi,elementClass:Si,react:C}),ki=f({tagName:Ti,elementClass:Ei,react:C}),Ai=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ji=`fwc-picture`,G=class extends l{constructor(){super(...arguments),this.src=``,this.alt=``,this.position=`center`,this.cover=!1,this.lazy=!1,this.hasLoaded=!1,this.hasError=!1}static{this.styles=i`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      background-color: var(--eds-color-bg-neutral-fill-muted-default);
      border-radius: var(--eds-spacing-border-radius-rounded);
    }

    picture,
    img {
      display: block;
      width: 100%;
      height: 100%;
    }

    img {
      object-fit: contain;
      object-position: center;
      transition: opacity 150ms ease;
    }

    :host([cover]) img {
      object-fit: cover;
    }

    .fallback {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--eds-color-text-neutral-subtle);
    }
  `}get loaded(){return this.hasLoaded}willUpdate(e){e.has(`src`)&&(this.hasLoaded=!1,this.hasError=!1,this.removeAttribute(`loaded`))}handleLoad(e){let t=e.target;this.width=t.naturalWidth,this.height=t.naturalHeight,this.hasLoaded=!0,this.hasError=!1,this.setAttribute(`loaded`,``),this.dispatchEvent(new CustomEvent(`loaded`,{detail:{src:this.src,width:this.width,height:this.height},bubbles:!0,composed:!0}))}handleError(){this.hasLoaded=!1,this.hasError=!0,this.removeAttribute(`loaded`),this.dispatchEvent(new CustomEvent(`error`,{detail:{src:this.src},bubbles:!0,composed:!0}))}render(){return a`
      ${this.src&&!this.hasError?a`
              <picture part="picture">
                <img
                  part="img"
                  src=${this.src}
                  alt=${this.alt}
                  loading=${this.lazy?`lazy`:`eager`}
                  style="object-position: ${this.position};"
                  @load=${this.handleLoad}
                  @error=${this.handleError}
                />
              </picture>
            `:t}
      ${this.hasLoaded?t:a`<div class="fallback" part="fallback"><slot></slot></div>`}
    `}};Ai([o({type:String})],G.prototype,`src`,void 0),Ai([o({type:String})],G.prototype,`alt`,void 0),Ai([o({type:String,reflect:!0})],G.prototype,`position`,void 0),Ai([o({type:Boolean,reflect:!0})],G.prototype,`cover`,void 0),Ai([o({type:Boolean,reflect:!0})],G.prototype,`lazy`,void 0),Ai([n()],G.prototype,`hasLoaded`,void 0),Ai([n()],G.prototype,`hasError`,void 0),Ai([n()],G.prototype,`width`,void 0),Ai([n()],G.prototype,`height`,void 0);function Mi(){typeof customElements<`u`&&!customElements.get(`fwc-picture`)&&customElements.define(ji,G)}Mi();var Ni=f({tagName:ji,elementClass:G,react:C});Oe();var Pi=f({tagName:Ne,elementClass:Me,react:C,events:{onFusionChange:`fusion-change`}}),K=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Fi=`fwc-ripple`,q=class extends l{constructor(){super(...arguments),this.primary=!1,this.accent=!1,this.unbounded=!1,this.activated=!1,this.selected=!1,this.disabled=!1}static{this.styles=i`
    :host {
      position: absolute;
      inset: 0;
      display: block;
      border-radius: inherit;
      overflow: hidden;
      pointer-events: none;
    }

    :host([unbounded]) {
      overflow: visible;
    }

    .surface {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background-color: var(--fusion-ripple-color, var(--eds-color-bg-neutral-fill-muted-hover));
      opacity: 0;
      transition: opacity 120ms ease;
    }

    :host([primary]) .surface {
      background-color: var(--fusion-ripple-color, var(--eds-color-bg-accent-fill-muted-hover));
    }

    :host([accent]) .surface {
      background-color: var(--fusion-ripple-color, var(--eds-color-bg-info-fill-muted-hover));
    }

    :host([activated]) .surface,
    :host([selected]) .surface {
      opacity: var(--fusion-ripple-active-opacity, 0.2);
    }

    :host([disabled]) .surface {
      opacity: 0;
    }

    .wave {
      position: absolute;
      border-radius: 50%;
      transform: scale(0);
      background-color: var(--fusion-ripple-color, var(--eds-color-bg-accent-fill-emphasis-default, #206f77));
      opacity: 0.25;
      pointer-events: none;
      animation: fusion-ripple-expand 360ms ease-out forwards;
    }

    @keyframes fusion-ripple-expand {
      to {
        transform: scale(2.4);
        opacity: 0;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .wave {
        animation: none;
        opacity: 0;
      }
    }
  `}trigger(e,t){if(this.disabled)return;let n=this.shadowRoot?.querySelector(`.surface`);if(!n)return;let r=this.getBoundingClientRect(),i=Math.max(r.width,r.height,24),a=document.createElement(`span`);a.className=`wave`,a.style.width=`${i}px`,a.style.height=`${i}px`;let o=(e??r.width/2)-i/2,s=(t??r.height/2)-i/2;a.style.left=`${o}px`,a.style.top=`${s}px`,n.append(a),a.addEventListener(`animationend`,()=>a.remove(),{once:!0})}render(){return a`<span class="surface" part="surface" aria-hidden="true"></span>`}};K([o({type:Boolean,reflect:!0})],q.prototype,`primary`,void 0),K([o({type:Boolean,reflect:!0})],q.prototype,`accent`,void 0),K([o({type:Boolean,reflect:!0})],q.prototype,`unbounded`,void 0),K([o({type:Boolean,reflect:!0})],q.prototype,`activated`,void 0),K([o({type:Boolean,reflect:!0})],q.prototype,`selected`,void 0),K([o({type:Boolean,reflect:!0})],q.prototype,`disabled`,void 0);function Ii(){typeof customElements<`u`&&!customElements.get(`fwc-ripple`)&&customElements.define(Fi,q)}Ii();var Li=f({tagName:Fi,elementClass:q,react:C}),Ri=f({tagName:Ce,elementClass:Te,react:C,events:{onSelected:`selected`,onChange:`change`}}),J=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},zi=`fwc-side-sheet`,Bi=480,Vi=24,Hi={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},Y=class extends l{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.animated=!0,this.modal=!0,this.minWidth=Bi,this.enableFullscreen=!1,this.panelWidth=Bi,this.resizing=!1,this.fullscreen=!1,this.hasTitleSlot=!1,this.hasSubtitleSlot=!1,this.hasIndicatorSlot=!1,this.dragStartX=0,this.dragStartWidth=Bi,this.handleDocumentKeyDown=e=>{this.open&&this.dismissible&&e.key===`Escape`&&(e.preventDefault(),this.requestClose(`escape`))},this.handleFullscreenChange=()=>{typeof document<`u`&&(!document.fullscreenElement&&this.fullscreen&&this.panelEl?this.fullscreen=!1:document.fullscreenElement===this.panelEl&&(this.fullscreen=!0))},this.handleWindowPointerMove=e=>{if(!this.resizing)return;let t=this.dragStartX-e.clientX;this.panelWidth=this.clampWidth(this.dragStartWidth+t)},this.handleWindowPointerUp=()=>{this.stopPointerResize(!0)}}static{this.styles=i`
    :host {
      display: contents;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }

    .scrim {
      position: fixed;
      inset: 0;
      z-index: var(--fwc-side-sheet-z-index, 1100);
      background: var(--fwc-side-sheet-backdrop, rgba(0, 0, 0, 0.48));
    }

    .scrim.animated {
      animation: fwc-scrim-in 220ms ease forwards;
    }

    .panel {
      position: fixed;
      right: 0;
      top: var(--fwc-side-sheet-top, var(--custom-header-height, var(--header-height, 0px)));
      height: var(
        --fwc-side-sheet-height,
        var(
          --custom-side-sheet-height,
          calc(
            100vh -
              var(--fwc-side-sheet-top, var(--custom-header-height, var(--header-height, 0px)))
          )
        )
      );
      max-width: 100vw;
      z-index: calc(var(--fwc-side-sheet-z-index, 1100) + 1);
      display: flex;
      flex-direction: column;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      border-left: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      box-shadow: var(
        --eds-elevation-high,
        -4px 0 16px rgba(0, 0, 0, 0.16),
        -2px 0 6px rgba(0, 0, 0, 0.1)
      );
      box-sizing: border-box;
      overflow: hidden;
    }

    .panel.animated {
      animation: fwc-sheet-in 260ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }

    .panel.resizing {
      user-select: none;
    }

    .panel.fullscreen {
      top: 0;
      height: 100vh;
      width: 100vw !important;
      border-left: 0;
    }

    .resize-handle {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 14px;
      cursor: ew-resize;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 20;
      touch-action: none;
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
      background: transparent;
      border: 0;
      padding: 0;
      transition: background-color 120ms ease, color 120ms ease;
    }

    .resize-handle:hover,
    .resize-handle:focus-visible,
    .panel.resizing .resize-handle {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, rgba(0, 0, 0, 0.04));
    }

    .resize-handle:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -2px;
    }

    .panel.fullscreen .resize-handle {
      display: none;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      min-height: var(--fwc-side-sheet-header-height, var(--side-sheet-header-height, 3rem));
      padding: var(--fwc-side-sheet-header-padding, var(--side-sheet-header-padding, 1rem));
      padding-inline-start: calc(
        var(--fwc-side-sheet-header-padding, var(--side-sheet-header-padding, 1rem)) + 6px
      );
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
      z-index: 10;
    }

    .header-floating {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs, 4px);
      z-index: 15;
    }

    .header-leading {
      display: flex;
      align-items: center;
      min-width: 0;
      flex: 1 1 auto;
    }

    .header-leading[hidden] {
      display: none;
    }

    .indicator {
      width: 8px;
      height: 3rem;
      margin-inline-end: var(--eds-spacing-horizontal-md, 1rem);
      border-radius: 2px;
      flex-shrink: 0;
    }

    .titles {
      display: flex;
      flex-direction: column;
      min-width: 0;
      gap: 2px;
    }

    .title {
      margin: 0;
      font-size: 1.25rem;
      font-weight: 500;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .subtitle {
      margin: 0;
      font-size: 0.75rem;
      line-height: 1.4;
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .header-controls {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs, 4px);
      flex-shrink: 0;
    }

    .content {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: var(--fwc-side-sheet-content-padding, var(--side-sheet-content-padding, 1rem));
      padding-inline-start: calc(
        var(--fwc-side-sheet-content-padding, var(--side-sheet-content-padding, 1rem)) + 6px
      );
      box-sizing: border-box;
    }

    @keyframes fwc-scrim-in {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }

    @keyframes fwc-sheet-in {
      from {
        transform: translateX(100%);
      }
      to {
        transform: translateX(0);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .scrim.animated,
      .panel.animated {
        animation: none;
      }
    }
  `}get isOpen(){return this.open}set isOpen(e){this.open=!!e}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get currentWidth(){return this.clampWidth(this.panelWidth)}get isFullscreen(){return this.fullscreen}connectedCallback(){super.connectedCallback(),this.panelWidth=this.resolveInitialWidth(),typeof document<`u`&&document.addEventListener(`fullscreenchange`,this.handleFullscreenChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.stopPointerResize(!1),typeof document<`u`&&document.removeEventListener(`fullscreenchange`,this.handleFullscreenChange)}willUpdate(e){if(e.has(`width`)||e.has(`minWidth`)||e.has(`maxWidth`)){let t=e.has(`width`)&&this.width!==void 0?this.width:Math.max(this.panelWidth,this.getMinWidth());this.panelWidth=this.clampWidth(t)}}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen()))}show(){this.open=!0}close(e=`api`){this.requestClose(e)}toggleFullscreen(){this.fullscreen?this.exitFullscreen():this.enterFullscreen()}getMinWidth(){return Number.isFinite(this.minWidth)&&this.minWidth>0?this.minWidth:Bi}getMaxWidth(){let e=typeof window<`u`&&Number.isFinite(window.innerWidth)&&window.innerWidth>0?window.innerWidth:1/0,t=this.maxWidth!==void 0&&Number.isFinite(this.maxWidth)&&this.maxWidth>0?this.maxWidth:1/0;return Math.max(this.getMinWidth(),Math.min(e,t))}clampWidth(e){let t=this.getMinWidth(),n=this.getMaxWidth();return Math.round(Math.min(n,Math.max(t,e)))}resolveInitialWidth(){let e=this.width!==void 0&&Number.isFinite(this.width)?this.width:this.getMinWidth();return this.clampWidth(e)}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}enterFullscreen(){this.fullscreen=!0,this.panelEl&&typeof this.panelEl.requestFullscreen==`function`&&Promise.resolve(this.panelEl.requestFullscreen()).catch(()=>{})}exitFullscreen(){this.fullscreen=!1,typeof document<`u`&&document.fullscreenElement&&typeof document.exitFullscreen==`function`&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}handleScrimClick(){this.modal&&this.dismissible&&this.requestClose(`backdrop`)}handleCloseClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}handleResizePointerDown(e){if(e.button!==0&&e.pointerType===`mouse`)return;e.preventDefault(),e.stopPropagation(),this.dragStartX=e.clientX,this.dragStartWidth=this.currentWidth,this.resizing=!0,this.activePointerId=e.pointerId;let t=e.currentTarget;if(this.dragHandleEl=t??void 0,t&&typeof t.setPointerCapture==`function`)try{t.setPointerCapture(e.pointerId)}catch{}window.addEventListener(`pointermove`,this.handleWindowPointerMove),window.addEventListener(`pointerup`,this.handleWindowPointerUp),window.addEventListener(`pointercancel`,this.handleWindowPointerUp)}stopPointerResize(e){if(this.resizing){if(window.removeEventListener(`pointermove`,this.handleWindowPointerMove),window.removeEventListener(`pointerup`,this.handleWindowPointerUp),window.removeEventListener(`pointercancel`,this.handleWindowPointerUp),this.dragHandleEl&&this.activePointerId!==void 0&&typeof this.dragHandleEl.releasePointerCapture==`function`)try{this.dragHandleEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragHandleEl=void 0,this.resizing=!1,e&&this.emitResize()}}handleResizeKeyDown(e){if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let t=e.key===`ArrowLeft`?Vi:-24,n=this.clampWidth(this.currentWidth+t);n!==this.panelWidth&&(this.panelWidth=n,this.emitResize())}emitResize(){let e={width:this.currentWidth};this.dispatchEvent(new CustomEvent(`resize`,{detail:e,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-resize`,{detail:e,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasTitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="title"]`)),this.hasSubtitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="subtitle"]`)),this.hasIndicatorSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="indicator"]`))}handleTitleSlotChange(e){this.hasTitleSlot=this.slotHasContent(e.target)}handleSubtitleSlotChange(e){this.hasSubtitleSlot=this.slotHasContent(e.target)}handleIndicatorSlotChange(e){this.hasIndicatorSlot=this.slotHasContent(e.target)}renderControls(){return a`
      <slot name="actions"></slot>
      ${this.enableFullscreen?a`
              <fwc-icon-button
                part="fullscreen-button"
                icon=${this.fullscreen?`fullscreen_exit`:`fullscreen`}
                size="small"
                color="neutral"
                label=${this.fullscreen?`Exit full screen`:`Full screen`}
                @click=${this.toggleFullscreen}
              ></fwc-icon-button>
            `:t}
      <fwc-icon-button
        part="close-button"
        icon="close"
        size="small"
        color="neutral"
        label="Close side sheet"
        @click=${this.handleCloseClick}
      ></fwc-icon-button>
    `}render(){if(!this.open)return t;let e=this.hasTitleSlot||this.hasSubtitleSlot||this.hasIndicatorSlot||!!this.heading||!!this.subHeading||!!this.indicatorColor,n=[`panel`,this.animated?`animated`:``,this.resizing?`resizing`:``,this.fullscreen?`fullscreen`:``].filter(Boolean).join(` `),r=this.fullscreen?{}:{width:`${this.currentWidth}px`};return a`
      ${this.modal?a`
              <div
                class="scrim ${this.animated?`animated`:``}"
                part="scrim"
                @click=${this.handleScrimClick}
              ></div>
            `:t}
      <aside
        class=${n}
        part="panel"
        role="dialog"
        aria-modal=${this.modal?`true`:`false`}
        aria-label=${!this.hasTitleSlot&&this.heading?this.heading:t}
        style=${be(r)}
      >
        <div
          class="resize-handle"
          part="resize-handle"
          role="separator"
          tabindex="0"
          aria-orientation="vertical"
          aria-label="Resize side sheet"
          aria-valuemin=${this.getMinWidth()}
          aria-valuemax=${Number.isFinite(this.getMaxWidth())?this.getMaxWidth():t}
          aria-valuenow=${this.currentWidth}
          @pointerdown=${this.handleResizePointerDown}
          @keydown=${this.handleResizeKeyDown}
        >
          <svg
            width="14"
            height="25"
            viewBox="0 0 14 25"
            fill="none"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="4"
              y="4"
              width="2"
              height="17"
              rx="1"
              fill="currentColor"
            />
            <rect
              x="8"
              y="4"
              width="2"
              height="17"
              rx="1"
              fill="currentColor"
            />
          </svg>
        </div>

        <header class=${e?`header`:`header-floating`} part="header">
          <div class="header-leading" ?hidden=${!e}>
            <slot name="indicator" @slotchange=${this.handleIndicatorSlotChange}>
              ${this.indicatorColor?a`
                      <span
                        class="indicator"
                        part="indicator"
                        style=${be({backgroundColor:this.indicatorColor})}
                      ></span>
                    `:t}
            </slot>
            <div class="titles">
              <slot name="title" @slotchange=${this.handleTitleSlotChange}>
                ${this.heading?a`<h2 class="title" part="title">${this.heading}</h2>`:t}
              </slot>
              <slot name="subtitle" @slotchange=${this.handleSubtitleSlotChange}>
                ${this.subHeading?a`<p class="subtitle" part="subtitle">${this.subHeading}</p>`:t}
              </slot>
            </div>
          </div>
          <div class="header-controls" part="controls">${this.renderControls()}</div>
        </header>

        <div class="content" part="content">
          <slot></slot>
        </div>
      </aside>
    `}};J([o({type:Boolean,reflect:!0})],Y.prototype,`open`,void 0),J([o({attribute:`is-open`,converter:Hi})],Y.prototype,`isOpen`,null),J([o({converter:Hi,reflect:!0})],Y.prototype,`dismissible`,void 0),J([o({attribute:`is-dismissable`,converter:Hi})],Y.prototype,`isDismissable`,null),J([o({attribute:`animate`,converter:Hi,reflect:!0})],Y.prototype,`animated`,void 0),J([o({converter:Hi,reflect:!0})],Y.prototype,`modal`,void 0),J([o({type:Number,attribute:`min-width`})],Y.prototype,`minWidth`,void 0),J([o({type:Number})],Y.prototype,`width`,void 0),J([o({type:Number,attribute:`max-width`})],Y.prototype,`maxWidth`,void 0),J([o({type:Boolean,attribute:`enable-fullscreen`,reflect:!0})],Y.prototype,`enableFullscreen`,void 0),J([o({type:String})],Y.prototype,`heading`,void 0),J([o({type:String,attribute:`sub-heading`})],Y.prototype,`subHeading`,void 0),J([o({type:String,attribute:`indicator-color`})],Y.prototype,`indicatorColor`,void 0),J([n()],Y.prototype,`panelWidth`,void 0),J([n()],Y.prototype,`resizing`,void 0),J([n()],Y.prototype,`fullscreen`,void 0),J([n()],Y.prototype,`hasTitleSlot`,void 0),J([n()],Y.prototype,`hasSubtitleSlot`,void 0),J([n()],Y.prototype,`hasIndicatorSlot`,void 0),J([b(`.panel`)],Y.prototype,`panelEl`,void 0);function Ui(){s({fullscreen:c,fullscreen_exit:d}),de(),typeof customElements<`u`&&!customElements.get(`fwc-side-sheet`)&&customElements.define(zi,Y)}Ui();var Wi=f({tagName:zi,elementClass:Y,react:C,events:{onClose:`close`,onFusionClose:`fusion-close`,onResize:`resize`,onFusionResize:`fusion-resize`}}),Gi=C.forwardRef(function({animate:e,animated:t,...n},r){let i=e??t;return(0,T.jsx)(Wi,{ref:r,...n,animated:i})});function Ki({title:e,children:t,style:n,...r}){return(0,T.jsx)(`h2`,{slot:`title`,style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...n},...r,children:e??t})}function qi({subTitle:e,children:t,style:n,...r}){return(0,T.jsx)(`p`,{slot:`subtitle`,style:{margin:0,fontSize:`0.75rem`,lineHeight:1.4,color:`var(--eds-color-text-neutral-subtle, #565656)`,...n},...r,children:e??t})}function Ji({children:e,style:t,...n}){return(0,T.jsx)(`div`,{slot:`actions`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-3xs, 4px)`,...t},...n,children:e})}function Yi({children:e,...t}){return(0,T.jsx)(`div`,{...t,children:e})}function Xi({color:e,style:t,...n}){return(0,T.jsx)(`span`,{slot:`indicator`,style:{display:`block`,width:`8px`,height:`3rem`,marginInlineEnd:`var(--eds-spacing-horizontal-md, 1rem)`,borderRadius:`2px`,backgroundColor:e??`var(--eds-color-bg-accent-fill-emphasis-default, #007079)`,flexShrink:0,...t},...n})}var Zi=Object.assign(Gi,{Title:Ki,SubTitle:qi,Actions:Ji,Content:Yi,Indicator:Xi});fe(),pe();var Qi=f({tagName:le,elementClass:me,react:C}),$i=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ea=`fwc-step`,ta=class extends l{constructor(){super(...arguments),this.stepKey=``,this.title=``,this.disabled=!1,this.done=!1,this.active=!1}static{this.styles=i`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host(:not([active])) {
      display: none;
    }

    .badge-slot-sink {
      display: none;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tabpanel`),this.hidden=!this.active}willUpdate(e){e.has(`active`)&&(this.hidden=!this.active)}updated(e){super.updated(e),(e.has(`stepKey`)||e.has(`title`)||e.has(`description`)||e.has(`disabled`)||e.has(`done`)||e.has(`position`)||e.has(`badge`))&&this.dispatchEvent(new CustomEvent(`fwc-step-updated`,{bubbles:!0,composed:!0}))}getCustomBadgeText(){return this.badge?this.badge:this.querySelector(`[slot="badge"]`)?.textContent?.trim()||void 0}handleBadgeSlotChange(){this.dispatchEvent(new CustomEvent(`fwc-step-updated`,{bubbles:!0,composed:!0}))}render(){return a`
      <div class="badge-slot-sink" aria-hidden="true">
        <slot name="badge" @slotchange=${this.handleBadgeSlotChange}></slot>
      </div>
      <slot></slot>
    `}};$i([o({type:String,reflect:!0,attribute:`step-key`})],ta.prototype,`stepKey`,void 0),$i([o({type:String,reflect:!0})],ta.prototype,`title`,void 0),$i([o({type:String,reflect:!0})],ta.prototype,`description`,void 0),$i([o({type:Boolean,reflect:!0})],ta.prototype,`disabled`,void 0),$i([o({type:Boolean,reflect:!0})],ta.prototype,`done`,void 0),$i([o({type:Number,reflect:!0})],ta.prototype,`position`,void 0),$i([o({type:String,reflect:!0})],ta.prototype,`badge`,void 0),$i([o({type:Boolean,reflect:!0})],ta.prototype,`active`,void 0);function na(){typeof customElements<`u`&&!customElements.get(`fwc-step`)&&customElements.define(ea,ta)}var ra=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ia=`fwc-stepper`,aa=class extends l{constructor(){super(...arguments),this.forceOrder=!1,this.hideNavButtons=!1,this.verticalSteps=!1,this.horizontalTitle=!1,this.divider=!1,this.currentStepKey=``,this.stepsVersion=0,this.handleStepUpdated=e=>{e.stopPropagation(),this.stepsVersion+=1}}static{this.styles=i`
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      --fwc-stepper-badge-size: 1.75rem;
    }

    .container {
      display: flex;
      flex-direction: column;
      width: 100%;
      box-sizing: border-box;
    }

    :host([vertical-steps]) .container {
      flex-direction: row;
      align-items: flex-start;
    }

    .header {
      display: flex;
      flex-direction: row;
      align-items: flex-start;
      gap: var(--eds-spacing-horizontal-md, 16px);
      padding-bottom: var(--eds-spacing-vertical-md, 16px);
      box-sizing: border-box;
    }

    :host([vertical-steps]) .header {
      flex-direction: column;
      flex: 0 0 auto;
      min-width: 14rem;
      max-width: 20rem;
      padding-bottom: 0;
      padding-right: var(--eds-spacing-horizontal-lg, 24px);
    }

    :host([divider]) .header {
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    :host([divider][vertical-steps]) .header {
      border-bottom: none;
      border-right: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .controls {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs, 4px);
      flex-shrink: 0;
    }

    .nav-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      padding: 0;
      border: 1px solid transparent;
      border-radius: 50%;
      background: transparent;
      color: var(--eds-color-text-accent-subtle, #007079);
      cursor: pointer;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    .nav-btn:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }

    .nav-btn:active:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
    }

    .nav-btn:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    .nav-btn:disabled {
      color: var(--eds-color-text-disabled, #6f6f6f);
      cursor: not-allowed;
      opacity: 0.55;
    }

    .nav-btn fwc-icon {
      width: 1.25rem;
      height: 1.25rem;
    }

    /* ── Horizontal step list (default & horizontal-title) ── */
    .steps {
      display: flex;
      flex: 1 1 auto;
      min-width: 0;
      align-items: flex-start;
      overflow-x: auto;
      scrollbar-width: thin;
    }

    :host([vertical-steps]) .steps {
      flex-direction: column;
      width: 100%;
      overflow-x: visible;
    }

    .step-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex: 1 1 0;
      min-width: 7rem;
      box-sizing: border-box;
    }

    .step-button {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
      padding: 4px 0;
      border: none;
      background: transparent;
      color: inherit;
      font-family: inherit;
      cursor: pointer;
      outline: none;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
    }

    .step-button[data-clickable='false'] {
      cursor: default;
    }

    .step-button:disabled {
      cursor: not-allowed;
    }

    .step-button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    .indicator-row {
      display: flex;
      align-items: center;
      width: 100%;
    }

    .connector {
      flex: 1 1 auto;
      height: 2px;
      background-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      transition: background-color 150ms ease;
    }

    .connector--before {
      margin-inline-end: 8px;
    }

    .connector--after {
      margin-inline-start: 8px;
    }

    .connector--hidden {
      background-color: transparent;
    }

    .connector--done {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      width: var(--fwc-stepper-badge-size);
      height: var(--fwc-stepper-badge-size);
      border-radius: 50%;
      border: 1.5px solid var(--eds-color-border-neutral-medium, #bebebe);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: 0.8125rem;
      font-weight: 600;
      line-height: 1;
      box-sizing: border-box;
      transition:
        background-color 150ms ease,
        border-color 150ms ease,
        color 150ms ease;
    }

    .badge fwc-icon {
      width: 1rem;
      height: 1rem;
    }

    .badge[data-state='done'] {
      border-color: var(--eds-color-border-success-strong, #4bb748);
      background-color: var(--eds-color-bg-success-fill-muted-default, #e6faec);
      color: var(--eds-color-text-success-subtle, #206b2e);
    }

    .badge[data-state='active'] {
      border-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
    }

    .badge[data-state='disabled'] {
      border-color: var(--eds-color-border-disabled, #dcdcdc);
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      color: var(--eds-color-text-disabled, #6f6f6f);
    }

    .meta {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 2px;
      padding: var(--eds-spacing-vertical-xs, 8px) var(--eds-spacing-horizontal-xs, 8px) 0;
      min-width: 0;
    }

    .step-title {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.3;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .step-title[data-active='true'] {
      font-weight: 700;
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    .step-title[data-disabled='true'] {
      color: var(--eds-color-text-disabled, #6f6f6f);
    }

    .step-description {
      font-size: 0.75rem;
      font-weight: 400;
      line-height: 1.35;
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .step-description[data-disabled='true'] {
      color: var(--eds-color-text-disabled, #6f6f6f);
    }

    .step-button[data-clickable='true']:hover:not(:disabled) .badge[data-state='default'] {
      border-color: var(--eds-color-border-accent-strong, #007079);
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    /* ── Horizontal title variant (title sits beside badge) ── */
    :host([horizontal-title]:not([vertical-steps])) .step-item {
      flex-direction: row;
      align-items: center;
      flex: 1 1 auto;
      min-width: 0;
    }

    :host([horizontal-title]:not([vertical-steps])) .step-item--last {
      flex: 0 0 auto;
    }

    :host([horizontal-title]:not([vertical-steps])) .step-button {
      flex-direction: row;
      align-items: center;
      width: auto;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      padding-inline: 4px;
    }

    :host([horizontal-title]:not([vertical-steps])) .meta {
      align-items: flex-start;
      text-align: left;
      padding: 0;
    }

    .connector-inline {
      flex: 1 1 1.5rem;
      min-width: 1rem;
      height: 2px;
      margin-inline: var(--eds-spacing-horizontal-xs, 8px);
      background-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      transition: background-color 150ms ease;
    }

    .connector-inline--done {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
    }

    /* ── Vertical steps layout ── */
    :host([vertical-steps]) .step-item {
      flex-direction: row;
      align-items: stretch;
      flex: 0 0 auto;
      width: 100%;
      min-width: 0;
    }

    :host([vertical-steps]) .step-button {
      flex-direction: row;
      align-items: stretch;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      padding: 2px 4px;
    }

    .vertical-rail {
      display: flex;
      flex-direction: column;
      align-items: center;
      flex-shrink: 0;
    }

    .connector-vertical {
      width: 2px;
      flex: 1 1 auto;
      min-height: 1.5rem;
      margin-block: 4px;
      background-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      transition: background-color 150ms ease;
    }

    .connector-vertical--done {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
    }

    :host([vertical-steps]) .meta {
      align-items: flex-start;
      text-align: left;
      padding: 2px 0 var(--eds-spacing-vertical-md, 16px);
    }

    :host([vertical-steps]) .step-item--last .meta {
      padding-bottom: 2px;
    }

    /* ── Content area ── */
    .content {
      flex: 1 1 auto;
      min-width: 0;
      padding-top: var(--eds-spacing-vertical-md, 16px);
      box-sizing: border-box;
    }

    :host([vertical-steps]) .content {
      padding-top: 0;
      padding-left: var(--eds-spacing-horizontal-lg, 24px);
    }
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-step-updated`,this.handleStepUpdated)}disconnectedCallback(){this.removeEventListener(`fwc-step-updated`,this.handleStepUpdated),super.disconnectedCallback()}willUpdate(e){e.has(`stepKey`)&&this.stepKey!==void 0?this.currentStepKey=this.stepKey:e.has(`initialStepKey`)&&this.stepKey===void 0&&!this.currentStepKey&&this.initialStepKey&&(this.currentStepKey=this.initialStepKey)}updated(){this.syncStepElements()}get activeStepKey(){return this.stepKey===void 0?this.currentStepKey?this.currentStepKey:this.initialStepKey?this.initialStepKey:this.getStepElements()[0]?.stepKey??``:this.stepKey}next(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.find(e=>e.position>t.position&&!e.disabled);n&&this.selectStep(n.key)}previous(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.filter(e=>e.position<t.position&&!e.disabled),r=n[n.length-1];r&&this.selectStep(r.key)}goToStep(e){let t=this.getResolvedSteps().find(t=>t.key===e);t&&!t.disabled&&this.selectStep(t.key)}handleSlotChange(){let e=this.getStepElements();if(!this.currentStepKey&&this.stepKey===void 0){let t=this.initialStepKey&&e.some(e=>e.stepKey===this.initialStepKey)?this.initialStepKey:e[0]?.stepKey??``;t&&(this.currentStepKey=t)}this.stepsVersion+=1,this.syncStepElements()}getStepElements(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===ea)}getResolvedSteps(){let e=this.getStepElements(),t=this.activeStepKey,n=e.findIndex(e=>e.stepKey===t),r=n===-1?0:n,i=r+1;return e.map((e,t)=>{let n=e.position??t+1,a=t===r,o=this.forceOrder?n<i:!!e.done;return{element:e,key:e.stepKey||`step-${n}`,title:e.title,description:e.description,position:n,disabled:!!e.disabled,done:o,active:a,customBadge:e.getCustomBadgeText()}})}syncStepElements(){let e=this.getResolvedSteps();for(let t of e)t.element.active!==t.active&&(t.element.active=t.active)}selectStep(e){let t=this.getResolvedSteps(),n=t.find(t=>t.key===e);if(!n||n.disabled||n.key===this.activeStepKey)return;this.stepKey===void 0&&(this.currentStepKey=e);let r=t.map(e=>({key:e.key,position:e.position,disabled:e.disabled,done:this.forceOrder?e.position<n.position:e.done}));this.dispatchEvent(new CustomEvent(`change`,{detail:{stepKey:e,allSteps:r},bubbles:!0,composed:!0}))}handleStepClick(e){this.forceOrder||e.disabled||this.selectStep(e.key)}renderBadge(e){let t=e.disabled?`disabled`:e.active?`active`:e.done?`done`:`default`,n=e.customBadge?e.customBadge:e.done?a`<fwc-icon name="done"></fwc-icon>`:e.position;return a`
      <span class="badge" part="badge" data-state=${t} aria-hidden="true">
        ${n}
      </span>
    `}renderMeta(e){return a`
      <span class="meta" part="meta">
        <span
          class="step-title"
          part="title"
          data-active=${e.active?`true`:`false`}
          data-disabled=${e.disabled?`true`:`false`}
        >
          ${e.title}
        </span>
        ${e.description?a`
                <span
                  class="step-description"
                  part="description"
                  data-disabled=${e.disabled?`true`:`false`}
                >
                  ${e.description}
                </span>
              `:t}
      </span>
    `}renderStepItem(e,n,r){let i=n===0,o=n===r.length-1,s=n>0?r[n-1]:void 0,c=!this.forceOrder&&!e.disabled;return this.verticalSteps?a`
        <div class="step-item ${o?`step-item--last`:``}" part="step-item">
          <button
            type="button"
            class="step-button"
            part="step"
            data-step-key=${e.key}
            data-clickable=${c?`true`:`false`}
            aria-current=${e.active?`step`:`false`}
            ?disabled=${e.disabled}
            @click=${()=>this.handleStepClick(e)}
          >
            <span class="vertical-rail">
              ${this.renderBadge(e)}
              ${o?t:a`
                      <span
                        class="connector-vertical ${e.done?`connector-vertical--done`:``}"
                        aria-hidden="true"
                      ></span>
                    `}
            </span>
            ${this.renderMeta(e)}
          </button>
        </div>
      `:this.horizontalTitle?a`
        <div class="step-item ${o?`step-item--last`:``}" part="step-item">
          <button
            type="button"
            class="step-button"
            part="step"
            data-step-key=${e.key}
            data-clickable=${c?`true`:`false`}
            aria-current=${e.active?`step`:`false`}
            ?disabled=${e.disabled}
            @click=${()=>this.handleStepClick(e)}
          >
            ${this.renderBadge(e)}
            ${this.renderMeta(e)}
          </button>
          ${o?t:a`
                  <span
                    class="connector-inline ${e.done?`connector-inline--done`:``}"
                    aria-hidden="true"
                  ></span>
                `}
        </div>
      `:a`
      <div class="step-item ${o?`step-item--last`:``}" part="step-item">
        <button
          type="button"
          class="step-button"
          part="step"
          data-step-key=${e.key}
          data-clickable=${c?`true`:`false`}
          aria-current=${e.active?`step`:`false`}
          ?disabled=${e.disabled}
          @click=${()=>this.handleStepClick(e)}
        >
          <span class="indicator-row">
            <span
              class="connector connector--before ${i?`connector--hidden`:``} ${!i&&s?.done?`connector--done`:``}"
              aria-hidden="true"
            ></span>
            ${this.renderBadge(e)}
            <span
              class="connector connector--after ${o?`connector--hidden`:``} ${!o&&e.done?`connector--done`:``}"
              aria-hidden="true"
            ></span>
          </span>
          ${this.renderMeta(e)}
        </button>
      </div>
    `}render(){this.stepsVersion;let e=this.getResolvedSteps(),n=e.find(e=>e.active),r=n?e.some(e=>e.position<n.position&&!e.disabled):!1,i=n?e.some(e=>e.position>n.position&&!e.disabled):!1;return a`
      <div class="container" part="container">
        <div class="header" part="header">
          ${this.hideNavButtons?t:a`
                  <div class="controls" part="controls">
                    <button
                      type="button"
                      class="nav-btn"
                      part="prev-button"
                      aria-label="Previous step"
                      ?disabled=${!r}
                      @click=${()=>this.previous()}
                    >
                      <fwc-icon name="arrow_back"></fwc-icon>
                    </button>
                    <button
                      type="button"
                      class="nav-btn"
                      part="next-button"
                      aria-label="Next step"
                      ?disabled=${!i}
                      @click=${()=>this.next()}
                    >
                      <fwc-icon name="arrow_forward"></fwc-icon>
                    </button>
                  </div>
                `}
          <nav class="steps" part="steps" aria-label="Steps">
            ${e.map((t,n)=>this.renderStepItem(t,n,e))}
          </nav>
        </div>
        <div class="content" part="content">
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};ra([o({type:String,attribute:`step-key`})],aa.prototype,`stepKey`,void 0),ra([o({type:String,attribute:`initial-step-key`})],aa.prototype,`initialStepKey`,void 0),ra([o({type:Boolean,reflect:!0,attribute:`force-order`})],aa.prototype,`forceOrder`,void 0),ra([o({type:Boolean,reflect:!0,attribute:`hide-nav-buttons`})],aa.prototype,`hideNavButtons`,void 0),ra([o({type:Boolean,reflect:!0,attribute:`vertical-steps`})],aa.prototype,`verticalSteps`,void 0),ra([o({type:Boolean,reflect:!0,attribute:`horizontal-title`})],aa.prototype,`horizontalTitle`,void 0),ra([o({type:Boolean,reflect:!0})],aa.prototype,`divider`,void 0),ra([n()],aa.prototype,`currentStepKey`,void 0),ra([n()],aa.prototype,`stepsVersion`,void 0);function oa(){u(),na(),typeof customElements<`u`&&!customElements.get(`fwc-stepper`)&&customElements.define(ia,aa)}oa(),na();var sa=f({tagName:ia,elementClass:aa,react:C,events:{onStepChange:`change`}}),ca=f({tagName:ea,elementClass:ta,react:C});function la({onChange:e,forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,children:c,className:l,style:u}){let d=C.useCallback(t=>{e?.(t.detail.stepKey,t.detail.allSteps)},[e]);return(0,T.jsx)(sa,{forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,onStepChange:d,className:l,style:u,children:c})}function ua({title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,children:s,className:c,style:l}){return(0,T.jsx)(ca,{title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,className:c,style:l,children:s})}var da=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},fa=`fwc-table`,pa=class extends l{constructor(){super(...arguments),this.dense=!1,this.striped=!1,this.stickyHeader=!1,this.bordered=!1,this.caption=``}static{this.styles=i`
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
  `}render(){let e=this.caption.trim().length>0;return a`
      ${e?a`<div id="caption" class="caption" part="caption">${this.caption}</div>`:t}
      <div class="scroll-container" part="scroll-container">
        <div
          class="table"
          part="table"
          role="table"
          aria-labelledby=${e?`caption`:t}
        >
          <slot></slot>
        </div>
      </div>
    `}};da([o({type:Boolean,reflect:!0})],pa.prototype,`dense`,void 0),da([o({type:Boolean,reflect:!0})],pa.prototype,`striped`,void 0),da([o({type:Boolean,reflect:!0,attribute:`sticky-header`})],pa.prototype,`stickyHeader`,void 0),da([o({type:Boolean,reflect:!0})],pa.prototype,`bordered`,void 0),da([o({type:String,reflect:!0})],pa.prototype,`caption`,void 0);function ma(){typeof customElements<`u`&&!customElements.get(`fwc-table`)&&customElements.define(fa,pa)}var ha=`fwc-table-body`,ga=class extends l{static{this.styles=i`
    :host {
      display: table-row-group;
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`rowgroup`)}render(){return a`<slot></slot>`}};function _a(){typeof customElements<`u`&&!customElements.get(`fwc-table-body`)&&customElements.define(ha,ga)}var va=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ya=`fwc-table-cell`,ba=class extends l{constructor(){super(...arguments),this.align=`left`,this.numeric=!1}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`cell`)}render(){return a`<slot></slot>`}};va([o({type:String,reflect:!0})],ba.prototype,`align`,void 0),va([o({type:Boolean,reflect:!0})],ba.prototype,`numeric`,void 0);function xa(){typeof customElements<`u`&&!customElements.get(`fwc-table-cell`)&&customElements.define(ya,ba)}var Sa=`fwc-table-head`,Ca=class extends l{static{this.styles=i`
    :host {
      display: table-header-group;
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`rowgroup`)}render(){return a`<slot></slot>`}};function wa(){typeof customElements<`u`&&!customElements.get(`fwc-table-head`)&&customElements.define(Sa,Ca)}var Ta=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ea=`fwc-table-header-cell`,Da=class extends l{constructor(){super(...arguments),this.sortable=!1,this.sortDirection=`none`,this.align=`left`,this.column=``,this.handleClick=()=>{this.triggerSort()},this.handleKeyDown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.triggerSort())}}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`columnheader`),this.syncAria()}willUpdate(){this.syncAria()}syncAria(){this.sortable?this.setAttribute(`aria-sort`,this.sortDirection):this.removeAttribute(`aria-sort`)}resolveColumnName(){let e=this.column.trim();return e.length>0?e:this.textContent?.trim()??``}triggerSort(){if(!this.sortable)return;let e=this.sortDirection===`ascending`?`descending`:`ascending`;this.sortDirection=e,this.dispatchEvent(new CustomEvent(`sort`,{detail:{column:this.resolveColumnName(),direction:e},bubbles:!0,composed:!0}))}renderSortIcon(){return this.sortDirection===`ascending`?r`
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3.25L12.25 7.75H3.75L8 3.25Z" fill="currentColor" />
          <path d="M8 12.75L4.5 9.25H11.5L8 12.75Z" fill="currentColor" opacity="0.25" />
        </svg>
      `:this.sortDirection===`descending`?r`
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3.25L11.5 6.75H4.5L8 3.25Z" fill="currentColor" opacity="0.25" />
          <path d="M8 12.75L3.75 8.25H12.25L8 12.75Z" fill="currentColor" />
        </svg>
      `:r`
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
      `}};Ta([o({type:Boolean,reflect:!0})],Da.prototype,`sortable`,void 0),Ta([o({type:String,reflect:!0,attribute:`sort-direction`})],Da.prototype,`sortDirection`,void 0),Ta([o({type:String,reflect:!0})],Da.prototype,`align`,void 0),Ta([o({type:String,reflect:!0})],Da.prototype,`column`,void 0);function Oa(){typeof customElements<`u`&&!customElements.get(`fwc-table-header-cell`)&&customElements.define(Ea,Da)}var ka=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Aa=`fwc-table-row`,ja=class extends l{constructor(){super(...arguments),this.selected=!1,this.interactive=!1}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`row`),this.syncAria()}willUpdate(){this.syncAria()}syncAria(){this.selected?this.setAttribute(`aria-selected`,`true`):this.removeAttribute(`aria-selected`)}render(){return a`<slot></slot>`}};ka([o({type:Boolean,reflect:!0})],ja.prototype,`selected`,void 0),ka([o({type:Boolean,reflect:!0})],ja.prototype,`interactive`,void 0);function Ma(){typeof customElements<`u`&&!customElements.get(`fwc-table-row`)&&customElements.define(Aa,ja)}ma(),wa(),_a(),Ma(),Oa(),xa();var X=Object.assign(f({tagName:fa,elementClass:pa,react:C,events:{onSort:`sort`}}),{Head:f({tagName:Sa,elementClass:Ca,react:C}),Body:f({tagName:ha,elementClass:ga,react:C}),Row:f({tagName:Aa,elementClass:ja,react:C}),HeaderCell:f({tagName:Ea,elementClass:Da,react:C,events:{onSort:`sort`}}),Cell:f({tagName:ya,elementClass:ba,react:C})}),Na=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Pa=`fwc-tab`,Fa=0,Ia=class extends l{constructor(){super(...arguments),this.title=``,this.align=`left`,this.disabled=!1,this.active=!1,this.handleHostClick=e=>{this.disabled?(e.preventDefault(),e.stopPropagation()):this.dispatchEvent(new CustomEvent(`fwc-tab-select`,{detail:{tab:this},bubbles:!0,composed:!0}))}}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tab`),this.id||=(Fa+=1,`fwc-tab-${Fa}`),this.syncSlot(),this.syncAria(),this.addEventListener(`click`,this.handleHostClick)}disconnectedCallback(){this.removeEventListener(`click`,this.handleHostClick),super.disconnectedCallback()}willUpdate(){this.syncSlot(),this.syncAria()}syncSlot(){let e=this.align===`right`?`tab-right`:`tab`;this.getAttribute(`slot`)!==e&&this.setAttribute(`slot`,e)}syncAria(){this.setAttribute(`aria-selected`,this.active?`true`:`false`),this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.setAttribute(`tabindex`,!this.disabled&&this.active?`0`:`-1`)}render(){return a`
      <span class="label" part="label">
        <slot>${this.title}</slot>
      </span>
    `}};Na([o({type:String,reflect:!0,attribute:`tab-key`})],Ia.prototype,`tabKey`,void 0),Na([o({type:String,reflect:!0})],Ia.prototype,`title`,void 0),Na([o({type:String,reflect:!0})],Ia.prototype,`align`,void 0),Na([o({type:Boolean,reflect:!0})],Ia.prototype,`disabled`,void 0),Na([o({type:Boolean,reflect:!0})],Ia.prototype,`active`,void 0);function La(){typeof customElements<`u`&&!customElements.get(`fwc-tab`)&&customElements.define(Pa,Ia)}var Ra=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},za=`fwc-tab-panel`,Ba=0,Va=class extends l{constructor(){super(...arguments),this.active=!1}static{this.styles=i`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      padding-top: var(--fwc-tab-panel-padding-top, var(--eds-spacing-vertical-md, 16px));
    }

    :host(:not([active])) {
      display: none;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tabpanel`),this.id||=(Ba+=1,`fwc-tab-panel-${Ba}`),this.hasAttribute(`slot`)||this.setAttribute(`slot`,`panel`),this.syncVisibility()}willUpdate(){this.syncVisibility()}syncVisibility(){this.hidden=!this.active}render(){return a`<slot></slot>`}};Ra([o({type:String,reflect:!0,attribute:`tab-key`})],Va.prototype,`tabKey`,void 0),Ra([o({type:Boolean,reflect:!0})],Va.prototype,`active`,void 0);function Ha(){typeof customElements<`u`&&!customElements.get(`fwc-tab-panel`)&&customElements.define(za,Va)}var Ua=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Wa=`fwc-tabs`,Ga={fromAttribute:e=>e!==null&&e!==`false`,toAttribute:e=>e?``:null},Ka=class extends l{constructor(){super(...arguments),this.activeIndex=0,this.variant=`default`,this.scrollable=!1,this.displayLine=!0,this.initializedUrlSync=!1,this.handlePopState=()=>{let e=this.readUrlParamValue();if(e===null)return;let t=this.resolveTabIndex(e);t!==-1&&t!==this.activeIndex&&this.activateIndex(t,{emit:!0,focus:!1,syncUrl:!1})},this.handleTabSelectEvent=e=>{e.stopPropagation();let t=this.getOrderedTabs().indexOf(e.detail.tab);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})},this.handleKeyDown=e=>{if(e.defaultPrevented)return;let t=this.getOrderedTabs();if(t.length===0)return;let n=e.composedPath(),r=this.shadowRoot?.querySelector(`[role="tablist"]`),i=t.findIndex(e=>n.includes(e));if(!(i!==-1||r&&n.includes(r)))return;let a=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0,o=i===-1?a:i,s;switch(e.key){case`ArrowRight`:s=this.findNextEnabledIndex(t,o,1);break;case`ArrowLeft`:s=this.findNextEnabledIndex(t,o,-1);break;case`Home`:s=t.findIndex(e=>!e.disabled);break;case`End`:for(let e=t.length-1;e>=0;--e)if(!t[e]?.disabled){s=e;break}break;case`Enter`:case` `:i!==-1&&!t[i]?.disabled&&(e.preventDefault(),this.activateIndex(i,{emit:!0,focus:!0}));return;default:return}s!==void 0&&s!==-1&&(e.preventDefault(),this.activateIndex(s,{emit:!0,focus:!0}))}}static{this.styles=i`
    :host {
      display: block;
      width: 100%;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .tablist {
      display: flex;
      align-items: stretch;
      position: relative;
      box-sizing: border-box;
      min-width: 0;
    }

    :host([display-line]) .tablist {
      border-bottom: 2px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    :host([display-line]) ::slotted(fwc-tab) {
      margin-bottom: -2px;
    }

    :host([scrollable]) .tablist {
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: thin;
    }

    :host([scrollable]) ::slotted(fwc-tab) {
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
      box-sizing: border-box;
    }
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.addEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.addEventListener(`popstate`,this.handlePopState)}disconnectedCallback(){this.removeEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.removeEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.removeEventListener(`popstate`,this.handlePopState),super.disconnectedCallback()}firstUpdated(){this.initializeFromUrlOrProps(),this.syncChildren()}updated(e){if(super.updated(e),e.has(`activeTab`)||e.has(`activeIndex`)||e.has(`urlParam`)){if(e.has(`urlParam`)&&this.urlParam&&!this.initializedUrlSync)this.initializeFromUrlOrProps();else if(e.has(`activeTab`)&&this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&e!==this.activeIndex&&(this.activeIndex=e)}else if(e.has(`activeIndex`)){let e=this.getOrderedTabs()[this.activeIndex];e&&(this.activeTab=e.tabKey??this.activeIndex)}this.syncChildren()}}selectTab(e){let t=this.resolveTabIndex(e);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})}getOrderedTabs(){let e=Array.from(this.children).filter(e=>e.tagName.toLowerCase()===Pa),t=[],n=[];for(let r of e)r.align===`right`?n.push(r):t.push(r);return[...t,...n]}getPanels(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===za)}resolveTabIndex(e){let t=this.getOrderedTabs();if(t.length===0)return-1;if(typeof e==`string`){let n=t.findIndex(t=>t.tabKey===e);if(n!==-1)return n;if(/^\d+$/.test(e)){let n=Number.parseInt(e,10);if(n>=0&&n<t.length)return n}return-1}return typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<t.length?e:-1}readUrlParamValue(){if(!this.urlParam||typeof window>`u`)return null;try{return new URLSearchParams(window.location.search).get(this.urlParam)}catch{return null}}writeUrlParamValue(e){if(this.urlParam&&typeof window<`u`&&window.history?.replaceState)try{let t=new URL(window.location.href);t.searchParams.set(this.urlParam,e),window.history.replaceState(window.history.state,``,t.toString())}catch{}}initializeFromUrlOrProps(){let e=this.getOrderedTabs();if(e.length!==0){if(!this.initializedUrlSync&&this.urlParam){this.initializedUrlSync=!0;let t=this.readUrlParamValue();if(t!==null){let n=this.resolveTabIndex(t);if(n!==-1){this.activeIndex=n,this.activeTab=e[n]?.tabKey??n;return}}}if(this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&(this.activeIndex=e)}else typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)||(this.activeIndex=0)}}handleSlotChange(){this.getOrderedTabs().length!==0&&(this.initializeFromUrlOrProps(),this.syncChildren())}activateIndex(e,t){let n=this.getOrderedTabs()[e];if(!n||n.disabled)return;let r=e!==this.activeIndex;this.activeIndex=e,this.activeTab=n.tabKey??e,this.syncChildren(),t.focus&&(n.focus(),n.scrollIntoView?.({block:`nearest`,inline:`nearest`})),t.syncUrl!==!1&&this.urlParam&&this.writeUrlParamValue(n.tabKey??String(e)),t.emit&&r&&this.dispatchEvent(new CustomEvent(`change`,{detail:{index:e,...n.tabKey===void 0?{}:{tabKey:n.tabKey}},bubbles:!0,composed:!0}))}syncChildren(){let e=this.getOrderedTabs(),t=this.getPanels();if(e.length===0)return;let n=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0;(n<0||n>=e.length)&&(n=0);let r=e[n]?.tabKey;e.forEach((e,r)=>{e.active=r===n;let i=e.tabKey===void 0?t[r]:t.find(t=>t.tabKey===e.tabKey)??t[r];i&&(i.id&&e.setAttribute(`aria-controls`,i.id),e.id&&i.setAttribute(`aria-labelledby`,e.id))}),t.forEach((e,t)=>{e.active=r!==void 0&&e.tabKey!==void 0?e.tabKey===r:t===n})}findNextEnabledIndex(e,t,n){let r=e.length;for(let i=1;i<=r;i+=1){let a=(t+n*i+r)%r;if(!e[a]?.disabled)return a}return t}render(){let e=this.panelHeight?`height: ${this.panelHeight}; overflow-y: auto; overflow-x: hidden;`:``;return a`
      <div class="tablist" role="tablist" part="tablist" @keydown=${this.handleKeyDown}>
        <slot name="tab" @slotchange=${this.handleSlotChange}></slot>
        <span class="spacer" aria-hidden="true"></span>
        <slot name="tab-right" @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div class="panels" part="panels" style=${e}>
        <slot name="panel" @slotchange=${this.handleSlotChange}></slot>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};Ua([o({type:Number,reflect:!0,attribute:`active-index`})],Ka.prototype,`activeIndex`,void 0),Ua([o({attribute:`active-tab`})],Ka.prototype,`activeTab`,void 0),Ua([o({type:String,reflect:!0})],Ka.prototype,`variant`,void 0),Ua([o({type:Boolean,reflect:!0})],Ka.prototype,`scrollable`,void 0),Ua([o({reflect:!0,attribute:`display-line`,converter:Ga})],Ka.prototype,`displayLine`,void 0),Ua([o({type:String,attribute:`panel-height`})],Ka.prototype,`panelHeight`,void 0),Ua([o({type:String,attribute:`url-param`})],Ka.prototype,`urlParam`,void 0);function qa(){La(),Ha(),typeof customElements<`u`&&!customElements.get(`fwc-tabs`)&&customElements.define(Wa,Ka)}qa(),La(),Ha();var Ja=f({tagName:Wa,elementClass:Ka,react:C,events:{onChange:`change`}}),Ya=f({tagName:Pa,elementClass:Ia,react:C}),Xa=f({tagName:za,elementClass:Va,react:C}),Za=C.createContext(void 0);function Qa({id:e,tabKey:t,title:n,right:r,align:i,disabled:a,active:o,children:s,className:c,style:l}){return(0,T.jsx)(Ya,{tabKey:t??e,title:typeof n==`string`?n:void 0,align:i??(r?`right`:`left`),disabled:a,active:o,className:c,style:l,children:n??s})}var $a=Xa;function eo(e){return C.isValidElement(e)&&e.type===Qa}function to(e){return C.isValidElement(e)&&e.type===$a}function no(e){if(e!==void 0)return typeof e==`number`?`${e}px`:e}function ro({activeIndex:e,activeTab:t,variant:n=`default`,scrollable:r=!1,displayLine:i=!0,panelHeight:a,height:o,urlParam:s,onChange:c,children:l,className:u,style:d}){let f=C.useContext(Za),p=C.Children.toArray(l),ee=p.some(to),m=p.filter(eo),h=!ee&&m.length>0&&m.every(e=>e.props.title!==void 0||e.props.component!==void 0||e.props.children!==void 0),te=C.useMemo(()=>{if(!h)return[];let e=[],t=[];for(let n of m)n.props.right||n.props.align===`right`?t.push(n):e.push(n);return[...e,...t]},[h,m]),g=C.useMemo(()=>(h?te:m).map((e,t)=>e.props.tabKey??e.props.id??String(t)).join(`\0`),[h,te,m]),ne=f?.registerTabs;C.useEffect(()=>{if(!ne)return;let e=g?g.split(`\0`):[];ne(e)},[ne,g]);let re=e??(f?f.activeTab:void 0),ie=t??(f?f.activeTabKey:void 0),ae=s??f?.urlParam,oe=no(a??o),se=C.useCallback(e=>{f&&(e.detail.tabKey===void 0?f.setActiveTabIndex(e.detail.index):f.setActiveTab(e.detail.tabKey)),c?.(e)},[f,c]),ce={...re===void 0?{}:{activeIndex:re},...ie===void 0?{}:{activeTab:ie},variant:n,scrollable:r,displayLine:i,panelHeight:oe,urlParam:ae,onChange:se,className:u,style:d};return h?(0,T.jsxs)(Ja,{...ce,children:[te.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`,r=e.props.align??(e.props.right?`right`:`left`);return(0,T.jsx)(Ya,{tabKey:n,align:r,disabled:e.props.disabled,className:e.props.className,style:e.props.style,children:e.props.title??n},`${n}-tab`)}),te.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`;return(0,T.jsx)(Xa,{tabKey:n,children:e.props.component??e.props.children},`${n}-panel`)})]}):(0,T.jsx)(Ja,{...ce,children:l})}var io=f({tagName:Ee,elementClass:_,react:C,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),ao=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},oo=`fwc-typography`,so={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,ingress:`p`,body_short:`p`,body_long:`p`,body_short_bold:`p`,body_short_italic:`p`,body_short_link:`p`,body_long_bold:`p`,body_long_italic:`p`,body_long_link:`p`,caption:`span`,overline:`span`,meta:`span`},co=class extends l{constructor(){super(...arguments),this.variant=`body_short`,this.bold=!1,this.italic=!1,this.noWrap=!1,this.nowrap=!1}static{this.styles=i`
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
  `}resolveTag(){return this.as?this.as:so[this.variant]??`p`}resolveTone(){let e=this.tone??this.color;if(e)return e;if(this.variant!==`body_short_link`&&this.variant!==`body_long_link`)return`default`}willUpdate(){let e=this.resolveTag(),t=this.lines,n=typeof t==`number`&&Number.isFinite(t)&&t>0,r=e===`span`&&!this.noWrap&&!this.nowrap&&!n;this.toggleAttribute(`data-inline`,r)}render(){let e=this.resolveTag(),t=this.resolveTone(),n=this.lines,r=typeof n==`number`&&Number.isFinite(n)&&n>0,i=r?`--_fwc-lines: ${Math.floor(n)};`:``,o=a`<slot></slot>`;switch(e){case`h1`:return a`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h1>`;case`h2`:return a`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h2>`;case`h3`:return a`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h3>`;case`h4`:return a`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h4>`;case`h5`:return a`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h5>`;case`h6`:return a`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h6>`;case`span`:return a`<span class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</span>`;case`div`:return a`<div class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</div>`;default:return a`<p class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</p>`}}};ao([o({type:String,reflect:!0})],co.prototype,`variant`,void 0),ao([o({type:String,reflect:!0})],co.prototype,`as`,void 0),ao([o({type:String,reflect:!0})],co.prototype,`color`,void 0),ao([o({type:String,reflect:!0})],co.prototype,`tone`,void 0),ao([o({type:Boolean,reflect:!0})],co.prototype,`bold`,void 0),ao([o({type:Boolean,reflect:!0})],co.prototype,`italic`,void 0),ao([o({type:Number,reflect:!0})],co.prototype,`lines`,void 0),ao([o({type:Boolean,reflect:!0,attribute:`no-wrap`})],co.prototype,`noWrap`,void 0),ao([o({type:Boolean,reflect:!0})],co.prototype,`nowrap`,void 0);function lo(){typeof customElements<`u`&&!customElements.get(`fwc-typography`)&&customElements.define(oo,co)}lo();var Z=f({tagName:oo,elementClass:co,react:C}),uo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>`,fo=[{id:`ctx-1`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`ctx-2`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`ctx-3`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`ctx-4`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`ctx-5`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`},{id:`ctx-6`,title:`Rosebank Development`,subTitle:`PDP International · Aberdeen`,graphic:`list`},{id:`ctx-7`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`}],po=[{id:`section-context`,title:`Context`,type:`section`,children:[{id:`custom-svg`,title:`custom svg`,subTitle:`foo bar baz`,graphic:uo,graphicType:`inline-svg`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`custom-content`,title:`custom content`,subTitle:`foo bar baz`,graphic:`<div style="background: #eb0037; color: #fff; padding: .35rem; border-radius: 4px; display: inline-flex;">${uo}</div>`,graphicType:`inline-html`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`context-1`,title:`Context 1`,graphic:`list`,meta:`alarm`},{id:`context-2`,title:`Context 2`,graphic:`list`,isDisabled:!0},{id:`context-3`,title:`Context 3`,subTitle:`sub title 3`,graphic:`list`},{id:`context-4`,title:`Context 4`,subTitle:`sub title 4`,graphic:`list`,isError:!0},{id:`context-5`,title:`Context 5`,graphic:`list`}]},{id:`section-favourites`,title:`Favourites`,type:`section`,children:[{id:`fav-1`,title:`Favourite 1`,meta:`check`},{id:`fav-2`,title:`Favourite 2`,meta:`check`},{id:`fav-3`,title:`Favourite 3`,meta:`check`},{id:`fav-4`,title:`Favourite 4`,meta:`check`}]}];function mo(e={}){let{initialResult:t=po,items:n=fo,closeHandler:r}=e;return{initialResult:t,searchQuery:e=>{let r=e.trim().toLowerCase();if(!r)return t;let i=n.filter(e=>e.title?.toLowerCase().includes(r)||e.subTitle?.toLowerCase().includes(r));return i.length>0?i:[{id:`no-results`,title:`No results found`,subTitle:`No matches for "${e}"`,isDisabled:!0}]},...r?{closeHandler:r}:{}}}mo();var ho=new Map([{slug:`button`,title:`Button & LinkButton`,category:`Form Controls`,description:`Primary, secondary, and danger action triggers plus semantic anchor links styled with EDS v2 step-9 emphasis and outline tokens.`,tags:[`fwc-button`,`fwc-link-button`],webSubpath:`@equinor/fusion-components-web/button`,reactSubpath:`@equinor/fusion-components-react/button`,a2uiComponent:`Button`,api:{props:[{prop:`variant`,attr:`variant`,type:`'contained' | 'outlined' | 'ghost'`,defaultValue:`'contained'`,description:`Visual emphasis variant (also accepts primary/secondary/danger shorthands).`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 semantic palette color.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Control height and horizontal padding.`},{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Compact 24px toolbar density.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional registered EDS icon name.`},{prop:`trailingIcon`,attr:`trailing-icon`,type:`boolean`,defaultValue:`false`,description:`Render icon after label text.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable interaction and apply disabled EDS styling.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, color, originalEvent }`,description:`Dispatched when an enabled button is activated.`}],slots:[{slot:`default`,description:`Button label text (falls back to label property).`},{slot:`icon / trailingIcon`,description:`Custom icon slots on LinkButton.`}]}},{slug:`icon-button`,title:`Icon Button & Toggle`,category:`Form Controls`,description:`Compact icon-only actions and stateful two-icon toggles with full EDS v2 palette colors, 5 sizes, and optional rounded frames.`,tags:[`fwc-icon-button`,`fwc-icon-button-toggle`],webSubpath:`@equinor/fusion-components-web/icon-button`,reactSubpath:`@equinor/fusion-components-react/icon-button`,api:{props:[{prop:`icon`,attr:`icon`,type:`string`,description:`EDS icon name for <fwc-icon-button>.`},{prop:`onIcon / offIcon`,attr:`on-icon / off-icon`,type:`string`,description:`Active and inactive icon names on <fwc-icon-button-toggle>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 step-9 interactive icon color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large'`,defaultValue:`'medium'`,description:`Icon and touch target scale.`},{prop:`rounded`,attr:`rounded`,type:`boolean`,defaultValue:`false`,description:`Render circular surface ring around the icon button.`},{prop:`on`,attr:`on`,type:`boolean`,defaultValue:`false`,description:`Toggle state on <fwc-icon-button-toggle>.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ icon }`,description:`Fired by <fwc-icon-button> on click.`},{event:`change`,reactProp:`onChange`,payload:`{ isOn: boolean }`,description:`Fired by <fwc-icon-button-toggle> when toggled.`}]}},{slug:`selection-controls`,title:`Checkbox, Radio & Switch`,category:`Form Controls`,description:`Accessible EDS v2 binary and mutually exclusive selection primitives with keyboard navigation and indeterminate support.`,tags:[`fwc-checkbox`,`fwc-radio`,`fwc-switch`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/checkbox`,a2uiComponent:`CheckBox`,api:{props:[{prop:`checked`,attr:`checked`,type:`boolean`,defaultValue:`false`,description:`Checked state on Checkbox and Radio.`},{prop:`indeterminate`,attr:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Mixed state indicator on Checkbox.`},{prop:`selected`,attr:`selected`,type:`boolean`,defaultValue:`false`,description:`Active state on Switch.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable user interaction.`},{prop:`name`,attr:`name`,type:`string`,description:`Radio group name for automatic mutual exclusion.`}],events:[{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ checked | selected, value }`,description:`Typed change event dispatched on user toggle.`}]}},{slug:`text-inputs`,title:`Text Input, Area & FormField`,category:`Form Controls`,description:`Single-line text fields, multiline text areas, and accessible formfield wrappers with filled/outlined variants, validation errors, and character counters.`,tags:[`fwc-textinput`,`fwc-textarea`,`fwc-formfield`],webSubpath:`@equinor/fusion-components-web/textinput`,reactSubpath:`@equinor/fusion-components-react/textinput`,a2uiComponent:`TextField`,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label displayed above the control.`},{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Current text value.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Use crisp outlined container instead of filled canvas.`},{prop:`errorMessage`,attr:`error-message`,type:`string`,description:`Validation error message rendered in EDS danger-subtle ink.`},{prop:`charCounter`,attr:`char-counter`,type:`boolean`,defaultValue:`false`,description:`Show live length / maxLength counter.`},{prop:`maxLength`,attr:`max-length`,type:`number`,description:`Maximum permitted character count.`},{prop:`rows`,attr:`rows`,type:`number`,defaultValue:`3`,description:`Visible row height on <fwc-textarea>.`}],events:[{event:`fusion-input`,reactProp:`onFusionInput`,payload:`{ value: string }`,description:`Fired continuously as text changes.`},{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ value: string }`,description:`Fired on commit/blur.`}]}},{slug:`select`,title:`Select & Searchable Dropdown`,category:`Form Controls`,description:`Accessible combobox selection and provider-driven async searchable dropdowns built on @floating-ui/dom.`,tags:[`fwc-select`,`fwc-searchable-dropdown`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/select`,reactSubpath:`@equinor/fusion-components-react/select`,a2uiComponent:`ChoicePicker`,tallStage:!0,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label above the trigger.`},{prop:`value`,attr:`value`,type:`string`,description:`Selected option value or search input text.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Render outlined border variant.`},{prop:`leadingIcon`,attr:`leading-icon`,type:`string`,defaultValue:`'search'`,description:`Leading EDS icon on <fwc-searchable-dropdown>.`},{prop:`multiple`,attr:`multiple`,type:`boolean`,defaultValue:`false`,description:`Enable multi-select in SearchableDropdown.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value, index }`,description:`Fired when a <fwc-select> option is chosen.`},{event:`select`,reactProp:`onSelect`,payload:`{ selected: SearchableDropdownResult }`,description:`Fired when a <fwc-searchable-dropdown> item is chosen.`}]}},{slug:`typography`,title:`Typography`,category:`Display & Feedback`,description:`EDS v2 typography scale covering headings, ingress, body variants, captions, overlines, semantic colors, and line clamping.`,tags:[`fwc-typography`],webSubpath:`@equinor/fusion-components-web/typography`,reactSubpath:`@equinor/fusion-components-react/typography`,a2uiComponent:`Text`,api:{props:[{prop:`variant`,attr:`variant`,type:`'h1'–'h6' | 'ingress' | 'body_short' | 'body_long' | 'caption' | 'overline' | 'meta' | '*_bold' | '*_italic' | '*_link'`,defaultValue:`'body_short'`,description:`EDS v2 typographic preset.`},{prop:`as`,attr:`as`,type:`'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'`,description:`Optional semantic HTML element override.`},{prop:`tone / color`,attr:`tone / color`,type:`'default' | 'strong' | 'subtle' | 'primary' | 'accent' | 'danger' | 'warning' | 'success' | 'disabled'`,defaultValue:`'default'`,description:`EDS v2 semantic ink color.`},{prop:`bold / italic`,attr:`bold / italic`,type:`boolean`,defaultValue:`false`,description:`Force bold weight or italic style.`},{prop:`lines`,attr:`lines`,type:`number`,description:`Clamp text to a maximum number of lines with ellipsis.`},{prop:`noWrap / nowrap`,attr:`no-wrap / nowrap`,type:`boolean`,defaultValue:`false`,description:`Single-line truncation with ellipsis.`}],slots:[{slot:`default`,description:`Text content rendered inside the semantic element.`}]}},{slug:`banner`,title:`Banner`,category:`Display & Feedback`,description:`Accessible status and alert banners with EDS v2 semantic surfaces, default per-tone icons, actions slot, and optional dismiss control.`,tags:[`fwc-banner`],webSubpath:`@equinor/fusion-components-web/banner`,reactSubpath:`@equinor/fusion-components-react/banner`,stretchStage:!0,api:{props:[{prop:`tone / variant`,attr:`tone / variant`,type:`'info' | 'warning' | 'danger' | 'success' | 'neutral'`,defaultValue:`'info'`,description:`Semantic tone controlling surface, border, icon, and ARIA role.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name override (auto-defaults per tone).`},{prop:`message`,attr:`message`,type:`string`,description:`Fallback message text when no default slot content is supplied.`},{prop:`dismissible`,attr:`dismissible`,type:`boolean`,defaultValue:`false`,description:`Render a dismiss icon button.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ tone }`,description:`Fired when the dismiss button is clicked.`}],slots:[{slot:`icon`,description:`Custom leading icon (Banner.Icon in React).`},{slot:`default`,description:`Banner message content (Banner.Message in React).`},{slot:`actions`,description:`Trailing action buttons (Banner.Actions in React).`}]}},{slug:`card`,title:`Card`,category:`Display & Feedback`,description:`Structured EDS v2 surface container with semantic variants, elevation levels, inset padding, interactive keyboard/hover affordance, and header/media/actions slots.`,tags:[`fwc-card`],webSubpath:`@equinor/fusion-components-web/card`,reactSubpath:`@equinor/fusion-components-react/card`,a2uiComponent:`Card`,stretchStage:!0,api:{props:[{prop:`variant`,attr:`variant`,type:`'default' | 'info' | 'warning' | 'danger' | 'success'`,defaultValue:`'default'`,description:`EDS v2 surface and border palette.`},{prop:`elevation`,attr:`elevation`,type:`'none' | 'raised' | 'overlay'`,defaultValue:`'none'`,description:`Surface shadow elevation level.`},{prop:`padding`,attr:`padding`,type:`'none' | 'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Internal inset padding scale.`},{prop:`interactive / clickable`,attr:`interactive / clickable`,type:`boolean`,defaultValue:`false`,description:`Enable hover border highlight, focus ring, and Enter/Space activation.`},{prop:`heading / subheading`,attr:`heading / subheading`,type:`string`,description:`Built-in header title and subtitle when slot="header" is omitted.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, originalEvent }`,description:`Fired when an interactive card is clicked or activated via keyboard.`}],slots:[{slot:`media`,description:`Full-bleed top media region (Card.Media).`},{slot:`header`,description:`Header row (Card.Header / Card.HeaderTitle).`},{slot:`default`,description:`Body content (Card.Content).`},{slot:`actions`,description:`Footer actions row (Card.Actions).`}]}},{slug:`badge-chip`,title:`Badge & Chip`,category:`Display & Feedback`,description:`Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.`,tags:[`fwc-badge`,`fwc-chip`],webSubpath:`@equinor/fusion-components-web/badge`,reactSubpath:`@equinor/fusion-components-react/badge`,a2uiComponent:`Badge`,api:{props:[{prop:`tone`,attr:`tone`,type:`'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic tone for pill-mode <fwc-badge>.`},{prop:`emphasis`,attr:`emphasis`,type:`'subtle' | 'strong'`,defaultValue:`'subtle'`,description:`Muted surface vs solid emphasis pill.`},{prop:`circular`,attr:`circular`,type:`boolean`,defaultValue:`false`,description:`Enable circular overlay mode for anchoring to avatars/icons.`},{prop:`variant`,attr:`variant`,type:`'filled' | 'outlined'`,defaultValue:`'filled'`,description:`Surface variant on <fwc-chip>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 color palette on Chip and circular Badge.`},{prop:`removable`,attr:`removable`,type:`boolean`,defaultValue:`false`,description:`Show close button on <fwc-chip>.`}],events:[{event:`fusion-remove`,reactProp:`onFusionRemove`,payload:`{ value: string }`,description:`Fired when a removable chip close button is clicked.`}]}},{slug:`avatar`,title:`Avatar & Picture`,category:`Display & Feedback`,description:`Identity avatars with initials, photos, borders, and corner badge slots alongside responsive picture frames.`,tags:[`fwc-avatar`,`fwc-picture`],webSubpath:`@equinor/fusion-components-web/avatar`,reactSubpath:`@equinor/fusion-components-react/avatar`,api:{props:[{prop:`value`,attr:`value`,type:`string`,description:`Initials or character shown when no image src is provided.`},{prop:`src`,attr:`src`,type:`string`,description:`Image URL for Avatar or Picture.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`Solid fill or ring border color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Avatar diameter scale.`},{prop:`border`,attr:`border`,type:`boolean`,defaultValue:`false`,description:`Render colored ring border around canvas interior.`}],slots:[{slot:`badge`,description:`Anchor a circular <fwc-badge slot="badge"> around the avatar perimeter.`}]}},{slug:`progress`,title:`Progress & Skeleton`,category:`Display & Feedback`,description:`Circular, pulsing dots, and Equinor star progress indicators plus animated skeleton loading placeholders.`,tags:[`fwc-circular-progress`,`fwc-dots-progress`,`fwc-star-progress`,`fwc-skeleton`],webSubpath:`@equinor/fusion-components-web/progress-indicator`,reactSubpath:`@equinor/fusion-components-react/progress-indicator`,api:{props:[{prop:`color`,attr:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 step-9 indicator color (Star defaults to Equinor Energy Red).`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large' | number`,defaultValue:`'medium'`,description:`Named scale or pixel size on StarProgress.`},{prop:`variant`,attr:`variant`,type:`'text' | 'circle' | 'rectangle' | 'square'`,description:`Geometry shape on <fwc-skeleton>.`},{prop:`inactive`,attr:`inactive`,type:`boolean`,defaultValue:`false`,description:`Pause shimmer animation on <fwc-skeleton>.`}],tokens:[{token:`--fwc-skeleton-fill-color`,defaultValue:`var(--eds-color-bg-disabled)`,description:`Custom skeleton fill background.`},{token:`--fwc-star-progress-color`,defaultValue:`#ff1243`,description:`Override Equinor Energy Red star fill.`}]}},{slug:`utilities`,title:`Divider, Ripple & Intersection`,category:`Display & Feedback`,description:`Horizontal and vertical dividers, lightweight CSS interaction ripples, and viewport intersection observers.`,tags:[`fwc-divider`,`fwc-ripple`,`fwc-intersection`],webSubpath:`@equinor/fusion-components-web/divider`,reactSubpath:`@equinor/fusion-components-react/divider`,a2uiComponent:`Divider`,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Divider axis.`},{prop:`spacing`,attr:`spacing`,type:`'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Margin around the divider rule.`},{prop:`variant`,attr:`variant`,type:`'full' | 'list' | 'inset'`,defaultValue:`'full'`,description:`Inset rule style.`},{prop:`primary`,attr:`primary`,type:`boolean`,defaultValue:`false`,description:`Accent tint on <fwc-ripple>.`}]}},{slug:`list`,title:`List & List Items`,category:`Overlays & Lists`,description:`Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.`,tags:[`fwc-list`,`fwc-list-item`,`fwc-check-list-item`,`fwc-radio-list-item`],webSubpath:`@equinor/fusion-components-web/list`,reactSubpath:`@equinor/fusion-components-react/list`,stretchStage:!0,api:{props:[{prop:`activatable`,attr:`activatable`,type:`boolean`,defaultValue:`false`,description:`Highlight active selected row.`},{prop:`multi`,attr:`multi`,type:`boolean`,defaultValue:`false`,description:`Allow selecting multiple rows simultaneously.`},{prop:`twoline`,attr:`twoline`,type:`boolean`,defaultValue:`false`,description:`Enable secondary text line slot on list items.`},{prop:`hasMeta`,attr:`has-meta`,type:`boolean`,defaultValue:`false`,description:`Render trailing metadata slot.`}],events:[{event:`selected`,reactProp:`onSelected`,payload:`{ index, diff }`,description:`Fired when list selection updates.`}],slots:[{slot:`graphic`,description:`Leading icon or avatar.`},{slot:`secondary`,description:`Second line text when twoline is enabled.`},{slot:`meta`,description:`Trailing metadata or icon when has-meta is enabled.`}]}},{slug:`overlays`,title:`Popover & Menu`,category:`Overlays & Lists`,description:`Floating UI anchored popovers and dropdown menus with automatic flip/shift collision handling and zero Popper.js.`,tags:[`fwc-popover`,`fwc-menu`],webSubpath:`@equinor/fusion-components-web/popover`,reactSubpath:`@equinor/fusion-components-react/popover`,tallStage:!0,api:{props:[{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right' | 'bottom-start'`,defaultValue:`'bottom'`,description:`Floating UI anchor placement.`},{prop:`show`,attr:`show`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-popover>.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-menu>.`},{prop:`fullwidth`,attr:`fullwidth`,type:`boolean`,defaultValue:`false`,description:`Stretch menu surface width to match container.`}],slots:[{slot:`default`,description:`Trigger element on <fwc-popover>; list items on <fwc-menu>.`},{slot:`popover`,description:`Floating popover content (hidden cleanly until opened).`}]}},{slug:`dialog`,title:`Dialog`,category:`Overlays & Lists`,description:`Native HTML <dialog> modal with comfortable responsive sizing (sm/md/lg/full), Escape & backdrop dismissal, EDS v2 Light/Dark tokens, and compound React helpers.`,tags:[`fwc-dialog`],webSubpath:`@equinor/fusion-components-web/dialog`,reactSubpath:`@equinor/fusion-components-react/dialog`,api:{props:[{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controls whether the modal dialog is open.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,defaultValue:`'md'`,description:`Responsive width preset (sm: 420px, md: 560px, lg: 780px, full: calc(100vw - 3rem)).`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via backdrop click and Escape key.`},{prop:`closable / showClose`,attr:`closable / show-close`,type:`boolean`,defaultValue:`true`,description:`Renders the built-in top-right close icon button.`},{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`undefined`,description:`Heading text shown when slot="header" is not provided.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted whenever the dialog closes.`},{event:`cancel`,reactProp:`onCancel`,payload:`void`,description:`Cancelable event dispatched before Escape dismissal.`}],slots:[{slot:`header`,description:`Custom header content (or Dialog.Header / Dialog.Title).`},{slot:`(default)`,description:`Scrollable main dialog body content.`},{slot:`actions`,description:`Right-aligned footer action buttons (Dialog.Actions).`}],tokens:[{token:`--fwc-dialog-width`,defaultValue:`min(560px, calc(100vw - 2rem))`,description:`Override dialog panel width.`},{token:`--fwc-dialog-max-width`,defaultValue:`calc(100vw - 2rem)`,description:`Maximum dialog panel width.`},{token:`--fwc-dialog-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Native ::backdrop scrim color.`}]}},{slug:`side-sheet`,title:`SideSheet`,category:`Overlays & Lists`,description:`Slide-over right-anchored panel ported from @equinor/fusion-react-side-sheet with native Pointer Events drag resizing, fullscreen toggle, portal header offset, and full EDS v2 Light/Dark support.`,tags:[`fwc-side-sheet`],webSubpath:`@equinor/fusion-components-web/side-sheet`,reactSubpath:`@equinor/fusion-components-react/side-sheet`,api:{props:[{prop:`open / isOpen`,attr:`open / is-open`,type:`boolean`,defaultValue:`false`,description:`Controls visibility of the side sheet.`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via scrim click and Escape key.`},{prop:`modal`,attr:`modal`,type:`boolean`,defaultValue:`true`,description:`Renders backdrop scrim behind the side sheet when true.`},{prop:`minWidth`,attr:`min-width`,type:`number`,defaultValue:`480`,description:`Minimum panel width in pixels.`},{prop:`width / maxWidth`,attr:`width / max-width`,type:`number`,defaultValue:`minWidth / viewport`,description:`Optional initial width and upper resize bound in pixels.`},{prop:`enableFullscreen`,attr:`enable-fullscreen`,type:`boolean`,defaultValue:`false`,description:`Shows the built-in fullscreen toggle button in the header.`},{prop:`animated (React: animate)`,attr:`animate`,type:`boolean`,defaultValue:`true`,description:`Enables slide-in and scrim fade animations.`},{prop:`heading / subHeading / indicatorColor`,attr:`heading / sub-heading / indicator-color`,type:`string`,defaultValue:`undefined`,description:`Convenience header title, subtitle, and indicator accent bar color.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted when the side sheet closes.`},{event:`resize / fusion-resize`,reactProp:`onResize / onFusionResize`,payload:`{ width: number }`,description:`Emitted when left-edge pointer or keyboard resizing completes.`}],slots:[{slot:`indicator`,description:`Vertical colored accent bar (SideSheet.Indicator).`},{slot:`title`,description:`Header title (SideSheet.Title).`},{slot:`subtitle`,description:`Header subtitle (SideSheet.SubTitle).`},{slot:`actions`,description:`Header actions left of fullscreen/close (SideSheet.Actions).`},{slot:`(default)`,description:`Scrollable content body (SideSheet.Content).`}],tokens:[{token:`--fwc-side-sheet-top`,defaultValue:`var(--header-height, 0px)`,description:`Top offset below a Fusion Portal header.`},{token:`--fwc-side-sheet-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Backdrop scrim color in modal mode.`}]}},{slug:`tabs`,title:`Tabs`,category:`Overlays & Lists`,description:`Accessible EDS v2 tabs (<fwc-tabs>, <fwc-tab>, <fwc-tab-panel>) supporting left/right alignment, scrollable strips, fullWidth/minWidth variants, WAI-ARIA keyboard navigation, optional URL query-param sync, and React TabProvider / useActiveTab.`,tags:[`fwc-tabs`,`fwc-tab`,`fwc-tab-panel`],webSubpath:`@equinor/fusion-components-web/tabs`,reactSubpath:`@equinor/fusion-components-react/tabs`,stretchStage:!0,api:{props:[{prop:`activeIndex`,attr:`active-index`,type:`number`,defaultValue:`0`,description:`Zero-based index of the currently active tab.`},{prop:`activeTab`,attr:`active-tab`,type:`string | number`,description:`Active tab key or numeric index.`},{prop:`variant`,attr:`variant`,type:`'default' | 'fullWidth' | 'minWidth'`,defaultValue:`'default'`,description:`Tab strip width distribution mode.`},{prop:`scrollable`,attr:`scrollable`,type:`boolean`,defaultValue:`false`,description:`Allow horizontal scrolling when tabs overflow.`},{prop:`displayLine`,attr:`display-line`,type:`boolean`,defaultValue:`true`,description:`Display bottom divider line beneath the tab strip.`},{prop:`panelHeight`,attr:`panel-height`,type:`string`,description:`Optional fixed CSS height enabling vertical scrolling on tab panels.`},{prop:`urlParam`,attr:`url-param`,type:`string`,description:`Optional URL query parameter name to sync active tab state.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ index: number; tabKey?: string }`,description:`Dispatched when the active tab changes.`}],slots:[{slot:`tab`,description:`Left-aligned <fwc-tab> triggers (assigned automatically).`},{slot:`tab-right`,description:`Right-aligned <fwc-tab align="right"> triggers (assigned automatically).`},{slot:`panel`,description:`<fwc-tab-panel> content panels (assigned automatically).`}]}},{slug:`stepper`,title:`Stepper`,category:`Overlays & Lists`,description:`Multi-step workflow stepper (<fwc-stepper>, <fwc-step>) ported from @equinor/fusion-react-stepper with controlled/uncontrolled navigation, forceOrder sequential enforcement, horizontal and vertical layouts, custom step badges, and EDS v2 Light/Dark styling.`,tags:[`fwc-stepper`,`fwc-step`],webSubpath:`@equinor/fusion-components-web/stepper`,reactSubpath:`@equinor/fusion-components-react/stepper`,stretchStage:!0,api:{props:[{prop:`stepKey`,attr:`step-key`,type:`string`,description:`Controlled active step key.`},{prop:`initialStepKey`,attr:`initial-step-key`,type:`string`,description:`Initial active step key for uncontrolled usage.`},{prop:`forceOrder`,attr:`force-order`,type:`boolean`,defaultValue:`false`,description:`Disable direct step clicks and auto-complete prior steps.`},{prop:`hideNavButtons`,attr:`hide-nav-buttons`,type:`boolean`,defaultValue:`false`,description:`Hide built-in Previous and Next navigation buttons.`},{prop:`verticalSteps`,attr:`vertical-steps`,type:`boolean`,defaultValue:`false`,description:`Render step indicators vertically beside the content pane.`},{prop:`horizontalTitle`,attr:`horizontal-title`,type:`boolean`,defaultValue:`false`,description:`Place each step title inline beside its badge in horizontal layout.`},{prop:`divider`,attr:`divider`,type:`boolean`,defaultValue:`false`,description:`Render a border divider between the step bar and step content.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ stepKey: string; allSteps: StepKey[] }`,description:`Dispatched when the active step changes.`}],slots:[{slot:`default`,description:`<fwc-step> elements defining each step and its content.`},{slot:`badge`,description:`Optional custom badge slot on <fwc-step>.`}]}},{slug:`context-selector`,title:`ContextSelector`,category:`Fusion Domain`,description:`Fusion context picker combining a compact selected-context preview trigger, clear action (ctx-selector-clear), and async searchable dropdown styled with EDS v2 Light/Dark tokens.`,tags:[`fwc-context-selector`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/context-selector`,reactSubpath:`@equinor/fusion-components-react/context-selector`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`previewItem`,attr:`(property)`,type:`ContextResultItem | undefined`,description:`Currently active context item displayed in the preview trigger.`},{prop:`resolver`,attr:`(property)`,type:`ContextResolver | undefined`,description:`Async/sync resolver (alternatively supplied via ancestor ContextProvider / <fwc-searchable-dropdown-provider>).`},{prop:`placeholder`,attr:`placeholder`,type:`string`,defaultValue:`'Search context...'`,description:`Placeholder text displayed in the search input when open.`},{prop:`variant`,attr:`variant`,type:`'header' | 'page' | 'page-outlined' | 'page-dense'`,defaultValue:`'header'`,description:`Visual style forwarded to the inner <fwc-searchable-dropdown>.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables opening and clearing the context selector.`}],events:[{event:`select`,reactProp:`onSelect`,payload:`{ selected: ContextResult }`,description:`Dispatched when a user selects a context item from the dropdown.`},{event:`ctx-selector-clear`,reactProp:`onClearContext`,payload:`{ date?: number }`,description:`Dispatched when the active context is cleared via the clear button or clear().`},{event:`dropdownClosed`,reactProp:`onDropdownClosed`,payload:`{ date: number }`,description:`Dispatched when the inner searchable dropdown closes.`}]}},{slug:`filter`,title:`Filter`,category:`Fusion Domain`,description:`Modernized multi-facet React filter suite (FilterProvider, FilterPanel, CheckboxFilter, SearchFilter, SelectionChips, ClearFilterButton, and hooks) built on Fusion Web Components and EDS v2 tokens.`,tags:[`fwc-textinput`,`fwc-checkbox`,`fwc-chip`,`fwc-button`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/filter`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`data`,attr:`(FilterProvider)`,type:`TData[]`,description:`Source dataset managed by FilterProvider.`},{prop:`initialSelection`,attr:`(FilterProvider)`,type:`Partial<Record<string, unknown>>`,description:`Optional initial active selections keyed by filterKey.`},{prop:`showBar / showFilters / showSelection / showSelector`,attr:`(FilterPanel)`,type:`boolean`,defaultValue:`true / true / true / false`,description:`Controls visibility of the toolbar, facet panel, active selection chips, and facet visibility popover.`},{prop:`filterKey / title / selector / enableAll`,attr:`(CheckboxFilter)`,type:`string / string / keyof TData | fn / boolean`,description:`Configures a multi-select facet group with cross-filtered counts and optional Select all checkbox.`}],events:[{event:`useFilterData({ exclude })`,reactProp:`Hook`,payload:`TData[]`,description:`Returns the live filtered dataset (optionally excluding specified facets).`},{event:`useClearFilter()`,reactProp:`Hook`,payload:`{ clear, hasChanges, changed }`,description:`Clears all active selections and reports active filter state.`}]}},{slug:`layout-page`,title:`Layout & Page`,category:`Fusion Domain`,description:`Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.`,tags:[`fwc-layout`,`fwc-page`,`fwc-page-header`],webSubpath:`@equinor/fusion-components-web/layout`,reactSubpath:`@equinor/fusion-components-react/layout`,stretchStage:!0,api:{props:[{prop:`sidebar`,attr:`sidebar`,type:`boolean`,defaultValue:`false`,description:`Show the left sidebar column on <fwc-layout>.`},{prop:`title`,attr:`title`,type:`string`,description:`Primary page title on <fwc-page-header>.`},{prop:`subtitle`,attr:`subtitle`,type:`string`,description:`Secondary description on <fwc-page-header>.`}],slots:[{slot:`sidebar / content`,description:`Named layout regions on <fwc-layout>.`},{slot:`header / main / footer`,description:`Named page regions on <fwc-page>.`}]}},{slug:`dates`,title:`Date & DateRange`,category:`Fusion Domain`,description:`Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.`,tags:[`fwc-datetime`,`fwc-daterange`],webSubpath:`@equinor/fusion-components-web/date`,reactSubpath:`@equinor/fusion-components-react/date`,api:{props:[{prop:`date`,attr:`date`,type:`string | Date`,description:`ISO timestamp or Date rendered by <fwc-datetime>.`},{prop:`from / to`,attr:`from / to`,type:`string | Date`,description:`Start and end timestamps for <fwc-daterange>.`},{prop:`variant`,attr:`variant`,type:`'default' | 'distance' | 'relative'`,defaultValue:`'default'`,description:`Range formatting mode.`},{prop:`format`,attr:`format`,type:`string`,description:`Custom display format pattern.`}]}},{slug:`table`,title:`Table`,category:`Display & Feedback`,description:`Lightweight Lit 3 + EDS v2 structured table family with CSS table layout alignment, sticky headers, striping, dense mode, and keyboard-accessible column sorting.`,tags:[`fwc-table`,`fwc-table-head`,`fwc-table-body`,`fwc-table-row`,`fwc-table-header-cell`,`fwc-table-cell`],webSubpath:`@equinor/fusion-components-web/table`,reactSubpath:`@equinor/fusion-components-react/table`,stretchStage:!0,api:{props:[{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Reduces cell padding and typography size for compact tables.`},{prop:`striped`,attr:`striped`,type:`boolean`,defaultValue:`false`,description:`Applies subtle EDS v2 neutral canvas striping to even body rows.`},{prop:`stickyHeader`,attr:`sticky-header`,type:`boolean`,defaultValue:`false`,description:`Pins header cells to the top of the table scroll container.`},{prop:`bordered`,attr:`bordered`,type:`boolean`,defaultValue:`false`,description:`Renders subtle vertical column dividers between cells.`},{prop:`caption`,attr:`caption`,type:`string`,description:`Visible accessible table caption wired via aria-labelledby.`},{prop:`sortable`,attr:`sortable`,type:`boolean`,defaultValue:`false`,description:`Enables interactive sort button and aria-sort on <fwc-table-header-cell>.`},{prop:`sortDirection`,attr:`sort-direction`,type:`'none' | 'ascending' | 'descending'`,defaultValue:`'none'`,description:`Active sort state reflected to aria-sort on <fwc-table-header-cell>.`},{prop:`align`,attr:`align`,type:`'left' | 'center' | 'right'`,defaultValue:`'left'`,description:`Horizontal text alignment on header and body cells.`},{prop:`numeric`,attr:`numeric`,type:`boolean`,defaultValue:`false`,description:`Enables tabular-nums formatting on <fwc-table-cell>.`},{prop:`selected / interactive`,attr:`selected / interactive`,type:`boolean`,defaultValue:`false`,description:`Row highlight (aria-selected) and hover cursor states on <fwc-table-row>.`}],events:[{event:`sort`,reactProp:`onSort`,payload:`{ column: string; direction: 'ascending' | 'descending' }`,description:`Emitted by sortable <fwc-table-header-cell> on click, Enter, or Space (bubbles and composed).`}]}}].map(e=>[e.slug,e])),go=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#206f77"/><stop offset="100%" stop-color="#243746"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="380" cy="70" r="32" fill="#ff1243" opacity="0.9"/><path d="M0 190 Q120 135 240 175 T480 155 L480 240 L0 240 Z" fill="#12212c" opacity="0.75"/></svg>`),_o=[{id:`johan-sverdrup`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`troll-elec`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`dogger-bank`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`northern-lights`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`snohvit-future`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`},{id:`fusion-core`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`}];function vo(){return{initialResult:[{id:`sec-recent`,title:`Equinor Assets & Projects`,type:`section`,children:_o}],searchQuery:async e=>{let t=e.trim().toLowerCase();return t?_o.filter(e=>e.title?.toLowerCase().includes(t)||e.subTitle?.toLowerCase().includes(t)):_o}}}var yo=[{id:`js-p2`,name:`Johan Sverdrup Phase 2`,status:`Active`,discipline:`Subsea`,location:`Stavanger`},{id:`troll-a`,name:`Troll A Electrification`,status:`Active`,discipline:`Operations`,location:`Bergen`},{id:`hywind`,name:`Hywind Tampen Floating Wind`,status:`Active`,discipline:`Renewables`,location:`Bergen`},{id:`dogger`,name:`Dogger Bank Wind Farm`,status:`Planned`,discipline:`Renewables`,location:`UK`},{id:`nl-ccs`,name:`Northern Lights CO2 Terminal`,status:`Active`,discipline:`Low Carbon`,location:`Oslo`},{id:`snohvit`,name:`Snøhvit Future Compression`,status:`Maintenance`,discipline:`Operations`,location:`Hammerfest`},{id:`rosebank`,name:`Rosebank Subsea Tieback`,status:`Planned`,discipline:`Subsea`,location:`UK`},{id:`krafla`,name:`Krafla Unmanned Platform`,status:`Maintenance`,discipline:`Subsea`,location:`Stavanger`}],bo={Active:`success`,Planned:`info`,Maintenance:`warning`};function xo(){let e=zr();return(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,fontSize:`0.8125rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-secondary))`},children:[(0,T.jsxs)(`strong`,{"data-testid":`filter-result-count`,children:[`Showing `,e.length,` of `,yo.length,` assets`]}),(0,T.jsx)(`span`,{children:`Live multi-facet filtering`})]}),(0,T.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(230px, 1fr))`,gap:`8px`},children:[e.map(e=>(0,T.jsxs)(`div`,{"data-testid":`filter-row-${e.id}`,style:{padding:`10px 12px`,borderRadius:`6px`,border:`1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`,display:`flex`,flexDirection:`column`,gap:`4px`},children:[(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`8px`},children:[(0,T.jsx)(`strong`,{style:{fontSize:`0.84375rem`},children:e.name}),(0,T.jsx)(oe,{tone:bo[e.status],emphasis:`subtle`,size:`sm`,children:e.status})]}),(0,T.jsxs)(`div`,{style:{fontSize:`0.75rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:[e.discipline,` · `,e.location]})]},e.id)),e.length===0&&(0,T.jsx)(`div`,{style:{gridColumn:`1 / -1`,padding:`16px`,textAlign:`center`,fontSize:`0.84375rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:`No Equinor assets match the current filters.`})]})]})}function Q({label:e,checked:t,onChange:n}){return(0,T.jsxs)(`div`,{className:`doc-knob doc-knob--row`,children:[(0,T.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,T.jsx)(`button`,{type:`button`,role:`switch`,className:`doc-toggle`,"aria-label":e,"aria-checked":t,onClick:()=>n(!t)})]})}function $({label:e,value:t,options:n,onChange:r}){return(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,T.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":e,children:n.map(e=>(0,T.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":t===e,onClick:()=>r(e),children:e},e))})]})}function So({slug:e}){let t=ho.get(e),[n,r]=(0,C.useState)(`grid`),[i,a]=(0,C.useState)(`inherit`),[o,s]=(0,C.useState)(`props`),[c,l]=(0,C.useState)(``),[u,d]=(0,C.useState)(!1),[f,p]=(0,C.useState)([]),[se,ce]=(0,C.useState)(``),[le,ue]=(0,C.useState)(``),[de,fe]=(0,C.useState)(``),[pe,me]=(0,C.useState)(``),[he,ge]=(0,C.useState)(``),[_e,ve]=(0,C.useState)(``),[ye,be]=(0,C.useState)(``),[xe,Se]=(0,C.useState)(`Deploy release`),[_,Ce]=(0,C.useState)(`contained`),[we,Te]=(0,C.useState)(`primary`),[Ee,De]=(0,C.useState)(`md`),[v,Oe]=(0,C.useState)(!1),[ke,Ae]=(0,C.useState)(!1),[je,Me]=(0,C.useState)(!0),[Ne,Pe]=(0,C.useState)(!1),[Fe,Ie]=(0,C.useState)(`primary`),[y,Le]=(0,C.useState)(`medium`),[Re,ze]=(0,C.useState)(!1),[Be,Ve]=(0,C.useState)(!1),[He,b]=(0,C.useState)(!0),[Ue,We]=(0,C.useState)(!0),[x,Ze]=(0,C.useState)(!1),[S,Qe]=(0,C.useState)(!0),[et,tt]=(0,C.useState)(`north`),[nt,rt]=(0,C.useState)(!1),[w,it]=(0,C.useState)(`Facility name`),[at,ot]=(0,C.useState)(`Johan Sverdrup`),[st,E]=(0,C.useState)(!1),[lt,ut]=(0,C.useState)(!1),[dt,D]=(0,C.useState)(!0),[ft,pt]=(0,C.useState)(`EDS v2 tokenized field with live counter.`),[mt,ht]=(0,C.useState)(3),[gt,_t]=(0,C.useState)(!1),[yt,bt]=(0,C.useState)(!1),[xt,St]=(0,C.useState)(`search`),Ct=(0,C.useMemo)(()=>mo(),[]),[wt,Tt]=(0,C.useState)(`h3`),[Et,Dt]=(0,C.useState)(`default`),[O,Ot]=(0,C.useState)(!1),[k,kt]=(0,C.useState)(!1),[At,jt]=(0,C.useState)(!1),[Mt,A]=(0,C.useState)(`Johan Sverdrup Phase 2 Operations`),[Nt,j]=(0,C.useState)(`info`),[Pt,zt]=(0,C.useState)(!0),[Bt,Vt]=(0,C.useState)(`Telemetry pipeline synced 14 assets with zero warnings.`),[Ht,Ut]=(0,C.useState)(`default`),[M,N]=(0,C.useState)(`raised`),[Wt,Gt]=(0,C.useState)(`md`),[Kt,qt]=(0,C.useState)(!0),[Jt,Yt]=(0,C.useState)(`Johan Sverdrup`),[Xt,Zt]=(0,C.useState)(`North Sea · Production Active`),[Qt,$t]=(0,C.useState)(`success`),[P,en]=(0,C.useState)(`subtle`),[tn,nn]=(0,C.useState)(`md`),[rn,an]=(0,C.useState)(`Operational`),[on,sn]=(0,C.useState)(`filled`),[cn,ln]=(0,C.useState)(`primary`),[un,dn]=(0,C.useState)(`medium`),[fn,pn]=(0,C.useState)(!0),[mn,hn]=(0,C.useState)(`OR`),[gn,_n]=(0,C.useState)(`primary`),[F,vn]=(0,C.useState)(`medium`),[I,yn]=(0,C.useState)(!1),[bn,xn]=(0,C.useState)(!0),[Sn,Cn]=(0,C.useState)(`primary`),[wn,Tn]=(0,C.useState)(`medium`),[En,Dn]=(0,C.useState)(!1),[On,L]=(0,C.useState)(`horizontal`),[kn,An]=(0,C.useState)(`medium`),[jn,Mn]=(0,C.useState)(!1),[Nn,Pn]=(0,C.useState)(!0),[Fn,In]=(0,C.useState)(!1),[Ln,Rn]=(0,C.useState)(`bottom-start`),[zn,Bn]=(0,C.useState)(!1),[Vn,Hn]=(0,C.useState)(null),[Un,Wn]=(0,C.useState)(!1),[Gn,Kn]=(0,C.useState)(`md`),[qn,Jn]=(0,C.useState)(!0),[Yn,Xn]=(0,C.useState)(!0),[Zn,Qn]=(0,C.useState)(!1),[$n,er]=(0,C.useState)(!0),[tr,nr]=(0,C.useState)(!0),[rr,ir]=(0,C.useState)(!0),[ar,or]=(0,C.useState)(!0),[sr,cr]=(0,C.useState)(480),[lr,ur]=(0,C.useState)(`#007079`),[dr,fr]=(0,C.useState)(null),pr=(0,C.useMemo)(()=>vo(),[]),[mr,hr]=(0,C.useState)(`header`),[R,gr]=(0,C.useState)(`Search Equinor assets & projects...`),[_r,z]=(0,C.useState)(!1),[vr,B]=(0,C.useState)(_o[0]),[xr,Sr]=(0,C.useState)(!0),[V,Cr]=(0,C.useState)(!0),[wr,Tr]=(0,C.useState)(!0),[Er,Dr]=(0,C.useState)(!0),[Or,kr]=(0,C.useState)(!0),[Mr,Nr]=(0,C.useState)(`default`),[Pr,Fr]=(0,C.useState)(!0),[Ir,Rr]=(0,C.useState)(!1),[zr,Br]=(0,C.useState)(!0),[Vr,Hr]=(0,C.useState)(!1),[Ur,Wr]=(0,C.useState)(!1),[Kr,qr]=(0,C.useState)(!1),[Jr,Xr]=(0,C.useState)(!1),[Zr,Qr]=(0,C.useState)(!1),[$r,ei]=(0,C.useState)(!1),[H,ni]=(0,C.useState)(!0),[U,ri]=(0,C.useState)(!0),[oi,si]=(0,C.useState)(!1),[ci,li]=(0,C.useState)(!0),[ui,fi]=(0,C.useState)(!0),[pi,mi]=(0,C.useState)(!1),[W,xi]=(0,C.useState)(!0),[Si,Ci]=(0,C.useState)(!0),[wi,Ti]=(0,C.useState)(`asset`),[Ei,Di]=(0,C.useState)(`ascending`),[Ai,ji]=(0,C.useState)(`Johan Sverdrup`),[G,Mi]=(0,C.useState)(!0),[K,Fi]=(0,C.useState)(`datetime`),q=(0,C.useCallback)((e,t)=>{let n=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),r=t===void 0?void 0:JSON.stringify(t);p(t=>[{id:Date.now()+Math.random(),time:n,name:e,detail:r},...t].slice(0,20))},[]),Ii=()=>{ce(``),ue(``),fe(``),me(``),ge(``),ve(``),be(``)},J=()=>{Se(`Deploy release`),Ce(`contained`),Te(`primary`),De(`md`),Oe(!1),Ae(!1),Me(!0),Pe(!1),Ie(`primary`),Le(`medium`),ze(!1),Ve(!1),b(!0),We(!0),Ze(!1),Qe(!0),tt(`north`),rt(!1),E(!1),ut(!1),D(!0),_t(!1),bt(!1),Tt(`h3`),Dt(`default`),Ot(!1),kt(!1),jt(!1),A(`Johan Sverdrup Phase 2 Operations`),j(`info`),zt(!0),Vt(`Telemetry pipeline synced 14 assets with zero warnings.`),Ut(`default`),N(`raised`),Gt(`md`),qt(!0),Yt(`Johan Sverdrup`),Zt(`North Sea · Production Active`),$t(`success`),en(`subtle`),nn(`md`),sn(`filled`),ln(`primary`),dn(`medium`),pn(!0),_n(`primary`),vn(`medium`),yn(!1),xn(!0),Cn(`primary`),Tn(`medium`),Dn(!1),L(`horizontal`),An(`medium`),Mn(!1),Pn(!0),In(!1),Rn(`bottom-start`),Bn(!1),Nr(`default`),Fr(!0),Rr(!1),Br(!0),Hr(!1),Wr(!1),qr(!1),Xr(!1),Qr(!1),ei(!1),ni(!0),ri(!0),Mi(!0),Fi(`datetime`)},zi=()=>{l(``),r(`grid`),a(`inherit`),Ii(),J(),typeof window<`u`&&window.location.search&&window.history.replaceState(null,``,window.location.pathname)},[Bi,Vi]=(0,C.useState)(!1);(0,C.useEffect)(()=>{if(typeof window>`u`)return;let t=new URLSearchParams(window.location.search),n=t.get(`theme`);(n===`light`||n===`dark`||n===`inherit`)&&a(n);let i=t.get(`bg`);if((i===`surface`||i===`canvas`||i===`grid`)&&r(i),e===`button`){let e=t.get(`variant`);(e===`contained`||e===`outlined`||e===`ghost`)&&Ce(e);let n=t.get(`color`);(n===`primary`||n===`secondary`||n===`danger`)&&Te(n);let r=t.get(`size`);(r===`sm`||r===`md`||r===`lg`)&&De(r),t.get(`dense`)===`1`&&Oe(!0),t.get(`disabled`)===`1`&&Ae(!0)}else if(e===`icon-button`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&Ie(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Le(n),t.get(`rounded`)===`1`&&ze(!0),t.get(`disabled`)===`1`&&Ve(!0),t.get(`toggle`)===`0`&&b(!1)}else if(e===`selection-controls`)t.get(`checked`)===`0`&&We(!1),t.get(`indeterminate`)===`1`&&Ze(!0),t.get(`switch`)===`0`&&Qe(!1),t.get(`disabled`)===`1`&&rt(!0);else if(e===`text-inputs`)t.get(`outlined`)===`1`&&E(!0),t.get(`error`)===`1`&&ut(!0);else if(e===`select`)t.get(`outlined`)===`1`&&_t(!0),t.get(`disabled`)===`1`&&bt(!0);else if(e===`badge-chip`){let e=t.get(`tone`);(e===`neutral`||e===`accent`||e===`info`||e===`success`||e===`warning`||e===`danger`)&&$t(e);let n=t.get(`emphasis`);(n===`subtle`||n===`strong`)&&en(n);let r=t.get(`chipVariant`);(r===`filled`||r===`outlined`)&&sn(r)}else if(e===`avatar`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&_n(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`)&&vn(n),t.get(`border`)===`1`&&yn(!0),t.get(`badge`)===`0`&&xn(!1)}else if(e===`progress`){let e=t.get(`color`);(e===`primary`||e===`neutral`||e===`success`||e===`warning`||e===`danger`)&&Cn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Tn(n),t.get(`inactive`)===`1`&&Dn(!0)}else if(e===`overlays`){let e=t.get(`placement`);(e===`top`||e===`bottom`||e===`left`||e===`right`||e===`bottom-start`||e===`bottom-end`||e===`top-start`||e===`top-end`)&&Rn(e),t.get(`popover`)===`1`&&In(!0),t.get(`menu`)===`1`&&Bn(!0)}else if(e===`dates`){let e=t.get(`range`);(e===`datetime`||e===`distance`||e===`relative`)&&Fi(e)}Vi(!0)},[e]),(0,C.useEffect)(()=>{if(!Bi||typeof window>`u`)return;let t=new URLSearchParams;i!==`inherit`&&t.set(`theme`,i),n!==`grid`&&t.set(`bg`,n),e===`button`?(_!==`contained`&&t.set(`variant`,_),we!==`primary`&&t.set(`color`,we),Ee!==`md`&&t.set(`size`,Ee),v&&t.set(`dense`,`1`),ke&&t.set(`disabled`,`1`)):e===`icon-button`?(Fe!==`primary`&&t.set(`color`,Fe),y!==`medium`&&t.set(`size`,y),Re&&t.set(`rounded`,`1`),Be&&t.set(`disabled`,`1`),He||t.set(`toggle`,`0`)):e===`selection-controls`?(Ue||t.set(`checked`,`0`),x&&t.set(`indeterminate`,`1`),S||t.set(`switch`,`0`),nt&&t.set(`disabled`,`1`)):e===`text-inputs`?(st&&t.set(`outlined`,`1`),lt&&t.set(`error`,`1`)):e===`select`?(gt&&t.set(`outlined`,`1`),yt&&t.set(`disabled`,`1`)):e===`badge-chip`?(Qt!==`success`&&t.set(`tone`,Qt),P!==`subtle`&&t.set(`emphasis`,P),on!==`filled`&&t.set(`chipVariant`,on)):e===`avatar`?(gn!==`primary`&&t.set(`color`,gn),F!==`medium`&&t.set(`size`,F),I&&t.set(`border`,`1`),bn||t.set(`badge`,`0`)):e===`progress`?(Sn!==`primary`&&t.set(`color`,Sn),wn!==`medium`&&t.set(`size`,wn),En&&t.set(`inactive`,`1`)):e===`overlays`?(Ln!==`bottom-start`&&t.set(`placement`,Ln),Fn&&t.set(`popover`,`1`),zn&&t.set(`menu`,`1`)):e===`dates`&&K!==`datetime`&&t.set(`range`,K);let r=t.toString(),a=r?`${window.location.pathname}?${r}`:window.location.pathname;a!==`${window.location.pathname}${window.location.search}`&&window.history.replaceState(null,``,a)},[Bi,e,i,n,_,we,Ee,v,ke,Fe,y,Re,Be,He,Ue,x,S,nt,st,lt,gt,yt,Qt,P,on,gn,F,I,bn,Sn,wn,En,Ln,Fn,zn,K]);let Hi=(()=>{switch(e){case`button`:return[{id:`primary`,label:`Primary CTA`,apply:()=>{Ce(`contained`),Te(`primary`),De(`md`),Oe(!1),Ae(!1),Me(!0)}},{id:`danger`,label:`Danger + Icon`,apply:()=>{Ce(`contained`),Te(`danger`),De(`md`),Oe(!1),Ae(!1),Me(!0)}},{id:`outlined`,label:`Outlined Secondary`,apply:()=>{Ce(`outlined`),Te(`secondary`),Oe(!1),Ae(!1)}},{id:`dense`,label:`Dense Toolbar`,apply:()=>{Ce(`ghost`),Te(`primary`),De(`sm`),Oe(!0),Ae(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>{Ce(`contained`),Ae(!0)}}];case`icon-button`:return[{id:`primary`,label:`Primary Action`,apply:()=>{Ie(`primary`),Le(`medium`),ze(!1),Ve(!1),b(!0)}},{id:`danger-round`,label:`Danger Rounded`,apply:()=>{Ie(`danger`),ze(!0),Ve(!1)}},{id:`toggle-off`,label:`Toggle Off`,apply:()=>{b(!1),Ve(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>Ve(!0)}];case`selection-controls`:return[{id:`active`,label:`All Active`,apply:()=>{We(!0),Ze(!1),Qe(!0),rt(!1)}},{id:`indeterminate`,label:`Indeterminate`,apply:()=>{Ze(!0),rt(!1)}},{id:`disabled`,label:`Disabled Group`,apply:()=>rt(!0)}];case`text-inputs`:return[{id:`filled`,label:`Default Filled`,apply:()=>{E(!1),ut(!1),D(!0)}},{id:`outlined`,label:`Outlined + Counter`,apply:()=>{E(!0),ut(!1),D(!0)}},{id:`error`,label:`Error State`,apply:()=>{ut(!0)}}];case`select`:return[{id:`std`,label:`Standard`,apply:()=>{_t(!1),bt(!1),St(`search`)}},{id:`outlined`,label:`Outlined + List Icon`,apply:()=>{_t(!0),bt(!1),St(`list`)}},{id:`disabled`,label:`Disabled`,apply:()=>bt(!0)}];case`typography`:return[{id:`heading`,label:`Section Heading`,apply:()=>{Tt(`h3`),Dt(`default`),Ot(!1),kt(!1),jt(!1)}},{id:`accent-overline`,label:`Accent Overline`,apply:()=>{Tt(`overline`),Dt(`accent`),Ot(!1),kt(!1),jt(!1)}},{id:`danger-caption`,label:`Danger Caption`,apply:()=>{Tt(`caption`),Dt(`danger`),Ot(!1),kt(!1),jt(!1)}}];case`banner`:return[{id:`info`,label:`Info Notice`,apply:()=>{j(`info`),zt(!0)}},{id:`warning`,label:`Warning Alert`,apply:()=>{j(`warning`),zt(!0)}},{id:`danger`,label:`Danger Alert`,apply:()=>{j(`danger`),zt(!0)}},{id:`success`,label:`Success Confirmation`,apply:()=>{j(`success`),zt(!1)}}];case`card`:return[{id:`raised`,label:`Raised Interactive`,apply:()=>{Ut(`default`),N(`raised`),Gt(`md`),qt(!0)}},{id:`info`,label:`Info Surface`,apply:()=>{Ut(`info`),N(`none`),Gt(`md`),qt(!1)}},{id:`overlay`,label:`Overlay Large`,apply:()=>{Ut(`default`),N(`overlay`),Gt(`lg`),qt(!0)}}];case`badge-chip`:return[{id:`operational`,label:`Operational`,apply:()=>{$t(`success`),en(`subtle`),an(`Operational`),sn(`filled`),ln(`primary`)}},{id:`warning`,label:`Warning Strong`,apply:()=>{$t(`warning`),en(`strong`),an(`Degraded`),sn(`filled`),ln(`warning`)}},{id:`danger`,label:`Danger Alert`,apply:()=>{$t(`danger`),en(`strong`),an(`Incident`),sn(`outlined`),ln(`danger`)}}];case`avatar`:return[{id:`badge`,label:`With Status Badge`,apply:()=>{_n(`primary`),vn(`medium`),yn(!1),xn(!0)}},{id:`bordered`,label:`Bordered Large`,apply:()=>{_n(`primary`),vn(`large`),yn(!0),xn(!0)}},{id:`danger`,label:`Danger Accent`,apply:()=>{_n(`danger`),yn(!1)}}];case`progress`:return[{id:`primary`,label:`Primary Loaders`,apply:()=>{Cn(`primary`),Tn(`medium`),Dn(!1)}},{id:`large`,label:`Large Scale`,apply:()=>{Cn(`primary`),Tn(`large`),Dn(!1)}},{id:`paused`,label:`Paused Skeletons`,apply:()=>Dn(!0)}];case`overlays`:return[{id:`pop-bottom`,label:`Open Popover (Bottom)`,apply:()=>{Rn(`bottom-start`),In(!0),Bn(!1)}},{id:`pop-top`,label:`Popover (Top)`,apply:()=>{Rn(`top`),In(!0),Bn(!1)}},{id:`menu`,label:`Open Menu`,apply:()=>{In(!1),Bn(!0)}}];case`dialog`:return[{id:`dlg-md`,label:`Medium (560px)`,apply:()=>{Kn(`md`),Jn(!0),Xn(!0),Wn(!0)}},{id:`dlg-lg`,label:`Large Form (780px)`,apply:()=>{Kn(`lg`),Jn(!0),Xn(!0),Wn(!0)}},{id:`dlg-blocking`,label:`Non-dismissible`,apply:()=>{Kn(`sm`),Jn(!1),Xn(!1),Wn(!0)}}];case`side-sheet`:return[{id:`ss-default`,label:`Default (480px + Fullscreen)`,apply:()=>{cr(480),nr(!0),er(!0),ir(!0),ur(`#007079`),Qn(!0)}},{id:`ss-wide`,label:`Wide Inspector (640px)`,apply:()=>{cr(640),nr(!0),ir(!0),ur(`#243746`),Qn(!0)}},{id:`ss-nonblocking`,label:`Non-blocking Docked`,apply:()=>{cr(420),nr(!1),er(!0),ur(`#eb0000`),Qn(!0)}}];case`dates`:return[{id:`dt`,label:`DateTime`,apply:()=>Fi(`datetime`)},{id:`dist`,label:`Distance`,apply:()=>Fi(`distance`)},{id:`rel`,label:`Relative`,apply:()=>Fi(`relative`)}];default:return[]}})(),Y={};se&&(Y[`--eds-color-bg-accent-fill-emphasis-default`]=se),le&&(Y[`--eds-spacing-border-radius-rounded`]=le),de&&(Y[`--fwc-star-progress-color`]=de),pe&&(Y[`--fwc-skeleton-fill-color`]=pe),he&&(Y[`--fwc-avatar-size`]=he),_e&&(Y[`--fwc-checkbox-size`]=_e),ye&&(Y[`--fwc-chip-size`]=ye);let Ui=Object.keys(Y).length>0;if(!t)return null;let Wi=(()=>{switch(e){case`button`:{let e=[`variant="${_}"`,`color="${we}"`,Ee===`md`?``:`size="${Ee}"`,v?`dense`:``,je?`icon="notifications"`:``,je&&Ne?`trailing-icon`:``,ke?`disabled`:``].filter(Boolean).join(` `);return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/button';\n\n<fwc-button ${e}>${xe}</fwc-button>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Button } from '@equinor/fusion-components-react/button';\n\n<Button\n  variant="${_}"\n  color="${we}"\n  size="${Ee}"${v?`
  dense`:``}${je?`
  icon="notifications"`:``}${je&&Ne?`
  trailingIcon`:``}${ke?`
  disabled`:``}\n  onFusionClick={(e) => console.log(e.detail)}\n>\n  ${xe}\n</Button>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<!-- Option A: One-script autoloader + scoped <fwc-theme> -->\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n<!-- Option B: One-by-one code-split entries (shared Lit chunk) -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script> -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"><\/script> -->\n\n<fwc-theme color-scheme="light">\n  <fwc-button ${e}>${xe}</fwc-button>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`cta_btn`,component:`Button`,variant:_===`ghost`?`ghost`:we===`danger`?`danger`:we===`secondary`?`secondary`:`primary`,size:Ee,child:`cta_label`,action:{event:{name:`deploy_release`}}},null,2)}]}case`icon-button`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/icon-button';\n\n<fwc-icon-button icon="notifications" color="${Fe}" size="${y}"${Re?` rounded`:``}${Be?` disabled`:``}></fwc-icon-button>\n<fwc-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${y}"${Re?` rounded`:``}${He?` on`:``}></fwc-icon-button-toggle>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { IconButton, IconButtonToggle } from '@equinor/fusion-components-react/icon-button';\n\n<IconButton icon="notifications" color="${Fe}" size="${y}"${Re?` rounded`:``}${Be?` disabled`:``} />\n<IconButtonToggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="${y}"${Re?` rounded`:``}${He?` on`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon-button.js"><\/script>\n\n<fwc-theme>\n  <fwc-icon-button icon="notifications" color="${Fe}" size="${y}"></fwc-icon-button>\n</fwc-theme>`}];case`selection-controls`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fwc-checkbox${Ue?` checked`:``}${x?` indeterminate`:``}${nt?` disabled`:``}></fwc-checkbox>\n<fwc-switch${S?` selected`:``}${nt?` disabled`:``}></fwc-switch>\n<fwc-radio name="basin" value="north"${et===`north`?` checked`:``}></fwc-radio>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${Ue}} indeterminate={${x}} disabled={${nt}} />\n<Switch selected={${S}} disabled={${nt}} />\n<Radio name="basin" value="north" checked={${et===`north`}} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-checkbox${Ue?` checked`:``}></fwc-checkbox>\n  <fwc-switch${S?` selected`:``}></fwc-switch>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`confirm`,component:`CheckBox`,label:`Enable strict EDS v2 tokens`,value:{"@path":`/enabled`}},null,2)}];case`text-inputs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fwc-textinput label="${w}" value="${at}"${st?` outlined`:``}${lt?` error-message="Required field"`:``}${dt?` char-counter max-length="40"`:``}></fwc-textinput>\n<fwc-textarea label="Notes" rows="${mt}"${st?` outlined`:``}></fwc-textarea>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${w}"\n  value="${at}"${st?`
  outlined`:``}${lt?`
  errorMessage="Required field"`:``}${dt?`
  charCounter
  maxLength={40}`:``}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/textinput.js"><\/script>\n\n<fwc-theme>\n  <fwc-textinput label="${w}" value="${at}"${st?` outlined`:``}></fwc-textinput>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`facility`,component:`TextField`,label:w,variant:`shortText`,value:{"@path":`/facility`}},null,2)}];case`select`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-select label="Environment"${gt?` outlined`:``}${yt?` disabled`:``}>\n  <fwc-list-item value="prod" selected>Production</fwc-list-item>\n  <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  <fwc-list-item value="ci">Continuous Integration</fwc-list-item>\n</fwc-select>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Select, ListItem } from '@equinor/fusion-components-react';\n\n<Select label="Environment"${gt?` outlined`:``}${yt?` disabled`:``}>\n  <ListItem value="prod" selected>Production</ListItem>\n  <ListItem value="qa">Quality Assurance</ListItem>\n</Select>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/select.js"><\/script>\n\n<fwc-theme>\n  <fwc-select label="Environment"${gt?` outlined`:``}${yt?` disabled`:``}>\n    <fwc-list-item value="prod" selected>Production</fwc-list-item>\n    <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  </fwc-select>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`env_picker`,component:`ChoicePicker`,label:`Environment`,variant:`mutuallyExclusive`,value:{"@path":`/env`},options:[{label:`Production`,value:`prod`},{label:`QA`,value:`qa`}]},null,2)}];case`typography`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/typography';\n\n<fwc-typography variant="${wt}"${Et==="default"?``:` tone="${Et}"`}${O?` bold`:``}${k?` italic`:``}${At?` no-wrap`:``}>${Mt}</fwc-typography>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Typography } from '@equinor/fusion-components-react/typography';\n\n<Typography variant="${wt}"${Et==="default"?``:` tone="${Et}"`}${O?` bold`:``}${k?` italic`:``}${At?` noWrap`:``}>\n  ${Mt}\n</Typography>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/typography.js"><\/script>\n\n<fwc-theme>\n  <fwc-typography variant="${wt}">${Mt}</fwc-typography>\n</fwc-theme>`}];case`banner`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/banner';\n\n<fwc-banner tone="${Nt}"${Pt?` dismissible`:``}>\n  ${Bt}\n  <fwc-button slot="actions" variant="outlined" size="sm">Inspect</fwc-button>\n</fwc-banner>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Banner } from '@equinor/fusion-components-react/banner';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Banner tone="${Nt}"${Pt?` dismissible onClose={(e) => console.log(e.detail)}`:``}>\n  <Banner.Message>${Bt}</Banner.Message>\n  <Banner.Actions>\n    <Button variant="outlined" size="sm">Inspect</Button>\n  </Banner.Actions>\n</Banner>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/banner.js"><\/script>\n\n<fwc-theme>\n  <fwc-banner tone="${Nt}"${Pt?` dismissible`:``}>${Bt}</fwc-banner>\n</fwc-theme>`}];case`card`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/card';\n\n<fwc-card variant="${Ht}" elevation="${M}" padding="${Wt}"${Kt?` interactive`:``} heading="${Jt}" subheading="${Xt}">\n  <p>Structured EDS v2 card surface with slots for media, header, body, and actions.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined" size="sm">Open</fwc-button>\n  </div>\n</fwc-card>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Card } from '@equinor/fusion-components-react/card';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Card variant="${Ht}" elevation="${M}" padding="${Wt}"${Kt?` interactive onFusionClick={(e) => console.log(e.detail)}`:``} heading="${Jt}" subheading="${Xt}">\n  <Card.Content>Structured EDS v2 card surface.</Card.Content>\n  <Card.Actions>\n    <Button variant="outlined" size="sm">Open</Button>\n  </Card.Actions>\n</Card>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/card.js"><\/script>\n\n<fwc-theme>\n  <fwc-card variant="${Ht}" elevation="${M}" heading="${Jt}">Card body</fwc-card>\n</fwc-theme>`}];case`badge-chip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fwc-badge tone="${Qt}" emphasis="${P}" size="${tn}">${rn}</fwc-badge>\n<fwc-chip variant="${on}" color="${cn}" size="${un}" value="North Sea"${fn?` removable`:``}></fwc-chip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Badge, Chip } from '@equinor/fusion-components-react';\n\n<Badge tone="${Qt}" emphasis="${P}" size="${tn}">${rn}</Badge>\n<Chip variant="${on}" color="${cn}" size="${un}" value="North Sea"${fn?` removable`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/chip.js"><\/script>\n\n<fwc-theme>\n  <fwc-badge tone="${Qt}" emphasis="${P}">${rn}</fwc-badge>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`status`,component:`Badge`,text:rn,tone:Qt,emphasis:P},null,2)}];case`overlays`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fwc-popover placement="${Ln}"${Fn?` show`:``}>\n  <fwc-button variant="outlined">Toggle popover</fwc-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fwc-popover>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Popover, Button } from '@equinor/fusion-components-react';\n\n<Popover placement="${Ln}" show={open}>\n  <Button variant="outlined" onFusionClick={() => setOpen(!open)}>Toggle popover</Button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</Popover>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/popover.js"><\/script>\n\n<fwc-theme>\n  <fwc-popover placement="${Ln}">\n    <fwc-button variant="outlined">Toggle popover</fwc-button>\n    <div slot="popover">Anchored via @floating-ui/dom</div>\n  </fwc-popover>\n</fwc-theme>`}];case`dialog`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/dialog';\nimport '@equinor/fusion-components-web/button';\n\n<fwc-dialog\n  size="${Gn}"${Un?`
  open`:``}${qn?``:`
  dismissible="false"`}${Yn?``:`
  closable="false"`}\n  heading="Publish delivery plan"\n>\n  <p>Confirm the changes before publishing to GitHub.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined">Cancel</fwc-button>\n    <fwc-button variant="contained">Publish</fwc-button>\n  </div>\n</fwc-dialog>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Dialog } from '@equinor/fusion-components-react/dialog';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Dialog\n  open={open}\n  size="${Gn}"\n  isDismissable={${qn}}\n  closable={${Yn}}\n  onClose={() => setOpen(false)}\n>\n  <Dialog.Header>\n    <Dialog.Title>Publish delivery plan</Dialog.Title>\n  </Dialog.Header>\n  <Dialog.CustomContent>\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </Dialog.CustomContent>\n  <Dialog.Actions>\n    <Button variant="outlined" onFusionClick={() => setOpen(false)}>Cancel</Button>\n    <Button variant="contained" onFusionClick={() => setOpen(false)}>Publish</Button>\n  </Dialog.Actions>\n</Dialog>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-dialog open size="${Gn}" heading="Publish delivery plan">\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </fwc-dialog>\n</fwc-theme>`}];case`side-sheet`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/side-sheet';\n\n<fwc-side-sheet${Zn?`
  open`:``}\n  min-width="${sr}"${$n?``:`
  dismissible="false"`}${tr?``:`
  modal="false"`}${rr?`
  enable-fullscreen`:``}${ar?``:`
  animate="false"`}\n  indicator-color="${lr}"\n  heading="Artifact Inspector"\n  sub-heading="Drag the left edge to resize"\n>\n  <p>Inspect details without leaving the main workspace.</p>\n</fwc-side-sheet>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SideSheet } from '@equinor/fusion-components-react/side-sheet';\n\n<SideSheet\n  isOpen={open}\n  isDismissable={${$n}}\n  modal={${tr}}\n  minWidth={${sr}}\n  enableFullscreen={${rr}}\n  animate={${ar}}\n  onClose={() => setOpen(false)}\n>\n  <SideSheet.Indicator color="${lr}" />\n  <SideSheet.Title title="Artifact Inspector" />\n  <SideSheet.SubTitle subTitle="Drag the left edge to resize" />\n  <SideSheet.Content>\n    <p>Inspect details without leaving the main workspace.</p>\n  </SideSheet.Content>\n</SideSheet>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-side-sheet open min-width="${sr}" enable-fullscreen heading="Artifact Inspector">\n    <p>Drag the left edge handle to resize.</p>\n  </fwc-side-sheet>\n</fwc-theme>`}];case`context-selector`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/context-selector';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-searchable-dropdown-provider>\n  <fwc-context-selector\n    variant="${mr}"\n    placeholder="${R}"${_r?`
    disabled`:``}\n  ></fwc-context-selector>\n</fwc-searchable-dropdown-provider>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import {\n  ContextProvider,\n  ContextSearch,\n} from '@equinor/fusion-components-react/context-selector';\n\n<ContextProvider resolver={resolver}>\n  <ContextSearch\n    variant="${mr}"\n    placeholder="${R}"${_r?`
    disabled`:``}\n    previewItem={selected}\n    onSelect={(e) => setSelected(e.detail.selected[0])}\n    onClearContext={() => setSelected(undefined)}\n  />\n</ContextProvider>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-context-selector variant="${mr}" placeholder="${R}"></fwc-context-selector>\n</fwc-theme>`}];case`filter`:return[{id:`react`,label:`React Filter Suite`,language:`tsx`,code:`import {\n  FilterProvider,\n  FilterPanel,\n  CheckboxFilter,\n  useFilterData,\n} from '@equinor/fusion-components-react/filter';\n\n<FilterProvider data={assets} initialSelection={{ status: new Set(['Active']) }}>\n  <FilterPanel\n    showBar={${xr}}\n    showFilters={${V}}\n    showSelection={${wr}}\n    showSelector={${Er}}\n  >\n    <CheckboxFilter filterKey="status" title="Status" enableAll={${Or}} />\n    <CheckboxFilter filterKey="discipline" title="Discipline" enableAll={${Or}} />\n    <CheckboxFilter filterKey="location" title="Location" />\n  </FilterPanel>\n  <FilteredAssetGrid />\n</FilterProvider>`},{id:`html`,label:`Hooks API`,language:`tsx`,code:`import {
  useFilterData,
  useFilterSelection,
  useClearFilter,
} from '@equinor/fusion-components-react/filter';

function FilteredAssetGrid() {
  const items = useFilterData<Asset>();
  const { clear, hasChanges } = useClearFilter();
  return <div>{items.length} matching assets</div>;
}`}];case`tabs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/tabs';\n\n<fwc-tabs variant="${Mr}"${Ir?` scrollable`:``}${Pr?``:` display-line="false"`}${Vr?` panel-height="140px"`:``}>\n  <fwc-tab tab-key="overview">Overview</fwc-tab>\n  <fwc-tab tab-key="telemetry">Telemetry</fwc-tab>\n  <fwc-tab tab-key="audit"${Ur?` disabled`:``}>Audit Log</fwc-tab>\n  <fwc-tab tab-key="settings"${zr?` align="right"`:``}>Settings</fwc-tab>\n  <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="telemetry">Telemetry content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="audit">Audit log content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n</fwc-tabs>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Tabs, Tab } from '@equinor/fusion-components-react/tabs';\n\n<Tabs variant="${Mr}"${Ir?` scrollable`:``}${Pr?``:` displayLine={false}`}${Vr?` panelHeight="140px"`:``} onChange={(e) => console.log(e.detail)}>\n  <Tab tabKey="overview" title="Overview">Overview content</Tab>\n  <Tab tabKey="telemetry" title="Telemetry">Telemetry content</Tab>\n  <Tab tabKey="audit" title="Audit Log"${Ur?` disabled`:``}>Audit log content</Tab>\n  <Tab tabKey="settings" title="Settings"${zr?` right`:``}>Settings content</Tab>\n</Tabs>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-tabs variant="${Mr}">\n    <fwc-tab tab-key="overview">Overview</fwc-tab>\n    <fwc-tab tab-key="settings" align="right">Settings</fwc-tab>\n    <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n    <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n  </fwc-tabs>\n</fwc-theme>`}];case`stepper`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/stepper';\n\n<fwc-stepper initial-step-key="config"${Kr?` force-order`:``}${Jr?` hide-nav-buttons`:``}${Zr?` vertical-steps`:``}${$r?` horizontal-title`:``}${H?` divider`:``}>\n  <fwc-step step-key="config" title="Configure" description="Select target environment"${U?` done`:``}>\n    <p>Configure deployment parameters and target cluster.</p>\n  </fwc-step>\n  <fwc-step step-key="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts and telemetry checks.</p>\n  </fwc-step>\n  <fwc-step step-key="release" title="Release" description="Publish to Fusion Portal">\n    <p>Review release notes and publish to production.</p>\n  </fwc-step>\n</fwc-stepper>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Stepper, Step } from '@equinor/fusion-components-react/stepper';\n\n<Stepper\n  initialStepKey="config"${Kr?`
  forceOrder`:``}${Jr?`
  hideNavButtons`:``}${Zr?`
  verticalSteps`:``}${$r?`
  horizontalTitle`:``}${H?`
  divider`:``}\n  onChange={(stepKey, allSteps) => console.log(stepKey, allSteps)}\n>\n  <Step stepKey="config" title="Configure" description="Select target environment"${U?` done`:``}>\n    <p>Configure deployment parameters.</p>\n  </Step>\n  <Step stepKey="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts.</p>\n  </Step>\n  <Step stepKey="release" title="Release" description="Publish to Fusion Portal">\n    <p>Publish to production.</p>\n  </Step>\n</Stepper>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-stepper initial-step-key="config"${H?` divider`:``}>\n    <fwc-step step-key="config" title="Configure">Step 1 content</fwc-step>\n    <fwc-step step-key="validate" title="Validate">Step 2 content</fwc-step>\n  </fwc-stepper>\n</fwc-theme>`}];case`table`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/table';\n\n<fwc-table${oi?` dense`:``}${ci?` striped`:``}${ui?` sticky-header`:``}${pi?` bordered`:``}${Si?` caption="North Sea Production Overview"`:``}>\n  <fwc-table-head>\n    <fwc-table-row>\n      <fwc-table-header-cell${W?` sortable column="asset" sort-direction="${wi===`asset`?Ei:`none`}"`:``}>Asset</fwc-table-header-cell>\n      <fwc-table-header-cell${W?` sortable column="region" sort-direction="${wi===`region`?Ei:`none`}"`:``}>Region</fwc-table-header-cell>\n      <fwc-table-header-cell>Status</fwc-table-header-cell>\n      <fwc-table-header-cell align="right"${W?` sortable column="output" sort-direction="${wi===`output`?Ei:`none`}"`:``}>Output (kboe/d)</fwc-table-header-cell>\n    </fwc-table-row>\n  </fwc-table-head>\n  <fwc-table-body>\n    <fwc-table-row interactive selected>\n      <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n      <fwc-table-cell>North Sea</fwc-table-cell>\n      <fwc-table-cell>Operational</fwc-table-cell>\n      <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n    </fwc-table-row>\n  </fwc-table-body>\n</fwc-table>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Table } from '@equinor/fusion-components-react/table';\n\n<Table${oi?`
  dense`:``}${ci?`
  striped`:``}${ui?`
  stickyHeader`:``}${pi?`
  bordered`:``}${Si?`
  caption="North Sea Production Overview"`:``}\n  onSort={(e) => console.log(e.detail)}\n>\n  <Table.Head>\n    <Table.Row>\n      <Table.HeaderCell${W?` sortable column="asset" sortDirection="${wi===`asset`?Ei:`none`}"`:``}>Asset</Table.HeaderCell>\n      <Table.HeaderCell${W?` sortable column="region" sortDirection="${wi===`region`?Ei:`none`}"`:``}>Region</Table.HeaderCell>\n      <Table.HeaderCell>Status</Table.HeaderCell>\n      <Table.HeaderCell align="right"${W?` sortable column="output" sortDirection="${wi===`output`?Ei:`none`}"`:``}>Output (kboe/d)</Table.HeaderCell>\n    </Table.Row>\n  </Table.Head>\n  <Table.Body>\n    <Table.Row interactive selected>\n      <Table.Cell>Johan Sverdrup</Table.Cell>\n      <Table.Cell>North Sea</Table.Cell>\n      <Table.Cell>Operational</Table.Cell>\n      <Table.Cell align="right" numeric>755</Table.Cell>\n    </Table.Row>\n  </Table.Body>\n</Table>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-table${oi?` dense`:``}${ci?` striped`:``}${pi?` bordered`:``}>\n    <fwc-table-head>\n      <fwc-table-row>\n        <fwc-table-header-cell sortable column="asset">Asset</fwc-table-header-cell>\n        <fwc-table-header-cell align="right">Output (kboe/d)</fwc-table-header-cell>\n      </fwc-table-row>\n    </fwc-table-head>\n    <fwc-table-body>\n      <fwc-table-row>\n        <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n        <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n      </fwc-table-row>\n    </fwc-table-body>\n  </fwc-table>\n</fwc-theme>`}];default:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '${t.webSubpath}';\n\n<${t.tags[0]}></${t.tags[0]}>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ... } from '${t.reactSubpath}';`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/${t.webSubpath.split(`/`).pop()}.js"><\/script>\n\n<fwc-theme>\n  <${t.tags[0]}></${t.tags[0]}>\n</fwc-theme>`}]}})(),Gi=Ui?Wi.map(e=>{let t=Object.entries(Y);if(e.id===`html`||e.id===`bundle`){let n=`<style>\n  .demo-host {\n${t.map(([e,t])=>`    ${e}: ${t};`).join(`
`)}\n  }\n</style>\n\n`;return{...e,code:`${n}${e.code}`}}if(e.id===`react`){let n=`const tokenOverrides = {\n${t.map(([e,t])=>`  '${e}': '${t}',`).join(`
`)}\n} as React.CSSProperties;\n\n`;return{...e,code:`${n}${e.code}`}}return e}):Wi,Ki=()=>{switch(e){case`button`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`16px`},children:[(0,T.jsx)(m,{variant:_,color:we,size:Ee,dense:v,disabled:ke,icon:je?`notifications`:void 0,trailingIcon:Ne,onFusionClick:e=>q(`fusion-click`,{variant:e.detail?.variant,color:we}),children:xe}),(0,T.jsx)(te,{href:`#api`,variant:_===`contained`||_===`outlined`||_===`ghost`?_:`outlined`,color:we,dense:v,disabled:ke,icon:je?`external_link`:void 0,trailingIcon:Ne,label:`API docs link`})]});case`icon-button`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,T.jsx)(ii,{icon:`notifications`,color:Fe,size:y,rounded:Re,disabled:Be,label:`Notifications`,onFusionClick:e=>q(`fusion-click`,e.detail)}),(0,T.jsx)(ai,{onIcon:`wifi`,offIcon:`wifi_off`,onColor:`success`,offColor:`danger`,size:y,rounded:Re,disabled:Be,on:He,onChange:e=>{let t=e.detail;typeof t?.isOn==`boolean`&&(b(t.isOn),q(`toggle-change`,t))}})]});case`selection-controls`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,T.jsx)(ee,{label:`Strict tokens`,children:(0,T.jsx)(ie,{checked:Ue,indeterminate:x,disabled:nt,onFusionChange:e=>{We(!!e.detail?.checked),Ze(!1),q(`checkbox:fusion-change`,e.detail)}})}),(0,T.jsx)(ee,{label:`Auto-deploy`,children:(0,T.jsx)(ae,{selected:S,disabled:nt,onFusionChange:e=>{Qe(!!e.detail?.selected),q(`switch:fusion-change`,e.detail)}})}),(0,T.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`12px`},children:[(0,T.jsx)(ee,{label:`North Sea`,children:(0,T.jsx)(Pi,{name:`basin-demo`,value:`north`,checked:et===`north`,disabled:nt,onFusionChange:()=>{tt(`north`),q(`radio:fusion-change`,{value:`north`})}})}),(0,T.jsx)(ee,{label:`Barents`,children:(0,T.jsx)(Pi,{name:`basin-demo`,value:`barents`,checked:et===`barents`,disabled:nt,onFusionChange:()=>{tt(`barents`),q(`radio:fusion-change`,{value:`barents`})}})})]})]});case`text-inputs`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`20px`,width:`100%`,maxWidth:`640px`},children:[(0,T.jsx)(Yr,{label:w,value:at,icon:`search`,outlined:st,errorMessage:lt?`Field requires a valid facility code`:``,charCounter:dt,maxLength:40,helper:`Equinor asset identifier`,helperPersistent:!0,onFusionInput:e=>{ot(e.detail?.value??``),q(`textinput:fusion-input`,e.detail)}}),(0,T.jsx)(io,{label:`Operational note`,value:ft,rows:mt,outlined:st,errorMessage:lt?`Description is required`:``,charCounter:dt,maxLength:140,onFusionInput:e=>{pt(e.detail?.value??``),q(`textarea:fusion-input`,e.detail)}})]});case`select`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:`24px`,width:`100%`,maxWidth:`680px`},children:[(0,T.jsxs)(Ri,{label:`Target environment`,outlined:gt,disabled:yt,onChange:e=>q(`select:change`,e.detail),children:[(0,T.jsx)(_i,{value:`prod`,selected:!0,children:`Production`}),(0,T.jsx)(_i,{value:`qa`,children:`Quality Assurance`}),(0,T.jsx)(_i,{value:`ci`,children:`Continuous Integration`})]}),(0,T.jsx)(`div`,{style:{flex:`1 1 260px`,minWidth:`240px`},children:(0,T.jsx)(Ft,{resolver:Ct,children:(0,T.jsx)(It,{label:`Search Fusion apps`,placeholder:`Type to search (e.g. fusion, portal)…`,leadingIcon:xt,disabled:yt,onSelect:e=>q(`searchable-dropdown:select`,e.detail)})})})]});case`typography`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,width:`100%`,maxWidth:`560px`},children:[(0,T.jsx)(Z,{variant:wt,tone:Et,bold:O,italic:k,noWrap:At,children:Mt}),(0,T.jsx)(Z,{variant:`body_short`,tone:`subtle`,children:`EDS v2 semantic tokens adapt automatically between Light and Dark color schemes.`})]});case`banner`:return(0,T.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`},children:(0,T.jsxs)(ct,{tone:Nt,dismissible:Pt,onClose:e=>q(`banner:close`,e.detail),children:[(0,T.jsx)(ct.Message,{children:Bt}),(0,T.jsx)(ct.Actions,{children:(0,T.jsx)(m,{variant:`outlined`,size:`sm`,onFusionClick:()=>q(`banner:action`,{tone:Nt}),children:`Inspect`})})]})});case`card`:return(0,T.jsx)(`div`,{style:{width:`100%`,maxWidth:`420px`},children:(0,T.jsxs)(vt,{variant:Ht,elevation:M,padding:Wt,interactive:Kt,heading:Jt,subheading:Xt,onFusionClick:e=>q(`card:fusion-click`,{variant:e.detail?.variant}),children:[(0,T.jsx)(vt.Content,{children:(0,T.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Structured EDS v2 card container supporting semantic surfaces, elevation tokens, and keyboard-accessible interactions.`})}),(0,T.jsxs)(vt.Actions,{children:[(0,T.jsx)(m,{variant:`outlined`,size:`sm`,children:`Details`}),(0,T.jsx)(m,{variant:`ghost`,size:`sm`,children:`Share`})]})]})});case`badge-chip`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,T.jsx)(oe,{tone:Qt,emphasis:P,size:tn,children:rn}),(0,T.jsx)(ne,{variant:on,color:cn,size:un,value:`North Sea`,removable:fn,style:ye?{"--fwc-chip-size":ye}:void 0,onFusionRemove:e=>q(`chip:fusion-remove`,e.detail)}),(0,T.jsx)(`div`,{style:{position:`relative`,display:`inline-flex`},children:(0,T.jsx)($e,{value:`FC`,color:`primary`,size:`medium`,children:(0,T.jsx)(oe,{slot:`badge`,circular:!0,color:`success`,icon:`check`,size:`small`})})})]});case`avatar`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,T.jsx)($e,{value:mn,color:gn,size:F,border:I,style:he?{"--fwc-avatar-size":he}:void 0,children:bn&&(0,T.jsx)(oe,{slot:`badge`,circular:!0,color:`success`,icon:`person`,size:`small`})}),(0,T.jsx)(Ni,{src:go,alt:`Equinor offshore illustration`,style:{width:`220px`,height:`110px`,borderRadius:`6px`,overflow:`hidden`}})]});case`progress`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`24px`,width:`100%`},children:[(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`28px`},children:[(0,T.jsx)(g,{color:Sn,size:wn}),(0,T.jsx)(re,{color:Sn,size:wn}),(0,T.jsx)(h,{color:Sn,size:wn})]}),(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,width:`100%`,maxWidth:`420px`},children:[(0,T.jsx)(Qi,{fluid:!0,inactive:En}),(0,T.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,alignItems:`center`},children:[(0,T.jsx)(Qi,{variant:`circle`,size:`medium`,inactive:En}),(0,T.jsx)(Qi,{variant:`rectangle`,size:`small`,fluid:!0,inactive:En})]})]})]});case`utilities`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`100%`,maxWidth:`520px`},children:[On===`horizontal`?(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section A`}),(0,T.jsx)(jr,{orientation:`horizontal`,spacing:kn}),(0,T.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section B`})]}):(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,height:`48px`,gap:`12px`},children:[(0,T.jsx)(`span`,{children:`Left`}),(0,T.jsx)(jr,{orientation:`vertical`,spacing:kn}),(0,T.jsx)(`span`,{children:`Right`})]}),(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`16px`},children:[(0,T.jsxs)(`div`,{style:{position:`relative`,padding:`12px 20px`,borderRadius:`6px`,border:`1px solid var(--doc-border-default)`,cursor:`pointer`,userSelect:`none`},children:[`Click for Ripple`,(0,T.jsx)(Li,{primary:!0})]}),(0,T.jsx)(di,{onIntersect:e=>q(`intersection`,e.detail),children:(0,T.jsx)(`span`,{className:`doc-pill doc-pill--accent`,children:`Observed in viewport`})})]})]});case`list`:return(0,T.jsx)(`div`,{style:{maxWidth:`420px`,border:`1px solid var(--doc-border-subtle)`,borderRadius:`6px`},children:(0,T.jsxs)(gi,{activatable:Nn,multi:jn,onSelected:e=>q(`list:selected`,e.detail),children:[(0,T.jsxs)(_i,{graphic:`icon`,hasMeta:!0,children:[(0,T.jsx)(Ke,{slot:`graphic`,name:`home`}),(0,T.jsx)(`span`,{children:`Overview Dashboard`}),(0,T.jsx)(Ke,{slot:`meta`,name:`chevron_right`})]}),(0,T.jsxs)(_i,{twoline:!0,graphic:`icon`,children:[(0,T.jsx)(Ke,{slot:`graphic`,name:`settings`}),(0,T.jsx)(`span`,{children:`Workspace Policies`}),(0,T.jsx)(`span`,{slot:`secondary`,children:`EDS v2 tokens & permissions`})]}),(0,T.jsx)(vi,{children:`Enable automatic telemetry`}),(0,T.jsx)(yi,{children:`Norway East cluster`})]})});case`overlays`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`32px`},children:[(0,T.jsxs)(Ge,{placement:Ln,show:Fn,onToggle:e=>{let t=e.detail;typeof t?.show==`boolean`&&(In(t.show),q(`popover:toggle`,t))},children:[(0,T.jsx)(m,{variant:`outlined`,onFusionClick:()=>{let e=!Fn;In(e),q(`popover:click`,{show:e})},children:Fn?`Close popover`:`Open popover`}),(0,T.jsxs)(`div`,{slot:`popover`,style:{maxWidth:`240px`,fontSize:`0.84375rem`},children:[(0,T.jsx)(`strong`,{children:`Floating UI Popover`}),(0,T.jsxs)(`p`,{style:{margin:`6px 0 0`,color:`var(--doc-text-secondary)`},children:[`Properly placed in `,(0,T.jsx)(`code`,{children:`slot="popover"`}),` so it stays completely hidden until opened.`]})]})]}),(0,T.jsxs)(`div`,{ref:Hn,style:{position:`relative`,display:`inline-block`},children:[(0,T.jsx)(m,{variant:`contained`,icon:`chevron_down`,trailingIcon:!0,onFusionClick:()=>{let e=!zn;Bn(e),q(`menu:toggle`,{open:e})},children:`Actions menu`}),(0,T.jsxs)(bi,{open:zn,anchor:Vn,onAction:e=>{q(`menu:action`,e.detail),Bn(!1)},onClosed:()=>Bn(!1),children:[(0,T.jsx)(_i,{value:`inspect`,children:`Inspect tokens`}),(0,T.jsx)(_i,{value:`export`,children:`Export manifest`}),(0,T.jsx)(_i,{value:`archive`,children:`Archive item`})]})]})]});case`dialog`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,T.jsxs)(m,{variant:`contained`,onFusionClick:()=>{Wn(!0),q(`dialog:open`,{size:Gn})},children:[`Open `,Gn.toUpperCase(),` dialog`]}),(0,T.jsxs)(Ar,{open:Un,size:Gn,isDismissable:qn,closable:Yn,onClose:e=>{Wn(!1),q(`dialog:close`,e.detail)},children:[(0,T.jsx)(Ar.Header,{children:(0,T.jsx)(Ar.Title,{children:`Publish delivery plan`})}),(0,T.jsxs)(Ar.CustomContent,{children:[(0,T.jsxs)(`p`,{style:{marginTop:0},children:[(0,T.jsx)(`code`,{children:`<fwc-dialog>`}),` uses the native HTML `,(0,T.jsx)(`code`,{children:`<dialog>`}),` `,`element for top-layer stacking, focus trapping, and EDS v2 Light/Dark styling.`]}),(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,T.jsx)(Yr,{label:`Release title`,value:`Fusion Components v0.2`,outlined:!0}),(0,T.jsx)(io,{label:`Summary notes`,value:`Added responsive Dialog and resizable SideSheet components.`,outlined:!0,rows:3})]})]}),(0,T.jsxs)(Ar.Actions,{children:[(0,T.jsx)(m,{variant:`outlined`,onFusionClick:()=>{Wn(!1),q(`dialog:action`,{action:`cancel`})},children:`Cancel`}),(0,T.jsx)(m,{variant:`contained`,onFusionClick:()=>{Wn(!1),q(`dialog:action`,{action:`publish`})},children:`Publish`})]})]})]});case`side-sheet`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,T.jsx)(m,{variant:`contained`,onFusionClick:()=>{Qn(!0),q(`side-sheet:open`,{minWidth:sr})},children:`Open SideSheet`}),dr!==null&&(0,T.jsxs)(oe,{tone:`info`,emphasis:`subtle`,children:[`Resized: `,dr,`px`]}),(0,T.jsxs)(Zi,{isOpen:Zn,isDismissable:$n,modal:tr,minWidth:sr,enableFullscreen:rr,animate:ar,onClose:e=>{Qn(!1),q(`side-sheet:close`,e.detail)},onResize:e=>{fr(e.detail.width),q(`side-sheet:resize`,e.detail)},children:[(0,T.jsx)(Zi.Indicator,{color:lr}),(0,T.jsx)(Zi.Title,{title:`Artifact Inspector`}),(0,T.jsx)(Zi.SubTitle,{subTitle:`Drag the left edge handle to resize`}),(0,T.jsx)(Zi.Actions,{children:(0,T.jsx)(ii,{icon:`refresh`,size:`small`,color:`neutral`,label:`Refresh`,onFusionClick:()=>q(`side-sheet:action`,{action:`refresh`})})}),(0,T.jsxs)(Zi.Content,{children:[(0,T.jsxs)(`p`,{style:{marginTop:0},children:[`Ported from `,(0,T.jsx)(`code`,{children:`@equinor/fusion-react-side-sheet`}),` with native Pointer Events resizing, fullscreen toggle, and EDS v2 Light & Dark surface tokens.`]}),(0,T.jsx)(jr,{}),(0,T.jsx)(`p`,{children:`Try dragging the double-bar handle along the left edge or toggling fullscreen from the header bar.`})]})]})]});case`context-selector`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`,maxWidth:`420px`},children:[(0,T.jsx)(Lt,{resolver:pr,children:(0,T.jsx)(Rt,{variant:mr,placeholder:R,disabled:_r,previewItem:vr,onSelect:e=>{let t=e.detail?.selected?.[0];B(t),q(`select`,t?{id:t.id,title:t.title}:{})},onClearContext:e=>{B(void 0),q(`ctx-selector-clear`,e.detail)}})}),(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,flexWrap:`wrap`},children:[(0,T.jsx)(oe,{tone:vr?`success`:`neutral`,emphasis:`subtle`,size:`sm`,children:vr?`Active: ${vr.title}`:`No context selected`}),!vr&&(0,T.jsx)(m,{variant:`ghost`,size:`sm`,onFusionClick:()=>{B(_o[0]),q(`preset:restore`,{id:_o[0]?.id})},children:`Restore default`})]})]});case`filter`:return(0,T.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`},children:(0,T.jsxs)(Lr,{data:yo,initialSelection:{status:new Set([`Active`])},children:[(0,T.jsxs)(ti,{showBar:xr,showFilters:V,showSelection:wr,showSelector:Er,searchPlaceholder:`Search Equinor assets...`,children:[(0,T.jsx)(Gr,{filterKey:`status`,title:`Status`,enableAll:Or}),(0,T.jsx)(Gr,{filterKey:`discipline`,title:`Discipline`,enableAll:Or}),(0,T.jsx)(Gr,{filterKey:`location`,title:`Location`})]}),(0,T.jsx)(xo,{})]})});case`tabs`:return(0,T.jsx)(`div`,{style:{width:`100%`},children:(0,T.jsxs)(ro,{variant:Mr,scrollable:Ir,displayLine:Pr,panelHeight:Vr?`140px`:void 0,onChange:e=>q(`tabs:change`,e.detail),children:[(0,T.jsx)(Qa,{tabKey:`overview`,title:`Overview`,children:(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,T.jsx)(Z,{variant:`h6`,children:`Asset Overview`}),(0,T.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Johan Sverdrup Phase 2 operations summary styled with EDS v2 Light & Dark semantic tokens. Use ArrowLeft, ArrowRight, Home, and End keys to navigate tabs.`})]})}),(0,T.jsx)(Qa,{tabKey:`telemetry`,title:`Telemetry`,children:(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,T.jsx)(Z,{variant:`h6`,children:`Live Telemetry`}),(0,T.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`14 active sensors streaming at 99.98% uptime across North Sea clusters.`})]})}),(0,T.jsx)(Qa,{tabKey:`audit`,title:`Audit Log`,disabled:Ur,children:(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,T.jsx)(Z,{variant:`h6`,children:`Audit Trail`}),(0,T.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Latest deployment verified with zero policy warnings.`})]})}),(0,T.jsx)(Qa,{tabKey:`settings`,title:`Settings`,right:zr,children:(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,T.jsx)(Z,{variant:`h6`,children:`Workspace Settings`}),(0,T.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Right-aligned tabs separate utility views from primary navigation tabs.`})]})})]})});case`stepper`:return(0,T.jsx)(`div`,{style:{width:`100%`},children:(0,T.jsxs)(la,{initialStepKey:`config`,forceOrder:Kr,hideNavButtons:Jr,verticalSteps:Zr,horizontalTitle:$r,divider:H,onChange:(e,t)=>q(`stepper:change`,{stepKey:e,done:t.filter(e=>e.done).map(e=>e.key)}),children:[(0,T.jsx)(ua,{stepKey:`config`,title:`Configure`,description:`Target environment`,done:U,children:(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,T.jsx)(Z,{variant:`h6`,children:`Step 1: Configuration`}),(0,T.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Select target environment, region, and EDS v2 token profile before validation.`})]})}),(0,T.jsx)(ua,{stepKey:`validate`,title:`Validate`,description:`Automated checks`,children:(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,T.jsx)(Z,{variant:`h6`,children:`Step 2: Validation`}),(0,T.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Verify contract schemas, accessibility roles, and Light/Dark visual snapshots.`})]})}),(0,T.jsx)(ua,{stepKey:`release`,title:`Release`,description:`Publish package`,children:(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,T.jsx)(Z,{variant:`h6`,children:`Step 3: Release`}),(0,T.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Approve the changeset and publish to the Equinor Fusion Portal CDN.`})]})})]})});case`table`:{let e=[{asset:`Johan Sverdrup`,region:`North Sea`,status:`Operational`,tone:`success`,output:755},{asset:`Troll A`,region:`North Sea`,status:`Operational`,tone:`success`,output:420},{asset:`Snorre B`,region:`Tampen`,status:`Maintenance`,tone:`warning`,output:185},{asset:`Dogger Bank A`,region:`UK Offshore`,status:`Commissioning`,tone:`info`,output:310},{asset:`Northern Lights`,region:`Øygarden`,status:`Operational`,tone:`success`,output:95},{asset:`Hywind Tampen`,region:`Tampen`,status:`Operational`,tone:`success`,output:88}].sort((e,t)=>{let n=Ei===`ascending`?1:-1;return wi===`output`?(e.output-t.output)*n:e[wi].localeCompare(t[wi])*n}),t=e=>W&&wi===e?Ei:`none`;return(0,T.jsx)(`div`,{style:{width:`100%`},children:(0,T.jsxs)(X,{dense:oi,striped:ci,stickyHeader:ui,bordered:pi,caption:Si?`North Sea & Low-Carbon Operational Assets`:``,style:ui?{maxHeight:`260px`}:void 0,onSort:e=>{let t=e.detail.column;Ti(t),Di(e.detail.direction),q(`table:sort`,e.detail)},children:[(0,T.jsx)(X.Head,{children:(0,T.jsxs)(X.Row,{children:[(0,T.jsx)(X.HeaderCell,{sortable:W,column:`asset`,sortDirection:t(`asset`),children:`Asset`}),(0,T.jsx)(X.HeaderCell,{sortable:W,column:`region`,sortDirection:t(`region`),children:`Region`}),(0,T.jsx)(X.HeaderCell,{sortable:W,column:`status`,sortDirection:t(`status`),children:`Status`}),(0,T.jsx)(X.HeaderCell,{align:`right`,sortable:W,column:`output`,sortDirection:t(`output`),children:`Output (kboe/d)`})]})}),(0,T.jsx)(X.Body,{children:e.map(e=>(0,T.jsxs)(X.Row,{interactive:!0,selected:Ai===e.asset,onClick:()=>{ji(e.asset),q(`table:row-select`,{asset:e.asset})},children:[(0,T.jsx)(X.Cell,{children:e.asset}),(0,T.jsx)(X.Cell,{children:e.region}),(0,T.jsx)(X.Cell,{children:(0,T.jsx)(oe,{tone:e.tone,size:`sm`,children:e.status})}),(0,T.jsx)(X.Cell,{align:`right`,numeric:!0,children:e.output.toLocaleString(`en-US`)})]},e.asset))})]})})}case`layout-page`:return(0,T.jsx)(`div`,{style:{height:`280px`,border:`1px solid var(--doc-border-default)`,borderRadius:`6px`,overflow:`hidden`},children:(0,T.jsxs)(hi,{sidebar:G,children:[(0,T.jsxs)(`div`,{slot:`sidebar`,style:{width:`180px`,padding:`14px`,borderRight:`1px solid var(--doc-border-subtle)`,backgroundColor:`var(--doc-bg-subtle)`,fontSize:`0.84375rem`},children:[(0,T.jsx)(`strong`,{children:`Sidebar`}),(0,T.jsx)(`p`,{style:{margin:`8px 0 0`,color:`var(--doc-text-secondary)`},children:`Collapsible navigation column.`})]}),(0,T.jsx)(`div`,{slot:`content`,style:{height:`100%`},children:(0,T.jsxs)(Oi,{children:[(0,T.jsxs)(ki,{slot:`header`,children:[(0,T.jsx)(`span`,{slot:`breadcrumbs`,style:{fontSize:`0.75rem`},children:`Johan Sverdrup / Phase 2`}),(0,T.jsx)(`strong`,{slot:`title`,children:`Asset Telemetry`})]}),(0,T.jsxs)(`div`,{slot:`main`,style:{padding:`16px`,fontSize:`0.875rem`},children:[`Scrollable main region inside `,(0,T.jsx)(`code`,{children:`<fwc-page>`}),`.`]}),(0,T.jsx)(`div`,{slot:`footer`,style:{padding:`8px 16px`,borderTop:`1px solid var(--doc-border-subtle)`,fontSize:`0.78125rem`,color:`var(--doc-text-muted)`},children:`Footer status bar`})]})})]})});case`dates`:return(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,fontSize:`0.9375rem`},children:[(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`strong`,{children:`DateTime:`}),` `,(0,T.jsx)(yr,{date:`2026-12-03T09:30:00Z`})]}),(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`strong`,{children:[`DateRange (`,K,`):`]}),` `,(0,T.jsx)(br,{from:`2026-01-15`,to:`2026-12-03`,variant:K})]})]})}},qi=()=>{switch(e){case`button`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`btn-label`,children:`Label`}),(0,T.jsx)(`input`,{id:`btn-label`,className:`doc-knob__input`,value:xe,onChange:e=>Se(e.target.value)})]}),(0,T.jsx)($,{label:`Variant`,value:_,options:[`contained`,`outlined`,`ghost`],onChange:e=>Ce(e)}),(0,T.jsx)($,{label:`Color`,value:we,options:[`primary`,`secondary`,`danger`],onChange:Te}),(0,T.jsx)($,{label:`Size`,value:Ee,options:[`sm`,`md`,`lg`],onChange:De}),(0,T.jsx)(Q,{label:`Dense`,checked:v,onChange:Oe}),(0,T.jsx)(Q,{label:`Icon`,checked:je,onChange:Me}),(0,T.jsx)(Q,{label:`Trailing icon`,checked:Ne,onChange:Pe}),(0,T.jsx)(Q,{label:`Disabled`,checked:ke,onChange:Ae})]});case`icon-button`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-color`,children:`Color`}),(0,T.jsx)(`select`,{id:`ib-color`,className:`doc-knob__select`,value:Fe,onChange:e=>Ie(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-size`,children:`Size`}),(0,T.jsx)(`select`,{id:`ib-size`,className:`doc-knob__select`,value:y,onChange:e=>Le(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)(Q,{label:`Rounded`,checked:Re,onChange:ze}),(0,T.jsx)(Q,{label:`Toggle on`,checked:He,onChange:b}),(0,T.jsx)(Q,{label:`Disabled`,checked:Be,onChange:Ve})]});case`selection-controls`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Checkbox checked`,checked:Ue,onChange:We}),(0,T.jsx)(Q,{label:`Indeterminate`,checked:x,onChange:Ze}),(0,T.jsx)(Q,{label:`Switch selected`,checked:S,onChange:Qe}),(0,T.jsx)(Q,{label:`Disabled`,checked:nt,onChange:rt})]});case`text-inputs`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ti-label`,children:`Label`}),(0,T.jsx)(`input`,{id:`ti-label`,className:`doc-knob__input`,value:w,onChange:e=>it(e.target.value)})]}),(0,T.jsx)(Q,{label:`Outlined`,checked:st,onChange:E}),(0,T.jsx)(Q,{label:`Error state`,checked:lt,onChange:ut}),(0,T.jsx)(Q,{label:`Char counter`,checked:dt,onChange:D}),(0,T.jsx)($,{label:`TextArea rows`,value:String(mt),options:[`2`,`3`,`5`],onChange:e=>ht(Number(e))})]});case`select`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Outlined`,checked:gt,onChange:_t}),(0,T.jsx)(Q,{label:`Disabled`,checked:yt,onChange:bt}),(0,T.jsx)($,{label:`Dropdown icon`,value:xt,options:[`search`,`list`],onChange:St})]});case`typography`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-text`,children:`Text`}),(0,T.jsx)(`input`,{id:`typo-text`,className:`doc-knob__input`,value:Mt,onChange:e=>A(e.target.value)})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-variant`,children:`Variant`}),(0,T.jsx)(`select`,{id:`typo-variant`,className:`doc-knob__select`,value:wt,onChange:e=>{Tt(e.target.value)},children:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`ingress`,`body_short`,`body_long`,`caption`,`overline`,`meta`,`body_short_bold`,`body_short_italic`,`body_short_link`,`body_long_bold`,`body_long_italic`,`body_long_link`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-tone`,children:`Tone / Color`}),(0,T.jsx)(`select`,{id:`typo-tone`,className:`doc-knob__select`,value:Et,onChange:e=>{Dt(e.target.value)},children:[`default`,`strong`,`subtle`,`primary`,`accent`,`danger`,`warning`,`success`,`disabled`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)(Q,{label:`Bold`,checked:O,onChange:Ot}),(0,T.jsx)(Q,{label:`Italic`,checked:k,onChange:kt}),(0,T.jsx)(Q,{label:`No wrap`,checked:At,onChange:jt})]});case`banner`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-msg`,children:`Message`}),(0,T.jsx)(`input`,{id:`banner-msg`,className:`doc-knob__input`,value:Bt,onChange:e=>Vt(e.target.value)})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-tone`,children:`Tone`}),(0,T.jsx)(`select`,{id:`banner-tone`,className:`doc-knob__select`,value:Nt,onChange:e=>{j(e.target.value)},children:[`info`,`warning`,`danger`,`success`,`neutral`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)(Q,{label:`Dismissible`,checked:Pt,onChange:zt})]});case`card`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-heading`,children:`Heading`}),(0,T.jsx)(`input`,{id:`card-heading`,className:`doc-knob__input`,value:Jt,onChange:e=>Yt(e.target.value)})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-sub`,children:`Subheading`}),(0,T.jsx)(`input`,{id:`card-sub`,className:`doc-knob__input`,value:Xt,onChange:e=>Zt(e.target.value)})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-variant`,children:`Variant`}),(0,T.jsx)(`select`,{id:`card-variant`,className:`doc-knob__select`,value:Ht,onChange:e=>{Ut(e.target.value)},children:[`default`,`info`,`warning`,`danger`,`success`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)($,{label:`Elevation`,value:M,options:[`none`,`raised`,`overlay`],onChange:N}),(0,T.jsx)($,{label:`Padding`,value:Wt,options:[`none`,`sm`,`md`,`lg`],onChange:Gt}),(0,T.jsx)(Q,{label:`Interactive`,checked:Kt,onChange:qt})]});case`badge-chip`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-txt`,children:`Badge text`}),(0,T.jsx)(`input`,{id:`bg-txt`,className:`doc-knob__input`,value:rn,onChange:e=>an(e.target.value)})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-tone`,children:`Badge tone`}),(0,T.jsx)(`select`,{id:`bg-tone`,className:`doc-knob__select`,value:Qt,onChange:e=>$t(e.target.value),children:[`neutral`,`accent`,`info`,`success`,`warning`,`danger`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)($,{label:`Badge emphasis`,value:P,options:[`subtle`,`strong`],onChange:en}),(0,T.jsx)($,{label:`Chip variant`,value:on,options:[`filled`,`outlined`],onChange:sn}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ch-col`,children:`Chip color`}),(0,T.jsx)(`select`,{id:`ch-col`,className:`doc-knob__select`,value:cn,onChange:e=>ln(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)($,{label:`Chip size`,value:un,options:[`small`,`medium`,`large`],onChange:dn}),(0,T.jsx)(Q,{label:`Chip removable`,checked:fn,onChange:pn})]});case`avatar`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-val`,children:`Initials`}),(0,T.jsx)(`input`,{id:`av-val`,className:`doc-knob__input`,value:mn,onChange:e=>hn(e.target.value)})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-col`,children:`Color`}),(0,T.jsx)(`select`,{id:`av-col`,className:`doc-knob__select`,value:gn,onChange:e=>_n(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)($,{label:`Size`,value:F,options:[`x-small`,`small`,`medium`,`large`],onChange:vn}),(0,T.jsx)(Q,{label:`Border ring`,checked:I,onChange:yn}),(0,T.jsx)(Q,{label:`Corner badge`,checked:bn,onChange:xn})]});case`progress`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-col`,children:`Color`}),(0,T.jsx)(`select`,{id:`pr-col`,className:`doc-knob__select`,value:Sn,onChange:e=>Cn(e.target.value),children:[`primary`,`neutral`,`success`,`warning`,`danger`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-sz`,children:`Size`}),(0,T.jsx)(`select`,{id:`pr-sz`,className:`doc-knob__select`,value:wn,onChange:e=>Tn(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)(Q,{label:`Skeleton inactive`,checked:En,onChange:Dn})]});case`utilities`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)($,{label:`Orientation`,value:On,options:[`horizontal`,`vertical`],onChange:L}),(0,T.jsx)($,{label:`Spacing`,value:kn,options:[`small`,`medium`,`large`],onChange:An})]});case`list`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Activatable`,checked:Nn,onChange:Pn}),(0,T.jsx)(Q,{label:`Multi-select`,checked:jn,onChange:Mn})]});case`overlays`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Popover open`,checked:Fn,onChange:In}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pop-pl`,children:`Placement`}),(0,T.jsx)(`select`,{id:`pop-pl`,className:`doc-knob__select`,value:Ln,onChange:e=>Rn(e.target.value),children:[`top`,`bottom`,`bottom-start`,`left`,`right`].map(e=>(0,T.jsx)(`option`,{value:e,children:e},e))})]}),(0,T.jsx)(Q,{label:`Menu open`,checked:zn,onChange:Bn})]});case`dialog`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Open`,checked:Un,onChange:Wn}),(0,T.jsx)($,{label:`Size`,value:Gn,options:[`sm`,`md`,`lg`,`full`],onChange:Kn}),(0,T.jsx)(Q,{label:`Dismissible (Escape/backdrop)`,checked:qn,onChange:Jn}),(0,T.jsx)(Q,{label:`Show close button`,checked:Yn,onChange:Xn})]});case`side-sheet`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Open`,checked:Zn,onChange:Qn}),(0,T.jsx)(Q,{label:`Dismissible (Escape/scrim)`,checked:$n,onChange:er}),(0,T.jsx)(Q,{label:`Modal scrim`,checked:tr,onChange:nr}),(0,T.jsx)(Q,{label:`Enable fullscreen`,checked:rr,onChange:ir}),(0,T.jsx)(Q,{label:`Animate`,checked:ar,onChange:or}),(0,T.jsx)($,{label:`Min width`,value:String(sr),options:[`360`,`480`,`640`],onChange:e=>cr(Number(e))}),(0,T.jsx)($,{label:`Indicator`,value:lr,options:[`#007079`,`#243746`,`#eb0000`],onChange:ur})]});case`context-selector`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)($,{label:`Variant`,value:mr,options:[`header`,`page`,`page-outlined`],onChange:hr}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ctx-placeholder`,children:`Placeholder`}),(0,T.jsx)(`input`,{id:`ctx-placeholder`,className:`doc-knob__input`,value:R,onChange:e=>gr(e.target.value)})]}),(0,T.jsx)(Q,{label:`Disabled`,checked:_r,onChange:z})]});case`filter`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Show toolbar`,checked:xr,onChange:Sr}),(0,T.jsx)(Q,{label:`Show facet panel`,checked:V,onChange:Cr}),(0,T.jsx)(Q,{label:`Show selection chips`,checked:wr,onChange:Tr}),(0,T.jsx)(Q,{label:`Facet selector popover`,checked:Er,onChange:Dr}),(0,T.jsx)(Q,{label:`Enable "Select all"`,checked:Or,onChange:kr})]});case`tabs`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)($,{label:`Variant`,value:Mr,options:[`default`,`fullWidth`,`minWidth`],onChange:Nr}),(0,T.jsx)(Q,{label:`Display line`,checked:Pr,onChange:Fr}),(0,T.jsx)(Q,{label:`Scrollable`,checked:Ir,onChange:Rr}),(0,T.jsx)(Q,{label:`Right-aligned tab`,checked:zr,onChange:Br}),(0,T.jsx)(Q,{label:`Fixed panel height`,checked:Vr,onChange:Hr}),(0,T.jsx)(Q,{label:`Disable 3rd tab`,checked:Ur,onChange:Wr})]});case`stepper`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Force order`,checked:Kr,onChange:qr}),(0,T.jsx)(Q,{label:`Vertical steps`,checked:Zr,onChange:Qr}),(0,T.jsx)(Q,{label:`Horizontal title`,checked:$r,onChange:ei}),(0,T.jsx)(Q,{label:`Divider`,checked:H,onChange:ni}),(0,T.jsx)(Q,{label:`Hide nav buttons`,checked:Jr,onChange:Xr}),(0,T.jsx)(Q,{label:`Mark step 1 done`,checked:U,onChange:ri})]});case`table`:return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(Q,{label:`Dense`,checked:oi,onChange:si}),(0,T.jsx)(Q,{label:`Striped`,checked:ci,onChange:li}),(0,T.jsx)(Q,{label:`Sticky header`,checked:ui,onChange:fi}),(0,T.jsx)(Q,{label:`Bordered`,checked:pi,onChange:mi}),(0,T.jsx)(Q,{label:`Sortable`,checked:W,onChange:xi}),(0,T.jsx)(Q,{label:`Caption`,checked:Si,onChange:Ci})]});case`layout-page`:return(0,T.jsx)(Q,{label:`Show sidebar`,checked:G,onChange:Mi});case`dates`:return(0,T.jsx)($,{label:`Range variant`,value:K,options:[`datetime`,`distance`,`relative`],onChange:Fi})}},Ji=[`doc-stage__canvas`,t.tallStage?`doc-stage__canvas--tall`:``,t.stretchStage?`doc-stage__canvas--stretch`:``,n===`canvas`?`doc-stage__canvas--canvas`:``,n===`grid`?`doc-stage__canvas--grid`:``].filter(Boolean).join(` `);return(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,T.jsxs)(`div`,{className:`doc-workbench`,children:[(0,T.jsxs)(`div`,{className:`doc-workbench__top`,children:[(0,T.jsxs)(`div`,{className:`doc-stage`,children:[(0,T.jsxs)(`div`,{className:`doc-stage__toolbar`,children:[(0,T.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Stage background`,children:[`surface`,`canvas`,`grid`].map(e=>(0,T.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":n===e,onClick:()=>r(e),children:e},e))}),(0,T.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,T.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Local stage theme`,children:[`inherit`,`light`,`dark`].map(e=>(0,T.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":i===e,onClick:()=>a(e),children:e},e))}),(0,T.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:async()=>{await qe(window.location.href)&&(d(!0),setTimeout(()=>d(!1),1500))},title:`Copy shareable URL with current workbench state`,children:u?`Link copied ✓`:`Share`})]})]}),Hi.length>0&&(0,T.jsxs)(`div`,{className:`doc-presets`,children:[(0,T.jsx)(`span`,{className:`doc-presets__label`,children:`Presets`}),Hi.map(e=>(0,T.jsx)(`button`,{type:`button`,className:`doc-preset-chip`,"aria-pressed":c===e.id,onClick:()=>{J(),l(e.id),e.apply()},children:e.label},e.id))]}),(0,T.jsx)(`div`,{className:Ji,"data-color-scheme":i===`inherit`?void 0:i,style:{...i===`dark`?{backgroundColor:`#12181d`,color:`#f2f7fa`}:i===`light`?{backgroundColor:`#ffffff`,color:`#1d1d1d`}:{},...Y},children:Ki()})]}),(0,T.jsxs)(`div`,{className:`doc-inspector`,children:[(0,T.jsxs)(`div`,{className:`doc-inspector__head`,children:[(0,T.jsxs)(`div`,{className:`doc-segmented`,role:`tablist`,"aria-label":`Inspector tabs`,children:[(0,T.jsx)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`props`,onClick:()=>s(`props`),children:`Props`}),(0,T.jsxs)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`tokens`,onClick:()=>s(`tokens`),children:[`CSS Tokens`,Ui?` •`:``]})]}),(0,T.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:o===`tokens`?Ii:zi,title:`Reset`,children:`Reset`})]}),(0,T.jsx)(`div`,{className:`doc-inspector__body`,children:o===`props`?qi():(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tok-accent`,style:{flexDirection:`column`,alignItems:`flex-start`,gap:`3px`},children:[(0,T.jsx)(`span`,{children:`Accent emphasis`}),(0,T.jsx)(`code`,{style:{fontSize:`0.68rem`,color:`var(--doc-text-muted)`},children:`--eds-color-bg-accent-fill-emphasis-default`})]}),(0,T.jsxs)(`select`,{id:`tok-accent`,className:`doc-knob__select`,value:se,onChange:e=>ce(e.target.value),children:[(0,T.jsx)(`option`,{value:``,children:`EDS Default (#206f77)`}),(0,T.jsx)(`option`,{value:`#243746`,children:`Equinor Slate (#243746)`}),(0,T.jsx)(`option`,{value:`#0084c4`,children:`Info Blue (#0084c4)`}),(0,T.jsx)(`option`,{value:`#207720`,children:`Success Green (#207720)`}),(0,T.jsx)(`option`,{value:`#bc002a`,children:`Danger Crimson (#bc002a)`})]})]}),(0,T.jsx)($,{label:`Border radius (--eds-spacing-border-radius-rounded)`,value:le||`4px`,options:[`0px`,`4px`,`12px`,`9999px`],onChange:e=>ue(e===`4px`?``:e)}),e===`progress`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-star`,children:(0,T.jsx)(`span`,{children:`--fwc-star-progress-color`})}),(0,T.jsx)(`input`,{id:`tok-star`,type:`color`,className:`doc-knob__input`,value:de||`#ff1243`,onChange:e=>fe(e.target.value)})]}),(0,T.jsxs)(`div`,{className:`doc-knob`,children:[(0,T.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-skel`,children:(0,T.jsx)(`span`,{children:`--fwc-skeleton-fill-color`})}),(0,T.jsx)(`input`,{id:`tok-skel`,type:`color`,className:`doc-knob__input`,value:pe||`#eaeaea`,onChange:e=>me(e.target.value)})]})]}),e===`avatar`&&(0,T.jsx)($,{label:`--fwc-avatar-size`,value:he||`3.5rem`,options:[`2rem`,`3.5rem`,`5rem`],onChange:e=>ge(e===`3.5rem`?``:e)}),e===`selection-controls`&&(0,T.jsx)($,{label:`--fwc-checkbox-size`,value:_e||`18px`,options:[`14px`,`18px`,`26px`],onChange:e=>ve(e===`18px`?``:e)}),e===`badge-chip`&&(0,T.jsx)($,{label:`--fwc-chip-size`,value:ye||`1.75rem`,options:[`1.25rem`,`1.75rem`,`2.5rem`],onChange:e=>be(e===`1.75rem`?``:e)}),(0,T.jsx)(`p`,{style:{margin:0,fontSize:`0.75rem`,color:`var(--doc-text-muted)`},children:`Overrides cascade directly into Shadow DOM via CSS custom properties.`})]})})]})]}),(0,T.jsx)(Ye,{tabs:Gi})]}),(0,T.jsx)(Xe,{events:f,onClear:()=>p([])}),(0,T.jsx)(`div`,{id:`api`,children:(0,T.jsx)(Je,{api:t.api})})]})}export{So as ComponentWorkbench};