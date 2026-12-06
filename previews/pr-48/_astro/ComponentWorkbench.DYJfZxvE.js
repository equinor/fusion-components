import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Dp as n,Fp as r,Lp as i,Np as a,Op as o,a as s,ba as c,kp as l,r as u,xa as d}from"./fusion-icon.CHFsTmc7.js";import{t as f}from"./create-component.WATJux6N.js";import{t as ee}from"./react.CV8pkG9t.js";import{a as te,c as p,i as m,l as ne,n as h,o as re,r as ie,s as ae,t as oe,u as se}from"./switch.CdSlM1YY.js";import{t as ce}from"./jsx-runtime.DeJmsdMv.js";import{c as le,f as ue,i as de,l as fe,m as pe,o as me,p as he,s as ge,t as _e,u as ve}from"./element.css.DqO072zh.js";import{a as ye,c as be,d as xe,i as Se,l as Ce,n as we,o as Te,r as Ee,s as De,t as Oe,u as ke}from"./textinput.Dd5REcf0.js";import{E as g,S as Ae,_ as je,b as Me,c as Ne,d as Pe,f as Fe,g as Ie,h as Le,i as Re,l as ze,m as Be,n as Ve,o as He,p as Ue,r as We,s as Ge,t as Ke,u as qe,v as Je,x as Ye,y as Xe}from"./fusion-textinput.tDL_Zm1N.js";import{n as Ze,o as _,r as Qe,t as $e}from"./unsafe-html.mffBDy01.js";import{t as et}from"./popover.AC1vuuL-.js";import{t as tt}from"./icon.BwBFI5rV.js";import{t as nt}from"./clipboard.TX1oMr84.js";import{t as rt}from"./ApiReference.BVOUGT1g.js";import{CodeTabs as it}from"./CodeTabs.Brny4HHg.js";import{t as at}from"./EventLogStrip.B4x8EyIk.js";var v=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ot=`fwc-avatar`,y=class extends l{constructor(){super(...arguments),this.alt=``,this.value=``,this.size=`medium`,this.color=`primary`,this.clickable=!1,this.border=!1,this.elevated=!1,this.disabled=!1,this.imageFailed=!1}static{this.styles=i`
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
    `}};v([o({type:String})],y.prototype,`src`,void 0),v([o({type:String})],y.prototype,`alt`,void 0),v([o({type:String})],y.prototype,`value`,void 0),v([o({type:String,reflect:!0})],y.prototype,`size`,void 0),v([o({type:String,reflect:!0})],y.prototype,`color`,void 0),v([o({type:Boolean,reflect:!0})],y.prototype,`clickable`,void 0),v([o({type:Boolean,reflect:!0})],y.prototype,`border`,void 0),v([o({type:Boolean,reflect:!0})],y.prototype,`elevated`,void 0),v([o({type:Boolean,reflect:!0})],y.prototype,`disabled`,void 0),v([n()],y.prototype,`imageFailed`,void 0);function st(){typeof customElements<`u`&&!customElements.get(`fwc-avatar`)&&customElements.define(ot,y)}st();var b=e(ee(),1),ct=f({tagName:ot,elementClass:y,react:b,events:{onFusionClick:`fusion-click`}}),lt=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ut=`fwc-banner`,dt={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`,success:`check_circle_outlined`,neutral:`info_circle`};function ft(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var x=class extends l{constructor(){super(...arguments),this.dismissible=!1,this.closeLabel=`Dismiss`}static{this.styles=i`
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
  `}get effectiveTone(){return this.tone??this.variant??`info`}handleActionsSlotChange(){this.requestUpdate()}handleDismiss(){let e={tone:this.effectiveTone};this.dispatchEvent(new CustomEvent(`close`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.effectiveTone,n=this.icon??dt[e],r=e===`danger`||e===`warning`,i=e===`danger`?`assertive`:`polite`,o=ft(this,`actions`);return a`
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
    `}};lt([o({type:String,reflect:!0})],x.prototype,`tone`,void 0),lt([o({type:String,reflect:!0})],x.prototype,`variant`,void 0),lt([o({type:String,reflect:!0})],x.prototype,`icon`,void 0),lt([o({type:String})],x.prototype,`message`,void 0),lt([o({type:Boolean,reflect:!0})],x.prototype,`dismissible`,void 0),lt([o({type:String,attribute:`close-label`})],x.prototype,`closeLabel`,void 0);function pt(){u(),fe(),typeof customElements<`u`&&!customElements.get(`fwc-banner`)&&customElements.define(ut,x)}pt();var S=ce();function mt({variant:e,children:t,...n}){return(0,S.jsx)(`span`,{slot:`icon`,"data-variant":e,...n,children:t})}function ht({children:e,...t}){return(0,S.jsx)(`span`,{...t,children:e})}function gt({children:e,...t}){return(0,S.jsx)(`div`,{slot:`actions`,...t,children:e})}var _t=Object.assign(f({tagName:ut,elementClass:x,react:b,events:{onClose:`close`,onFusionClose:`fusion-close`}}),{Icon:mt,Message:ht,Actions:gt}),vt=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},yt=`fwc-card`;function bt(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function xt(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var C=class extends l{constructor(){super(...arguments),this.variant=`default`,this.elevation=`none`,this.padding=`md`,this.interactive=!1,this.clickable=!1}static{this.styles=i`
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
  `}get isInteractive(){return this.interactive||this.clickable}handleSlotChange(){this.requestUpdate()}emitClick(e){if(!this.isInteractive)return;let t={variant:this.variant,originalEvent:e};this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:t,bubbles:!0,composed:!0}))}handleClick(e){this.emitClick(e)}handleKeyDown(e){this.isInteractive&&e.target===e.currentTarget&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.emitClick(e))}render(){let e=bt(this,`media`),n=bt(this,`header`),r=xt(this),i=bt(this,`actions`),o=n||!!this.heading||!!this.subheading,s=this.isInteractive;return a`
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
    `}};vt([o({type:String,reflect:!0})],C.prototype,`variant`,void 0),vt([o({type:String,reflect:!0})],C.prototype,`elevation`,void 0),vt([o({type:String,reflect:!0})],C.prototype,`padding`,void 0),vt([o({type:Boolean,reflect:!0})],C.prototype,`interactive`,void 0),vt([o({type:Boolean,reflect:!0})],C.prototype,`clickable`,void 0),vt([o({type:String})],C.prototype,`heading`,void 0),vt([o({type:String})],C.prototype,`subheading`,void 0);function St(){typeof customElements<`u`&&!customElements.get(`fwc-card`)&&customElements.define(yt,C)}St();function Ct({children:e,...t}){return(0,S.jsx)(`div`,{slot:`header`,...t,children:e})}function wt({children:e,style:t,...n}){return(0,S.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-4xs, 0.125rem)`,minWidth:0,...t},...n,children:e})}function Tt({children:e,...t}){return(0,S.jsx)(`div`,{...t,children:e})}function Et({children:e,...t}){return(0,S.jsx)(`div`,{slot:`actions`,...t,children:e})}function Dt({children:e,...t}){return(0,S.jsx)(`div`,{slot:`media`,...t,children:e})}var Ot=Object.assign(f({tagName:yt,elementClass:C,react:b,events:{onFusionClick:`fusion-click`}}),{Header:Ct,HeaderTitle:wt,Content:Tt,Actions:Et,Media:Dt}),kt=class extends $e{};kt.directiveName=`unsafeSVG`,kt.resultType=2;var At=Qe(kt),jt=class e extends CustomEvent{static{this.eventName=`select`}constructor(t){super(e.eventName,t)}},Mt=`fusion-searchable-dropdown-connect`,Nt=class e extends CustomEvent{static{this.eventName=Mt}constructor(t){super(e.eventName,t)}},Pt=class{#e;#t;#n;#r;constructor(e){this._isOpen=!1,this.#n=``,this.#r=[],this.updateResolver=e=>{this.resolver=e,e?.initialResult&&(this.#r=e.initialResult),e?.closeHandler&&(this.#e=e.closeHandler),e&&this.task.run([this.#n]),this.#t.requestUpdate()},this._handleGlobalClick=e=>{(e.composedPath?.()??[]).includes(this.#t)||e.target&&e.target!==this.#t&&(this.isOpen=!1)},this._handleGlobalKeyUp=e=>{e.key===`Escape`?this.#t.textInputElement&&(this.isOpen=!1):e.key===`Tab`&&document.activeElement?.id!==this.#t.id&&(this.isOpen=!1)},this.closeClick=e=>{if(e.type===`keydown`){let t=e;if(t.key!==`Enter`&&t.key!==`Space`&&t.key!==` `)return;this.#t.trailingIconElement?.blur()}this.#t.textInputElement?.blur(),this.#t.selectedItems.clear(),this.setHostValue(),this.#n=``,this.isOpen=!1,this.#e&&this.#e(e);let t=new CustomEvent(`dropdownClosed`,{detail:{date:Date.now()},bubbles:!0,composed:!0});this.#t.dispatchEvent(t)},this.#t=e,this.#t.addController(this),this.handleSelect=this.handleSelect.bind(this),this.handleKeyup=this.handleKeyup.bind(this),this.task=new ve(this.#t,async([e])=>{if(!this.resolver?.searchQuery)return[];let t;return e?(t=await this.resolver.searchQuery(e),t.length||(t=[{id:`no-result`,title:this.#t.noContentText,isDisabled:!0}])):t=this.#r.length?this.#r:[{id:`initial`,title:this.#t.initialText,isDisabled:!0}],this.result=t,t},()=>[this.#n])}hostConnected(){requestAnimationFrame(()=>{this.#t.textInputElement&&this.#t.autofocus&&this.#t.textInputElement.focus()});let e=new Nt({detail:{disconnectedCallback:e=>{this.disconnectProvider=e},updateResolver:this.updateResolver},bubbles:!0,composed:!0,cancelable:!1});this.#t.dispatchEvent(e),document.body.addEventListener(`click`,this._handleGlobalClick)}hostDisconnected(){this.disconnectProvider&&this.disconnectProvider(),this.timer&&clearTimeout(this.timer),document.body.removeEventListener(`click`,this._handleGlobalClick),document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp)}updateSelectedByProp(){let{selectedId:e}=this.#t;if(this.#t.selectedItems.clear(),e){let t=this.flatResult.find(t=>t.id===e);t&&this.#t.selectedItems.add(t.id)}this.setHostValue()}setHostValue(){this.#t.value=this.allSelectedItems.map(e=>e.title).join(`, `)}get allSelectedItems(){return this.flatResult.filter(e=>this.#t.selectedItems.has(e.id))}get flatResult(){return this.result?this.result.reduce((e,t)=>t.type===`divider`?e:t.type===`section`&&t.children?(e.push(...t.children),e):(e.push(t),e),[]):[]}handleSelect(e){if(e.stopPropagation(),e.explicitOriginalTarget&&e.explicitOriginalTarget.type===`checkbox`)return;let t=this.flatResult;if(!t.length)return;let n=t[e.detail.index];if(!n?.id)return;let{id:r}=n;this.#t.selectedItems.has(r)?this.#t.selectedItems.delete(r):(this.#t.multiple||this.#t.selectedItems.clear(),this.#t.selectedItems.add(r)),this.setHostValue(),this.#t.multiple||(this.isOpen=!1),this.#t.dispatchEvent(new jt({detail:{selected:this.allSelectedItems},bubbles:!0,composed:!0}))}set isOpen(e){this._isOpen=e,this.#t.selectedItems.size&&this.task.run(),this._isOpen?document.body.addEventListener(`keyup`,this._handleGlobalKeyUp):(document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp),this.#t.textInputElement?.blur()),this.#t.requestUpdate()}get isOpen(){return this._isOpen}handleKeyup(e){let t=e.target;if(e.key===`ArrowDown`||e.key===`Enter`){this._isOpen&&this.result?.length&&this.#t.listElement?.focusItemAtIndex(0);return}this.timer&&clearTimeout(this.timer);let n=(t?.value??``).trim().toLowerCase();this.timer=setTimeout(()=>{this.#n=n,this.#t.requestUpdate()},250)}search(e){return this.#n=e.trim().toLowerCase(),this.task.run([this.#n])}},Ft=`fwc-searchable-dropdown-provider`,It=class extends l{#e;#t;get resolver(){return this.#e}set resolver(e){this.#e=e,this.connectResolver(e)}constructor(){super(),this.#t=new Set,this.handleConnect=e=>{e.stopPropagation();let{updateResolver:t,disconnectedCallback:n}=e.detail;this.#t.add(t),n(()=>{this.#t.delete(t)}),t(this.#e)},this.addEventListener(Mt,this.handleConnect)}connectedCallback(){super.connectedCallback(),this.addEventListener(Mt,this.handleConnect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(Mt,this.handleConnect)}connectResolver(e){this.#e=e;for(let t of this.#t)t(e)}render(){return a`<slot></slot>`}};function Lt(){typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown-provider`)&&customElements.define(Ft,It)}var w=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Rt=`fwc-searchable-dropdown`,T=class extends l{static{this.styles=[_e]}static get observedAttributes(){return[...super.observedAttributes,`select-text-on-focus`,`leading-icon`,`trailing-icon`,`dropdown-height`,`initial-text`,`no-content-text`,`selected-id`]}attributeChangedCallback(e,t,n){e===`select-text-on-focus`?this.selectTextOnFocus=n!==null&&n!==`false`:e===`leading-icon`&&n!==null?this.leadingIcon=n:e===`trailing-icon`&&n!==null?this.trailingIcon=n:e===`dropdown-height`&&n!==null?this.dropdownHeight=n:e===`initial-text`&&n!==null?this.initialText=n:e===`no-content-text`&&n!==null?this.noContentText=n:e===`selected-id`&&(this.selectedId=n??void 0),super.attributeChangedCallback(e,t,n)}constructor(){super(),this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=``,this.trailingIcon=`close`,this.value=``,this.variant=`page`,this.selectedItems=new Set,this.controller=new Pt(this)}updated(e){super.updated(e),e.has(`resolver`)&&this.resolver&&this.controller.updateResolver(this.resolver),e.has(`selectedId`)&&this.controller.updateSelectedByProp()}renderResultItem(e){let n=!!e.subTitle,r=e.meta||this.meta,i=e.graphic||this.graphic;return e.type===`divider`?a`<fwc-divider color="medium"></fwc-divider>`:r===`check`?a`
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
    `}renderItemGraphic(e,n){return e?n===`inline-svg`?a`<span slot="graphic">${At(e)}</span>`:n===`inline-html`?a`<span slot="graphic">${Ze(e)}</span>`:a`<fwc-icon slot="graphic" icon=${e}></fwc-icon>`:t}renderItemMeta(e,n){return e?n===`inline-svg`?a`<span slot="meta">${At(e)}</span>`:n===`inline-html`?a`<span slot="meta">${Ze(e)}</span>`:a`<fwc-icon slot="meta" icon=${e}></fwc-icon>`:t}renderResult(e){return a`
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
          icon=${g(this.leadingIcon)}
          label=${g(this.label)}
          placeholder=${g(this.placeholder)}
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
    `}};w([o({type:Boolean,reflect:!0})],T.prototype,`autofocus`,void 0),w([o({type:Boolean})],T.prototype,`selectTextOnFocus`,void 0),w([o({type:Boolean})],T.prototype,`disabled`,void 0),w([o({type:String})],T.prototype,`dropdownHeight`,void 0),w([o({type:String})],T.prototype,`graphic`,void 0),w([o({type:String})],T.prototype,`initialText`,void 0),w([o({type:String})],T.prototype,`noContentText`,void 0),w([o({type:String})],T.prototype,`label`,void 0),w([o({type:String})],T.prototype,`leadingIcon`,void 0),w([o({type:String})],T.prototype,`meta`,void 0),w([o({type:Boolean})],T.prototype,`multiple`,void 0),w([o({type:String})],T.prototype,`placeholder`,void 0),w([o({type:String})],T.prototype,`selectedId`,void 0),w([o({type:String})],T.prototype,`trailingIcon`,void 0),w([o({type:String})],T.prototype,`value`,void 0),w([o({type:String})],T.prototype,`variant`,void 0),w([o({attribute:!1})],T.prototype,`resolver`,void 0),w([_(`fwc-textinput`)],T.prototype,`textInputElement`,void 0),w([_(`fwc-list`)],T.prototype,`listElement`,void 0),w([_(`fwc-icon[slot="trailing"]`)],T.prototype,`trailingIconElement`,void 0);function zt(){ye(),u(),Ue(),de(),We(),Lt(),typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown`)&&customElements.define(Rt,T)}var Bt=`ctx-selector-clear`,Vt=class e extends CustomEvent{static{this.eventName=Bt}constructor(t={date:Date.now()}){super(e.eventName,{bubbles:!0,composed:!0,cancelable:!0,detail:t})}},Ht={id:`default-context-placeholder`,title:`Select Context`,subTitle:`Context`,graphic:`list`,isDisabled:!0},E=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ut=`fwc-context-selector`,D=class extends l{constructor(){super(...arguments),this.open=!1,this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=`Search context...`,this.trailingIcon=`close`,this.value=``,this.variant=`header`,this.activeItem=Ht,this._handleExternalClear=e=>{(e.composedPath?.()??[]).includes(this)||(this.activeItem=Ht,this.open=!1)},this._handleDocumentClick=e=>{this.open&&((e.composedPath?.()??[]).includes(this)||(this.open=!1))},this._handleDocumentKeydown=e=>{this.open&&e.key===`Escape`&&(this.open=!1)},this._openSearch=e=>{e.stopPropagation(),this.disabled||(this.open=!0)},this._handleDropdownSelect=e=>{let t=e.detail?.selected?.[0];t&&(this.activeItem=t),this.open=!1},this._handleDropdownClosed=()=>{this.open=!1},this._handleDropdownInput=()=>{let e=this.dropdownElement;if(!e)return;this.#e&&clearTimeout(this.#e);let t=e.value;this.#e=setTimeout(()=>{e.controller.search(t)},150)}}static{this.styles=i`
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
  `}#e;connectedCallback(){super.connectedCallback(),document.addEventListener(Bt,this._handleExternalClear),document.addEventListener(`click`,this._handleDocumentClick),document.addEventListener(`keydown`,this._handleDocumentKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(Bt,this._handleExternalClear),document.removeEventListener(`click`,this._handleDocumentClick),document.removeEventListener(`keydown`,this._handleDocumentKeydown),this.#e&&clearTimeout(this.#e)}willUpdate(e){super.willUpdate(e),e.has(`previewItem`)&&(this.activeItem=this.previewItem??Ht)}async updated(e){if(super.updated(e),e.has(`open`)&&this.open){await this.updateComplete;let e=this.dropdownElement;e&&(await e.updateComplete,e.controller.isOpen=!0,e.textInputElement?.focus())}}clear(e){e?.stopPropagation(),this.activeItem=Ht,this.open=!1,this.dropdownElement&&(this.dropdownElement.selectedItems.clear(),this.dropdownElement.value=``),this.dispatchEvent(new Vt({date:Date.now()}))}render(){let e=!(!this.activeItem||this.activeItem.isDisabled);return this.open?a`
        <div class="root">
          <div class="dropdown-wrap" part="dropdown">
            <fwc-searchable-dropdown
              autofocus
              ?select-text-on-focus=${this.selectTextOnFocus}
              ?disabled=${this.disabled}
              dropdown-height=${this.dropdownHeight}
              graphic=${g(this.graphic)}
              initial-text=${this.initialText}
              no-content-text=${this.noContentText}
              label=${g(this.label)}
              leading-icon=${this.leadingIcon}
              meta=${g(this.meta)}
              ?multiple=${this.multiple}
              placeholder=${this.placeholder}
              selected-id=${g(this.selectedId)}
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
              ${this.activeItem.title??Ht.title}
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
    `}};E([o({attribute:!1})],D.prototype,`previewItem`,void 0),E([o({type:Boolean,reflect:!0})],D.prototype,`open`,void 0),E([o({type:Boolean,reflect:!0})],D.prototype,`autofocus`,void 0),E([o({type:Boolean,attribute:`select-text-on-focus`})],D.prototype,`selectTextOnFocus`,void 0),E([o({type:Boolean,reflect:!0})],D.prototype,`disabled`,void 0),E([o({type:String,attribute:`dropdown-height`})],D.prototype,`dropdownHeight`,void 0),E([o({type:String})],D.prototype,`graphic`,void 0),E([o({type:String,attribute:`initial-text`})],D.prototype,`initialText`,void 0),E([o({type:String,attribute:`no-content-text`})],D.prototype,`noContentText`,void 0),E([o({type:String})],D.prototype,`label`,void 0),E([o({type:String,attribute:`leading-icon`})],D.prototype,`leadingIcon`,void 0),E([o({type:String})],D.prototype,`meta`,void 0),E([o({type:Boolean})],D.prototype,`multiple`,void 0),E([o({type:String})],D.prototype,`placeholder`,void 0),E([o({type:String,attribute:`selected-id`})],D.prototype,`selectedId`,void 0),E([o({type:String,attribute:`trailing-icon`})],D.prototype,`trailingIcon`,void 0),E([o({type:String})],D.prototype,`value`,void 0),E([o({type:String})],D.prototype,`variant`,void 0),E([o({attribute:!1})],D.prototype,`resolver`,void 0),E([n()],D.prototype,`activeItem`,void 0),E([_(`fwc-searchable-dropdown`)],D.prototype,`dropdownElement`,void 0);function Wt(){u(),zt(),typeof customElements<`u`&&!customElements.get(`fwc-context-selector`)&&customElements.define(Ut,D)}Wt(),Lt(),zt();var Gt=f({tagName:Ft,elementClass:It,react:b}),Kt=f({tagName:Rt,elementClass:T,react:b,events:{onSelect:`select`}});function qt({resolver:e,children:t}){return(0,S.jsx)(Gt,{resolver:e,children:t})}var Jt=f({tagName:Ut,elementClass:D,react:b,events:{onSelect:`select`,onClearContext:Bt,onDropdownClosed:`dropdownClosed`}}),Yt=6048e5,Xt=864e5,Zt=43200,Qt=1440,$t=Symbol.for(`constructDateFrom`);function O(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&$t in e?e[$t](t):e instanceof Date?new e.constructor(t):new Date(t)}function k(e,t){return O(t||e,e)}var en={};function tn(){return en}function A(e,t){let n=tn(),r=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??n.weekStartsOn??n.locale?.options?.weekStartsOn??0,i=k(e,t?.in),a=i.getDay(),o=(a<r?7:0)+a-r;return i.setDate(i.getDate()-o),i.setHours(0,0,0,0),i}function nn(e,t){return A(e,{...t,weekStartsOn:1})}function rn(e,t){let n=k(e,t?.in),r=n.getFullYear(),i=O(n,0);i.setFullYear(r+1,0,4),i.setHours(0,0,0,0);let a=nn(i),o=O(n,0);o.setFullYear(r,0,4),o.setHours(0,0,0,0);let s=nn(o);return n.getTime()>=a.getTime()?r+1:n.getTime()>=s.getTime()?r:r-1}function an(e){let t=k(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),+e-n}function on(e,...t){let n=O.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function sn(e,t){let n=k(e,t?.in);return n.setHours(0,0,0,0),n}function cn(e,t,n){let[r,i]=on(n?.in,e,t),a=sn(r),o=sn(i),s=+a-an(a),c=+o-an(o);return Math.round((s-c)/Xt)}function ln(e,t){let n=rn(e,t),r=O(t?.in||e,0);return r.setFullYear(n,0,4),r.setHours(0,0,0,0),nn(r)}function un(e,t){let n=+k(e)-k(t);return n<0?-1:n>0?1:n}function dn(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function fn(e){return!(!dn(e)&&typeof e!=`number`||isNaN(+k(e)))}function pn(e,t,n){let[r,i]=on(n?.in,e,t),a=r.getFullYear()-i.getFullYear(),o=r.getMonth()-i.getMonth();return a*12+o}function mn(e){return t=>{let n=(e?Math[e]:Math.trunc)(t);return n===0?0:n}}function hn(e,t){return+k(e)-k(t)}function gn(e,t){let n=k(e,t?.in);return n.setHours(23,59,59,999),n}function _n(e,t){let n=k(e,t?.in),r=n.getMonth();return n.setFullYear(n.getFullYear(),r+1,0),n.setHours(23,59,59,999),n}function vn(e,t){let n=k(e,t?.in);return+gn(n,t)==+_n(n,t)}function yn(e,t,n){let[r,i,a]=on(n?.in,e,e,t),o=un(i,a),s=Math.abs(pn(i,a));if(s<1)return 0;i.getMonth()===1&&i.getDate()>27&&i.setDate(30),i.setMonth(i.getMonth()-o*s);let c=un(i,a)===-o;vn(r)&&s===1&&un(r,a)===1&&(c=!1);let l=o*(s-+c);return l===0?0:l}function bn(e,t,n){let r=hn(e,t)/1e3;return mn(n?.roundingMethod)(r)}function xn(e,t){let n=k(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}var Sn={lessThanXSeconds:{one:`less than a second`,other:`less than {{count}} seconds`},xSeconds:{one:`1 second`,other:`{{count}} seconds`},halfAMinute:`half a minute`,lessThanXMinutes:{one:`less than a minute`,other:`less than {{count}} minutes`},xMinutes:{one:`1 minute`,other:`{{count}} minutes`},aboutXHours:{one:`about 1 hour`,other:`about {{count}} hours`},xHours:{one:`1 hour`,other:`{{count}} hours`},xDays:{one:`1 day`,other:`{{count}} days`},aboutXWeeks:{one:`about 1 week`,other:`about {{count}} weeks`},xWeeks:{one:`1 week`,other:`{{count}} weeks`},aboutXMonths:{one:`about 1 month`,other:`about {{count}} months`},xMonths:{one:`1 month`,other:`{{count}} months`},aboutXYears:{one:`about 1 year`,other:`about {{count}} years`},xYears:{one:`1 year`,other:`{{count}} years`},overXYears:{one:`over 1 year`,other:`over {{count}} years`},almostXYears:{one:`almost 1 year`,other:`almost {{count}} years`}},Cn=(e,t,n)=>{let r,i=Sn[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,t.toString()),n?.addSuffix?n.comparison&&n.comparison>0?`in `+r:r+` ago`:r};function j(e){return(t={})=>{let n=t.width?String(t.width):e.defaultWidth;return e.formats[n]||e.formats[e.defaultWidth]}}var wn={date:j({formats:{full:`EEEE, MMMM do, y`,long:`MMMM do, y`,medium:`MMM d, y`,short:`MM/dd/yyyy`},defaultWidth:`full`}),time:j({formats:{full:`h:mm:ss a zzzz`,long:`h:mm:ss a z`,medium:`h:mm:ss a`,short:`h:mm a`},defaultWidth:`full`}),dateTime:j({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},Tn={lastWeek:`'last' eeee 'at' p`,yesterday:`'yesterday at' p`,today:`'today at' p`,tomorrow:`'tomorrow at' p`,nextWeek:`eeee 'at' p`,other:`P`},En=(e,t,n,r)=>Tn[e];function M(e){return(t,n)=>{let r=n?.context?String(n.context):`standalone`,i;if(r===`formatting`&&e.formattingValues){let t=e.defaultFormattingWidth||e.defaultWidth,r=n?.width?String(n.width):t;i=e.formattingValues[r]||e.formattingValues[t]}else{let t=e.defaultWidth,r=n?.width?String(n.width):e.defaultWidth;i=e.values[r]||e.values[t]}let a=e.argumentCallback?e.argumentCallback(t):t;return i[a]}}var Dn={ordinalNumber:(e,t)=>{let n=Number(e),r=n%100;if(r>20||r<10)switch(r%10){case 1:return n+`st`;case 2:return n+`nd`;case 3:return n+`rd`}return n+`th`},era:M({values:{narrow:[`B`,`A`],abbreviated:[`BC`,`AD`],wide:[`Before Christ`,`Anno Domini`]},defaultWidth:`wide`}),quarter:M({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1st quarter`,`2nd quarter`,`3rd quarter`,`4th quarter`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:M({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],wide:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]},defaultWidth:`wide`}),day:M({values:{narrow:[`S`,`M`,`T`,`W`,`T`,`F`,`S`],short:[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],abbreviated:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],wide:[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]},defaultWidth:`wide`}),dayPeriod:M({values:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`}},defaultWidth:`wide`,formattingValues:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`}},defaultFormattingWidth:`wide`})};function N(e){return(t,n={})=>{let r=n.width,i=r&&e.matchPatterns[r]||e.matchPatterns[e.defaultMatchWidth],a=t.match(i);if(!a)return null;let o=a[0],s=r&&e.parsePatterns[r]||e.parsePatterns[e.defaultParseWidth],c=Array.isArray(s)?kn(s,e=>e.test(o)):On(s,e=>e.test(o)),l;l=e.valueCallback?e.valueCallback(c):c,l=n.valueCallback?n.valueCallback(l):l;let u=t.slice(o.length);return{value:l,rest:u}}}function On(e,t){for(let n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&t(e[n]))return n}function kn(e,t){for(let n=0;n<e.length;n++)if(t(e[n]))return n}function An(e){return(t,n={})=>{let r=t.match(e.matchPattern);if(!r)return null;let i=r[0],a=t.match(e.parsePattern);if(!a)return null;let o=e.valueCallback?e.valueCallback(a[0]):a[0];o=n.valueCallback?n.valueCallback(o):o;let s=t.slice(i.length);return{value:o,rest:s}}}var jn={ordinalNumber:An({matchPattern:/^(\d+)(th|st|nd|rd)?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:N({matchPatterns:{narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^b/i,/^(a|c)/i]},defaultParseWidth:`any`}),quarter:N({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:N({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:N({matchPatterns:{narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},defaultParseWidth:`any`}),dayPeriod:N({matchPatterns:{narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},defaultParseWidth:`any`})},Mn={code:`en-US`,formatDistance:Cn,formatLong:wn,formatRelative:En,localize:Dn,match:jn,options:{weekStartsOn:0,firstWeekContainsDate:1}};function Nn(e,t){let n=k(e,t?.in);return cn(n,xn(n))+1}function Pn(e,t){let n=k(e,t?.in),r=+nn(n)-ln(n);return Math.round(r/Yt)+1}function Fn(e,t){let n=k(e,t?.in),r=n.getFullYear(),i=tn(),a=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??i.firstWeekContainsDate??i.locale?.options?.firstWeekContainsDate??1,o=O(t?.in||e,0);o.setFullYear(r+1,0,a),o.setHours(0,0,0,0);let s=A(o,t),c=O(t?.in||e,0);c.setFullYear(r,0,a),c.setHours(0,0,0,0);let l=A(c,t);return+n>=+s?r+1:+n>=+l?r:r-1}function In(e,t){let n=tn(),r=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??n.firstWeekContainsDate??n.locale?.options?.firstWeekContainsDate??1,i=Fn(e,t),a=O(t?.in||e,0);return a.setFullYear(i,0,r),a.setHours(0,0,0,0),A(a,t)}function Ln(e,t){let n=k(e,t?.in),r=+A(n,t)-In(n,t);return Math.round(r/Yt)+1}function P(e,t){return(e<0?`-`:``)+Math.abs(e).toString().padStart(t,`0`)}var F={y(e,t){let n=e.getFullYear(),r=n>0?n:1-n;return P(t===`yy`?r%100:r,t.length)},M(e,t){let n=e.getMonth();return t===`M`?String(n+1):P(n+1,2)},d(e,t){return P(e.getDate(),t.length)},a(e,t){let n=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.toUpperCase();case`aaa`:return n;case`aaaaa`:return n[0];default:return n===`am`?`a.m.`:`p.m.`}},h(e,t){return P(e.getHours()%12||12,t.length)},H(e,t){return P(e.getHours(),t.length)},m(e,t){return P(e.getMinutes(),t.length)},s(e,t){return P(e.getSeconds(),t.length)},S(e,t){let n=t.length,r=e.getMilliseconds();return P(Math.trunc(r*10**(n-3)),t.length)}},Rn={am:`am`,pm:`pm`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},zn={G:function(e,t,n){let r=+(e.getFullYear()>0);switch(t){case`G`:case`GG`:case`GGG`:return n.era(r,{width:`abbreviated`});case`GGGGG`:return n.era(r,{width:`narrow`});default:return n.era(r,{width:`wide`})}},y:function(e,t,n){if(t===`yo`){let t=e.getFullYear(),r=t>0?t:1-t;return n.ordinalNumber(r,{unit:`year`})}return F.y(e,t)},Y:function(e,t,n,r){let i=Fn(e,r),a=i>0?i:1-i;return t===`YY`?P(a%100,2):t===`Yo`?n.ordinalNumber(a,{unit:`year`}):P(a,t.length)},R:function(e,t){return P(rn(e),t.length)},u:function(e,t){return P(e.getFullYear(),t.length)},Q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`Q`:return String(r);case`QQ`:return P(r,2);case`Qo`:return n.ordinalNumber(r,{unit:`quarter`});case`QQQ`:return n.quarter(r,{width:`abbreviated`,context:`formatting`});case`QQQQQ`:return n.quarter(r,{width:`narrow`,context:`formatting`});default:return n.quarter(r,{width:`wide`,context:`formatting`})}},q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`q`:return String(r);case`qq`:return P(r,2);case`qo`:return n.ordinalNumber(r,{unit:`quarter`});case`qqq`:return n.quarter(r,{width:`abbreviated`,context:`standalone`});case`qqqqq`:return n.quarter(r,{width:`narrow`,context:`standalone`});default:return n.quarter(r,{width:`wide`,context:`standalone`})}},M:function(e,t,n){let r=e.getMonth();switch(t){case`M`:case`MM`:return F.M(e,t);case`Mo`:return n.ordinalNumber(r+1,{unit:`month`});case`MMM`:return n.month(r,{width:`abbreviated`,context:`formatting`});case`MMMMM`:return n.month(r,{width:`narrow`,context:`formatting`});default:return n.month(r,{width:`wide`,context:`formatting`})}},L:function(e,t,n){let r=e.getMonth();switch(t){case`L`:return String(r+1);case`LL`:return P(r+1,2);case`Lo`:return n.ordinalNumber(r+1,{unit:`month`});case`LLL`:return n.month(r,{width:`abbreviated`,context:`standalone`});case`LLLLL`:return n.month(r,{width:`narrow`,context:`standalone`});default:return n.month(r,{width:`wide`,context:`standalone`})}},w:function(e,t,n,r){let i=Ln(e,r);return t===`wo`?n.ordinalNumber(i,{unit:`week`}):P(i,t.length)},I:function(e,t,n){let r=Pn(e);return t===`Io`?n.ordinalNumber(r,{unit:`week`}):P(r,t.length)},d:function(e,t,n){return t===`do`?n.ordinalNumber(e.getDate(),{unit:`date`}):F.d(e,t)},D:function(e,t,n){let r=Nn(e);return t===`Do`?n.ordinalNumber(r,{unit:`dayOfYear`}):P(r,t.length)},E:function(e,t,n){let r=e.getDay();switch(t){case`E`:case`EE`:case`EEE`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`EEEEE`:return n.day(r,{width:`narrow`,context:`formatting`});case`EEEEEE`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},e:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`e`:return String(a);case`ee`:return P(a,2);case`eo`:return n.ordinalNumber(a,{unit:`day`});case`eee`:return n.day(i,{width:`abbreviated`,context:`formatting`});case`eeeee`:return n.day(i,{width:`narrow`,context:`formatting`});case`eeeeee`:return n.day(i,{width:`short`,context:`formatting`});default:return n.day(i,{width:`wide`,context:`formatting`})}},c:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`c`:return String(a);case`cc`:return P(a,t.length);case`co`:return n.ordinalNumber(a,{unit:`day`});case`ccc`:return n.day(i,{width:`abbreviated`,context:`standalone`});case`ccccc`:return n.day(i,{width:`narrow`,context:`standalone`});case`cccccc`:return n.day(i,{width:`short`,context:`standalone`});default:return n.day(i,{width:`wide`,context:`standalone`})}},i:function(e,t,n){let r=e.getDay(),i=r===0?7:r;switch(t){case`i`:return String(i);case`ii`:return P(i,t.length);case`io`:return n.ordinalNumber(i,{unit:`day`});case`iii`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`iiiii`:return n.day(r,{width:`narrow`,context:`formatting`});case`iiiiii`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},a:function(e,t,n){let r=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`});case`aaa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`aaaaa`:return n.dayPeriod(r,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(r,{width:`wide`,context:`formatting`})}},b:function(e,t,n){let r=e.getHours(),i;switch(i=r===12?Rn.noon:r===0?Rn.midnight:r/12>=1?`pm`:`am`,t){case`b`:case`bb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`bbb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`bbbbb`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},B:function(e,t,n){let r=e.getHours(),i;switch(i=r>=17?Rn.evening:r>=12?Rn.afternoon:r>=4?Rn.morning:Rn.night,t){case`B`:case`BB`:case`BBB`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`BBBBB`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},h:function(e,t,n){if(t===`ho`){let t=e.getHours()%12;return t===0&&(t=12),n.ordinalNumber(t,{unit:`hour`})}return F.h(e,t)},H:function(e,t,n){return t===`Ho`?n.ordinalNumber(e.getHours(),{unit:`hour`}):F.H(e,t)},K:function(e,t,n){let r=e.getHours()%12;return t===`Ko`?n.ordinalNumber(r,{unit:`hour`}):P(r,t.length)},k:function(e,t,n){let r=e.getHours();return r===0&&(r=24),t===`ko`?n.ordinalNumber(r,{unit:`hour`}):P(r,t.length)},m:function(e,t,n){return t===`mo`?n.ordinalNumber(e.getMinutes(),{unit:`minute`}):F.m(e,t)},s:function(e,t,n){return t===`so`?n.ordinalNumber(e.getSeconds(),{unit:`second`}):F.s(e,t)},S:function(e,t){return F.S(e,t)},X:function(e,t,n){let r=e.getTimezoneOffset();if(r===0)return`Z`;switch(t){case`X`:return Vn(r);case`XXXX`:case`XX`:return Hn(r);default:return Hn(r,`:`)}},x:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`x`:return Vn(r);case`xxxx`:case`xx`:return Hn(r);default:return Hn(r,`:`)}},O:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`O`:case`OO`:case`OOO`:return`GMT`+Bn(r,`:`);default:return`GMT`+Hn(r,`:`)}},z:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`z`:case`zz`:case`zzz`:return`GMT`+Bn(r,`:`);default:return`GMT`+Hn(r,`:`)}},t:function(e,t,n){return P(Math.trunc(e/1e3),t.length)},T:function(e,t,n){return P(+e,t.length)}};function Bn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=Math.trunc(r/60),a=r%60;return a===0?n+String(i):n+String(i)+t+P(a,2)}function Vn(e,t){return e%60==0?(e>0?`-`:`+`)+P(Math.abs(e)/60,2):Hn(e,t)}function Hn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=P(Math.trunc(r/60),2),a=P(r%60,2);return n+i+t+a}var Un=(e,t)=>{switch(e){case`P`:return t.date({width:`short`});case`PP`:return t.date({width:`medium`});case`PPP`:return t.date({width:`long`});default:return t.date({width:`full`})}},Wn=(e,t)=>{switch(e){case`p`:return t.time({width:`short`});case`pp`:return t.time({width:`medium`});case`ppp`:return t.time({width:`long`});default:return t.time({width:`full`})}},Gn={p:Wn,P:(e,t)=>{let n=e.match(/(P+)(p+)?/)||[],r=n[1],i=n[2];if(!i)return Un(e,t);let a;switch(r){case`P`:a=t.dateTime({width:`short`});break;case`PP`:a=t.dateTime({width:`medium`});break;case`PPP`:a=t.dateTime({width:`long`});break;default:a=t.dateTime({width:`full`})}return a.replace(`{{date}}`,Un(r,t)).replace(`{{time}}`,Wn(i,t))}},Kn=/^D+$/,qn=/^Y+$/,Jn=[`D`,`DD`,`YY`,`YYYY`];function Yn(e){return Kn.test(e)}function Xn(e){return qn.test(e)}function Zn(e,t,n){let r=Qn(e,t,n);if(console.warn(r),Jn.includes(e))throw RangeError(r)}function Qn(e,t,n){let r=e[0]===`Y`?`years`:`days of the month`;return`Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}var $n=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,er=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,tr=/^'([^]*?)'?$/,nr=/''/g,rr=/[a-zA-Z]/;function ir(e,t,n){let r=tn(),i=n?.locale??r.locale??Mn,a=n?.firstWeekContainsDate??n?.locale?.options?.firstWeekContainsDate??r.firstWeekContainsDate??r.locale?.options?.firstWeekContainsDate??1,o=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0,s=k(e,n?.in);if(!fn(s))throw RangeError(`Invalid time value`);let c=t.match(er).map(e=>{let t=e[0];return t===`p`||t===`P`?(0,Gn[t])(e,i.formatLong):e}).join(``).match($n).map(e=>{if(e===`''`)return{isToken:!1,value:`'`};let t=e[0];if(t===`'`)return{isToken:!1,value:ar(e)};if(zn[t])return{isToken:!0,value:e};if(t.match(rr))throw RangeError("Format string contains an unescaped latin alphabet character `"+t+"`");return{isToken:!1,value:e}});i.localize.preprocessor&&(c=i.localize.preprocessor(s,c));let l={firstWeekContainsDate:a,weekStartsOn:o,locale:i};return c.map(r=>{if(!r.isToken)return r.value;let a=r.value;return(!n?.useAdditionalWeekYearTokens&&Xn(a)||!n?.useAdditionalDayOfYearTokens&&Yn(a))&&Zn(a,t,String(e)),(0,zn[a[0]])(s,a,i.localize,l)}).join(``)}function ar(e){let t=e.match(tr);return t?t[1].replace(nr,`'`):e}function or(e,t,n){let r=tn(),i=n?.locale??r.locale??Mn,a=un(e,t);if(isNaN(a))throw RangeError(`Invalid time value`);let o=Object.assign({},n,{addSuffix:n?.addSuffix,comparison:a}),[s,c]=on(n?.in,...a>0?[t,e]:[e,t]),l=bn(c,s),u=(an(c)-an(s))/1e3,d=Math.round((l-u)/60),f;if(d<2)return n?.includeSeconds?l<5?i.formatDistance(`lessThanXSeconds`,5,o):l<10?i.formatDistance(`lessThanXSeconds`,10,o):l<20?i.formatDistance(`lessThanXSeconds`,20,o):l<40?i.formatDistance(`halfAMinute`,0,o):l<60?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,1,o):d===0?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,d,o);if(d<45)return i.formatDistance(`xMinutes`,d,o);if(d<90)return i.formatDistance(`aboutXHours`,1,o);if(d<1440){let e=Math.round(d/60);return i.formatDistance(`aboutXHours`,e,o)}if(d<2520)return i.formatDistance(`xDays`,1,o);if(d<43200){let e=Math.round(d/Qt);return i.formatDistance(`xDays`,e,o)}if(d<86400)return f=Math.round(d/Zt),i.formatDistance(`aboutXMonths`,f,o);if(f=yn(c,s),f<12){let e=Math.round(d/Zt);return i.formatDistance(`xMonths`,e,o)}{let e=f%12,t=Math.trunc(f/12);return e<3?i.formatDistance(`aboutXYears`,t,o):e<9?i.formatDistance(`overXYears`,t,o):i.formatDistance(`almostXYears`,t+1,o)}}function sr(e,t,n){let[r,i]=on(n?.in,e,t),a=tn(),o=n?.locale??a.locale??Mn,s=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??a.weekStartsOn??a.locale?.options?.weekStartsOn??0,c=cn(r,i);if(isNaN(c))throw RangeError(`Invalid time value`);let l;return l=c<-6?`other`:c<-1?`lastWeek`:c<0?`yesterday`:c<1?`today`:c<2?`tomorrow`:c<7?`nextWeek`:`other`,ir(r,o.formatRelative(l,r,i,{locale:o,weekStartsOn:s}),{locale:o,weekStartsOn:s})}var cr={code:`en-GB`,formatDistance:Cn,formatLong:{date:j({formats:{full:`EEEE, d MMMM yyyy`,long:`d MMMM yyyy`,medium:`d MMM yyyy`,short:`dd/MM/yyyy`},defaultWidth:`full`}),time:j({formats:{full:`HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:j({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},formatRelative:En,localize:Dn,match:jn,options:{weekStartsOn:1,firstWeekContainsDate:4}},lr={lessThanXSeconds:{one:`mindre enn ett sekund`,other:`mindre enn {{count}} sekunder`},xSeconds:{one:`ett sekund`,other:`{{count}} sekunder`},halfAMinute:`et halvt minutt`,lessThanXMinutes:{one:`mindre enn ett minutt`,other:`mindre enn {{count}} minutter`},xMinutes:{one:`ett minutt`,other:`{{count}} minutter`},aboutXHours:{one:`omtrent en time`,other:`omtrent {{count}} timer`},xHours:{one:`en time`,other:`{{count}} timer`},xDays:{one:`en dag`,other:`{{count}} dager`},aboutXWeeks:{one:`omtrent en uke`,other:`omtrent {{count}} uker`},xWeeks:{one:`en uke`,other:`{{count}} uker`},aboutXMonths:{one:`omtrent en måned`,other:`omtrent {{count}} måneder`},xMonths:{one:`en måned`,other:`{{count}} måneder`},aboutXYears:{one:`omtrent ett år`,other:`omtrent {{count}} år`},xYears:{one:`ett år`,other:`{{count}} år`},overXYears:{one:`over ett år`,other:`over {{count}} år`},almostXYears:{one:`nesten ett år`,other:`nesten {{count}} år`}},ur=(e,t,n)=>{let r,i=lr[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,String(t)),n?.addSuffix?n.comparison&&n.comparison>0?`om `+r:r+` siden`:r},dr={date:j({formats:{full:`EEEE d. MMMM y`,long:`d. MMMM y`,medium:`d. MMM y`,short:`dd.MM.y`},defaultWidth:`full`}),time:j({formats:{full:`'kl'. HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:j({formats:{full:`{{date}} 'kl.' {{time}}`,long:`{{date}} 'kl.' {{time}}`,medium:`{{date}} {{time}}`,short:`{{date}} {{time}}`},defaultWidth:`full`})},fr={lastWeek:`'forrige' eeee 'kl.' p`,yesterday:`'i går kl.' p`,today:`'i dag kl.' p`,tomorrow:`'i morgen kl.' p`,nextWeek:`EEEE 'kl.' p`,other:`P`},pr={code:`nb`,formatDistance:ur,formatLong:dr,formatRelative:(e,t,n,r)=>fr[e],localize:{ordinalNumber:(e,t)=>Number(e)+`.`,era:M({values:{narrow:[`f.Kr.`,`e.Kr.`],abbreviated:[`f.Kr.`,`e.Kr.`],wide:[`før Kristus`,`etter Kristus`]},defaultWidth:`wide`}),quarter:M({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1. kvartal`,`2. kvartal`,`3. kvartal`,`4. kvartal`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:M({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`jan.`,`feb.`,`mars`,`apr.`,`mai`,`juni`,`juli`,`aug.`,`sep.`,`okt.`,`nov.`,`des.`],wide:[`januar`,`februar`,`mars`,`april`,`mai`,`juni`,`juli`,`august`,`september`,`oktober`,`november`,`desember`]},defaultWidth:`wide`}),day:M({values:{narrow:[`S`,`M`,`T`,`O`,`T`,`F`,`L`],short:[`sø`,`ma`,`ti`,`on`,`to`,`fr`,`lø`],abbreviated:[`søn`,`man`,`tir`,`ons`,`tor`,`fre`,`lør`],wide:[`søndag`,`mandag`,`tirsdag`,`onsdag`,`torsdag`,`fredag`,`lørdag`]},defaultWidth:`wide`}),dayPeriod:M({values:{narrow:{am:`a`,pm:`p`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},abbreviated:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morgenen`,afternoon:`på ettermiddagen`,evening:`på kvelden`,night:`på natten`}},defaultWidth:`wide`})},match:{ordinalNumber:An({matchPattern:/^(\d+)\.?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:N({matchPatterns:{narrow:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,abbreviated:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,wide:/^(før Kristus|før vår tid|etter Kristus|vår tid)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^f/i,/^e/i]},defaultParseWidth:`any`}),quarter:N({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](\.)? kvartal/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:N({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mars?|apr|mai|juni?|juli?|aug|sep|okt|nov|des)\.?/i,wide:/^(januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^mai/i,/^jun/i,/^jul/i,/^aug/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:N({matchPatterns:{narrow:/^[smtofl]/i,short:/^(sø|ma|ti|on|to|fr|lø)/i,abbreviated:/^(søn|man|tir|ons|tor|fre|lør)/i,wide:/^(søndag|mandag|tirsdag|onsdag|torsdag|fredag|lørdag)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^s/i,/^m/i,/^ti/i,/^o/i,/^to/i,/^f/i,/^l/i]},defaultParseWidth:`any`}),dayPeriod:N({matchPatterns:{narrow:/^(midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten)|[ap])/i,any:/^([ap]\.?\s?m\.?|midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a(\.?\s?m\.?)?$/i,pm:/^p(\.?\s?m\.?)?$/i,midnight:/^midn/i,noon:/^midd/i,morning:/morgen/i,afternoon:/ettermiddag/i,evening:/kveld/i,night:/natt/i}},defaultParseWidth:`any`})},options:{weekStartsOn:1,firstWeekContainsDate:4}},mr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},hr=`fwc-datetime`,I={date:`PP`,datetime:`PPpp`,time:`p`,iso:`yyyy-MM-dd'T'HH:mm:ssXXX`},gr={"en-GB":cr,enGB:cr,"en-US":Mn,enUS:Mn,nb:pr,"nb-NO":pr,no:pr};function _r(e){return e?gr[e]??gr[e.replace(`_`,`-`)]??cr:cr}function vr(e){if(e==null||e===``)return;let t=e instanceof Date?e:new Date(e);return fn(t)?t:void 0}var yr={fromAttribute(e){return vr(e)},toAttribute(e){let t=vr(e);return t?t.toISOString():null}},br={fromAttribute(e){if(e)return e in I?I[e]:e}},xr=class extends l{constructor(){super(...arguments),this.date=new Date,this.locale=`en-GB`}get resolvedDate(){return vr(this.date)}get formatted(){let e=this.resolvedDate;if(!e)return``;let t=this.format??`datetime`,n=t in I?I[t]:t,r=_r(this.locale);try{return ir(e,n,{locale:r})}catch{return ir(e,n,{locale:r,useAdditionalWeekYearTokens:!0,useAdditionalDayOfYearTokens:!0})}}createRenderRoot(){return this}render(){let e=this.resolvedDate?.toISOString();return a`<time datetime=${g(e)}>${this.formatted}</time>`}};mr([o({reflect:!0,converter:yr})],xr.prototype,`date`,void 0),mr([o({type:String,converter:br})],xr.prototype,`format`,void 0),mr([o({type:String})],xr.prototype,`locale`,void 0);function Sr(){typeof customElements<`u`&&!customElements.get(`fwc-datetime`)&&customElements.define(hr,xr)}var L=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Cr=`fwc-daterange`,wr={fromAttribute(e){return vr(e)},toAttribute(e){let t=vr(e);return t?t.toISOString():null}},R=class extends l{constructor(){super(...arguments),this.from=new Date,this.variant=`datetime`,this.locale=`en-GB`,this.seconds=!1,this.weekstart=1,this.suffix=!1,this.capitalize=!1}createRenderRoot(){return this}get fromDate(){return vr(this.from)??new Date}get toDate(){return vr(this.to)}formatText(e){return this.capitalize&&e.length>0?e.charAt(0).toUpperCase()+e.slice(1):e}get distance(){return this.formatText(or(this.fromDate,this.toDate??new Date,{locale:_r(this.locale),addSuffix:this.suffix,includeSeconds:this.seconds}))}get relative(){return this.formatText(sr(this.fromDate,this.toDate??new Date,{locale:_r(this.locale),weekStartsOn:this.weekstart}))}render(){let e=this.format!==void 0&&this.variant===`datetime`?`datetime`:this.variant;if(e===`distance`)return a`<span>${this.distance}</span>`;if(e===`relative`)return a`<span>${this.relative}</span>`;let n=this.toDate;return a`
      <fwc-datetime
        .date=${this.fromDate}
        locale=${this.locale}
        format=${g(this.format)}
      ></fwc-datetime>
      ${n?a`
              <span aria-hidden="true"> – </span>
              <fwc-datetime
                .date=${n}
                locale=${this.locale}
                format=${g(this.format)}
              ></fwc-datetime>
            `:t}
    `}};L([o({converter:wr})],R.prototype,`from`,void 0),L([o({converter:wr})],R.prototype,`to`,void 0),L([o({type:String,reflect:!0})],R.prototype,`variant`,void 0),L([o({type:String})],R.prototype,`format`,void 0),L([o({type:String,reflect:!0})],R.prototype,`locale`,void 0),L([o({type:Boolean})],R.prototype,`seconds`,void 0),L([o({type:Number})],R.prototype,`weekstart`,void 0),L([o({type:Boolean})],R.prototype,`suffix`,void 0),L([o({type:Boolean})],R.prototype,`capitalize`,void 0);function Tr(){Sr(),typeof customElements<`u`&&!customElements.get(`fwc-daterange`)&&customElements.define(Cr,R)}Sr(),Tr();var Er=f({tagName:hr,elementClass:xr,react:b}),Dr=f({tagName:Cr,elementClass:R,react:b}),z=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Or=`fwc-dialog`,kr={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},B=class extends l{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.closable=!0,this.size=`md`,this.hasHeaderSlot=!1,this.hasActionsSlot=!1,this.isSyncingClose=!1,this.handleDocumentKeyDown=e=>{this.open&&e.key===`Escape`&&(e.preventDefault(),this.handleEscapeAttempt())}}static{this.styles=i`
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
    `}};z([o({type:Boolean,reflect:!0})],B.prototype,`open`,void 0),z([o({converter:kr,reflect:!0})],B.prototype,`dismissible`,void 0),z([o({attribute:`is-dismissable`,converter:kr})],B.prototype,`isDismissable`,null),z([o({converter:kr,reflect:!0})],B.prototype,`closable`,void 0),z([o({attribute:`show-close`,converter:kr})],B.prototype,`showClose`,null),z([o({type:String,reflect:!0})],B.prototype,`size`,void 0),z([o({type:String})],B.prototype,`heading`,void 0),z([n()],B.prototype,`hasHeaderSlot`,void 0),z([n()],B.prototype,`hasActionsSlot`,void 0),z([_(`dialog.dialog`)],B.prototype,`dialogEl`,void 0);function Ar(){fe(),typeof customElements<`u`&&!customElements.get(`fwc-dialog`)&&customElements.define(Or,B)}Ar();var jr=f({tagName:Or,elementClass:B,react:b,events:{onClose:`close`,onFusionClose:`fusion-close`,onCancel:`cancel`}});function Mr({children:e,...t}){return(0,S.jsx)(`div`,{slot:`header`,...t,children:e})}function Nr({children:e,style:t,...n}){return(0,S.jsx)(`h2`,{style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...t},...n,children:e})}function Pr({children:e,scrollable:t,...n}){return(0,S.jsx)(`div`,{...n,children:e})}var Fr=Pr;function Ir({children:e,style:t,...n}){return(0,S.jsx)(`div`,{slot:`actions`,style:{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:`var(--eds-spacing-horizontal-xs, 8px)`,...t},...n,children:e})}var Lr=Object.assign(jr,{Header:Mr,Title:Nr,CustomContent:Pr,Content:Fr,Actions:Ir}),Rr=f({tagName:Ee,elementClass:Se,react:b}),zr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Br=`fwc-empty-state`,Vr={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`};function Hr(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function Ur(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var Wr=class extends l{constructor(){super(...arguments),this.heading=``,this.description=``,this.variant=`neutral`,this.compact=!1}static{this.styles=i`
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
      font-size: var(--eds-typography-heading-sm-font-size, 1.125rem);
      line-height: var(--eds-typography-heading-sm-line-height, 1.5rem);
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
  `}handleSlotChange(){this.requestUpdate()}render(){let e=this.icon||Vr[this.variant],n=Hr(this,`icon`)||!!e,r=Ur(this),i=Hr(this,`actions`),o=this.variant===`danger`?`alert`:`status`;return a`
      <div
        class="container"
        part="container"
        role=${o}
        data-variant=${this.variant}
        ?data-compact=${this.compact}
      >
        <div class="icon-wrap" part="icon" ?hidden=${!n}>
          <slot name="icon" @slotchange=${this.handleSlotChange}>
            ${e?a`<fwc-icon name=${e}></fwc-icon>`:t}
          </slot>
        </div>

        ${this.heading?a`<h3 class="heading" part="heading">${this.heading}</h3>`:t}

        ${this.description?a`<p class="description" part="description">${this.description}</p>`:t}

        <div class="body" part="body" ?hidden=${!r}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!i}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};zr([o({type:String})],Wr.prototype,`heading`,void 0),zr([o({type:String})],Wr.prototype,`description`,void 0),zr([o({type:String,reflect:!0})],Wr.prototype,`icon`,void 0),zr([o({type:String,reflect:!0})],Wr.prototype,`variant`,void 0),zr([o({type:Boolean,reflect:!0})],Wr.prototype,`compact`,void 0);function Gr(){u(),typeof customElements<`u`&&!customElements.get(`fwc-empty-state`)&&customElements.define(Br,Wr)}Gr();var Kr=f({tagName:Br,elementClass:Wr,react:b});function qr(e){return e==null?!1:typeof e==`string`?e.trim().length>0:e instanceof Set?e.size>0:Array.isArray(e)?e.length>0:!!e}function Jr(e,t,n,r){let i=e;for(let a of Object.values(t)){if(r?.includes(a.key))continue;let t=n[a.key];t!==void 0&&(i=a.filterFn(i,t,e))}return i}function Yr(e,t){switch(t.type){case`REGISTER_FILTER`:{let{filter:n}=t,r=e.filters[n.key],i=r&&r.title===n.title&&r.filterFn===n.filterFn&&r.initial===n.initial&&r.hasChanged===n.hasChanged,a=Object.hasOwn(e.selections,n.key);if(i&&(a||n.initial===void 0))return e;let o=!a&&n.initial!==void 0?{...e.selections,[n.key]:n.initial}:e.selections;return{filters:i?e.filters:{...e.filters,[n.key]:n},selections:o}}case`UNREGISTER_FILTER`:{if(!Object.hasOwn(e.filters,t.key))return e;let n={...e.filters};return delete n[t.key],{...e,filters:n}}case`SET_SELECTION`:return Object.is(e.selections[t.key],t.value)?e:{...e,selections:{...e.selections,[t.key]:t.value}};case`REMOVE_SELECTION`:{let n=e.selections[t.key];if(n===void 0)return e;if(t.value!==void 0&&n instanceof Set){let r=new Set(n);return r.delete(t.value),{...e,selections:{...e.selections,[t.key]:r}}}let r={...e.selections};return typeof n==`string`?r[t.key]=``:n instanceof Set?r[t.key]=new Set:delete r[t.key],{...e,selections:r}}case`CLEAR_SELECTIONS`:{let t={};for(let[n,r]of Object.entries(e.selections))typeof r==`string`?t[n]=``:r instanceof Set&&(t[n]=new Set);return{...e,selections:t}}default:return e}}var Xr=b.createContext(null);function Zr(){let e=b.useContext(Xr);if(!e)throw Error(`useFilterContext must be used within a <FilterProvider>.`);return e}function Qr({data:e,initialSelection:t,initialFilters:n,children:r}){let[i,a]=b.useReducer(Yr,void 0,()=>({filters:{...n??{}},selections:{...t??{}}})),o=b.useCallback(e=>{a({type:`REGISTER_FILTER`,filter:e})},[]),s=b.useCallback(e=>{a({type:`UNREGISTER_FILTER`,key:e})},[]),c=b.useCallback((e,t)=>{a({type:`SET_SELECTION`,key:e,value:t})},[]),l=b.useCallback((e,t)=>{a({type:`REMOVE_SELECTION`,key:e,value:t})},[]),u=b.useCallback(()=>{a({type:`CLEAR_SELECTIONS`})},[]),d=b.useMemo(()=>Jr(e,i.filters,i.selections),[e,i.filters,i.selections]),f=b.useMemo(()=>({source:e,data:d,filters:i.filters,selections:i.selections,registerFilter:o,unregisterFilter:s,setSelection:c,removeSelection:l,clearSelections:u}),[e,d,i.filters,i.selections,o,s,c,l,u]);return(0,S.jsx)(Xr.Provider,{value:f,children:r})}function $r(e){let{registerFilter:t,unregisterFilter:n,setSelection:r}=Zr(),{key:i}=e;return b.useLayoutEffect(()=>{t(e)},[t,e]),b.useLayoutEffect(()=>()=>{n(i)},[n,i]),b.useCallback(e=>{r(i,e)},[r,i])}function ei(e){let{source:t,data:n,filters:r,selections:i}=Zr(),a=e?.exclude?.join(`\0`)??``;return b.useMemo(()=>a?Jr(t,r,i,e?.exclude):n,[n,a,r,e?.exclude,i,t])}function ti(e){let{selections:t}=Zr();return t[e]}function ni(){let{filters:e,selections:t,clearSelections:n}=Zr(),r=b.useMemo(()=>{let n={};for(let r of Object.values(e)){let e=t[r.key];(r.hasChanged?r.hasChanged(e,r.initial):qr(e))&&(n[r.key]=e)}return n},[e,t]);return{clear:n,hasChanges:Object.keys(r).length>0,changed:r}}function ri(e,t){if(e&&typeof e==`object`)return t.split(`.`).reduce((e,t)=>{if(e&&typeof e==`object`&&t in e)return e[t]},e)}function ii(e,t){if(typeof t==`function`){let n=t(e);return n?Array.isArray(n)?n:[n]:[]}let n=ri(e,t);if(n==null||n===``)return[];if(Array.isArray(n))return n.filter(e=>e!=null&&e!==``).map(e=>({key:String(e),label:String(e)}));let r=String(n);return[{key:r,label:r}]}var ai=(e,t)=>e.label.localeCompare(t.label);function oi({filterKey:e,title:t,selector:n=e,enableAll:r=!1,initial:i,filterFn:a,sortFn:o=ai,hideEmpty:s=!1,className:c,style:l}){let{source:u}=Zr(),d=ei({exclude:b.useMemo(()=>[e],[e])}),f=b.useMemo(()=>a||((e,t)=>!t||t.size===0?e:e.filter(e=>ii(e,n).some(e=>t.has(e.key)))),[a,n]),ee=$r(b.useMemo(()=>({key:e,title:t??e,initial:i,filterFn:f,hasChanged:e=>!!(e&&e.size>0)}),[e,t,i,f])),p=ti(e),m=b.useMemo(()=>p??new Set,[p]),ne=b.useMemo(()=>{let e=new Map;for(let t of u){let r=new Set;for(let i of ii(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t?t.totalCount+=1:e.set(i.key,{label:i.label??i.key,totalCount:1,count:0})}}for(let t of d){let r=new Set;for(let i of ii(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t&&(t.count+=1)}}let t=[];for(let[n,r]of e.entries()){let e=r.count===0&&!m.has(n);s&&e||t.push({key:n,label:r.label,count:r.count,totalCount:r.totalCount,inactive:e})}return t.sort(o)},[u,d,n,m,s,o]),h=b.useMemo(()=>ne.map(e=>e.key),[ne]),re=h.length>0&&h.every(e=>m.has(e)),ie=m.size>0&&!re,oe=b.useCallback((e,t)=>{let n=new Set(m);t?n.add(e):n.delete(e),ee(n)},[m,ee]),se=b.useCallback(e=>{ee(e?new Set(h):new Set)},[h,ee]);return(0,S.jsxs)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-3xs, 0.25rem)`,minWidth:`180px`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,...l},children:[t&&(0,S.jsx)(`div`,{style:{fontSize:`0.8125rem`,fontWeight:600,letterSpacing:`0.01em`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,paddingBottom:`var(--eds-spacing-vertical-3xs, 0.25rem)`,borderBottom:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`},children:t}),(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2px`,maxHeight:`220px`,overflowY:`auto`,paddingRight:`2px`},children:[r&&(0,S.jsxs)(`div`,{"data-filter-option":`all`,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`},children:[(0,S.jsx)(te,{label:`Select all`,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,S.jsx)(ae,{name:`${e}-all`,checked:re,indeterminate:ie,reducedTouchTarget:!0,onFusionChange:e=>se(e.detail.checked)})}),(0,S.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:d.length})]}),ne.map(e=>{let t=m.has(e.key);return(0,S.jsxs)(`div`,{"data-filter-option":e.key,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`,opacity:e.inactive?.5:1},children:[(0,S.jsx)(te,{label:e.label,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,S.jsx)(ae,{name:e.key,value:e.key,checked:t,reducedTouchTarget:!0,onFusionChange:t=>oe(e.key,t.detail.checked)})}),(0,S.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:e.count})]},e.key)})]})]})}function si({variant:e=`ghost`,color:t=`primary`,size:n=`sm`,icon:r=`refresh`,disabled:i=!1,className:a,style:o,children:s}){let{clear:c,hasChanges:l}=ni();return(0,S.jsx)(p,{variant:e,color:t,size:n,icon:r,disabled:i||!l,className:a,style:o,"data-filter-clear":``,onFusionClick:c,children:s??`Clear filters`})}var ci={small:`var(--eds-spacing-horizontal-sm, 0.75rem)`,medium:`var(--eds-spacing-horizontal-md, 1rem)`,large:`var(--eds-spacing-horizontal-lg, 1.5rem)`};function li({spacing:e=`medium`,className:t,style:n,children:r,...i}){return(0,S.jsx)(`div`,{...i,className:t,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(190px, 1fr))`,gap:ci[e],alignItems:`start`,...n},children:r})}var ui=f({tagName:Ke,elementClass:Ve,react:b,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}});function di(e){return e==null?``:typeof e==`string`||typeof e==`number`||typeof e==`boolean`?String(e):Array.isArray(e)?e.map(di).join(` `):typeof e==`object`?Object.values(e).map(di).join(` `):``}function fi(e,t){let n=t.trim().toLowerCase();return n?e.filter(e=>di(e).toLowerCase().includes(n)):e}function pi({filterKey:e,title:t,label:n,placeholder:r=`Search...`,initial:i=``,filterFn:a,disabled:o=!1,variant:s=`outlined`,className:c,style:l}){let u=a??fi,d=$r(b.useMemo(()=>({key:e,title:t??n??`Search`,initial:i,filterFn:u,hasChanged:e=>!!(e&&e.trim().length>0)}),[e,t,n,i,u])),f=ti(e)??``;return(0,S.jsx)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,minWidth:`200px`,...l},children:(0,S.jsx)(ui,{type:`search`,icon:`search`,dense:!0,variant:s,label:n,placeholder:r,disabled:o,value:f,onFusionInput:e=>d(e.detail.value),style:{width:`100%`}})})}function mi(e){if(e==null)return[];if(typeof e==`string`){let t=e.trim();return t?[t]:[]}return e instanceof Set?Array.from(e,e=>String(e)):Array.isArray(e)?e.map(e=>String(e)):[]}function hi({variant:e,color:t,size:n,chips:r,mode:i=`value`,className:a,style:o,...s}){let{filters:c,selections:l,removeSelection:u}=Zr(),d=e??r?.variant??`outlined`,f=t??r?.color??`primary`,ee=n??r?.size??`medium`,te=b.useMemo(()=>{let e=[];for(let t of Object.values(c)){let n=mi(l[t.key]);if(n.length===0)continue;let r=t.title??t.key;if(i===`group`)e.push({id:t.key,filterKey:t.key,filterTitle:r,label:`${r} (${n.length})`});else for(let i of n)e.push({id:`${t.key}:${i}`,filterKey:t.key,filterTitle:r,value:typeof l[t.key]==`string`?void 0:i,label:`${r}: ${i}`})}return e},[c,l,i]);return te.length===0?null:(0,S.jsx)(`div`,{...s,className:a,"data-filter-selection-chips":``,style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,...o},children:te.map(e=>(0,S.jsx)(re,{value:e.id,removable:!0,variant:d,color:f,size:ee,onFusionRemove:()=>u(e.filterKey,e.value),children:e.label},e.id))})}function gi({showBar:e=!0,showSelector:t=!1,showFilters:n=!0,showSelection:r=!0,selectedFilters:i,searchKey:a=`search`,searchPlaceholder:o=`Search...`,searchFn:s,className:c,style:l,children:u,...d}){let[f,ee]=b.useState(n),[m,ne]=b.useState(!1);b.useEffect(()=>{ee(n)},[n]);let h=b.useMemo(()=>{let e=[];return b.Children.forEach(u,t=>{b.isValidElement(t)&&t.props.filterKey&&e.push({key:t.props.filterKey,title:t.props.title??t.props.filterKey,element:t})}),e},[u]),[re,ie]=b.useState(()=>new Set(i??h.map(e=>e.key)));b.useEffect(()=>{ie(i?new Set(i):e=>{let t=new Set(e),n=!1;for(let e of h)t.has(e.key)||(t.add(e.key),n=!0);return n?t:e})},[h,i]);let oe=b.useCallback((e,t)=>{ie(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r})},[]),se=b.useMemo(()=>h.filter(e=>re.has(e.key)).map(e=>e.element),[h,re]),ce=r===!0||r===`collapsed`&&!f;return(0,S.jsxs)(`div`,{...d,className:c,"data-filter-panel":``,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-sm, 0.75rem)`,padding:`var(--eds-spacing-inset-md-vertical-squared, 1rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.5rem)`,border:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`,backgroundColor:`var(--eds-color-bg-neutral-surface, #ffffff)`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,boxSizing:`border-box`,...l},children:[e&&(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-sm, 0.75rem)`},children:[(0,S.jsx)(pi,{filterKey:a,title:`Search`,placeholder:o,filterFn:s,style:{flex:`1 1 220px`,maxWidth:`340px`}}),(0,S.jsxs)(`div`,{style:{marginLeft:`auto`,display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`},children:[(0,S.jsx)(si,{}),t&&h.length>0&&(0,S.jsxs)(et,{placement:`bottom-end`,show:m,onClose:()=>ne(!1),children:[(0,S.jsx)(p,{variant:`outlined`,size:`sm`,icon:`filter_alt`,onFusionClick:()=>ne(e=>!e),children:`Facets`}),(0,S.jsx)(`div`,{slot:`popover`,style:{display:`flex`,flexDirection:`column`,gap:`4px`,minWidth:`170px`},children:h.map(e=>(0,S.jsx)(te,{label:e.title,nowrap:!0,children:(0,S.jsx)(ae,{checked:re.has(e.key),reducedTouchTarget:!0,onFusionChange:t=>oe(e.key,t.detail.checked)})},e.key))})]}),h.length>0&&(0,S.jsx)(p,{variant:`outlined`,size:`sm`,icon:f?`chevron_up`:`chevron_down`,trailingIcon:!0,"data-filter-toggle":``,onFusionClick:()=>ee(e=>!e),children:f?`Hide filters`:`Show filters`})]})]}),ce&&(0,S.jsx)(hi,{}),h.length>0&&(0,S.jsxs)(`div`,{"data-filter-facets":``,"data-open":f?`true`:`false`,style:{display:f?`flex`:`none`,flexDirection:`column`,gap:`0.75rem`},children:[e&&(0,S.jsx)(Rr,{color:`subtle`,spacing:`small`}),(0,S.jsx)(`div`,{style:{padding:`var(--eds-spacing-inset-sm-vertical-squared, 0.75rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.25rem)`,backgroundColor:`var(--eds-color-bg-neutral-canvas, #f7f7f7)`},children:(0,S.jsx)(li,{children:se})})]})]})}var V=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},_i=`fwc-icon-button-toggle`,H=class extends l{constructor(){super(...arguments),this.on=!1,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.ariaLabel=null}static{this.styles=i`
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
        aria-label=${g(n??void 0)}
        @click=${this.handleClick}
      >
        ${this.on?a`<slot name="onIcon">${e?a`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`:a`<slot name="offIcon">${e?a`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`}
      </button>
    `}};V([o({type:Boolean,reflect:!0})],H.prototype,`on`,void 0),V([o({type:String,attribute:`on-icon`})],H.prototype,`onIcon`,void 0),V([o({type:String,attribute:`off-icon`})],H.prototype,`offIcon`,void 0),V([o({type:String,reflect:!0})],H.prototype,`color`,void 0),V([o({type:String,attribute:`on-color`})],H.prototype,`onColor`,void 0),V([o({type:String,attribute:`off-color`})],H.prototype,`offColor`,void 0),V([o({type:String,reflect:!0})],H.prototype,`size`,void 0),V([o({type:Boolean,reflect:!0})],H.prototype,`rounded`,void 0),V([o({type:Boolean,reflect:!0})],H.prototype,`disabled`,void 0),V([o({type:String,attribute:`aria-label`})],H.prototype,`ariaLabel`,void 0),V([o({type:String,attribute:`aria-label-on`})],H.prototype,`ariaLabelOn`,void 0),V([o({type:String,attribute:`aria-label-off`})],H.prototype,`ariaLabelOff`,void 0);function vi(){u(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button-toggle`)&&customElements.define(_i,H)}fe(),vi();var yi=f({tagName:ge,elementClass:le,react:b,events:{onFusionClick:`fusion-click`}}),bi=f({tagName:_i,elementClass:H,react:b,events:{onChange:`change`}}),U=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},xi=`fwc-image-compare`;function Si(e){return Number.isFinite(e)?Math.round(Math.min(100,Math.max(0,e))*10)/10:50}var W=class extends l{constructor(){super(...arguments),this.beforeSrc=``,this.afterSrc=``,this.beforeAlt=`Before`,this.afterAlt=`After`,this.beforeLabel=`Before`,this.afterLabel=`After`,this.position=50,this.disabled=!1,this.checkerboard=!0,this.dragging=!1,this.activePointerId=null}static{this.styles=i`
    :host {
      display: block;
      font-family: inherit;
    }

    [hidden] {
      display: none;
    }

    .stage {
      position: relative;
      display: grid;
      width: 100%;
      overflow: hidden;
      border-radius: var(
        --fusion-image-compare-radius,
        var(--eds-spacing-border-radius-rounded, 0.5rem)
      );
      border: 1px solid var(--eds-color-border-neutral-subtle, #d4d4d4);
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      user-select: none;
      touch-action: none;
      cursor: ew-resize;
      box-sizing: border-box;
    }

    .stage[data-checkerboard] {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      background-image:
        linear-gradient(
          45deg,
          var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1) 25%,
          transparent 25%
        ),
        linear-gradient(
          -45deg,
          var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1) 25%,
          transparent 25%
        ),
        linear-gradient(
          45deg,
          transparent 75%,
          var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1) 75%
        ),
        linear-gradient(
          -45deg,
          transparent 75%,
          var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1) 75%
        );
      background-size: 16px 16px;
      background-position:
        0 0,
        0 8px,
        8px -8px,
        -8px 0;
    }

    .stage[data-disabled] {
      cursor: default;
      opacity: 0.72;
    }

    .layer {
      grid-area: 1 / 1;
      min-width: 0;
      min-height: 0;
      position: relative;
    }

    .layer img,
    .layer ::slotted(*) {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
      pointer-events: none;
      user-select: none;
    }

    .layer-before {
      z-index: 1;
      clip-path: inset(0 calc(100% - var(--_pos, 50%)) 0 0);
    }

    .label {
      position: absolute;
      top: 0.625rem;
      z-index: 2;
      padding: 0.2rem 0.55rem;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--eds-color-text-neutral-strong, #1d1d1d);
      color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      font-weight: 600;
      line-height: 1.15;
      letter-spacing: 0.01em;
      pointer-events: none;
      opacity: 0.9;
    }

    .label-before {
      left: 0.625rem;
    }

    .label-after {
      right: 0.625rem;
    }

    .divider {
      position: absolute;
      top: 0;
      bottom: 0;
      left: var(--_pos, 50%);
      z-index: 3;
      width: 2px;
      transform: translateX(-50%);
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.65);
      outline: none;
      cursor: ew-resize;
    }

    .stage[data-disabled] .divider {
      cursor: default;
    }

    .handle {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 36px;
      height: 36px;
      border-radius: 9999px;
      border: 2px solid var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-accent-strong, #007079);
      box-shadow: var(
        --eds-elevation-high,
        0px 4px 12px 0px rgba(0, 0, 0, 0.2),
        0px 12px 16px 6px rgba(0, 0, 0, 0.12)
      );
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition:
        transform 100ms ease,
        background-color 100ms ease,
        color 100ms ease;
    }

    .stage:not([data-disabled]) .divider:hover .handle,
    .stage[data-dragging] .handle {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      transform: translate(-50%, -50%) scale(1.06);
    }

    .divider:focus-visible .handle {
      outline: 2px solid var(--eds-color-border-focus, #6fb6e9);
      outline-offset: 2px;
    }

    .handle svg {
      width: 18px;
      height: 18px;
      fill: currentColor;
      pointer-events: none;
    }
  `}willUpdate(e){if(e.has(`position`)){let e=Si(this.position);e!==this.position&&(this.position=e)}}setPositionAndEmit(e){let t=Si(e);if(t===this.position)return;this.position=t;let n={position:t};this.dispatchEvent(new CustomEvent(`change`,{detail:n,bubbles:!0,composed:!0}))}updateFromClientX(e){let t=this.stageEl;if(!t)return;let n=t.getBoundingClientRect();if(n.width<=0)return;let r=(e-n.left)/n.width*100;this.setPositionAndEmit(r)}handlePointerDown(e){this.disabled||e.pointerType===`mouse`&&e.button!==0||(this.dragging=!0,this.activePointerId=e.pointerId,this.stageEl?.setPointerCapture?.(e.pointerId),this.dividerEl?.focus(),this.updateFromClientX(e.clientX))}handlePointerMove(e){this.dragging&&!this.disabled&&(this.activePointerId===null||e.pointerId===this.activePointerId)&&this.updateFromClientX(e.clientX)}handlePointerUp(e){this.dragging&&(this.activePointerId===null||e.pointerId===this.activePointerId)&&(this.dragging=!1,this.activePointerId=null,this.stageEl?.hasPointerCapture?.(e.pointerId)&&this.stageEl.releasePointerCapture(e.pointerId))}handleKeyDown(e){if(this.disabled)return;let t=e.shiftKey?10:2,n=null;switch(e.key){case`ArrowLeft`:case`ArrowDown`:n=this.position-t;break;case`ArrowRight`:case`ArrowUp`:n=this.position+t;break;case`Home`:n=0;break;case`End`:n=100;break;default:return}e.preventDefault(),this.setPositionAndEmit(n)}render(){let e=Si(this.position);return a`
      <div
        class="stage"
        part="stage"
        style="--_pos: ${e}%"
        ?data-checkerboard=${this.checkerboard}
        ?data-disabled=${this.disabled}
        ?data-dragging=${this.dragging}
        @pointerdown=${this.handlePointerDown}
        @pointermove=${this.handlePointerMove}
        @pointerup=${this.handlePointerUp}
        @pointercancel=${this.handlePointerUp}
      >
        <div class="layer layer-after" part="after">
          <slot name="after">
            ${this.afterSrc?a`<img src=${this.afterSrc} alt=${this.afterAlt} draggable="false" />`:t}
          </slot>
        </div>

        <div class="layer layer-before" part="before">
          <slot name="before">
            ${this.beforeSrc?a`<img src=${this.beforeSrc} alt=${this.beforeAlt} draggable="false" />`:t}
          </slot>
        </div>

        ${this.beforeLabel?a`<span class="label label-before" part="before-label">${this.beforeLabel}</span>`:t}
        ${this.afterLabel?a`<span class="label label-after" part="after-label">${this.afterLabel}</span>`:t}

        <div
          class="divider"
          part="divider"
          role="slider"
          tabindex=${this.disabled?-1:0}
          aria-label="Image comparison slider"
          aria-orientation="horizontal"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${Math.round(e)}
          aria-valuetext="${Math.round(e)}%"
          aria-disabled=${this.disabled?`true`:`false`}
          @keydown=${this.handleKeyDown}
        >
          <span class="handle" part="handle" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M9.5 7L4.5 12l5 5V7zm5 0v10l5-5-5-5z"></path>
            </svg>
          </span>
        </div>
      </div>
    `}};U([o({type:String,attribute:`before-src`})],W.prototype,`beforeSrc`,void 0),U([o({type:String,attribute:`after-src`})],W.prototype,`afterSrc`,void 0),U([o({type:String,attribute:`before-alt`})],W.prototype,`beforeAlt`,void 0),U([o({type:String,attribute:`after-alt`})],W.prototype,`afterAlt`,void 0),U([o({type:String,attribute:`before-label`})],W.prototype,`beforeLabel`,void 0),U([o({type:String,attribute:`after-label`})],W.prototype,`afterLabel`,void 0),U([o({type:Number,reflect:!0})],W.prototype,`position`,void 0),U([o({type:Boolean,reflect:!0})],W.prototype,`disabled`,void 0),U([o({type:Boolean,reflect:!0})],W.prototype,`checkerboard`,void 0),U([n()],W.prototype,`dragging`,void 0),U([_(`.stage`)],W.prototype,`stageEl`,void 0),U([_(`.divider`)],W.prototype,`dividerEl`,void 0);function Ci(){typeof customElements<`u`&&!customElements.get(`fwc-image-compare`)&&customElements.define(xi,W)}Ci();var wi=f({tagName:xi,elementClass:W,react:b,events:{onChange:`change`}}),Ti=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ei=`fwc-intersection`,Di=e=>{if(!e)return;let t=e.split(`,`).map(e=>Number.parseFloat(e.trim())).filter(e=>!Number.isNaN(e));if(t.length!==0)return t.length===1?t[0]:t},Oi=class extends l{constructor(){super(...arguments),this.disabled=!1,this.once=!1}get intersected(){return this.hasAttribute(`intersected`)}get options(){return{rootMargin:this.margin,threshold:this.threshold}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.disabled||this.attachObserver()}disconnectedCallback(){super.disconnectedCallback(),this.detachObserver()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`disabled`,`margin`,`threshold`].includes(e)&&t!==n&&(this.disabled?this.detachObserver():this.isConnected&&this.attachObserver())}attachObserver(){this.detachObserver(),typeof IntersectionObserver<`u`&&(this.observer=new IntersectionObserver(e=>{let t=e[0];if(!t)return;t.isIntersecting?(this.setAttribute(`intersected`,``),this.once&&this.detachObserver()):this.removeAttribute(`intersected`);let n={entry:t,intersected:t.isIntersecting};this.dispatchEvent(new CustomEvent(`intersect`,{detail:n,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-intersect`,{detail:n,bubbles:!0,composed:!0}))},this.options),this.observer.observe(this))}detachObserver(){this.observer?.disconnect(),this.observer=void 0}};Ti([o({type:Boolean,reflect:!0})],Oi.prototype,`disabled`,void 0),Ti([o({type:Boolean,reflect:!0})],Oi.prototype,`once`,void 0),Ti([o({type:String})],Oi.prototype,`margin`,void 0),Ti([o({converter:{fromAttribute:Di}})],Oi.prototype,`threshold`,void 0);function ki(){typeof customElements<`u`&&!customElements.get(`fwc-intersection`)&&customElements.define(Ei,Oi)}ki();var Ai=f({tagName:Ei,elementClass:Oi,react:b,events:{onIntersect:`intersect`}}),ji=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Mi=`fwc-layout`,Ni=class extends l{constructor(){super(...arguments),this.sidebar=!1}static{this.styles=i`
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
    `}};ji([o({type:Boolean,reflect:!0})],Ni.prototype,`sidebar`,void 0);function Pi(){typeof customElements<`u`&&!customElements.get(`fwc-layout`)&&customElements.define(Mi,Ni)}Pi();var Fi=f({tagName:Mi,elementClass:Ni,react:b}),Ii=f({tagName:Pe,elementClass:Fe,react:b,events:{onAction:`action`,onSelected:`selected`}}),Li=f({tagName:Ye,elementClass:Ae,react:b}),Ri=f({tagName:Xe,elementClass:Me,react:b}),zi=f({tagName:Be,elementClass:Le,react:b});ke();var Bi=f({tagName:be,elementClass:Ce,react:b,events:{onAction:`action`,onOpened:`opened`,onClosed:`closed`}}),Vi=`fwc-page`,Hi=class extends l{static{this.styles=i`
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
    `}};function Ui(){typeof customElements<`u`&&!customElements.get(`fwc-page`)&&customElements.define(Vi,Hi)}var Wi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Gi=`fwc-page-header`,Ki=class extends l{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=i`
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
    `}};Wi([o({type:Boolean,reflect:!0})],Ki.prototype,`collapsed`,void 0);function qi(){typeof customElements<`u`&&!customElements.get(`fwc-page-header`)&&customElements.define(Gi,Ki)}Ui(),qi();var Ji=f({tagName:Vi,elementClass:Hi,react:b}),Yi=f({tagName:Gi,elementClass:Ki,react:b}),G=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Xi=`fwc-picture`,K=class extends l{constructor(){super(...arguments),this.src=``,this.alt=``,this.position=`center`,this.cover=!1,this.lazy=!1,this.hasLoaded=!1,this.hasError=!1}static{this.styles=i`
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
    `}};G([o({type:String})],K.prototype,`src`,void 0),G([o({type:String})],K.prototype,`alt`,void 0),G([o({type:String,reflect:!0})],K.prototype,`position`,void 0),G([o({type:Boolean,reflect:!0})],K.prototype,`cover`,void 0),G([o({type:Boolean,reflect:!0})],K.prototype,`lazy`,void 0),G([n()],K.prototype,`hasLoaded`,void 0),G([n()],K.prototype,`hasError`,void 0),G([n()],K.prototype,`width`,void 0),G([n()],K.prototype,`height`,void 0);function Zi(){typeof customElements<`u`&&!customElements.get(`fwc-picture`)&&customElements.define(Xi,K)}Zi();var Qi=f({tagName:Xi,elementClass:K,react:b});Je();var $i=f({tagName:Ie,elementClass:je,react:b,events:{onFusionChange:`fusion-change`}}),ea=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ta=`fwc-ripple`,q=class extends l{constructor(){super(...arguments),this.primary=!1,this.accent=!1,this.unbounded=!1,this.activated=!1,this.selected=!1,this.disabled=!1}static{this.styles=i`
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
  `}trigger(e,t){if(this.disabled)return;let n=this.shadowRoot?.querySelector(`.surface`);if(!n)return;let r=this.getBoundingClientRect(),i=Math.max(r.width,r.height,24),a=document.createElement(`span`);a.className=`wave`,a.style.width=`${i}px`,a.style.height=`${i}px`;let o=(e??r.width/2)-i/2,s=(t??r.height/2)-i/2;a.style.left=`${o}px`,a.style.top=`${s}px`,n.append(a),a.addEventListener(`animationend`,()=>a.remove(),{once:!0})}render(){return a`<span class="surface" part="surface" aria-hidden="true"></span>`}};ea([o({type:Boolean,reflect:!0})],q.prototype,`primary`,void 0),ea([o({type:Boolean,reflect:!0})],q.prototype,`accent`,void 0),ea([o({type:Boolean,reflect:!0})],q.prototype,`unbounded`,void 0),ea([o({type:Boolean,reflect:!0})],q.prototype,`activated`,void 0),ea([o({type:Boolean,reflect:!0})],q.prototype,`selected`,void 0),ea([o({type:Boolean,reflect:!0})],q.prototype,`disabled`,void 0);function na(){typeof customElements<`u`&&!customElements.get(`fwc-ripple`)&&customElements.define(ta,q)}na();var ra=f({tagName:ta,elementClass:q,react:b}),ia=f({tagName:Te,elementClass:De,react:b,events:{onSelected:`selected`,onChange:`change`}}),J=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},aa=`fwc-side-sheet`,oa=480,sa=24,ca={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},Y=class extends l{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.animated=!0,this.modal=!0,this.minWidth=oa,this.enableFullscreen=!1,this.panelWidth=oa,this.resizing=!1,this.fullscreen=!1,this.hasTitleSlot=!1,this.hasSubtitleSlot=!1,this.hasIndicatorSlot=!1,this.dragStartX=0,this.dragStartWidth=oa,this.handleDocumentKeyDown=e=>{this.open&&this.dismissible&&e.key===`Escape`&&(e.preventDefault(),this.requestClose(`escape`))},this.handleFullscreenChange=()=>{typeof document<`u`&&(!document.fullscreenElement&&this.fullscreen&&this.panelEl?this.fullscreen=!1:document.fullscreenElement===this.panelEl&&(this.fullscreen=!0))},this.handleWindowPointerMove=e=>{if(!this.resizing)return;let t=this.dragStartX-e.clientX;this.panelWidth=this.clampWidth(this.dragStartWidth+t)},this.handleWindowPointerUp=()=>{this.stopPointerResize(!0)}}static{this.styles=i`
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
  `}get isOpen(){return this.open}set isOpen(e){this.open=!!e}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get currentWidth(){return this.clampWidth(this.panelWidth)}get isFullscreen(){return this.fullscreen}connectedCallback(){super.connectedCallback(),this.panelWidth=this.resolveInitialWidth(),typeof document<`u`&&document.addEventListener(`fullscreenchange`,this.handleFullscreenChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.stopPointerResize(!1),typeof document<`u`&&document.removeEventListener(`fullscreenchange`,this.handleFullscreenChange)}willUpdate(e){if(e.has(`width`)||e.has(`minWidth`)||e.has(`maxWidth`)){let t=e.has(`width`)&&this.width!==void 0?this.width:Math.max(this.panelWidth,this.getMinWidth());this.panelWidth=this.clampWidth(t)}}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen()))}show(){this.open=!0}close(e=`api`){this.requestClose(e)}toggleFullscreen(){this.fullscreen?this.exitFullscreen():this.enterFullscreen()}getMinWidth(){return Number.isFinite(this.minWidth)&&this.minWidth>0?this.minWidth:oa}getMaxWidth(){let e=typeof window<`u`&&Number.isFinite(window.innerWidth)&&window.innerWidth>0?window.innerWidth:1/0,t=this.maxWidth!==void 0&&Number.isFinite(this.maxWidth)&&this.maxWidth>0?this.maxWidth:1/0;return Math.max(this.getMinWidth(),Math.min(e,t))}clampWidth(e){let t=this.getMinWidth(),n=this.getMaxWidth();return Math.round(Math.min(n,Math.max(t,e)))}resolveInitialWidth(){let e=this.width!==void 0&&Number.isFinite(this.width)?this.width:this.getMinWidth();return this.clampWidth(e)}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}enterFullscreen(){this.fullscreen=!0,this.panelEl&&typeof this.panelEl.requestFullscreen==`function`&&Promise.resolve(this.panelEl.requestFullscreen()).catch(()=>{})}exitFullscreen(){this.fullscreen=!1,typeof document<`u`&&document.fullscreenElement&&typeof document.exitFullscreen==`function`&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}handleScrimClick(){this.modal&&this.dismissible&&this.requestClose(`backdrop`)}handleCloseClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}handleResizePointerDown(e){if(e.button!==0&&e.pointerType===`mouse`)return;e.preventDefault(),e.stopPropagation(),this.dragStartX=e.clientX,this.dragStartWidth=this.currentWidth,this.resizing=!0,this.activePointerId=e.pointerId;let t=e.currentTarget;if(this.dragHandleEl=t??void 0,t&&typeof t.setPointerCapture==`function`)try{t.setPointerCapture(e.pointerId)}catch{}window.addEventListener(`pointermove`,this.handleWindowPointerMove),window.addEventListener(`pointerup`,this.handleWindowPointerUp),window.addEventListener(`pointercancel`,this.handleWindowPointerUp)}stopPointerResize(e){if(this.resizing){if(window.removeEventListener(`pointermove`,this.handleWindowPointerMove),window.removeEventListener(`pointerup`,this.handleWindowPointerUp),window.removeEventListener(`pointercancel`,this.handleWindowPointerUp),this.dragHandleEl&&this.activePointerId!==void 0&&typeof this.dragHandleEl.releasePointerCapture==`function`)try{this.dragHandleEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragHandleEl=void 0,this.resizing=!1,e&&this.emitResize()}}handleResizeKeyDown(e){if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let t=e.key===`ArrowLeft`?sa:-24,n=this.clampWidth(this.currentWidth+t);n!==this.panelWidth&&(this.panelWidth=n,this.emitResize())}emitResize(){let e={width:this.currentWidth};this.dispatchEvent(new CustomEvent(`resize`,{detail:e,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-resize`,{detail:e,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasTitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="title"]`)),this.hasSubtitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="subtitle"]`)),this.hasIndicatorSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="indicator"]`))}handleTitleSlotChange(e){this.hasTitleSlot=this.slotHasContent(e.target)}handleSubtitleSlotChange(e){this.hasSubtitleSlot=this.slotHasContent(e.target)}handleIndicatorSlotChange(e){this.hasIndicatorSlot=this.slotHasContent(e.target)}renderControls(){return a`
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
        style=${xe(r)}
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
                        style=${xe({backgroundColor:this.indicatorColor})}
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
    `}};J([o({type:Boolean,reflect:!0})],Y.prototype,`open`,void 0),J([o({attribute:`is-open`,converter:ca})],Y.prototype,`isOpen`,null),J([o({converter:ca,reflect:!0})],Y.prototype,`dismissible`,void 0),J([o({attribute:`is-dismissable`,converter:ca})],Y.prototype,`isDismissable`,null),J([o({attribute:`animate`,converter:ca,reflect:!0})],Y.prototype,`animated`,void 0),J([o({converter:ca,reflect:!0})],Y.prototype,`modal`,void 0),J([o({type:Number,attribute:`min-width`})],Y.prototype,`minWidth`,void 0),J([o({type:Number})],Y.prototype,`width`,void 0),J([o({type:Number,attribute:`max-width`})],Y.prototype,`maxWidth`,void 0),J([o({type:Boolean,attribute:`enable-fullscreen`,reflect:!0})],Y.prototype,`enableFullscreen`,void 0),J([o({type:String})],Y.prototype,`heading`,void 0),J([o({type:String,attribute:`sub-heading`})],Y.prototype,`subHeading`,void 0),J([o({type:String,attribute:`indicator-color`})],Y.prototype,`indicatorColor`,void 0),J([n()],Y.prototype,`panelWidth`,void 0),J([n()],Y.prototype,`resizing`,void 0),J([n()],Y.prototype,`fullscreen`,void 0),J([n()],Y.prototype,`hasTitleSlot`,void 0),J([n()],Y.prototype,`hasSubtitleSlot`,void 0),J([n()],Y.prototype,`hasIndicatorSlot`,void 0),J([_(`.panel`)],Y.prototype,`panelEl`,void 0);function la(){s({fullscreen:c,fullscreen_exit:d}),fe(),typeof customElements<`u`&&!customElements.get(`fwc-side-sheet`)&&customElements.define(aa,Y)}la();var ua=f({tagName:aa,elementClass:Y,react:b,events:{onClose:`close`,onFusionClose:`fusion-close`,onResize:`resize`,onFusionResize:`fusion-resize`}}),X=b.forwardRef(function({animate:e,animated:t,...n},r){let i=e??t;return(0,S.jsx)(ua,{ref:r,...n,animated:i})});function da({title:e,children:t,style:n,...r}){return(0,S.jsx)(`h2`,{slot:`title`,style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...n},...r,children:e??t})}function fa({subTitle:e,children:t,style:n,...r}){return(0,S.jsx)(`p`,{slot:`subtitle`,style:{margin:0,fontSize:`0.75rem`,lineHeight:1.4,color:`var(--eds-color-text-neutral-subtle, #565656)`,...n},...r,children:e??t})}function pa({children:e,style:t,...n}){return(0,S.jsx)(`div`,{slot:`actions`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-3xs, 4px)`,...t},...n,children:e})}function ma({children:e,...t}){return(0,S.jsx)(`div`,{...t,children:e})}function ha({color:e,style:t,...n}){return(0,S.jsx)(`span`,{slot:`indicator`,style:{display:`block`,width:`8px`,height:`3rem`,marginInlineEnd:`var(--eds-spacing-horizontal-md, 1rem)`,borderRadius:`2px`,backgroundColor:e??`var(--eds-color-bg-accent-fill-emphasis-default, #007079)`,flexShrink:0,...t},...n})}var ga=Object.assign(X,{Title:da,SubTitle:fa,Actions:pa,Content:ma,Indicator:ha});pe(),me();var _a=f({tagName:ue,elementClass:he,react:b}),va=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ya=`fwc-step`,ba=class extends l{constructor(){super(...arguments),this.stepKey=``,this.title=``,this.disabled=!1,this.done=!1,this.active=!1}static{this.styles=i`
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
    `}};va([o({type:String,reflect:!0,attribute:`step-key`})],ba.prototype,`stepKey`,void 0),va([o({type:String,reflect:!0})],ba.prototype,`title`,void 0),va([o({type:String,reflect:!0})],ba.prototype,`description`,void 0),va([o({type:Boolean,reflect:!0})],ba.prototype,`disabled`,void 0),va([o({type:Boolean,reflect:!0})],ba.prototype,`done`,void 0),va([o({type:Number,reflect:!0})],ba.prototype,`position`,void 0),va([o({type:String,reflect:!0})],ba.prototype,`badge`,void 0),va([o({type:Boolean,reflect:!0})],ba.prototype,`active`,void 0);function xa(){typeof customElements<`u`&&!customElements.get(`fwc-step`)&&customElements.define(ya,ba)}var Sa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ca=`fwc-stepper`,wa=class extends l{constructor(){super(...arguments),this.forceOrder=!1,this.hideNavButtons=!1,this.verticalSteps=!1,this.horizontalTitle=!1,this.divider=!1,this.currentStepKey=``,this.stepsVersion=0,this.handleStepUpdated=e=>{e.stopPropagation(),this.stepsVersion+=1}}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-step-updated`,this.handleStepUpdated)}disconnectedCallback(){this.removeEventListener(`fwc-step-updated`,this.handleStepUpdated),super.disconnectedCallback()}willUpdate(e){e.has(`stepKey`)&&this.stepKey!==void 0?this.currentStepKey=this.stepKey:e.has(`initialStepKey`)&&this.stepKey===void 0&&!this.currentStepKey&&this.initialStepKey&&(this.currentStepKey=this.initialStepKey)}updated(){this.syncStepElements()}get activeStepKey(){return this.stepKey===void 0?this.currentStepKey?this.currentStepKey:this.initialStepKey?this.initialStepKey:this.getStepElements()[0]?.stepKey??``:this.stepKey}next(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.find(e=>e.position>t.position&&!e.disabled);n&&this.selectStep(n.key)}previous(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.filter(e=>e.position<t.position&&!e.disabled),r=n[n.length-1];r&&this.selectStep(r.key)}goToStep(e){let t=this.getResolvedSteps().find(t=>t.key===e);t&&!t.disabled&&this.selectStep(t.key)}handleSlotChange(){let e=this.getStepElements();if(!this.currentStepKey&&this.stepKey===void 0){let t=this.initialStepKey&&e.some(e=>e.stepKey===this.initialStepKey)?this.initialStepKey:e[0]?.stepKey??``;t&&(this.currentStepKey=t)}this.stepsVersion+=1,this.syncStepElements()}getStepElements(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===ya)}getResolvedSteps(){let e=this.getStepElements(),t=this.activeStepKey,n=e.findIndex(e=>e.stepKey===t),r=n===-1?0:n,i=r+1;return e.map((e,t)=>{let n=e.position??t+1,a=t===r,o=this.forceOrder?n<i:!!e.done;return{element:e,key:e.stepKey||`step-${n}`,title:e.title,description:e.description,position:n,disabled:!!e.disabled,done:o,active:a,customBadge:e.getCustomBadgeText()}})}syncStepElements(){let e=this.getResolvedSteps();for(let t of e)t.element.active!==t.active&&(t.element.active=t.active)}selectStep(e){let t=this.getResolvedSteps(),n=t.find(t=>t.key===e);if(!n||n.disabled||n.key===this.activeStepKey)return;this.stepKey===void 0&&(this.currentStepKey=e);let r=t.map(e=>({key:e.key,position:e.position,disabled:e.disabled,done:this.forceOrder?e.position<n.position:e.done}));this.dispatchEvent(new CustomEvent(`change`,{detail:{stepKey:e,allSteps:r},bubbles:!0,composed:!0}))}handleStepClick(e){this.forceOrder||e.disabled||this.selectStep(e.key)}renderBadge(e){let t=e.disabled?`disabled`:e.active?`active`:e.done?`done`:`default`,n=e.customBadge?e.customBadge:e.done?a`<fwc-icon name="done"></fwc-icon>`:e.position;return a`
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
    `}};Sa([o({type:String,attribute:`step-key`})],wa.prototype,`stepKey`,void 0),Sa([o({type:String,attribute:`initial-step-key`})],wa.prototype,`initialStepKey`,void 0),Sa([o({type:Boolean,reflect:!0,attribute:`force-order`})],wa.prototype,`forceOrder`,void 0),Sa([o({type:Boolean,reflect:!0,attribute:`hide-nav-buttons`})],wa.prototype,`hideNavButtons`,void 0),Sa([o({type:Boolean,reflect:!0,attribute:`vertical-steps`})],wa.prototype,`verticalSteps`,void 0),Sa([o({type:Boolean,reflect:!0,attribute:`horizontal-title`})],wa.prototype,`horizontalTitle`,void 0),Sa([o({type:Boolean,reflect:!0})],wa.prototype,`divider`,void 0),Sa([n()],wa.prototype,`currentStepKey`,void 0),Sa([n()],wa.prototype,`stepsVersion`,void 0);function Ta(){u(),xa(),typeof customElements<`u`&&!customElements.get(`fwc-stepper`)&&customElements.define(Ca,wa)}Ta(),xa();var Ea=f({tagName:Ca,elementClass:wa,react:b,events:{onStepChange:`change`}}),Da=f({tagName:ya,elementClass:ba,react:b});function Oa({onChange:e,forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,children:c,className:l,style:u}){let d=b.useCallback(t=>{e?.(t.detail.stepKey,t.detail.allSteps)},[e]);return(0,S.jsx)(Ea,{forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,onStepChange:d,className:l,style:u,children:c})}function ka({title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,children:s,className:c,style:l}){return(0,S.jsx)(Da,{title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,className:c,style:l,children:s})}var Aa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ja=`fwc-table`,Ma=class extends l{constructor(){super(...arguments),this.dense=!1,this.striped=!1,this.stickyHeader=!1,this.bordered=!1,this.caption=``}static{this.styles=i`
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
    `}};Aa([o({type:Boolean,reflect:!0})],Ma.prototype,`dense`,void 0),Aa([o({type:Boolean,reflect:!0})],Ma.prototype,`striped`,void 0),Aa([o({type:Boolean,reflect:!0,attribute:`sticky-header`})],Ma.prototype,`stickyHeader`,void 0),Aa([o({type:Boolean,reflect:!0})],Ma.prototype,`bordered`,void 0),Aa([o({type:String,reflect:!0})],Ma.prototype,`caption`,void 0);function Na(){typeof customElements<`u`&&!customElements.get(`fwc-table`)&&customElements.define(ja,Ma)}var Pa=`fwc-table-body`,Fa=class extends l{static{this.styles=i`
    :host {
      display: table-row-group;
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`rowgroup`)}render(){return a`<slot></slot>`}};function Ia(){typeof customElements<`u`&&!customElements.get(`fwc-table-body`)&&customElements.define(Pa,Fa)}var La=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ra=`fwc-table-cell`,za=class extends l{constructor(){super(...arguments),this.align=`left`,this.numeric=!1}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`cell`)}render(){return a`<slot></slot>`}};La([o({type:String,reflect:!0})],za.prototype,`align`,void 0),La([o({type:Boolean,reflect:!0})],za.prototype,`numeric`,void 0);function Ba(){typeof customElements<`u`&&!customElements.get(`fwc-table-cell`)&&customElements.define(Ra,za)}var Va=`fwc-table-head`,Ha=class extends l{static{this.styles=i`
    :host {
      display: table-header-group;
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`rowgroup`)}render(){return a`<slot></slot>`}};function Ua(){typeof customElements<`u`&&!customElements.get(`fwc-table-head`)&&customElements.define(Va,Ha)}var Wa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ga=`fwc-table-header-cell`,Ka=class extends l{constructor(){super(...arguments),this.sortable=!1,this.sortDirection=`none`,this.align=`left`,this.column=``,this.handleClick=()=>{this.triggerSort()},this.handleKeyDown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.triggerSort())}}static{this.styles=i`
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
      `}};Wa([o({type:Boolean,reflect:!0})],Ka.prototype,`sortable`,void 0),Wa([o({type:String,reflect:!0,attribute:`sort-direction`})],Ka.prototype,`sortDirection`,void 0),Wa([o({type:String,reflect:!0})],Ka.prototype,`align`,void 0),Wa([o({type:String,reflect:!0})],Ka.prototype,`column`,void 0);function qa(){typeof customElements<`u`&&!customElements.get(`fwc-table-header-cell`)&&customElements.define(Ga,Ka)}var Ja=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ya=`fwc-table-row`,Xa=class extends l{constructor(){super(...arguments),this.selected=!1,this.interactive=!1}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`row`),this.syncAria()}willUpdate(){this.syncAria()}syncAria(){this.selected?this.setAttribute(`aria-selected`,`true`):this.removeAttribute(`aria-selected`)}render(){return a`<slot></slot>`}};Ja([o({type:Boolean,reflect:!0})],Xa.prototype,`selected`,void 0),Ja([o({type:Boolean,reflect:!0})],Xa.prototype,`interactive`,void 0);function Za(){typeof customElements<`u`&&!customElements.get(`fwc-table-row`)&&customElements.define(Ya,Xa)}Na(),Ua(),Ia(),Za(),qa(),Ba();var Qa=Object.assign(f({tagName:ja,elementClass:Ma,react:b,events:{onSort:`sort`}}),{Head:f({tagName:Va,elementClass:Ha,react:b}),Body:f({tagName:Pa,elementClass:Fa,react:b}),Row:f({tagName:Ya,elementClass:Xa,react:b}),HeaderCell:f({tagName:Ga,elementClass:Ka,react:b,events:{onSort:`sort`}}),Cell:f({tagName:Ra,elementClass:za,react:b})}),$a=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},eo=`fwc-tab`,to=0,no=class extends l{constructor(){super(...arguments),this.title=``,this.align=`left`,this.disabled=!1,this.active=!1,this.handleHostClick=e=>{this.disabled?(e.preventDefault(),e.stopPropagation()):this.dispatchEvent(new CustomEvent(`fwc-tab-select`,{detail:{tab:this},bubbles:!0,composed:!0}))}}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tab`),this.id||=(to+=1,`fwc-tab-${to}`),this.syncSlot(),this.syncAria(),this.addEventListener(`click`,this.handleHostClick)}disconnectedCallback(){this.removeEventListener(`click`,this.handleHostClick),super.disconnectedCallback()}willUpdate(){this.syncSlot(),this.syncAria()}syncSlot(){let e=this.align===`right`?`tab-right`:`tab`;this.getAttribute(`slot`)!==e&&this.setAttribute(`slot`,e)}syncAria(){this.setAttribute(`aria-selected`,this.active?`true`:`false`),this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.setAttribute(`tabindex`,!this.disabled&&this.active?`0`:`-1`)}render(){return a`
      <span class="label" part="label">
        <slot>${this.title}</slot>
      </span>
    `}};$a([o({type:String,reflect:!0,attribute:`tab-key`})],no.prototype,`tabKey`,void 0),$a([o({type:String,reflect:!0})],no.prototype,`title`,void 0),$a([o({type:String,reflect:!0})],no.prototype,`align`,void 0),$a([o({type:Boolean,reflect:!0})],no.prototype,`disabled`,void 0),$a([o({type:Boolean,reflect:!0})],no.prototype,`active`,void 0);function ro(){typeof customElements<`u`&&!customElements.get(`fwc-tab`)&&customElements.define(eo,no)}var io=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ao=`fwc-tab-panel`,oo=0,so=class extends l{constructor(){super(...arguments),this.active=!1}static{this.styles=i`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      padding-top: var(--fwc-tab-panel-padding-top, var(--eds-spacing-vertical-md, 16px));
    }

    :host(:not([active])) {
      display: none;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tabpanel`),this.id||=(oo+=1,`fwc-tab-panel-${oo}`),this.hasAttribute(`slot`)||this.setAttribute(`slot`,`panel`),this.syncVisibility()}willUpdate(){this.syncVisibility()}syncVisibility(){this.hidden=!this.active}render(){return a`<slot></slot>`}};io([o({type:String,reflect:!0,attribute:`tab-key`})],so.prototype,`tabKey`,void 0),io([o({type:Boolean,reflect:!0})],so.prototype,`active`,void 0);function co(){typeof customElements<`u`&&!customElements.get(`fwc-tab-panel`)&&customElements.define(ao,so)}var lo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},uo=`fwc-tabs`,fo={fromAttribute:e=>e!==null&&e!==`false`,toAttribute:e=>e?``:null},po=class extends l{constructor(){super(...arguments),this.activeIndex=0,this.variant=`default`,this.scrollable=!1,this.displayLine=!0,this.initializedUrlSync=!1,this.handlePopState=()=>{let e=this.readUrlParamValue();if(e===null)return;let t=this.resolveTabIndex(e);t!==-1&&t!==this.activeIndex&&this.activateIndex(t,{emit:!0,focus:!1,syncUrl:!1})},this.handleTabSelectEvent=e=>{e.stopPropagation();let t=this.getOrderedTabs().indexOf(e.detail.tab);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})},this.handleKeyDown=e=>{if(e.defaultPrevented)return;let t=this.getOrderedTabs();if(t.length===0)return;let n=e.composedPath(),r=this.shadowRoot?.querySelector(`[role="tablist"]`),i=t.findIndex(e=>n.includes(e));if(!(i!==-1||r&&n.includes(r)))return;let a=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0,o=i===-1?a:i,s;switch(e.key){case`ArrowRight`:s=this.findNextEnabledIndex(t,o,1);break;case`ArrowLeft`:s=this.findNextEnabledIndex(t,o,-1);break;case`Home`:s=t.findIndex(e=>!e.disabled);break;case`End`:for(let e=t.length-1;e>=0;--e)if(!t[e]?.disabled){s=e;break}break;case`Enter`:case` `:i!==-1&&!t[i]?.disabled&&(e.preventDefault(),this.activateIndex(i,{emit:!0,focus:!0}));return;default:return}s!==void 0&&s!==-1&&(e.preventDefault(),this.activateIndex(s,{emit:!0,focus:!0}))}}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.addEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.addEventListener(`popstate`,this.handlePopState)}disconnectedCallback(){this.removeEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.removeEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.removeEventListener(`popstate`,this.handlePopState),super.disconnectedCallback()}firstUpdated(){this.initializeFromUrlOrProps(),this.syncChildren()}updated(e){if(super.updated(e),e.has(`activeTab`)||e.has(`activeIndex`)||e.has(`urlParam`)){if(e.has(`urlParam`)&&this.urlParam&&!this.initializedUrlSync)this.initializeFromUrlOrProps();else if(e.has(`activeTab`)&&this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&e!==this.activeIndex&&(this.activeIndex=e)}else if(e.has(`activeIndex`)){let e=this.getOrderedTabs()[this.activeIndex];e&&(this.activeTab=e.tabKey??this.activeIndex)}this.syncChildren()}}selectTab(e){let t=this.resolveTabIndex(e);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})}getOrderedTabs(){let e=Array.from(this.children).filter(e=>e.tagName.toLowerCase()===eo),t=[],n=[];for(let r of e)r.align===`right`?n.push(r):t.push(r);return[...t,...n]}getPanels(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===ao)}resolveTabIndex(e){let t=this.getOrderedTabs();if(t.length===0)return-1;if(typeof e==`string`){let n=t.findIndex(t=>t.tabKey===e);if(n!==-1)return n;if(/^\d+$/.test(e)){let n=Number.parseInt(e,10);if(n>=0&&n<t.length)return n}return-1}return typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<t.length?e:-1}readUrlParamValue(){if(!this.urlParam||typeof window>`u`)return null;try{return new URLSearchParams(window.location.search).get(this.urlParam)}catch{return null}}writeUrlParamValue(e){if(this.urlParam&&typeof window<`u`&&window.history?.replaceState)try{let t=new URL(window.location.href);t.searchParams.set(this.urlParam,e),window.history.replaceState(window.history.state,``,t.toString())}catch{}}initializeFromUrlOrProps(){let e=this.getOrderedTabs();if(e.length!==0){if(!this.initializedUrlSync&&this.urlParam){this.initializedUrlSync=!0;let t=this.readUrlParamValue();if(t!==null){let n=this.resolveTabIndex(t);if(n!==-1){this.activeIndex=n,this.activeTab=e[n]?.tabKey??n;return}}}if(this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&(this.activeIndex=e)}else typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)||(this.activeIndex=0)}}handleSlotChange(){this.getOrderedTabs().length!==0&&(this.initializeFromUrlOrProps(),this.syncChildren())}activateIndex(e,t){let n=this.getOrderedTabs()[e];if(!n||n.disabled)return;let r=e!==this.activeIndex;this.activeIndex=e,this.activeTab=n.tabKey??e,this.syncChildren(),t.focus&&(n.focus(),n.scrollIntoView?.({block:`nearest`,inline:`nearest`})),t.syncUrl!==!1&&this.urlParam&&this.writeUrlParamValue(n.tabKey??String(e)),t.emit&&r&&this.dispatchEvent(new CustomEvent(`change`,{detail:{index:e,...n.tabKey===void 0?{}:{tabKey:n.tabKey}},bubbles:!0,composed:!0}))}syncChildren(){let e=this.getOrderedTabs(),t=this.getPanels();if(e.length===0)return;let n=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0;(n<0||n>=e.length)&&(n=0);let r=e[n]?.tabKey;e.forEach((e,r)=>{e.active=r===n;let i=e.tabKey===void 0?t[r]:t.find(t=>t.tabKey===e.tabKey)??t[r];i&&(i.id&&e.setAttribute(`aria-controls`,i.id),e.id&&i.setAttribute(`aria-labelledby`,e.id))}),t.forEach((e,t)=>{e.active=r!==void 0&&e.tabKey!==void 0?e.tabKey===r:t===n})}findNextEnabledIndex(e,t,n){let r=e.length;for(let i=1;i<=r;i+=1){let a=(t+n*i+r)%r;if(!e[a]?.disabled)return a}return t}render(){let e=this.panelHeight?`height: ${this.panelHeight}; overflow-y: auto; overflow-x: hidden;`:``;return a`
      <div class="tablist" role="tablist" part="tablist" @keydown=${this.handleKeyDown}>
        <slot name="tab" @slotchange=${this.handleSlotChange}></slot>
        <span class="spacer" aria-hidden="true"></span>
        <slot name="tab-right" @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div class="panels" part="panels" style=${e}>
        <slot name="panel" @slotchange=${this.handleSlotChange}></slot>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};lo([o({type:Number,reflect:!0,attribute:`active-index`})],po.prototype,`activeIndex`,void 0),lo([o({attribute:`active-tab`})],po.prototype,`activeTab`,void 0),lo([o({type:String,reflect:!0})],po.prototype,`variant`,void 0),lo([o({type:Boolean,reflect:!0})],po.prototype,`scrollable`,void 0),lo([o({reflect:!0,attribute:`display-line`,converter:fo})],po.prototype,`displayLine`,void 0),lo([o({type:String,attribute:`panel-height`})],po.prototype,`panelHeight`,void 0),lo([o({type:String,attribute:`url-param`})],po.prototype,`urlParam`,void 0);function mo(){ro(),co(),typeof customElements<`u`&&!customElements.get(`fwc-tabs`)&&customElements.define(uo,po)}mo(),ro(),co();var ho=f({tagName:uo,elementClass:po,react:b,events:{onChange:`change`}}),go=f({tagName:eo,elementClass:no,react:b}),_o=f({tagName:ao,elementClass:so,react:b}),vo=b.createContext(void 0);function yo({id:e,tabKey:t,title:n,right:r,align:i,disabled:a,active:o,children:s,className:c,style:l}){return(0,S.jsx)(go,{tabKey:t??e,title:typeof n==`string`?n:void 0,align:i??(r?`right`:`left`),disabled:a,active:o,className:c,style:l,children:n??s})}var bo=_o;function xo(e){return b.isValidElement(e)&&e.type===yo}function So(e){return b.isValidElement(e)&&e.type===bo}function Co(e){if(e!==void 0)return typeof e==`number`?`${e}px`:e}function wo({activeIndex:e,activeTab:t,variant:n=`default`,scrollable:r=!1,displayLine:i=!0,panelHeight:a,height:o,urlParam:s,onChange:c,children:l,className:u,style:d}){let f=b.useContext(vo),ee=b.Children.toArray(l),te=ee.some(So),p=ee.filter(xo),m=!te&&p.length>0&&p.every(e=>e.props.title!==void 0||e.props.component!==void 0||e.props.children!==void 0),ne=b.useMemo(()=>{if(!m)return[];let e=[],t=[];for(let n of p)n.props.right||n.props.align===`right`?t.push(n):e.push(n);return[...e,...t]},[m,p]),h=b.useMemo(()=>(m?ne:p).map((e,t)=>e.props.tabKey??e.props.id??String(t)).join(`\0`),[m,ne,p]),re=f?.registerTabs;b.useEffect(()=>{if(!re)return;let e=h?h.split(`\0`):[];re(e)},[re,h]);let ie=e??(f?f.activeTab:void 0),ae=t??(f?f.activeTabKey:void 0),oe=s??f?.urlParam,se=Co(a??o),ce=b.useCallback(e=>{f&&(e.detail.tabKey===void 0?f.setActiveTabIndex(e.detail.index):f.setActiveTab(e.detail.tabKey)),c?.(e)},[f,c]),le={...ie===void 0?{}:{activeIndex:ie},...ae===void 0?{}:{activeTab:ae},variant:n,scrollable:r,displayLine:i,panelHeight:se,urlParam:oe,onChange:ce,className:u,style:d};return m?(0,S.jsxs)(ho,{...le,children:[ne.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`,r=e.props.align??(e.props.right?`right`:`left`);return(0,S.jsx)(go,{tabKey:n,align:r,disabled:e.props.disabled,className:e.props.className,style:e.props.style,children:e.props.title??n},`${n}-tab`)}),ne.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`;return(0,S.jsx)(_o,{tabKey:n,children:e.props.component??e.props.children},`${n}-panel`)})]}):(0,S.jsx)(ho,{...le,children:l})}var To=f({tagName:Oe,elementClass:we,react:b,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),Eo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Do=`fwc-tooltip`,Oo=0;function ko(e){let t=e.split(`-`)[0];return t===`bottom`||t===`left`||t===`right`?t:`top`}function Ao(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var jo=class extends l{constructor(){super(...arguments),this.tooltipId=`fwc-tooltip-${++Oo}`,this.tooltipTitleValue=``,this.content=``,this.placement=`top`,this.enterDelay=250,this.disabled=!1,this.open=!1,this.resolvedPlacement=`top`,this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&(this.clearEnterTimer(),this.setOpenState(!1))}}static{this.styles=i`
    :host {
      display: inline-block;
      position: relative;
      font-family: inherit;
    }

    .trigger {
      display: inline-flex;
      align-items: center;
    }

    .tooltip {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--fusion-tooltip-z-index, 1100);
      max-width: var(--fusion-tooltip-max-width, 280px);
      padding: var(--eds-spacing-vertical-2xs, 0.25rem) var(--eds-spacing-horizontal-xs, 0.5rem);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--fusion-tooltip-bg, var(--eds-color-text-neutral-strong, #1d1d1d));
      color: var(
        --fusion-tooltip-color,
        var(--eds-color-text-neutral-strong-on-emphasis, #ffffff)
      );
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      line-height: var(--eds-typography-ui-body-sm-line-height-default, 1rem);
      font-weight: 500;
      box-shadow: var(
        --eds-elevation-high,
        0px 4px 12px 0px rgba(0, 0, 0, 0.2),
        0px 12px 16px 6px rgba(0, 0, 0, 0.12)
      );
      pointer-events: none;
      opacity: 0;
      visibility: hidden;
      transition: opacity 100ms ease;
      box-sizing: border-box;
      overflow-wrap: break-word;
    }

    .tooltip.open {
      opacity: 1;
      visibility: visible;
    }

    .arrow {
      position: absolute;
      width: 8px;
      height: 8px;
      background-color: var(--fusion-tooltip-bg, var(--eds-color-text-neutral-strong, #1d1d1d));
      transform: rotate(45deg);
      pointer-events: none;
    }
  `}get title(){return this.tooltipTitleValue}set title(e){let t=e??``,n=this.tooltipTitleValue;n!==t&&(this.tooltipTitleValue=t,this.requestUpdate(`title`,n)),this.hasAttribute(`title`)&&this.removeAttribute(`title`)}attributeChangedCallback(e,t,n){e===`title`?n!==null&&(this.title=n):super.attributeChangedCallback(e,t,n)}connectedCallback(){super.connectedCallback();let e=this.getAttribute(`title`);e!==null&&(this.title=e)}disconnectedCallback(){super.disconnectedCallback(),this.clearEnterTimer(),this.stopPositioning(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}updated(e){e.has(`disabled`)&&this.disabled&&(this.clearEnterTimer(),this.open&&=!1),(e.has(`open`)||e.has(`disabled`)||e.has(`placement`)||e.has(`content`)||e.has(`title`))&&(this.isEffectivelyOpen?(this.startPositioning(),document.addEventListener(`keydown`,this.handleDocumentKeyDown)):(this.stopPositioning(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown)))}get effectiveText(){return this.content||this.tooltipTitleValue}get hasContent(){return this.effectiveText.length>0||Ao(this,`content`)}get isEffectivelyOpen(){return this.open&&!this.disabled&&this.hasContent}clearEnterTimer(){this.enterTimer!==void 0&&(clearTimeout(this.enterTimer),this.enterTimer=void 0)}setOpenState(e){if(e&&(this.disabled||!this.hasContent)||this.open===e)return;this.open=e;let t={open:this.open};this.dispatchEvent(new CustomEvent(`toggle`,{detail:t,bubbles:!0,composed:!0}))}startPositioning(){if(this.stopPositioning(),!this.triggerEl||!this.tooltipEl)return;let e=this.triggerEl,t=this.tooltipEl,n=this.arrowEl,r=()=>{let r=[ze(8),Ne(),qe({padding:8}),...n?[Re({element:n,padding:6})]:[]];Ge(e,t,{placement:this.placement,strategy:`fixed`,middleware:r}).then(({x:e,y:r,placement:i,middlewareData:a})=>{t.style.left=`${Math.round(e)}px`,t.style.top=`${Math.round(r)}px`;let o=ko(i);if(this.resolvedPlacement!==o&&(this.resolvedPlacement=o),n&&a.arrow){let{x:e,y:t}=a.arrow,r={top:`bottom`,bottom:`top`,left:`right`,right:`left`}[o];n.style.left=e==null?``:`${Math.round(e)}px`,n.style.top=t==null?``:`${Math.round(t)}px`,n.style.right=``,n.style.bottom=``,n.style[r]=`-4px`}})};this.cleanupAutoUpdate=He(e,t,r),r()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}handlePointerEnter(){if(this.disabled||!this.hasContent)return;this.clearEnterTimer();let e=Number.isFinite(this.enterDelay)?Math.max(0,this.enterDelay):250;e===0?this.setOpenState(!0):this.enterTimer=setTimeout(()=>{this.enterTimer=void 0,this.setOpenState(!0)},e)}handlePointerLeave(){this.clearEnterTimer(),this.setOpenState(!1)}handleFocusIn(){this.clearEnterTimer(),this.setOpenState(!0)}handleFocusOut(){this.clearEnterTimer(),this.setOpenState(!1)}handleContentSlotChange(){this.requestUpdate()}render(){let e=this.isEffectivelyOpen,n=this.hasContent&&!this.disabled?this.tooltipId:t;return a`
      <span
        class="trigger"
        part="trigger"
        aria-describedby=${n}
        @pointerenter=${this.handlePointerEnter}
        @pointerleave=${this.handlePointerLeave}
        @focusin=${this.handleFocusIn}
        @focusout=${this.handleFocusOut}
      >
        <slot></slot>
      </span>
      <div
        id=${this.tooltipId}
        class="tooltip ${e?`open`:``}"
        part="tooltip"
        role="tooltip"
        data-placement=${this.resolvedPlacement}
        aria-hidden=${e?`false`:`true`}
      >
        <slot name="content" @slotchange=${this.handleContentSlotChange}>${this.effectiveText}</slot>
        <span class="arrow" part="arrow"></span>
      </div>
    `}};Eo([o({type:String})],jo.prototype,`content`,void 0),Eo([o({type:String,attribute:`title`,noAccessor:!0})],jo.prototype,`title`,null),Eo([o({type:String,reflect:!0})],jo.prototype,`placement`,void 0),Eo([o({type:Number,attribute:`enter-delay`})],jo.prototype,`enterDelay`,void 0),Eo([o({type:Boolean,reflect:!0})],jo.prototype,`disabled`,void 0),Eo([o({type:Boolean,reflect:!0})],jo.prototype,`open`,void 0),Eo([n()],jo.prototype,`resolvedPlacement`,void 0),Eo([_(`.trigger`)],jo.prototype,`triggerEl`,void 0),Eo([_(`.tooltip`)],jo.prototype,`tooltipEl`,void 0),Eo([_(`.arrow`)],jo.prototype,`arrowEl`,void 0);function Mo(){typeof customElements<`u`&&!customElements.get(`fwc-tooltip`)&&customElements.define(Do,jo)}Mo();var No=f({tagName:Do,elementClass:jo,react:b,events:{onToggle:`toggle`}}),Po=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Fo=`fwc-typography`,Io={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,ingress:`p`,body_short:`p`,body_long:`p`,body_short_bold:`p`,body_short_italic:`p`,body_short_link:`p`,body_long_bold:`p`,body_long_italic:`p`,body_long_link:`p`,caption:`span`,overline:`span`,meta:`span`},Lo=class extends l{constructor(){super(...arguments),this.variant=`body_short`,this.bold=!1,this.italic=!1,this.noWrap=!1,this.nowrap=!1}static{this.styles=i`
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
  `}resolveTag(){return this.as?this.as:Io[this.variant]??`p`}resolveTone(){let e=this.tone??this.color;if(e)return e;if(this.variant!==`body_short_link`&&this.variant!==`body_long_link`)return`default`}willUpdate(){let e=this.resolveTag(),t=this.lines,n=typeof t==`number`&&Number.isFinite(t)&&t>0,r=e===`span`&&!this.noWrap&&!this.nowrap&&!n;this.toggleAttribute(`data-inline`,r)}render(){let e=this.resolveTag(),t=this.resolveTone(),n=this.lines,r=typeof n==`number`&&Number.isFinite(n)&&n>0,i=r?`--_fwc-lines: ${Math.floor(n)};`:``,o=a`<slot></slot>`;switch(e){case`h1`:return a`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h1>`;case`h2`:return a`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h2>`;case`h3`:return a`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h3>`;case`h4`:return a`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h4>`;case`h5`:return a`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h5>`;case`h6`:return a`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h6>`;case`span`:return a`<span class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</span>`;case`div`:return a`<div class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</div>`;default:return a`<p class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</p>`}}};Po([o({type:String,reflect:!0})],Lo.prototype,`variant`,void 0),Po([o({type:String,reflect:!0})],Lo.prototype,`as`,void 0),Po([o({type:String,reflect:!0})],Lo.prototype,`color`,void 0),Po([o({type:String,reflect:!0})],Lo.prototype,`tone`,void 0),Po([o({type:Boolean,reflect:!0})],Lo.prototype,`bold`,void 0),Po([o({type:Boolean,reflect:!0})],Lo.prototype,`italic`,void 0),Po([o({type:Number,reflect:!0})],Lo.prototype,`lines`,void 0),Po([o({type:Boolean,reflect:!0,attribute:`no-wrap`})],Lo.prototype,`noWrap`,void 0),Po([o({type:Boolean,reflect:!0})],Lo.prototype,`nowrap`,void 0);function Ro(){typeof customElements<`u`&&!customElements.get(`fwc-typography`)&&customElements.define(Fo,Lo)}Ro();var Z=f({tagName:Fo,elementClass:Lo,react:b}),zo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>`,Bo=[{id:`ctx-1`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`ctx-2`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`ctx-3`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`ctx-4`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`ctx-5`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`},{id:`ctx-6`,title:`Rosebank Development`,subTitle:`PDP International · Aberdeen`,graphic:`list`},{id:`ctx-7`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`}],Vo=[{id:`section-context`,title:`Context`,type:`section`,children:[{id:`custom-svg`,title:`custom svg`,subTitle:`foo bar baz`,graphic:zo,graphicType:`inline-svg`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`custom-content`,title:`custom content`,subTitle:`foo bar baz`,graphic:`<div style="background: #eb0037; color: #fff; padding: .35rem; border-radius: 4px; display: inline-flex;">${zo}</div>`,graphicType:`inline-html`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`context-1`,title:`Context 1`,graphic:`list`,meta:`alarm`},{id:`context-2`,title:`Context 2`,graphic:`list`,isDisabled:!0},{id:`context-3`,title:`Context 3`,subTitle:`sub title 3`,graphic:`list`},{id:`context-4`,title:`Context 4`,subTitle:`sub title 4`,graphic:`list`,isError:!0},{id:`context-5`,title:`Context 5`,graphic:`list`}]},{id:`section-favourites`,title:`Favourites`,type:`section`,children:[{id:`fav-1`,title:`Favourite 1`,meta:`check`},{id:`fav-2`,title:`Favourite 2`,meta:`check`},{id:`fav-3`,title:`Favourite 3`,meta:`check`},{id:`fav-4`,title:`Favourite 4`,meta:`check`}]}];function Ho(e={}){let{initialResult:t=Vo,items:n=Bo,closeHandler:r}=e;return{initialResult:t,searchQuery:e=>{let r=e.trim().toLowerCase();if(!r)return t;let i=n.filter(e=>e.title?.toLowerCase().includes(r)||e.subTitle?.toLowerCase().includes(r));return i.length>0?i:[{id:`no-results`,title:`No results found`,subTitle:`No matches for "${e}"`,isDisabled:!0}]},...r?{closeHandler:r}:{}}}Ho();var Uo=new Map([{slug:`button`,title:`Button & LinkButton`,category:`Form Controls`,description:`Primary, secondary, and danger action triggers plus semantic anchor links styled with EDS v2 step-9 emphasis and outline tokens.`,tags:[`fwc-button`,`fwc-link-button`],webSubpath:`@equinor/fusion-components-web/button`,reactSubpath:`@equinor/fusion-components-react/button`,a2uiComponent:`Button`,api:{props:[{prop:`variant`,attr:`variant`,type:`'contained' | 'outlined' | 'ghost'`,defaultValue:`'contained'`,description:`Visual emphasis variant (also accepts primary/secondary/danger shorthands).`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 semantic palette color.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Control height and horizontal padding.`},{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Compact 24px toolbar density.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional registered EDS icon name.`},{prop:`trailingIcon`,attr:`trailing-icon`,type:`boolean`,defaultValue:`false`,description:`Render icon after label text.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable interaction and apply disabled EDS styling.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, color, originalEvent }`,description:`Dispatched when an enabled button is activated.`}],slots:[{slot:`default`,description:`Button label text (falls back to label property).`},{slot:`icon / trailingIcon`,description:`Custom icon slots on LinkButton.`}]}},{slug:`icon-button`,title:`Icon Button & Toggle`,category:`Form Controls`,description:`Compact icon-only actions and stateful two-icon toggles with full EDS v2 palette colors, 5 sizes, and optional rounded frames.`,tags:[`fwc-icon-button`,`fwc-icon-button-toggle`],webSubpath:`@equinor/fusion-components-web/icon-button`,reactSubpath:`@equinor/fusion-components-react/icon-button`,api:{props:[{prop:`icon`,attr:`icon`,type:`string`,description:`EDS icon name for <fwc-icon-button>.`},{prop:`onIcon / offIcon`,attr:`on-icon / off-icon`,type:`string`,description:`Active and inactive icon names on <fwc-icon-button-toggle>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 step-9 interactive icon color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large'`,defaultValue:`'medium'`,description:`Icon and touch target scale.`},{prop:`rounded`,attr:`rounded`,type:`boolean`,defaultValue:`false`,description:`Render circular surface ring around the icon button.`},{prop:`on`,attr:`on`,type:`boolean`,defaultValue:`false`,description:`Toggle state on <fwc-icon-button-toggle>.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ icon }`,description:`Fired by <fwc-icon-button> on click.`},{event:`change`,reactProp:`onChange`,payload:`{ isOn: boolean }`,description:`Fired by <fwc-icon-button-toggle> when toggled.`}]}},{slug:`selection-controls`,title:`Checkbox, Radio & Switch`,category:`Form Controls`,description:`Accessible EDS v2 binary and mutually exclusive selection primitives with keyboard navigation and indeterminate support.`,tags:[`fwc-checkbox`,`fwc-radio`,`fwc-switch`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/checkbox`,a2uiComponent:`CheckBox`,api:{props:[{prop:`checked`,attr:`checked`,type:`boolean`,defaultValue:`false`,description:`Checked state on Checkbox and Radio.`},{prop:`indeterminate`,attr:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Mixed state indicator on Checkbox.`},{prop:`selected`,attr:`selected`,type:`boolean`,defaultValue:`false`,description:`Active state on Switch.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable user interaction.`},{prop:`name`,attr:`name`,type:`string`,description:`Radio group name for automatic mutual exclusion.`}],events:[{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ checked | selected, value }`,description:`Typed change event dispatched on user toggle.`}]}},{slug:`text-inputs`,title:`Text Input, Area & FormField`,category:`Form Controls`,description:`Single-line text fields, multiline text areas, and accessible formfield wrappers with filled/outlined variants, validation errors, and character counters.`,tags:[`fwc-textinput`,`fwc-textarea`,`fwc-formfield`],webSubpath:`@equinor/fusion-components-web/textinput`,reactSubpath:`@equinor/fusion-components-react/textinput`,a2uiComponent:`TextField`,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label displayed above the control.`},{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Current text value.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Use crisp outlined container instead of filled canvas.`},{prop:`errorMessage`,attr:`error-message`,type:`string`,description:`Validation error message rendered in EDS danger-subtle ink.`},{prop:`charCounter`,attr:`char-counter`,type:`boolean`,defaultValue:`false`,description:`Show live length / maxLength counter.`},{prop:`maxLength`,attr:`max-length`,type:`number`,description:`Maximum permitted character count.`},{prop:`rows`,attr:`rows`,type:`number`,defaultValue:`3`,description:`Visible row height on <fwc-textarea>.`}],events:[{event:`fusion-input`,reactProp:`onFusionInput`,payload:`{ value: string }`,description:`Fired continuously as text changes.`},{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ value: string }`,description:`Fired on commit/blur.`}]}},{slug:`select`,title:`Select & Searchable Dropdown`,category:`Form Controls`,description:`Accessible combobox selection and provider-driven async searchable dropdowns built on @floating-ui/dom.`,tags:[`fwc-select`,`fwc-searchable-dropdown`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/select`,reactSubpath:`@equinor/fusion-components-react/select`,a2uiComponent:`ChoicePicker`,tallStage:!0,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label above the trigger.`},{prop:`value`,attr:`value`,type:`string`,description:`Selected option value or search input text.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Render outlined border variant.`},{prop:`leadingIcon`,attr:`leading-icon`,type:`string`,defaultValue:`'search'`,description:`Leading EDS icon on <fwc-searchable-dropdown>.`},{prop:`multiple`,attr:`multiple`,type:`boolean`,defaultValue:`false`,description:`Enable multi-select in SearchableDropdown.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value, index }`,description:`Fired when a <fwc-select> option is chosen.`},{event:`select`,reactProp:`onSelect`,payload:`{ selected: SearchableDropdownResult }`,description:`Fired when a <fwc-searchable-dropdown> item is chosen.`}]}},{slug:`typography`,title:`Typography`,category:`Display & Feedback`,description:`EDS v2 typography scale covering headings, ingress, body variants, captions, overlines, semantic colors, and line clamping.`,tags:[`fwc-typography`],webSubpath:`@equinor/fusion-components-web/typography`,reactSubpath:`@equinor/fusion-components-react/typography`,a2uiComponent:`Text`,api:{props:[{prop:`variant`,attr:`variant`,type:`'h1'–'h6' | 'ingress' | 'body_short' | 'body_long' | 'caption' | 'overline' | 'meta' | '*_bold' | '*_italic' | '*_link'`,defaultValue:`'body_short'`,description:`EDS v2 typographic preset.`},{prop:`as`,attr:`as`,type:`'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'`,description:`Optional semantic HTML element override.`},{prop:`tone / color`,attr:`tone / color`,type:`'default' | 'strong' | 'subtle' | 'primary' | 'accent' | 'danger' | 'warning' | 'success' | 'disabled'`,defaultValue:`'default'`,description:`EDS v2 semantic ink color.`},{prop:`bold / italic`,attr:`bold / italic`,type:`boolean`,defaultValue:`false`,description:`Force bold weight or italic style.`},{prop:`lines`,attr:`lines`,type:`number`,description:`Clamp text to a maximum number of lines with ellipsis.`},{prop:`noWrap / nowrap`,attr:`no-wrap / nowrap`,type:`boolean`,defaultValue:`false`,description:`Single-line truncation with ellipsis.`}],slots:[{slot:`default`,description:`Text content rendered inside the semantic element.`}]}},{slug:`banner`,title:`Banner`,category:`Display & Feedback`,description:`Accessible status and alert banners with EDS v2 semantic surfaces, default per-tone icons, actions slot, and optional dismiss control.`,tags:[`fwc-banner`],webSubpath:`@equinor/fusion-components-web/banner`,reactSubpath:`@equinor/fusion-components-react/banner`,stretchStage:!0,api:{props:[{prop:`tone / variant`,attr:`tone / variant`,type:`'info' | 'warning' | 'danger' | 'success' | 'neutral'`,defaultValue:`'info'`,description:`Semantic tone controlling surface, border, icon, and ARIA role.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name override (auto-defaults per tone).`},{prop:`message`,attr:`message`,type:`string`,description:`Fallback message text when no default slot content is supplied.`},{prop:`dismissible`,attr:`dismissible`,type:`boolean`,defaultValue:`false`,description:`Render a dismiss icon button.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ tone }`,description:`Fired when the dismiss button is clicked.`}],slots:[{slot:`icon`,description:`Custom leading icon (Banner.Icon in React).`},{slot:`default`,description:`Banner message content (Banner.Message in React).`},{slot:`actions`,description:`Trailing action buttons (Banner.Actions in React).`}]}},{slug:`card`,title:`Card`,category:`Display & Feedback`,description:`Structured EDS v2 surface container with semantic variants, elevation levels, inset padding, interactive keyboard/hover affordance, and header/media/actions slots.`,tags:[`fwc-card`],webSubpath:`@equinor/fusion-components-web/card`,reactSubpath:`@equinor/fusion-components-react/card`,a2uiComponent:`Card`,stretchStage:!0,api:{props:[{prop:`variant`,attr:`variant`,type:`'default' | 'info' | 'warning' | 'danger' | 'success'`,defaultValue:`'default'`,description:`EDS v2 surface and border palette.`},{prop:`elevation`,attr:`elevation`,type:`'none' | 'raised' | 'overlay'`,defaultValue:`'none'`,description:`Surface shadow elevation level.`},{prop:`padding`,attr:`padding`,type:`'none' | 'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Internal inset padding scale.`},{prop:`interactive / clickable`,attr:`interactive / clickable`,type:`boolean`,defaultValue:`false`,description:`Enable hover border highlight, focus ring, and Enter/Space activation.`},{prop:`heading / subheading`,attr:`heading / subheading`,type:`string`,description:`Built-in header title and subtitle when slot="header" is omitted.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, originalEvent }`,description:`Fired when an interactive card is clicked or activated via keyboard.`}],slots:[{slot:`media`,description:`Full-bleed top media region (Card.Media).`},{slot:`header`,description:`Header row (Card.Header / Card.HeaderTitle).`},{slot:`default`,description:`Body content (Card.Content).`},{slot:`actions`,description:`Footer actions row (Card.Actions).`}]}},{slug:`badge-chip`,title:`Badge & Chip`,category:`Display & Feedback`,description:`Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.`,tags:[`fwc-badge`,`fwc-chip`],webSubpath:`@equinor/fusion-components-web/badge`,reactSubpath:`@equinor/fusion-components-react/badge`,a2uiComponent:`Badge`,api:{props:[{prop:`tone`,attr:`tone`,type:`'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic tone for pill-mode <fwc-badge>.`},{prop:`emphasis`,attr:`emphasis`,type:`'subtle' | 'strong'`,defaultValue:`'subtle'`,description:`Muted surface vs solid emphasis pill.`},{prop:`circular`,attr:`circular`,type:`boolean`,defaultValue:`false`,description:`Enable circular overlay mode for anchoring to avatars/icons.`},{prop:`variant`,attr:`variant`,type:`'filled' | 'outlined'`,defaultValue:`'filled'`,description:`Surface variant on <fwc-chip>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 color palette on Chip and circular Badge.`},{prop:`removable`,attr:`removable`,type:`boolean`,defaultValue:`false`,description:`Show close button on <fwc-chip>.`}],events:[{event:`fusion-remove`,reactProp:`onFusionRemove`,payload:`{ value: string }`,description:`Fired when a removable chip close button is clicked.`}]}},{slug:`avatar`,title:`Avatar & Picture`,category:`Display & Feedback`,description:`Identity avatars with initials, photos, borders, and corner badge slots alongside responsive picture frames.`,tags:[`fwc-avatar`,`fwc-picture`],webSubpath:`@equinor/fusion-components-web/avatar`,reactSubpath:`@equinor/fusion-components-react/avatar`,api:{props:[{prop:`value`,attr:`value`,type:`string`,description:`Initials or character shown when no image src is provided.`},{prop:`src`,attr:`src`,type:`string`,description:`Image URL for Avatar or Picture.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`Solid fill or ring border color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Avatar diameter scale.`},{prop:`border`,attr:`border`,type:`boolean`,defaultValue:`false`,description:`Render colored ring border around canvas interior.`}],slots:[{slot:`badge`,description:`Anchor a circular <fwc-badge slot="badge"> around the avatar perimeter.`}]}},{slug:`progress`,title:`Progress & Skeleton`,category:`Display & Feedback`,description:`Circular, pulsing dots, and Equinor star progress indicators plus animated skeleton loading placeholders.`,tags:[`fwc-circular-progress`,`fwc-dots-progress`,`fwc-star-progress`,`fwc-skeleton`],webSubpath:`@equinor/fusion-components-web/progress-indicator`,reactSubpath:`@equinor/fusion-components-react/progress-indicator`,api:{props:[{prop:`color`,attr:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 step-9 indicator color (Star defaults to Equinor Energy Red).`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large' | number`,defaultValue:`'medium'`,description:`Named scale or pixel size on StarProgress.`},{prop:`variant`,attr:`variant`,type:`'text' | 'circle' | 'rectangle' | 'square'`,description:`Geometry shape on <fwc-skeleton>.`},{prop:`inactive`,attr:`inactive`,type:`boolean`,defaultValue:`false`,description:`Pause shimmer animation on <fwc-skeleton>.`}],tokens:[{token:`--fwc-skeleton-fill-color`,defaultValue:`var(--eds-color-bg-disabled)`,description:`Custom skeleton fill background.`},{token:`--fwc-star-progress-color`,defaultValue:`#ff1243`,description:`Override Equinor Energy Red star fill.`}]}},{slug:`utilities`,title:`Divider, Ripple & Intersection`,category:`Display & Feedback`,description:`Horizontal and vertical dividers, lightweight CSS interaction ripples, and viewport intersection observers.`,tags:[`fwc-divider`,`fwc-ripple`,`fwc-intersection`],webSubpath:`@equinor/fusion-components-web/divider`,reactSubpath:`@equinor/fusion-components-react/divider`,a2uiComponent:`Divider`,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Divider axis.`},{prop:`spacing`,attr:`spacing`,type:`'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Margin around the divider rule.`},{prop:`variant`,attr:`variant`,type:`'full' | 'list' | 'inset'`,defaultValue:`'full'`,description:`Inset rule style.`},{prop:`primary`,attr:`primary`,type:`boolean`,defaultValue:`false`,description:`Accent tint on <fwc-ripple>.`}]}},{slug:`empty-state`,title:`EmptyState`,category:`Display & Feedback`,description:`Structured zero-results, empty workspace, and error state card with EDS v2 Light/Dark surface tokens, semantic icon tints, compact mode, and flexible slots.`,tags:[`fwc-empty-state`],webSubpath:`@equinor/fusion-components-web/empty-state`,reactSubpath:`@equinor/fusion-components-react/empty-state`,stretchStage:!0,api:{props:[{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`''`,description:`Primary empty-state title.`},{prop:`description`,attr:`description`,type:`string`,defaultValue:`''`,description:`Secondary explanatory message.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name rendered inside <fwc-icon>.`},{prop:`variant`,attr:`variant`,type:`'neutral' | 'info' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic border and icon medallion tint.`},{prop:`compact`,attr:`compact`,type:`boolean`,defaultValue:`false`,description:`Tighter padding, spacing, and medallion scale for inline panels.`}],slots:[{slot:`icon`,description:`Custom leading icon or illustration.`},{slot:`(default)`,description:`Optional extra body copy below description.`},{slot:`actions`,description:`Buttons or links row rendered below the message.`}]}},{slug:`image-compare`,title:`ImageCompare`,category:`Display & Feedback`,description:`Interactive before/after visual comparison curtain with Pointer Events dragging, keyboard slider navigation, optional transparency checkerboard, and property or slot content.`,tags:[`fwc-image-compare`],webSubpath:`@equinor/fusion-components-web/image-compare`,reactSubpath:`@equinor/fusion-components-react/image-compare`,stretchStage:!0,api:{props:[{prop:`beforeSrc / afterSrc`,attr:`before-src / after-src`,type:`string`,description:`Image URLs for left and right comparison layers (when slots are unused).`},{prop:`beforeAlt / afterAlt`,attr:`before-alt / after-alt`,type:`string`,defaultValue:`'Before' / 'After'`,description:`Accessible image alt text for beforeSrc / afterSrc.`},{prop:`beforeLabel / afterLabel`,attr:`before-label / after-label`,type:`string`,defaultValue:`'Before' / 'After'`,description:`Corner badge labels overlaid on top-left and top-right corners.`},{prop:`position`,attr:`position`,type:`number`,defaultValue:`50`,description:`Curtain split percentage from 0 to 100.`},{prop:`checkerboard`,attr:`checkerboard`,type:`boolean`,defaultValue:`true`,description:`Displays a subtle EDS neutral transparency grid behind images.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables pointer dragging and keyboard stepping.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ position: number }`,description:`Dispatched whenever the user drags or keyboard-steps the divider.`}],slots:[{slot:`before`,description:`Custom visual content for the left layer.`},{slot:`after`,description:`Custom visual content for the right layer.`}]}},{slug:`list`,title:`List & List Items`,category:`Overlays & Lists`,description:`Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.`,tags:[`fwc-list`,`fwc-list-item`,`fwc-check-list-item`,`fwc-radio-list-item`],webSubpath:`@equinor/fusion-components-web/list`,reactSubpath:`@equinor/fusion-components-react/list`,stretchStage:!0,api:{props:[{prop:`activatable`,attr:`activatable`,type:`boolean`,defaultValue:`false`,description:`Highlight active selected row.`},{prop:`multi`,attr:`multi`,type:`boolean`,defaultValue:`false`,description:`Allow selecting multiple rows simultaneously.`},{prop:`twoline`,attr:`twoline`,type:`boolean`,defaultValue:`false`,description:`Enable secondary text line slot on list items.`},{prop:`hasMeta`,attr:`has-meta`,type:`boolean`,defaultValue:`false`,description:`Render trailing metadata slot.`}],events:[{event:`selected`,reactProp:`onSelected`,payload:`{ index, diff }`,description:`Fired when list selection updates.`}],slots:[{slot:`graphic`,description:`Leading icon or avatar.`},{slot:`secondary`,description:`Second line text when twoline is enabled.`},{slot:`meta`,description:`Trailing metadata or icon when has-meta is enabled.`}]}},{slug:`overlays`,title:`Popover & Menu`,category:`Overlays & Lists`,description:`Floating UI anchored popovers and dropdown menus with automatic flip/shift collision handling and zero Popper.js.`,tags:[`fwc-popover`,`fwc-menu`],webSubpath:`@equinor/fusion-components-web/popover`,reactSubpath:`@equinor/fusion-components-react/popover`,tallStage:!0,api:{props:[{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right' | 'bottom-start'`,defaultValue:`'bottom'`,description:`Floating UI anchor placement.`},{prop:`show`,attr:`show`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-popover>.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-menu>.`},{prop:`fullwidth`,attr:`fullwidth`,type:`boolean`,defaultValue:`false`,description:`Stretch menu surface width to match container.`}],slots:[{slot:`default`,description:`Trigger element on <fwc-popover>; list items on <fwc-menu>.`},{slot:`popover`,description:`Floating popover content (hidden cleanly until opened).`}]}},{slug:`tooltip`,title:`Tooltip`,category:`Overlays & Lists`,description:`Accessible hover and keyboard focus tooltip powered by Floating UI (offset, flip, shift, arrow) with high-contrast EDS v2 Light/Dark tokens and zero native browser title tooltips.`,tags:[`fwc-tooltip`],webSubpath:`@equinor/fusion-components-web/tooltip`,reactSubpath:`@equinor/fusion-components-react/tooltip`,api:{props:[{prop:`content`,attr:`content`,type:`string`,defaultValue:`''`,description:`Primary tooltip text.`},{prop:`title`,attr:`title`,type:`string`,defaultValue:`''`,description:`Fallback tooltip text (strips native title DOM attribute to prevent duplicate OS tooltips).`},{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right'`,defaultValue:`'top'`,description:`Preferred Floating UI side with automatic flip/shift.`},{prop:`enterDelay`,attr:`enter-delay`,type:`number`,defaultValue:`250`,description:`Hover open delay in milliseconds.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables opening on hover or focus.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Reflected open state.`}],events:[{event:`toggle`,reactProp:`onToggle`,payload:`{ open: boolean }`,description:`Dispatched when user interaction opens or dismisses the tooltip.`}],slots:[{slot:`(default)`,description:`Trigger element wrapped by the tooltip.`},{slot:`content`,description:`Optional rich tooltip content.`}]}},{slug:`dialog`,title:`Dialog`,category:`Overlays & Lists`,description:`Native HTML <dialog> modal with comfortable responsive sizing (sm/md/lg/full), Escape & backdrop dismissal, EDS v2 Light/Dark tokens, and compound React helpers.`,tags:[`fwc-dialog`],webSubpath:`@equinor/fusion-components-web/dialog`,reactSubpath:`@equinor/fusion-components-react/dialog`,api:{props:[{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controls whether the modal dialog is open.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,defaultValue:`'md'`,description:`Responsive width preset (sm: 420px, md: 560px, lg: 780px, full: calc(100vw - 3rem)).`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via backdrop click and Escape key.`},{prop:`closable / showClose`,attr:`closable / show-close`,type:`boolean`,defaultValue:`true`,description:`Renders the built-in top-right close icon button.`},{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`undefined`,description:`Heading text shown when slot="header" is not provided.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted whenever the dialog closes.`},{event:`cancel`,reactProp:`onCancel`,payload:`void`,description:`Cancelable event dispatched before Escape dismissal.`}],slots:[{slot:`header`,description:`Custom header content (or Dialog.Header / Dialog.Title).`},{slot:`(default)`,description:`Scrollable main dialog body content.`},{slot:`actions`,description:`Right-aligned footer action buttons (Dialog.Actions).`}],tokens:[{token:`--fwc-dialog-width`,defaultValue:`min(560px, calc(100vw - 2rem))`,description:`Override dialog panel width.`},{token:`--fwc-dialog-max-width`,defaultValue:`calc(100vw - 2rem)`,description:`Maximum dialog panel width.`},{token:`--fwc-dialog-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Native ::backdrop scrim color.`}]}},{slug:`side-sheet`,title:`SideSheet`,category:`Overlays & Lists`,description:`Slide-over right-anchored panel ported from @equinor/fusion-react-side-sheet with native Pointer Events drag resizing, fullscreen toggle, portal header offset, and full EDS v2 Light/Dark support.`,tags:[`fwc-side-sheet`],webSubpath:`@equinor/fusion-components-web/side-sheet`,reactSubpath:`@equinor/fusion-components-react/side-sheet`,api:{props:[{prop:`open / isOpen`,attr:`open / is-open`,type:`boolean`,defaultValue:`false`,description:`Controls visibility of the side sheet.`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via scrim click and Escape key.`},{prop:`modal`,attr:`modal`,type:`boolean`,defaultValue:`true`,description:`Renders backdrop scrim behind the side sheet when true.`},{prop:`minWidth`,attr:`min-width`,type:`number`,defaultValue:`480`,description:`Minimum panel width in pixels.`},{prop:`width / maxWidth`,attr:`width / max-width`,type:`number`,defaultValue:`minWidth / viewport`,description:`Optional initial width and upper resize bound in pixels.`},{prop:`enableFullscreen`,attr:`enable-fullscreen`,type:`boolean`,defaultValue:`false`,description:`Shows the built-in fullscreen toggle button in the header.`},{prop:`animated (React: animate)`,attr:`animate`,type:`boolean`,defaultValue:`true`,description:`Enables slide-in and scrim fade animations.`},{prop:`heading / subHeading / indicatorColor`,attr:`heading / sub-heading / indicator-color`,type:`string`,defaultValue:`undefined`,description:`Convenience header title, subtitle, and indicator accent bar color.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted when the side sheet closes.`},{event:`resize / fusion-resize`,reactProp:`onResize / onFusionResize`,payload:`{ width: number }`,description:`Emitted when left-edge pointer or keyboard resizing completes.`}],slots:[{slot:`indicator`,description:`Vertical colored accent bar (SideSheet.Indicator).`},{slot:`title`,description:`Header title (SideSheet.Title).`},{slot:`subtitle`,description:`Header subtitle (SideSheet.SubTitle).`},{slot:`actions`,description:`Header actions left of fullscreen/close (SideSheet.Actions).`},{slot:`(default)`,description:`Scrollable content body (SideSheet.Content).`}],tokens:[{token:`--fwc-side-sheet-top`,defaultValue:`var(--header-height, 0px)`,description:`Top offset below a Fusion Portal header.`},{token:`--fwc-side-sheet-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Backdrop scrim color in modal mode.`}]}},{slug:`tabs`,title:`Tabs`,category:`Overlays & Lists`,description:`Accessible EDS v2 tabs (<fwc-tabs>, <fwc-tab>, <fwc-tab-panel>) supporting left/right alignment, scrollable strips, fullWidth/minWidth variants, WAI-ARIA keyboard navigation, optional URL query-param sync, and React TabProvider / useActiveTab.`,tags:[`fwc-tabs`,`fwc-tab`,`fwc-tab-panel`],webSubpath:`@equinor/fusion-components-web/tabs`,reactSubpath:`@equinor/fusion-components-react/tabs`,stretchStage:!0,api:{props:[{prop:`activeIndex`,attr:`active-index`,type:`number`,defaultValue:`0`,description:`Zero-based index of the currently active tab.`},{prop:`activeTab`,attr:`active-tab`,type:`string | number`,description:`Active tab key or numeric index.`},{prop:`variant`,attr:`variant`,type:`'default' | 'fullWidth' | 'minWidth'`,defaultValue:`'default'`,description:`Tab strip width distribution mode.`},{prop:`scrollable`,attr:`scrollable`,type:`boolean`,defaultValue:`false`,description:`Allow horizontal scrolling when tabs overflow.`},{prop:`displayLine`,attr:`display-line`,type:`boolean`,defaultValue:`true`,description:`Display bottom divider line beneath the tab strip.`},{prop:`panelHeight`,attr:`panel-height`,type:`string`,description:`Optional fixed CSS height enabling vertical scrolling on tab panels.`},{prop:`urlParam`,attr:`url-param`,type:`string`,description:`Optional URL query parameter name to sync active tab state.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ index: number; tabKey?: string }`,description:`Dispatched when the active tab changes.`}],slots:[{slot:`tab`,description:`Left-aligned <fwc-tab> triggers (assigned automatically).`},{slot:`tab-right`,description:`Right-aligned <fwc-tab align="right"> triggers (assigned automatically).`},{slot:`panel`,description:`<fwc-tab-panel> content panels (assigned automatically).`}]}},{slug:`stepper`,title:`Stepper`,category:`Overlays & Lists`,description:`Multi-step workflow stepper (<fwc-stepper>, <fwc-step>) ported from @equinor/fusion-react-stepper with controlled/uncontrolled navigation, forceOrder sequential enforcement, horizontal and vertical layouts, custom step badges, and EDS v2 Light/Dark styling.`,tags:[`fwc-stepper`,`fwc-step`],webSubpath:`@equinor/fusion-components-web/stepper`,reactSubpath:`@equinor/fusion-components-react/stepper`,stretchStage:!0,api:{props:[{prop:`stepKey`,attr:`step-key`,type:`string`,description:`Controlled active step key.`},{prop:`initialStepKey`,attr:`initial-step-key`,type:`string`,description:`Initial active step key for uncontrolled usage.`},{prop:`forceOrder`,attr:`force-order`,type:`boolean`,defaultValue:`false`,description:`Disable direct step clicks and auto-complete prior steps.`},{prop:`hideNavButtons`,attr:`hide-nav-buttons`,type:`boolean`,defaultValue:`false`,description:`Hide built-in Previous and Next navigation buttons.`},{prop:`verticalSteps`,attr:`vertical-steps`,type:`boolean`,defaultValue:`false`,description:`Render step indicators vertically beside the content pane.`},{prop:`horizontalTitle`,attr:`horizontal-title`,type:`boolean`,defaultValue:`false`,description:`Place each step title inline beside its badge in horizontal layout.`},{prop:`divider`,attr:`divider`,type:`boolean`,defaultValue:`false`,description:`Render a border divider between the step bar and step content.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ stepKey: string; allSteps: StepKey[] }`,description:`Dispatched when the active step changes.`}],slots:[{slot:`default`,description:`<fwc-step> elements defining each step and its content.`},{slot:`badge`,description:`Optional custom badge slot on <fwc-step>.`}]}},{slug:`context-selector`,title:`ContextSelector`,category:`Fusion Domain`,description:`Fusion context picker combining a compact selected-context preview trigger, clear action (ctx-selector-clear), and async searchable dropdown styled with EDS v2 Light/Dark tokens.`,tags:[`fwc-context-selector`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/context-selector`,reactSubpath:`@equinor/fusion-components-react/context-selector`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`previewItem`,attr:`(property)`,type:`ContextResultItem | undefined`,description:`Currently active context item displayed in the preview trigger.`},{prop:`resolver`,attr:`(property)`,type:`ContextResolver | undefined`,description:`Async/sync resolver (alternatively supplied via ancestor ContextProvider / <fwc-searchable-dropdown-provider>).`},{prop:`placeholder`,attr:`placeholder`,type:`string`,defaultValue:`'Search context...'`,description:`Placeholder text displayed in the search input when open.`},{prop:`variant`,attr:`variant`,type:`'header' | 'page' | 'page-outlined' | 'page-dense'`,defaultValue:`'header'`,description:`Visual style forwarded to the inner <fwc-searchable-dropdown>.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables opening and clearing the context selector.`}],events:[{event:`select`,reactProp:`onSelect`,payload:`{ selected: ContextResult }`,description:`Dispatched when a user selects a context item from the dropdown.`},{event:`ctx-selector-clear`,reactProp:`onClearContext`,payload:`{ date?: number }`,description:`Dispatched when the active context is cleared via the clear button or clear().`},{event:`dropdownClosed`,reactProp:`onDropdownClosed`,payload:`{ date: number }`,description:`Dispatched when the inner searchable dropdown closes.`}]}},{slug:`filter`,title:`Filter`,category:`Fusion Domain`,description:`Modernized multi-facet React filter suite (FilterProvider, FilterPanel, CheckboxFilter, SearchFilter, SelectionChips, ClearFilterButton, and hooks) built on Fusion Web Components and EDS v2 tokens.`,tags:[`fwc-textinput`,`fwc-checkbox`,`fwc-chip`,`fwc-button`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/filter`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`data`,attr:`(FilterProvider)`,type:`TData[]`,description:`Source dataset managed by FilterProvider.`},{prop:`initialSelection`,attr:`(FilterProvider)`,type:`Partial<Record<string, unknown>>`,description:`Optional initial active selections keyed by filterKey.`},{prop:`showBar / showFilters / showSelection / showSelector`,attr:`(FilterPanel)`,type:`boolean`,defaultValue:`true / true / true / false`,description:`Controls visibility of the toolbar, facet panel, active selection chips, and facet visibility popover.`},{prop:`filterKey / title / selector / enableAll`,attr:`(CheckboxFilter)`,type:`string / string / keyof TData | fn / boolean`,description:`Configures a multi-select facet group with cross-filtered counts and optional Select all checkbox.`}],events:[{event:`useFilterData({ exclude })`,reactProp:`Hook`,payload:`TData[]`,description:`Returns the live filtered dataset (optionally excluding specified facets).`},{event:`useClearFilter()`,reactProp:`Hook`,payload:`{ clear, hasChanges, changed }`,description:`Clears all active selections and reports active filter state.`}]}},{slug:`layout-page`,title:`Layout & Page`,category:`Fusion Domain`,description:`Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.`,tags:[`fwc-layout`,`fwc-page`,`fwc-page-header`],webSubpath:`@equinor/fusion-components-web/layout`,reactSubpath:`@equinor/fusion-components-react/layout`,stretchStage:!0,api:{props:[{prop:`sidebar`,attr:`sidebar`,type:`boolean`,defaultValue:`false`,description:`Show the left sidebar column on <fwc-layout>.`},{prop:`title`,attr:`title`,type:`string`,description:`Primary page title on <fwc-page-header>.`},{prop:`subtitle`,attr:`subtitle`,type:`string`,description:`Secondary description on <fwc-page-header>.`}],slots:[{slot:`sidebar / content`,description:`Named layout regions on <fwc-layout>.`},{slot:`header / main / footer`,description:`Named page regions on <fwc-page>.`}]}},{slug:`dates`,title:`Date & DateRange`,category:`Fusion Domain`,description:`Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.`,tags:[`fwc-datetime`,`fwc-daterange`],webSubpath:`@equinor/fusion-components-web/date`,reactSubpath:`@equinor/fusion-components-react/date`,api:{props:[{prop:`date`,attr:`date`,type:`string | Date`,description:`ISO timestamp or Date rendered by <fwc-datetime>.`},{prop:`from / to`,attr:`from / to`,type:`string | Date`,description:`Start and end timestamps for <fwc-daterange>.`},{prop:`variant`,attr:`variant`,type:`'default' | 'distance' | 'relative'`,defaultValue:`'default'`,description:`Range formatting mode.`},{prop:`format`,attr:`format`,type:`string`,description:`Custom display format pattern.`}]}},{slug:`table`,title:`Table`,category:`Display & Feedback`,description:`Lightweight Lit 3 + EDS v2 structured table family with CSS table layout alignment, sticky headers, striping, dense mode, and keyboard-accessible column sorting.`,tags:[`fwc-table`,`fwc-table-head`,`fwc-table-body`,`fwc-table-row`,`fwc-table-header-cell`,`fwc-table-cell`],webSubpath:`@equinor/fusion-components-web/table`,reactSubpath:`@equinor/fusion-components-react/table`,stretchStage:!0,api:{props:[{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Reduces cell padding and typography size for compact tables.`},{prop:`striped`,attr:`striped`,type:`boolean`,defaultValue:`false`,description:`Applies subtle EDS v2 neutral canvas striping to even body rows.`},{prop:`stickyHeader`,attr:`sticky-header`,type:`boolean`,defaultValue:`false`,description:`Pins header cells to the top of the table scroll container.`},{prop:`bordered`,attr:`bordered`,type:`boolean`,defaultValue:`false`,description:`Renders subtle vertical column dividers between cells.`},{prop:`caption`,attr:`caption`,type:`string`,description:`Visible accessible table caption wired via aria-labelledby.`},{prop:`sortable`,attr:`sortable`,type:`boolean`,defaultValue:`false`,description:`Enables interactive sort button and aria-sort on <fwc-table-header-cell>.`},{prop:`sortDirection`,attr:`sort-direction`,type:`'none' | 'ascending' | 'descending'`,defaultValue:`'none'`,description:`Active sort state reflected to aria-sort on <fwc-table-header-cell>.`},{prop:`align`,attr:`align`,type:`'left' | 'center' | 'right'`,defaultValue:`'left'`,description:`Horizontal text alignment on header and body cells.`},{prop:`numeric`,attr:`numeric`,type:`boolean`,defaultValue:`false`,description:`Enables tabular-nums formatting on <fwc-table-cell>.`},{prop:`selected / interactive`,attr:`selected / interactive`,type:`boolean`,defaultValue:`false`,description:`Row highlight (aria-selected) and hover cursor states on <fwc-table-row>.`}],events:[{event:`sort`,reactProp:`onSort`,payload:`{ column: string; direction: 'ascending' | 'descending' }`,description:`Emitted by sortable <fwc-table-header-cell> on click, Enter, or Space (bubbles and composed).`}]}}].map(e=>[e.slug,e])),Wo=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#206f77"/><stop offset="100%" stop-color="#243746"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="380" cy="70" r="32" fill="#ff1243" opacity="0.9"/><path d="M0 190 Q120 135 240 175 T480 155 L480 240 L0 240 Z" fill="#12212c" opacity="0.75"/></svg>`),Go=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><defs><linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8eff2"/><stop offset="100%" stop-color="#c5d6de"/></linearGradient></defs><rect x="8" y="8" width="624" height="304" rx="10" fill="url(#skyB)"/><rect x="36" y="48" width="240" height="24" rx="6" fill="#243746" opacity="0.9"/><rect x="36" y="88" width="568" height="176" rx="10" fill="#ffffff" stroke="#c5d6de" stroke-width="2"/><path d="M56 226 L146 186 L236 204 L326 150 L416 172 L506 132 L584 148" fill="none" stroke="#637b8a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="150" r="8" fill="#637b8a"/><circle cx="506" cy="132" r="8" fill="#637b8a"/><text x="56" y="122" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#243746">Baseline Telemetry (EDS v1)</text></svg>`),Ko=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><defs><linearGradient id="skyA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#132634"/><stop offset="100%" stop-color="#0b1720"/></linearGradient></defs><rect x="8" y="8" width="624" height="304" rx="10" fill="url(#skyA)"/><rect x="36" y="48" width="240" height="24" rx="6" fill="#007079"/><rect x="36" y="88" width="568" height="176" rx="10" fill="#1a2c38" stroke="#2d4f60" stroke-width="2"/><path d="M56 226 L146 172 L236 186 L326 124 L416 140 L506 104 L584 118" fill="none" stroke="#3ea8a8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="124" r="8" fill="#ff1243"/><circle cx="506" cy="104" r="8" fill="#4bb748"/><text x="56" y="122" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#f5fdff">Updated Telemetry (EDS v2 Dark)</text></svg>`),qo=[{id:`johan-sverdrup`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`troll-elec`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`dogger-bank`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`northern-lights`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`snohvit-future`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`},{id:`fusion-core`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`}];function Jo(){return{initialResult:[{id:`sec-recent`,title:`Equinor Assets & Projects`,type:`section`,children:qo}],searchQuery:async e=>{let t=e.trim().toLowerCase();return t?qo.filter(e=>e.title?.toLowerCase().includes(t)||e.subTitle?.toLowerCase().includes(t)):qo}}}var Yo=[{id:`js-p2`,name:`Johan Sverdrup Phase 2`,status:`Active`,discipline:`Subsea`,location:`Stavanger`},{id:`troll-a`,name:`Troll A Electrification`,status:`Active`,discipline:`Operations`,location:`Bergen`},{id:`hywind`,name:`Hywind Tampen Floating Wind`,status:`Active`,discipline:`Renewables`,location:`Bergen`},{id:`dogger`,name:`Dogger Bank Wind Farm`,status:`Planned`,discipline:`Renewables`,location:`UK`},{id:`nl-ccs`,name:`Northern Lights CO2 Terminal`,status:`Active`,discipline:`Low Carbon`,location:`Oslo`},{id:`snohvit`,name:`Snøhvit Future Compression`,status:`Maintenance`,discipline:`Operations`,location:`Hammerfest`},{id:`rosebank`,name:`Rosebank Subsea Tieback`,status:`Planned`,discipline:`Subsea`,location:`UK`},{id:`krafla`,name:`Krafla Unmanned Platform`,status:`Maintenance`,discipline:`Subsea`,location:`Stavanger`}],Xo={Active:`success`,Planned:`info`,Maintenance:`warning`};function Zo(){let e=ei();return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,fontSize:`0.8125rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-secondary))`},children:[(0,S.jsxs)(`strong`,{"data-testid":`filter-result-count`,children:[`Showing `,e.length,` of `,Yo.length,` assets`]}),(0,S.jsx)(`span`,{children:`Live multi-facet filtering`})]}),(0,S.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(230px, 1fr))`,gap:`8px`},children:[e.map(e=>(0,S.jsxs)(`div`,{"data-testid":`filter-row-${e.id}`,style:{padding:`10px 12px`,borderRadius:`6px`,border:`1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`,display:`flex`,flexDirection:`column`,gap:`4px`},children:[(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`8px`},children:[(0,S.jsx)(`strong`,{style:{fontSize:`0.84375rem`},children:e.name}),(0,S.jsx)(se,{tone:Xo[e.status],emphasis:`subtle`,size:`sm`,children:e.status})]}),(0,S.jsxs)(`div`,{style:{fontSize:`0.75rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:[e.discipline,` · `,e.location]})]},e.id)),e.length===0&&(0,S.jsx)(`div`,{style:{gridColumn:`1 / -1`,padding:`16px`,textAlign:`center`,fontSize:`0.84375rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:`No Equinor assets match the current filters.`})]})]})}function Q({label:e,checked:t,onChange:n}){return(0,S.jsxs)(`div`,{className:`doc-knob doc-knob--row`,children:[(0,S.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,S.jsx)(`button`,{type:`button`,role:`switch`,className:`doc-toggle`,"aria-label":e,"aria-checked":t,onClick:()=>n(!t)})]})}function $({label:e,value:t,options:n,onChange:r}){return(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,S.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":e,children:n.map(e=>(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":t===e,onClick:()=>r(e),children:e},e))})]})}function Qo({slug:e}){let t=Uo.get(e),[n,r]=(0,b.useState)(`grid`),[i,a]=(0,b.useState)(`inherit`),[o,s]=(0,b.useState)(`props`),[c,l]=(0,b.useState)(``),[u,d]=(0,b.useState)(!1),[f,ee]=(0,b.useState)([]),[ce,le]=(0,b.useState)(``),[ue,de]=(0,b.useState)(``),[fe,pe]=(0,b.useState)(``),[me,he]=(0,b.useState)(``),[ge,_e]=(0,b.useState)(``),[ve,ye]=(0,b.useState)(``),[be,xe]=(0,b.useState)(``),[Se,Ce]=(0,b.useState)(`Deploy release`),[we,Te]=(0,b.useState)(`contained`),[Ee,De]=(0,b.useState)(`primary`),[Oe,ke]=(0,b.useState)(`md`),[g,Ae]=(0,b.useState)(!1),[je,Me]=(0,b.useState)(!1),[Ne,Pe]=(0,b.useState)(!0),[Fe,Ie]=(0,b.useState)(!1),[Le,Re]=(0,b.useState)(`primary`),[ze,Be]=(0,b.useState)(`medium`),[Ve,He]=(0,b.useState)(!1),[Ue,We]=(0,b.useState)(!1),[Ge,Ke]=(0,b.useState)(!0),[qe,Je]=(0,b.useState)(!0),[Ye,Xe]=(0,b.useState)(!1),[Ze,_]=(0,b.useState)(!0),[Qe,$e]=(0,b.useState)(`north`),[v,ot]=(0,b.useState)(!1),[y,st]=(0,b.useState)(`Facility name`),[lt,ut]=(0,b.useState)(`Johan Sverdrup`),[dt,ft]=(0,b.useState)(!1),[x,pt]=(0,b.useState)(!1),[mt,ht]=(0,b.useState)(!0),[gt,vt]=(0,b.useState)(`EDS v2 tokenized field with live counter.`),[yt,bt]=(0,b.useState)(3),[xt,C]=(0,b.useState)(!1),[St,Ct]=(0,b.useState)(!1),[wt,Tt]=(0,b.useState)(`search`),Et=(0,b.useMemo)(()=>Ho(),[]),[Dt,kt]=(0,b.useState)(`h3`),[At,jt]=(0,b.useState)(`default`),[Mt,Nt]=(0,b.useState)(!1),[Pt,Ft]=(0,b.useState)(!1),[It,Lt]=(0,b.useState)(!1),[w,Rt]=(0,b.useState)(`Johan Sverdrup Phase 2 Operations`),[T,zt]=(0,b.useState)(`info`),[Bt,Vt]=(0,b.useState)(!0),[Ht,E]=(0,b.useState)(`Telemetry pipeline synced 14 assets with zero warnings.`),[Ut,D]=(0,b.useState)(`default`),[Wt,Yt]=(0,b.useState)(`raised`),[Xt,Zt]=(0,b.useState)(`md`),[Qt,$t]=(0,b.useState)(!0),[O,k]=(0,b.useState)(`Johan Sverdrup`),[en,tn]=(0,b.useState)(`North Sea · Production Active`),[A,nn]=(0,b.useState)(`success`),[rn,an]=(0,b.useState)(`subtle`),[on,sn]=(0,b.useState)(`md`),[cn,ln]=(0,b.useState)(`Operational`),[un,dn]=(0,b.useState)(`filled`),[fn,pn]=(0,b.useState)(`primary`),[mn,hn]=(0,b.useState)(`medium`),[gn,_n]=(0,b.useState)(!0),[vn,yn]=(0,b.useState)(`OR`),[bn,xn]=(0,b.useState)(`primary`),[Sn,Cn]=(0,b.useState)(`medium`),[j,wn]=(0,b.useState)(!1),[Tn,En]=(0,b.useState)(!0),[M,Dn]=(0,b.useState)(`primary`),[N,On]=(0,b.useState)(`medium`),[kn,An]=(0,b.useState)(!1),[jn,Mn]=(0,b.useState)(`horizontal`),[Nn,Pn]=(0,b.useState)(`medium`),[Fn,In]=(0,b.useState)(`No matching assets`),[Ln,P]=(0,b.useState)(`Try clearing your active filters or widening the selected facility scope.`),[F,Rn]=(0,b.useState)(`search`),[zn,Bn]=(0,b.useState)(`neutral`),[Vn,Hn]=(0,b.useState)(!1),[Un,Wn]=(0,b.useState)(50),[Gn,Kn]=(0,b.useState)(`Before`),[qn,Jn]=(0,b.useState)(`After`),[Yn,Xn]=(0,b.useState)(!0),[Zn,Qn]=(0,b.useState)(!1),[$n,er]=(0,b.useState)(`Deploy release to Johan Sverdrup cluster`),[tr,nr]=(0,b.useState)(`top`),[rr,ir]=(0,b.useState)(250),[ar,or]=(0,b.useState)(!1),[sr,cr]=(0,b.useState)(!1),[lr,ur]=(0,b.useState)(!0),[dr,fr]=(0,b.useState)(!1),[pr,mr]=(0,b.useState)(`bottom-start`),[hr,I]=(0,b.useState)(!1),[gr,_r]=(0,b.useState)(null),[vr,yr]=(0,b.useState)(!1),[br,xr]=(0,b.useState)(`md`),[Sr,L]=(0,b.useState)(!0),[Cr,wr]=(0,b.useState)(!0),[R,Tr]=(0,b.useState)(!1),[z,Or]=(0,b.useState)(!0),[kr,B]=(0,b.useState)(!0),[Ar,jr]=(0,b.useState)(!0),[Mr,Nr]=(0,b.useState)(!0),[Pr,Fr]=(0,b.useState)(480),[Ir,zr]=(0,b.useState)(`#007079`),[Br,Vr]=(0,b.useState)(null),Hr=(0,b.useMemo)(()=>Jo(),[]),[Ur,Wr]=(0,b.useState)(`header`),[Gr,qr]=(0,b.useState)(`Search Equinor assets & projects...`),[Jr,Yr]=(0,b.useState)(!1),[Xr,Zr]=(0,b.useState)(qo[0]),[$r,ei]=(0,b.useState)(!0),[ti,ni]=(0,b.useState)(!0),[ri,ii]=(0,b.useState)(!0),[ai,si]=(0,b.useState)(!0),[ci,li]=(0,b.useState)(!0),[di,fi]=(0,b.useState)(`default`),[pi,mi]=(0,b.useState)(!0),[hi,V]=(0,b.useState)(!1),[_i,H]=(0,b.useState)(!0),[vi,U]=(0,b.useState)(!1),[xi,Si]=(0,b.useState)(!1),[W,Ci]=(0,b.useState)(!1),[Ti,Ei]=(0,b.useState)(!1),[Di,Oi]=(0,b.useState)(!1),[ki,ji]=(0,b.useState)(!1),[Mi,Ni]=(0,b.useState)(!0),[Pi,Vi]=(0,b.useState)(!0),[Hi,Ui]=(0,b.useState)(!1),[Wi,Gi]=(0,b.useState)(!0),[Ki,qi]=(0,b.useState)(!0),[G,Xi]=(0,b.useState)(!1),[K,Zi]=(0,b.useState)(!0),[ea,ta]=(0,b.useState)(!0),[q,na]=(0,b.useState)(`asset`),[J,aa]=(0,b.useState)(`ascending`),[oa,sa]=(0,b.useState)(`Johan Sverdrup`),[ca,Y]=(0,b.useState)(!0),[la,ua]=(0,b.useState)(`datetime`),X=(0,b.useCallback)((e,t)=>{let n=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),r=t===void 0?void 0:JSON.stringify(t);ee(t=>[{id:Date.now()+Math.random(),time:n,name:e,detail:r},...t].slice(0,20))},[]),da=()=>{le(``),de(``),pe(``),he(``),_e(``),ye(``),xe(``)},fa=()=>{Ce(`Deploy release`),Te(`contained`),De(`primary`),ke(`md`),Ae(!1),Me(!1),Pe(!0),Ie(!1),Re(`primary`),Be(`medium`),He(!1),We(!1),Ke(!0),Je(!0),Xe(!1),_(!0),$e(`north`),ot(!1),ft(!1),pt(!1),ht(!0),C(!1),Ct(!1),kt(`h3`),jt(`default`),Nt(!1),Ft(!1),Lt(!1),Rt(`Johan Sverdrup Phase 2 Operations`),zt(`info`),Vt(!0),E(`Telemetry pipeline synced 14 assets with zero warnings.`),D(`default`),Yt(`raised`),Zt(`md`),$t(!0),k(`Johan Sverdrup`),tn(`North Sea · Production Active`),nn(`success`),an(`subtle`),sn(`md`),dn(`filled`),pn(`primary`),hn(`medium`),_n(!0),xn(`primary`),Cn(`medium`),wn(!1),En(!0),Dn(`primary`),On(`medium`),An(!1),Mn(`horizontal`),Pn(`medium`),In(`No matching assets`),P(`Try clearing your active filters or widening the selected facility scope.`),Rn(`search`),Bn(`neutral`),Hn(!1),Wn(50),Kn(`Before`),Jn(`After`),Xn(!0),Qn(!1),er(`Deploy release to Johan Sverdrup cluster`),nr(`top`),ir(250),or(!1),cr(!1),ur(!0),fr(!1),mr(`bottom-start`),I(!1),fi(`default`),mi(!0),V(!1),H(!0),U(!1),Si(!1),Ci(!1),Ei(!1),Oi(!1),ji(!1),Ni(!0),Vi(!0),Y(!0),ua(`datetime`)},pa=()=>{l(``),r(`grid`),a(`inherit`),da(),fa(),typeof window<`u`&&window.location.search&&window.history.replaceState(null,``,window.location.pathname)},[ma,ha]=(0,b.useState)(!1);(0,b.useEffect)(()=>{if(typeof window>`u`)return;let t=new URLSearchParams(window.location.search),n=t.get(`theme`);(n===`light`||n===`dark`||n===`inherit`)&&a(n);let i=t.get(`bg`);if((i===`surface`||i===`canvas`||i===`grid`)&&r(i),e===`button`){let e=t.get(`variant`);(e===`contained`||e===`outlined`||e===`ghost`)&&Te(e);let n=t.get(`color`);(n===`primary`||n===`secondary`||n===`danger`)&&De(n);let r=t.get(`size`);(r===`sm`||r===`md`||r===`lg`)&&ke(r),t.get(`dense`)===`1`&&Ae(!0),t.get(`disabled`)===`1`&&Me(!0)}else if(e===`icon-button`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&Re(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Be(n),t.get(`rounded`)===`1`&&He(!0),t.get(`disabled`)===`1`&&We(!0),t.get(`toggle`)===`0`&&Ke(!1)}else if(e===`selection-controls`)t.get(`checked`)===`0`&&Je(!1),t.get(`indeterminate`)===`1`&&Xe(!0),t.get(`switch`)===`0`&&_(!1),t.get(`disabled`)===`1`&&ot(!0);else if(e===`text-inputs`)t.get(`outlined`)===`1`&&ft(!0),t.get(`error`)===`1`&&pt(!0);else if(e===`select`)t.get(`outlined`)===`1`&&C(!0),t.get(`disabled`)===`1`&&Ct(!0);else if(e===`badge-chip`){let e=t.get(`tone`);(e===`neutral`||e===`accent`||e===`info`||e===`success`||e===`warning`||e===`danger`)&&nn(e);let n=t.get(`emphasis`);(n===`subtle`||n===`strong`)&&an(n);let r=t.get(`chipVariant`);(r===`filled`||r===`outlined`)&&dn(r)}else if(e===`avatar`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&xn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`)&&Cn(n),t.get(`border`)===`1`&&wn(!0),t.get(`badge`)===`0`&&En(!1)}else if(e===`progress`){let e=t.get(`color`);(e===`primary`||e===`neutral`||e===`success`||e===`warning`||e===`danger`)&&Dn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&On(n),t.get(`inactive`)===`1`&&An(!0)}else if(e===`overlays`){let e=t.get(`placement`);(e===`top`||e===`bottom`||e===`left`||e===`right`||e===`bottom-start`||e===`bottom-end`||e===`top-start`||e===`top-end`)&&mr(e),t.get(`popover`)===`1`&&fr(!0),t.get(`menu`)===`1`&&I(!0)}else if(e===`dates`){let e=t.get(`range`);(e===`datetime`||e===`distance`||e===`relative`)&&ua(e)}ha(!0)},[e]),(0,b.useEffect)(()=>{if(!ma||typeof window>`u`)return;let t=new URLSearchParams;i!==`inherit`&&t.set(`theme`,i),n!==`grid`&&t.set(`bg`,n),e===`button`?(we!==`contained`&&t.set(`variant`,we),Ee!==`primary`&&t.set(`color`,Ee),Oe!==`md`&&t.set(`size`,Oe),g&&t.set(`dense`,`1`),je&&t.set(`disabled`,`1`)):e===`icon-button`?(Le!==`primary`&&t.set(`color`,Le),ze!==`medium`&&t.set(`size`,ze),Ve&&t.set(`rounded`,`1`),Ue&&t.set(`disabled`,`1`),Ge||t.set(`toggle`,`0`)):e===`selection-controls`?(qe||t.set(`checked`,`0`),Ye&&t.set(`indeterminate`,`1`),Ze||t.set(`switch`,`0`),v&&t.set(`disabled`,`1`)):e===`text-inputs`?(dt&&t.set(`outlined`,`1`),x&&t.set(`error`,`1`)):e===`select`?(xt&&t.set(`outlined`,`1`),St&&t.set(`disabled`,`1`)):e===`badge-chip`?(A!==`success`&&t.set(`tone`,A),rn!==`subtle`&&t.set(`emphasis`,rn),un!==`filled`&&t.set(`chipVariant`,un)):e===`avatar`?(bn!==`primary`&&t.set(`color`,bn),Sn!==`medium`&&t.set(`size`,Sn),j&&t.set(`border`,`1`),Tn||t.set(`badge`,`0`)):e===`progress`?(M!==`primary`&&t.set(`color`,M),N!==`medium`&&t.set(`size`,N),kn&&t.set(`inactive`,`1`)):e===`overlays`?(pr!==`bottom-start`&&t.set(`placement`,pr),dr&&t.set(`popover`,`1`),hr&&t.set(`menu`,`1`)):e===`dates`&&la!==`datetime`&&t.set(`range`,la);let r=t.toString(),a=r?`${window.location.pathname}?${r}`:window.location.pathname;a!==`${window.location.pathname}${window.location.search}`&&window.history.replaceState(null,``,a)},[ma,e,i,n,we,Ee,Oe,g,je,Le,ze,Ve,Ue,Ge,qe,Ye,Ze,v,dt,x,xt,St,A,rn,un,bn,Sn,j,Tn,M,N,kn,pr,dr,hr,la]);let va=(()=>{switch(e){case`button`:return[{id:`primary`,label:`Primary CTA`,apply:()=>{Te(`contained`),De(`primary`),ke(`md`),Ae(!1),Me(!1),Pe(!0)}},{id:`danger`,label:`Danger + Icon`,apply:()=>{Te(`contained`),De(`danger`),ke(`md`),Ae(!1),Me(!1),Pe(!0)}},{id:`outlined`,label:`Outlined Secondary`,apply:()=>{Te(`outlined`),De(`secondary`),Ae(!1),Me(!1)}},{id:`dense`,label:`Dense Toolbar`,apply:()=>{Te(`ghost`),De(`primary`),ke(`sm`),Ae(!0),Me(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>{Te(`contained`),Me(!0)}}];case`icon-button`:return[{id:`primary`,label:`Primary Action`,apply:()=>{Re(`primary`),Be(`medium`),He(!1),We(!1),Ke(!0)}},{id:`danger-round`,label:`Danger Rounded`,apply:()=>{Re(`danger`),He(!0),We(!1)}},{id:`toggle-off`,label:`Toggle Off`,apply:()=>{Ke(!1),We(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>We(!0)}];case`selection-controls`:return[{id:`active`,label:`All Active`,apply:()=>{Je(!0),Xe(!1),_(!0),ot(!1)}},{id:`indeterminate`,label:`Indeterminate`,apply:()=>{Xe(!0),ot(!1)}},{id:`disabled`,label:`Disabled Group`,apply:()=>ot(!0)}];case`text-inputs`:return[{id:`filled`,label:`Default Filled`,apply:()=>{ft(!1),pt(!1),ht(!0)}},{id:`outlined`,label:`Outlined + Counter`,apply:()=>{ft(!0),pt(!1),ht(!0)}},{id:`error`,label:`Error State`,apply:()=>{pt(!0)}}];case`select`:return[{id:`std`,label:`Standard`,apply:()=>{C(!1),Ct(!1),Tt(`search`)}},{id:`outlined`,label:`Outlined + List Icon`,apply:()=>{C(!0),Ct(!1),Tt(`list`)}},{id:`disabled`,label:`Disabled`,apply:()=>Ct(!0)}];case`typography`:return[{id:`heading`,label:`Section Heading`,apply:()=>{kt(`h3`),jt(`default`),Nt(!1),Ft(!1),Lt(!1)}},{id:`accent-overline`,label:`Accent Overline`,apply:()=>{kt(`overline`),jt(`accent`),Nt(!1),Ft(!1),Lt(!1)}},{id:`danger-caption`,label:`Danger Caption`,apply:()=>{kt(`caption`),jt(`danger`),Nt(!1),Ft(!1),Lt(!1)}}];case`banner`:return[{id:`info`,label:`Info Notice`,apply:()=>{zt(`info`),Vt(!0)}},{id:`warning`,label:`Warning Alert`,apply:()=>{zt(`warning`),Vt(!0)}},{id:`danger`,label:`Danger Alert`,apply:()=>{zt(`danger`),Vt(!0)}},{id:`success`,label:`Success Confirmation`,apply:()=>{zt(`success`),Vt(!1)}}];case`card`:return[{id:`raised`,label:`Raised Interactive`,apply:()=>{D(`default`),Yt(`raised`),Zt(`md`),$t(!0)}},{id:`info`,label:`Info Surface`,apply:()=>{D(`info`),Yt(`none`),Zt(`md`),$t(!1)}},{id:`overlay`,label:`Overlay Large`,apply:()=>{D(`default`),Yt(`overlay`),Zt(`lg`),$t(!0)}}];case`badge-chip`:return[{id:`operational`,label:`Operational`,apply:()=>{nn(`success`),an(`subtle`),ln(`Operational`),dn(`filled`),pn(`primary`)}},{id:`warning`,label:`Warning Strong`,apply:()=>{nn(`warning`),an(`strong`),ln(`Degraded`),dn(`filled`),pn(`warning`)}},{id:`danger`,label:`Danger Alert`,apply:()=>{nn(`danger`),an(`strong`),ln(`Incident`),dn(`outlined`),pn(`danger`)}}];case`avatar`:return[{id:`badge`,label:`With Status Badge`,apply:()=>{xn(`primary`),Cn(`medium`),wn(!1),En(!0)}},{id:`bordered`,label:`Bordered Large`,apply:()=>{xn(`primary`),Cn(`large`),wn(!0),En(!0)}},{id:`danger`,label:`Danger Accent`,apply:()=>{xn(`danger`),wn(!1)}}];case`progress`:return[{id:`primary`,label:`Primary Loaders`,apply:()=>{Dn(`primary`),On(`medium`),An(!1)}},{id:`large`,label:`Large Scale`,apply:()=>{Dn(`primary`),On(`large`),An(!1)}},{id:`paused`,label:`Paused Skeletons`,apply:()=>An(!0)}];case`overlays`:return[{id:`pop-bottom`,label:`Open Popover (Bottom)`,apply:()=>{mr(`bottom-start`),fr(!0),I(!1)}},{id:`pop-top`,label:`Popover (Top)`,apply:()=>{mr(`top`),fr(!0),I(!1)}},{id:`menu`,label:`Open Menu`,apply:()=>{fr(!1),I(!0)}}];case`tooltip`:return[{id:`tt-top`,label:`Top (Default)`,apply:()=>{nr(`top`),ir(250),or(!1)}},{id:`tt-instant`,label:`Bottom Instant (0ms)`,apply:()=>{nr(`bottom`),ir(0),or(!1)}},{id:`tt-disabled`,label:`Disabled`,apply:()=>{or(!0)}}];case`empty-state`:return[{id:`es-search`,label:`Zero Results`,apply:()=>{Bn(`neutral`),Rn(`search`),In(`No matching assets`),Hn(!1)}},{id:`es-warning`,label:`Warning Compact`,apply:()=>{Bn(`warning`),Rn(``),In(`Partial telemetry coverage`),Hn(!0)}},{id:`es-danger`,label:`Error State`,apply:()=>{Bn(`danger`),Rn(``),In(`Unable to load facility metrics`),Hn(!1)}}];case`image-compare`:return[{id:`ic-half`,label:`50 / 50 Split`,apply:()=>{Wn(50),Xn(!0),Qn(!1)}},{id:`ic-left`,label:`Focus After (25%)`,apply:()=>{Wn(25),Xn(!0),Qn(!1)}},{id:`ic-right`,label:`Focus Before (75%)`,apply:()=>{Wn(75),Xn(!1),Qn(!1)}}];case`dialog`:return[{id:`dlg-md`,label:`Medium (560px)`,apply:()=>{xr(`md`),L(!0),wr(!0),yr(!0)}},{id:`dlg-lg`,label:`Large Form (780px)`,apply:()=>{xr(`lg`),L(!0),wr(!0),yr(!0)}},{id:`dlg-blocking`,label:`Non-dismissible`,apply:()=>{xr(`sm`),L(!1),wr(!1),yr(!0)}}];case`side-sheet`:return[{id:`ss-default`,label:`Default (480px + Fullscreen)`,apply:()=>{Fr(480),B(!0),Or(!0),jr(!0),zr(`#007079`),Tr(!0)}},{id:`ss-wide`,label:`Wide Inspector (640px)`,apply:()=>{Fr(640),B(!0),jr(!0),zr(`#243746`),Tr(!0)}},{id:`ss-nonblocking`,label:`Non-blocking Docked`,apply:()=>{Fr(420),B(!1),Or(!0),zr(`#eb0000`),Tr(!0)}}];case`dates`:return[{id:`dt`,label:`DateTime`,apply:()=>ua(`datetime`)},{id:`dist`,label:`Distance`,apply:()=>ua(`distance`)},{id:`rel`,label:`Relative`,apply:()=>ua(`relative`)}];default:return[]}})(),ya={};ce&&(ya[`--eds-color-bg-accent-fill-emphasis-default`]=ce),ue&&(ya[`--eds-spacing-border-radius-rounded`]=ue),fe&&(ya[`--fwc-star-progress-color`]=fe),me&&(ya[`--fwc-skeleton-fill-color`]=me),ge&&(ya[`--fwc-avatar-size`]=ge),ve&&(ya[`--fwc-checkbox-size`]=ve),be&&(ya[`--fwc-chip-size`]=be);let ba=Object.keys(ya).length>0;if(!t)return null;let xa=(()=>{switch(e){case`button`:{let e=[`variant="${we}"`,`color="${Ee}"`,Oe===`md`?``:`size="${Oe}"`,g?`dense`:``,Ne?`icon="notifications"`:``,Ne&&Fe?`trailing-icon`:``,je?`disabled`:``].filter(Boolean).join(` `);return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/button';\n\n<fwc-button ${e}>${Se}</fwc-button>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Button } from '@equinor/fusion-components-react/button';\n\n<Button\n  variant="${we}"\n  color="${Ee}"\n  size="${Oe}"${g?`
  dense`:``}${Ne?`
  icon="notifications"`:``}${Ne&&Fe?`
  trailingIcon`:``}${je?`
  disabled`:``}\n  onFusionClick={(e) => console.log(e.detail)}\n>\n  ${Se}\n</Button>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<!-- Option A: One-script autoloader + scoped <fwc-theme> -->\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n<!-- Option B: One-by-one code-split entries (shared Lit chunk) -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script> -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"><\/script> -->\n\n<fwc-theme color-scheme="light">\n  <fwc-button ${e}>${Se}</fwc-button>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`cta_btn`,component:`Button`,variant:we===`ghost`?`ghost`:Ee===`danger`?`danger`:Ee===`secondary`?`secondary`:`primary`,size:Oe,child:`cta_label`,action:{event:{name:`deploy_release`}}},null,2)}]}case`icon-button`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/icon-button';\n\n<fwc-icon-button icon="notifications" color="${Le}" size="${ze}"${Ve?` rounded`:``}${Ue?` disabled`:``}></fwc-icon-button>\n<fwc-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${ze}"${Ve?` rounded`:``}${Ge?` on`:``}></fwc-icon-button-toggle>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { IconButton, IconButtonToggle } from '@equinor/fusion-components-react/icon-button';\n\n<IconButton icon="notifications" color="${Le}" size="${ze}"${Ve?` rounded`:``}${Ue?` disabled`:``} />\n<IconButtonToggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="${ze}"${Ve?` rounded`:``}${Ge?` on`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon-button.js"><\/script>\n\n<fwc-theme>\n  <fwc-icon-button icon="notifications" color="${Le}" size="${ze}"></fwc-icon-button>\n</fwc-theme>`}];case`selection-controls`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fwc-checkbox${qe?` checked`:``}${Ye?` indeterminate`:``}${v?` disabled`:``}></fwc-checkbox>\n<fwc-switch${Ze?` selected`:``}${v?` disabled`:``}></fwc-switch>\n<fwc-radio name="basin" value="north"${Qe===`north`?` checked`:``}></fwc-radio>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${qe}} indeterminate={${Ye}} disabled={${v}} />\n<Switch selected={${Ze}} disabled={${v}} />\n<Radio name="basin" value="north" checked={${Qe===`north`}} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-checkbox${qe?` checked`:``}></fwc-checkbox>\n  <fwc-switch${Ze?` selected`:``}></fwc-switch>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`confirm`,component:`CheckBox`,label:`Enable strict EDS v2 tokens`,value:{"@path":`/enabled`}},null,2)}];case`text-inputs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fwc-textinput label="${y}" value="${lt}"${dt?` outlined`:``}${x?` error-message="Required field"`:``}${mt?` char-counter max-length="40"`:``}></fwc-textinput>\n<fwc-textarea label="Notes" rows="${yt}"${dt?` outlined`:``}></fwc-textarea>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${y}"\n  value="${lt}"${dt?`
  outlined`:``}${x?`
  errorMessage="Required field"`:``}${mt?`
  charCounter
  maxLength={40}`:``}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/textinput.js"><\/script>\n\n<fwc-theme>\n  <fwc-textinput label="${y}" value="${lt}"${dt?` outlined`:``}></fwc-textinput>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`facility`,component:`TextField`,label:y,variant:`shortText`,value:{"@path":`/facility`}},null,2)}];case`select`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-select label="Environment"${xt?` outlined`:``}${St?` disabled`:``}>\n  <fwc-list-item value="prod" selected>Production</fwc-list-item>\n  <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  <fwc-list-item value="ci">Continuous Integration</fwc-list-item>\n</fwc-select>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Select, ListItem } from '@equinor/fusion-components-react';\n\n<Select label="Environment"${xt?` outlined`:``}${St?` disabled`:``}>\n  <ListItem value="prod" selected>Production</ListItem>\n  <ListItem value="qa">Quality Assurance</ListItem>\n</Select>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/select.js"><\/script>\n\n<fwc-theme>\n  <fwc-select label="Environment"${xt?` outlined`:``}${St?` disabled`:``}>\n    <fwc-list-item value="prod" selected>Production</fwc-list-item>\n    <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  </fwc-select>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`env_picker`,component:`ChoicePicker`,label:`Environment`,variant:`mutuallyExclusive`,value:{"@path":`/env`},options:[{label:`Production`,value:`prod`},{label:`QA`,value:`qa`}]},null,2)}];case`typography`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/typography';\n\n<fwc-typography variant="${Dt}"${At==="default"?``:` tone="${At}"`}${Mt?` bold`:``}${Pt?` italic`:``}${It?` no-wrap`:``}>${w}</fwc-typography>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Typography } from '@equinor/fusion-components-react/typography';\n\n<Typography variant="${Dt}"${At==="default"?``:` tone="${At}"`}${Mt?` bold`:``}${Pt?` italic`:``}${It?` noWrap`:``}>\n  ${w}\n</Typography>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/typography.js"><\/script>\n\n<fwc-theme>\n  <fwc-typography variant="${Dt}">${w}</fwc-typography>\n</fwc-theme>`}];case`banner`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/banner';\n\n<fwc-banner tone="${T}"${Bt?` dismissible`:``}>\n  ${Ht}\n  <fwc-button slot="actions" variant="outlined" size="sm">Inspect</fwc-button>\n</fwc-banner>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Banner } from '@equinor/fusion-components-react/banner';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Banner tone="${T}"${Bt?` dismissible onClose={(e) => console.log(e.detail)}`:``}>\n  <Banner.Message>${Ht}</Banner.Message>\n  <Banner.Actions>\n    <Button variant="outlined" size="sm">Inspect</Button>\n  </Banner.Actions>\n</Banner>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/banner.js"><\/script>\n\n<fwc-theme>\n  <fwc-banner tone="${T}"${Bt?` dismissible`:``}>${Ht}</fwc-banner>\n</fwc-theme>`}];case`card`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/card';\n\n<fwc-card variant="${Ut}" elevation="${Wt}" padding="${Xt}"${Qt?` interactive`:``} heading="${O}" subheading="${en}">\n  <p>Structured EDS v2 card surface with slots for media, header, body, and actions.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined" size="sm">Open</fwc-button>\n  </div>\n</fwc-card>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Card } from '@equinor/fusion-components-react/card';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Card variant="${Ut}" elevation="${Wt}" padding="${Xt}"${Qt?` interactive onFusionClick={(e) => console.log(e.detail)}`:``} heading="${O}" subheading="${en}">\n  <Card.Content>Structured EDS v2 card surface.</Card.Content>\n  <Card.Actions>\n    <Button variant="outlined" size="sm">Open</Button>\n  </Card.Actions>\n</Card>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/card.js"><\/script>\n\n<fwc-theme>\n  <fwc-card variant="${Ut}" elevation="${Wt}" heading="${O}">Card body</fwc-card>\n</fwc-theme>`}];case`badge-chip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fwc-badge tone="${A}" emphasis="${rn}" size="${on}">${cn}</fwc-badge>\n<fwc-chip variant="${un}" color="${fn}" size="${mn}" value="North Sea"${gn?` removable`:``}></fwc-chip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Badge, Chip } from '@equinor/fusion-components-react';\n\n<Badge tone="${A}" emphasis="${rn}" size="${on}">${cn}</Badge>\n<Chip variant="${un}" color="${fn}" size="${mn}" value="North Sea"${gn?` removable`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/chip.js"><\/script>\n\n<fwc-theme>\n  <fwc-badge tone="${A}" emphasis="${rn}">${cn}</fwc-badge>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`status`,component:`Badge`,text:cn,tone:A,emphasis:rn},null,2)}];case`overlays`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fwc-popover placement="${pr}"${dr?` show`:``}>\n  <fwc-button variant="outlined">Toggle popover</fwc-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fwc-popover>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Popover, Button } from '@equinor/fusion-components-react';\n\n<Popover placement="${pr}" show={open}>\n  <Button variant="outlined" onFusionClick={() => setOpen(!open)}>Toggle popover</Button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</Popover>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/popover.js"><\/script>\n\n<fwc-theme>\n  <fwc-popover placement="${pr}">\n    <fwc-button variant="outlined">Toggle popover</fwc-button>\n    <div slot="popover">Anchored via @floating-ui/dom</div>\n  </fwc-popover>\n</fwc-theme>`}];case`dialog`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/dialog';\nimport '@equinor/fusion-components-web/button';\n\n<fwc-dialog\n  size="${br}"${vr?`
  open`:``}${Sr?``:`
  dismissible="false"`}${Cr?``:`
  closable="false"`}\n  heading="Publish delivery plan"\n>\n  <p>Confirm the changes before publishing to GitHub.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined">Cancel</fwc-button>\n    <fwc-button variant="contained">Publish</fwc-button>\n  </div>\n</fwc-dialog>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Dialog } from '@equinor/fusion-components-react/dialog';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Dialog\n  open={open}\n  size="${br}"\n  isDismissable={${Sr}}\n  closable={${Cr}}\n  onClose={() => setOpen(false)}\n>\n  <Dialog.Header>\n    <Dialog.Title>Publish delivery plan</Dialog.Title>\n  </Dialog.Header>\n  <Dialog.CustomContent>\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </Dialog.CustomContent>\n  <Dialog.Actions>\n    <Button variant="outlined" onFusionClick={() => setOpen(false)}>Cancel</Button>\n    <Button variant="contained" onFusionClick={() => setOpen(false)}>Publish</Button>\n  </Dialog.Actions>\n</Dialog>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-dialog open size="${br}" heading="Publish delivery plan">\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </fwc-dialog>\n</fwc-theme>`}];case`side-sheet`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/side-sheet';\n\n<fwc-side-sheet${R?`
  open`:``}\n  min-width="${Pr}"${z?``:`
  dismissible="false"`}${kr?``:`
  modal="false"`}${Ar?`
  enable-fullscreen`:``}${Mr?``:`
  animate="false"`}\n  indicator-color="${Ir}"\n  heading="Artifact Inspector"\n  sub-heading="Drag the left edge to resize"\n>\n  <p>Inspect details without leaving the main workspace.</p>\n</fwc-side-sheet>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SideSheet } from '@equinor/fusion-components-react/side-sheet';\n\n<SideSheet\n  isOpen={open}\n  isDismissable={${z}}\n  modal={${kr}}\n  minWidth={${Pr}}\n  enableFullscreen={${Ar}}\n  animate={${Mr}}\n  onClose={() => setOpen(false)}\n>\n  <SideSheet.Indicator color="${Ir}" />\n  <SideSheet.Title title="Artifact Inspector" />\n  <SideSheet.SubTitle subTitle="Drag the left edge to resize" />\n  <SideSheet.Content>\n    <p>Inspect details without leaving the main workspace.</p>\n  </SideSheet.Content>\n</SideSheet>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-side-sheet open min-width="${Pr}" enable-fullscreen heading="Artifact Inspector">\n    <p>Drag the left edge handle to resize.</p>\n  </fwc-side-sheet>\n</fwc-theme>`}];case`context-selector`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/context-selector';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-searchable-dropdown-provider>\n  <fwc-context-selector\n    variant="${Ur}"\n    placeholder="${Gr}"${Jr?`
    disabled`:``}\n  ></fwc-context-selector>\n</fwc-searchable-dropdown-provider>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import {\n  ContextProvider,\n  ContextSearch,\n} from '@equinor/fusion-components-react/context-selector';\n\n<ContextProvider resolver={resolver}>\n  <ContextSearch\n    variant="${Ur}"\n    placeholder="${Gr}"${Jr?`
    disabled`:``}\n    previewItem={selected}\n    onSelect={(e) => setSelected(e.detail.selected[0])}\n    onClearContext={() => setSelected(undefined)}\n  />\n</ContextProvider>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-context-selector variant="${Ur}" placeholder="${Gr}"></fwc-context-selector>\n</fwc-theme>`}];case`filter`:return[{id:`react`,label:`React Filter Suite`,language:`tsx`,code:`import {\n  FilterProvider,\n  FilterPanel,\n  CheckboxFilter,\n  useFilterData,\n} from '@equinor/fusion-components-react/filter';\n\n<FilterProvider data={assets} initialSelection={{ status: new Set(['Active']) }}>\n  <FilterPanel\n    showBar={${$r}}\n    showFilters={${ti}}\n    showSelection={${ri}}\n    showSelector={${ai}}\n  >\n    <CheckboxFilter filterKey="status" title="Status" enableAll={${ci}} />\n    <CheckboxFilter filterKey="discipline" title="Discipline" enableAll={${ci}} />\n    <CheckboxFilter filterKey="location" title="Location" />\n  </FilterPanel>\n  <FilteredAssetGrid />\n</FilterProvider>`},{id:`html`,label:`Hooks API`,language:`tsx`,code:`import {
  useFilterData,
  useFilterSelection,
  useClearFilter,
} from '@equinor/fusion-components-react/filter';

function FilteredAssetGrid() {
  const items = useFilterData<Asset>();
  const { clear, hasChanges } = useClearFilter();
  return <div>{items.length} matching assets</div>;
}`}];case`tabs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/tabs';\n\n<fwc-tabs variant="${di}"${hi?` scrollable`:``}${pi?``:` display-line="false"`}${vi?` panel-height="140px"`:``}>\n  <fwc-tab tab-key="overview">Overview</fwc-tab>\n  <fwc-tab tab-key="telemetry">Telemetry</fwc-tab>\n  <fwc-tab tab-key="audit"${xi?` disabled`:``}>Audit Log</fwc-tab>\n  <fwc-tab tab-key="settings"${_i?` align="right"`:``}>Settings</fwc-tab>\n  <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="telemetry">Telemetry content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="audit">Audit log content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n</fwc-tabs>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Tabs, Tab } from '@equinor/fusion-components-react/tabs';\n\n<Tabs variant="${di}"${hi?` scrollable`:``}${pi?``:` displayLine={false}`}${vi?` panelHeight="140px"`:``} onChange={(e) => console.log(e.detail)}>\n  <Tab tabKey="overview" title="Overview">Overview content</Tab>\n  <Tab tabKey="telemetry" title="Telemetry">Telemetry content</Tab>\n  <Tab tabKey="audit" title="Audit Log"${xi?` disabled`:``}>Audit log content</Tab>\n  <Tab tabKey="settings" title="Settings"${_i?` right`:``}>Settings content</Tab>\n</Tabs>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-tabs variant="${di}">\n    <fwc-tab tab-key="overview">Overview</fwc-tab>\n    <fwc-tab tab-key="settings" align="right">Settings</fwc-tab>\n    <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n    <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n  </fwc-tabs>\n</fwc-theme>`}];case`stepper`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/stepper';\n\n<fwc-stepper initial-step-key="config"${W?` force-order`:``}${Ti?` hide-nav-buttons`:``}${Di?` vertical-steps`:``}${ki?` horizontal-title`:``}${Mi?` divider`:``}>\n  <fwc-step step-key="config" title="Configure" description="Select target environment"${Pi?` done`:``}>\n    <p>Configure deployment parameters and target cluster.</p>\n  </fwc-step>\n  <fwc-step step-key="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts and telemetry checks.</p>\n  </fwc-step>\n  <fwc-step step-key="release" title="Release" description="Publish to Fusion Portal">\n    <p>Review release notes and publish to production.</p>\n  </fwc-step>\n</fwc-stepper>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Stepper, Step } from '@equinor/fusion-components-react/stepper';\n\n<Stepper\n  initialStepKey="config"${W?`
  forceOrder`:``}${Ti?`
  hideNavButtons`:``}${Di?`
  verticalSteps`:``}${ki?`
  horizontalTitle`:``}${Mi?`
  divider`:``}\n  onChange={(stepKey, allSteps) => console.log(stepKey, allSteps)}\n>\n  <Step stepKey="config" title="Configure" description="Select target environment"${Pi?` done`:``}>\n    <p>Configure deployment parameters.</p>\n  </Step>\n  <Step stepKey="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts.</p>\n  </Step>\n  <Step stepKey="release" title="Release" description="Publish to Fusion Portal">\n    <p>Publish to production.</p>\n  </Step>\n</Stepper>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-stepper initial-step-key="config"${Mi?` divider`:``}>\n    <fwc-step step-key="config" title="Configure">Step 1 content</fwc-step>\n    <fwc-step step-key="validate" title="Validate">Step 2 content</fwc-step>\n  </fwc-stepper>\n</fwc-theme>`}];case`table`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/table';\n\n<fwc-table${Hi?` dense`:``}${Wi?` striped`:``}${Ki?` sticky-header`:``}${G?` bordered`:``}${ea?` caption="North Sea Production Overview"`:``}>\n  <fwc-table-head>\n    <fwc-table-row>\n      <fwc-table-header-cell${K?` sortable column="asset" sort-direction="${q===`asset`?J:`none`}"`:``}>Asset</fwc-table-header-cell>\n      <fwc-table-header-cell${K?` sortable column="region" sort-direction="${q===`region`?J:`none`}"`:``}>Region</fwc-table-header-cell>\n      <fwc-table-header-cell>Status</fwc-table-header-cell>\n      <fwc-table-header-cell align="right"${K?` sortable column="output" sort-direction="${q===`output`?J:`none`}"`:``}>Output (kboe/d)</fwc-table-header-cell>\n    </fwc-table-row>\n  </fwc-table-head>\n  <fwc-table-body>\n    <fwc-table-row interactive selected>\n      <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n      <fwc-table-cell>North Sea</fwc-table-cell>\n      <fwc-table-cell>Operational</fwc-table-cell>\n      <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n    </fwc-table-row>\n  </fwc-table-body>\n</fwc-table>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Table } from '@equinor/fusion-components-react/table';\n\n<Table${Hi?`
  dense`:``}${Wi?`
  striped`:``}${Ki?`
  stickyHeader`:``}${G?`
  bordered`:``}${ea?`
  caption="North Sea Production Overview"`:``}\n  onSort={(e) => console.log(e.detail)}\n>\n  <Table.Head>\n    <Table.Row>\n      <Table.HeaderCell${K?` sortable column="asset" sortDirection="${q===`asset`?J:`none`}"`:``}>Asset</Table.HeaderCell>\n      <Table.HeaderCell${K?` sortable column="region" sortDirection="${q===`region`?J:`none`}"`:``}>Region</Table.HeaderCell>\n      <Table.HeaderCell>Status</Table.HeaderCell>\n      <Table.HeaderCell align="right"${K?` sortable column="output" sortDirection="${q===`output`?J:`none`}"`:``}>Output (kboe/d)</Table.HeaderCell>\n    </Table.Row>\n  </Table.Head>\n  <Table.Body>\n    <Table.Row interactive selected>\n      <Table.Cell>Johan Sverdrup</Table.Cell>\n      <Table.Cell>North Sea</Table.Cell>\n      <Table.Cell>Operational</Table.Cell>\n      <Table.Cell align="right" numeric>755</Table.Cell>\n    </Table.Row>\n  </Table.Body>\n</Table>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-table${Hi?` dense`:``}${Wi?` striped`:``}${G?` bordered`:``}>\n    <fwc-table-head>\n      <fwc-table-row>\n        <fwc-table-header-cell sortable column="asset">Asset</fwc-table-header-cell>\n        <fwc-table-header-cell align="right">Output (kboe/d)</fwc-table-header-cell>\n      </fwc-table-row>\n    </fwc-table-head>\n    <fwc-table-body>\n      <fwc-table-row>\n        <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n        <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n      </fwc-table-row>\n    </fwc-table-body>\n  </fwc-table>\n</fwc-theme>`}];case`tooltip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/tooltip';\n\n<fwc-tooltip content="${$n}" placement="${tr}" enter-delay="${rr}"${ar?` disabled`:``}>\n  <fwc-button variant="outlined">Hover or focus me</fwc-button>\n</fwc-tooltip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Tooltip } from '@equinor/fusion-components-react/tooltip';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Tooltip\n  content="${$n}"\n  placement="${tr}"\n  enterDelay={${rr}}${ar?`
  disabled`:``}\n>\n  <Button variant="outlined">Hover or focus me</Button>\n</Tooltip>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-tooltip content="${$n}" placement="${tr}">\n    <fwc-button variant="outlined">Hover or focus me</fwc-button>\n  </fwc-tooltip>\n</fwc-theme>`}];case`empty-state`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/empty-state';\n\n<fwc-empty-state\n  heading="${Fn}"\n  description="${Ln}"${F?`\n  icon="${F}"`:``}\n  variant="${zn}"${Vn?`
  compact`:``}\n>\n  <fwc-button slot="actions" variant="outlined">Reset filters</fwc-button>\n</fwc-empty-state>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { EmptyState } from '@equinor/fusion-components-react/empty-state';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<EmptyState\n  heading="${Fn}"\n  description="${Ln}"${F?`\n  icon="${F}"`:``}\n  variant="${zn}"${Vn?`
  compact`:``}\n>\n  <Button slot="actions" variant="outlined">Reset filters</Button>\n</EmptyState>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-empty-state heading="${Fn}" description="${Ln}" variant="${zn}">\n    <fwc-button slot="actions" variant="outlined">Reset filters</fwc-button>\n  </fwc-empty-state>\n</fwc-theme>`}];case`image-compare`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/image-compare';\n\n<fwc-image-compare\n  before-src="/baseline.png"\n  after-src="/current.png"\n  before-label="${Gn}"\n  after-label="${qn}"\n  position="${Un}"${Yn?``:`
  checkerboard="false"`}${Zn?`
  disabled`:``}\n></fwc-image-compare>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ImageCompare } from '@equinor/fusion-components-react/image-compare';\n\n<ImageCompare\n  beforeSrc="/baseline.png"\n  afterSrc="/current.png"\n  beforeLabel="${Gn}"\n  afterLabel="${qn}"\n  position={${Un}}\n  checkerboard={${Yn}}${Zn?`
  disabled`:``}\n  onChange={(e) => console.log(e.detail.position)}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-image-compare before-src="/baseline.png" after-src="/current.png" position="${Un}"></fwc-image-compare>\n</fwc-theme>`}];default:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '${t.webSubpath}';\n\n<${t.tags[0]}></${t.tags[0]}>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ... } from '${t.reactSubpath}';`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/${t.webSubpath.split(`/`).pop()}.js"><\/script>\n\n<fwc-theme>\n  <${t.tags[0]}></${t.tags[0]}>\n</fwc-theme>`}]}})(),Sa=ba?xa.map(e=>{let t=Object.entries(ya);if(e.id===`html`||e.id===`bundle`){let n=`<style>\n  .demo-host {\n${t.map(([e,t])=>`    ${e}: ${t};`).join(`
`)}\n  }\n</style>\n\n`;return{...e,code:`${n}${e.code}`}}if(e.id===`react`){let n=`const tokenOverrides = {\n${t.map(([e,t])=>`  '${e}': '${t}',`).join(`
`)}\n} as React.CSSProperties;\n\n`;return{...e,code:`${n}${e.code}`}}return e}):xa,Ca=()=>{switch(e){case`button`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`16px`},children:[(0,S.jsx)(p,{variant:we,color:Ee,size:Oe,dense:g,disabled:je,icon:Ne?`notifications`:void 0,trailingIcon:Fe,onFusionClick:e=>X(`fusion-click`,{variant:e.detail?.variant,color:Ee}),children:Se}),(0,S.jsx)(ne,{href:`#api`,variant:we===`contained`||we===`outlined`||we===`ghost`?we:`outlined`,color:Ee,dense:g,disabled:je,icon:Ne?`external_link`:void 0,trailingIcon:Fe,label:`API docs link`})]});case`icon-button`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,S.jsx)(yi,{icon:`notifications`,color:Le,size:ze,rounded:Ve,disabled:Ue,label:`Notifications`,onFusionClick:e=>X(`fusion-click`,e.detail)}),(0,S.jsx)(bi,{onIcon:`wifi`,offIcon:`wifi_off`,onColor:`success`,offColor:`danger`,size:ze,rounded:Ve,disabled:Ue,on:Ge,onChange:e=>{let t=e.detail;typeof t?.isOn==`boolean`&&(Ke(t.isOn),X(`toggle-change`,t))}})]});case`selection-controls`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,S.jsx)(te,{label:`Strict tokens`,children:(0,S.jsx)(ae,{checked:qe,indeterminate:Ye,disabled:v,onFusionChange:e=>{Je(!!e.detail?.checked),Xe(!1),X(`checkbox:fusion-change`,e.detail)}})}),(0,S.jsx)(te,{label:`Auto-deploy`,children:(0,S.jsx)(oe,{selected:Ze,disabled:v,onFusionChange:e=>{_(!!e.detail?.selected),X(`switch:fusion-change`,e.detail)}})}),(0,S.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`12px`},children:[(0,S.jsx)(te,{label:`North Sea`,children:(0,S.jsx)($i,{name:`basin-demo`,value:`north`,checked:Qe===`north`,disabled:v,onFusionChange:()=>{$e(`north`),X(`radio:fusion-change`,{value:`north`})}})}),(0,S.jsx)(te,{label:`Barents`,children:(0,S.jsx)($i,{name:`basin-demo`,value:`barents`,checked:Qe===`barents`,disabled:v,onFusionChange:()=>{$e(`barents`),X(`radio:fusion-change`,{value:`barents`})}})})]})]});case`text-inputs`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`20px`,width:`100%`,maxWidth:`640px`},children:[(0,S.jsx)(ui,{label:y,value:lt,icon:`search`,outlined:dt,errorMessage:x?`Field requires a valid facility code`:``,charCounter:mt,maxLength:40,helper:`Equinor asset identifier`,helperPersistent:!0,onFusionInput:e=>{ut(e.detail?.value??``),X(`textinput:fusion-input`,e.detail)}}),(0,S.jsx)(To,{label:`Operational note`,value:gt,rows:yt,outlined:dt,errorMessage:x?`Description is required`:``,charCounter:mt,maxLength:140,onFusionInput:e=>{vt(e.detail?.value??``),X(`textarea:fusion-input`,e.detail)}})]});case`select`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:`24px`,width:`100%`,maxWidth:`680px`},children:[(0,S.jsxs)(ia,{label:`Target environment`,outlined:xt,disabled:St,onChange:e=>X(`select:change`,e.detail),children:[(0,S.jsx)(Li,{value:`prod`,selected:!0,children:`Production`}),(0,S.jsx)(Li,{value:`qa`,children:`Quality Assurance`}),(0,S.jsx)(Li,{value:`ci`,children:`Continuous Integration`})]}),(0,S.jsx)(`div`,{style:{flex:`1 1 260px`,minWidth:`240px`},children:(0,S.jsx)(Gt,{resolver:Et,children:(0,S.jsx)(Kt,{label:`Search Fusion apps`,placeholder:`Type to search (e.g. fusion, portal)…`,leadingIcon:wt,disabled:St,onSelect:e=>X(`searchable-dropdown:select`,e.detail)})})})]});case`typography`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,width:`100%`,maxWidth:`560px`},children:[(0,S.jsx)(Z,{variant:Dt,tone:At,bold:Mt,italic:Pt,noWrap:It,children:w}),(0,S.jsx)(Z,{variant:`body_short`,tone:`subtle`,children:`EDS v2 semantic tokens adapt automatically between Light and Dark color schemes.`})]});case`banner`:return(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`},children:(0,S.jsxs)(_t,{tone:T,dismissible:Bt,onClose:e=>X(`banner:close`,e.detail),children:[(0,S.jsx)(_t.Message,{children:Ht}),(0,S.jsx)(_t.Actions,{children:(0,S.jsx)(p,{variant:`outlined`,size:`sm`,onFusionClick:()=>X(`banner:action`,{tone:T}),children:`Inspect`})})]})});case`card`:return(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:`420px`},children:(0,S.jsxs)(Ot,{variant:Ut,elevation:Wt,padding:Xt,interactive:Qt,heading:O,subheading:en,onFusionClick:e=>X(`card:fusion-click`,{variant:e.detail?.variant}),children:[(0,S.jsx)(Ot.Content,{children:(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Structured EDS v2 card container supporting semantic surfaces, elevation tokens, and keyboard-accessible interactions.`})}),(0,S.jsxs)(Ot.Actions,{children:[(0,S.jsx)(p,{variant:`outlined`,size:`sm`,children:`Details`}),(0,S.jsx)(p,{variant:`ghost`,size:`sm`,children:`Share`})]})]})});case`badge-chip`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,S.jsx)(se,{tone:A,emphasis:rn,size:on,children:cn}),(0,S.jsx)(re,{variant:un,color:fn,size:mn,value:`North Sea`,removable:gn,style:be?{"--fwc-chip-size":be}:void 0,onFusionRemove:e=>X(`chip:fusion-remove`,e.detail)}),(0,S.jsx)(`div`,{style:{position:`relative`,display:`inline-flex`},children:(0,S.jsx)(ct,{value:`FC`,color:`primary`,size:`medium`,children:(0,S.jsx)(se,{slot:`badge`,circular:!0,color:`success`,icon:`check`,size:`small`})})})]});case`avatar`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,S.jsx)(ct,{value:vn,color:bn,size:Sn,border:j,style:ge?{"--fwc-avatar-size":ge}:void 0,children:Tn&&(0,S.jsx)(se,{slot:`badge`,circular:!0,color:`success`,icon:`person`,size:`small`})}),(0,S.jsx)(Qi,{src:Wo,alt:`Equinor offshore illustration`,style:{width:`220px`,height:`110px`,borderRadius:`6px`,overflow:`hidden`}})]});case`progress`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`24px`,width:`100%`},children:[(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`28px`},children:[(0,S.jsx)(h,{color:M,size:N}),(0,S.jsx)(ie,{color:M,size:N}),(0,S.jsx)(m,{color:M,size:N})]}),(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,width:`100%`,maxWidth:`420px`},children:[(0,S.jsx)(_a,{fluid:!0,inactive:kn}),(0,S.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,alignItems:`center`},children:[(0,S.jsx)(_a,{variant:`circle`,size:`medium`,inactive:kn}),(0,S.jsx)(_a,{variant:`rectangle`,size:`small`,fluid:!0,inactive:kn})]})]})]});case`utilities`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`100%`,maxWidth:`520px`},children:[jn===`horizontal`?(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section A`}),(0,S.jsx)(Rr,{orientation:`horizontal`,spacing:Nn}),(0,S.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section B`})]}):(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,height:`48px`,gap:`12px`},children:[(0,S.jsx)(`span`,{children:`Left`}),(0,S.jsx)(Rr,{orientation:`vertical`,spacing:Nn}),(0,S.jsx)(`span`,{children:`Right`})]}),(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`16px`},children:[(0,S.jsxs)(`div`,{style:{position:`relative`,padding:`12px 20px`,borderRadius:`6px`,border:`1px solid var(--doc-border-default)`,cursor:`pointer`,userSelect:`none`},children:[`Click for Ripple`,(0,S.jsx)(ra,{primary:!0})]}),(0,S.jsx)(Ai,{onIntersect:e=>X(`intersection`,e.detail),children:(0,S.jsx)(`span`,{className:`doc-pill doc-pill--accent`,children:`Observed in viewport`})})]})]});case`list`:return(0,S.jsx)(`div`,{style:{maxWidth:`420px`,border:`1px solid var(--doc-border-subtle)`,borderRadius:`6px`},children:(0,S.jsxs)(Ii,{activatable:lr,multi:sr,onSelected:e=>X(`list:selected`,e.detail),children:[(0,S.jsxs)(Li,{graphic:`icon`,hasMeta:!0,children:[(0,S.jsx)(tt,{slot:`graphic`,name:`home`}),(0,S.jsx)(`span`,{children:`Overview Dashboard`}),(0,S.jsx)(tt,{slot:`meta`,name:`chevron_right`})]}),(0,S.jsxs)(Li,{twoline:!0,graphic:`icon`,children:[(0,S.jsx)(tt,{slot:`graphic`,name:`settings`}),(0,S.jsx)(`span`,{children:`Workspace Policies`}),(0,S.jsx)(`span`,{slot:`secondary`,children:`EDS v2 tokens & permissions`})]}),(0,S.jsx)(Ri,{children:`Enable automatic telemetry`}),(0,S.jsx)(zi,{children:`Norway East cluster`})]})});case`overlays`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`32px`},children:[(0,S.jsxs)(et,{placement:pr,show:dr,onToggle:e=>{let t=e.detail;typeof t?.show==`boolean`&&(fr(t.show),X(`popover:toggle`,t))},children:[(0,S.jsx)(p,{variant:`outlined`,onFusionClick:()=>{let e=!dr;fr(e),X(`popover:click`,{show:e})},children:dr?`Close popover`:`Open popover`}),(0,S.jsxs)(`div`,{slot:`popover`,style:{maxWidth:`240px`,fontSize:`0.84375rem`},children:[(0,S.jsx)(`strong`,{children:`Floating UI Popover`}),(0,S.jsxs)(`p`,{style:{margin:`6px 0 0`,color:`var(--doc-text-secondary)`},children:[`Properly placed in `,(0,S.jsx)(`code`,{children:`slot="popover"`}),` so it stays completely hidden until opened.`]})]})]}),(0,S.jsxs)(`div`,{ref:_r,style:{position:`relative`,display:`inline-block`},children:[(0,S.jsx)(p,{variant:`contained`,icon:`chevron_down`,trailingIcon:!0,onFusionClick:()=>{let e=!hr;I(e),X(`menu:toggle`,{open:e})},children:`Actions menu`}),(0,S.jsxs)(Bi,{open:hr,anchor:gr,onAction:e=>{X(`menu:action`,e.detail),I(!1)},onClosed:()=>I(!1),children:[(0,S.jsx)(Li,{value:`inspect`,children:`Inspect tokens`}),(0,S.jsx)(Li,{value:`export`,children:`Export manifest`}),(0,S.jsx)(Li,{value:`archive`,children:`Archive item`})]})]})]});case`dialog`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,S.jsxs)(p,{variant:`contained`,onFusionClick:()=>{yr(!0),X(`dialog:open`,{size:br})},children:[`Open `,br.toUpperCase(),` dialog`]}),(0,S.jsxs)(Lr,{open:vr,size:br,isDismissable:Sr,closable:Cr,onClose:e=>{yr(!1),X(`dialog:close`,e.detail)},children:[(0,S.jsx)(Lr.Header,{children:(0,S.jsx)(Lr.Title,{children:`Publish delivery plan`})}),(0,S.jsxs)(Lr.CustomContent,{children:[(0,S.jsxs)(`p`,{style:{marginTop:0},children:[(0,S.jsx)(`code`,{children:`<fwc-dialog>`}),` uses the native HTML `,(0,S.jsx)(`code`,{children:`<dialog>`}),` `,`element for top-layer stacking, focus trapping, and EDS v2 Light/Dark styling.`]}),(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,S.jsx)(ui,{label:`Release title`,value:`Fusion Components v0.2`,outlined:!0}),(0,S.jsx)(To,{label:`Summary notes`,value:`Added responsive Dialog and resizable SideSheet components.`,outlined:!0,rows:3})]})]}),(0,S.jsxs)(Lr.Actions,{children:[(0,S.jsx)(p,{variant:`outlined`,onFusionClick:()=>{yr(!1),X(`dialog:action`,{action:`cancel`})},children:`Cancel`}),(0,S.jsx)(p,{variant:`contained`,onFusionClick:()=>{yr(!1),X(`dialog:action`,{action:`publish`})},children:`Publish`})]})]})]});case`side-sheet`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,S.jsx)(p,{variant:`contained`,onFusionClick:()=>{Tr(!0),X(`side-sheet:open`,{minWidth:Pr})},children:`Open SideSheet`}),Br!==null&&(0,S.jsxs)(se,{tone:`info`,emphasis:`subtle`,children:[`Resized: `,Br,`px`]}),(0,S.jsxs)(ga,{isOpen:R,isDismissable:z,modal:kr,minWidth:Pr,enableFullscreen:Ar,animate:Mr,onClose:e=>{Tr(!1),X(`side-sheet:close`,e.detail)},onResize:e=>{Vr(e.detail.width),X(`side-sheet:resize`,e.detail)},children:[(0,S.jsx)(ga.Indicator,{color:Ir}),(0,S.jsx)(ga.Title,{title:`Artifact Inspector`}),(0,S.jsx)(ga.SubTitle,{subTitle:`Drag the left edge handle to resize`}),(0,S.jsx)(ga.Actions,{children:(0,S.jsx)(yi,{icon:`refresh`,size:`small`,color:`neutral`,label:`Refresh`,onFusionClick:()=>X(`side-sheet:action`,{action:`refresh`})})}),(0,S.jsxs)(ga.Content,{children:[(0,S.jsxs)(`p`,{style:{marginTop:0},children:[`Ported from `,(0,S.jsx)(`code`,{children:`@equinor/fusion-react-side-sheet`}),` with native Pointer Events resizing, fullscreen toggle, and EDS v2 Light & Dark surface tokens.`]}),(0,S.jsx)(Rr,{}),(0,S.jsx)(`p`,{children:`Try dragging the double-bar handle along the left edge or toggling fullscreen from the header bar.`})]})]})]});case`context-selector`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`,maxWidth:`420px`},children:[(0,S.jsx)(qt,{resolver:Hr,children:(0,S.jsx)(Jt,{variant:Ur,placeholder:Gr,disabled:Jr,previewItem:Xr,onSelect:e=>{let t=e.detail?.selected?.[0];Zr(t),X(`select`,t?{id:t.id,title:t.title}:{})},onClearContext:e=>{Zr(void 0),X(`ctx-selector-clear`,e.detail)}})}),(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,flexWrap:`wrap`},children:[(0,S.jsx)(se,{tone:Xr?`success`:`neutral`,emphasis:`subtle`,size:`sm`,children:Xr?`Active: ${Xr.title}`:`No context selected`}),!Xr&&(0,S.jsx)(p,{variant:`ghost`,size:`sm`,onFusionClick:()=>{Zr(qo[0]),X(`preset:restore`,{id:qo[0]?.id})},children:`Restore default`})]})]});case`filter`:return(0,S.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`},children:(0,S.jsxs)(Qr,{data:Yo,initialSelection:{status:new Set([`Active`])},children:[(0,S.jsxs)(gi,{showBar:$r,showFilters:ti,showSelection:ri,showSelector:ai,searchPlaceholder:`Search Equinor assets...`,children:[(0,S.jsx)(oi,{filterKey:`status`,title:`Status`,enableAll:ci}),(0,S.jsx)(oi,{filterKey:`discipline`,title:`Discipline`,enableAll:ci}),(0,S.jsx)(oi,{filterKey:`location`,title:`Location`})]}),(0,S.jsx)(Zo,{})]})});case`tabs`:return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsxs)(wo,{variant:di,scrollable:hi,displayLine:pi,panelHeight:vi?`140px`:void 0,onChange:e=>X(`tabs:change`,e.detail),children:[(0,S.jsx)(yo,{tabKey:`overview`,title:`Overview`,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Asset Overview`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Johan Sverdrup Phase 2 operations summary styled with EDS v2 Light & Dark semantic tokens. Use ArrowLeft, ArrowRight, Home, and End keys to navigate tabs.`})]})}),(0,S.jsx)(yo,{tabKey:`telemetry`,title:`Telemetry`,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Live Telemetry`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`14 active sensors streaming at 99.98% uptime across North Sea clusters.`})]})}),(0,S.jsx)(yo,{tabKey:`audit`,title:`Audit Log`,disabled:xi,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Audit Trail`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Latest deployment verified with zero policy warnings.`})]})}),(0,S.jsx)(yo,{tabKey:`settings`,title:`Settings`,right:_i,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Workspace Settings`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Right-aligned tabs separate utility views from primary navigation tabs.`})]})})]})});case`stepper`:return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsxs)(Oa,{initialStepKey:`config`,forceOrder:W,hideNavButtons:Ti,verticalSteps:Di,horizontalTitle:ki,divider:Mi,onChange:(e,t)=>X(`stepper:change`,{stepKey:e,done:t.filter(e=>e.done).map(e=>e.key)}),children:[(0,S.jsx)(ka,{stepKey:`config`,title:`Configure`,description:`Target environment`,done:Pi,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Step 1: Configuration`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Select target environment, region, and EDS v2 token profile before validation.`})]})}),(0,S.jsx)(ka,{stepKey:`validate`,title:`Validate`,description:`Automated checks`,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Step 2: Validation`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Verify contract schemas, accessibility roles, and Light/Dark visual snapshots.`})]})}),(0,S.jsx)(ka,{stepKey:`release`,title:`Release`,description:`Publish package`,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Step 3: Release`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Approve the changeset and publish to the Equinor Fusion Portal CDN.`})]})})]})});case`table`:{let e=[{asset:`Johan Sverdrup`,region:`North Sea`,status:`Operational`,tone:`success`,output:755},{asset:`Troll A`,region:`North Sea`,status:`Operational`,tone:`success`,output:420},{asset:`Snorre B`,region:`Tampen`,status:`Maintenance`,tone:`warning`,output:185},{asset:`Dogger Bank A`,region:`UK Offshore`,status:`Commissioning`,tone:`info`,output:310},{asset:`Northern Lights`,region:`Øygarden`,status:`Operational`,tone:`success`,output:95},{asset:`Hywind Tampen`,region:`Tampen`,status:`Operational`,tone:`success`,output:88}].sort((e,t)=>{let n=J===`ascending`?1:-1;return q===`output`?(e.output-t.output)*n:e[q].localeCompare(t[q])*n}),t=e=>K&&q===e?J:`none`;return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsxs)(Qa,{dense:Hi,striped:Wi,stickyHeader:Ki,bordered:G,caption:ea?`North Sea & Low-Carbon Operational Assets`:``,style:Ki?{maxHeight:`260px`}:void 0,onSort:e=>{let t=e.detail.column;na(t),aa(e.detail.direction),X(`table:sort`,e.detail)},children:[(0,S.jsx)(Qa.Head,{children:(0,S.jsxs)(Qa.Row,{children:[(0,S.jsx)(Qa.HeaderCell,{sortable:K,column:`asset`,sortDirection:t(`asset`),children:`Asset`}),(0,S.jsx)(Qa.HeaderCell,{sortable:K,column:`region`,sortDirection:t(`region`),children:`Region`}),(0,S.jsx)(Qa.HeaderCell,{sortable:K,column:`status`,sortDirection:t(`status`),children:`Status`}),(0,S.jsx)(Qa.HeaderCell,{align:`right`,sortable:K,column:`output`,sortDirection:t(`output`),children:`Output (kboe/d)`})]})}),(0,S.jsx)(Qa.Body,{children:e.map(e=>(0,S.jsxs)(Qa.Row,{interactive:!0,selected:oa===e.asset,onClick:()=>{sa(e.asset),X(`table:row-select`,{asset:e.asset})},children:[(0,S.jsx)(Qa.Cell,{children:e.asset}),(0,S.jsx)(Qa.Cell,{children:e.region}),(0,S.jsx)(Qa.Cell,{children:(0,S.jsx)(se,{tone:e.tone,size:`sm`,children:e.status})}),(0,S.jsx)(Qa.Cell,{align:`right`,numeric:!0,children:e.output.toLocaleString(`en-US`)})]},e.asset))})]})})}case`layout-page`:return(0,S.jsx)(`div`,{style:{height:`280px`,border:`1px solid var(--doc-border-default)`,borderRadius:`6px`,overflow:`hidden`},children:(0,S.jsxs)(Fi,{sidebar:ca,children:[(0,S.jsxs)(`div`,{slot:`sidebar`,style:{width:`180px`,padding:`14px`,borderRight:`1px solid var(--doc-border-subtle)`,backgroundColor:`var(--doc-bg-subtle)`,fontSize:`0.84375rem`},children:[(0,S.jsx)(`strong`,{children:`Sidebar`}),(0,S.jsx)(`p`,{style:{margin:`8px 0 0`,color:`var(--doc-text-secondary)`},children:`Collapsible navigation column.`})]}),(0,S.jsx)(`div`,{slot:`content`,style:{height:`100%`},children:(0,S.jsxs)(Ji,{children:[(0,S.jsxs)(Yi,{slot:`header`,children:[(0,S.jsx)(`span`,{slot:`breadcrumbs`,style:{fontSize:`0.75rem`},children:`Johan Sverdrup / Phase 2`}),(0,S.jsx)(`strong`,{slot:`title`,children:`Asset Telemetry`})]}),(0,S.jsxs)(`div`,{slot:`main`,style:{padding:`16px`,fontSize:`0.875rem`},children:[`Scrollable main region inside `,(0,S.jsx)(`code`,{children:`<fwc-page>`}),`.`]}),(0,S.jsx)(`div`,{slot:`footer`,style:{padding:`8px 16px`,borderTop:`1px solid var(--doc-border-subtle)`,fontSize:`0.78125rem`,color:`var(--doc-text-muted)`},children:`Footer status bar`})]})})]})});case`dates`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,fontSize:`0.9375rem`},children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`strong`,{children:`DateTime:`}),` `,(0,S.jsx)(Er,{date:`2026-12-03T09:30:00Z`})]}),(0,S.jsxs)(`div`,{children:[(0,S.jsxs)(`strong`,{children:[`DateRange (`,la,`):`]}),` `,(0,S.jsx)(Dr,{from:`2026-01-15`,to:`2026-12-03`,variant:la})]})]});case`tooltip`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`24px`,padding:`32px 16px`},children:[(0,S.jsx)(No,{content:$n,placement:tr,enterDelay:rr,disabled:ar,onToggle:e=>X(`tooltip:toggle`,e.detail),children:(0,S.jsx)(p,{variant:`outlined`,icon:`info_circle`,children:`Hover or focus me`})}),(0,S.jsx)(No,{title:`Keyboard shortcut: Cmd+K (uses title fallback without native OS tooltip)`,placement:`bottom`,enterDelay:0,disabled:ar,onToggle:e=>X(`tooltip:toggle`,e.detail),children:(0,S.jsx)(yi,{icon:`settings`,label:`Settings`,rounded:!0})})]});case`empty-state`:return(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:`520px`,margin:`0 auto`},children:(0,S.jsxs)(Kr,{heading:Fn,description:Ln,icon:F||void 0,variant:zn,compact:Vn,children:[(0,S.jsx)(p,{slot:`actions`,variant:`outlined`,onFusionClick:()=>X(`empty-state:reset`,{variant:zn}),children:`Reset filters`}),(0,S.jsx)(p,{slot:`actions`,variant:`contained`,onFusionClick:()=>X(`empty-state:create`,{variant:zn}),children:`Create asset`})]})});case`image-compare`:return(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`,margin:`0 auto`},children:(0,S.jsx)(wi,{beforeSrc:Go,afterSrc:Ko,beforeAlt:`Baseline EDS v1 telemetry panel`,afterAlt:`Updated EDS v2 dark telemetry panel`,beforeLabel:Gn,afterLabel:qn,position:Un,checkerboard:Yn,disabled:Zn,onChange:e=>{let t=e.detail?.position;typeof t==`number`&&(Wn(t),X(`image-compare:change`,{position:t}))}})})}},wa=()=>{switch(e){case`button`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`btn-label`,children:`Label`}),(0,S.jsx)(`input`,{id:`btn-label`,className:`doc-knob__input`,value:Se,onChange:e=>Ce(e.target.value)})]}),(0,S.jsx)($,{label:`Variant`,value:we,options:[`contained`,`outlined`,`ghost`],onChange:e=>Te(e)}),(0,S.jsx)($,{label:`Color`,value:Ee,options:[`primary`,`secondary`,`danger`],onChange:De}),(0,S.jsx)($,{label:`Size`,value:Oe,options:[`sm`,`md`,`lg`],onChange:ke}),(0,S.jsx)(Q,{label:`Dense`,checked:g,onChange:Ae}),(0,S.jsx)(Q,{label:`Icon`,checked:Ne,onChange:Pe}),(0,S.jsx)(Q,{label:`Trailing icon`,checked:Fe,onChange:Ie}),(0,S.jsx)(Q,{label:`Disabled`,checked:je,onChange:Me})]});case`icon-button`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-color`,children:`Color`}),(0,S.jsx)(`select`,{id:`ib-color`,className:`doc-knob__select`,value:Le,onChange:e=>Re(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-size`,children:`Size`}),(0,S.jsx)(`select`,{id:`ib-size`,className:`doc-knob__select`,value:ze,onChange:e=>Be(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Rounded`,checked:Ve,onChange:He}),(0,S.jsx)(Q,{label:`Toggle on`,checked:Ge,onChange:Ke}),(0,S.jsx)(Q,{label:`Disabled`,checked:Ue,onChange:We})]});case`selection-controls`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Checkbox checked`,checked:qe,onChange:Je}),(0,S.jsx)(Q,{label:`Indeterminate`,checked:Ye,onChange:Xe}),(0,S.jsx)(Q,{label:`Switch selected`,checked:Ze,onChange:_}),(0,S.jsx)(Q,{label:`Disabled`,checked:v,onChange:ot})]});case`text-inputs`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ti-label`,children:`Label`}),(0,S.jsx)(`input`,{id:`ti-label`,className:`doc-knob__input`,value:y,onChange:e=>st(e.target.value)})]}),(0,S.jsx)(Q,{label:`Outlined`,checked:dt,onChange:ft}),(0,S.jsx)(Q,{label:`Error state`,checked:x,onChange:pt}),(0,S.jsx)(Q,{label:`Char counter`,checked:mt,onChange:ht}),(0,S.jsx)($,{label:`TextArea rows`,value:String(yt),options:[`2`,`3`,`5`],onChange:e=>bt(Number(e))})]});case`select`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Outlined`,checked:xt,onChange:C}),(0,S.jsx)(Q,{label:`Disabled`,checked:St,onChange:Ct}),(0,S.jsx)($,{label:`Dropdown icon`,value:wt,options:[`search`,`list`],onChange:Tt})]});case`typography`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-text`,children:`Text`}),(0,S.jsx)(`input`,{id:`typo-text`,className:`doc-knob__input`,value:w,onChange:e=>Rt(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-variant`,children:`Variant`}),(0,S.jsx)(`select`,{id:`typo-variant`,className:`doc-knob__select`,value:Dt,onChange:e=>{kt(e.target.value)},children:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`ingress`,`body_short`,`body_long`,`caption`,`overline`,`meta`,`body_short_bold`,`body_short_italic`,`body_short_link`,`body_long_bold`,`body_long_italic`,`body_long_link`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-tone`,children:`Tone / Color`}),(0,S.jsx)(`select`,{id:`typo-tone`,className:`doc-knob__select`,value:At,onChange:e=>{jt(e.target.value)},children:[`default`,`strong`,`subtle`,`primary`,`accent`,`danger`,`warning`,`success`,`disabled`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Bold`,checked:Mt,onChange:Nt}),(0,S.jsx)(Q,{label:`Italic`,checked:Pt,onChange:Ft}),(0,S.jsx)(Q,{label:`No wrap`,checked:It,onChange:Lt})]});case`banner`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-msg`,children:`Message`}),(0,S.jsx)(`input`,{id:`banner-msg`,className:`doc-knob__input`,value:Ht,onChange:e=>E(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-tone`,children:`Tone`}),(0,S.jsx)(`select`,{id:`banner-tone`,className:`doc-knob__select`,value:T,onChange:e=>{zt(e.target.value)},children:[`info`,`warning`,`danger`,`success`,`neutral`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Dismissible`,checked:Bt,onChange:Vt})]});case`card`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-heading`,children:`Heading`}),(0,S.jsx)(`input`,{id:`card-heading`,className:`doc-knob__input`,value:O,onChange:e=>k(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-sub`,children:`Subheading`}),(0,S.jsx)(`input`,{id:`card-sub`,className:`doc-knob__input`,value:en,onChange:e=>tn(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-variant`,children:`Variant`}),(0,S.jsx)(`select`,{id:`card-variant`,className:`doc-knob__select`,value:Ut,onChange:e=>{D(e.target.value)},children:[`default`,`info`,`warning`,`danger`,`success`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)($,{label:`Elevation`,value:Wt,options:[`none`,`raised`,`overlay`],onChange:Yt}),(0,S.jsx)($,{label:`Padding`,value:Xt,options:[`none`,`sm`,`md`,`lg`],onChange:Zt}),(0,S.jsx)(Q,{label:`Interactive`,checked:Qt,onChange:$t})]});case`badge-chip`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-txt`,children:`Badge text`}),(0,S.jsx)(`input`,{id:`bg-txt`,className:`doc-knob__input`,value:cn,onChange:e=>ln(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-tone`,children:`Badge tone`}),(0,S.jsx)(`select`,{id:`bg-tone`,className:`doc-knob__select`,value:A,onChange:e=>nn(e.target.value),children:[`neutral`,`accent`,`info`,`success`,`warning`,`danger`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)($,{label:`Badge emphasis`,value:rn,options:[`subtle`,`strong`],onChange:an}),(0,S.jsx)($,{label:`Chip variant`,value:un,options:[`filled`,`outlined`],onChange:dn}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ch-col`,children:`Chip color`}),(0,S.jsx)(`select`,{id:`ch-col`,className:`doc-knob__select`,value:fn,onChange:e=>pn(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)($,{label:`Chip size`,value:mn,options:[`small`,`medium`,`large`],onChange:hn}),(0,S.jsx)(Q,{label:`Chip removable`,checked:gn,onChange:_n})]});case`avatar`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-val`,children:`Initials`}),(0,S.jsx)(`input`,{id:`av-val`,className:`doc-knob__input`,value:vn,onChange:e=>yn(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-col`,children:`Color`}),(0,S.jsx)(`select`,{id:`av-col`,className:`doc-knob__select`,value:bn,onChange:e=>xn(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)($,{label:`Size`,value:Sn,options:[`x-small`,`small`,`medium`,`large`],onChange:Cn}),(0,S.jsx)(Q,{label:`Border ring`,checked:j,onChange:wn}),(0,S.jsx)(Q,{label:`Corner badge`,checked:Tn,onChange:En})]});case`progress`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-col`,children:`Color`}),(0,S.jsx)(`select`,{id:`pr-col`,className:`doc-knob__select`,value:M,onChange:e=>Dn(e.target.value),children:[`primary`,`neutral`,`success`,`warning`,`danger`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-sz`,children:`Size`}),(0,S.jsx)(`select`,{id:`pr-sz`,className:`doc-knob__select`,value:N,onChange:e=>On(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Skeleton inactive`,checked:kn,onChange:An})]});case`utilities`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)($,{label:`Orientation`,value:jn,options:[`horizontal`,`vertical`],onChange:Mn}),(0,S.jsx)($,{label:`Spacing`,value:Nn,options:[`small`,`medium`,`large`],onChange:Pn})]});case`list`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Activatable`,checked:lr,onChange:ur}),(0,S.jsx)(Q,{label:`Multi-select`,checked:sr,onChange:cr})]});case`overlays`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Popover open`,checked:dr,onChange:fr}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pop-pl`,children:`Placement`}),(0,S.jsx)(`select`,{id:`pop-pl`,className:`doc-knob__select`,value:pr,onChange:e=>mr(e.target.value),children:[`top`,`bottom`,`bottom-start`,`left`,`right`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Menu open`,checked:hr,onChange:I})]});case`dialog`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Open`,checked:vr,onChange:yr}),(0,S.jsx)($,{label:`Size`,value:br,options:[`sm`,`md`,`lg`,`full`],onChange:xr}),(0,S.jsx)(Q,{label:`Dismissible (Escape/backdrop)`,checked:Sr,onChange:L}),(0,S.jsx)(Q,{label:`Show close button`,checked:Cr,onChange:wr})]});case`side-sheet`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Open`,checked:R,onChange:Tr}),(0,S.jsx)(Q,{label:`Dismissible (Escape/scrim)`,checked:z,onChange:Or}),(0,S.jsx)(Q,{label:`Modal scrim`,checked:kr,onChange:B}),(0,S.jsx)(Q,{label:`Enable fullscreen`,checked:Ar,onChange:jr}),(0,S.jsx)(Q,{label:`Animate`,checked:Mr,onChange:Nr}),(0,S.jsx)($,{label:`Min width`,value:String(Pr),options:[`360`,`480`,`640`],onChange:e=>Fr(Number(e))}),(0,S.jsx)($,{label:`Indicator`,value:Ir,options:[`#007079`,`#243746`,`#eb0000`],onChange:zr})]});case`context-selector`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)($,{label:`Variant`,value:Ur,options:[`header`,`page`,`page-outlined`],onChange:Wr}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ctx-placeholder`,children:`Placeholder`}),(0,S.jsx)(`input`,{id:`ctx-placeholder`,className:`doc-knob__input`,value:Gr,onChange:e=>qr(e.target.value)})]}),(0,S.jsx)(Q,{label:`Disabled`,checked:Jr,onChange:Yr})]});case`filter`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Show toolbar`,checked:$r,onChange:ei}),(0,S.jsx)(Q,{label:`Show facet panel`,checked:ti,onChange:ni}),(0,S.jsx)(Q,{label:`Show selection chips`,checked:ri,onChange:ii}),(0,S.jsx)(Q,{label:`Facet selector popover`,checked:ai,onChange:si}),(0,S.jsx)(Q,{label:`Enable "Select all"`,checked:ci,onChange:li})]});case`tabs`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)($,{label:`Variant`,value:di,options:[`default`,`fullWidth`,`minWidth`],onChange:fi}),(0,S.jsx)(Q,{label:`Display line`,checked:pi,onChange:mi}),(0,S.jsx)(Q,{label:`Scrollable`,checked:hi,onChange:V}),(0,S.jsx)(Q,{label:`Right-aligned tab`,checked:_i,onChange:H}),(0,S.jsx)(Q,{label:`Fixed panel height`,checked:vi,onChange:U}),(0,S.jsx)(Q,{label:`Disable 3rd tab`,checked:xi,onChange:Si})]});case`stepper`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Force order`,checked:W,onChange:Ci}),(0,S.jsx)(Q,{label:`Vertical steps`,checked:Di,onChange:Oi}),(0,S.jsx)(Q,{label:`Horizontal title`,checked:ki,onChange:ji}),(0,S.jsx)(Q,{label:`Divider`,checked:Mi,onChange:Ni}),(0,S.jsx)(Q,{label:`Hide nav buttons`,checked:Ti,onChange:Ei}),(0,S.jsx)(Q,{label:`Mark step 1 done`,checked:Pi,onChange:Vi})]});case`table`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Dense`,checked:Hi,onChange:Ui}),(0,S.jsx)(Q,{label:`Striped`,checked:Wi,onChange:Gi}),(0,S.jsx)(Q,{label:`Sticky header`,checked:Ki,onChange:qi}),(0,S.jsx)(Q,{label:`Bordered`,checked:G,onChange:Xi}),(0,S.jsx)(Q,{label:`Sortable`,checked:K,onChange:Zi}),(0,S.jsx)(Q,{label:`Caption`,checked:ea,onChange:ta})]});case`layout-page`:return(0,S.jsx)(Q,{label:`Show sidebar`,checked:ca,onChange:Y});case`dates`:return(0,S.jsx)($,{label:`Range variant`,value:la,options:[`datetime`,`distance`,`relative`],onChange:ua});case`tooltip`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tt-content`,children:`Content`}),(0,S.jsx)(`input`,{id:`tt-content`,className:`doc-knob__input`,value:$n,onChange:e=>er(e.target.value)})]}),(0,S.jsx)($,{label:`Placement`,value:tr,options:[`top`,`bottom`,`left`,`right`],onChange:nr}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tt-delay`,children:[`Enter delay (`,rr,` ms)`]}),(0,S.jsx)(`input`,{id:`tt-delay`,type:`range`,min:0,max:600,step:50,value:rr,onChange:e=>ir(Number(e.target.value))})]}),(0,S.jsx)(Q,{label:`Disabled`,checked:ar,onChange:or})]});case`empty-state`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-heading`,children:`Heading`}),(0,S.jsx)(`input`,{id:`es-heading`,className:`doc-knob__input`,value:Fn,onChange:e=>In(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-desc`,children:`Description`}),(0,S.jsx)(`input`,{id:`es-desc`,className:`doc-knob__input`,value:Ln,onChange:e=>P(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-icon`,children:`Icon`}),(0,S.jsxs)(`select`,{id:`es-icon`,className:`doc-knob__select`,value:F,onChange:e=>Rn(e.target.value),children:[(0,S.jsx)(`option`,{value:`search`,children:`search`}),(0,S.jsx)(`option`,{value:`info_circle`,children:`info_circle`}),(0,S.jsx)(`option`,{value:`warning_outlined`,children:`warning_outlined`}),(0,S.jsx)(`option`,{value:`error_outlined`,children:`error_outlined`}),(0,S.jsx)(`option`,{value:``,children:`(variant default / none)`})]})]}),(0,S.jsx)($,{label:`Variant`,value:zn,options:[`neutral`,`info`,`warning`,`danger`],onChange:Bn}),(0,S.jsx)(Q,{label:`Compact`,checked:Vn,onChange:Hn})]});case`image-compare`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`ic-pos`,children:[`Position (`,Math.round(Un),`%)`]}),(0,S.jsx)(`input`,{id:`ic-pos`,type:`range`,min:0,max:100,step:1,value:Un,onChange:e=>Wn(Number(e.target.value))})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ic-before`,children:`Before label`}),(0,S.jsx)(`input`,{id:`ic-before`,className:`doc-knob__input`,value:Gn,onChange:e=>Kn(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ic-after`,children:`After label`}),(0,S.jsx)(`input`,{id:`ic-after`,className:`doc-knob__input`,value:qn,onChange:e=>Jn(e.target.value)})]}),(0,S.jsx)(Q,{label:`Checkerboard`,checked:Yn,onChange:Xn}),(0,S.jsx)(Q,{label:`Disabled`,checked:Zn,onChange:Qn})]})}},Ta=[`doc-stage__canvas`,t.tallStage?`doc-stage__canvas--tall`:``,t.stretchStage?`doc-stage__canvas--stretch`:``,n===`canvas`?`doc-stage__canvas--canvas`:``,n===`grid`?`doc-stage__canvas--grid`:``].filter(Boolean).join(` `);return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,S.jsxs)(`div`,{className:`doc-workbench`,children:[(0,S.jsxs)(`div`,{className:`doc-workbench__top`,children:[(0,S.jsxs)(`div`,{className:`doc-stage`,children:[(0,S.jsxs)(`div`,{className:`doc-stage__toolbar`,children:[(0,S.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Stage background`,children:[`surface`,`canvas`,`grid`].map(e=>(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":n===e,onClick:()=>r(e),children:e},e))}),(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,S.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Local stage theme`,children:[`inherit`,`light`,`dark`].map(e=>(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":i===e,onClick:()=>a(e),children:e},e))}),(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:async()=>{await nt(window.location.href)&&(d(!0),setTimeout(()=>d(!1),1500))},title:`Copy shareable URL with current workbench state`,children:u?`Link copied ✓`:`Share`})]})]}),va.length>0&&(0,S.jsxs)(`div`,{className:`doc-presets`,children:[(0,S.jsx)(`span`,{className:`doc-presets__label`,children:`Presets`}),va.map(e=>(0,S.jsx)(`button`,{type:`button`,className:`doc-preset-chip`,"aria-pressed":c===e.id,onClick:()=>{fa(),l(e.id),e.apply()},children:e.label},e.id))]}),(0,S.jsx)(`div`,{className:Ta,"data-color-scheme":i===`inherit`?void 0:i,style:{...i===`dark`?{backgroundColor:`#12181d`,color:`#f2f7fa`}:i===`light`?{backgroundColor:`#ffffff`,color:`#1d1d1d`}:{},...ya},children:Ca()})]}),(0,S.jsxs)(`div`,{className:`doc-inspector`,children:[(0,S.jsxs)(`div`,{className:`doc-inspector__head`,children:[(0,S.jsxs)(`div`,{className:`doc-segmented`,role:`tablist`,"aria-label":`Inspector tabs`,children:[(0,S.jsx)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`props`,onClick:()=>s(`props`),children:`Props`}),(0,S.jsxs)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`tokens`,onClick:()=>s(`tokens`),children:[`CSS Tokens`,ba?` •`:``]})]}),(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:o===`tokens`?da:pa,title:`Reset`,children:`Reset`})]}),(0,S.jsx)(`div`,{className:`doc-inspector__body`,children:o===`props`?wa():(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tok-accent`,style:{flexDirection:`column`,alignItems:`flex-start`,gap:`3px`},children:[(0,S.jsx)(`span`,{children:`Accent emphasis`}),(0,S.jsx)(`code`,{style:{fontSize:`0.68rem`,color:`var(--doc-text-muted)`},children:`--eds-color-bg-accent-fill-emphasis-default`})]}),(0,S.jsxs)(`select`,{id:`tok-accent`,className:`doc-knob__select`,value:ce,onChange:e=>le(e.target.value),children:[(0,S.jsx)(`option`,{value:``,children:`EDS Default (#206f77)`}),(0,S.jsx)(`option`,{value:`#243746`,children:`Equinor Slate (#243746)`}),(0,S.jsx)(`option`,{value:`#0084c4`,children:`Info Blue (#0084c4)`}),(0,S.jsx)(`option`,{value:`#207720`,children:`Success Green (#207720)`}),(0,S.jsx)(`option`,{value:`#bc002a`,children:`Danger Crimson (#bc002a)`})]})]}),(0,S.jsx)($,{label:`Border radius (--eds-spacing-border-radius-rounded)`,value:ue||`4px`,options:[`0px`,`4px`,`12px`,`9999px`],onChange:e=>de(e===`4px`?``:e)}),e===`progress`&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-star`,children:(0,S.jsx)(`span`,{children:`--fwc-star-progress-color`})}),(0,S.jsx)(`input`,{id:`tok-star`,type:`color`,className:`doc-knob__input`,value:fe||`#ff1243`,onChange:e=>pe(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-skel`,children:(0,S.jsx)(`span`,{children:`--fwc-skeleton-fill-color`})}),(0,S.jsx)(`input`,{id:`tok-skel`,type:`color`,className:`doc-knob__input`,value:me||`#eaeaea`,onChange:e=>he(e.target.value)})]})]}),e===`avatar`&&(0,S.jsx)($,{label:`--fwc-avatar-size`,value:ge||`3.5rem`,options:[`2rem`,`3.5rem`,`5rem`],onChange:e=>_e(e===`3.5rem`?``:e)}),e===`selection-controls`&&(0,S.jsx)($,{label:`--fwc-checkbox-size`,value:ve||`18px`,options:[`14px`,`18px`,`26px`],onChange:e=>ye(e===`18px`?``:e)}),e===`badge-chip`&&(0,S.jsx)($,{label:`--fwc-chip-size`,value:be||`1.75rem`,options:[`1.25rem`,`1.75rem`,`2.5rem`],onChange:e=>xe(e===`1.75rem`?``:e)}),(0,S.jsx)(`p`,{style:{margin:0,fontSize:`0.75rem`,color:`var(--doc-text-muted)`},children:`Overrides cascade directly into Shadow DOM via CSS custom properties.`})]})})]})]}),(0,S.jsx)(it,{tabs:Sa})]}),(0,S.jsx)(at,{events:f,onClear:()=>ee([])}),(0,S.jsx)(`div`,{id:`api`,children:(0,S.jsx)(rt,{api:t.api})})]})}export{Qo as ComponentWorkbench};