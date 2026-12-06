import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Dp as n,Fp as r,Lp as i,Np as a,Op as o,a as s,ba as c,kp as l,r as u,xa as d}from"./fusion-icon.CHFsTmc7.js";import{t as f}from"./create-component.WATJux6N.js";import{t as ee}from"./react.CV8pkG9t.js";import{a as te,c as p,i as ne,l as re,n as m,o as ie,r as ae,s as oe,t as se,u as ce}from"./switch.CdSlM1YY.js";import{t as le}from"./jsx-runtime.DeJmsdMv.js";import{c as ue,f as de,i as fe,l as pe,m as me,o as he,p as ge,s as _e,t as ve,u as ye}from"./element.css.DqO072zh.js";import{a as be,c as xe,d as Se,i as Ce,l as we,n as Te,o as Ee,r as De,s as Oe,t as ke,u as Ae}from"./textinput.Dd5REcf0.js";import{E as h,S as je,_ as Me,b as Ne,c as Pe,d as Fe,f as Ie,g as Le,h as Re,i as ze,l as Be,m as Ve,n as He,o as Ue,p as We,r as Ge,s as Ke,t as qe,u as Je,v as Ye,x as Xe,y as Ze}from"./fusion-textinput.tDL_Zm1N.js";import{n as Qe,o as g,r as $e,t as et}from"./unsafe-html.mffBDy01.js";import{t as tt}from"./popover.AC1vuuL-.js";import{t as nt}from"./icon.BwBFI5rV.js";import{t as rt}from"./clipboard.TX1oMr84.js";import{t as it}from"./ApiReference.BVOUGT1g.js";import{CodeTabs as at}from"./CodeTabs.Brny4HHg.js";import{t as ot}from"./EventLogStrip.B4x8EyIk.js";var _=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},st=`fwc-avatar`,v=class extends l{constructor(){super(...arguments),this.alt=``,this.value=``,this.size=`medium`,this.color=`primary`,this.clickable=!1,this.border=!1,this.elevated=!1,this.disabled=!1,this.imageFailed=!1}static{this.styles=i`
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
    `}};_([o({type:String})],v.prototype,`src`,void 0),_([o({type:String})],v.prototype,`alt`,void 0),_([o({type:String})],v.prototype,`value`,void 0),_([o({type:String,reflect:!0})],v.prototype,`size`,void 0),_([o({type:String,reflect:!0})],v.prototype,`color`,void 0),_([o({type:Boolean,reflect:!0})],v.prototype,`clickable`,void 0),_([o({type:Boolean,reflect:!0})],v.prototype,`border`,void 0),_([o({type:Boolean,reflect:!0})],v.prototype,`elevated`,void 0),_([o({type:Boolean,reflect:!0})],v.prototype,`disabled`,void 0),_([n()],v.prototype,`imageFailed`,void 0);function ct(){typeof customElements<`u`&&!customElements.get(`fwc-avatar`)&&customElements.define(st,v)}ct();var y=e(ee(),1),lt=f({tagName:st,elementClass:v,react:y,events:{onFusionClick:`fusion-click`}}),ut=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},dt=`fwc-banner`,ft={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`,success:`check_circle_outlined`,neutral:`info_circle`};function pt(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var b=class extends l{constructor(){super(...arguments),this.dismissible=!1,this.closeLabel=`Dismiss`}static{this.styles=i`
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
  `}get effectiveTone(){return this.tone??this.variant??`info`}handleActionsSlotChange(){this.requestUpdate()}handleDismiss(){let e={tone:this.effectiveTone};this.dispatchEvent(new CustomEvent(`close`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.effectiveTone,n=this.icon??ft[e],r=e===`danger`||e===`warning`,i=e===`danger`?`assertive`:`polite`,o=pt(this,`actions`);return a`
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
    `}};ut([o({type:String,reflect:!0})],b.prototype,`tone`,void 0),ut([o({type:String,reflect:!0})],b.prototype,`variant`,void 0),ut([o({type:String,reflect:!0})],b.prototype,`icon`,void 0),ut([o({type:String})],b.prototype,`message`,void 0),ut([o({type:Boolean,reflect:!0})],b.prototype,`dismissible`,void 0),ut([o({type:String,attribute:`close-label`})],b.prototype,`closeLabel`,void 0);function mt(){u(),pe(),typeof customElements<`u`&&!customElements.get(`fwc-banner`)&&customElements.define(dt,b)}mt();var x=le();function ht({variant:e,children:t,...n}){return(0,x.jsx)(`span`,{slot:`icon`,"data-variant":e,...n,children:t})}function gt({children:e,...t}){return(0,x.jsx)(`span`,{...t,children:e})}function _t({children:e,...t}){return(0,x.jsx)(`div`,{slot:`actions`,...t,children:e})}var vt=Object.assign(f({tagName:dt,elementClass:b,react:y,events:{onClose:`close`,onFusionClose:`fusion-close`}}),{Icon:ht,Message:gt,Actions:_t}),yt=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},bt=`fwc-card`;function xt(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function St(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var S=class extends l{constructor(){super(...arguments),this.variant=`default`,this.elevation=`none`,this.padding=`md`,this.interactive=!1,this.clickable=!1}static{this.styles=i`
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
  `}get isInteractive(){return this.interactive||this.clickable}handleSlotChange(){this.requestUpdate()}emitClick(e){if(!this.isInteractive)return;let t={variant:this.variant,originalEvent:e};this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:t,bubbles:!0,composed:!0}))}handleClick(e){this.emitClick(e)}handleKeyDown(e){this.isInteractive&&e.target===e.currentTarget&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.emitClick(e))}render(){let e=xt(this,`media`),n=xt(this,`header`),r=St(this),i=xt(this,`actions`),o=n||!!this.heading||!!this.subheading,s=this.isInteractive;return a`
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
    `}};yt([o({type:String,reflect:!0})],S.prototype,`variant`,void 0),yt([o({type:String,reflect:!0})],S.prototype,`elevation`,void 0),yt([o({type:String,reflect:!0})],S.prototype,`padding`,void 0),yt([o({type:Boolean,reflect:!0})],S.prototype,`interactive`,void 0),yt([o({type:Boolean,reflect:!0})],S.prototype,`clickable`,void 0),yt([o({type:String})],S.prototype,`heading`,void 0),yt([o({type:String})],S.prototype,`subheading`,void 0);function Ct(){typeof customElements<`u`&&!customElements.get(`fwc-card`)&&customElements.define(bt,S)}Ct();function wt({children:e,...t}){return(0,x.jsx)(`div`,{slot:`header`,...t,children:e})}function Tt({children:e,style:t,...n}){return(0,x.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-4xs, 0.125rem)`,minWidth:0,...t},...n,children:e})}function Et({children:e,...t}){return(0,x.jsx)(`div`,{...t,children:e})}function Dt({children:e,...t}){return(0,x.jsx)(`div`,{slot:`actions`,...t,children:e})}function Ot({children:e,...t}){return(0,x.jsx)(`div`,{slot:`media`,...t,children:e})}var kt=Object.assign(f({tagName:bt,elementClass:S,react:y,events:{onFusionClick:`fusion-click`}}),{Header:wt,HeaderTitle:Tt,Content:Et,Actions:Dt,Media:Ot}),At=class extends et{};At.directiveName=`unsafeSVG`,At.resultType=2;var jt=$e(At),Mt=class e extends CustomEvent{static{this.eventName=`select`}constructor(t){super(e.eventName,t)}},Nt=`fusion-searchable-dropdown-connect`,Pt=class e extends CustomEvent{static{this.eventName=Nt}constructor(t){super(e.eventName,t)}},Ft=class{#e;#t;#n;#r;constructor(e){this._isOpen=!1,this.#n=``,this.#r=[],this.updateResolver=e=>{this.resolver=e,e?.initialResult&&(this.#r=e.initialResult),e?.closeHandler&&(this.#e=e.closeHandler),e&&this.task.run([this.#n]),this.#t.requestUpdate()},this._handleGlobalClick=e=>{(e.composedPath?.()??[]).includes(this.#t)||e.target&&e.target!==this.#t&&(this.isOpen=!1)},this._handleGlobalKeyUp=e=>{e.key===`Escape`?this.#t.textInputElement&&(this.isOpen=!1):e.key===`Tab`&&document.activeElement?.id!==this.#t.id&&(this.isOpen=!1)},this.closeClick=e=>{if(e.type===`keydown`){let t=e;if(t.key!==`Enter`&&t.key!==`Space`&&t.key!==` `)return;this.#t.trailingIconElement?.blur()}this.#t.textInputElement?.blur(),this.#t.selectedItems.clear(),this.setHostValue(),this.#n=``,this.isOpen=!1,this.#e&&this.#e(e);let t=new CustomEvent(`dropdownClosed`,{detail:{date:Date.now()},bubbles:!0,composed:!0});this.#t.dispatchEvent(t)},this.#t=e,this.#t.addController(this),this.handleSelect=this.handleSelect.bind(this),this.handleKeyup=this.handleKeyup.bind(this),this.task=new ye(this.#t,async([e])=>{if(!this.resolver?.searchQuery)return[];let t;return e?(t=await this.resolver.searchQuery(e),t.length||(t=[{id:`no-result`,title:this.#t.noContentText,isDisabled:!0}])):t=this.#r.length?this.#r:[{id:`initial`,title:this.#t.initialText,isDisabled:!0}],this.result=t,t},()=>[this.#n])}hostConnected(){requestAnimationFrame(()=>{this.#t.textInputElement&&this.#t.autofocus&&this.#t.textInputElement.focus()});let e=new Pt({detail:{disconnectedCallback:e=>{this.disconnectProvider=e},updateResolver:this.updateResolver},bubbles:!0,composed:!0,cancelable:!1});this.#t.dispatchEvent(e),document.body.addEventListener(`click`,this._handleGlobalClick)}hostDisconnected(){this.disconnectProvider&&this.disconnectProvider(),this.timer&&clearTimeout(this.timer),document.body.removeEventListener(`click`,this._handleGlobalClick),document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp)}updateSelectedByProp(){let{selectedId:e}=this.#t;if(this.#t.selectedItems.clear(),e){let t=this.flatResult.find(t=>t.id===e);t&&this.#t.selectedItems.add(t.id)}this.setHostValue()}setHostValue(){this.#t.value=this.allSelectedItems.map(e=>e.title).join(`, `)}get allSelectedItems(){return this.flatResult.filter(e=>this.#t.selectedItems.has(e.id))}get flatResult(){return this.result?this.result.reduce((e,t)=>t.type===`divider`?e:t.type===`section`&&t.children?(e.push(...t.children),e):(e.push(t),e),[]):[]}handleSelect(e){if(e.stopPropagation(),e.explicitOriginalTarget&&e.explicitOriginalTarget.type===`checkbox`)return;let t=this.flatResult;if(!t.length)return;let n=t[e.detail.index];if(!n?.id)return;let{id:r}=n;this.#t.selectedItems.has(r)?this.#t.selectedItems.delete(r):(this.#t.multiple||this.#t.selectedItems.clear(),this.#t.selectedItems.add(r)),this.setHostValue(),this.#t.multiple||(this.isOpen=!1),this.#t.dispatchEvent(new Mt({detail:{selected:this.allSelectedItems},bubbles:!0,composed:!0}))}set isOpen(e){this._isOpen=e,this.#t.selectedItems.size&&this.task.run(),this._isOpen?document.body.addEventListener(`keyup`,this._handleGlobalKeyUp):(document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp),this.#t.textInputElement?.blur()),this.#t.requestUpdate()}get isOpen(){return this._isOpen}handleKeyup(e){let t=e.target;if(e.key===`ArrowDown`||e.key===`Enter`){this._isOpen&&this.result?.length&&this.#t.listElement?.focusItemAtIndex(0);return}this.timer&&clearTimeout(this.timer);let n=(t?.value??``).trim().toLowerCase();this.timer=setTimeout(()=>{this.#n=n,this.#t.requestUpdate()},250)}search(e){return this.#n=e.trim().toLowerCase(),this.task.run([this.#n])}},It=`fwc-searchable-dropdown-provider`,Lt=class extends l{#e;#t;get resolver(){return this.#e}set resolver(e){this.#e=e,this.connectResolver(e)}constructor(){super(),this.#t=new Set,this.handleConnect=e=>{e.stopPropagation();let{updateResolver:t,disconnectedCallback:n}=e.detail;this.#t.add(t),n(()=>{this.#t.delete(t)}),t(this.#e)},this.addEventListener(Nt,this.handleConnect)}connectedCallback(){super.connectedCallback(),this.addEventListener(Nt,this.handleConnect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(Nt,this.handleConnect)}connectResolver(e){this.#e=e;for(let t of this.#t)t(e)}render(){return a`<slot></slot>`}};function Rt(){typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown-provider`)&&customElements.define(It,Lt)}var C=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},zt=`fwc-searchable-dropdown`,w=class extends l{static{this.styles=[ve]}static get observedAttributes(){return[...super.observedAttributes,`select-text-on-focus`,`leading-icon`,`trailing-icon`,`dropdown-height`,`initial-text`,`no-content-text`,`selected-id`]}attributeChangedCallback(e,t,n){e===`select-text-on-focus`?this.selectTextOnFocus=n!==null&&n!==`false`:e===`leading-icon`&&n!==null?this.leadingIcon=n:e===`trailing-icon`&&n!==null?this.trailingIcon=n:e===`dropdown-height`&&n!==null?this.dropdownHeight=n:e===`initial-text`&&n!==null?this.initialText=n:e===`no-content-text`&&n!==null?this.noContentText=n:e===`selected-id`&&(this.selectedId=n??void 0),super.attributeChangedCallback(e,t,n)}constructor(){super(),this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=``,this.trailingIcon=`close`,this.value=``,this.variant=`page`,this.selectedItems=new Set,this.controller=new Ft(this)}updated(e){super.updated(e),e.has(`resolver`)&&this.resolver&&this.controller.updateResolver(this.resolver),e.has(`selectedId`)&&this.controller.updateSelectedByProp()}renderResultItem(e){let n=!!e.subTitle,r=e.meta||this.meta,i=e.graphic||this.graphic;return e.type===`divider`?a`<fwc-divider color="medium"></fwc-divider>`:r===`check`?a`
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
    `}renderItemGraphic(e,n){return e?n===`inline-svg`?a`<span slot="graphic">${jt(e)}</span>`:n===`inline-html`?a`<span slot="graphic">${Qe(e)}</span>`:a`<fwc-icon slot="graphic" icon=${e}></fwc-icon>`:t}renderItemMeta(e,n){return e?n===`inline-svg`?a`<span slot="meta">${jt(e)}</span>`:n===`inline-html`?a`<span slot="meta">${Qe(e)}</span>`:a`<fwc-icon slot="meta" icon=${e}></fwc-icon>`:t}renderResult(e){return a`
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
          icon=${h(this.leadingIcon)}
          label=${h(this.label)}
          placeholder=${h(this.placeholder)}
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
    `}};C([o({type:Boolean,reflect:!0})],w.prototype,`autofocus`,void 0),C([o({type:Boolean})],w.prototype,`selectTextOnFocus`,void 0),C([o({type:Boolean})],w.prototype,`disabled`,void 0),C([o({type:String})],w.prototype,`dropdownHeight`,void 0),C([o({type:String})],w.prototype,`graphic`,void 0),C([o({type:String})],w.prototype,`initialText`,void 0),C([o({type:String})],w.prototype,`noContentText`,void 0),C([o({type:String})],w.prototype,`label`,void 0),C([o({type:String})],w.prototype,`leadingIcon`,void 0),C([o({type:String})],w.prototype,`meta`,void 0),C([o({type:Boolean})],w.prototype,`multiple`,void 0),C([o({type:String})],w.prototype,`placeholder`,void 0),C([o({type:String})],w.prototype,`selectedId`,void 0),C([o({type:String})],w.prototype,`trailingIcon`,void 0),C([o({type:String})],w.prototype,`value`,void 0),C([o({type:String})],w.prototype,`variant`,void 0),C([o({attribute:!1})],w.prototype,`resolver`,void 0),C([g(`fwc-textinput`)],w.prototype,`textInputElement`,void 0),C([g(`fwc-list`)],w.prototype,`listElement`,void 0),C([g(`fwc-icon[slot="trailing"]`)],w.prototype,`trailingIconElement`,void 0);function Bt(){be(),u(),We(),fe(),Ge(),Rt(),typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown`)&&customElements.define(zt,w)}var Vt=`ctx-selector-clear`,Ht=class e extends CustomEvent{static{this.eventName=Vt}constructor(t={date:Date.now()}){super(e.eventName,{bubbles:!0,composed:!0,cancelable:!0,detail:t})}},Ut={id:`default-context-placeholder`,title:`Select Context`,subTitle:`Context`,graphic:`list`,isDisabled:!0},T=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Wt=`fwc-context-selector`,E=class extends l{constructor(){super(...arguments),this.open=!1,this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=`Search context...`,this.trailingIcon=`close`,this.value=``,this.variant=`header`,this.activeItem=Ut,this._handleExternalClear=e=>{(e.composedPath?.()??[]).includes(this)||(this.activeItem=Ut,this.open=!1)},this._handleDocumentClick=e=>{this.open&&((e.composedPath?.()??[]).includes(this)||(this.open=!1))},this._handleDocumentKeydown=e=>{this.open&&e.key===`Escape`&&(this.open=!1)},this._openSearch=e=>{e.stopPropagation(),this.disabled||(this.open=!0)},this._handleDropdownSelect=e=>{let t=e.detail?.selected?.[0];t&&(this.activeItem=t),this.open=!1},this._handleDropdownClosed=()=>{this.open=!1},this._handleDropdownInput=()=>{let e=this.dropdownElement;if(!e)return;this.#e&&clearTimeout(this.#e);let t=e.value;this.#e=setTimeout(()=>{e.controller.search(t)},150)}}static{this.styles=i`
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
  `}#e;connectedCallback(){super.connectedCallback(),document.addEventListener(Vt,this._handleExternalClear),document.addEventListener(`click`,this._handleDocumentClick),document.addEventListener(`keydown`,this._handleDocumentKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(Vt,this._handleExternalClear),document.removeEventListener(`click`,this._handleDocumentClick),document.removeEventListener(`keydown`,this._handleDocumentKeydown),this.#e&&clearTimeout(this.#e)}willUpdate(e){super.willUpdate(e),e.has(`previewItem`)&&(this.activeItem=this.previewItem??Ut)}async updated(e){if(super.updated(e),e.has(`open`)&&this.open){await this.updateComplete;let e=this.dropdownElement;e&&(await e.updateComplete,e.controller.isOpen=!0,e.textInputElement?.focus())}}clear(e){e?.stopPropagation(),this.activeItem=Ut,this.open=!1,this.dropdownElement&&(this.dropdownElement.selectedItems.clear(),this.dropdownElement.value=``),this.dispatchEvent(new Ht({date:Date.now()}))}render(){let e=!(!this.activeItem||this.activeItem.isDisabled);return this.open?a`
        <div class="root">
          <div class="dropdown-wrap" part="dropdown">
            <fwc-searchable-dropdown
              autofocus
              ?select-text-on-focus=${this.selectTextOnFocus}
              ?disabled=${this.disabled}
              dropdown-height=${this.dropdownHeight}
              graphic=${h(this.graphic)}
              initial-text=${this.initialText}
              no-content-text=${this.noContentText}
              label=${h(this.label)}
              leading-icon=${this.leadingIcon}
              meta=${h(this.meta)}
              ?multiple=${this.multiple}
              placeholder=${this.placeholder}
              selected-id=${h(this.selectedId)}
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
              ${this.activeItem.title??Ut.title}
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
    `}};T([o({attribute:!1})],E.prototype,`previewItem`,void 0),T([o({type:Boolean,reflect:!0})],E.prototype,`open`,void 0),T([o({type:Boolean,reflect:!0})],E.prototype,`autofocus`,void 0),T([o({type:Boolean,attribute:`select-text-on-focus`})],E.prototype,`selectTextOnFocus`,void 0),T([o({type:Boolean,reflect:!0})],E.prototype,`disabled`,void 0),T([o({type:String,attribute:`dropdown-height`})],E.prototype,`dropdownHeight`,void 0),T([o({type:String})],E.prototype,`graphic`,void 0),T([o({type:String,attribute:`initial-text`})],E.prototype,`initialText`,void 0),T([o({type:String,attribute:`no-content-text`})],E.prototype,`noContentText`,void 0),T([o({type:String})],E.prototype,`label`,void 0),T([o({type:String,attribute:`leading-icon`})],E.prototype,`leadingIcon`,void 0),T([o({type:String})],E.prototype,`meta`,void 0),T([o({type:Boolean})],E.prototype,`multiple`,void 0),T([o({type:String})],E.prototype,`placeholder`,void 0),T([o({type:String,attribute:`selected-id`})],E.prototype,`selectedId`,void 0),T([o({type:String,attribute:`trailing-icon`})],E.prototype,`trailingIcon`,void 0),T([o({type:String})],E.prototype,`value`,void 0),T([o({type:String})],E.prototype,`variant`,void 0),T([o({attribute:!1})],E.prototype,`resolver`,void 0),T([n()],E.prototype,`activeItem`,void 0),T([g(`fwc-searchable-dropdown`)],E.prototype,`dropdownElement`,void 0);function Gt(){u(),Bt(),typeof customElements<`u`&&!customElements.get(`fwc-context-selector`)&&customElements.define(Wt,E)}Gt(),Rt(),Bt();var Kt=f({tagName:It,elementClass:Lt,react:y}),qt=f({tagName:zt,elementClass:w,react:y,events:{onSelect:`select`}});function Jt({resolver:e,children:t}){return(0,x.jsx)(Kt,{resolver:e,children:t})}var Yt=f({tagName:Wt,elementClass:E,react:y,events:{onSelect:`select`,onClearContext:Vt,onDropdownClosed:`dropdownClosed`}}),Xt=6048e5,Zt=864e5,Qt=43200,$t=1440,en=Symbol.for(`constructDateFrom`);function tn(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&en in e?e[en](t):e instanceof Date?new e.constructor(t):new Date(t)}function D(e,t){return tn(t||e,e)}var nn={};function rn(){return nn}function O(e,t){let n=rn(),r=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??n.weekStartsOn??n.locale?.options?.weekStartsOn??0,i=D(e,t?.in),a=i.getDay(),o=(a<r?7:0)+a-r;return i.setDate(i.getDate()-o),i.setHours(0,0,0,0),i}function an(e,t){return O(e,{...t,weekStartsOn:1})}function on(e,t){let n=D(e,t?.in),r=n.getFullYear(),i=tn(n,0);i.setFullYear(r+1,0,4),i.setHours(0,0,0,0);let a=an(i),o=tn(n,0);o.setFullYear(r,0,4),o.setHours(0,0,0,0);let s=an(o);return n.getTime()>=a.getTime()?r+1:n.getTime()>=s.getTime()?r:r-1}function sn(e){let t=D(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),+e-n}function cn(e,...t){let n=tn.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function ln(e,t){let n=D(e,t?.in);return n.setHours(0,0,0,0),n}function un(e,t,n){let[r,i]=cn(n?.in,e,t),a=ln(r),o=ln(i),s=+a-sn(a),c=+o-sn(o);return Math.round((s-c)/Zt)}function dn(e,t){let n=on(e,t),r=tn(t?.in||e,0);return r.setFullYear(n,0,4),r.setHours(0,0,0,0),an(r)}function fn(e,t){let n=+D(e)-D(t);return n<0?-1:n>0?1:n}function pn(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function mn(e){return!(!pn(e)&&typeof e!=`number`||isNaN(+D(e)))}function hn(e,t,n){let[r,i]=cn(n?.in,e,t),a=r.getFullYear()-i.getFullYear(),o=r.getMonth()-i.getMonth();return a*12+o}function gn(e){return t=>{let n=(e?Math[e]:Math.trunc)(t);return n===0?0:n}}function _n(e,t){return+D(e)-D(t)}function vn(e,t){let n=D(e,t?.in);return n.setHours(23,59,59,999),n}function yn(e,t){let n=D(e,t?.in),r=n.getMonth();return n.setFullYear(n.getFullYear(),r+1,0),n.setHours(23,59,59,999),n}function bn(e,t){let n=D(e,t?.in);return+vn(n,t)==+yn(n,t)}function xn(e,t,n){let[r,i,a]=cn(n?.in,e,e,t),o=fn(i,a),s=Math.abs(hn(i,a));if(s<1)return 0;i.getMonth()===1&&i.getDate()>27&&i.setDate(30),i.setMonth(i.getMonth()-o*s);let c=fn(i,a)===-o;bn(r)&&s===1&&fn(r,a)===1&&(c=!1);let l=o*(s-+c);return l===0?0:l}function Sn(e,t,n){let r=_n(e,t)/1e3;return gn(n?.roundingMethod)(r)}function Cn(e,t){let n=D(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}var wn={lessThanXSeconds:{one:`less than a second`,other:`less than {{count}} seconds`},xSeconds:{one:`1 second`,other:`{{count}} seconds`},halfAMinute:`half a minute`,lessThanXMinutes:{one:`less than a minute`,other:`less than {{count}} minutes`},xMinutes:{one:`1 minute`,other:`{{count}} minutes`},aboutXHours:{one:`about 1 hour`,other:`about {{count}} hours`},xHours:{one:`1 hour`,other:`{{count}} hours`},xDays:{one:`1 day`,other:`{{count}} days`},aboutXWeeks:{one:`about 1 week`,other:`about {{count}} weeks`},xWeeks:{one:`1 week`,other:`{{count}} weeks`},aboutXMonths:{one:`about 1 month`,other:`about {{count}} months`},xMonths:{one:`1 month`,other:`{{count}} months`},aboutXYears:{one:`about 1 year`,other:`about {{count}} years`},xYears:{one:`1 year`,other:`{{count}} years`},overXYears:{one:`over 1 year`,other:`over {{count}} years`},almostXYears:{one:`almost 1 year`,other:`almost {{count}} years`}},Tn=(e,t,n)=>{let r,i=wn[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,t.toString()),n?.addSuffix?n.comparison&&n.comparison>0?`in `+r:r+` ago`:r};function En(e){return(t={})=>{let n=t.width?String(t.width):e.defaultWidth;return e.formats[n]||e.formats[e.defaultWidth]}}var Dn={date:En({formats:{full:`EEEE, MMMM do, y`,long:`MMMM do, y`,medium:`MMM d, y`,short:`MM/dd/yyyy`},defaultWidth:`full`}),time:En({formats:{full:`h:mm:ss a zzzz`,long:`h:mm:ss a z`,medium:`h:mm:ss a`,short:`h:mm a`},defaultWidth:`full`}),dateTime:En({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},On={lastWeek:`'last' eeee 'at' p`,yesterday:`'yesterday at' p`,today:`'today at' p`,tomorrow:`'tomorrow at' p`,nextWeek:`eeee 'at' p`,other:`P`},kn=(e,t,n,r)=>On[e];function k(e){return(t,n)=>{let r=n?.context?String(n.context):`standalone`,i;if(r===`formatting`&&e.formattingValues){let t=e.defaultFormattingWidth||e.defaultWidth,r=n?.width?String(n.width):t;i=e.formattingValues[r]||e.formattingValues[t]}else{let t=e.defaultWidth,r=n?.width?String(n.width):e.defaultWidth;i=e.values[r]||e.values[t]}let a=e.argumentCallback?e.argumentCallback(t):t;return i[a]}}var An={ordinalNumber:(e,t)=>{let n=Number(e),r=n%100;if(r>20||r<10)switch(r%10){case 1:return n+`st`;case 2:return n+`nd`;case 3:return n+`rd`}return n+`th`},era:k({values:{narrow:[`B`,`A`],abbreviated:[`BC`,`AD`],wide:[`Before Christ`,`Anno Domini`]},defaultWidth:`wide`}),quarter:k({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1st quarter`,`2nd quarter`,`3rd quarter`,`4th quarter`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:k({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],wide:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]},defaultWidth:`wide`}),day:k({values:{narrow:[`S`,`M`,`T`,`W`,`T`,`F`,`S`],short:[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],abbreviated:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],wide:[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]},defaultWidth:`wide`}),dayPeriod:k({values:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`}},defaultWidth:`wide`,formattingValues:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`}},defaultFormattingWidth:`wide`})};function A(e){return(t,n={})=>{let r=n.width,i=r&&e.matchPatterns[r]||e.matchPatterns[e.defaultMatchWidth],a=t.match(i);if(!a)return null;let o=a[0],s=r&&e.parsePatterns[r]||e.parsePatterns[e.defaultParseWidth],c=Array.isArray(s)?Mn(s,e=>e.test(o)):jn(s,e=>e.test(o)),l;l=e.valueCallback?e.valueCallback(c):c,l=n.valueCallback?n.valueCallback(l):l;let u=t.slice(o.length);return{value:l,rest:u}}}function jn(e,t){for(let n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&t(e[n]))return n}function Mn(e,t){for(let n=0;n<e.length;n++)if(t(e[n]))return n}function Nn(e){return(t,n={})=>{let r=t.match(e.matchPattern);if(!r)return null;let i=r[0],a=t.match(e.parsePattern);if(!a)return null;let o=e.valueCallback?e.valueCallback(a[0]):a[0];o=n.valueCallback?n.valueCallback(o):o;let s=t.slice(i.length);return{value:o,rest:s}}}var Pn={ordinalNumber:Nn({matchPattern:/^(\d+)(th|st|nd|rd)?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:A({matchPatterns:{narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^b/i,/^(a|c)/i]},defaultParseWidth:`any`}),quarter:A({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:A({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:A({matchPatterns:{narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},defaultParseWidth:`any`}),dayPeriod:A({matchPatterns:{narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},defaultParseWidth:`any`})},Fn={code:`en-US`,formatDistance:Tn,formatLong:Dn,formatRelative:kn,localize:An,match:Pn,options:{weekStartsOn:0,firstWeekContainsDate:1}};function In(e,t){let n=D(e,t?.in);return un(n,Cn(n))+1}function Ln(e,t){let n=D(e,t?.in),r=+an(n)-dn(n);return Math.round(r/Xt)+1}function Rn(e,t){let n=D(e,t?.in),r=n.getFullYear(),i=rn(),a=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??i.firstWeekContainsDate??i.locale?.options?.firstWeekContainsDate??1,o=tn(t?.in||e,0);o.setFullYear(r+1,0,a),o.setHours(0,0,0,0);let s=O(o,t),c=tn(t?.in||e,0);c.setFullYear(r,0,a),c.setHours(0,0,0,0);let l=O(c,t);return+n>=+s?r+1:+n>=+l?r:r-1}function zn(e,t){let n=rn(),r=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??n.firstWeekContainsDate??n.locale?.options?.firstWeekContainsDate??1,i=Rn(e,t),a=tn(t?.in||e,0);return a.setFullYear(i,0,r),a.setHours(0,0,0,0),O(a,t)}function Bn(e,t){let n=D(e,t?.in),r=+O(n,t)-zn(n,t);return Math.round(r/Xt)+1}function j(e,t){return(e<0?`-`:``)+Math.abs(e).toString().padStart(t,`0`)}var Vn={y(e,t){let n=e.getFullYear(),r=n>0?n:1-n;return j(t===`yy`?r%100:r,t.length)},M(e,t){let n=e.getMonth();return t===`M`?String(n+1):j(n+1,2)},d(e,t){return j(e.getDate(),t.length)},a(e,t){let n=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.toUpperCase();case`aaa`:return n;case`aaaaa`:return n[0];default:return n===`am`?`a.m.`:`p.m.`}},h(e,t){return j(e.getHours()%12||12,t.length)},H(e,t){return j(e.getHours(),t.length)},m(e,t){return j(e.getMinutes(),t.length)},s(e,t){return j(e.getSeconds(),t.length)},S(e,t){let n=t.length,r=e.getMilliseconds();return j(Math.trunc(r*10**(n-3)),t.length)}},Hn={am:`am`,pm:`pm`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},Un={G:function(e,t,n){let r=+(e.getFullYear()>0);switch(t){case`G`:case`GG`:case`GGG`:return n.era(r,{width:`abbreviated`});case`GGGGG`:return n.era(r,{width:`narrow`});default:return n.era(r,{width:`wide`})}},y:function(e,t,n){if(t===`yo`){let t=e.getFullYear(),r=t>0?t:1-t;return n.ordinalNumber(r,{unit:`year`})}return Vn.y(e,t)},Y:function(e,t,n,r){let i=Rn(e,r),a=i>0?i:1-i;return t===`YY`?j(a%100,2):t===`Yo`?n.ordinalNumber(a,{unit:`year`}):j(a,t.length)},R:function(e,t){return j(on(e),t.length)},u:function(e,t){return j(e.getFullYear(),t.length)},Q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`Q`:return String(r);case`QQ`:return j(r,2);case`Qo`:return n.ordinalNumber(r,{unit:`quarter`});case`QQQ`:return n.quarter(r,{width:`abbreviated`,context:`formatting`});case`QQQQQ`:return n.quarter(r,{width:`narrow`,context:`formatting`});default:return n.quarter(r,{width:`wide`,context:`formatting`})}},q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`q`:return String(r);case`qq`:return j(r,2);case`qo`:return n.ordinalNumber(r,{unit:`quarter`});case`qqq`:return n.quarter(r,{width:`abbreviated`,context:`standalone`});case`qqqqq`:return n.quarter(r,{width:`narrow`,context:`standalone`});default:return n.quarter(r,{width:`wide`,context:`standalone`})}},M:function(e,t,n){let r=e.getMonth();switch(t){case`M`:case`MM`:return Vn.M(e,t);case`Mo`:return n.ordinalNumber(r+1,{unit:`month`});case`MMM`:return n.month(r,{width:`abbreviated`,context:`formatting`});case`MMMMM`:return n.month(r,{width:`narrow`,context:`formatting`});default:return n.month(r,{width:`wide`,context:`formatting`})}},L:function(e,t,n){let r=e.getMonth();switch(t){case`L`:return String(r+1);case`LL`:return j(r+1,2);case`Lo`:return n.ordinalNumber(r+1,{unit:`month`});case`LLL`:return n.month(r,{width:`abbreviated`,context:`standalone`});case`LLLLL`:return n.month(r,{width:`narrow`,context:`standalone`});default:return n.month(r,{width:`wide`,context:`standalone`})}},w:function(e,t,n,r){let i=Bn(e,r);return t===`wo`?n.ordinalNumber(i,{unit:`week`}):j(i,t.length)},I:function(e,t,n){let r=Ln(e);return t===`Io`?n.ordinalNumber(r,{unit:`week`}):j(r,t.length)},d:function(e,t,n){return t===`do`?n.ordinalNumber(e.getDate(),{unit:`date`}):Vn.d(e,t)},D:function(e,t,n){let r=In(e);return t===`Do`?n.ordinalNumber(r,{unit:`dayOfYear`}):j(r,t.length)},E:function(e,t,n){let r=e.getDay();switch(t){case`E`:case`EE`:case`EEE`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`EEEEE`:return n.day(r,{width:`narrow`,context:`formatting`});case`EEEEEE`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},e:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`e`:return String(a);case`ee`:return j(a,2);case`eo`:return n.ordinalNumber(a,{unit:`day`});case`eee`:return n.day(i,{width:`abbreviated`,context:`formatting`});case`eeeee`:return n.day(i,{width:`narrow`,context:`formatting`});case`eeeeee`:return n.day(i,{width:`short`,context:`formatting`});default:return n.day(i,{width:`wide`,context:`formatting`})}},c:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`c`:return String(a);case`cc`:return j(a,t.length);case`co`:return n.ordinalNumber(a,{unit:`day`});case`ccc`:return n.day(i,{width:`abbreviated`,context:`standalone`});case`ccccc`:return n.day(i,{width:`narrow`,context:`standalone`});case`cccccc`:return n.day(i,{width:`short`,context:`standalone`});default:return n.day(i,{width:`wide`,context:`standalone`})}},i:function(e,t,n){let r=e.getDay(),i=r===0?7:r;switch(t){case`i`:return String(i);case`ii`:return j(i,t.length);case`io`:return n.ordinalNumber(i,{unit:`day`});case`iii`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`iiiii`:return n.day(r,{width:`narrow`,context:`formatting`});case`iiiiii`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},a:function(e,t,n){let r=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`});case`aaa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`aaaaa`:return n.dayPeriod(r,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(r,{width:`wide`,context:`formatting`})}},b:function(e,t,n){let r=e.getHours(),i;switch(i=r===12?Hn.noon:r===0?Hn.midnight:r/12>=1?`pm`:`am`,t){case`b`:case`bb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`bbb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`bbbbb`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},B:function(e,t,n){let r=e.getHours(),i;switch(i=r>=17?Hn.evening:r>=12?Hn.afternoon:r>=4?Hn.morning:Hn.night,t){case`B`:case`BB`:case`BBB`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`BBBBB`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},h:function(e,t,n){if(t===`ho`){let t=e.getHours()%12;return t===0&&(t=12),n.ordinalNumber(t,{unit:`hour`})}return Vn.h(e,t)},H:function(e,t,n){return t===`Ho`?n.ordinalNumber(e.getHours(),{unit:`hour`}):Vn.H(e,t)},K:function(e,t,n){let r=e.getHours()%12;return t===`Ko`?n.ordinalNumber(r,{unit:`hour`}):j(r,t.length)},k:function(e,t,n){let r=e.getHours();return r===0&&(r=24),t===`ko`?n.ordinalNumber(r,{unit:`hour`}):j(r,t.length)},m:function(e,t,n){return t===`mo`?n.ordinalNumber(e.getMinutes(),{unit:`minute`}):Vn.m(e,t)},s:function(e,t,n){return t===`so`?n.ordinalNumber(e.getSeconds(),{unit:`second`}):Vn.s(e,t)},S:function(e,t){return Vn.S(e,t)},X:function(e,t,n){let r=e.getTimezoneOffset();if(r===0)return`Z`;switch(t){case`X`:return Gn(r);case`XXXX`:case`XX`:return Kn(r);default:return Kn(r,`:`)}},x:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`x`:return Gn(r);case`xxxx`:case`xx`:return Kn(r);default:return Kn(r,`:`)}},O:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`O`:case`OO`:case`OOO`:return`GMT`+Wn(r,`:`);default:return`GMT`+Kn(r,`:`)}},z:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`z`:case`zz`:case`zzz`:return`GMT`+Wn(r,`:`);default:return`GMT`+Kn(r,`:`)}},t:function(e,t,n){return j(Math.trunc(e/1e3),t.length)},T:function(e,t,n){return j(+e,t.length)}};function Wn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=Math.trunc(r/60),a=r%60;return a===0?n+String(i):n+String(i)+t+j(a,2)}function Gn(e,t){return e%60==0?(e>0?`-`:`+`)+j(Math.abs(e)/60,2):Kn(e,t)}function Kn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=j(Math.trunc(r/60),2),a=j(r%60,2);return n+i+t+a}var qn=(e,t)=>{switch(e){case`P`:return t.date({width:`short`});case`PP`:return t.date({width:`medium`});case`PPP`:return t.date({width:`long`});default:return t.date({width:`full`})}},Jn=(e,t)=>{switch(e){case`p`:return t.time({width:`short`});case`pp`:return t.time({width:`medium`});case`ppp`:return t.time({width:`long`});default:return t.time({width:`full`})}},Yn={p:Jn,P:(e,t)=>{let n=e.match(/(P+)(p+)?/)||[],r=n[1],i=n[2];if(!i)return qn(e,t);let a;switch(r){case`P`:a=t.dateTime({width:`short`});break;case`PP`:a=t.dateTime({width:`medium`});break;case`PPP`:a=t.dateTime({width:`long`});break;default:a=t.dateTime({width:`full`})}return a.replace(`{{date}}`,qn(r,t)).replace(`{{time}}`,Jn(i,t))}},Xn=/^D+$/,Zn=/^Y+$/,Qn=[`D`,`DD`,`YY`,`YYYY`];function $n(e){return Xn.test(e)}function er(e){return Zn.test(e)}function tr(e,t,n){let r=nr(e,t,n);if(console.warn(r),Qn.includes(e))throw RangeError(r)}function nr(e,t,n){let r=e[0]===`Y`?`years`:`days of the month`;return`Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}var rr=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,ir=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,ar=/^'([^]*?)'?$/,or=/''/g,sr=/[a-zA-Z]/;function cr(e,t,n){let r=rn(),i=n?.locale??r.locale??Fn,a=n?.firstWeekContainsDate??n?.locale?.options?.firstWeekContainsDate??r.firstWeekContainsDate??r.locale?.options?.firstWeekContainsDate??1,o=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0,s=D(e,n?.in);if(!mn(s))throw RangeError(`Invalid time value`);let c=t.match(ir).map(e=>{let t=e[0];return t===`p`||t===`P`?(0,Yn[t])(e,i.formatLong):e}).join(``).match(rr).map(e=>{if(e===`''`)return{isToken:!1,value:`'`};let t=e[0];if(t===`'`)return{isToken:!1,value:lr(e)};if(Un[t])return{isToken:!0,value:e};if(t.match(sr))throw RangeError("Format string contains an unescaped latin alphabet character `"+t+"`");return{isToken:!1,value:e}});i.localize.preprocessor&&(c=i.localize.preprocessor(s,c));let l={firstWeekContainsDate:a,weekStartsOn:o,locale:i};return c.map(r=>{if(!r.isToken)return r.value;let a=r.value;return(!n?.useAdditionalWeekYearTokens&&er(a)||!n?.useAdditionalDayOfYearTokens&&$n(a))&&tr(a,t,String(e)),(0,Un[a[0]])(s,a,i.localize,l)}).join(``)}function lr(e){let t=e.match(ar);return t?t[1].replace(or,`'`):e}function ur(e,t,n){let r=rn(),i=n?.locale??r.locale??Fn,a=fn(e,t);if(isNaN(a))throw RangeError(`Invalid time value`);let o=Object.assign({},n,{addSuffix:n?.addSuffix,comparison:a}),[s,c]=cn(n?.in,...a>0?[t,e]:[e,t]),l=Sn(c,s),u=(sn(c)-sn(s))/1e3,d=Math.round((l-u)/60),f;if(d<2)return n?.includeSeconds?l<5?i.formatDistance(`lessThanXSeconds`,5,o):l<10?i.formatDistance(`lessThanXSeconds`,10,o):l<20?i.formatDistance(`lessThanXSeconds`,20,o):l<40?i.formatDistance(`halfAMinute`,0,o):l<60?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,1,o):d===0?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,d,o);if(d<45)return i.formatDistance(`xMinutes`,d,o);if(d<90)return i.formatDistance(`aboutXHours`,1,o);if(d<1440){let e=Math.round(d/60);return i.formatDistance(`aboutXHours`,e,o)}if(d<2520)return i.formatDistance(`xDays`,1,o);if(d<43200){let e=Math.round(d/$t);return i.formatDistance(`xDays`,e,o)}if(d<86400)return f=Math.round(d/Qt),i.formatDistance(`aboutXMonths`,f,o);if(f=xn(c,s),f<12){let e=Math.round(d/Qt);return i.formatDistance(`xMonths`,e,o)}{let e=f%12,t=Math.trunc(f/12);return e<3?i.formatDistance(`aboutXYears`,t,o):e<9?i.formatDistance(`overXYears`,t,o):i.formatDistance(`almostXYears`,t+1,o)}}function dr(e,t,n){let[r,i]=cn(n?.in,e,t),a=rn(),o=n?.locale??a.locale??Fn,s=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??a.weekStartsOn??a.locale?.options?.weekStartsOn??0,c=un(r,i);if(isNaN(c))throw RangeError(`Invalid time value`);let l;return l=c<-6?`other`:c<-1?`lastWeek`:c<0?`yesterday`:c<1?`today`:c<2?`tomorrow`:c<7?`nextWeek`:`other`,cr(r,o.formatRelative(l,r,i,{locale:o,weekStartsOn:s}),{locale:o,weekStartsOn:s})}var fr={code:`en-GB`,formatDistance:Tn,formatLong:{date:En({formats:{full:`EEEE, d MMMM yyyy`,long:`d MMMM yyyy`,medium:`d MMM yyyy`,short:`dd/MM/yyyy`},defaultWidth:`full`}),time:En({formats:{full:`HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:En({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},formatRelative:kn,localize:An,match:Pn,options:{weekStartsOn:1,firstWeekContainsDate:4}},pr={lessThanXSeconds:{one:`mindre enn ett sekund`,other:`mindre enn {{count}} sekunder`},xSeconds:{one:`ett sekund`,other:`{{count}} sekunder`},halfAMinute:`et halvt minutt`,lessThanXMinutes:{one:`mindre enn ett minutt`,other:`mindre enn {{count}} minutter`},xMinutes:{one:`ett minutt`,other:`{{count}} minutter`},aboutXHours:{one:`omtrent en time`,other:`omtrent {{count}} timer`},xHours:{one:`en time`,other:`{{count}} timer`},xDays:{one:`en dag`,other:`{{count}} dager`},aboutXWeeks:{one:`omtrent en uke`,other:`omtrent {{count}} uker`},xWeeks:{one:`en uke`,other:`{{count}} uker`},aboutXMonths:{one:`omtrent en måned`,other:`omtrent {{count}} måneder`},xMonths:{one:`en måned`,other:`{{count}} måneder`},aboutXYears:{one:`omtrent ett år`,other:`omtrent {{count}} år`},xYears:{one:`ett år`,other:`{{count}} år`},overXYears:{one:`over ett år`,other:`over {{count}} år`},almostXYears:{one:`nesten ett år`,other:`nesten {{count}} år`}},mr=(e,t,n)=>{let r,i=pr[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,String(t)),n?.addSuffix?n.comparison&&n.comparison>0?`om `+r:r+` siden`:r},hr={date:En({formats:{full:`EEEE d. MMMM y`,long:`d. MMMM y`,medium:`d. MMM y`,short:`dd.MM.y`},defaultWidth:`full`}),time:En({formats:{full:`'kl'. HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:En({formats:{full:`{{date}} 'kl.' {{time}}`,long:`{{date}} 'kl.' {{time}}`,medium:`{{date}} {{time}}`,short:`{{date}} {{time}}`},defaultWidth:`full`})},gr={lastWeek:`'forrige' eeee 'kl.' p`,yesterday:`'i går kl.' p`,today:`'i dag kl.' p`,tomorrow:`'i morgen kl.' p`,nextWeek:`EEEE 'kl.' p`,other:`P`},_r={code:`nb`,formatDistance:mr,formatLong:hr,formatRelative:(e,t,n,r)=>gr[e],localize:{ordinalNumber:(e,t)=>Number(e)+`.`,era:k({values:{narrow:[`f.Kr.`,`e.Kr.`],abbreviated:[`f.Kr.`,`e.Kr.`],wide:[`før Kristus`,`etter Kristus`]},defaultWidth:`wide`}),quarter:k({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1. kvartal`,`2. kvartal`,`3. kvartal`,`4. kvartal`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:k({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`jan.`,`feb.`,`mars`,`apr.`,`mai`,`juni`,`juli`,`aug.`,`sep.`,`okt.`,`nov.`,`des.`],wide:[`januar`,`februar`,`mars`,`april`,`mai`,`juni`,`juli`,`august`,`september`,`oktober`,`november`,`desember`]},defaultWidth:`wide`}),day:k({values:{narrow:[`S`,`M`,`T`,`O`,`T`,`F`,`L`],short:[`sø`,`ma`,`ti`,`on`,`to`,`fr`,`lø`],abbreviated:[`søn`,`man`,`tir`,`ons`,`tor`,`fre`,`lør`],wide:[`søndag`,`mandag`,`tirsdag`,`onsdag`,`torsdag`,`fredag`,`lørdag`]},defaultWidth:`wide`}),dayPeriod:k({values:{narrow:{am:`a`,pm:`p`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},abbreviated:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morgenen`,afternoon:`på ettermiddagen`,evening:`på kvelden`,night:`på natten`}},defaultWidth:`wide`})},match:{ordinalNumber:Nn({matchPattern:/^(\d+)\.?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:A({matchPatterns:{narrow:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,abbreviated:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,wide:/^(før Kristus|før vår tid|etter Kristus|vår tid)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^f/i,/^e/i]},defaultParseWidth:`any`}),quarter:A({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](\.)? kvartal/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:A({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mars?|apr|mai|juni?|juli?|aug|sep|okt|nov|des)\.?/i,wide:/^(januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^mai/i,/^jun/i,/^jul/i,/^aug/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:A({matchPatterns:{narrow:/^[smtofl]/i,short:/^(sø|ma|ti|on|to|fr|lø)/i,abbreviated:/^(søn|man|tir|ons|tor|fre|lør)/i,wide:/^(søndag|mandag|tirsdag|onsdag|torsdag|fredag|lørdag)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^s/i,/^m/i,/^ti/i,/^o/i,/^to/i,/^f/i,/^l/i]},defaultParseWidth:`any`}),dayPeriod:A({matchPatterns:{narrow:/^(midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten)|[ap])/i,any:/^([ap]\.?\s?m\.?|midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a(\.?\s?m\.?)?$/i,pm:/^p(\.?\s?m\.?)?$/i,midnight:/^midn/i,noon:/^midd/i,morning:/morgen/i,afternoon:/ettermiddag/i,evening:/kveld/i,night:/natt/i}},defaultParseWidth:`any`})},options:{weekStartsOn:1,firstWeekContainsDate:4}},vr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},yr=`fwc-datetime`,br={date:`PP`,datetime:`PPpp`,time:`p`,iso:`yyyy-MM-dd'T'HH:mm:ssXXX`},xr={"en-GB":fr,enGB:fr,"en-US":Fn,enUS:Fn,nb:_r,"nb-NO":_r,no:_r};function Sr(e){return e?xr[e]??xr[e.replace(`_`,`-`)]??fr:fr}function Cr(e){if(e==null||e===``)return;let t=e instanceof Date?e:new Date(e);return mn(t)?t:void 0}var wr={fromAttribute(e){return Cr(e)},toAttribute(e){let t=Cr(e);return t?t.toISOString():null}},Tr={fromAttribute(e){if(e)return e in br?br[e]:e}},Er=class extends l{constructor(){super(...arguments),this.date=new Date,this.locale=`en-GB`}get resolvedDate(){return Cr(this.date)}get formatted(){let e=this.resolvedDate;if(!e)return``;let t=this.format??`datetime`,n=t in br?br[t]:t,r=Sr(this.locale);try{return cr(e,n,{locale:r})}catch{return cr(e,n,{locale:r,useAdditionalWeekYearTokens:!0,useAdditionalDayOfYearTokens:!0})}}createRenderRoot(){return this}render(){let e=this.resolvedDate?.toISOString();return a`<time datetime=${h(e)}>${this.formatted}</time>`}};vr([o({reflect:!0,converter:wr})],Er.prototype,`date`,void 0),vr([o({type:String,converter:Tr})],Er.prototype,`format`,void 0),vr([o({type:String})],Er.prototype,`locale`,void 0);function Dr(){typeof customElements<`u`&&!customElements.get(`fwc-datetime`)&&customElements.define(yr,Er)}var Or=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},kr=`fwc-daterange`,Ar={fromAttribute(e){return Cr(e)},toAttribute(e){let t=Cr(e);return t?t.toISOString():null}},M=class extends l{constructor(){super(...arguments),this.from=new Date,this.variant=`datetime`,this.locale=`en-GB`,this.seconds=!1,this.weekstart=1,this.suffix=!1,this.capitalize=!1}createRenderRoot(){return this}get fromDate(){return Cr(this.from)??new Date}get toDate(){return Cr(this.to)}formatText(e){return this.capitalize&&e.length>0?e.charAt(0).toUpperCase()+e.slice(1):e}get distance(){return this.formatText(ur(this.fromDate,this.toDate??new Date,{locale:Sr(this.locale),addSuffix:this.suffix,includeSeconds:this.seconds}))}get relative(){return this.formatText(dr(this.fromDate,this.toDate??new Date,{locale:Sr(this.locale),weekStartsOn:this.weekstart}))}render(){let e=this.format!==void 0&&this.variant===`datetime`?`datetime`:this.variant;if(e===`distance`)return a`<span>${this.distance}</span>`;if(e===`relative`)return a`<span>${this.relative}</span>`;let n=this.toDate;return a`
      <fwc-datetime
        .date=${this.fromDate}
        locale=${this.locale}
        format=${h(this.format)}
      ></fwc-datetime>
      ${n?a`
              <span aria-hidden="true"> – </span>
              <fwc-datetime
                .date=${n}
                locale=${this.locale}
                format=${h(this.format)}
              ></fwc-datetime>
            `:t}
    `}};Or([o({converter:Ar})],M.prototype,`from`,void 0),Or([o({converter:Ar})],M.prototype,`to`,void 0),Or([o({type:String,reflect:!0})],M.prototype,`variant`,void 0),Or([o({type:String})],M.prototype,`format`,void 0),Or([o({type:String,reflect:!0})],M.prototype,`locale`,void 0),Or([o({type:Boolean})],M.prototype,`seconds`,void 0),Or([o({type:Number})],M.prototype,`weekstart`,void 0),Or([o({type:Boolean})],M.prototype,`suffix`,void 0),Or([o({type:Boolean})],M.prototype,`capitalize`,void 0);function jr(){Dr(),typeof customElements<`u`&&!customElements.get(`fwc-daterange`)&&customElements.define(kr,M)}Dr(),jr();var Mr=f({tagName:yr,elementClass:Er,react:y}),Nr=f({tagName:kr,elementClass:M,react:y}),N=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Pr=`fwc-dialog`,Fr={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},P=class extends l{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.closable=!0,this.size=`md`,this.hasHeaderSlot=!1,this.hasActionsSlot=!1,this.isSyncingClose=!1,this.handleDocumentKeyDown=e=>{this.open&&e.key===`Escape`&&(e.preventDefault(),this.handleEscapeAttempt())}}static{this.styles=i`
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
    `}};N([o({type:Boolean,reflect:!0})],P.prototype,`open`,void 0),N([o({converter:Fr,reflect:!0})],P.prototype,`dismissible`,void 0),N([o({attribute:`is-dismissable`,converter:Fr})],P.prototype,`isDismissable`,null),N([o({converter:Fr,reflect:!0})],P.prototype,`closable`,void 0),N([o({attribute:`show-close`,converter:Fr})],P.prototype,`showClose`,null),N([o({type:String,reflect:!0})],P.prototype,`size`,void 0),N([o({type:String})],P.prototype,`heading`,void 0),N([n()],P.prototype,`hasHeaderSlot`,void 0),N([n()],P.prototype,`hasActionsSlot`,void 0),N([g(`dialog.dialog`)],P.prototype,`dialogEl`,void 0);function Ir(){pe(),typeof customElements<`u`&&!customElements.get(`fwc-dialog`)&&customElements.define(Pr,P)}Ir();var Lr=f({tagName:Pr,elementClass:P,react:y,events:{onClose:`close`,onFusionClose:`fusion-close`,onCancel:`cancel`}});function Rr({children:e,...t}){return(0,x.jsx)(`div`,{slot:`header`,...t,children:e})}function zr({children:e,style:t,...n}){return(0,x.jsx)(`h2`,{style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...t},...n,children:e})}function Br({children:e,scrollable:t,...n}){return(0,x.jsx)(`div`,{...n,children:e})}var Vr=Br;function Hr({children:e,style:t,...n}){return(0,x.jsx)(`div`,{slot:`actions`,style:{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:`var(--eds-spacing-horizontal-xs, 8px)`,...t},...n,children:e})}var Ur=Object.assign(Lr,{Header:Rr,Title:zr,CustomContent:Br,Content:Vr,Actions:Hr}),Wr=f({tagName:De,elementClass:Ce,react:y}),Gr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Kr=`fwc-empty-state`,qr={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`};function Jr(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function Yr(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var Xr=class extends l{constructor(){super(...arguments),this.heading=``,this.description=``,this.variant=`neutral`,this.compact=!1}static{this.styles=i`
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
  `}handleSlotChange(){this.requestUpdate()}render(){let e=this.icon||qr[this.variant],n=Jr(this,`icon`)||!!e,r=Yr(this),i=Jr(this,`actions`),o=this.variant===`danger`?`alert`:`status`;return a`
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
    `}};Gr([o({type:String})],Xr.prototype,`heading`,void 0),Gr([o({type:String})],Xr.prototype,`description`,void 0),Gr([o({type:String,reflect:!0})],Xr.prototype,`icon`,void 0),Gr([o({type:String,reflect:!0})],Xr.prototype,`variant`,void 0),Gr([o({type:Boolean,reflect:!0})],Xr.prototype,`compact`,void 0);function Zr(){u(),typeof customElements<`u`&&!customElements.get(`fwc-empty-state`)&&customElements.define(Kr,Xr)}Zr();var Qr=f({tagName:Kr,elementClass:Xr,react:y});function $r(e){return e==null?!1:typeof e==`string`?e.trim().length>0:e instanceof Set?e.size>0:Array.isArray(e)?e.length>0:!!e}function ei(e,t,n,r){let i=e;for(let a of Object.values(t)){if(r?.includes(a.key))continue;let t=n[a.key];t!==void 0&&(i=a.filterFn(i,t,e))}return i}function ti(e,t){switch(t.type){case`REGISTER_FILTER`:{let{filter:n}=t,r=e.filters[n.key],i=r&&r.title===n.title&&r.filterFn===n.filterFn&&r.initial===n.initial&&r.hasChanged===n.hasChanged,a=Object.hasOwn(e.selections,n.key);if(i&&(a||n.initial===void 0))return e;let o=!a&&n.initial!==void 0?{...e.selections,[n.key]:n.initial}:e.selections;return{filters:i?e.filters:{...e.filters,[n.key]:n},selections:o}}case`UNREGISTER_FILTER`:{if(!Object.hasOwn(e.filters,t.key))return e;let n={...e.filters};return delete n[t.key],{...e,filters:n}}case`SET_SELECTION`:return Object.is(e.selections[t.key],t.value)?e:{...e,selections:{...e.selections,[t.key]:t.value}};case`REMOVE_SELECTION`:{let n=e.selections[t.key];if(n===void 0)return e;if(t.value!==void 0&&n instanceof Set){let r=new Set(n);return r.delete(t.value),{...e,selections:{...e.selections,[t.key]:r}}}let r={...e.selections};return typeof n==`string`?r[t.key]=``:n instanceof Set?r[t.key]=new Set:delete r[t.key],{...e,selections:r}}case`CLEAR_SELECTIONS`:{let t={};for(let[n,r]of Object.entries(e.selections))typeof r==`string`?t[n]=``:r instanceof Set&&(t[n]=new Set);return{...e,selections:t}}default:return e}}var ni=y.createContext(null);function ri(){let e=y.useContext(ni);if(!e)throw Error(`useFilterContext must be used within a <FilterProvider>.`);return e}function ii({data:e,initialSelection:t,initialFilters:n,children:r}){let[i,a]=y.useReducer(ti,void 0,()=>({filters:{...n??{}},selections:{...t??{}}})),o=y.useCallback(e=>{a({type:`REGISTER_FILTER`,filter:e})},[]),s=y.useCallback(e=>{a({type:`UNREGISTER_FILTER`,key:e})},[]),c=y.useCallback((e,t)=>{a({type:`SET_SELECTION`,key:e,value:t})},[]),l=y.useCallback((e,t)=>{a({type:`REMOVE_SELECTION`,key:e,value:t})},[]),u=y.useCallback(()=>{a({type:`CLEAR_SELECTIONS`})},[]),d=y.useMemo(()=>ei(e,i.filters,i.selections),[e,i.filters,i.selections]),f=y.useMemo(()=>({source:e,data:d,filters:i.filters,selections:i.selections,registerFilter:o,unregisterFilter:s,setSelection:c,removeSelection:l,clearSelections:u}),[e,d,i.filters,i.selections,o,s,c,l,u]);return(0,x.jsx)(ni.Provider,{value:f,children:r})}function ai(e){let{registerFilter:t,unregisterFilter:n,setSelection:r}=ri(),{key:i}=e;return y.useLayoutEffect(()=>{t(e)},[t,e]),y.useLayoutEffect(()=>()=>{n(i)},[n,i]),y.useCallback(e=>{r(i,e)},[r,i])}function oi(e){let{source:t,data:n,filters:r,selections:i}=ri(),a=e?.exclude?.join(`\0`)??``;return y.useMemo(()=>a?ei(t,r,i,e?.exclude):n,[n,a,r,e?.exclude,i,t])}function si(e){let{selections:t}=ri();return t[e]}function ci(){let{filters:e,selections:t,clearSelections:n}=ri(),r=y.useMemo(()=>{let n={};for(let r of Object.values(e)){let e=t[r.key];(r.hasChanged?r.hasChanged(e,r.initial):$r(e))&&(n[r.key]=e)}return n},[e,t]);return{clear:n,hasChanges:Object.keys(r).length>0,changed:r}}function li(e,t){if(e&&typeof e==`object`)return t.split(`.`).reduce((e,t)=>{if(e&&typeof e==`object`&&t in e)return e[t]},e)}function ui(e,t){if(typeof t==`function`){let n=t(e);return n?Array.isArray(n)?n:[n]:[]}let n=li(e,t);if(n==null||n===``)return[];if(Array.isArray(n))return n.filter(e=>e!=null&&e!==``).map(e=>({key:String(e),label:String(e)}));let r=String(n);return[{key:r,label:r}]}var di=(e,t)=>e.label.localeCompare(t.label);function fi({filterKey:e,title:t,selector:n=e,enableAll:r=!1,initial:i,filterFn:a,sortFn:o=di,hideEmpty:s=!1,className:c,style:l}){let{source:u}=ri(),d=oi({exclude:y.useMemo(()=>[e],[e])}),f=y.useMemo(()=>a||((e,t)=>!t||t.size===0?e:e.filter(e=>ui(e,n).some(e=>t.has(e.key)))),[a,n]),ee=ai(y.useMemo(()=>({key:e,title:t??e,initial:i,filterFn:f,hasChanged:e=>!!(e&&e.size>0)}),[e,t,i,f])),p=si(e),ne=y.useMemo(()=>p??new Set,[p]),re=y.useMemo(()=>{let e=new Map;for(let t of u){let r=new Set;for(let i of ui(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t?t.totalCount+=1:e.set(i.key,{label:i.label??i.key,totalCount:1,count:0})}}for(let t of d){let r=new Set;for(let i of ui(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t&&(t.count+=1)}}let t=[];for(let[n,r]of e.entries()){let e=r.count===0&&!ne.has(n);s&&e||t.push({key:n,label:r.label,count:r.count,totalCount:r.totalCount,inactive:e})}return t.sort(o)},[u,d,n,ne,s,o]),m=y.useMemo(()=>re.map(e=>e.key),[re]),ie=m.length>0&&m.every(e=>ne.has(e)),ae=ne.size>0&&!ie,se=y.useCallback((e,t)=>{let n=new Set(ne);t?n.add(e):n.delete(e),ee(n)},[ne,ee]),ce=y.useCallback(e=>{ee(e?new Set(m):new Set)},[m,ee]);return(0,x.jsxs)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-3xs, 0.25rem)`,minWidth:`180px`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,...l},children:[t&&(0,x.jsx)(`div`,{style:{fontSize:`0.8125rem`,fontWeight:600,letterSpacing:`0.01em`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,paddingBottom:`var(--eds-spacing-vertical-3xs, 0.25rem)`,borderBottom:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`},children:t}),(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2px`,maxHeight:`220px`,overflowY:`auto`,paddingRight:`2px`},children:[r&&(0,x.jsxs)(`div`,{"data-filter-option":`all`,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`},children:[(0,x.jsx)(te,{label:`Select all`,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,x.jsx)(oe,{name:`${e}-all`,checked:ie,indeterminate:ae,reducedTouchTarget:!0,onFusionChange:e=>ce(e.detail.checked)})}),(0,x.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:d.length})]}),re.map(e=>{let t=ne.has(e.key);return(0,x.jsxs)(`div`,{"data-filter-option":e.key,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`,opacity:e.inactive?.5:1},children:[(0,x.jsx)(te,{label:e.label,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,x.jsx)(oe,{name:e.key,value:e.key,checked:t,reducedTouchTarget:!0,onFusionChange:t=>se(e.key,t.detail.checked)})}),(0,x.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:e.count})]},e.key)})]})]})}function pi({variant:e=`ghost`,color:t=`primary`,size:n=`sm`,icon:r=`refresh`,disabled:i=!1,className:a,style:o,children:s}){let{clear:c,hasChanges:l}=ci();return(0,x.jsx)(p,{variant:e,color:t,size:n,icon:r,disabled:i||!l,className:a,style:o,"data-filter-clear":``,onFusionClick:c,children:s??`Clear filters`})}var mi={small:`var(--eds-spacing-horizontal-sm, 0.75rem)`,medium:`var(--eds-spacing-horizontal-md, 1rem)`,large:`var(--eds-spacing-horizontal-lg, 1.5rem)`};function hi({spacing:e=`medium`,className:t,style:n,children:r,...i}){return(0,x.jsx)(`div`,{...i,className:t,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(190px, 1fr))`,gap:mi[e],alignItems:`start`,...n},children:r})}var gi=f({tagName:qe,elementClass:He,react:y,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}});function _i(e){return e==null?``:typeof e==`string`||typeof e==`number`||typeof e==`boolean`?String(e):Array.isArray(e)?e.map(_i).join(` `):typeof e==`object`?Object.values(e).map(_i).join(` `):``}function vi(e,t){let n=t.trim().toLowerCase();return n?e.filter(e=>_i(e).toLowerCase().includes(n)):e}function yi({filterKey:e,title:t,label:n,placeholder:r=`Search...`,initial:i=``,filterFn:a,disabled:o=!1,variant:s=`outlined`,className:c,style:l}){let u=a??vi,d=ai(y.useMemo(()=>({key:e,title:t??n??`Search`,initial:i,filterFn:u,hasChanged:e=>!!(e&&e.trim().length>0)}),[e,t,n,i,u])),f=si(e)??``;return(0,x.jsx)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,minWidth:`200px`,...l},children:(0,x.jsx)(gi,{type:`search`,icon:`search`,dense:!0,variant:s,label:n,placeholder:r,disabled:o,value:f,onFusionInput:e=>d(e.detail.value),style:{width:`100%`}})})}function bi(e){if(e==null)return[];if(typeof e==`string`){let t=e.trim();return t?[t]:[]}return e instanceof Set?Array.from(e,e=>String(e)):Array.isArray(e)?e.map(e=>String(e)):[]}function xi({variant:e,color:t,size:n,chips:r,mode:i=`value`,className:a,style:o,...s}){let{filters:c,selections:l,removeSelection:u}=ri(),d=e??r?.variant??`outlined`,f=t??r?.color??`primary`,ee=n??r?.size??`medium`,te=y.useMemo(()=>{let e=[];for(let t of Object.values(c)){let n=bi(l[t.key]);if(n.length===0)continue;let r=t.title??t.key;if(i===`group`)e.push({id:t.key,filterKey:t.key,filterTitle:r,label:`${r} (${n.length})`});else for(let i of n)e.push({id:`${t.key}:${i}`,filterKey:t.key,filterTitle:r,value:typeof l[t.key]==`string`?void 0:i,label:`${r}: ${i}`})}return e},[c,l,i]);return te.length===0?null:(0,x.jsx)(`div`,{...s,className:a,"data-filter-selection-chips":``,style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,...o},children:te.map(e=>(0,x.jsx)(ie,{value:e.id,removable:!0,variant:d,color:f,size:ee,onFusionRemove:()=>u(e.filterKey,e.value),children:e.label},e.id))})}function Si({showBar:e=!0,showSelector:t=!1,showFilters:n=!0,showSelection:r=!0,selectedFilters:i,searchKey:a=`search`,searchPlaceholder:o=`Search...`,searchFn:s,className:c,style:l,children:u,...d}){let[f,ee]=y.useState(n),[ne,re]=y.useState(!1);y.useEffect(()=>{ee(n)},[n]);let m=y.useMemo(()=>{let e=[];return y.Children.forEach(u,t=>{y.isValidElement(t)&&t.props.filterKey&&e.push({key:t.props.filterKey,title:t.props.title??t.props.filterKey,element:t})}),e},[u]),[ie,ae]=y.useState(()=>new Set(i??m.map(e=>e.key)));y.useEffect(()=>{ae(i?new Set(i):e=>{let t=new Set(e),n=!1;for(let e of m)t.has(e.key)||(t.add(e.key),n=!0);return n?t:e})},[m,i]);let se=y.useCallback((e,t)=>{ae(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r})},[]),ce=y.useMemo(()=>m.filter(e=>ie.has(e.key)).map(e=>e.element),[m,ie]),le=r===!0||r===`collapsed`&&!f;return(0,x.jsxs)(`div`,{...d,className:c,"data-filter-panel":``,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-sm, 0.75rem)`,padding:`var(--eds-spacing-inset-md-vertical-squared, 1rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.5rem)`,border:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`,backgroundColor:`var(--eds-color-bg-neutral-surface, #ffffff)`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,boxSizing:`border-box`,...l},children:[e&&(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-sm, 0.75rem)`},children:[(0,x.jsx)(yi,{filterKey:a,title:`Search`,placeholder:o,filterFn:s,style:{flex:`1 1 220px`,maxWidth:`340px`}}),(0,x.jsxs)(`div`,{style:{marginLeft:`auto`,display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`},children:[(0,x.jsx)(pi,{}),t&&m.length>0&&(0,x.jsxs)(tt,{placement:`bottom-end`,show:ne,onClose:()=>re(!1),children:[(0,x.jsx)(p,{variant:`outlined`,size:`sm`,icon:`filter_alt`,onFusionClick:()=>re(e=>!e),children:`Facets`}),(0,x.jsx)(`div`,{slot:`popover`,style:{display:`flex`,flexDirection:`column`,gap:`4px`,minWidth:`170px`},children:m.map(e=>(0,x.jsx)(te,{label:e.title,nowrap:!0,children:(0,x.jsx)(oe,{checked:ie.has(e.key),reducedTouchTarget:!0,onFusionChange:t=>se(e.key,t.detail.checked)})},e.key))})]}),m.length>0&&(0,x.jsx)(p,{variant:`outlined`,size:`sm`,icon:f?`chevron_up`:`chevron_down`,trailingIcon:!0,"data-filter-toggle":``,onFusionClick:()=>ee(e=>!e),children:f?`Hide filters`:`Show filters`})]})]}),le&&(0,x.jsx)(xi,{}),m.length>0&&(0,x.jsxs)(`div`,{"data-filter-facets":``,"data-open":f?`true`:`false`,style:{display:f?`flex`:`none`,flexDirection:`column`,gap:`0.75rem`},children:[e&&(0,x.jsx)(Wr,{color:`subtle`,spacing:`small`}),(0,x.jsx)(`div`,{style:{padding:`var(--eds-spacing-inset-sm-vertical-squared, 0.75rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.25rem)`,backgroundColor:`var(--eds-color-bg-neutral-canvas, #f7f7f7)`},children:(0,x.jsx)(hi,{children:ce})})]})]})}var F=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ci=`fwc-icon-button-toggle`,I=class extends l{constructor(){super(...arguments),this.on=!1,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.ariaLabel=null}static{this.styles=i`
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
        aria-label=${h(n??void 0)}
        @click=${this.handleClick}
      >
        ${this.on?a`<slot name="onIcon">${e?a`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`:a`<slot name="offIcon">${e?a`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`}
      </button>
    `}};F([o({type:Boolean,reflect:!0})],I.prototype,`on`,void 0),F([o({type:String,attribute:`on-icon`})],I.prototype,`onIcon`,void 0),F([o({type:String,attribute:`off-icon`})],I.prototype,`offIcon`,void 0),F([o({type:String,reflect:!0})],I.prototype,`color`,void 0),F([o({type:String,attribute:`on-color`})],I.prototype,`onColor`,void 0),F([o({type:String,attribute:`off-color`})],I.prototype,`offColor`,void 0),F([o({type:String,reflect:!0})],I.prototype,`size`,void 0),F([o({type:Boolean,reflect:!0})],I.prototype,`rounded`,void 0),F([o({type:Boolean,reflect:!0})],I.prototype,`disabled`,void 0),F([o({type:String,attribute:`aria-label`})],I.prototype,`ariaLabel`,void 0),F([o({type:String,attribute:`aria-label-on`})],I.prototype,`ariaLabelOn`,void 0),F([o({type:String,attribute:`aria-label-off`})],I.prototype,`ariaLabelOff`,void 0);function wi(){u(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button-toggle`)&&customElements.define(Ci,I)}pe(),wi();var Ti=f({tagName:_e,elementClass:ue,react:y,events:{onFusionClick:`fusion-click`}}),Ei=f({tagName:Ci,elementClass:I,react:y,events:{onChange:`change`}}),L=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Di=`fwc-image-compare`;function Oi(e){return Number.isFinite(e)?Math.round(Math.min(100,Math.max(0,e))*10)/10:50}var R=class extends l{constructor(){super(...arguments),this.beforeSrc=``,this.afterSrc=``,this.beforeAlt=`Before`,this.afterAlt=`After`,this.beforeLabel=`Before`,this.afterLabel=`After`,this.position=50,this.disabled=!1,this.checkerboard=!0,this.dragging=!1,this.activePointerId=null}static{this.styles=i`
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
  `}willUpdate(e){if(e.has(`position`)){let e=Oi(this.position);e!==this.position&&(this.position=e)}}setPositionAndEmit(e){let t=Oi(e);if(t===this.position)return;this.position=t;let n={position:t};this.dispatchEvent(new CustomEvent(`change`,{detail:n,bubbles:!0,composed:!0}))}updateFromClientX(e){let t=this.stageEl;if(!t)return;let n=t.getBoundingClientRect();if(n.width<=0)return;let r=(e-n.left)/n.width*100;this.setPositionAndEmit(r)}handlePointerDown(e){this.disabled||e.pointerType===`mouse`&&e.button!==0||(this.dragging=!0,this.activePointerId=e.pointerId,this.stageEl?.setPointerCapture?.(e.pointerId),this.dividerEl?.focus(),this.updateFromClientX(e.clientX))}handlePointerMove(e){this.dragging&&!this.disabled&&(this.activePointerId===null||e.pointerId===this.activePointerId)&&this.updateFromClientX(e.clientX)}handlePointerUp(e){this.dragging&&(this.activePointerId===null||e.pointerId===this.activePointerId)&&(this.dragging=!1,this.activePointerId=null,this.stageEl?.hasPointerCapture?.(e.pointerId)&&this.stageEl.releasePointerCapture(e.pointerId))}handleKeyDown(e){if(this.disabled)return;let t=e.shiftKey?10:2,n=null;switch(e.key){case`ArrowLeft`:case`ArrowDown`:n=this.position-t;break;case`ArrowRight`:case`ArrowUp`:n=this.position+t;break;case`Home`:n=0;break;case`End`:n=100;break;default:return}e.preventDefault(),this.setPositionAndEmit(n)}render(){let e=Oi(this.position);return a`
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
    `}};L([o({type:String,attribute:`before-src`})],R.prototype,`beforeSrc`,void 0),L([o({type:String,attribute:`after-src`})],R.prototype,`afterSrc`,void 0),L([o({type:String,attribute:`before-alt`})],R.prototype,`beforeAlt`,void 0),L([o({type:String,attribute:`after-alt`})],R.prototype,`afterAlt`,void 0),L([o({type:String,attribute:`before-label`})],R.prototype,`beforeLabel`,void 0),L([o({type:String,attribute:`after-label`})],R.prototype,`afterLabel`,void 0),L([o({type:Number,reflect:!0})],R.prototype,`position`,void 0),L([o({type:Boolean,reflect:!0})],R.prototype,`disabled`,void 0),L([o({type:Boolean,reflect:!0})],R.prototype,`checkerboard`,void 0),L([n()],R.prototype,`dragging`,void 0),L([g(`.stage`)],R.prototype,`stageEl`,void 0),L([g(`.divider`)],R.prototype,`dividerEl`,void 0);function ki(){typeof customElements<`u`&&!customElements.get(`fwc-image-compare`)&&customElements.define(Di,R)}ki();var Ai=f({tagName:Di,elementClass:R,react:y,events:{onChange:`change`}}),ji=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Mi=`fwc-intersection`,Ni=e=>{if(!e)return;let t=e.split(`,`).map(e=>Number.parseFloat(e.trim())).filter(e=>!Number.isNaN(e));if(t.length!==0)return t.length===1?t[0]:t},Pi=class extends l{constructor(){super(...arguments),this.disabled=!1,this.once=!1}get intersected(){return this.hasAttribute(`intersected`)}get options(){return{rootMargin:this.margin,threshold:this.threshold}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.disabled||this.attachObserver()}disconnectedCallback(){super.disconnectedCallback(),this.detachObserver()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`disabled`,`margin`,`threshold`].includes(e)&&t!==n&&(this.disabled?this.detachObserver():this.isConnected&&this.attachObserver())}attachObserver(){this.detachObserver(),typeof IntersectionObserver<`u`&&(this.observer=new IntersectionObserver(e=>{let t=e[0];if(!t)return;t.isIntersecting?(this.setAttribute(`intersected`,``),this.once&&this.detachObserver()):this.removeAttribute(`intersected`);let n={entry:t,intersected:t.isIntersecting};this.dispatchEvent(new CustomEvent(`intersect`,{detail:n,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-intersect`,{detail:n,bubbles:!0,composed:!0}))},this.options),this.observer.observe(this))}detachObserver(){this.observer?.disconnect(),this.observer=void 0}};ji([o({type:Boolean,reflect:!0})],Pi.prototype,`disabled`,void 0),ji([o({type:Boolean,reflect:!0})],Pi.prototype,`once`,void 0),ji([o({type:String})],Pi.prototype,`margin`,void 0),ji([o({converter:{fromAttribute:Ni}})],Pi.prototype,`threshold`,void 0);function Fi(){typeof customElements<`u`&&!customElements.get(`fwc-intersection`)&&customElements.define(Mi,Pi)}Fi();var Ii=f({tagName:Mi,elementClass:Pi,react:y,events:{onIntersect:`intersect`}}),Li=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ri=`fwc-layout`,zi=class extends l{constructor(){super(...arguments),this.sidebar=!1}static{this.styles=i`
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
    `}};Li([o({type:Boolean,reflect:!0})],zi.prototype,`sidebar`,void 0);function Bi(){typeof customElements<`u`&&!customElements.get(`fwc-layout`)&&customElements.define(Ri,zi)}Bi();var Vi=f({tagName:Ri,elementClass:zi,react:y}),Hi=f({tagName:Fe,elementClass:Ie,react:y,events:{onAction:`action`,onSelected:`selected`}}),Ui=f({tagName:Xe,elementClass:je,react:y}),Wi=f({tagName:Ze,elementClass:Ne,react:y}),Gi=f({tagName:Ve,elementClass:Re,react:y});Ae();var Ki=f({tagName:xe,elementClass:we,react:y,events:{onAction:`action`,onOpened:`opened`,onClosed:`closed`}}),qi=`fwc-page`,Ji=class extends l{static{this.styles=i`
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
    `}};function Yi(){typeof customElements<`u`&&!customElements.get(`fwc-page`)&&customElements.define(qi,Ji)}var Xi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Zi=`fwc-page-header`,Qi=class extends l{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=i`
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
    `}};Xi([o({type:Boolean,reflect:!0})],Qi.prototype,`collapsed`,void 0);function $i(){typeof customElements<`u`&&!customElements.get(`fwc-page-header`)&&customElements.define(Zi,Qi)}Yi(),$i();var ea=f({tagName:qi,elementClass:Ji,react:y}),ta=f({tagName:Zi,elementClass:Qi,react:y}),z=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},na=`fwc-picture`,B=class extends l{constructor(){super(...arguments),this.src=``,this.alt=``,this.position=`center`,this.cover=!1,this.lazy=!1,this.hasLoaded=!1,this.hasError=!1}static{this.styles=i`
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
    `}};z([o({type:String})],B.prototype,`src`,void 0),z([o({type:String})],B.prototype,`alt`,void 0),z([o({type:String,reflect:!0})],B.prototype,`position`,void 0),z([o({type:Boolean,reflect:!0})],B.prototype,`cover`,void 0),z([o({type:Boolean,reflect:!0})],B.prototype,`lazy`,void 0),z([n()],B.prototype,`hasLoaded`,void 0),z([n()],B.prototype,`hasError`,void 0),z([n()],B.prototype,`width`,void 0),z([n()],B.prototype,`height`,void 0);function ra(){typeof customElements<`u`&&!customElements.get(`fwc-picture`)&&customElements.define(na,B)}ra();var ia=f({tagName:na,elementClass:B,react:y});Ye();var aa=f({tagName:Le,elementClass:Me,react:y,events:{onFusionChange:`fusion-change`}}),oa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sa=`fwc-ripple`,V=class extends l{constructor(){super(...arguments),this.primary=!1,this.accent=!1,this.unbounded=!1,this.activated=!1,this.selected=!1,this.disabled=!1}static{this.styles=i`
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
  `}trigger(e,t){if(this.disabled)return;let n=this.shadowRoot?.querySelector(`.surface`);if(!n)return;let r=this.getBoundingClientRect(),i=Math.max(r.width,r.height,24),a=document.createElement(`span`);a.className=`wave`,a.style.width=`${i}px`,a.style.height=`${i}px`;let o=(e??r.width/2)-i/2,s=(t??r.height/2)-i/2;a.style.left=`${o}px`,a.style.top=`${s}px`,n.append(a),a.addEventListener(`animationend`,()=>a.remove(),{once:!0})}render(){return a`<span class="surface" part="surface" aria-hidden="true"></span>`}};oa([o({type:Boolean,reflect:!0})],V.prototype,`primary`,void 0),oa([o({type:Boolean,reflect:!0})],V.prototype,`accent`,void 0),oa([o({type:Boolean,reflect:!0})],V.prototype,`unbounded`,void 0),oa([o({type:Boolean,reflect:!0})],V.prototype,`activated`,void 0),oa([o({type:Boolean,reflect:!0})],V.prototype,`selected`,void 0),oa([o({type:Boolean,reflect:!0})],V.prototype,`disabled`,void 0);function ca(){typeof customElements<`u`&&!customElements.get(`fwc-ripple`)&&customElements.define(sa,V)}ca();var la=f({tagName:sa,elementClass:V,react:y}),H=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ua=`fwc-segmented-control-item`,da=class extends l{constructor(){super(...arguments),this.value=``,this.disabled=!1,this.selected=!1,this.size=`md`,this.fullWidth=!1,this.groupDisabled=!1,this.rovingTabIndex=-1}static{this.styles=i`
    :host {
      display: inline-flex;
      min-width: 0;
      box-sizing: border-box;
    }

    :host([full-width]) {
      flex: 1 1 0;
    }

    button {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-2xs, 6px);
      width: 100%;
      min-width: 0;
      min-height: 32px;
      padding: 0 var(--eds-spacing-horizontal-sm, 14px);
      margin: 0;
      border: 1px solid transparent;
      border-radius: calc(var(--eds-spacing-border-radius-rounded, 6px) - 2px);
      background: transparent;
      color: var(--eds-color-text-neutral-subtle, #565656);
      font-family: inherit;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      box-sizing: border-box;
      transition:
        background-color 120ms ease,
        color 120ms ease,
        border-color 120ms ease,
        box-shadow 120ms ease;
    }

    :host([size='sm']) button {
      min-height: 26px;
      padding: 0 var(--eds-spacing-horizontal-xs, 10px);
      font-size: 0.75rem;
    }

    button:hover:not(:disabled) {
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, rgba(0, 0, 0, 0.04));
    }

    :host([selected]) button {
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-accent-strong, var(--eds-color-text-neutral-strong, #007079));
      border-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      box-shadow:
        0 1px 2px rgba(0, 0, 0, 0.08),
        0 1px 1px rgba(0, 0, 0, 0.04);
      font-weight: 600;
    }

    :host([selected]) button:hover:not(:disabled) {
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -1px;
      z-index: 1;
    }

    button:disabled {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled, #bebebe);
      background-color: transparent;
      box-shadow: none;
    }

    :host([selected]) button:disabled {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      border-color: var(--eds-color-border-disabled, #dcdcdc);
      color: var(--eds-color-text-disabled, #bebebe);
    }

    ::slotted(fwc-icon) {
      --fusion-icon-size: 16px;
      flex-shrink: 0;
    }

    :host([size='sm']) ::slotted(fwc-icon) {
      --fusion-icon-size: 14px;
    }
  `}get isDisabled(){return this.disabled||this.groupDisabled}focus(e){this.buttonEl?.focus(e)}requestSelection(){this.isDisabled||this.dispatchEvent(new CustomEvent(`fwc-segmented-control-item-select`,{detail:{item:this},bubbles:!0,composed:!0}))}handleKeyDown(e){(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),this.requestSelection())}render(){let e=this.isDisabled;return a`
      <button
        part="button"
        type="button"
        role="radio"
        aria-checked=${String(this.selected)}
        aria-disabled=${String(e)}
        ?disabled=${e}
        tabindex=${e?-1:this.rovingTabIndex}
        @click=${this.requestSelection}
        @keydown=${this.handleKeyDown}
      >
        <slot name="icon"></slot>
        <slot></slot>
      </button>
    `}};H([o({type:String,reflect:!0})],da.prototype,`value`,void 0),H([o({type:Boolean,reflect:!0})],da.prototype,`disabled`,void 0),H([o({type:Boolean,reflect:!0})],da.prototype,`selected`,void 0),H([o({type:String,reflect:!0})],da.prototype,`size`,void 0),H([o({type:Boolean,reflect:!0,attribute:`full-width`})],da.prototype,`fullWidth`,void 0),H([o({attribute:!1})],da.prototype,`groupDisabled`,void 0),H([o({attribute:!1})],da.prototype,`rovingTabIndex`,void 0),H([g(`button`)],da.prototype,`buttonEl`,void 0);function fa(){typeof customElements<`u`&&!customElements.get(`fwc-segmented-control-item`)&&customElements.define(ua,da)}var pa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ma=`fwc-segmented-control`,ha=class extends l{constructor(){super(...arguments),this.value=``,this.size=`md`,this.fullWidth=!1,this.disabled=!1,this.label=``,this.handleItemSelect=e=>{e.stopPropagation();let t=e.detail?.item;t&&this.selectItem(t)}}static{this.styles=i`
    :host {
      display: inline-block;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      box-sizing: border-box;
    }

    :host([full-width]) {
      display: block;
      width: 100%;
    }

    .track {
      display: inline-flex;
      align-items: stretch;
      gap: 2px;
      padding: 3px;
      border-radius: var(--eds-spacing-border-radius-rounded, 6px);
      background-color: var(--eds-color-bg-neutral-canvas, #f7f7f7);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      box-sizing: border-box;
    }

    :host([full-width]) .track {
      display: flex;
      width: 100%;
    }

    :host([disabled]) .track {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      border-color: var(--eds-color-border-disabled, #dcdcdc);
    }
  `}get items(){let e=this.shadowRoot?.querySelector(`slot`);if(e){let t=e.assignedElements({flatten:!0}).filter(e=>e instanceof da);if(t.length>0)return t}return Array.from(this.children).filter(e=>e instanceof da)}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-segmented-control-item-select`,this.handleItemSelect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`fwc-segmented-control-item-select`,this.handleItemSelect)}updated(){this.syncItems()}handleSlotChange(){this.syncItems()}syncItems(){let e=this.items;if(e.length===0)return;if(!this.value){let t=e.find(e=>e.selected&&e.value);t&&(this.value=t.value)}let t=e.filter(e=>!this.disabled&&!e.disabled),n=t.find(e=>e.value===this.value)??t[0]??null;for(let t of e)t.size=this.size,t.fullWidth=this.fullWidth,t.groupDisabled=this.disabled,t.selected=!!this.value&&t.value===this.value,t.rovingTabIndex=t===n?0:-1}selectItem(e,t=!1){if(this.disabled||e.disabled)return;let n=e.value,r=n!==this.value;this.value=n,this.syncItems(),t&&e.focus(),r&&this.dispatchEvent(new CustomEvent(`change`,{detail:{value:n},bubbles:!0,composed:!0}))}handleKeyDown(e){if(this.disabled)return;let t=e.key;if(t!==`ArrowLeft`&&t!==`ArrowRight`&&t!==`ArrowUp`&&t!==`ArrowDown`&&t!==`Home`&&t!==`End`)return;let n=this.items.filter(e=>!e.disabled);if(n.length===0)return;e.preventDefault();let r=e.composedPath(),i=n.findIndex(e=>e===document.activeElement||r.includes(e));i<0&&(i=n.findIndex(e=>e.selected)),i<0&&(i=0);let a=i;t===`ArrowRight`||t===`ArrowDown`?a=(i+1)%n.length:t===`ArrowLeft`||t===`ArrowUp`?a=(i-1+n.length)%n.length:t===`Home`?a=0:t===`End`&&(a=n.length-1);let o=n[a];o&&this.selectItem(o,!0)}render(){return a`
      <div
        class="track"
        part="base"
        role="radiogroup"
        aria-label=${this.label||t}
        aria-disabled=${this.disabled?`true`:`false`}
        @keydown=${this.handleKeyDown}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};pa([o({type:String})],ha.prototype,`value`,void 0),pa([o({type:String,reflect:!0})],ha.prototype,`size`,void 0),pa([o({type:Boolean,reflect:!0,attribute:`full-width`})],ha.prototype,`fullWidth`,void 0),pa([o({type:Boolean,reflect:!0})],ha.prototype,`disabled`,void 0),pa([o({type:String})],ha.prototype,`label`,void 0);function ga(){fa(),typeof customElements<`u`&&!customElements.get(`fwc-segmented-control`)&&customElements.define(ma,ha)}ga();var _a=Object.assign(f({tagName:ma,elementClass:ha,react:y,events:{onChange:`change`}}),{Item:f({tagName:ua,elementClass:da,react:y})}),va=f({tagName:Ee,elementClass:Oe,react:y,events:{onSelected:`selected`,onChange:`change`}}),U=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ya=`fwc-side-sheet`,ba=480,xa=24,Sa={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},W=class extends l{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.animated=!0,this.modal=!0,this.minWidth=ba,this.enableFullscreen=!1,this.panelWidth=ba,this.resizing=!1,this.fullscreen=!1,this.hasTitleSlot=!1,this.hasSubtitleSlot=!1,this.hasIndicatorSlot=!1,this.dragStartX=0,this.dragStartWidth=ba,this.handleDocumentKeyDown=e=>{this.open&&this.dismissible&&e.key===`Escape`&&(e.preventDefault(),this.requestClose(`escape`))},this.handleFullscreenChange=()=>{typeof document<`u`&&(!document.fullscreenElement&&this.fullscreen&&this.panelEl?this.fullscreen=!1:document.fullscreenElement===this.panelEl&&(this.fullscreen=!0))},this.handleWindowPointerMove=e=>{if(!this.resizing)return;let t=this.dragStartX-e.clientX;this.panelWidth=this.clampWidth(this.dragStartWidth+t)},this.handleWindowPointerUp=()=>{this.stopPointerResize(!0)}}static{this.styles=i`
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
  `}get isOpen(){return this.open}set isOpen(e){this.open=!!e}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get currentWidth(){return this.clampWidth(this.panelWidth)}get isFullscreen(){return this.fullscreen}connectedCallback(){super.connectedCallback(),this.panelWidth=this.resolveInitialWidth(),typeof document<`u`&&document.addEventListener(`fullscreenchange`,this.handleFullscreenChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.stopPointerResize(!1),typeof document<`u`&&document.removeEventListener(`fullscreenchange`,this.handleFullscreenChange)}willUpdate(e){if(e.has(`width`)||e.has(`minWidth`)||e.has(`maxWidth`)){let t=e.has(`width`)&&this.width!==void 0?this.width:Math.max(this.panelWidth,this.getMinWidth());this.panelWidth=this.clampWidth(t)}}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen()))}show(){this.open=!0}close(e=`api`){this.requestClose(e)}toggleFullscreen(){this.fullscreen?this.exitFullscreen():this.enterFullscreen()}getMinWidth(){return Number.isFinite(this.minWidth)&&this.minWidth>0?this.minWidth:ba}getMaxWidth(){let e=typeof window<`u`&&Number.isFinite(window.innerWidth)&&window.innerWidth>0?window.innerWidth:1/0,t=this.maxWidth!==void 0&&Number.isFinite(this.maxWidth)&&this.maxWidth>0?this.maxWidth:1/0;return Math.max(this.getMinWidth(),Math.min(e,t))}clampWidth(e){let t=this.getMinWidth(),n=this.getMaxWidth();return Math.round(Math.min(n,Math.max(t,e)))}resolveInitialWidth(){let e=this.width!==void 0&&Number.isFinite(this.width)?this.width:this.getMinWidth();return this.clampWidth(e)}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}enterFullscreen(){this.fullscreen=!0,this.panelEl&&typeof this.panelEl.requestFullscreen==`function`&&Promise.resolve(this.panelEl.requestFullscreen()).catch(()=>{})}exitFullscreen(){this.fullscreen=!1,typeof document<`u`&&document.fullscreenElement&&typeof document.exitFullscreen==`function`&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}handleScrimClick(){this.modal&&this.dismissible&&this.requestClose(`backdrop`)}handleCloseClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}handleResizePointerDown(e){if(e.button!==0&&e.pointerType===`mouse`)return;e.preventDefault(),e.stopPropagation(),this.dragStartX=e.clientX,this.dragStartWidth=this.currentWidth,this.resizing=!0,this.activePointerId=e.pointerId;let t=e.currentTarget;if(this.dragHandleEl=t??void 0,t&&typeof t.setPointerCapture==`function`)try{t.setPointerCapture(e.pointerId)}catch{}window.addEventListener(`pointermove`,this.handleWindowPointerMove),window.addEventListener(`pointerup`,this.handleWindowPointerUp),window.addEventListener(`pointercancel`,this.handleWindowPointerUp)}stopPointerResize(e){if(this.resizing){if(window.removeEventListener(`pointermove`,this.handleWindowPointerMove),window.removeEventListener(`pointerup`,this.handleWindowPointerUp),window.removeEventListener(`pointercancel`,this.handleWindowPointerUp),this.dragHandleEl&&this.activePointerId!==void 0&&typeof this.dragHandleEl.releasePointerCapture==`function`)try{this.dragHandleEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragHandleEl=void 0,this.resizing=!1,e&&this.emitResize()}}handleResizeKeyDown(e){if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let t=e.key===`ArrowLeft`?xa:-24,n=this.clampWidth(this.currentWidth+t);n!==this.panelWidth&&(this.panelWidth=n,this.emitResize())}emitResize(){let e={width:this.currentWidth};this.dispatchEvent(new CustomEvent(`resize`,{detail:e,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-resize`,{detail:e,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasTitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="title"]`)),this.hasSubtitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="subtitle"]`)),this.hasIndicatorSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="indicator"]`))}handleTitleSlotChange(e){this.hasTitleSlot=this.slotHasContent(e.target)}handleSubtitleSlotChange(e){this.hasSubtitleSlot=this.slotHasContent(e.target)}handleIndicatorSlotChange(e){this.hasIndicatorSlot=this.slotHasContent(e.target)}renderControls(){return a`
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
        style=${Se(r)}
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
                        style=${Se({backgroundColor:this.indicatorColor})}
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
    `}};U([o({type:Boolean,reflect:!0})],W.prototype,`open`,void 0),U([o({attribute:`is-open`,converter:Sa})],W.prototype,`isOpen`,null),U([o({converter:Sa,reflect:!0})],W.prototype,`dismissible`,void 0),U([o({attribute:`is-dismissable`,converter:Sa})],W.prototype,`isDismissable`,null),U([o({attribute:`animate`,converter:Sa,reflect:!0})],W.prototype,`animated`,void 0),U([o({converter:Sa,reflect:!0})],W.prototype,`modal`,void 0),U([o({type:Number,attribute:`min-width`})],W.prototype,`minWidth`,void 0),U([o({type:Number})],W.prototype,`width`,void 0),U([o({type:Number,attribute:`max-width`})],W.prototype,`maxWidth`,void 0),U([o({type:Boolean,attribute:`enable-fullscreen`,reflect:!0})],W.prototype,`enableFullscreen`,void 0),U([o({type:String})],W.prototype,`heading`,void 0),U([o({type:String,attribute:`sub-heading`})],W.prototype,`subHeading`,void 0),U([o({type:String,attribute:`indicator-color`})],W.prototype,`indicatorColor`,void 0),U([n()],W.prototype,`panelWidth`,void 0),U([n()],W.prototype,`resizing`,void 0),U([n()],W.prototype,`fullscreen`,void 0),U([n()],W.prototype,`hasTitleSlot`,void 0),U([n()],W.prototype,`hasSubtitleSlot`,void 0),U([n()],W.prototype,`hasIndicatorSlot`,void 0),U([g(`.panel`)],W.prototype,`panelEl`,void 0);function Ca(){s({fullscreen:c,fullscreen_exit:d}),pe(),typeof customElements<`u`&&!customElements.get(`fwc-side-sheet`)&&customElements.define(ya,W)}Ca();var wa=f({tagName:ya,elementClass:W,react:y,events:{onClose:`close`,onFusionClose:`fusion-close`,onResize:`resize`,onFusionResize:`fusion-resize`}}),Ta=y.forwardRef(function({animate:e,animated:t,...n},r){let i=e??t;return(0,x.jsx)(wa,{ref:r,...n,animated:i})});function Ea({title:e,children:t,style:n,...r}){return(0,x.jsx)(`h2`,{slot:`title`,style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...n},...r,children:e??t})}function Da({subTitle:e,children:t,style:n,...r}){return(0,x.jsx)(`p`,{slot:`subtitle`,style:{margin:0,fontSize:`0.75rem`,lineHeight:1.4,color:`var(--eds-color-text-neutral-subtle, #565656)`,...n},...r,children:e??t})}function Oa({children:e,style:t,...n}){return(0,x.jsx)(`div`,{slot:`actions`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-3xs, 4px)`,...t},...n,children:e})}function ka({children:e,...t}){return(0,x.jsx)(`div`,{...t,children:e})}function Aa({color:e,style:t,...n}){return(0,x.jsx)(`span`,{slot:`indicator`,style:{display:`block`,width:`8px`,height:`3rem`,marginInlineEnd:`var(--eds-spacing-horizontal-md, 1rem)`,borderRadius:`2px`,backgroundColor:e??`var(--eds-color-bg-accent-fill-emphasis-default, #007079)`,flexShrink:0,...t},...n})}var ja=Object.assign(Ta,{Title:Ea,SubTitle:Da,Actions:Oa,Content:ka,Indicator:Aa});me(),he();var Ma=f({tagName:de,elementClass:ge,react:y}),G=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Na=`fwc-slider`,Pa=0;function Fa(e,t,n){return n<=t?t:Math.min(n,Math.max(t,e))}var K=class extends l{constructor(){super(...arguments),this.inputId=`fwc-slider-${++Pa}`,this.min=0,this.max=100,this.step=1,this.value=50,this.label=``,this.showValue=!1,this.unit=``,this.disabled=!1}static{this.styles=i`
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
  `}focus(e){this.inputEl?.focus(e)}formatDisplayValue(e){return typeof this.outputFormatter==`function`?this.outputFormatter(e):this.unit?`${e}${this.unit}`:String(e)}handleInput(e){if(e.stopPropagation(),this.disabled)return;let t=e.target,n=Number(t.value);Number.isFinite(n)&&(this.value=n),this.dispatchEvent(new CustomEvent(`input`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleChange(e){if(e.stopPropagation(),this.disabled)return;let t=e.target,n=Number(t.value);Number.isFinite(n)&&(this.value=n),this.dispatchEvent(new CustomEvent(`change`,{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){let e=Fa(this.value,this.min,this.max),n=this.max-this.min,r=n>0?(e-this.min)/n*100:0,i=this.formatDisplayValue(e),o=!!this.label||this.showValue,s=this.outputFormatter||this.unit?i:void 0;return a`
      <div class="base" part="base">
        ${o?a`
                <div class="header" part="header">
                  ${this.label?a`<label class="label" part="label" for=${this.inputId}>${this.label}</label>`:t}
                  ${this.showValue?a`<output class="value" part="value" for=${this.inputId}>${i}</output>`:t}
                </div>
              `:t}
        <div class="control">
          <div class="track" part="track" aria-hidden="true">
            <div class="fill" part="fill" style=${Se({width:`${r}%`})}></div>
          </div>
          <input
            id=${this.inputId}
            part="input"
            type="range"
            min=${String(this.min)}
            max=${String(this.max)}
            step=${String(this.step)}
            .value=${String(e)}
            ?disabled=${this.disabled}
            aria-label=${this.label||t}
            aria-valuemin=${String(this.min)}
            aria-valuemax=${String(this.max)}
            aria-valuenow=${String(e)}
            aria-valuetext=${s??t}
            @input=${this.handleInput}
            @change=${this.handleChange}
          />
        </div>
      </div>
    `}};G([o({type:Number})],K.prototype,`min`,void 0),G([o({type:Number})],K.prototype,`max`,void 0),G([o({type:Number})],K.prototype,`step`,void 0),G([o({type:Number})],K.prototype,`value`,void 0),G([o({type:String})],K.prototype,`label`,void 0),G([o({type:Boolean,reflect:!0,attribute:`show-value`})],K.prototype,`showValue`,void 0),G([o({type:String})],K.prototype,`unit`,void 0),G([o({type:Boolean,reflect:!0})],K.prototype,`disabled`,void 0),G([o({attribute:!1})],K.prototype,`outputFormatter`,void 0),G([g(`input`)],K.prototype,`inputEl`,void 0);function Ia(){typeof customElements<`u`&&!customElements.get(`fwc-slider`)&&customElements.define(Na,K)}Ia();var La=f({tagName:Na,elementClass:K,react:y,events:{onInput:`input`,onChange:`change`}}),Ra=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},za=`fwc-split-panel`,Ba=15,Va=85,Ha=160,Ua=600,Wa=2,Ga=10,Ka=16;function q(e,t,n){return Math.min(Math.max(t,n),Math.max(Math.min(t,n),e))}function J(e){return Math.round(e*100)/100}var Y=class extends l{constructor(){super(...arguments),this.orientation=`horizontal`,this.position=50,this.snapThreshold=12,this.disabled=!1,this.label=`Resize panels`,this.dragging=!1}static{this.styles=i`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      box-sizing: border-box;
      --fwc-split-panel-divider-width: 6px;
      --fwc-split-panel-divider-hit-area: 12px;
      --fwc-split-panel-divider-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      --fwc-split-panel-divider-active-color: var(
        --eds-color-bg-accent-fill-emphasis-default,
        #007079
      );
    }

    :host([dragging]) {
      user-select: none;
    }

    .base {
      display: grid;
      width: 100%;
      height: 100%;
      min-width: 0;
      min-height: 0;
      box-sizing: border-box;
    }

    .panel {
      position: relative;
      min-width: 0;
      min-height: 0;
      overflow: auto;
      box-sizing: border-box;
    }

    /* Shield nested iframes and interactive children so they cannot steal drag pointer events */
    :host([dragging]) .panel,
    :host([dragging]) ::slotted(*) {
      pointer-events: none;
    }

    .divider {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2;
      touch-action: none;
      background-color: var(--eds-color-bg-neutral-canvas, transparent);
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
      outline: none;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    .divider::before {
      content: '';
      position: absolute;
      background-color: var(--fwc-split-panel-divider-color);
      transition: background-color 120ms ease;
    }

    /* Expanded invisible hit target for comfortable pointer grabbing */
    .divider::after {
      content: '';
      position: absolute;
    }

    :host(:not([orientation='vertical'])) .divider {
      cursor: col-resize;
    }

    :host(:not([orientation='vertical'])) .divider::before {
      top: 0;
      bottom: 0;
      width: 1px;
    }

    :host(:not([orientation='vertical'])) .divider::after {
      top: 0;
      bottom: 0;
      left: calc((var(--fwc-split-panel-divider-hit-area) - var(--fwc-split-panel-divider-width)) / -2);
      right: calc((var(--fwc-split-panel-divider-hit-area) - var(--fwc-split-panel-divider-width)) / -2);
    }

    :host([orientation='vertical']) .divider {
      cursor: row-resize;
    }

    :host([orientation='vertical']) .divider::before {
      left: 0;
      right: 0;
      height: 1px;
    }

    :host([orientation='vertical']) .divider::after {
      left: 0;
      right: 0;
      top: calc((var(--fwc-split-panel-divider-hit-area) - var(--fwc-split-panel-divider-width)) / -2);
      bottom: calc((var(--fwc-split-panel-divider-hit-area) - var(--fwc-split-panel-divider-width)) / -2);
    }

    .handle {
      position: relative;
      z-index: 1;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--fwc-split-panel-divider-color);
      transition:
        background-color 120ms ease,
        transform 120ms ease;
    }

    :host(:not([orientation='vertical'])) .handle {
      width: 3px;
      height: 28px;
    }

    :host([orientation='vertical']) .handle {
      width: 28px;
      height: 3px;
    }

    .divider:hover:not([aria-disabled='true'])::before,
    .divider:focus-visible:not([aria-disabled='true'])::before,
    :host([dragging]) .divider::before {
      background-color: var(--fwc-split-panel-divider-active-color);
    }

    .divider:hover:not([aria-disabled='true']) .handle,
    .divider:focus-visible:not([aria-disabled='true']) .handle,
    :host([dragging]) .divider .handle {
      background-color: var(--fwc-split-panel-divider-active-color);
    }

    .divider:hover:not([aria-disabled='true']),
    :host([dragging]) .divider {
      background-color: var(--eds-color-bg-accent-fill-muted-default, rgba(0, 112, 121, 0.08));
      color: var(--fwc-split-panel-divider-active-color);
    }

    .divider:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -1px;
    }

    :host([disabled]) .divider {
      cursor: default;
      pointer-events: none;
    }

    :host([disabled]) .divider::before,
    :host([disabled]) .handle {
      background-color: var(--eds-color-border-disabled, #dcdcdc);
    }
  `}get isPixelMode(){return typeof this.positionInPixels==`number`&&Number.isFinite(this.positionInPixels)}get effectiveMin(){return typeof this.min==`number`&&Number.isFinite(this.min)?this.min:this.isPixelMode?Ha:Ba}get effectiveMax(){return typeof this.max==`number`&&Number.isFinite(this.max)?this.max:this.isPixelMode?Ua:Va}getContainerSize(){let e=this.getBoundingClientRect();return this.orientation===`vertical`?e.height:e.width}parseSnapPoints(e){if(!this.snap)return[];let t=[];for(let n of this.snap.trim().split(/\s+/))if(n){if(n.endsWith(`%`)){let r=Number.parseFloat(n.slice(0,-1));Number.isFinite(r)&&e>0&&t.push(r/100*e)}else if(n.endsWith(`px`)){let e=Number.parseFloat(n.slice(0,-2));Number.isFinite(e)&&t.push(e)}else{let r=Number.parseFloat(n);Number.isFinite(r)&&t.push(this.isPixelMode?r:r/100*e)}}return t}applySnap(e,t){let n=this.parseSnapPoints(t);if(n.length===0)return e;let r=e,i=this.snapThreshold;for(let t of n){let n=Math.abs(t-e);n<=i&&(i=n,r=t)}return r}commitPosition(e,t){let n=J(e),r=Math.round(t),i=this.isPixelMode&&this.positionInPixels!==r||this.position!==n;this.position=n,this.isPixelMode&&(this.positionInPixels=r),i&&this.dispatchEvent(new CustomEvent(`reposition`,{detail:{position:n,positionInPixels:r},bubbles:!0,composed:!0}))}updateFromPointerCoordinate(e,t){let n=this.applySnap(e,t);if(this.isPixelMode){let e=t>0?Math.min(this.effectiveMax,t):this.effectiveMax,r=q(n,this.effectiveMin,e),i=t>0?q(r/t*100,0,100):0;this.commitPosition(i,r);return}if(t<=0)return;let r=q(n/t*100,q(this.effectiveMin,0,100),q(this.effectiveMax,0,100)),i=r/100*t;this.commitPosition(r,i)}handlePointerDown(e){this.disabled||e.button!==0||(e.preventDefault(),this.dragging=!0,this.activePointerId=e.pointerId,this.dividerEl?.focus(),this.dividerEl?.setPointerCapture?.(e.pointerId))}handlePointerMove(e){if(!this.dragging||this.disabled)return;let t=this.getBoundingClientRect(),n=this.orientation===`vertical`?t.height:t.width,r=this.orientation===`vertical`?e.clientY-t.top:e.clientX-t.left;this.updateFromPointerCoordinate(r,n)}handlePointerEnd(e){if(this.dragging){if(this.activePointerId!==void 0)try{this.dividerEl?.hasPointerCapture?.(this.activePointerId)&&this.dividerEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragging=!1,e.type===`pointerup`&&e.preventDefault()}}handleKeyDown(e){if(this.disabled)return;let t=this.orientation===`vertical`,n=t?`ArrowUp`:`ArrowLeft`,r=t?`ArrowDown`:`ArrowRight`;if(e.key!==n&&e.key!==r&&e.key!==`Home`&&e.key!==`End`)return;e.preventDefault();let i=this.getContainerSize();if(this.isPixelMode){let t=this.positionInPixels??Ha,a=this.effectiveMin,o=i>0?Math.min(this.effectiveMax,i):this.effectiveMax,s=i>0?Math.max(Ka,Math.round(i*.1)):80,c=e.shiftKey?s:Ka,l=t;e.key===n?l=t-c:e.key===r?l=t+c:e.key===`Home`?l=a:e.key===`End`&&(l=o);let u=q(l,a,o),d=i>0?q(u/i*100,0,100):0;this.commitPosition(d,u);return}let a=q(this.effectiveMin,0,100),o=q(this.effectiveMax,0,100),s=q(this.position,a,o),c=e.shiftKey?Ga:Wa,l=s;e.key===n?l=s-c:e.key===r?l=s+c:e.key===`Home`?l=a:e.key===`End`&&(l=o);let u=q(l,a,o),d=i>0?u/100*i:0;this.commitPosition(u,d)}render(){let e=this.isPixelMode,n=e?this.effectiveMin:q(this.effectiveMin,0,100),r=e?this.effectiveMax:q(this.effectiveMax,0,100),i=q(e?this.positionInPixels??n:this.position,n,r),o=`${e?`${i}px`:`max(0px, calc(${i}% - var(--fwc-split-panel-divider-width, 6px) / 2))`} var(--fwc-split-panel-divider-width, 6px) minmax(0, 1fr)`,s=this.orientation===`vertical`?{gridTemplateRows:o,gridTemplateColumns:`minmax(0, 1fr)`}:{gridTemplateColumns:o,gridTemplateRows:`minmax(0, 1fr)`},c=this.orientation===`vertical`?`horizontal`:`vertical`;return a`
      <div class="base" part="base" style=${Se(s)}>
        <div class="panel start" part="start">
          <slot name="start"></slot>
        </div>
        <div
          class="divider"
          part="divider"
          role="separator"
          tabindex=${this.disabled?-1:0}
          aria-label=${this.label||t}
          aria-orientation=${c}
          aria-valuenow=${Math.round(i)}
          aria-valuemin=${Math.round(n)}
          aria-valuemax=${Math.round(r)}
          aria-disabled=${this.disabled?`true`:`false`}
          @pointerdown=${this.handlePointerDown}
          @pointermove=${this.handlePointerMove}
          @pointerup=${this.handlePointerEnd}
          @pointercancel=${this.handlePointerEnd}
          @lostpointercapture=${this.handlePointerEnd}
          @keydown=${this.handleKeyDown}
        >
          <slot name="divider">
            <span class="handle" part="handle" aria-hidden="true"></span>
          </slot>
        </div>
        <div class="panel end" part="end">
          <slot name="end"></slot>
        </div>
      </div>
    `}};Ra([o({type:String,reflect:!0})],Y.prototype,`orientation`,void 0),Ra([o({type:Number})],Y.prototype,`position`,void 0),Ra([o({type:Number,attribute:`position-in-pixels`})],Y.prototype,`positionInPixels`,void 0),Ra([o({type:Number})],Y.prototype,`min`,void 0),Ra([o({type:Number})],Y.prototype,`max`,void 0),Ra([o({type:String})],Y.prototype,`snap`,void 0),Ra([o({type:Number,attribute:`snap-threshold`})],Y.prototype,`snapThreshold`,void 0),Ra([o({type:Boolean,reflect:!0})],Y.prototype,`disabled`,void 0),Ra([o({type:String})],Y.prototype,`label`,void 0),Ra([o({type:Boolean,reflect:!0})],Y.prototype,`dragging`,void 0),Ra([g(`.divider`)],Y.prototype,`dividerEl`,void 0);function qa(){typeof customElements<`u`&&!customElements.get(`fwc-split-panel`)&&customElements.define(za,Y)}qa();var Ja=f({tagName:za,elementClass:Y,react:y,events:{onReposition:`reposition`}}),Ya=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Xa=`fwc-step`,Za=class extends l{constructor(){super(...arguments),this.stepKey=``,this.title=``,this.disabled=!1,this.done=!1,this.active=!1}static{this.styles=i`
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
    `}};Ya([o({type:String,reflect:!0,attribute:`step-key`})],Za.prototype,`stepKey`,void 0),Ya([o({type:String,reflect:!0})],Za.prototype,`title`,void 0),Ya([o({type:String,reflect:!0})],Za.prototype,`description`,void 0),Ya([o({type:Boolean,reflect:!0})],Za.prototype,`disabled`,void 0),Ya([o({type:Boolean,reflect:!0})],Za.prototype,`done`,void 0),Ya([o({type:Number,reflect:!0})],Za.prototype,`position`,void 0),Ya([o({type:String,reflect:!0})],Za.prototype,`badge`,void 0),Ya([o({type:Boolean,reflect:!0})],Za.prototype,`active`,void 0);function Qa(){typeof customElements<`u`&&!customElements.get(`fwc-step`)&&customElements.define(Xa,Za)}var X=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},$a=`fwc-stepper`,eo=class extends l{constructor(){super(...arguments),this.forceOrder=!1,this.hideNavButtons=!1,this.verticalSteps=!1,this.horizontalTitle=!1,this.divider=!1,this.currentStepKey=``,this.stepsVersion=0,this.handleStepUpdated=e=>{e.stopPropagation(),this.stepsVersion+=1}}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-step-updated`,this.handleStepUpdated)}disconnectedCallback(){this.removeEventListener(`fwc-step-updated`,this.handleStepUpdated),super.disconnectedCallback()}willUpdate(e){e.has(`stepKey`)&&this.stepKey!==void 0?this.currentStepKey=this.stepKey:e.has(`initialStepKey`)&&this.stepKey===void 0&&!this.currentStepKey&&this.initialStepKey&&(this.currentStepKey=this.initialStepKey)}updated(){this.syncStepElements()}get activeStepKey(){return this.stepKey===void 0?this.currentStepKey?this.currentStepKey:this.initialStepKey?this.initialStepKey:this.getStepElements()[0]?.stepKey??``:this.stepKey}next(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.find(e=>e.position>t.position&&!e.disabled);n&&this.selectStep(n.key)}previous(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.filter(e=>e.position<t.position&&!e.disabled),r=n[n.length-1];r&&this.selectStep(r.key)}goToStep(e){let t=this.getResolvedSteps().find(t=>t.key===e);t&&!t.disabled&&this.selectStep(t.key)}handleSlotChange(){let e=this.getStepElements();if(!this.currentStepKey&&this.stepKey===void 0){let t=this.initialStepKey&&e.some(e=>e.stepKey===this.initialStepKey)?this.initialStepKey:e[0]?.stepKey??``;t&&(this.currentStepKey=t)}this.stepsVersion+=1,this.syncStepElements()}getStepElements(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===Xa)}getResolvedSteps(){let e=this.getStepElements(),t=this.activeStepKey,n=e.findIndex(e=>e.stepKey===t),r=n===-1?0:n,i=r+1;return e.map((e,t)=>{let n=e.position??t+1,a=t===r,o=this.forceOrder?n<i:!!e.done;return{element:e,key:e.stepKey||`step-${n}`,title:e.title,description:e.description,position:n,disabled:!!e.disabled,done:o,active:a,customBadge:e.getCustomBadgeText()}})}syncStepElements(){let e=this.getResolvedSteps();for(let t of e)t.element.active!==t.active&&(t.element.active=t.active)}selectStep(e){let t=this.getResolvedSteps(),n=t.find(t=>t.key===e);if(!n||n.disabled||n.key===this.activeStepKey)return;this.stepKey===void 0&&(this.currentStepKey=e);let r=t.map(e=>({key:e.key,position:e.position,disabled:e.disabled,done:this.forceOrder?e.position<n.position:e.done}));this.dispatchEvent(new CustomEvent(`change`,{detail:{stepKey:e,allSteps:r},bubbles:!0,composed:!0}))}handleStepClick(e){this.forceOrder||e.disabled||this.selectStep(e.key)}renderBadge(e){let t=e.disabled?`disabled`:e.active?`active`:e.done?`done`:`default`,n=e.customBadge?e.customBadge:e.done?a`<fwc-icon name="done"></fwc-icon>`:e.position;return a`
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
    `}};X([o({type:String,attribute:`step-key`})],eo.prototype,`stepKey`,void 0),X([o({type:String,attribute:`initial-step-key`})],eo.prototype,`initialStepKey`,void 0),X([o({type:Boolean,reflect:!0,attribute:`force-order`})],eo.prototype,`forceOrder`,void 0),X([o({type:Boolean,reflect:!0,attribute:`hide-nav-buttons`})],eo.prototype,`hideNavButtons`,void 0),X([o({type:Boolean,reflect:!0,attribute:`vertical-steps`})],eo.prototype,`verticalSteps`,void 0),X([o({type:Boolean,reflect:!0,attribute:`horizontal-title`})],eo.prototype,`horizontalTitle`,void 0),X([o({type:Boolean,reflect:!0})],eo.prototype,`divider`,void 0),X([n()],eo.prototype,`currentStepKey`,void 0),X([n()],eo.prototype,`stepsVersion`,void 0);function to(){u(),Qa(),typeof customElements<`u`&&!customElements.get(`fwc-stepper`)&&customElements.define($a,eo)}to(),Qa();var no=f({tagName:$a,elementClass:eo,react:y,events:{onStepChange:`change`}}),ro=f({tagName:Xa,elementClass:Za,react:y});function io({onChange:e,forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,children:c,className:l,style:u}){let d=y.useCallback(t=>{e?.(t.detail.stepKey,t.detail.allSteps)},[e]);return(0,x.jsx)(no,{forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,onStepChange:d,className:l,style:u,children:c})}function ao({title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,children:s,className:c,style:l}){return(0,x.jsx)(ro,{title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,className:c,style:l,children:s})}var oo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},so=`fwc-table`,co=class extends l{constructor(){super(...arguments),this.dense=!1,this.striped=!1,this.stickyHeader=!1,this.bordered=!1,this.caption=``}static{this.styles=i`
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
    `}};oo([o({type:Boolean,reflect:!0})],co.prototype,`dense`,void 0),oo([o({type:Boolean,reflect:!0})],co.prototype,`striped`,void 0),oo([o({type:Boolean,reflect:!0,attribute:`sticky-header`})],co.prototype,`stickyHeader`,void 0),oo([o({type:Boolean,reflect:!0})],co.prototype,`bordered`,void 0),oo([o({type:String,reflect:!0})],co.prototype,`caption`,void 0);function lo(){typeof customElements<`u`&&!customElements.get(`fwc-table`)&&customElements.define(so,co)}var uo=`fwc-table-body`,fo=class extends l{static{this.styles=i`
    :host {
      display: table-row-group;
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`rowgroup`)}render(){return a`<slot></slot>`}};function po(){typeof customElements<`u`&&!customElements.get(`fwc-table-body`)&&customElements.define(uo,fo)}var mo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ho=`fwc-table-cell`,go=class extends l{constructor(){super(...arguments),this.align=`left`,this.numeric=!1}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`cell`)}render(){return a`<slot></slot>`}};mo([o({type:String,reflect:!0})],go.prototype,`align`,void 0),mo([o({type:Boolean,reflect:!0})],go.prototype,`numeric`,void 0);function _o(){typeof customElements<`u`&&!customElements.get(`fwc-table-cell`)&&customElements.define(ho,go)}var vo=`fwc-table-head`,yo=class extends l{static{this.styles=i`
    :host {
      display: table-header-group;
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`rowgroup`)}render(){return a`<slot></slot>`}};function bo(){typeof customElements<`u`&&!customElements.get(`fwc-table-head`)&&customElements.define(vo,yo)}var xo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},So=`fwc-table-header-cell`,Co=class extends l{constructor(){super(...arguments),this.sortable=!1,this.sortDirection=`none`,this.align=`left`,this.column=``,this.handleClick=()=>{this.triggerSort()},this.handleKeyDown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.triggerSort())}}static{this.styles=i`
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
      `}};xo([o({type:Boolean,reflect:!0})],Co.prototype,`sortable`,void 0),xo([o({type:String,reflect:!0,attribute:`sort-direction`})],Co.prototype,`sortDirection`,void 0),xo([o({type:String,reflect:!0})],Co.prototype,`align`,void 0),xo([o({type:String,reflect:!0})],Co.prototype,`column`,void 0);function wo(){typeof customElements<`u`&&!customElements.get(`fwc-table-header-cell`)&&customElements.define(So,Co)}var To=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Eo=`fwc-table-row`,Do=class extends l{constructor(){super(...arguments),this.selected=!1,this.interactive=!1}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`row`),this.syncAria()}willUpdate(){this.syncAria()}syncAria(){this.selected?this.setAttribute(`aria-selected`,`true`):this.removeAttribute(`aria-selected`)}render(){return a`<slot></slot>`}};To([o({type:Boolean,reflect:!0})],Do.prototype,`selected`,void 0),To([o({type:Boolean,reflect:!0})],Do.prototype,`interactive`,void 0);function Oo(){typeof customElements<`u`&&!customElements.get(`fwc-table-row`)&&customElements.define(Eo,Do)}lo(),bo(),po(),Oo(),wo(),_o();var ko=Object.assign(f({tagName:so,elementClass:co,react:y,events:{onSort:`sort`}}),{Head:f({tagName:vo,elementClass:yo,react:y}),Body:f({tagName:uo,elementClass:fo,react:y}),Row:f({tagName:Eo,elementClass:Do,react:y}),HeaderCell:f({tagName:So,elementClass:Co,react:y,events:{onSort:`sort`}}),Cell:f({tagName:ho,elementClass:go,react:y})}),Ao=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},jo=`fwc-tab`,Mo=0,No=class extends l{constructor(){super(...arguments),this.title=``,this.align=`left`,this.disabled=!1,this.active=!1,this.handleHostClick=e=>{this.disabled?(e.preventDefault(),e.stopPropagation()):this.dispatchEvent(new CustomEvent(`fwc-tab-select`,{detail:{tab:this},bubbles:!0,composed:!0}))}}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tab`),this.id||=(Mo+=1,`fwc-tab-${Mo}`),this.syncSlot(),this.syncAria(),this.addEventListener(`click`,this.handleHostClick)}disconnectedCallback(){this.removeEventListener(`click`,this.handleHostClick),super.disconnectedCallback()}willUpdate(){this.syncSlot(),this.syncAria()}syncSlot(){let e=this.align===`right`?`tab-right`:`tab`;this.getAttribute(`slot`)!==e&&this.setAttribute(`slot`,e)}syncAria(){this.setAttribute(`aria-selected`,this.active?`true`:`false`),this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.setAttribute(`tabindex`,!this.disabled&&this.active?`0`:`-1`)}render(){return a`
      <span class="label" part="label">
        <slot>${this.title}</slot>
      </span>
    `}};Ao([o({type:String,reflect:!0,attribute:`tab-key`})],No.prototype,`tabKey`,void 0),Ao([o({type:String,reflect:!0})],No.prototype,`title`,void 0),Ao([o({type:String,reflect:!0})],No.prototype,`align`,void 0),Ao([o({type:Boolean,reflect:!0})],No.prototype,`disabled`,void 0),Ao([o({type:Boolean,reflect:!0})],No.prototype,`active`,void 0);function Po(){typeof customElements<`u`&&!customElements.get(`fwc-tab`)&&customElements.define(jo,No)}var Fo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Io=`fwc-tab-panel`,Lo=0,Ro=class extends l{constructor(){super(...arguments),this.active=!1}static{this.styles=i`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      padding-top: var(--fwc-tab-panel-padding-top, var(--eds-spacing-vertical-md, 16px));
    }

    :host(:not([active])) {
      display: none;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tabpanel`),this.id||=(Lo+=1,`fwc-tab-panel-${Lo}`),this.hasAttribute(`slot`)||this.setAttribute(`slot`,`panel`),this.syncVisibility()}willUpdate(){this.syncVisibility()}syncVisibility(){this.hidden=!this.active}render(){return a`<slot></slot>`}};Fo([o({type:String,reflect:!0,attribute:`tab-key`})],Ro.prototype,`tabKey`,void 0),Fo([o({type:Boolean,reflect:!0})],Ro.prototype,`active`,void 0);function zo(){typeof customElements<`u`&&!customElements.get(`fwc-tab-panel`)&&customElements.define(Io,Ro)}var Bo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Vo=`fwc-tabs`,Ho={fromAttribute:e=>e!==null&&e!==`false`,toAttribute:e=>e?``:null},Uo=class extends l{constructor(){super(...arguments),this.activeIndex=0,this.variant=`default`,this.scrollable=!1,this.displayLine=!0,this.initializedUrlSync=!1,this.handlePopState=()=>{let e=this.readUrlParamValue();if(e===null)return;let t=this.resolveTabIndex(e);t!==-1&&t!==this.activeIndex&&this.activateIndex(t,{emit:!0,focus:!1,syncUrl:!1})},this.handleTabSelectEvent=e=>{e.stopPropagation();let t=this.getOrderedTabs().indexOf(e.detail.tab);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})},this.handleKeyDown=e=>{if(e.defaultPrevented)return;let t=this.getOrderedTabs();if(t.length===0)return;let n=e.composedPath(),r=this.shadowRoot?.querySelector(`[role="tablist"]`),i=t.findIndex(e=>n.includes(e));if(!(i!==-1||r&&n.includes(r)))return;let a=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0,o=i===-1?a:i,s;switch(e.key){case`ArrowRight`:s=this.findNextEnabledIndex(t,o,1);break;case`ArrowLeft`:s=this.findNextEnabledIndex(t,o,-1);break;case`Home`:s=t.findIndex(e=>!e.disabled);break;case`End`:for(let e=t.length-1;e>=0;--e)if(!t[e]?.disabled){s=e;break}break;case`Enter`:case` `:i!==-1&&!t[i]?.disabled&&(e.preventDefault(),this.activateIndex(i,{emit:!0,focus:!0}));return;default:return}s!==void 0&&s!==-1&&(e.preventDefault(),this.activateIndex(s,{emit:!0,focus:!0}))}}static{this.styles=i`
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
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.addEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.addEventListener(`popstate`,this.handlePopState)}disconnectedCallback(){this.removeEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.removeEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.removeEventListener(`popstate`,this.handlePopState),super.disconnectedCallback()}firstUpdated(){this.initializeFromUrlOrProps(),this.syncChildren()}updated(e){if(super.updated(e),e.has(`activeTab`)||e.has(`activeIndex`)||e.has(`urlParam`)){if(e.has(`urlParam`)&&this.urlParam&&!this.initializedUrlSync)this.initializeFromUrlOrProps();else if(e.has(`activeTab`)&&this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&e!==this.activeIndex&&(this.activeIndex=e)}else if(e.has(`activeIndex`)){let e=this.getOrderedTabs()[this.activeIndex];e&&(this.activeTab=e.tabKey??this.activeIndex)}this.syncChildren()}}selectTab(e){let t=this.resolveTabIndex(e);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})}getOrderedTabs(){let e=Array.from(this.children).filter(e=>e.tagName.toLowerCase()===jo),t=[],n=[];for(let r of e)r.align===`right`?n.push(r):t.push(r);return[...t,...n]}getPanels(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===Io)}resolveTabIndex(e){let t=this.getOrderedTabs();if(t.length===0)return-1;if(typeof e==`string`){let n=t.findIndex(t=>t.tabKey===e);if(n!==-1)return n;if(/^\d+$/.test(e)){let n=Number.parseInt(e,10);if(n>=0&&n<t.length)return n}return-1}return typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<t.length?e:-1}readUrlParamValue(){if(!this.urlParam||typeof window>`u`)return null;try{return new URLSearchParams(window.location.search).get(this.urlParam)}catch{return null}}writeUrlParamValue(e){if(this.urlParam&&typeof window<`u`&&window.history?.replaceState)try{let t=new URL(window.location.href);t.searchParams.set(this.urlParam,e),window.history.replaceState(window.history.state,``,t.toString())}catch{}}initializeFromUrlOrProps(){let e=this.getOrderedTabs();if(e.length!==0){if(!this.initializedUrlSync&&this.urlParam){this.initializedUrlSync=!0;let t=this.readUrlParamValue();if(t!==null){let n=this.resolveTabIndex(t);if(n!==-1){this.activeIndex=n,this.activeTab=e[n]?.tabKey??n;return}}}if(this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&(this.activeIndex=e)}else typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)||(this.activeIndex=0)}}handleSlotChange(){this.getOrderedTabs().length!==0&&(this.initializeFromUrlOrProps(),this.syncChildren())}activateIndex(e,t){let n=this.getOrderedTabs()[e];if(!n||n.disabled)return;let r=e!==this.activeIndex;this.activeIndex=e,this.activeTab=n.tabKey??e,this.syncChildren(),t.focus&&(n.focus(),n.scrollIntoView?.({block:`nearest`,inline:`nearest`})),t.syncUrl!==!1&&this.urlParam&&this.writeUrlParamValue(n.tabKey??String(e)),t.emit&&r&&this.dispatchEvent(new CustomEvent(`change`,{detail:{index:e,...n.tabKey===void 0?{}:{tabKey:n.tabKey}},bubbles:!0,composed:!0}))}syncChildren(){let e=this.getOrderedTabs(),t=this.getPanels();if(e.length===0)return;let n=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0;(n<0||n>=e.length)&&(n=0);let r=e[n]?.tabKey;e.forEach((e,r)=>{e.active=r===n;let i=e.tabKey===void 0?t[r]:t.find(t=>t.tabKey===e.tabKey)??t[r];i&&(i.id&&e.setAttribute(`aria-controls`,i.id),e.id&&i.setAttribute(`aria-labelledby`,e.id))}),t.forEach((e,t)=>{e.active=r!==void 0&&e.tabKey!==void 0?e.tabKey===r:t===n})}findNextEnabledIndex(e,t,n){let r=e.length;for(let i=1;i<=r;i+=1){let a=(t+n*i+r)%r;if(!e[a]?.disabled)return a}return t}render(){let e=this.panelHeight?`height: ${this.panelHeight}; overflow-y: auto; overflow-x: hidden;`:``;return a`
      <div class="tablist" role="tablist" part="tablist" @keydown=${this.handleKeyDown}>
        <slot name="tab" @slotchange=${this.handleSlotChange}></slot>
        <span class="spacer" aria-hidden="true"></span>
        <slot name="tab-right" @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div class="panels" part="panels" style=${e}>
        <slot name="panel" @slotchange=${this.handleSlotChange}></slot>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};Bo([o({type:Number,reflect:!0,attribute:`active-index`})],Uo.prototype,`activeIndex`,void 0),Bo([o({attribute:`active-tab`})],Uo.prototype,`activeTab`,void 0),Bo([o({type:String,reflect:!0})],Uo.prototype,`variant`,void 0),Bo([o({type:Boolean,reflect:!0})],Uo.prototype,`scrollable`,void 0),Bo([o({reflect:!0,attribute:`display-line`,converter:Ho})],Uo.prototype,`displayLine`,void 0),Bo([o({type:String,attribute:`panel-height`})],Uo.prototype,`panelHeight`,void 0),Bo([o({type:String,attribute:`url-param`})],Uo.prototype,`urlParam`,void 0);function Wo(){Po(),zo(),typeof customElements<`u`&&!customElements.get(`fwc-tabs`)&&customElements.define(Vo,Uo)}Wo(),Po(),zo();var Go=f({tagName:Vo,elementClass:Uo,react:y,events:{onChange:`change`}}),Ko=f({tagName:jo,elementClass:No,react:y}),qo=f({tagName:Io,elementClass:Ro,react:y}),Jo=y.createContext(void 0);function Yo({id:e,tabKey:t,title:n,right:r,align:i,disabled:a,active:o,children:s,className:c,style:l}){return(0,x.jsx)(Ko,{tabKey:t??e,title:typeof n==`string`?n:void 0,align:i??(r?`right`:`left`),disabled:a,active:o,className:c,style:l,children:n??s})}var Xo=qo;function Zo(e){return y.isValidElement(e)&&e.type===Yo}function Qo(e){return y.isValidElement(e)&&e.type===Xo}function $o(e){if(e!==void 0)return typeof e==`number`?`${e}px`:e}function es({activeIndex:e,activeTab:t,variant:n=`default`,scrollable:r=!1,displayLine:i=!0,panelHeight:a,height:o,urlParam:s,onChange:c,children:l,className:u,style:d}){let f=y.useContext(Jo),ee=y.Children.toArray(l),te=ee.some(Qo),p=ee.filter(Zo),ne=!te&&p.length>0&&p.every(e=>e.props.title!==void 0||e.props.component!==void 0||e.props.children!==void 0),re=y.useMemo(()=>{if(!ne)return[];let e=[],t=[];for(let n of p)n.props.right||n.props.align===`right`?t.push(n):e.push(n);return[...e,...t]},[ne,p]),m=y.useMemo(()=>(ne?re:p).map((e,t)=>e.props.tabKey??e.props.id??String(t)).join(`\0`),[ne,re,p]),ie=f?.registerTabs;y.useEffect(()=>{if(!ie)return;let e=m?m.split(`\0`):[];ie(e)},[ie,m]);let ae=e??(f?f.activeTab:void 0),oe=t??(f?f.activeTabKey:void 0),se=s??f?.urlParam,ce=$o(a??o),le=y.useCallback(e=>{f&&(e.detail.tabKey===void 0?f.setActiveTabIndex(e.detail.index):f.setActiveTab(e.detail.tabKey)),c?.(e)},[f,c]),ue={...ae===void 0?{}:{activeIndex:ae},...oe===void 0?{}:{activeTab:oe},variant:n,scrollable:r,displayLine:i,panelHeight:ce,urlParam:se,onChange:le,className:u,style:d};return ne?(0,x.jsxs)(Go,{...ue,children:[re.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`,r=e.props.align??(e.props.right?`right`:`left`);return(0,x.jsx)(Ko,{tabKey:n,align:r,disabled:e.props.disabled,className:e.props.className,style:e.props.style,children:e.props.title??n},`${n}-tab`)}),re.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`;return(0,x.jsx)(qo,{tabKey:n,children:e.props.component??e.props.children},`${n}-panel`)})]}):(0,x.jsx)(Go,{...ue,children:l})}var ts=f({tagName:ke,elementClass:Te,react:y,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),ns=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},rs=`fwc-tooltip`,is=0;function as(e){let t=e.split(`-`)[0];return t===`bottom`||t===`left`||t===`right`?t:`top`}function os(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var ss=class extends l{constructor(){super(...arguments),this.tooltipId=`fwc-tooltip-${++is}`,this.tooltipTitleValue=``,this.content=``,this.placement=`top`,this.enterDelay=250,this.disabled=!1,this.open=!1,this.resolvedPlacement=`top`,this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&(this.clearEnterTimer(),this.setOpenState(!1))}}static{this.styles=i`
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
  `}get title(){return this.tooltipTitleValue}set title(e){let t=e??``,n=this.tooltipTitleValue;n!==t&&(this.tooltipTitleValue=t,this.requestUpdate(`title`,n)),this.hasAttribute(`title`)&&this.removeAttribute(`title`)}attributeChangedCallback(e,t,n){e===`title`?n!==null&&(this.title=n):super.attributeChangedCallback(e,t,n)}connectedCallback(){super.connectedCallback();let e=this.getAttribute(`title`);e!==null&&(this.title=e)}disconnectedCallback(){super.disconnectedCallback(),this.clearEnterTimer(),this.stopPositioning(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}updated(e){e.has(`disabled`)&&this.disabled&&(this.clearEnterTimer(),this.open&&=!1),(e.has(`open`)||e.has(`disabled`)||e.has(`placement`)||e.has(`content`)||e.has(`title`))&&(this.isEffectivelyOpen?(this.startPositioning(),document.addEventListener(`keydown`,this.handleDocumentKeyDown)):(this.stopPositioning(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown)))}get effectiveText(){return this.content||this.tooltipTitleValue}get hasContent(){return this.effectiveText.length>0||os(this,`content`)}get isEffectivelyOpen(){return this.open&&!this.disabled&&this.hasContent}clearEnterTimer(){this.enterTimer!==void 0&&(clearTimeout(this.enterTimer),this.enterTimer=void 0)}setOpenState(e){if(e&&(this.disabled||!this.hasContent)||this.open===e)return;this.open=e;let t={open:this.open};this.dispatchEvent(new CustomEvent(`toggle`,{detail:t,bubbles:!0,composed:!0}))}startPositioning(){if(this.stopPositioning(),!this.triggerEl||!this.tooltipEl)return;let e=this.triggerEl,t=this.tooltipEl,n=this.arrowEl,r=()=>{let r=[Be(8),Pe(),Je({padding:8}),...n?[ze({element:n,padding:6})]:[]];Ke(e,t,{placement:this.placement,strategy:`fixed`,middleware:r}).then(({x:e,y:r,placement:i,middlewareData:a})=>{t.style.left=`${Math.round(e)}px`,t.style.top=`${Math.round(r)}px`;let o=as(i);if(this.resolvedPlacement!==o&&(this.resolvedPlacement=o),n&&a.arrow){let{x:e,y:t}=a.arrow,r={top:`bottom`,bottom:`top`,left:`right`,right:`left`}[o];n.style.left=e==null?``:`${Math.round(e)}px`,n.style.top=t==null?``:`${Math.round(t)}px`,n.style.right=``,n.style.bottom=``,n.style[r]=`-4px`}})};this.cleanupAutoUpdate=Ue(e,t,r),r()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}handlePointerEnter(){if(this.disabled||!this.hasContent)return;this.clearEnterTimer();let e=Number.isFinite(this.enterDelay)?Math.max(0,this.enterDelay):250;e===0?this.setOpenState(!0):this.enterTimer=setTimeout(()=>{this.enterTimer=void 0,this.setOpenState(!0)},e)}handlePointerLeave(){this.clearEnterTimer(),this.setOpenState(!1)}handleFocusIn(){this.clearEnterTimer(),this.setOpenState(!0)}handleFocusOut(){this.clearEnterTimer(),this.setOpenState(!1)}handleContentSlotChange(){this.requestUpdate()}render(){let e=this.isEffectivelyOpen,n=this.hasContent&&!this.disabled?this.tooltipId:t;return a`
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
    `}};ns([o({type:String})],ss.prototype,`content`,void 0),ns([o({type:String,attribute:`title`,noAccessor:!0})],ss.prototype,`title`,null),ns([o({type:String,reflect:!0})],ss.prototype,`placement`,void 0),ns([o({type:Number,attribute:`enter-delay`})],ss.prototype,`enterDelay`,void 0),ns([o({type:Boolean,reflect:!0})],ss.prototype,`disabled`,void 0),ns([o({type:Boolean,reflect:!0})],ss.prototype,`open`,void 0),ns([n()],ss.prototype,`resolvedPlacement`,void 0),ns([g(`.trigger`)],ss.prototype,`triggerEl`,void 0),ns([g(`.tooltip`)],ss.prototype,`tooltipEl`,void 0),ns([g(`.arrow`)],ss.prototype,`arrowEl`,void 0);function cs(){typeof customElements<`u`&&!customElements.get(`fwc-tooltip`)&&customElements.define(rs,ss)}cs();var ls=f({tagName:rs,elementClass:ss,react:y,events:{onToggle:`toggle`}}),us=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ds=`fwc-typography`,fs={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,ingress:`p`,body_short:`p`,body_long:`p`,body_short_bold:`p`,body_short_italic:`p`,body_short_link:`p`,body_long_bold:`p`,body_long_italic:`p`,body_long_link:`p`,caption:`span`,overline:`span`,meta:`span`},ps=class extends l{constructor(){super(...arguments),this.variant=`body_short`,this.bold=!1,this.italic=!1,this.noWrap=!1,this.nowrap=!1}static{this.styles=i`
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
  `}resolveTag(){return this.as?this.as:fs[this.variant]??`p`}resolveTone(){let e=this.tone??this.color;if(e)return e;if(this.variant!==`body_short_link`&&this.variant!==`body_long_link`)return`default`}willUpdate(){let e=this.resolveTag(),t=this.lines,n=typeof t==`number`&&Number.isFinite(t)&&t>0,r=e===`span`&&!this.noWrap&&!this.nowrap&&!n;this.toggleAttribute(`data-inline`,r)}render(){let e=this.resolveTag(),t=this.resolveTone(),n=this.lines,r=typeof n==`number`&&Number.isFinite(n)&&n>0,i=r?`--_fwc-lines: ${Math.floor(n)};`:``,o=a`<slot></slot>`;switch(e){case`h1`:return a`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h1>`;case`h2`:return a`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h2>`;case`h3`:return a`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h3>`;case`h4`:return a`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h4>`;case`h5`:return a`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h5>`;case`h6`:return a`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</h6>`;case`span`:return a`<span class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</span>`;case`div`:return a`<div class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</div>`;default:return a`<p class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${i}>${o}</p>`}}};us([o({type:String,reflect:!0})],ps.prototype,`variant`,void 0),us([o({type:String,reflect:!0})],ps.prototype,`as`,void 0),us([o({type:String,reflect:!0})],ps.prototype,`color`,void 0),us([o({type:String,reflect:!0})],ps.prototype,`tone`,void 0),us([o({type:Boolean,reflect:!0})],ps.prototype,`bold`,void 0),us([o({type:Boolean,reflect:!0})],ps.prototype,`italic`,void 0),us([o({type:Number,reflect:!0})],ps.prototype,`lines`,void 0),us([o({type:Boolean,reflect:!0,attribute:`no-wrap`})],ps.prototype,`noWrap`,void 0),us([o({type:Boolean,reflect:!0})],ps.prototype,`nowrap`,void 0);function ms(){typeof customElements<`u`&&!customElements.get(`fwc-typography`)&&customElements.define(ds,ps)}ms();var Z=f({tagName:ds,elementClass:ps,react:y}),hs=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>`,gs=[{id:`ctx-1`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`ctx-2`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`ctx-3`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`ctx-4`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`ctx-5`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`},{id:`ctx-6`,title:`Rosebank Development`,subTitle:`PDP International · Aberdeen`,graphic:`list`},{id:`ctx-7`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`}],_s=[{id:`section-context`,title:`Context`,type:`section`,children:[{id:`custom-svg`,title:`custom svg`,subTitle:`foo bar baz`,graphic:hs,graphicType:`inline-svg`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`custom-content`,title:`custom content`,subTitle:`foo bar baz`,graphic:`<div style="background: #eb0037; color: #fff; padding: .35rem; border-radius: 4px; display: inline-flex;">${hs}</div>`,graphicType:`inline-html`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`context-1`,title:`Context 1`,graphic:`list`,meta:`alarm`},{id:`context-2`,title:`Context 2`,graphic:`list`,isDisabled:!0},{id:`context-3`,title:`Context 3`,subTitle:`sub title 3`,graphic:`list`},{id:`context-4`,title:`Context 4`,subTitle:`sub title 4`,graphic:`list`,isError:!0},{id:`context-5`,title:`Context 5`,graphic:`list`}]},{id:`section-favourites`,title:`Favourites`,type:`section`,children:[{id:`fav-1`,title:`Favourite 1`,meta:`check`},{id:`fav-2`,title:`Favourite 2`,meta:`check`},{id:`fav-3`,title:`Favourite 3`,meta:`check`},{id:`fav-4`,title:`Favourite 4`,meta:`check`}]}];function vs(e={}){let{initialResult:t=_s,items:n=gs,closeHandler:r}=e;return{initialResult:t,searchQuery:e=>{let r=e.trim().toLowerCase();if(!r)return t;let i=n.filter(e=>e.title?.toLowerCase().includes(r)||e.subTitle?.toLowerCase().includes(r));return i.length>0?i:[{id:`no-results`,title:`No results found`,subTitle:`No matches for "${e}"`,isDisabled:!0}]},...r?{closeHandler:r}:{}}}vs();var ys=new Map([{slug:`button`,title:`Button & LinkButton`,category:`Form Controls`,description:`Primary, secondary, and danger action triggers plus semantic anchor links styled with EDS v2 step-9 emphasis and outline tokens.`,tags:[`fwc-button`,`fwc-link-button`],webSubpath:`@equinor/fusion-components-web/button`,reactSubpath:`@equinor/fusion-components-react/button`,a2uiComponent:`Button`,api:{props:[{prop:`variant`,attr:`variant`,type:`'contained' | 'outlined' | 'ghost'`,defaultValue:`'contained'`,description:`Visual emphasis variant (also accepts primary/secondary/danger shorthands).`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 semantic palette color.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Control height and horizontal padding.`},{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Compact 24px toolbar density.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional registered EDS icon name.`},{prop:`trailingIcon`,attr:`trailing-icon`,type:`boolean`,defaultValue:`false`,description:`Render icon after label text.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable interaction and apply disabled EDS styling.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, color, originalEvent }`,description:`Dispatched when an enabled button is activated.`}],slots:[{slot:`default`,description:`Button label text (falls back to label property).`},{slot:`icon / trailingIcon`,description:`Custom icon slots on LinkButton.`}]}},{slug:`icon-button`,title:`Icon Button & Toggle`,category:`Form Controls`,description:`Compact icon-only actions and stateful two-icon toggles with full EDS v2 palette colors, 5 sizes, and optional rounded frames.`,tags:[`fwc-icon-button`,`fwc-icon-button-toggle`],webSubpath:`@equinor/fusion-components-web/icon-button`,reactSubpath:`@equinor/fusion-components-react/icon-button`,api:{props:[{prop:`icon`,attr:`icon`,type:`string`,description:`EDS icon name for <fwc-icon-button>.`},{prop:`onIcon / offIcon`,attr:`on-icon / off-icon`,type:`string`,description:`Active and inactive icon names on <fwc-icon-button-toggle>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 step-9 interactive icon color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large'`,defaultValue:`'medium'`,description:`Icon and touch target scale.`},{prop:`rounded`,attr:`rounded`,type:`boolean`,defaultValue:`false`,description:`Render circular surface ring around the icon button.`},{prop:`on`,attr:`on`,type:`boolean`,defaultValue:`false`,description:`Toggle state on <fwc-icon-button-toggle>.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ icon }`,description:`Fired by <fwc-icon-button> on click.`},{event:`change`,reactProp:`onChange`,payload:`{ isOn: boolean }`,description:`Fired by <fwc-icon-button-toggle> when toggled.`}]}},{slug:`selection-controls`,title:`Checkbox, Radio & Switch`,category:`Form Controls`,description:`Accessible EDS v2 binary and mutually exclusive selection primitives with keyboard navigation and indeterminate support.`,tags:[`fwc-checkbox`,`fwc-radio`,`fwc-switch`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/checkbox`,a2uiComponent:`CheckBox`,api:{props:[{prop:`checked`,attr:`checked`,type:`boolean`,defaultValue:`false`,description:`Checked state on Checkbox and Radio.`},{prop:`indeterminate`,attr:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Mixed state indicator on Checkbox.`},{prop:`selected`,attr:`selected`,type:`boolean`,defaultValue:`false`,description:`Active state on Switch.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable user interaction.`},{prop:`name`,attr:`name`,type:`string`,description:`Radio group name for automatic mutual exclusion.`}],events:[{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ checked | selected, value }`,description:`Typed change event dispatched on user toggle.`}]}},{slug:`text-inputs`,title:`Text Input, Area & FormField`,category:`Form Controls`,description:`Single-line text fields, multiline text areas, and accessible formfield wrappers with filled/outlined variants, validation errors, and character counters.`,tags:[`fwc-textinput`,`fwc-textarea`,`fwc-formfield`],webSubpath:`@equinor/fusion-components-web/textinput`,reactSubpath:`@equinor/fusion-components-react/textinput`,a2uiComponent:`TextField`,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label displayed above the control.`},{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Current text value.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Use crisp outlined container instead of filled canvas.`},{prop:`errorMessage`,attr:`error-message`,type:`string`,description:`Validation error message rendered in EDS danger-subtle ink.`},{prop:`charCounter`,attr:`char-counter`,type:`boolean`,defaultValue:`false`,description:`Show live length / maxLength counter.`},{prop:`maxLength`,attr:`max-length`,type:`number`,description:`Maximum permitted character count.`},{prop:`rows`,attr:`rows`,type:`number`,defaultValue:`3`,description:`Visible row height on <fwc-textarea>.`}],events:[{event:`fusion-input`,reactProp:`onFusionInput`,payload:`{ value: string }`,description:`Fired continuously as text changes.`},{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ value: string }`,description:`Fired on commit/blur.`}]}},{slug:`select`,title:`Select & Searchable Dropdown`,category:`Form Controls`,description:`Accessible combobox selection and provider-driven async searchable dropdowns built on @floating-ui/dom.`,tags:[`fwc-select`,`fwc-searchable-dropdown`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/select`,reactSubpath:`@equinor/fusion-components-react/select`,a2uiComponent:`ChoicePicker`,tallStage:!0,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label above the trigger.`},{prop:`value`,attr:`value`,type:`string`,description:`Selected option value or search input text.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Render outlined border variant.`},{prop:`leadingIcon`,attr:`leading-icon`,type:`string`,defaultValue:`'search'`,description:`Leading EDS icon on <fwc-searchable-dropdown>.`},{prop:`multiple`,attr:`multiple`,type:`boolean`,defaultValue:`false`,description:`Enable multi-select in SearchableDropdown.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value, index }`,description:`Fired when a <fwc-select> option is chosen.`},{event:`select`,reactProp:`onSelect`,payload:`{ selected: SearchableDropdownResult }`,description:`Fired when a <fwc-searchable-dropdown> item is chosen.`}]}},{slug:`typography`,title:`Typography`,category:`Display & Feedback`,description:`EDS v2 typography scale covering headings, ingress, body variants, captions, overlines, semantic colors, and line clamping.`,tags:[`fwc-typography`],webSubpath:`@equinor/fusion-components-web/typography`,reactSubpath:`@equinor/fusion-components-react/typography`,a2uiComponent:`Text`,api:{props:[{prop:`variant`,attr:`variant`,type:`'h1'–'h6' | 'ingress' | 'body_short' | 'body_long' | 'caption' | 'overline' | 'meta' | '*_bold' | '*_italic' | '*_link'`,defaultValue:`'body_short'`,description:`EDS v2 typographic preset.`},{prop:`as`,attr:`as`,type:`'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'`,description:`Optional semantic HTML element override.`},{prop:`tone / color`,attr:`tone / color`,type:`'default' | 'strong' | 'subtle' | 'primary' | 'accent' | 'danger' | 'warning' | 'success' | 'disabled'`,defaultValue:`'default'`,description:`EDS v2 semantic ink color.`},{prop:`bold / italic`,attr:`bold / italic`,type:`boolean`,defaultValue:`false`,description:`Force bold weight or italic style.`},{prop:`lines`,attr:`lines`,type:`number`,description:`Clamp text to a maximum number of lines with ellipsis.`},{prop:`noWrap / nowrap`,attr:`no-wrap / nowrap`,type:`boolean`,defaultValue:`false`,description:`Single-line truncation with ellipsis.`}],slots:[{slot:`default`,description:`Text content rendered inside the semantic element.`}]}},{slug:`banner`,title:`Banner`,category:`Display & Feedback`,description:`Accessible status and alert banners with EDS v2 semantic surfaces, default per-tone icons, actions slot, and optional dismiss control.`,tags:[`fwc-banner`],webSubpath:`@equinor/fusion-components-web/banner`,reactSubpath:`@equinor/fusion-components-react/banner`,stretchStage:!0,api:{props:[{prop:`tone / variant`,attr:`tone / variant`,type:`'info' | 'warning' | 'danger' | 'success' | 'neutral'`,defaultValue:`'info'`,description:`Semantic tone controlling surface, border, icon, and ARIA role.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name override (auto-defaults per tone).`},{prop:`message`,attr:`message`,type:`string`,description:`Fallback message text when no default slot content is supplied.`},{prop:`dismissible`,attr:`dismissible`,type:`boolean`,defaultValue:`false`,description:`Render a dismiss icon button.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ tone }`,description:`Fired when the dismiss button is clicked.`}],slots:[{slot:`icon`,description:`Custom leading icon (Banner.Icon in React).`},{slot:`default`,description:`Banner message content (Banner.Message in React).`},{slot:`actions`,description:`Trailing action buttons (Banner.Actions in React).`}]}},{slug:`card`,title:`Card`,category:`Display & Feedback`,description:`Structured EDS v2 surface container with semantic variants, elevation levels, inset padding, interactive keyboard/hover affordance, and header/media/actions slots.`,tags:[`fwc-card`],webSubpath:`@equinor/fusion-components-web/card`,reactSubpath:`@equinor/fusion-components-react/card`,a2uiComponent:`Card`,stretchStage:!0,api:{props:[{prop:`variant`,attr:`variant`,type:`'default' | 'info' | 'warning' | 'danger' | 'success'`,defaultValue:`'default'`,description:`EDS v2 surface and border palette.`},{prop:`elevation`,attr:`elevation`,type:`'none' | 'raised' | 'overlay'`,defaultValue:`'none'`,description:`Surface shadow elevation level.`},{prop:`padding`,attr:`padding`,type:`'none' | 'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Internal inset padding scale.`},{prop:`interactive / clickable`,attr:`interactive / clickable`,type:`boolean`,defaultValue:`false`,description:`Enable hover border highlight, focus ring, and Enter/Space activation.`},{prop:`heading / subheading`,attr:`heading / subheading`,type:`string`,description:`Built-in header title and subtitle when slot="header" is omitted.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, originalEvent }`,description:`Fired when an interactive card is clicked or activated via keyboard.`}],slots:[{slot:`media`,description:`Full-bleed top media region (Card.Media).`},{slot:`header`,description:`Header row (Card.Header / Card.HeaderTitle).`},{slot:`default`,description:`Body content (Card.Content).`},{slot:`actions`,description:`Footer actions row (Card.Actions).`}]}},{slug:`badge-chip`,title:`Badge & Chip`,category:`Display & Feedback`,description:`Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.`,tags:[`fwc-badge`,`fwc-chip`],webSubpath:`@equinor/fusion-components-web/badge`,reactSubpath:`@equinor/fusion-components-react/badge`,a2uiComponent:`Badge`,api:{props:[{prop:`tone`,attr:`tone`,type:`'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic tone for pill-mode <fwc-badge>.`},{prop:`emphasis`,attr:`emphasis`,type:`'subtle' | 'strong'`,defaultValue:`'subtle'`,description:`Muted surface vs solid emphasis pill.`},{prop:`circular`,attr:`circular`,type:`boolean`,defaultValue:`false`,description:`Enable circular overlay mode for anchoring to avatars/icons.`},{prop:`variant`,attr:`variant`,type:`'filled' | 'outlined'`,defaultValue:`'filled'`,description:`Surface variant on <fwc-chip>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 color palette on Chip and circular Badge.`},{prop:`removable`,attr:`removable`,type:`boolean`,defaultValue:`false`,description:`Show close button on <fwc-chip>.`}],events:[{event:`fusion-remove`,reactProp:`onFusionRemove`,payload:`{ value: string }`,description:`Fired when a removable chip close button is clicked.`}]}},{slug:`avatar`,title:`Avatar & Picture`,category:`Display & Feedback`,description:`Identity avatars with initials, photos, borders, and corner badge slots alongside responsive picture frames.`,tags:[`fwc-avatar`,`fwc-picture`],webSubpath:`@equinor/fusion-components-web/avatar`,reactSubpath:`@equinor/fusion-components-react/avatar`,api:{props:[{prop:`value`,attr:`value`,type:`string`,description:`Initials or character shown when no image src is provided.`},{prop:`src`,attr:`src`,type:`string`,description:`Image URL for Avatar or Picture.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`Solid fill or ring border color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Avatar diameter scale.`},{prop:`border`,attr:`border`,type:`boolean`,defaultValue:`false`,description:`Render colored ring border around canvas interior.`}],slots:[{slot:`badge`,description:`Anchor a circular <fwc-badge slot="badge"> around the avatar perimeter.`}]}},{slug:`progress`,title:`Progress & Skeleton`,category:`Display & Feedback`,description:`Circular, pulsing dots, and Equinor star progress indicators plus animated skeleton loading placeholders.`,tags:[`fwc-circular-progress`,`fwc-dots-progress`,`fwc-star-progress`,`fwc-skeleton`],webSubpath:`@equinor/fusion-components-web/progress-indicator`,reactSubpath:`@equinor/fusion-components-react/progress-indicator`,api:{props:[{prop:`color`,attr:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 step-9 indicator color (Star defaults to Equinor Energy Red).`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large' | number`,defaultValue:`'medium'`,description:`Named scale or pixel size on StarProgress.`},{prop:`variant`,attr:`variant`,type:`'text' | 'circle' | 'rectangle' | 'square'`,description:`Geometry shape on <fwc-skeleton>.`},{prop:`inactive`,attr:`inactive`,type:`boolean`,defaultValue:`false`,description:`Pause shimmer animation on <fwc-skeleton>.`}],tokens:[{token:`--fwc-skeleton-fill-color`,defaultValue:`var(--eds-color-bg-disabled)`,description:`Custom skeleton fill background.`},{token:`--fwc-star-progress-color`,defaultValue:`#ff1243`,description:`Override Equinor Energy Red star fill.`}]}},{slug:`utilities`,title:`Divider, Ripple & Intersection`,category:`Display & Feedback`,description:`Horizontal and vertical dividers, lightweight CSS interaction ripples, and viewport intersection observers.`,tags:[`fwc-divider`,`fwc-ripple`,`fwc-intersection`],webSubpath:`@equinor/fusion-components-web/divider`,reactSubpath:`@equinor/fusion-components-react/divider`,a2uiComponent:`Divider`,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Divider axis.`},{prop:`spacing`,attr:`spacing`,type:`'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Margin around the divider rule.`},{prop:`variant`,attr:`variant`,type:`'full' | 'list' | 'inset'`,defaultValue:`'full'`,description:`Inset rule style.`},{prop:`primary`,attr:`primary`,type:`boolean`,defaultValue:`false`,description:`Accent tint on <fwc-ripple>.`}]}},{slug:`empty-state`,title:`EmptyState`,category:`Display & Feedback`,description:`Structured zero-results, empty workspace, and error state card with EDS v2 Light/Dark surface tokens, semantic icon tints, compact mode, and flexible slots.`,tags:[`fwc-empty-state`],webSubpath:`@equinor/fusion-components-web/empty-state`,reactSubpath:`@equinor/fusion-components-react/empty-state`,stretchStage:!0,api:{props:[{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`''`,description:`Primary empty-state title.`},{prop:`description`,attr:`description`,type:`string`,defaultValue:`''`,description:`Secondary explanatory message.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name rendered inside <fwc-icon>.`},{prop:`variant`,attr:`variant`,type:`'neutral' | 'info' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic border and icon medallion tint.`},{prop:`compact`,attr:`compact`,type:`boolean`,defaultValue:`false`,description:`Tighter padding, spacing, and medallion scale for inline panels.`}],slots:[{slot:`icon`,description:`Custom leading icon or illustration.`},{slot:`(default)`,description:`Optional extra body copy below description.`},{slot:`actions`,description:`Buttons or links row rendered below the message.`}]}},{slug:`image-compare`,title:`ImageCompare`,category:`Display & Feedback`,description:`Interactive before/after visual comparison curtain with Pointer Events dragging, keyboard slider navigation, optional transparency checkerboard, and property or slot content.`,tags:[`fwc-image-compare`],webSubpath:`@equinor/fusion-components-web/image-compare`,reactSubpath:`@equinor/fusion-components-react/image-compare`,stretchStage:!0,api:{props:[{prop:`beforeSrc / afterSrc`,attr:`before-src / after-src`,type:`string`,description:`Image URLs for left and right comparison layers (when slots are unused).`},{prop:`beforeAlt / afterAlt`,attr:`before-alt / after-alt`,type:`string`,defaultValue:`'Before' / 'After'`,description:`Accessible image alt text for beforeSrc / afterSrc.`},{prop:`beforeLabel / afterLabel`,attr:`before-label / after-label`,type:`string`,defaultValue:`'Before' / 'After'`,description:`Corner badge labels overlaid on top-left and top-right corners.`},{prop:`position`,attr:`position`,type:`number`,defaultValue:`50`,description:`Curtain split percentage from 0 to 100.`},{prop:`checkerboard`,attr:`checkerboard`,type:`boolean`,defaultValue:`true`,description:`Displays a subtle EDS neutral transparency grid behind images.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables pointer dragging and keyboard stepping.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ position: number }`,description:`Dispatched whenever the user drags or keyboard-steps the divider.`}],slots:[{slot:`before`,description:`Custom visual content for the left layer.`},{slot:`after`,description:`Custom visual content for the right layer.`}]}},{slug:`list`,title:`List & List Items`,category:`Overlays & Lists`,description:`Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.`,tags:[`fwc-list`,`fwc-list-item`,`fwc-check-list-item`,`fwc-radio-list-item`],webSubpath:`@equinor/fusion-components-web/list`,reactSubpath:`@equinor/fusion-components-react/list`,stretchStage:!0,api:{props:[{prop:`activatable`,attr:`activatable`,type:`boolean`,defaultValue:`false`,description:`Highlight active selected row.`},{prop:`multi`,attr:`multi`,type:`boolean`,defaultValue:`false`,description:`Allow selecting multiple rows simultaneously.`},{prop:`twoline`,attr:`twoline`,type:`boolean`,defaultValue:`false`,description:`Enable secondary text line slot on list items.`},{prop:`hasMeta`,attr:`has-meta`,type:`boolean`,defaultValue:`false`,description:`Render trailing metadata slot.`}],events:[{event:`selected`,reactProp:`onSelected`,payload:`{ index, diff }`,description:`Fired when list selection updates.`}],slots:[{slot:`graphic`,description:`Leading icon or avatar.`},{slot:`secondary`,description:`Second line text when twoline is enabled.`},{slot:`meta`,description:`Trailing metadata or icon when has-meta is enabled.`}]}},{slug:`overlays`,title:`Popover & Menu`,category:`Overlays & Lists`,description:`Floating UI anchored popovers and dropdown menus with automatic flip/shift collision handling and zero Popper.js.`,tags:[`fwc-popover`,`fwc-menu`],webSubpath:`@equinor/fusion-components-web/popover`,reactSubpath:`@equinor/fusion-components-react/popover`,tallStage:!0,api:{props:[{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right' | 'bottom-start'`,defaultValue:`'bottom'`,description:`Floating UI anchor placement.`},{prop:`show`,attr:`show`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-popover>.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-menu>.`},{prop:`fullwidth`,attr:`fullwidth`,type:`boolean`,defaultValue:`false`,description:`Stretch menu surface width to match container.`}],slots:[{slot:`default`,description:`Trigger element on <fwc-popover>; list items on <fwc-menu>.`},{slot:`popover`,description:`Floating popover content (hidden cleanly until opened).`}]}},{slug:`tooltip`,title:`Tooltip`,category:`Overlays & Lists`,description:`Accessible hover and keyboard focus tooltip powered by Floating UI (offset, flip, shift, arrow) with high-contrast EDS v2 Light/Dark tokens and zero native browser title tooltips.`,tags:[`fwc-tooltip`],webSubpath:`@equinor/fusion-components-web/tooltip`,reactSubpath:`@equinor/fusion-components-react/tooltip`,api:{props:[{prop:`content`,attr:`content`,type:`string`,defaultValue:`''`,description:`Primary tooltip text.`},{prop:`title`,attr:`title`,type:`string`,defaultValue:`''`,description:`Fallback tooltip text (strips native title DOM attribute to prevent duplicate OS tooltips).`},{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right'`,defaultValue:`'top'`,description:`Preferred Floating UI side with automatic flip/shift.`},{prop:`enterDelay`,attr:`enter-delay`,type:`number`,defaultValue:`250`,description:`Hover open delay in milliseconds.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables opening on hover or focus.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Reflected open state.`}],events:[{event:`toggle`,reactProp:`onToggle`,payload:`{ open: boolean }`,description:`Dispatched when user interaction opens or dismisses the tooltip.`}],slots:[{slot:`(default)`,description:`Trigger element wrapped by the tooltip.`},{slot:`content`,description:`Optional rich tooltip content.`}]}},{slug:`dialog`,title:`Dialog`,category:`Overlays & Lists`,description:`Native HTML <dialog> modal with comfortable responsive sizing (sm/md/lg/full), Escape & backdrop dismissal, EDS v2 Light/Dark tokens, and compound React helpers.`,tags:[`fwc-dialog`],webSubpath:`@equinor/fusion-components-web/dialog`,reactSubpath:`@equinor/fusion-components-react/dialog`,api:{props:[{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controls whether the modal dialog is open.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,defaultValue:`'md'`,description:`Responsive width preset (sm: 420px, md: 560px, lg: 780px, full: calc(100vw - 3rem)).`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via backdrop click and Escape key.`},{prop:`closable / showClose`,attr:`closable / show-close`,type:`boolean`,defaultValue:`true`,description:`Renders the built-in top-right close icon button.`},{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`undefined`,description:`Heading text shown when slot="header" is not provided.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted whenever the dialog closes.`},{event:`cancel`,reactProp:`onCancel`,payload:`void`,description:`Cancelable event dispatched before Escape dismissal.`}],slots:[{slot:`header`,description:`Custom header content (or Dialog.Header / Dialog.Title).`},{slot:`(default)`,description:`Scrollable main dialog body content.`},{slot:`actions`,description:`Right-aligned footer action buttons (Dialog.Actions).`}],tokens:[{token:`--fwc-dialog-width`,defaultValue:`min(560px, calc(100vw - 2rem))`,description:`Override dialog panel width.`},{token:`--fwc-dialog-max-width`,defaultValue:`calc(100vw - 2rem)`,description:`Maximum dialog panel width.`},{token:`--fwc-dialog-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Native ::backdrop scrim color.`}]}},{slug:`side-sheet`,title:`SideSheet`,category:`Overlays & Lists`,description:`Slide-over right-anchored panel ported from @equinor/fusion-react-side-sheet with native Pointer Events drag resizing, fullscreen toggle, portal header offset, and full EDS v2 Light/Dark support.`,tags:[`fwc-side-sheet`],webSubpath:`@equinor/fusion-components-web/side-sheet`,reactSubpath:`@equinor/fusion-components-react/side-sheet`,api:{props:[{prop:`open / isOpen`,attr:`open / is-open`,type:`boolean`,defaultValue:`false`,description:`Controls visibility of the side sheet.`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via scrim click and Escape key.`},{prop:`modal`,attr:`modal`,type:`boolean`,defaultValue:`true`,description:`Renders backdrop scrim behind the side sheet when true.`},{prop:`minWidth`,attr:`min-width`,type:`number`,defaultValue:`480`,description:`Minimum panel width in pixels.`},{prop:`width / maxWidth`,attr:`width / max-width`,type:`number`,defaultValue:`minWidth / viewport`,description:`Optional initial width and upper resize bound in pixels.`},{prop:`enableFullscreen`,attr:`enable-fullscreen`,type:`boolean`,defaultValue:`false`,description:`Shows the built-in fullscreen toggle button in the header.`},{prop:`animated (React: animate)`,attr:`animate`,type:`boolean`,defaultValue:`true`,description:`Enables slide-in and scrim fade animations.`},{prop:`heading / subHeading / indicatorColor`,attr:`heading / sub-heading / indicator-color`,type:`string`,defaultValue:`undefined`,description:`Convenience header title, subtitle, and indicator accent bar color.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted when the side sheet closes.`},{event:`resize / fusion-resize`,reactProp:`onResize / onFusionResize`,payload:`{ width: number }`,description:`Emitted when left-edge pointer or keyboard resizing completes.`}],slots:[{slot:`indicator`,description:`Vertical colored accent bar (SideSheet.Indicator).`},{slot:`title`,description:`Header title (SideSheet.Title).`},{slot:`subtitle`,description:`Header subtitle (SideSheet.SubTitle).`},{slot:`actions`,description:`Header actions left of fullscreen/close (SideSheet.Actions).`},{slot:`(default)`,description:`Scrollable content body (SideSheet.Content).`}],tokens:[{token:`--fwc-side-sheet-top`,defaultValue:`var(--header-height, 0px)`,description:`Top offset below a Fusion Portal header.`},{token:`--fwc-side-sheet-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Backdrop scrim color in modal mode.`}]}},{slug:`tabs`,title:`Tabs`,category:`Overlays & Lists`,description:`Accessible EDS v2 tabs (<fwc-tabs>, <fwc-tab>, <fwc-tab-panel>) supporting left/right alignment, scrollable strips, fullWidth/minWidth variants, WAI-ARIA keyboard navigation, optional URL query-param sync, and React TabProvider / useActiveTab.`,tags:[`fwc-tabs`,`fwc-tab`,`fwc-tab-panel`],webSubpath:`@equinor/fusion-components-web/tabs`,reactSubpath:`@equinor/fusion-components-react/tabs`,stretchStage:!0,api:{props:[{prop:`activeIndex`,attr:`active-index`,type:`number`,defaultValue:`0`,description:`Zero-based index of the currently active tab.`},{prop:`activeTab`,attr:`active-tab`,type:`string | number`,description:`Active tab key or numeric index.`},{prop:`variant`,attr:`variant`,type:`'default' | 'fullWidth' | 'minWidth'`,defaultValue:`'default'`,description:`Tab strip width distribution mode.`},{prop:`scrollable`,attr:`scrollable`,type:`boolean`,defaultValue:`false`,description:`Allow horizontal scrolling when tabs overflow.`},{prop:`displayLine`,attr:`display-line`,type:`boolean`,defaultValue:`true`,description:`Display bottom divider line beneath the tab strip.`},{prop:`panelHeight`,attr:`panel-height`,type:`string`,description:`Optional fixed CSS height enabling vertical scrolling on tab panels.`},{prop:`urlParam`,attr:`url-param`,type:`string`,description:`Optional URL query parameter name to sync active tab state.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ index: number; tabKey?: string }`,description:`Dispatched when the active tab changes.`}],slots:[{slot:`tab`,description:`Left-aligned <fwc-tab> triggers (assigned automatically).`},{slot:`tab-right`,description:`Right-aligned <fwc-tab align="right"> triggers (assigned automatically).`},{slot:`panel`,description:`<fwc-tab-panel> content panels (assigned automatically).`}]}},{slug:`stepper`,title:`Stepper`,category:`Overlays & Lists`,description:`Multi-step workflow stepper (<fwc-stepper>, <fwc-step>) ported from @equinor/fusion-react-stepper with controlled/uncontrolled navigation, forceOrder sequential enforcement, horizontal and vertical layouts, custom step badges, and EDS v2 Light/Dark styling.`,tags:[`fwc-stepper`,`fwc-step`],webSubpath:`@equinor/fusion-components-web/stepper`,reactSubpath:`@equinor/fusion-components-react/stepper`,stretchStage:!0,api:{props:[{prop:`stepKey`,attr:`step-key`,type:`string`,description:`Controlled active step key.`},{prop:`initialStepKey`,attr:`initial-step-key`,type:`string`,description:`Initial active step key for uncontrolled usage.`},{prop:`forceOrder`,attr:`force-order`,type:`boolean`,defaultValue:`false`,description:`Disable direct step clicks and auto-complete prior steps.`},{prop:`hideNavButtons`,attr:`hide-nav-buttons`,type:`boolean`,defaultValue:`false`,description:`Hide built-in Previous and Next navigation buttons.`},{prop:`verticalSteps`,attr:`vertical-steps`,type:`boolean`,defaultValue:`false`,description:`Render step indicators vertically beside the content pane.`},{prop:`horizontalTitle`,attr:`horizontal-title`,type:`boolean`,defaultValue:`false`,description:`Place each step title inline beside its badge in horizontal layout.`},{prop:`divider`,attr:`divider`,type:`boolean`,defaultValue:`false`,description:`Render a border divider between the step bar and step content.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ stepKey: string; allSteps: StepKey[] }`,description:`Dispatched when the active step changes.`}],slots:[{slot:`default`,description:`<fwc-step> elements defining each step and its content.`},{slot:`badge`,description:`Optional custom badge slot on <fwc-step>.`}]}},{slug:`context-selector`,title:`ContextSelector`,category:`Fusion Domain`,description:`Fusion context picker combining a compact selected-context preview trigger, clear action (ctx-selector-clear), and async searchable dropdown styled with EDS v2 Light/Dark tokens.`,tags:[`fwc-context-selector`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/context-selector`,reactSubpath:`@equinor/fusion-components-react/context-selector`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`previewItem`,attr:`(property)`,type:`ContextResultItem | undefined`,description:`Currently active context item displayed in the preview trigger.`},{prop:`resolver`,attr:`(property)`,type:`ContextResolver | undefined`,description:`Async/sync resolver (alternatively supplied via ancestor ContextProvider / <fwc-searchable-dropdown-provider>).`},{prop:`placeholder`,attr:`placeholder`,type:`string`,defaultValue:`'Search context...'`,description:`Placeholder text displayed in the search input when open.`},{prop:`variant`,attr:`variant`,type:`'header' | 'page' | 'page-outlined' | 'page-dense'`,defaultValue:`'header'`,description:`Visual style forwarded to the inner <fwc-searchable-dropdown>.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables opening and clearing the context selector.`}],events:[{event:`select`,reactProp:`onSelect`,payload:`{ selected: ContextResult }`,description:`Dispatched when a user selects a context item from the dropdown.`},{event:`ctx-selector-clear`,reactProp:`onClearContext`,payload:`{ date?: number }`,description:`Dispatched when the active context is cleared via the clear button or clear().`},{event:`dropdownClosed`,reactProp:`onDropdownClosed`,payload:`{ date: number }`,description:`Dispatched when the inner searchable dropdown closes.`}]}},{slug:`filter`,title:`Filter`,category:`Fusion Domain`,description:`Modernized multi-facet React filter suite (FilterProvider, FilterPanel, CheckboxFilter, SearchFilter, SelectionChips, ClearFilterButton, and hooks) built on Fusion Web Components and EDS v2 tokens.`,tags:[`fwc-textinput`,`fwc-checkbox`,`fwc-chip`,`fwc-button`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/filter`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`data`,attr:`(FilterProvider)`,type:`TData[]`,description:`Source dataset managed by FilterProvider.`},{prop:`initialSelection`,attr:`(FilterProvider)`,type:`Partial<Record<string, unknown>>`,description:`Optional initial active selections keyed by filterKey.`},{prop:`showBar / showFilters / showSelection / showSelector`,attr:`(FilterPanel)`,type:`boolean`,defaultValue:`true / true / true / false`,description:`Controls visibility of the toolbar, facet panel, active selection chips, and facet visibility popover.`},{prop:`filterKey / title / selector / enableAll`,attr:`(CheckboxFilter)`,type:`string / string / keyof TData | fn / boolean`,description:`Configures a multi-select facet group with cross-filtered counts and optional Select all checkbox.`}],events:[{event:`useFilterData({ exclude })`,reactProp:`Hook`,payload:`TData[]`,description:`Returns the live filtered dataset (optionally excluding specified facets).`},{event:`useClearFilter()`,reactProp:`Hook`,payload:`{ clear, hasChanges, changed }`,description:`Clears all active selections and reports active filter state.`}]}},{slug:`layout-page`,title:`Layout & Page`,category:`Fusion Domain`,description:`Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.`,tags:[`fwc-layout`,`fwc-page`,`fwc-page-header`],webSubpath:`@equinor/fusion-components-web/layout`,reactSubpath:`@equinor/fusion-components-react/layout`,stretchStage:!0,api:{props:[{prop:`sidebar`,attr:`sidebar`,type:`boolean`,defaultValue:`false`,description:`Show the left sidebar column on <fwc-layout>.`},{prop:`title`,attr:`title`,type:`string`,description:`Primary page title on <fwc-page-header>.`},{prop:`subtitle`,attr:`subtitle`,type:`string`,description:`Secondary description on <fwc-page-header>.`}],slots:[{slot:`sidebar / content`,description:`Named layout regions on <fwc-layout>.`},{slot:`header / main / footer`,description:`Named page regions on <fwc-page>.`}]}},{slug:`dates`,title:`Date & DateRange`,category:`Fusion Domain`,description:`Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.`,tags:[`fwc-datetime`,`fwc-daterange`],webSubpath:`@equinor/fusion-components-web/date`,reactSubpath:`@equinor/fusion-components-react/date`,api:{props:[{prop:`date`,attr:`date`,type:`string | Date`,description:`ISO timestamp or Date rendered by <fwc-datetime>.`},{prop:`from / to`,attr:`from / to`,type:`string | Date`,description:`Start and end timestamps for <fwc-daterange>.`},{prop:`variant`,attr:`variant`,type:`'default' | 'distance' | 'relative'`,defaultValue:`'default'`,description:`Range formatting mode.`},{prop:`format`,attr:`format`,type:`string`,description:`Custom display format pattern.`}]}},{slug:`table`,title:`Table`,category:`Display & Feedback`,description:`Lightweight Lit 3 + EDS v2 structured table family with CSS table layout alignment, sticky headers, striping, dense mode, and keyboard-accessible column sorting.`,tags:[`fwc-table`,`fwc-table-head`,`fwc-table-body`,`fwc-table-row`,`fwc-table-header-cell`,`fwc-table-cell`],webSubpath:`@equinor/fusion-components-web/table`,reactSubpath:`@equinor/fusion-components-react/table`,stretchStage:!0,api:{props:[{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Reduces cell padding and typography size for compact tables.`},{prop:`striped`,attr:`striped`,type:`boolean`,defaultValue:`false`,description:`Applies subtle EDS v2 neutral canvas striping to even body rows.`},{prop:`stickyHeader`,attr:`sticky-header`,type:`boolean`,defaultValue:`false`,description:`Pins header cells to the top of the table scroll container.`},{prop:`bordered`,attr:`bordered`,type:`boolean`,defaultValue:`false`,description:`Renders subtle vertical column dividers between cells.`},{prop:`caption`,attr:`caption`,type:`string`,description:`Visible accessible table caption wired via aria-labelledby.`},{prop:`sortable`,attr:`sortable`,type:`boolean`,defaultValue:`false`,description:`Enables interactive sort button and aria-sort on <fwc-table-header-cell>.`},{prop:`sortDirection`,attr:`sort-direction`,type:`'none' | 'ascending' | 'descending'`,defaultValue:`'none'`,description:`Active sort state reflected to aria-sort on <fwc-table-header-cell>.`},{prop:`align`,attr:`align`,type:`'left' | 'center' | 'right'`,defaultValue:`'left'`,description:`Horizontal text alignment on header and body cells.`},{prop:`numeric`,attr:`numeric`,type:`boolean`,defaultValue:`false`,description:`Enables tabular-nums formatting on <fwc-table-cell>.`},{prop:`selected / interactive`,attr:`selected / interactive`,type:`boolean`,defaultValue:`false`,description:`Row highlight (aria-selected) and hover cursor states on <fwc-table-row>.`}],events:[{event:`sort`,reactProp:`onSort`,payload:`{ column: string; direction: 'ascending' | 'descending' }`,description:`Emitted by sortable <fwc-table-header-cell> on click, Enter, or Space (bubbles and composed).`}]}},{slug:`split-panel`,title:`SplitPanel`,category:`Overlays & Lists`,description:`Resizable two-pane layout supporting horizontal and vertical orientations, percentage or pixel sizing, snap points, iframe drag shield, and keyboard navigation.`,tags:[`fwc-split-panel`],webSubpath:`@equinor/fusion-components-web/split-panel`,reactSubpath:`@equinor/fusion-components-react/split-panel`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Layout axis separating start and end panes.`},{prop:`position`,attr:`position`,type:`number`,defaultValue:`50`,description:`Start pane size as a percentage (0–100).`},{prop:`positionInPixels`,attr:`position-in-pixels`,type:`number | undefined`,description:`Optional fixed pixel size for the start pane.`},{prop:`min / max`,attr:`min / max`,type:`number`,defaultValue:`15–85 (%) or 160–600 (px)`,description:`Clamped resize bounds for the start pane.`},{prop:`snap`,attr:`snap`,type:`string`,description:`Space-separated snap positions (e.g. "25% 50% 75%").`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables pointer and keyboard resizing.`}],events:[{event:`reposition`,reactProp:`onReposition`,payload:`{ position: number; positionInPixels: number }`,description:`Dispatched whenever the split divider moves.`}],slots:[{slot:`start`,description:`Primary (left or top) pane content.`},{slot:`end`,description:`Secondary (right or bottom) pane content.`},{slot:`divider`,description:`Optional custom divider handle.`}],tokens:[{token:`--fwc-split-panel-divider-width`,defaultValue:`6px`,description:`Visual thickness of the divider track.`},{token:`--fwc-split-panel-divider-active-color`,defaultValue:`var(--eds-color-bg-accent-fill-emphasis-default)`,description:`Divider accent highlight on hover, focus, and drag.`}]}},{slug:`segmented-control`,title:`Segmented Control`,category:`Form Controls`,description:`Compact, mutually exclusive option group styled with EDS v2 Light & Dark tokens, WAI-ARIA radiogroup semantics, and roving keyboard navigation.`,tags:[`fwc-segmented-control`,`fwc-segmented-control-item`],webSubpath:`@equinor/fusion-components-web/segmented-control`,reactSubpath:`@equinor/fusion-components-react/segmented-control`,api:{props:[{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Currently selected item value.`},{prop:`size`,attr:`size`,type:`'sm' | 'md'`,defaultValue:`'md'`,description:`Compact or medium control height.`},{prop:`fullWidth`,attr:`full-width`,type:`boolean`,defaultValue:`false`,description:`Stretches all segments equally across full container width.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables selection across the group or an individual item.`},{prop:`label`,attr:`label`,type:`string`,description:`Accessible aria-label for the radiogroup container.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value: string }`,description:`Dispatched when the selected segment changes.`}],slots:[{slot:`(default)`,description:`<fwc-segmented-control-item> children.`},{slot:`icon`,description:`Optional leading icon slot on each item.`}]}},{slug:`slider`,title:`Slider`,category:`Form Controls`,description:`Accessible native range slider input with EDS v2 accent track fill, crisp focus ring, unit formatting, and typed input/change events.`,tags:[`fwc-slider`],webSubpath:`@equinor/fusion-components-web/slider`,reactSubpath:`@equinor/fusion-components-react/slider`,api:{props:[{prop:`min / max / step`,attr:`min / max / step`,type:`number`,defaultValue:`0 / 100 / 1`,description:`Range bounds and increment granularity.`},{prop:`value`,attr:`value`,type:`number`,defaultValue:`50`,description:`Current numeric slider value.`},{prop:`label`,attr:`label`,type:`string`,description:`Visible label and accessible range name.`},{prop:`showValue`,attr:`show-value`,type:`boolean`,defaultValue:`false`,description:`Displays a live <output> value readout.`},{prop:`unit`,attr:`unit`,type:`string`,description:`Optional suffix unit appended to the displayed value (e.g. "%").`},{prop:`outputFormatter`,attr:`(property)`,type:`(value: number) => string`,description:`Optional custom formatter for value readout and aria-valuetext.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables interaction and applies disabled EDS styling.`}],events:[{event:`input`,reactProp:`onInput`,payload:`{ value: number }`,description:`Fired continuously while adjusting the slider.`},{event:`change`,reactProp:`onChange`,payload:`{ value: number }`,description:`Fired when the slider commits a new value.`}]}}].map(e=>[e.slug,e])),bs=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#206f77"/><stop offset="100%" stop-color="#243746"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="380" cy="70" r="32" fill="#ff1243" opacity="0.9"/><path d="M0 190 Q120 135 240 175 T480 155 L480 240 L0 240 Z" fill="#12212c" opacity="0.75"/></svg>`),xs=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><defs><linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8eff2"/><stop offset="100%" stop-color="#c5d6de"/></linearGradient></defs><rect x="8" y="8" width="624" height="304" rx="10" fill="url(#skyB)"/><rect x="36" y="48" width="240" height="24" rx="6" fill="#243746" opacity="0.9"/><rect x="36" y="88" width="568" height="176" rx="10" fill="#ffffff" stroke="#c5d6de" stroke-width="2"/><path d="M56 226 L146 186 L236 204 L326 150 L416 172 L506 132 L584 148" fill="none" stroke="#637b8a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="150" r="8" fill="#637b8a"/><circle cx="506" cy="132" r="8" fill="#637b8a"/><text x="56" y="122" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#243746">Baseline Telemetry (EDS v1)</text></svg>`),Ss=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><defs><linearGradient id="skyA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#132634"/><stop offset="100%" stop-color="#0b1720"/></linearGradient></defs><rect x="8" y="8" width="624" height="304" rx="10" fill="url(#skyA)"/><rect x="36" y="48" width="240" height="24" rx="6" fill="#007079"/><rect x="36" y="88" width="568" height="176" rx="10" fill="#1a2c38" stroke="#2d4f60" stroke-width="2"/><path d="M56 226 L146 172 L236 186 L326 124 L416 140 L506 104 L584 118" fill="none" stroke="#3ea8a8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="124" r="8" fill="#ff1243"/><circle cx="506" cy="104" r="8" fill="#4bb748"/><text x="56" y="122" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#f5fdff">Updated Telemetry (EDS v2 Dark)</text></svg>`),Cs=[{id:`johan-sverdrup`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`troll-elec`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`dogger-bank`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`northern-lights`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`snohvit-future`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`},{id:`fusion-core`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`}];function ws(){return{initialResult:[{id:`sec-recent`,title:`Equinor Assets & Projects`,type:`section`,children:Cs}],searchQuery:async e=>{let t=e.trim().toLowerCase();return t?Cs.filter(e=>e.title?.toLowerCase().includes(t)||e.subTitle?.toLowerCase().includes(t)):Cs}}}var Ts=[{id:`js-p2`,name:`Johan Sverdrup Phase 2`,status:`Active`,discipline:`Subsea`,location:`Stavanger`},{id:`troll-a`,name:`Troll A Electrification`,status:`Active`,discipline:`Operations`,location:`Bergen`},{id:`hywind`,name:`Hywind Tampen Floating Wind`,status:`Active`,discipline:`Renewables`,location:`Bergen`},{id:`dogger`,name:`Dogger Bank Wind Farm`,status:`Planned`,discipline:`Renewables`,location:`UK`},{id:`nl-ccs`,name:`Northern Lights CO2 Terminal`,status:`Active`,discipline:`Low Carbon`,location:`Oslo`},{id:`snohvit`,name:`Snøhvit Future Compression`,status:`Maintenance`,discipline:`Operations`,location:`Hammerfest`},{id:`rosebank`,name:`Rosebank Subsea Tieback`,status:`Planned`,discipline:`Subsea`,location:`UK`},{id:`krafla`,name:`Krafla Unmanned Platform`,status:`Maintenance`,discipline:`Subsea`,location:`Stavanger`}],Es={Active:`success`,Planned:`info`,Maintenance:`warning`};function Ds(){let e=oi();return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,fontSize:`0.8125rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-secondary))`},children:[(0,x.jsxs)(`strong`,{"data-testid":`filter-result-count`,children:[`Showing `,e.length,` of `,Ts.length,` assets`]}),(0,x.jsx)(`span`,{children:`Live multi-facet filtering`})]}),(0,x.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(230px, 1fr))`,gap:`8px`},children:[e.map(e=>(0,x.jsxs)(`div`,{"data-testid":`filter-row-${e.id}`,style:{padding:`10px 12px`,borderRadius:`6px`,border:`1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`,display:`flex`,flexDirection:`column`,gap:`4px`},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`8px`},children:[(0,x.jsx)(`strong`,{style:{fontSize:`0.84375rem`},children:e.name}),(0,x.jsx)(ce,{tone:Es[e.status],emphasis:`subtle`,size:`sm`,children:e.status})]}),(0,x.jsxs)(`div`,{style:{fontSize:`0.75rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:[e.discipline,` · `,e.location]})]},e.id)),e.length===0&&(0,x.jsx)(`div`,{style:{gridColumn:`1 / -1`,padding:`16px`,textAlign:`center`,fontSize:`0.84375rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:`No Equinor assets match the current filters.`})]})]})}function Q({label:e,checked:t,onChange:n}){return(0,x.jsxs)(`div`,{className:`doc-knob doc-knob--row`,children:[(0,x.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,x.jsx)(`button`,{type:`button`,role:`switch`,className:`doc-toggle`,"aria-label":e,"aria-checked":t,onClick:()=>n(!t)})]})}function $({label:e,value:t,options:n,onChange:r}){return(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,x.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":e,children:n.map(e=>(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":t===e,onClick:()=>r(e),children:e},e))})]})}function Os({slug:e}){let t=ys.get(e),[n,r]=(0,y.useState)(`grid`),[i,a]=(0,y.useState)(`inherit`),[o,s]=(0,y.useState)(`props`),[c,l]=(0,y.useState)(``),[u,d]=(0,y.useState)(!1),[f,ee]=(0,y.useState)([]),[le,ue]=(0,y.useState)(``),[de,fe]=(0,y.useState)(``),[pe,me]=(0,y.useState)(``),[he,ge]=(0,y.useState)(``),[_e,ve]=(0,y.useState)(``),[ye,be]=(0,y.useState)(``),[xe,Se]=(0,y.useState)(``),[Ce,we]=(0,y.useState)(`Deploy release`),[Te,Ee]=(0,y.useState)(`contained`),[De,Oe]=(0,y.useState)(`primary`),[ke,Ae]=(0,y.useState)(`md`),[h,je]=(0,y.useState)(!1),[Me,Ne]=(0,y.useState)(!1),[Pe,Fe]=(0,y.useState)(!0),[Ie,Le]=(0,y.useState)(!1),[Re,ze]=(0,y.useState)(`primary`),[Be,Ve]=(0,y.useState)(`medium`),[He,Ue]=(0,y.useState)(!1),[We,Ge]=(0,y.useState)(!1),[Ke,qe]=(0,y.useState)(!0),[Je,Ye]=(0,y.useState)(!0),[Xe,Ze]=(0,y.useState)(!1),[Qe,g]=(0,y.useState)(!0),[$e,et]=(0,y.useState)(`north`),[_,st]=(0,y.useState)(!1),[v,ct]=(0,y.useState)(`Facility name`),[ut,dt]=(0,y.useState)(`Johan Sverdrup`),[ft,pt]=(0,y.useState)(!1),[b,mt]=(0,y.useState)(!1),[ht,gt]=(0,y.useState)(!0),[_t,yt]=(0,y.useState)(`EDS v2 tokenized field with live counter.`),[bt,xt]=(0,y.useState)(3),[St,S]=(0,y.useState)(!1),[Ct,wt]=(0,y.useState)(!1),[Tt,Et]=(0,y.useState)(`search`),Dt=(0,y.useMemo)(()=>vs(),[]),[Ot,At]=(0,y.useState)(`h3`),[jt,Mt]=(0,y.useState)(`default`),[Nt,Pt]=(0,y.useState)(!1),[Ft,It]=(0,y.useState)(!1),[Lt,Rt]=(0,y.useState)(!1),[C,zt]=(0,y.useState)(`Johan Sverdrup Phase 2 Operations`),[w,Bt]=(0,y.useState)(`info`),[Vt,Ht]=(0,y.useState)(!0),[Ut,T]=(0,y.useState)(`Telemetry pipeline synced 14 assets with zero warnings.`),[Wt,E]=(0,y.useState)(`default`),[Gt,Xt]=(0,y.useState)(`raised`),[Zt,Qt]=(0,y.useState)(`md`),[$t,en]=(0,y.useState)(!0),[tn,D]=(0,y.useState)(`Johan Sverdrup`),[nn,rn]=(0,y.useState)(`North Sea · Production Active`),[O,an]=(0,y.useState)(`success`),[on,sn]=(0,y.useState)(`subtle`),[cn,ln]=(0,y.useState)(`md`),[un,dn]=(0,y.useState)(`Operational`),[fn,pn]=(0,y.useState)(`filled`),[mn,hn]=(0,y.useState)(`primary`),[gn,_n]=(0,y.useState)(`medium`),[vn,yn]=(0,y.useState)(!0),[bn,xn]=(0,y.useState)(`OR`),[Sn,Cn]=(0,y.useState)(`primary`),[wn,Tn]=(0,y.useState)(`medium`),[En,Dn]=(0,y.useState)(!1),[On,kn]=(0,y.useState)(!0),[k,An]=(0,y.useState)(`primary`),[A,jn]=(0,y.useState)(`medium`),[Mn,Nn]=(0,y.useState)(!1),[Pn,Fn]=(0,y.useState)(`horizontal`),[In,Ln]=(0,y.useState)(`medium`),[Rn,zn]=(0,y.useState)(`No matching assets`),[Bn,j]=(0,y.useState)(`Try clearing your active filters or widening the selected facility scope.`),[Vn,Hn]=(0,y.useState)(`search`),[Un,Wn]=(0,y.useState)(`neutral`),[Gn,Kn]=(0,y.useState)(!1),[qn,Jn]=(0,y.useState)(50),[Yn,Xn]=(0,y.useState)(`Before`),[Zn,Qn]=(0,y.useState)(`After`),[$n,er]=(0,y.useState)(!0),[tr,nr]=(0,y.useState)(!1),[rr,ir]=(0,y.useState)(`Deploy release to Johan Sverdrup cluster`),[ar,or]=(0,y.useState)(`top`),[sr,cr]=(0,y.useState)(250),[lr,ur]=(0,y.useState)(!1),[dr,fr]=(0,y.useState)(!1),[pr,mr]=(0,y.useState)(!0),[hr,gr]=(0,y.useState)(!1),[_r,vr]=(0,y.useState)(`bottom-start`),[yr,br]=(0,y.useState)(!1),[xr,Sr]=(0,y.useState)(null),[Cr,wr]=(0,y.useState)(!1),[Tr,Er]=(0,y.useState)(`md`),[Dr,Or]=(0,y.useState)(!0),[kr,Ar]=(0,y.useState)(!0),[M,jr]=(0,y.useState)(!1),[N,Pr]=(0,y.useState)(!0),[Fr,P]=(0,y.useState)(!0),[Ir,Lr]=(0,y.useState)(!0),[Rr,zr]=(0,y.useState)(!0),[Br,Vr]=(0,y.useState)(480),[Hr,Gr]=(0,y.useState)(`#007079`),[Kr,qr]=(0,y.useState)(null),Jr=(0,y.useMemo)(()=>ws(),[]),[Yr,Xr]=(0,y.useState)(`header`),[Zr,$r]=(0,y.useState)(`Search Equinor assets & projects...`),[ei,ti]=(0,y.useState)(!1),[ni,ri]=(0,y.useState)(Cs[0]),[ai,oi]=(0,y.useState)(!0),[si,ci]=(0,y.useState)(!0),[li,ui]=(0,y.useState)(!0),[di,pi]=(0,y.useState)(!0),[mi,hi]=(0,y.useState)(!0),[_i,vi]=(0,y.useState)(`default`),[yi,bi]=(0,y.useState)(!0),[xi,F]=(0,y.useState)(!1),[Ci,I]=(0,y.useState)(!0),[wi,L]=(0,y.useState)(!1),[Di,Oi]=(0,y.useState)(!1),[R,ki]=(0,y.useState)(!1),[ji,Mi]=(0,y.useState)(!1),[Ni,Pi]=(0,y.useState)(!1),[Fi,Li]=(0,y.useState)(!1),[Ri,zi]=(0,y.useState)(!0),[Bi,qi]=(0,y.useState)(!0),[Ji,Yi]=(0,y.useState)(!1),[Xi,Zi]=(0,y.useState)(!0),[Qi,$i]=(0,y.useState)(!0),[z,na]=(0,y.useState)(!1),[B,ra]=(0,y.useState)(!0),[oa,sa]=(0,y.useState)(!0),[V,ca]=(0,y.useState)(`asset`),[H,ua]=(0,y.useState)(`ascending`),[da,fa]=(0,y.useState)(`Johan Sverdrup`),[pa,ma]=(0,y.useState)(!0),[ha,ga]=(0,y.useState)(`datetime`),[U,ya]=(0,y.useState)(`horizontal`),[ba,xa]=(0,y.useState)(40),[Sa,W]=(0,y.useState)(!1),[Ca,wa]=(0,y.useState)(!1),[Ta,Ea]=(0,y.useState)(`list`),[Da,Oa]=(0,y.useState)(`md`),[ka,Aa]=(0,y.useState)(!1),[G,Na]=(0,y.useState)(!1),[Pa,Fa]=(0,y.useState)(65),[K,Ia]=(0,y.useState)(0),[Ra,za]=(0,y.useState)(100),[Ba,Va]=(0,y.useState)(1),[Ha,Ua]=(0,y.useState)(!0),[Wa,Ga]=(0,y.useState)(`%`),[Ka,q]=(0,y.useState)(!1),J=(0,y.useCallback)((e,t)=>{let n=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),r=t===void 0?void 0:JSON.stringify(t);ee(t=>[{id:Date.now()+Math.random(),time:n,name:e,detail:r},...t].slice(0,20))},[]),Y=()=>{ue(``),fe(``),me(``),ge(``),ve(``),be(``),Se(``)},qa=()=>{we(`Deploy release`),Ee(`contained`),Oe(`primary`),Ae(`md`),je(!1),Ne(!1),Fe(!0),Le(!1),ze(`primary`),Ve(`medium`),Ue(!1),Ge(!1),qe(!0),Ye(!0),Ze(!1),g(!0),et(`north`),st(!1),pt(!1),mt(!1),gt(!0),S(!1),wt(!1),At(`h3`),Mt(`default`),Pt(!1),It(!1),Rt(!1),zt(`Johan Sverdrup Phase 2 Operations`),Bt(`info`),Ht(!0),T(`Telemetry pipeline synced 14 assets with zero warnings.`),E(`default`),Xt(`raised`),Qt(`md`),en(!0),D(`Johan Sverdrup`),rn(`North Sea · Production Active`),an(`success`),sn(`subtle`),ln(`md`),pn(`filled`),hn(`primary`),_n(`medium`),yn(!0),Cn(`primary`),Tn(`medium`),Dn(!1),kn(!0),An(`primary`),jn(`medium`),Nn(!1),Fn(`horizontal`),Ln(`medium`),zn(`No matching assets`),j(`Try clearing your active filters or widening the selected facility scope.`),Hn(`search`),Wn(`neutral`),Kn(!1),Jn(50),Xn(`Before`),Qn(`After`),er(!0),nr(!1),ir(`Deploy release to Johan Sverdrup cluster`),or(`top`),cr(250),ur(!1),fr(!1),mr(!0),gr(!1),vr(`bottom-start`),br(!1),vi(`default`),bi(!0),F(!1),I(!0),L(!1),Oi(!1),ki(!1),Mi(!1),Pi(!1),Li(!1),zi(!0),qi(!0),ma(!0),ga(`datetime`),ya(`horizontal`),xa(40),W(!1),wa(!1),Ea(`list`),Oa(`md`),Aa(!1),Na(!1),Fa(65),Ia(0),za(100),Va(1),Ua(!0),Ga(`%`),q(!1)},Ya=()=>{l(``),r(`grid`),a(`inherit`),Y(),qa(),typeof window<`u`&&window.location.search&&window.history.replaceState(null,``,window.location.pathname)},[Xa,Za]=(0,y.useState)(!1);(0,y.useEffect)(()=>{if(typeof window>`u`)return;let t=new URLSearchParams(window.location.search),n=t.get(`theme`);(n===`light`||n===`dark`||n===`inherit`)&&a(n);let i=t.get(`bg`);if((i===`surface`||i===`canvas`||i===`grid`)&&r(i),e===`button`){let e=t.get(`variant`);(e===`contained`||e===`outlined`||e===`ghost`)&&Ee(e);let n=t.get(`color`);(n===`primary`||n===`secondary`||n===`danger`)&&Oe(n);let r=t.get(`size`);(r===`sm`||r===`md`||r===`lg`)&&Ae(r),t.get(`dense`)===`1`&&je(!0),t.get(`disabled`)===`1`&&Ne(!0)}else if(e===`icon-button`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&ze(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Ve(n),t.get(`rounded`)===`1`&&Ue(!0),t.get(`disabled`)===`1`&&Ge(!0),t.get(`toggle`)===`0`&&qe(!1)}else if(e===`selection-controls`)t.get(`checked`)===`0`&&Ye(!1),t.get(`indeterminate`)===`1`&&Ze(!0),t.get(`switch`)===`0`&&g(!1),t.get(`disabled`)===`1`&&st(!0);else if(e===`text-inputs`)t.get(`outlined`)===`1`&&pt(!0),t.get(`error`)===`1`&&mt(!0);else if(e===`select`)t.get(`outlined`)===`1`&&S(!0),t.get(`disabled`)===`1`&&wt(!0);else if(e===`badge-chip`){let e=t.get(`tone`);(e===`neutral`||e===`accent`||e===`info`||e===`success`||e===`warning`||e===`danger`)&&an(e);let n=t.get(`emphasis`);(n===`subtle`||n===`strong`)&&sn(n);let r=t.get(`chipVariant`);(r===`filled`||r===`outlined`)&&pn(r)}else if(e===`avatar`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&Cn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`)&&Tn(n),t.get(`border`)===`1`&&Dn(!0),t.get(`badge`)===`0`&&kn(!1)}else if(e===`progress`){let e=t.get(`color`);(e===`primary`||e===`neutral`||e===`success`||e===`warning`||e===`danger`)&&An(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&jn(n),t.get(`inactive`)===`1`&&Nn(!0)}else if(e===`overlays`){let e=t.get(`placement`);(e===`top`||e===`bottom`||e===`left`||e===`right`||e===`bottom-start`||e===`bottom-end`||e===`top-start`||e===`top-end`)&&vr(e),t.get(`popover`)===`1`&&gr(!0),t.get(`menu`)===`1`&&br(!0)}else if(e===`dates`){let e=t.get(`range`);(e===`datetime`||e===`distance`||e===`relative`)&&ga(e)}Za(!0)},[e]),(0,y.useEffect)(()=>{if(!Xa||typeof window>`u`)return;let t=new URLSearchParams;i!==`inherit`&&t.set(`theme`,i),n!==`grid`&&t.set(`bg`,n),e===`button`?(Te!==`contained`&&t.set(`variant`,Te),De!==`primary`&&t.set(`color`,De),ke!==`md`&&t.set(`size`,ke),h&&t.set(`dense`,`1`),Me&&t.set(`disabled`,`1`)):e===`icon-button`?(Re!==`primary`&&t.set(`color`,Re),Be!==`medium`&&t.set(`size`,Be),He&&t.set(`rounded`,`1`),We&&t.set(`disabled`,`1`),Ke||t.set(`toggle`,`0`)):e===`selection-controls`?(Je||t.set(`checked`,`0`),Xe&&t.set(`indeterminate`,`1`),Qe||t.set(`switch`,`0`),_&&t.set(`disabled`,`1`)):e===`text-inputs`?(ft&&t.set(`outlined`,`1`),b&&t.set(`error`,`1`)):e===`select`?(St&&t.set(`outlined`,`1`),Ct&&t.set(`disabled`,`1`)):e===`badge-chip`?(O!==`success`&&t.set(`tone`,O),on!==`subtle`&&t.set(`emphasis`,on),fn!==`filled`&&t.set(`chipVariant`,fn)):e===`avatar`?(Sn!==`primary`&&t.set(`color`,Sn),wn!==`medium`&&t.set(`size`,wn),En&&t.set(`border`,`1`),On||t.set(`badge`,`0`)):e===`progress`?(k!==`primary`&&t.set(`color`,k),A!==`medium`&&t.set(`size`,A),Mn&&t.set(`inactive`,`1`)):e===`overlays`?(_r!==`bottom-start`&&t.set(`placement`,_r),hr&&t.set(`popover`,`1`),yr&&t.set(`menu`,`1`)):e===`dates`&&ha!==`datetime`&&t.set(`range`,ha);let r=t.toString(),a=r?`${window.location.pathname}?${r}`:window.location.pathname;a!==`${window.location.pathname}${window.location.search}`&&window.history.replaceState(null,``,a)},[Xa,e,i,n,Te,De,ke,h,Me,Re,Be,He,We,Ke,Je,Xe,Qe,_,ft,b,St,Ct,O,on,fn,Sn,wn,En,On,k,A,Mn,_r,hr,yr,ha]);let Qa=(()=>{switch(e){case`button`:return[{id:`primary`,label:`Primary CTA`,apply:()=>{Ee(`contained`),Oe(`primary`),Ae(`md`),je(!1),Ne(!1),Fe(!0)}},{id:`danger`,label:`Danger + Icon`,apply:()=>{Ee(`contained`),Oe(`danger`),Ae(`md`),je(!1),Ne(!1),Fe(!0)}},{id:`outlined`,label:`Outlined Secondary`,apply:()=>{Ee(`outlined`),Oe(`secondary`),je(!1),Ne(!1)}},{id:`dense`,label:`Dense Toolbar`,apply:()=>{Ee(`ghost`),Oe(`primary`),Ae(`sm`),je(!0),Ne(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>{Ee(`contained`),Ne(!0)}}];case`icon-button`:return[{id:`primary`,label:`Primary Action`,apply:()=>{ze(`primary`),Ve(`medium`),Ue(!1),Ge(!1),qe(!0)}},{id:`danger-round`,label:`Danger Rounded`,apply:()=>{ze(`danger`),Ue(!0),Ge(!1)}},{id:`toggle-off`,label:`Toggle Off`,apply:()=>{qe(!1),Ge(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>Ge(!0)}];case`selection-controls`:return[{id:`active`,label:`All Active`,apply:()=>{Ye(!0),Ze(!1),g(!0),st(!1)}},{id:`indeterminate`,label:`Indeterminate`,apply:()=>{Ze(!0),st(!1)}},{id:`disabled`,label:`Disabled Group`,apply:()=>st(!0)}];case`text-inputs`:return[{id:`filled`,label:`Default Filled`,apply:()=>{pt(!1),mt(!1),gt(!0)}},{id:`outlined`,label:`Outlined + Counter`,apply:()=>{pt(!0),mt(!1),gt(!0)}},{id:`error`,label:`Error State`,apply:()=>{mt(!0)}}];case`select`:return[{id:`std`,label:`Standard`,apply:()=>{S(!1),wt(!1),Et(`search`)}},{id:`outlined`,label:`Outlined + List Icon`,apply:()=>{S(!0),wt(!1),Et(`list`)}},{id:`disabled`,label:`Disabled`,apply:()=>wt(!0)}];case`typography`:return[{id:`heading`,label:`Section Heading`,apply:()=>{At(`h3`),Mt(`default`),Pt(!1),It(!1),Rt(!1)}},{id:`accent-overline`,label:`Accent Overline`,apply:()=>{At(`overline`),Mt(`accent`),Pt(!1),It(!1),Rt(!1)}},{id:`danger-caption`,label:`Danger Caption`,apply:()=>{At(`caption`),Mt(`danger`),Pt(!1),It(!1),Rt(!1)}}];case`banner`:return[{id:`info`,label:`Info Notice`,apply:()=>{Bt(`info`),Ht(!0)}},{id:`warning`,label:`Warning Alert`,apply:()=>{Bt(`warning`),Ht(!0)}},{id:`danger`,label:`Danger Alert`,apply:()=>{Bt(`danger`),Ht(!0)}},{id:`success`,label:`Success Confirmation`,apply:()=>{Bt(`success`),Ht(!1)}}];case`card`:return[{id:`raised`,label:`Raised Interactive`,apply:()=>{E(`default`),Xt(`raised`),Qt(`md`),en(!0)}},{id:`info`,label:`Info Surface`,apply:()=>{E(`info`),Xt(`none`),Qt(`md`),en(!1)}},{id:`overlay`,label:`Overlay Large`,apply:()=>{E(`default`),Xt(`overlay`),Qt(`lg`),en(!0)}}];case`badge-chip`:return[{id:`operational`,label:`Operational`,apply:()=>{an(`success`),sn(`subtle`),dn(`Operational`),pn(`filled`),hn(`primary`)}},{id:`warning`,label:`Warning Strong`,apply:()=>{an(`warning`),sn(`strong`),dn(`Degraded`),pn(`filled`),hn(`warning`)}},{id:`danger`,label:`Danger Alert`,apply:()=>{an(`danger`),sn(`strong`),dn(`Incident`),pn(`outlined`),hn(`danger`)}}];case`avatar`:return[{id:`badge`,label:`With Status Badge`,apply:()=>{Cn(`primary`),Tn(`medium`),Dn(!1),kn(!0)}},{id:`bordered`,label:`Bordered Large`,apply:()=>{Cn(`primary`),Tn(`large`),Dn(!0),kn(!0)}},{id:`danger`,label:`Danger Accent`,apply:()=>{Cn(`danger`),Dn(!1)}}];case`progress`:return[{id:`primary`,label:`Primary Loaders`,apply:()=>{An(`primary`),jn(`medium`),Nn(!1)}},{id:`large`,label:`Large Scale`,apply:()=>{An(`primary`),jn(`large`),Nn(!1)}},{id:`paused`,label:`Paused Skeletons`,apply:()=>Nn(!0)}];case`overlays`:return[{id:`pop-bottom`,label:`Open Popover (Bottom)`,apply:()=>{vr(`bottom-start`),gr(!0),br(!1)}},{id:`pop-top`,label:`Popover (Top)`,apply:()=>{vr(`top`),gr(!0),br(!1)}},{id:`menu`,label:`Open Menu`,apply:()=>{gr(!1),br(!0)}}];case`tooltip`:return[{id:`tt-top`,label:`Top (Default)`,apply:()=>{or(`top`),cr(250),ur(!1)}},{id:`tt-instant`,label:`Bottom Instant (0ms)`,apply:()=>{or(`bottom`),cr(0),ur(!1)}},{id:`tt-disabled`,label:`Disabled`,apply:()=>{ur(!0)}}];case`empty-state`:return[{id:`es-search`,label:`Zero Results`,apply:()=>{Wn(`neutral`),Hn(`search`),zn(`No matching assets`),Kn(!1)}},{id:`es-warning`,label:`Warning Compact`,apply:()=>{Wn(`warning`),Hn(``),zn(`Partial telemetry coverage`),Kn(!0)}},{id:`es-danger`,label:`Error State`,apply:()=>{Wn(`danger`),Hn(``),zn(`Unable to load facility metrics`),Kn(!1)}}];case`image-compare`:return[{id:`ic-half`,label:`50 / 50 Split`,apply:()=>{Jn(50),er(!0),nr(!1)}},{id:`ic-left`,label:`Focus After (25%)`,apply:()=>{Jn(25),er(!0),nr(!1)}},{id:`ic-right`,label:`Focus Before (75%)`,apply:()=>{Jn(75),er(!1),nr(!1)}}];case`dialog`:return[{id:`dlg-md`,label:`Medium (560px)`,apply:()=>{Er(`md`),Or(!0),Ar(!0),wr(!0)}},{id:`dlg-lg`,label:`Large Form (780px)`,apply:()=>{Er(`lg`),Or(!0),Ar(!0),wr(!0)}},{id:`dlg-blocking`,label:`Non-dismissible`,apply:()=>{Er(`sm`),Or(!1),Ar(!1),wr(!0)}}];case`side-sheet`:return[{id:`ss-default`,label:`Default (480px + Fullscreen)`,apply:()=>{Vr(480),P(!0),Pr(!0),Lr(!0),Gr(`#007079`),jr(!0)}},{id:`ss-wide`,label:`Wide Inspector (640px)`,apply:()=>{Vr(640),P(!0),Lr(!0),Gr(`#243746`),jr(!0)}},{id:`ss-nonblocking`,label:`Non-blocking Docked`,apply:()=>{Vr(420),P(!1),Pr(!0),Gr(`#eb0000`),jr(!0)}}];case`dates`:return[{id:`dt`,label:`DateTime`,apply:()=>ga(`datetime`)},{id:`dist`,label:`Distance`,apply:()=>ga(`distance`)},{id:`rel`,label:`Relative`,apply:()=>ga(`relative`)}];case`split-panel`:return[{id:`sidebar-stage`,label:`Sidebar + Stage`,apply:()=>{ya(`horizontal`),xa(32),W(!1),wa(!1)}},{id:`vertical-split`,label:`Vertical 50/50`,apply:()=>{ya(`vertical`),xa(50),W(!0),wa(!1)}}];case`segmented-control`:return[{id:`theme-switch`,label:`Compact Full-Width`,apply:()=>{Oa(`sm`),Aa(!0),Na(!1)}},{id:`default`,label:`Medium Inline`,apply:()=>{Oa(`md`),Aa(!1),Na(!1)}}];case`slider`:return[{id:`opacity`,label:`Opacity (%)`,apply:()=>{Ia(0),za(100),Va(1),Fa(65),Ga(`%`),Ua(!0),q(!1)}},{id:`stepped`,label:`Stepped (10)`,apply:()=>{Ia(0),za(100),Va(10),Fa(40),Ga(`%`),Ua(!0),q(!1)}}];default:return[]}})(),X={};le&&(X[`--eds-color-bg-accent-fill-emphasis-default`]=le),de&&(X[`--eds-spacing-border-radius-rounded`]=de),pe&&(X[`--fwc-star-progress-color`]=pe),he&&(X[`--fwc-skeleton-fill-color`]=he),_e&&(X[`--fwc-avatar-size`]=_e),ye&&(X[`--fwc-checkbox-size`]=ye),xe&&(X[`--fwc-chip-size`]=xe);let $a=Object.keys(X).length>0;if(!t)return null;let eo=(()=>{switch(e){case`button`:{let e=[`variant="${Te}"`,`color="${De}"`,ke===`md`?``:`size="${ke}"`,h?`dense`:``,Pe?`icon="notifications"`:``,Pe&&Ie?`trailing-icon`:``,Me?`disabled`:``].filter(Boolean).join(` `);return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/button';\n\n<fwc-button ${e}>${Ce}</fwc-button>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Button } from '@equinor/fusion-components-react/button';\n\n<Button\n  variant="${Te}"\n  color="${De}"\n  size="${ke}"${h?`
  dense`:``}${Pe?`
  icon="notifications"`:``}${Pe&&Ie?`
  trailingIcon`:``}${Me?`
  disabled`:``}\n  onFusionClick={(e) => console.log(e.detail)}\n>\n  ${Ce}\n</Button>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<!-- Option A: One-script autoloader + scoped <fwc-theme> -->\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n<!-- Option B: One-by-one code-split entries (shared Lit chunk) -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script> -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"><\/script> -->\n\n<fwc-theme color-scheme="light">\n  <fwc-button ${e}>${Ce}</fwc-button>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`cta_btn`,component:`Button`,variant:Te===`ghost`?`ghost`:De===`danger`?`danger`:De===`secondary`?`secondary`:`primary`,size:ke,child:`cta_label`,action:{event:{name:`deploy_release`}}},null,2)}]}case`icon-button`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/icon-button';\n\n<fwc-icon-button icon="notifications" color="${Re}" size="${Be}"${He?` rounded`:``}${We?` disabled`:``}></fwc-icon-button>\n<fwc-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${Be}"${He?` rounded`:``}${Ke?` on`:``}></fwc-icon-button-toggle>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { IconButton, IconButtonToggle } from '@equinor/fusion-components-react/icon-button';\n\n<IconButton icon="notifications" color="${Re}" size="${Be}"${He?` rounded`:``}${We?` disabled`:``} />\n<IconButtonToggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="${Be}"${He?` rounded`:``}${Ke?` on`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon-button.js"><\/script>\n\n<fwc-theme>\n  <fwc-icon-button icon="notifications" color="${Re}" size="${Be}"></fwc-icon-button>\n</fwc-theme>`}];case`selection-controls`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fwc-checkbox${Je?` checked`:``}${Xe?` indeterminate`:``}${_?` disabled`:``}></fwc-checkbox>\n<fwc-switch${Qe?` selected`:``}${_?` disabled`:``}></fwc-switch>\n<fwc-radio name="basin" value="north"${$e===`north`?` checked`:``}></fwc-radio>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${Je}} indeterminate={${Xe}} disabled={${_}} />\n<Switch selected={${Qe}} disabled={${_}} />\n<Radio name="basin" value="north" checked={${$e===`north`}} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-checkbox${Je?` checked`:``}></fwc-checkbox>\n  <fwc-switch${Qe?` selected`:``}></fwc-switch>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`confirm`,component:`CheckBox`,label:`Enable strict EDS v2 tokens`,value:{"@path":`/enabled`}},null,2)}];case`text-inputs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fwc-textinput label="${v}" value="${ut}"${ft?` outlined`:``}${b?` error-message="Required field"`:``}${ht?` char-counter max-length="40"`:``}></fwc-textinput>\n<fwc-textarea label="Notes" rows="${bt}"${ft?` outlined`:``}></fwc-textarea>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${v}"\n  value="${ut}"${ft?`
  outlined`:``}${b?`
  errorMessage="Required field"`:``}${ht?`
  charCounter
  maxLength={40}`:``}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/textinput.js"><\/script>\n\n<fwc-theme>\n  <fwc-textinput label="${v}" value="${ut}"${ft?` outlined`:``}></fwc-textinput>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`facility`,component:`TextField`,label:v,variant:`shortText`,value:{"@path":`/facility`}},null,2)}];case`select`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-select label="Environment"${St?` outlined`:``}${Ct?` disabled`:``}>\n  <fwc-list-item value="prod" selected>Production</fwc-list-item>\n  <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  <fwc-list-item value="ci">Continuous Integration</fwc-list-item>\n</fwc-select>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Select, ListItem } from '@equinor/fusion-components-react';\n\n<Select label="Environment"${St?` outlined`:``}${Ct?` disabled`:``}>\n  <ListItem value="prod" selected>Production</ListItem>\n  <ListItem value="qa">Quality Assurance</ListItem>\n</Select>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/select.js"><\/script>\n\n<fwc-theme>\n  <fwc-select label="Environment"${St?` outlined`:``}${Ct?` disabled`:``}>\n    <fwc-list-item value="prod" selected>Production</fwc-list-item>\n    <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  </fwc-select>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`env_picker`,component:`ChoicePicker`,label:`Environment`,variant:`mutuallyExclusive`,value:{"@path":`/env`},options:[{label:`Production`,value:`prod`},{label:`QA`,value:`qa`}]},null,2)}];case`typography`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/typography';\n\n<fwc-typography variant="${Ot}"${jt==="default"?``:` tone="${jt}"`}${Nt?` bold`:``}${Ft?` italic`:``}${Lt?` no-wrap`:``}>${C}</fwc-typography>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Typography } from '@equinor/fusion-components-react/typography';\n\n<Typography variant="${Ot}"${jt==="default"?``:` tone="${jt}"`}${Nt?` bold`:``}${Ft?` italic`:``}${Lt?` noWrap`:``}>\n  ${C}\n</Typography>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/typography.js"><\/script>\n\n<fwc-theme>\n  <fwc-typography variant="${Ot}">${C}</fwc-typography>\n</fwc-theme>`}];case`banner`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/banner';\n\n<fwc-banner tone="${w}"${Vt?` dismissible`:``}>\n  ${Ut}\n  <fwc-button slot="actions" variant="outlined" size="sm">Inspect</fwc-button>\n</fwc-banner>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Banner } from '@equinor/fusion-components-react/banner';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Banner tone="${w}"${Vt?` dismissible onClose={(e) => console.log(e.detail)}`:``}>\n  <Banner.Message>${Ut}</Banner.Message>\n  <Banner.Actions>\n    <Button variant="outlined" size="sm">Inspect</Button>\n  </Banner.Actions>\n</Banner>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/banner.js"><\/script>\n\n<fwc-theme>\n  <fwc-banner tone="${w}"${Vt?` dismissible`:``}>${Ut}</fwc-banner>\n</fwc-theme>`}];case`card`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/card';\n\n<fwc-card variant="${Wt}" elevation="${Gt}" padding="${Zt}"${$t?` interactive`:``} heading="${tn}" subheading="${nn}">\n  <p>Structured EDS v2 card surface with slots for media, header, body, and actions.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined" size="sm">Open</fwc-button>\n  </div>\n</fwc-card>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Card } from '@equinor/fusion-components-react/card';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Card variant="${Wt}" elevation="${Gt}" padding="${Zt}"${$t?` interactive onFusionClick={(e) => console.log(e.detail)}`:``} heading="${tn}" subheading="${nn}">\n  <Card.Content>Structured EDS v2 card surface.</Card.Content>\n  <Card.Actions>\n    <Button variant="outlined" size="sm">Open</Button>\n  </Card.Actions>\n</Card>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/card.js"><\/script>\n\n<fwc-theme>\n  <fwc-card variant="${Wt}" elevation="${Gt}" heading="${tn}">Card body</fwc-card>\n</fwc-theme>`}];case`badge-chip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fwc-badge tone="${O}" emphasis="${on}" size="${cn}">${un}</fwc-badge>\n<fwc-chip variant="${fn}" color="${mn}" size="${gn}" value="North Sea"${vn?` removable`:``}></fwc-chip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Badge, Chip } from '@equinor/fusion-components-react';\n\n<Badge tone="${O}" emphasis="${on}" size="${cn}">${un}</Badge>\n<Chip variant="${fn}" color="${mn}" size="${gn}" value="North Sea"${vn?` removable`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/chip.js"><\/script>\n\n<fwc-theme>\n  <fwc-badge tone="${O}" emphasis="${on}">${un}</fwc-badge>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`status`,component:`Badge`,text:un,tone:O,emphasis:on},null,2)}];case`overlays`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fwc-popover placement="${_r}"${hr?` show`:``}>\n  <fwc-button variant="outlined">Toggle popover</fwc-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fwc-popover>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Popover, Button } from '@equinor/fusion-components-react';\n\n<Popover placement="${_r}" show={open}>\n  <Button variant="outlined" onFusionClick={() => setOpen(!open)}>Toggle popover</Button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</Popover>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/popover.js"><\/script>\n\n<fwc-theme>\n  <fwc-popover placement="${_r}">\n    <fwc-button variant="outlined">Toggle popover</fwc-button>\n    <div slot="popover">Anchored via @floating-ui/dom</div>\n  </fwc-popover>\n</fwc-theme>`}];case`dialog`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/dialog';\nimport '@equinor/fusion-components-web/button';\n\n<fwc-dialog\n  size="${Tr}"${Cr?`
  open`:``}${Dr?``:`
  dismissible="false"`}${kr?``:`
  closable="false"`}\n  heading="Publish delivery plan"\n>\n  <p>Confirm the changes before publishing to GitHub.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined">Cancel</fwc-button>\n    <fwc-button variant="contained">Publish</fwc-button>\n  </div>\n</fwc-dialog>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Dialog } from '@equinor/fusion-components-react/dialog';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Dialog\n  open={open}\n  size="${Tr}"\n  isDismissable={${Dr}}\n  closable={${kr}}\n  onClose={() => setOpen(false)}\n>\n  <Dialog.Header>\n    <Dialog.Title>Publish delivery plan</Dialog.Title>\n  </Dialog.Header>\n  <Dialog.CustomContent>\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </Dialog.CustomContent>\n  <Dialog.Actions>\n    <Button variant="outlined" onFusionClick={() => setOpen(false)}>Cancel</Button>\n    <Button variant="contained" onFusionClick={() => setOpen(false)}>Publish</Button>\n  </Dialog.Actions>\n</Dialog>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-dialog open size="${Tr}" heading="Publish delivery plan">\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </fwc-dialog>\n</fwc-theme>`}];case`side-sheet`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/side-sheet';\n\n<fwc-side-sheet${M?`
  open`:``}\n  min-width="${Br}"${N?``:`
  dismissible="false"`}${Fr?``:`
  modal="false"`}${Ir?`
  enable-fullscreen`:``}${Rr?``:`
  animate="false"`}\n  indicator-color="${Hr}"\n  heading="Artifact Inspector"\n  sub-heading="Drag the left edge to resize"\n>\n  <p>Inspect details without leaving the main workspace.</p>\n</fwc-side-sheet>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SideSheet } from '@equinor/fusion-components-react/side-sheet';\n\n<SideSheet\n  isOpen={open}\n  isDismissable={${N}}\n  modal={${Fr}}\n  minWidth={${Br}}\n  enableFullscreen={${Ir}}\n  animate={${Rr}}\n  onClose={() => setOpen(false)}\n>\n  <SideSheet.Indicator color="${Hr}" />\n  <SideSheet.Title title="Artifact Inspector" />\n  <SideSheet.SubTitle subTitle="Drag the left edge to resize" />\n  <SideSheet.Content>\n    <p>Inspect details without leaving the main workspace.</p>\n  </SideSheet.Content>\n</SideSheet>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-side-sheet open min-width="${Br}" enable-fullscreen heading="Artifact Inspector">\n    <p>Drag the left edge handle to resize.</p>\n  </fwc-side-sheet>\n</fwc-theme>`}];case`context-selector`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/context-selector';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-searchable-dropdown-provider>\n  <fwc-context-selector\n    variant="${Yr}"\n    placeholder="${Zr}"${ei?`
    disabled`:``}\n  ></fwc-context-selector>\n</fwc-searchable-dropdown-provider>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import {\n  ContextProvider,\n  ContextSearch,\n} from '@equinor/fusion-components-react/context-selector';\n\n<ContextProvider resolver={resolver}>\n  <ContextSearch\n    variant="${Yr}"\n    placeholder="${Zr}"${ei?`
    disabled`:``}\n    previewItem={selected}\n    onSelect={(e) => setSelected(e.detail.selected[0])}\n    onClearContext={() => setSelected(undefined)}\n  />\n</ContextProvider>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-context-selector variant="${Yr}" placeholder="${Zr}"></fwc-context-selector>\n</fwc-theme>`}];case`split-panel`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/split-panel';\n\n<fwc-split-panel\n  orientation="${U}"\n  position="${Math.round(ba)}"${Sa?`
  snap="25% 50% 75%"`:``}${Ca?`
  disabled`:``}\n>\n  <div slot="start">Start pane</div>\n  <div slot="end">End pane</div>\n</fwc-split-panel>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SplitPanel } from '@equinor/fusion-components-react/split-panel';\n\n<SplitPanel\n  orientation="${U}"\n  position={${Math.round(ba)}}${Sa?`
  snap="25% 50% 75%"`:``}${Ca?`
  disabled`:``}\n  onReposition={(e) => setPosition(e.detail.position)}\n>\n  <div slot="start">Start pane</div>\n  <div slot="end">End pane</div>\n</SplitPanel>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-split-panel orientation="${U}" position="${Math.round(ba)}">\n    <div slot="start">Start pane</div>\n    <div slot="end">End pane</div>\n  </fwc-split-panel>\n</fwc-theme>`}];case`segmented-control`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/segmented-control';\n\n<fwc-segmented-control\n  label="View mode"\n  value="${Ta}"\n  size="${Da}"${ka?`
  full-width`:``}${G?`
  disabled`:``}\n>\n  <fwc-segmented-control-item value="list">List</fwc-segmented-control-item>\n  <fwc-segmented-control-item value="grid">Grid</fwc-segmented-control-item>\n  <fwc-segmented-control-item value="table">Table</fwc-segmented-control-item>\n</fwc-segmented-control>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SegmentedControl } from '@equinor/fusion-components-react/segmented-control';\n\n<SegmentedControl\n  label="View mode"\n  value="${Ta}"\n  size="${Da}"${ka?`
  fullWidth`:``}${G?`
  disabled`:``}\n  onChange={(e) => setValue(e.detail.value)}\n>\n  <SegmentedControl.Item value="list">List</SegmentedControl.Item>\n  <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>\n  <SegmentedControl.Item value="table">Table</SegmentedControl.Item>\n</SegmentedControl>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-segmented-control value="${Ta}" size="${Da}">\n    <fwc-segmented-control-item value="list">List</fwc-segmented-control-item>\n    <fwc-segmented-control-item value="grid">Grid</fwc-segmented-control-item>\n    <fwc-segmented-control-item value="table">Table</fwc-segmented-control-item>\n  </fwc-segmented-control>\n</fwc-theme>`}];case`slider`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/slider';\n\n<fwc-slider\n  label="Opacity"\n  min="${K}"\n  max="${Ra}"\n  step="${Ba}"\n  value="${Pa}"${Ha?`
  show-value`:``}${Wa?`\n  unit="${Wa}"`:``}${Ka?`
  disabled`:``}\n></fwc-slider>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Slider } from '@equinor/fusion-components-react/slider';\n\n<Slider\n  label="Opacity"\n  min={${K}}\n  max={${Ra}}\n  step={${Ba}}\n  value={${Pa}}${Ha?`
  showValue`:``}${Wa?`\n  unit="${Wa}"`:``}${Ka?`
  disabled`:``}\n  onInput={(e) => setValue(e.detail.value)}\n  onChange={(e) => setValue(e.detail.value)}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-slider label="Opacity" value="${Pa}" show-value unit="${Wa}"></fwc-slider>\n</fwc-theme>`}];case`filter`:return[{id:`react`,label:`React Filter Suite`,language:`tsx`,code:`import {\n  FilterProvider,\n  FilterPanel,\n  CheckboxFilter,\n  useFilterData,\n} from '@equinor/fusion-components-react/filter';\n\n<FilterProvider data={assets} initialSelection={{ status: new Set(['Active']) }}>\n  <FilterPanel\n    showBar={${ai}}\n    showFilters={${si}}\n    showSelection={${li}}\n    showSelector={${di}}\n  >\n    <CheckboxFilter filterKey="status" title="Status" enableAll={${mi}} />\n    <CheckboxFilter filterKey="discipline" title="Discipline" enableAll={${mi}} />\n    <CheckboxFilter filterKey="location" title="Location" />\n  </FilterPanel>\n  <FilteredAssetGrid />\n</FilterProvider>`},{id:`html`,label:`Hooks API`,language:`tsx`,code:`import {
  useFilterData,
  useFilterSelection,
  useClearFilter,
} from '@equinor/fusion-components-react/filter';

function FilteredAssetGrid() {
  const items = useFilterData<Asset>();
  const { clear, hasChanges } = useClearFilter();
  return <div>{items.length} matching assets</div>;
}`}];case`tabs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/tabs';\n\n<fwc-tabs variant="${_i}"${xi?` scrollable`:``}${yi?``:` display-line="false"`}${wi?` panel-height="140px"`:``}>\n  <fwc-tab tab-key="overview">Overview</fwc-tab>\n  <fwc-tab tab-key="telemetry">Telemetry</fwc-tab>\n  <fwc-tab tab-key="audit"${Di?` disabled`:``}>Audit Log</fwc-tab>\n  <fwc-tab tab-key="settings"${Ci?` align="right"`:``}>Settings</fwc-tab>\n  <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="telemetry">Telemetry content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="audit">Audit log content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n</fwc-tabs>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Tabs, Tab } from '@equinor/fusion-components-react/tabs';\n\n<Tabs variant="${_i}"${xi?` scrollable`:``}${yi?``:` displayLine={false}`}${wi?` panelHeight="140px"`:``} onChange={(e) => console.log(e.detail)}>\n  <Tab tabKey="overview" title="Overview">Overview content</Tab>\n  <Tab tabKey="telemetry" title="Telemetry">Telemetry content</Tab>\n  <Tab tabKey="audit" title="Audit Log"${Di?` disabled`:``}>Audit log content</Tab>\n  <Tab tabKey="settings" title="Settings"${Ci?` right`:``}>Settings content</Tab>\n</Tabs>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-tabs variant="${_i}">\n    <fwc-tab tab-key="overview">Overview</fwc-tab>\n    <fwc-tab tab-key="settings" align="right">Settings</fwc-tab>\n    <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n    <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n  </fwc-tabs>\n</fwc-theme>`}];case`stepper`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/stepper';\n\n<fwc-stepper initial-step-key="config"${R?` force-order`:``}${ji?` hide-nav-buttons`:``}${Ni?` vertical-steps`:``}${Fi?` horizontal-title`:``}${Ri?` divider`:``}>\n  <fwc-step step-key="config" title="Configure" description="Select target environment"${Bi?` done`:``}>\n    <p>Configure deployment parameters and target cluster.</p>\n  </fwc-step>\n  <fwc-step step-key="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts and telemetry checks.</p>\n  </fwc-step>\n  <fwc-step step-key="release" title="Release" description="Publish to Fusion Portal">\n    <p>Review release notes and publish to production.</p>\n  </fwc-step>\n</fwc-stepper>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Stepper, Step } from '@equinor/fusion-components-react/stepper';\n\n<Stepper\n  initialStepKey="config"${R?`
  forceOrder`:``}${ji?`
  hideNavButtons`:``}${Ni?`
  verticalSteps`:``}${Fi?`
  horizontalTitle`:``}${Ri?`
  divider`:``}\n  onChange={(stepKey, allSteps) => console.log(stepKey, allSteps)}\n>\n  <Step stepKey="config" title="Configure" description="Select target environment"${Bi?` done`:``}>\n    <p>Configure deployment parameters.</p>\n  </Step>\n  <Step stepKey="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts.</p>\n  </Step>\n  <Step stepKey="release" title="Release" description="Publish to Fusion Portal">\n    <p>Publish to production.</p>\n  </Step>\n</Stepper>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-stepper initial-step-key="config"${Ri?` divider`:``}>\n    <fwc-step step-key="config" title="Configure">Step 1 content</fwc-step>\n    <fwc-step step-key="validate" title="Validate">Step 2 content</fwc-step>\n  </fwc-stepper>\n</fwc-theme>`}];case`table`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/table';\n\n<fwc-table${Ji?` dense`:``}${Xi?` striped`:``}${Qi?` sticky-header`:``}${z?` bordered`:``}${oa?` caption="North Sea Production Overview"`:``}>\n  <fwc-table-head>\n    <fwc-table-row>\n      <fwc-table-header-cell${B?` sortable column="asset" sort-direction="${V===`asset`?H:`none`}"`:``}>Asset</fwc-table-header-cell>\n      <fwc-table-header-cell${B?` sortable column="region" sort-direction="${V===`region`?H:`none`}"`:``}>Region</fwc-table-header-cell>\n      <fwc-table-header-cell>Status</fwc-table-header-cell>\n      <fwc-table-header-cell align="right"${B?` sortable column="output" sort-direction="${V===`output`?H:`none`}"`:``}>Output (kboe/d)</fwc-table-header-cell>\n    </fwc-table-row>\n  </fwc-table-head>\n  <fwc-table-body>\n    <fwc-table-row interactive selected>\n      <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n      <fwc-table-cell>North Sea</fwc-table-cell>\n      <fwc-table-cell>Operational</fwc-table-cell>\n      <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n    </fwc-table-row>\n  </fwc-table-body>\n</fwc-table>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Table } from '@equinor/fusion-components-react/table';\n\n<Table${Ji?`
  dense`:``}${Xi?`
  striped`:``}${Qi?`
  stickyHeader`:``}${z?`
  bordered`:``}${oa?`
  caption="North Sea Production Overview"`:``}\n  onSort={(e) => console.log(e.detail)}\n>\n  <Table.Head>\n    <Table.Row>\n      <Table.HeaderCell${B?` sortable column="asset" sortDirection="${V===`asset`?H:`none`}"`:``}>Asset</Table.HeaderCell>\n      <Table.HeaderCell${B?` sortable column="region" sortDirection="${V===`region`?H:`none`}"`:``}>Region</Table.HeaderCell>\n      <Table.HeaderCell>Status</Table.HeaderCell>\n      <Table.HeaderCell align="right"${B?` sortable column="output" sortDirection="${V===`output`?H:`none`}"`:``}>Output (kboe/d)</Table.HeaderCell>\n    </Table.Row>\n  </Table.Head>\n  <Table.Body>\n    <Table.Row interactive selected>\n      <Table.Cell>Johan Sverdrup</Table.Cell>\n      <Table.Cell>North Sea</Table.Cell>\n      <Table.Cell>Operational</Table.Cell>\n      <Table.Cell align="right" numeric>755</Table.Cell>\n    </Table.Row>\n  </Table.Body>\n</Table>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-table${Ji?` dense`:``}${Xi?` striped`:``}${z?` bordered`:``}>\n    <fwc-table-head>\n      <fwc-table-row>\n        <fwc-table-header-cell sortable column="asset">Asset</fwc-table-header-cell>\n        <fwc-table-header-cell align="right">Output (kboe/d)</fwc-table-header-cell>\n      </fwc-table-row>\n    </fwc-table-head>\n    <fwc-table-body>\n      <fwc-table-row>\n        <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n        <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n      </fwc-table-row>\n    </fwc-table-body>\n  </fwc-table>\n</fwc-theme>`}];case`tooltip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/tooltip';\n\n<fwc-tooltip content="${rr}" placement="${ar}" enter-delay="${sr}"${lr?` disabled`:``}>\n  <fwc-button variant="outlined">Hover or focus me</fwc-button>\n</fwc-tooltip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Tooltip } from '@equinor/fusion-components-react/tooltip';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Tooltip\n  content="${rr}"\n  placement="${ar}"\n  enterDelay={${sr}}${lr?`
  disabled`:``}\n>\n  <Button variant="outlined">Hover or focus me</Button>\n</Tooltip>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-tooltip content="${rr}" placement="${ar}">\n    <fwc-button variant="outlined">Hover or focus me</fwc-button>\n  </fwc-tooltip>\n</fwc-theme>`}];case`empty-state`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/empty-state';\n\n<fwc-empty-state\n  heading="${Rn}"\n  description="${Bn}"${Vn?`\n  icon="${Vn}"`:``}\n  variant="${Un}"${Gn?`
  compact`:``}\n>\n  <fwc-button slot="actions" variant="outlined">Reset filters</fwc-button>\n</fwc-empty-state>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { EmptyState } from '@equinor/fusion-components-react/empty-state';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<EmptyState\n  heading="${Rn}"\n  description="${Bn}"${Vn?`\n  icon="${Vn}"`:``}\n  variant="${Un}"${Gn?`
  compact`:``}\n>\n  <Button slot="actions" variant="outlined">Reset filters</Button>\n</EmptyState>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-empty-state heading="${Rn}" description="${Bn}" variant="${Un}">\n    <fwc-button slot="actions" variant="outlined">Reset filters</fwc-button>\n  </fwc-empty-state>\n</fwc-theme>`}];case`image-compare`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/image-compare';\n\n<fwc-image-compare\n  before-src="/baseline.png"\n  after-src="/current.png"\n  before-label="${Yn}"\n  after-label="${Zn}"\n  position="${qn}"${$n?``:`
  checkerboard="false"`}${tr?`
  disabled`:``}\n></fwc-image-compare>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ImageCompare } from '@equinor/fusion-components-react/image-compare';\n\n<ImageCompare\n  beforeSrc="/baseline.png"\n  afterSrc="/current.png"\n  beforeLabel="${Yn}"\n  afterLabel="${Zn}"\n  position={${qn}}\n  checkerboard={${$n}}${tr?`
  disabled`:``}\n  onChange={(e) => console.log(e.detail.position)}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-image-compare before-src="/baseline.png" after-src="/current.png" position="${qn}"></fwc-image-compare>\n</fwc-theme>`}];default:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '${t.webSubpath}';\n\n<${t.tags[0]}></${t.tags[0]}>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ... } from '${t.reactSubpath}';`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/${t.webSubpath.split(`/`).pop()}.js"><\/script>\n\n<fwc-theme>\n  <${t.tags[0]}></${t.tags[0]}>\n</fwc-theme>`}]}})(),to=$a?eo.map(e=>{let t=Object.entries(X);if(e.id===`html`||e.id===`bundle`){let n=`<style>\n  .demo-host {\n${t.map(([e,t])=>`    ${e}: ${t};`).join(`
`)}\n  }\n</style>\n\n`;return{...e,code:`${n}${e.code}`}}if(e.id===`react`){let n=`const tokenOverrides = {\n${t.map(([e,t])=>`  '${e}': '${t}',`).join(`
`)}\n} as React.CSSProperties;\n\n`;return{...e,code:`${n}${e.code}`}}return e}):eo,no=()=>{switch(e){case`button`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`16px`},children:[(0,x.jsx)(p,{variant:Te,color:De,size:ke,dense:h,disabled:Me,icon:Pe?`notifications`:void 0,trailingIcon:Ie,onFusionClick:e=>J(`fusion-click`,{variant:e.detail?.variant,color:De}),children:Ce}),(0,x.jsx)(re,{href:`#api`,variant:Te===`contained`||Te===`outlined`||Te===`ghost`?Te:`outlined`,color:De,dense:h,disabled:Me,icon:Pe?`external_link`:void 0,trailingIcon:Ie,label:`API docs link`})]});case`icon-button`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,x.jsx)(Ti,{icon:`notifications`,color:Re,size:Be,rounded:He,disabled:We,label:`Notifications`,onFusionClick:e=>J(`fusion-click`,e.detail)}),(0,x.jsx)(Ei,{onIcon:`wifi`,offIcon:`wifi_off`,onColor:`success`,offColor:`danger`,size:Be,rounded:He,disabled:We,on:Ke,onChange:e=>{let t=e.detail;typeof t?.isOn==`boolean`&&(qe(t.isOn),J(`toggle-change`,t))}})]});case`selection-controls`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,x.jsx)(te,{label:`Strict tokens`,children:(0,x.jsx)(oe,{checked:Je,indeterminate:Xe,disabled:_,onFusionChange:e=>{Ye(!!e.detail?.checked),Ze(!1),J(`checkbox:fusion-change`,e.detail)}})}),(0,x.jsx)(te,{label:`Auto-deploy`,children:(0,x.jsx)(se,{selected:Qe,disabled:_,onFusionChange:e=>{g(!!e.detail?.selected),J(`switch:fusion-change`,e.detail)}})}),(0,x.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`12px`},children:[(0,x.jsx)(te,{label:`North Sea`,children:(0,x.jsx)(aa,{name:`basin-demo`,value:`north`,checked:$e===`north`,disabled:_,onFusionChange:()=>{et(`north`),J(`radio:fusion-change`,{value:`north`})}})}),(0,x.jsx)(te,{label:`Barents`,children:(0,x.jsx)(aa,{name:`basin-demo`,value:`barents`,checked:$e===`barents`,disabled:_,onFusionChange:()=>{et(`barents`),J(`radio:fusion-change`,{value:`barents`})}})})]})]});case`text-inputs`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`20px`,width:`100%`,maxWidth:`640px`},children:[(0,x.jsx)(gi,{label:v,value:ut,icon:`search`,outlined:ft,errorMessage:b?`Field requires a valid facility code`:``,charCounter:ht,maxLength:40,helper:`Equinor asset identifier`,helperPersistent:!0,onFusionInput:e=>{dt(e.detail?.value??``),J(`textinput:fusion-input`,e.detail)}}),(0,x.jsx)(ts,{label:`Operational note`,value:_t,rows:bt,outlined:ft,errorMessage:b?`Description is required`:``,charCounter:ht,maxLength:140,onFusionInput:e=>{yt(e.detail?.value??``),J(`textarea:fusion-input`,e.detail)}})]});case`select`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:`24px`,width:`100%`,maxWidth:`680px`},children:[(0,x.jsxs)(va,{label:`Target environment`,outlined:St,disabled:Ct,onChange:e=>J(`select:change`,e.detail),children:[(0,x.jsx)(Ui,{value:`prod`,selected:!0,children:`Production`}),(0,x.jsx)(Ui,{value:`qa`,children:`Quality Assurance`}),(0,x.jsx)(Ui,{value:`ci`,children:`Continuous Integration`})]}),(0,x.jsx)(`div`,{style:{flex:`1 1 260px`,minWidth:`240px`},children:(0,x.jsx)(Kt,{resolver:Dt,children:(0,x.jsx)(qt,{label:`Search Fusion apps`,placeholder:`Type to search (e.g. fusion, portal)…`,leadingIcon:Tt,disabled:Ct,onSelect:e=>J(`searchable-dropdown:select`,e.detail)})})})]});case`typography`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,width:`100%`,maxWidth:`560px`},children:[(0,x.jsx)(Z,{variant:Ot,tone:jt,bold:Nt,italic:Ft,noWrap:Lt,children:C}),(0,x.jsx)(Z,{variant:`body_short`,tone:`subtle`,children:`EDS v2 semantic tokens adapt automatically between Light and Dark color schemes.`})]});case`banner`:return(0,x.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`},children:(0,x.jsxs)(vt,{tone:w,dismissible:Vt,onClose:e=>J(`banner:close`,e.detail),children:[(0,x.jsx)(vt.Message,{children:Ut}),(0,x.jsx)(vt.Actions,{children:(0,x.jsx)(p,{variant:`outlined`,size:`sm`,onFusionClick:()=>J(`banner:action`,{tone:w}),children:`Inspect`})})]})});case`card`:return(0,x.jsx)(`div`,{style:{width:`100%`,maxWidth:`420px`},children:(0,x.jsxs)(kt,{variant:Wt,elevation:Gt,padding:Zt,interactive:$t,heading:tn,subheading:nn,onFusionClick:e=>J(`card:fusion-click`,{variant:e.detail?.variant}),children:[(0,x.jsx)(kt.Content,{children:(0,x.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Structured EDS v2 card container supporting semantic surfaces, elevation tokens, and keyboard-accessible interactions.`})}),(0,x.jsxs)(kt.Actions,{children:[(0,x.jsx)(p,{variant:`outlined`,size:`sm`,children:`Details`}),(0,x.jsx)(p,{variant:`ghost`,size:`sm`,children:`Share`})]})]})});case`badge-chip`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,x.jsx)(ce,{tone:O,emphasis:on,size:cn,children:un}),(0,x.jsx)(ie,{variant:fn,color:mn,size:gn,value:`North Sea`,removable:vn,style:xe?{"--fwc-chip-size":xe}:void 0,onFusionRemove:e=>J(`chip:fusion-remove`,e.detail)}),(0,x.jsx)(`div`,{style:{position:`relative`,display:`inline-flex`},children:(0,x.jsx)(lt,{value:`FC`,color:`primary`,size:`medium`,children:(0,x.jsx)(ce,{slot:`badge`,circular:!0,color:`success`,icon:`check`,size:`small`})})})]});case`avatar`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,x.jsx)(lt,{value:bn,color:Sn,size:wn,border:En,style:_e?{"--fwc-avatar-size":_e}:void 0,children:On&&(0,x.jsx)(ce,{slot:`badge`,circular:!0,color:`success`,icon:`person`,size:`small`})}),(0,x.jsx)(ia,{src:bs,alt:`Equinor offshore illustration`,style:{width:`220px`,height:`110px`,borderRadius:`6px`,overflow:`hidden`}})]});case`progress`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`24px`,width:`100%`},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`28px`},children:[(0,x.jsx)(m,{color:k,size:A}),(0,x.jsx)(ae,{color:k,size:A}),(0,x.jsx)(ne,{color:k,size:A})]}),(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,width:`100%`,maxWidth:`420px`},children:[(0,x.jsx)(Ma,{fluid:!0,inactive:Mn}),(0,x.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,alignItems:`center`},children:[(0,x.jsx)(Ma,{variant:`circle`,size:`medium`,inactive:Mn}),(0,x.jsx)(Ma,{variant:`rectangle`,size:`small`,fluid:!0,inactive:Mn})]})]})]});case`utilities`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`100%`,maxWidth:`520px`},children:[Pn===`horizontal`?(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section A`}),(0,x.jsx)(Wr,{orientation:`horizontal`,spacing:In}),(0,x.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section B`})]}):(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,height:`48px`,gap:`12px`},children:[(0,x.jsx)(`span`,{children:`Left`}),(0,x.jsx)(Wr,{orientation:`vertical`,spacing:In}),(0,x.jsx)(`span`,{children:`Right`})]}),(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`16px`},children:[(0,x.jsxs)(`div`,{style:{position:`relative`,padding:`12px 20px`,borderRadius:`6px`,border:`1px solid var(--doc-border-default)`,cursor:`pointer`,userSelect:`none`},children:[`Click for Ripple`,(0,x.jsx)(la,{primary:!0})]}),(0,x.jsx)(Ii,{onIntersect:e=>J(`intersection`,e.detail),children:(0,x.jsx)(`span`,{className:`doc-pill doc-pill--accent`,children:`Observed in viewport`})})]})]});case`list`:return(0,x.jsx)(`div`,{style:{maxWidth:`420px`,border:`1px solid var(--doc-border-subtle)`,borderRadius:`6px`},children:(0,x.jsxs)(Hi,{activatable:pr,multi:dr,onSelected:e=>J(`list:selected`,e.detail),children:[(0,x.jsxs)(Ui,{graphic:`icon`,hasMeta:!0,children:[(0,x.jsx)(nt,{slot:`graphic`,name:`home`}),(0,x.jsx)(`span`,{children:`Overview Dashboard`}),(0,x.jsx)(nt,{slot:`meta`,name:`chevron_right`})]}),(0,x.jsxs)(Ui,{twoline:!0,graphic:`icon`,children:[(0,x.jsx)(nt,{slot:`graphic`,name:`settings`}),(0,x.jsx)(`span`,{children:`Workspace Policies`}),(0,x.jsx)(`span`,{slot:`secondary`,children:`EDS v2 tokens & permissions`})]}),(0,x.jsx)(Wi,{children:`Enable automatic telemetry`}),(0,x.jsx)(Gi,{children:`Norway East cluster`})]})});case`overlays`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`32px`},children:[(0,x.jsxs)(tt,{placement:_r,show:hr,onToggle:e=>{let t=e.detail;typeof t?.show==`boolean`&&(gr(t.show),J(`popover:toggle`,t))},children:[(0,x.jsx)(p,{variant:`outlined`,onFusionClick:()=>{let e=!hr;gr(e),J(`popover:click`,{show:e})},children:hr?`Close popover`:`Open popover`}),(0,x.jsxs)(`div`,{slot:`popover`,style:{maxWidth:`240px`,fontSize:`0.84375rem`},children:[(0,x.jsx)(`strong`,{children:`Floating UI Popover`}),(0,x.jsxs)(`p`,{style:{margin:`6px 0 0`,color:`var(--doc-text-secondary)`},children:[`Properly placed in `,(0,x.jsx)(`code`,{children:`slot="popover"`}),` so it stays completely hidden until opened.`]})]})]}),(0,x.jsxs)(`div`,{ref:Sr,style:{position:`relative`,display:`inline-block`},children:[(0,x.jsx)(p,{variant:`contained`,icon:`chevron_down`,trailingIcon:!0,onFusionClick:()=>{let e=!yr;br(e),J(`menu:toggle`,{open:e})},children:`Actions menu`}),(0,x.jsxs)(Ki,{open:yr,anchor:xr,onAction:e=>{J(`menu:action`,e.detail),br(!1)},onClosed:()=>br(!1),children:[(0,x.jsx)(Ui,{value:`inspect`,children:`Inspect tokens`}),(0,x.jsx)(Ui,{value:`export`,children:`Export manifest`}),(0,x.jsx)(Ui,{value:`archive`,children:`Archive item`})]})]})]});case`dialog`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,x.jsxs)(p,{variant:`contained`,onFusionClick:()=>{wr(!0),J(`dialog:open`,{size:Tr})},children:[`Open `,Tr.toUpperCase(),` dialog`]}),(0,x.jsxs)(Ur,{open:Cr,size:Tr,isDismissable:Dr,closable:kr,onClose:e=>{wr(!1),J(`dialog:close`,e.detail)},children:[(0,x.jsx)(Ur.Header,{children:(0,x.jsx)(Ur.Title,{children:`Publish delivery plan`})}),(0,x.jsxs)(Ur.CustomContent,{children:[(0,x.jsxs)(`p`,{style:{marginTop:0},children:[(0,x.jsx)(`code`,{children:`<fwc-dialog>`}),` uses the native HTML `,(0,x.jsx)(`code`,{children:`<dialog>`}),` `,`element for top-layer stacking, focus trapping, and EDS v2 Light/Dark styling.`]}),(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,x.jsx)(gi,{label:`Release title`,value:`Fusion Components v0.2`,outlined:!0}),(0,x.jsx)(ts,{label:`Summary notes`,value:`Added responsive Dialog and resizable SideSheet components.`,outlined:!0,rows:3})]})]}),(0,x.jsxs)(Ur.Actions,{children:[(0,x.jsx)(p,{variant:`outlined`,onFusionClick:()=>{wr(!1),J(`dialog:action`,{action:`cancel`})},children:`Cancel`}),(0,x.jsx)(p,{variant:`contained`,onFusionClick:()=>{wr(!1),J(`dialog:action`,{action:`publish`})},children:`Publish`})]})]})]});case`side-sheet`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,x.jsx)(p,{variant:`contained`,onFusionClick:()=>{jr(!0),J(`side-sheet:open`,{minWidth:Br})},children:`Open SideSheet`}),Kr!==null&&(0,x.jsxs)(ce,{tone:`info`,emphasis:`subtle`,children:[`Resized: `,Kr,`px`]}),(0,x.jsxs)(ja,{isOpen:M,isDismissable:N,modal:Fr,minWidth:Br,enableFullscreen:Ir,animate:Rr,onClose:e=>{jr(!1),J(`side-sheet:close`,e.detail)},onResize:e=>{qr(e.detail.width),J(`side-sheet:resize`,e.detail)},children:[(0,x.jsx)(ja.Indicator,{color:Hr}),(0,x.jsx)(ja.Title,{title:`Artifact Inspector`}),(0,x.jsx)(ja.SubTitle,{subTitle:`Drag the left edge handle to resize`}),(0,x.jsx)(ja.Actions,{children:(0,x.jsx)(Ti,{icon:`refresh`,size:`small`,color:`neutral`,label:`Refresh`,onFusionClick:()=>J(`side-sheet:action`,{action:`refresh`})})}),(0,x.jsxs)(ja.Content,{children:[(0,x.jsxs)(`p`,{style:{marginTop:0},children:[`Ported from `,(0,x.jsx)(`code`,{children:`@equinor/fusion-react-side-sheet`}),` with native Pointer Events resizing, fullscreen toggle, and EDS v2 Light & Dark surface tokens.`]}),(0,x.jsx)(Wr,{}),(0,x.jsx)(`p`,{children:`Try dragging the double-bar handle along the left edge or toggling fullscreen from the header bar.`})]})]})]});case`context-selector`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`,maxWidth:`420px`},children:[(0,x.jsx)(Jt,{resolver:Jr,children:(0,x.jsx)(Yt,{variant:Yr,placeholder:Zr,disabled:ei,previewItem:ni,onSelect:e=>{let t=e.detail?.selected?.[0];ri(t),J(`select`,t?{id:t.id,title:t.title}:{})},onClearContext:e=>{ri(void 0),J(`ctx-selector-clear`,e.detail)}})}),(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,flexWrap:`wrap`},children:[(0,x.jsx)(ce,{tone:ni?`success`:`neutral`,emphasis:`subtle`,size:`sm`,children:ni?`Active: ${ni.title}`:`No context selected`}),!ni&&(0,x.jsx)(p,{variant:`ghost`,size:`sm`,onFusionClick:()=>{ri(Cs[0]),J(`preset:restore`,{id:Cs[0]?.id})},children:`Restore default`})]})]});case`filter`:return(0,x.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`},children:(0,x.jsxs)(ii,{data:Ts,initialSelection:{status:new Set([`Active`])},children:[(0,x.jsxs)(Si,{showBar:ai,showFilters:si,showSelection:li,showSelector:di,searchPlaceholder:`Search Equinor assets...`,children:[(0,x.jsx)(fi,{filterKey:`status`,title:`Status`,enableAll:mi}),(0,x.jsx)(fi,{filterKey:`discipline`,title:`Discipline`,enableAll:mi}),(0,x.jsx)(fi,{filterKey:`location`,title:`Location`})]}),(0,x.jsx)(Ds,{})]})});case`tabs`:return(0,x.jsx)(`div`,{style:{width:`100%`},children:(0,x.jsxs)(es,{variant:_i,scrollable:xi,displayLine:yi,panelHeight:wi?`140px`:void 0,onChange:e=>J(`tabs:change`,e.detail),children:[(0,x.jsx)(Yo,{tabKey:`overview`,title:`Overview`,children:(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,x.jsx)(Z,{variant:`h6`,children:`Asset Overview`}),(0,x.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Johan Sverdrup Phase 2 operations summary styled with EDS v2 Light & Dark semantic tokens. Use ArrowLeft, ArrowRight, Home, and End keys to navigate tabs.`})]})}),(0,x.jsx)(Yo,{tabKey:`telemetry`,title:`Telemetry`,children:(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,x.jsx)(Z,{variant:`h6`,children:`Live Telemetry`}),(0,x.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`14 active sensors streaming at 99.98% uptime across North Sea clusters.`})]})}),(0,x.jsx)(Yo,{tabKey:`audit`,title:`Audit Log`,disabled:Di,children:(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,x.jsx)(Z,{variant:`h6`,children:`Audit Trail`}),(0,x.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Latest deployment verified with zero policy warnings.`})]})}),(0,x.jsx)(Yo,{tabKey:`settings`,title:`Settings`,right:Ci,children:(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,x.jsx)(Z,{variant:`h6`,children:`Workspace Settings`}),(0,x.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Right-aligned tabs separate utility views from primary navigation tabs.`})]})})]})});case`stepper`:return(0,x.jsx)(`div`,{style:{width:`100%`},children:(0,x.jsxs)(io,{initialStepKey:`config`,forceOrder:R,hideNavButtons:ji,verticalSteps:Ni,horizontalTitle:Fi,divider:Ri,onChange:(e,t)=>J(`stepper:change`,{stepKey:e,done:t.filter(e=>e.done).map(e=>e.key)}),children:[(0,x.jsx)(ao,{stepKey:`config`,title:`Configure`,description:`Target environment`,done:Bi,children:(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,x.jsx)(Z,{variant:`h6`,children:`Step 1: Configuration`}),(0,x.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Select target environment, region, and EDS v2 token profile before validation.`})]})}),(0,x.jsx)(ao,{stepKey:`validate`,title:`Validate`,description:`Automated checks`,children:(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,x.jsx)(Z,{variant:`h6`,children:`Step 2: Validation`}),(0,x.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Verify contract schemas, accessibility roles, and Light/Dark visual snapshots.`})]})}),(0,x.jsx)(ao,{stepKey:`release`,title:`Release`,description:`Publish package`,children:(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,x.jsx)(Z,{variant:`h6`,children:`Step 3: Release`}),(0,x.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Approve the changeset and publish to the Equinor Fusion Portal CDN.`})]})})]})});case`table`:{let e=[{asset:`Johan Sverdrup`,region:`North Sea`,status:`Operational`,tone:`success`,output:755},{asset:`Troll A`,region:`North Sea`,status:`Operational`,tone:`success`,output:420},{asset:`Snorre B`,region:`Tampen`,status:`Maintenance`,tone:`warning`,output:185},{asset:`Dogger Bank A`,region:`UK Offshore`,status:`Commissioning`,tone:`info`,output:310},{asset:`Northern Lights`,region:`Øygarden`,status:`Operational`,tone:`success`,output:95},{asset:`Hywind Tampen`,region:`Tampen`,status:`Operational`,tone:`success`,output:88}].sort((e,t)=>{let n=H===`ascending`?1:-1;return V===`output`?(e.output-t.output)*n:e[V].localeCompare(t[V])*n}),t=e=>B&&V===e?H:`none`;return(0,x.jsx)(`div`,{style:{width:`100%`},children:(0,x.jsxs)(ko,{dense:Ji,striped:Xi,stickyHeader:Qi,bordered:z,caption:oa?`North Sea & Low-Carbon Operational Assets`:``,style:Qi?{maxHeight:`260px`}:void 0,onSort:e=>{let t=e.detail.column;ca(t),ua(e.detail.direction),J(`table:sort`,e.detail)},children:[(0,x.jsx)(ko.Head,{children:(0,x.jsxs)(ko.Row,{children:[(0,x.jsx)(ko.HeaderCell,{sortable:B,column:`asset`,sortDirection:t(`asset`),children:`Asset`}),(0,x.jsx)(ko.HeaderCell,{sortable:B,column:`region`,sortDirection:t(`region`),children:`Region`}),(0,x.jsx)(ko.HeaderCell,{sortable:B,column:`status`,sortDirection:t(`status`),children:`Status`}),(0,x.jsx)(ko.HeaderCell,{align:`right`,sortable:B,column:`output`,sortDirection:t(`output`),children:`Output (kboe/d)`})]})}),(0,x.jsx)(ko.Body,{children:e.map(e=>(0,x.jsxs)(ko.Row,{interactive:!0,selected:da===e.asset,onClick:()=>{fa(e.asset),J(`table:row-select`,{asset:e.asset})},children:[(0,x.jsx)(ko.Cell,{children:e.asset}),(0,x.jsx)(ko.Cell,{children:e.region}),(0,x.jsx)(ko.Cell,{children:(0,x.jsx)(ce,{tone:e.tone,size:`sm`,children:e.status})}),(0,x.jsx)(ko.Cell,{align:`right`,numeric:!0,children:e.output.toLocaleString(`en-US`)})]},e.asset))})]})})}case`layout-page`:return(0,x.jsx)(`div`,{style:{height:`280px`,border:`1px solid var(--doc-border-default)`,borderRadius:`6px`,overflow:`hidden`},children:(0,x.jsxs)(Vi,{sidebar:pa,children:[(0,x.jsxs)(`div`,{slot:`sidebar`,style:{width:`180px`,padding:`14px`,borderRight:`1px solid var(--doc-border-subtle)`,backgroundColor:`var(--doc-bg-subtle)`,fontSize:`0.84375rem`},children:[(0,x.jsx)(`strong`,{children:`Sidebar`}),(0,x.jsx)(`p`,{style:{margin:`8px 0 0`,color:`var(--doc-text-secondary)`},children:`Collapsible navigation column.`})]}),(0,x.jsx)(`div`,{slot:`content`,style:{height:`100%`},children:(0,x.jsxs)(ea,{children:[(0,x.jsxs)(ta,{slot:`header`,children:[(0,x.jsx)(`span`,{slot:`breadcrumbs`,style:{fontSize:`0.75rem`},children:`Johan Sverdrup / Phase 2`}),(0,x.jsx)(`strong`,{slot:`title`,children:`Asset Telemetry`})]}),(0,x.jsxs)(`div`,{slot:`main`,style:{padding:`16px`,fontSize:`0.875rem`},children:[`Scrollable main region inside `,(0,x.jsx)(`code`,{children:`<fwc-page>`}),`.`]}),(0,x.jsx)(`div`,{slot:`footer`,style:{padding:`8px 16px`,borderTop:`1px solid var(--doc-border-subtle)`,fontSize:`0.78125rem`,color:`var(--doc-text-muted)`},children:`Footer status bar`})]})})]})});case`split-panel`:return(0,x.jsx)(`div`,{style:{width:`100%`,height:`280px`,border:`1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))`,borderRadius:`8px`,overflow:`hidden`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`},children:(0,x.jsxs)(Ja,{orientation:U,position:ba,snap:Sa?`25% 50% 75%`:void 0,disabled:Ca,onReposition:e=>{xa(e.detail.position),J(`reposition`,e.detail)},children:[(0,x.jsxs)(`div`,{slot:`start`,style:{padding:`16px`,height:`100%`,boxSizing:`border-box`,backgroundColor:`var(--eds-color-bg-neutral-canvas, var(--doc-bg-subtle))`,display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,x.jsxs)(`strong`,{style:{fontSize:`0.875rem`},children:[`Start pane (`,Math.round(ba),`%)`]}),(0,x.jsx)(`span`,{style:{fontSize:`0.8125rem`,color:`var(--doc-text-secondary)`},children:`Drag the divider handle or focus it and press Arrow keys, Shift+Arrow, Home, or End.`})]}),(0,x.jsxs)(`div`,{slot:`end`,style:{padding:`16px`,height:`100%`,boxSizing:`border-box`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`,display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,x.jsxs)(`strong`,{style:{fontSize:`0.875rem`},children:[`End pane (`,Math.round(100-ba),`%)`]}),(0,x.jsx)(`span`,{style:{fontSize:`0.8125rem`,color:`var(--doc-text-secondary)`},children:`Embedded iframes are shielded from stealing pointer events while dragging.`})]})]})});case`segmented-control`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:ka?`stretch`:`center`,gap:`14px`,width:ka?`100%`:`auto`,maxWidth:`420px`},children:[(0,x.jsxs)(_a,{label:`View mode`,value:Ta,size:Da,fullWidth:ka,disabled:G,onChange:e=>{Ea(e.detail.value),J(`change`,e.detail)},children:[(0,x.jsxs)(_a.Item,{value:`list`,children:[(0,x.jsx)(nt,{slot:`icon`,name:`list`}),`List`]}),(0,x.jsxs)(_a.Item,{value:`grid`,children:[(0,x.jsx)(nt,{slot:`icon`,name:`apps`}),`Grid`]}),(0,x.jsxs)(_a.Item,{value:`table`,children:[(0,x.jsx)(nt,{slot:`icon`,name:`table_chart`}),`Table`]})]}),(0,x.jsxs)(`span`,{style:{fontSize:`0.8125rem`,color:`var(--doc-text-secondary)`,textAlign:`center`},children:[`Active view: `,(0,x.jsx)(`strong`,{children:Ta})]})]});case`slider`:return(0,x.jsx)(`div`,{style:{width:`100%`,maxWidth:`360px`},children:(0,x.jsx)(La,{label:`Overlay opacity`,min:K,max:Ra,step:Ba,value:Pa,showValue:Ha,unit:Wa,disabled:Ka,onInput:e=>{Fa(e.detail.value),J(`input`,e.detail)},onChange:e=>{Fa(e.detail.value),J(`change`,e.detail)}})});case`dates`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,fontSize:`0.9375rem`},children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`strong`,{children:`DateTime:`}),` `,(0,x.jsx)(Mr,{date:`2026-12-03T09:30:00Z`})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`strong`,{children:[`DateRange (`,ha,`):`]}),` `,(0,x.jsx)(Nr,{from:`2026-01-15`,to:`2026-12-03`,variant:ha})]})]});case`tooltip`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`24px`,padding:`32px 16px`},children:[(0,x.jsx)(ls,{content:rr,placement:ar,enterDelay:sr,disabled:lr,onToggle:e=>J(`tooltip:toggle`,e.detail),children:(0,x.jsx)(p,{variant:`outlined`,icon:`info_circle`,children:`Hover or focus me`})}),(0,x.jsx)(ls,{title:`Keyboard shortcut: Cmd+K (uses title fallback without native OS tooltip)`,placement:`bottom`,enterDelay:0,disabled:lr,onToggle:e=>J(`tooltip:toggle`,e.detail),children:(0,x.jsx)(Ti,{icon:`settings`,label:`Settings`,rounded:!0})})]});case`empty-state`:return(0,x.jsx)(`div`,{style:{width:`100%`,maxWidth:`520px`,margin:`0 auto`},children:(0,x.jsxs)(Qr,{heading:Rn,description:Bn,icon:Vn||void 0,variant:Un,compact:Gn,children:[(0,x.jsx)(p,{slot:`actions`,variant:`outlined`,onFusionClick:()=>J(`empty-state:reset`,{variant:Un}),children:`Reset filters`}),(0,x.jsx)(p,{slot:`actions`,variant:`contained`,onFusionClick:()=>J(`empty-state:create`,{variant:Un}),children:`Create asset`})]})});case`image-compare`:return(0,x.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`,margin:`0 auto`},children:(0,x.jsx)(Ai,{beforeSrc:xs,afterSrc:Ss,beforeAlt:`Baseline EDS v1 telemetry panel`,afterAlt:`Updated EDS v2 dark telemetry panel`,beforeLabel:Yn,afterLabel:Zn,position:qn,checkerboard:$n,disabled:tr,onChange:e=>{let t=e.detail?.position;typeof t==`number`&&(Jn(t),J(`image-compare:change`,{position:t}))}})})}},ro=()=>{switch(e){case`button`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`btn-label`,children:`Label`}),(0,x.jsx)(`input`,{id:`btn-label`,className:`doc-knob__input`,value:Ce,onChange:e=>we(e.target.value)})]}),(0,x.jsx)($,{label:`Variant`,value:Te,options:[`contained`,`outlined`,`ghost`],onChange:e=>Ee(e)}),(0,x.jsx)($,{label:`Color`,value:De,options:[`primary`,`secondary`,`danger`],onChange:Oe}),(0,x.jsx)($,{label:`Size`,value:ke,options:[`sm`,`md`,`lg`],onChange:Ae}),(0,x.jsx)(Q,{label:`Dense`,checked:h,onChange:je}),(0,x.jsx)(Q,{label:`Icon`,checked:Pe,onChange:Fe}),(0,x.jsx)(Q,{label:`Trailing icon`,checked:Ie,onChange:Le}),(0,x.jsx)(Q,{label:`Disabled`,checked:Me,onChange:Ne})]});case`icon-button`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-color`,children:`Color`}),(0,x.jsx)(`select`,{id:`ib-color`,className:`doc-knob__select`,value:Re,onChange:e=>ze(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-size`,children:`Size`}),(0,x.jsx)(`select`,{id:`ib-size`,className:`doc-knob__select`,value:Be,onChange:e=>Ve(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Rounded`,checked:He,onChange:Ue}),(0,x.jsx)(Q,{label:`Toggle on`,checked:Ke,onChange:qe}),(0,x.jsx)(Q,{label:`Disabled`,checked:We,onChange:Ge})]});case`selection-controls`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Checkbox checked`,checked:Je,onChange:Ye}),(0,x.jsx)(Q,{label:`Indeterminate`,checked:Xe,onChange:Ze}),(0,x.jsx)(Q,{label:`Switch selected`,checked:Qe,onChange:g}),(0,x.jsx)(Q,{label:`Disabled`,checked:_,onChange:st})]});case`text-inputs`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ti-label`,children:`Label`}),(0,x.jsx)(`input`,{id:`ti-label`,className:`doc-knob__input`,value:v,onChange:e=>ct(e.target.value)})]}),(0,x.jsx)(Q,{label:`Outlined`,checked:ft,onChange:pt}),(0,x.jsx)(Q,{label:`Error state`,checked:b,onChange:mt}),(0,x.jsx)(Q,{label:`Char counter`,checked:ht,onChange:gt}),(0,x.jsx)($,{label:`TextArea rows`,value:String(bt),options:[`2`,`3`,`5`],onChange:e=>xt(Number(e))})]});case`select`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Outlined`,checked:St,onChange:S}),(0,x.jsx)(Q,{label:`Disabled`,checked:Ct,onChange:wt}),(0,x.jsx)($,{label:`Dropdown icon`,value:Tt,options:[`search`,`list`],onChange:Et})]});case`typography`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-text`,children:`Text`}),(0,x.jsx)(`input`,{id:`typo-text`,className:`doc-knob__input`,value:C,onChange:e=>zt(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-variant`,children:`Variant`}),(0,x.jsx)(`select`,{id:`typo-variant`,className:`doc-knob__select`,value:Ot,onChange:e=>{At(e.target.value)},children:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`ingress`,`body_short`,`body_long`,`caption`,`overline`,`meta`,`body_short_bold`,`body_short_italic`,`body_short_link`,`body_long_bold`,`body_long_italic`,`body_long_link`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-tone`,children:`Tone / Color`}),(0,x.jsx)(`select`,{id:`typo-tone`,className:`doc-knob__select`,value:jt,onChange:e=>{Mt(e.target.value)},children:[`default`,`strong`,`subtle`,`primary`,`accent`,`danger`,`warning`,`success`,`disabled`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Bold`,checked:Nt,onChange:Pt}),(0,x.jsx)(Q,{label:`Italic`,checked:Ft,onChange:It}),(0,x.jsx)(Q,{label:`No wrap`,checked:Lt,onChange:Rt})]});case`banner`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-msg`,children:`Message`}),(0,x.jsx)(`input`,{id:`banner-msg`,className:`doc-knob__input`,value:Ut,onChange:e=>T(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-tone`,children:`Tone`}),(0,x.jsx)(`select`,{id:`banner-tone`,className:`doc-knob__select`,value:w,onChange:e=>{Bt(e.target.value)},children:[`info`,`warning`,`danger`,`success`,`neutral`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Dismissible`,checked:Vt,onChange:Ht})]});case`card`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-heading`,children:`Heading`}),(0,x.jsx)(`input`,{id:`card-heading`,className:`doc-knob__input`,value:tn,onChange:e=>D(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-sub`,children:`Subheading`}),(0,x.jsx)(`input`,{id:`card-sub`,className:`doc-knob__input`,value:nn,onChange:e=>rn(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-variant`,children:`Variant`}),(0,x.jsx)(`select`,{id:`card-variant`,className:`doc-knob__select`,value:Wt,onChange:e=>{E(e.target.value)},children:[`default`,`info`,`warning`,`danger`,`success`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)($,{label:`Elevation`,value:Gt,options:[`none`,`raised`,`overlay`],onChange:Xt}),(0,x.jsx)($,{label:`Padding`,value:Zt,options:[`none`,`sm`,`md`,`lg`],onChange:Qt}),(0,x.jsx)(Q,{label:`Interactive`,checked:$t,onChange:en})]});case`badge-chip`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-txt`,children:`Badge text`}),(0,x.jsx)(`input`,{id:`bg-txt`,className:`doc-knob__input`,value:un,onChange:e=>dn(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-tone`,children:`Badge tone`}),(0,x.jsx)(`select`,{id:`bg-tone`,className:`doc-knob__select`,value:O,onChange:e=>an(e.target.value),children:[`neutral`,`accent`,`info`,`success`,`warning`,`danger`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)($,{label:`Badge emphasis`,value:on,options:[`subtle`,`strong`],onChange:sn}),(0,x.jsx)($,{label:`Chip variant`,value:fn,options:[`filled`,`outlined`],onChange:pn}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ch-col`,children:`Chip color`}),(0,x.jsx)(`select`,{id:`ch-col`,className:`doc-knob__select`,value:mn,onChange:e=>hn(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)($,{label:`Chip size`,value:gn,options:[`small`,`medium`,`large`],onChange:_n}),(0,x.jsx)(Q,{label:`Chip removable`,checked:vn,onChange:yn})]});case`avatar`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-val`,children:`Initials`}),(0,x.jsx)(`input`,{id:`av-val`,className:`doc-knob__input`,value:bn,onChange:e=>xn(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-col`,children:`Color`}),(0,x.jsx)(`select`,{id:`av-col`,className:`doc-knob__select`,value:Sn,onChange:e=>Cn(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)($,{label:`Size`,value:wn,options:[`x-small`,`small`,`medium`,`large`],onChange:Tn}),(0,x.jsx)(Q,{label:`Border ring`,checked:En,onChange:Dn}),(0,x.jsx)(Q,{label:`Corner badge`,checked:On,onChange:kn})]});case`progress`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-col`,children:`Color`}),(0,x.jsx)(`select`,{id:`pr-col`,className:`doc-knob__select`,value:k,onChange:e=>An(e.target.value),children:[`primary`,`neutral`,`success`,`warning`,`danger`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-sz`,children:`Size`}),(0,x.jsx)(`select`,{id:`pr-sz`,className:`doc-knob__select`,value:A,onChange:e=>jn(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Skeleton inactive`,checked:Mn,onChange:Nn})]});case`utilities`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)($,{label:`Orientation`,value:Pn,options:[`horizontal`,`vertical`],onChange:Fn}),(0,x.jsx)($,{label:`Spacing`,value:In,options:[`small`,`medium`,`large`],onChange:Ln})]});case`list`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Activatable`,checked:pr,onChange:mr}),(0,x.jsx)(Q,{label:`Multi-select`,checked:dr,onChange:fr})]});case`overlays`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Popover open`,checked:hr,onChange:gr}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pop-pl`,children:`Placement`}),(0,x.jsx)(`select`,{id:`pop-pl`,className:`doc-knob__select`,value:_r,onChange:e=>vr(e.target.value),children:[`top`,`bottom`,`bottom-start`,`left`,`right`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Menu open`,checked:yr,onChange:br})]});case`dialog`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Open`,checked:Cr,onChange:wr}),(0,x.jsx)($,{label:`Size`,value:Tr,options:[`sm`,`md`,`lg`,`full`],onChange:Er}),(0,x.jsx)(Q,{label:`Dismissible (Escape/backdrop)`,checked:Dr,onChange:Or}),(0,x.jsx)(Q,{label:`Show close button`,checked:kr,onChange:Ar})]});case`side-sheet`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Open`,checked:M,onChange:jr}),(0,x.jsx)(Q,{label:`Dismissible (Escape/scrim)`,checked:N,onChange:Pr}),(0,x.jsx)(Q,{label:`Modal scrim`,checked:Fr,onChange:P}),(0,x.jsx)(Q,{label:`Enable fullscreen`,checked:Ir,onChange:Lr}),(0,x.jsx)(Q,{label:`Animate`,checked:Rr,onChange:zr}),(0,x.jsx)($,{label:`Min width`,value:String(Br),options:[`360`,`480`,`640`],onChange:e=>Vr(Number(e))}),(0,x.jsx)($,{label:`Indicator`,value:Hr,options:[`#007079`,`#243746`,`#eb0000`],onChange:Gr})]});case`context-selector`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)($,{label:`Variant`,value:Yr,options:[`header`,`page`,`page-outlined`],onChange:Xr}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ctx-placeholder`,children:`Placeholder`}),(0,x.jsx)(`input`,{id:`ctx-placeholder`,className:`doc-knob__input`,value:Zr,onChange:e=>$r(e.target.value)})]}),(0,x.jsx)(Q,{label:`Disabled`,checked:ei,onChange:ti})]});case`filter`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Show toolbar`,checked:ai,onChange:oi}),(0,x.jsx)(Q,{label:`Show facet panel`,checked:si,onChange:ci}),(0,x.jsx)(Q,{label:`Show selection chips`,checked:li,onChange:ui}),(0,x.jsx)(Q,{label:`Facet selector popover`,checked:di,onChange:pi}),(0,x.jsx)(Q,{label:`Enable "Select all"`,checked:mi,onChange:hi})]});case`tabs`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)($,{label:`Variant`,value:_i,options:[`default`,`fullWidth`,`minWidth`],onChange:vi}),(0,x.jsx)(Q,{label:`Display line`,checked:yi,onChange:bi}),(0,x.jsx)(Q,{label:`Scrollable`,checked:xi,onChange:F}),(0,x.jsx)(Q,{label:`Right-aligned tab`,checked:Ci,onChange:I}),(0,x.jsx)(Q,{label:`Fixed panel height`,checked:wi,onChange:L}),(0,x.jsx)(Q,{label:`Disable 3rd tab`,checked:Di,onChange:Oi})]});case`stepper`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Force order`,checked:R,onChange:ki}),(0,x.jsx)(Q,{label:`Vertical steps`,checked:Ni,onChange:Pi}),(0,x.jsx)(Q,{label:`Horizontal title`,checked:Fi,onChange:Li}),(0,x.jsx)(Q,{label:`Divider`,checked:Ri,onChange:zi}),(0,x.jsx)(Q,{label:`Hide nav buttons`,checked:ji,onChange:Mi}),(0,x.jsx)(Q,{label:`Mark step 1 done`,checked:Bi,onChange:qi})]});case`table`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Dense`,checked:Ji,onChange:Yi}),(0,x.jsx)(Q,{label:`Striped`,checked:Xi,onChange:Zi}),(0,x.jsx)(Q,{label:`Sticky header`,checked:Qi,onChange:$i}),(0,x.jsx)(Q,{label:`Bordered`,checked:z,onChange:na}),(0,x.jsx)(Q,{label:`Sortable`,checked:B,onChange:ra}),(0,x.jsx)(Q,{label:`Caption`,checked:oa,onChange:sa})]});case`layout-page`:return(0,x.jsx)(Q,{label:`Show sidebar`,checked:pa,onChange:ma});case`split-panel`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)($,{label:`Orientation`,value:U,options:[`horizontal`,`vertical`],onChange:ya}),(0,x.jsx)(Q,{label:`Snap (25/50/75%)`,checked:Sa,onChange:W}),(0,x.jsx)(Q,{label:`Disabled`,checked:Ca,onChange:wa})]});case`segmented-control`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)($,{label:`Size`,value:Da,options:[`sm`,`md`],onChange:Oa}),(0,x.jsx)(Q,{label:`Full width`,checked:ka,onChange:Aa}),(0,x.jsx)(Q,{label:`Disabled`,checked:G,onChange:Na})]});case`slider`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Show value`,checked:Ha,onChange:Ua}),(0,x.jsx)($,{label:`Step`,value:String(Ba),options:[`1`,`5`,`10`],onChange:e=>Va(Number(e))}),(0,x.jsx)(Q,{label:`Disabled`,checked:Ka,onChange:q})]});case`dates`:return(0,x.jsx)($,{label:`Range variant`,value:ha,options:[`datetime`,`distance`,`relative`],onChange:ga});case`tooltip`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tt-content`,children:`Content`}),(0,x.jsx)(`input`,{id:`tt-content`,className:`doc-knob__input`,value:rr,onChange:e=>ir(e.target.value)})]}),(0,x.jsx)($,{label:`Placement`,value:ar,options:[`top`,`bottom`,`left`,`right`],onChange:or}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tt-delay`,children:[`Enter delay (`,sr,` ms)`]}),(0,x.jsx)(`input`,{id:`tt-delay`,type:`range`,min:0,max:600,step:50,value:sr,onChange:e=>cr(Number(e.target.value))})]}),(0,x.jsx)(Q,{label:`Disabled`,checked:lr,onChange:ur})]});case`empty-state`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-heading`,children:`Heading`}),(0,x.jsx)(`input`,{id:`es-heading`,className:`doc-knob__input`,value:Rn,onChange:e=>zn(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-desc`,children:`Description`}),(0,x.jsx)(`input`,{id:`es-desc`,className:`doc-knob__input`,value:Bn,onChange:e=>j(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-icon`,children:`Icon`}),(0,x.jsxs)(`select`,{id:`es-icon`,className:`doc-knob__select`,value:Vn,onChange:e=>Hn(e.target.value),children:[(0,x.jsx)(`option`,{value:`search`,children:`search`}),(0,x.jsx)(`option`,{value:`info_circle`,children:`info_circle`}),(0,x.jsx)(`option`,{value:`warning_outlined`,children:`warning_outlined`}),(0,x.jsx)(`option`,{value:`error_outlined`,children:`error_outlined`}),(0,x.jsx)(`option`,{value:``,children:`(variant default / none)`})]})]}),(0,x.jsx)($,{label:`Variant`,value:Un,options:[`neutral`,`info`,`warning`,`danger`],onChange:Wn}),(0,x.jsx)(Q,{label:`Compact`,checked:Gn,onChange:Kn})]});case`image-compare`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`ic-pos`,children:[`Position (`,Math.round(qn),`%)`]}),(0,x.jsx)(`input`,{id:`ic-pos`,type:`range`,min:0,max:100,step:1,value:qn,onChange:e=>Jn(Number(e.target.value))})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ic-before`,children:`Before label`}),(0,x.jsx)(`input`,{id:`ic-before`,className:`doc-knob__input`,value:Yn,onChange:e=>Xn(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ic-after`,children:`After label`}),(0,x.jsx)(`input`,{id:`ic-after`,className:`doc-knob__input`,value:Zn,onChange:e=>Qn(e.target.value)})]}),(0,x.jsx)(Q,{label:`Checkerboard`,checked:$n,onChange:er}),(0,x.jsx)(Q,{label:`Disabled`,checked:tr,onChange:nr})]})}},oo=[`doc-stage__canvas`,t.tallStage?`doc-stage__canvas--tall`:``,t.stretchStage?`doc-stage__canvas--stretch`:``,n===`canvas`?`doc-stage__canvas--canvas`:``,n===`grid`?`doc-stage__canvas--grid`:``].filter(Boolean).join(` `);return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,x.jsxs)(`div`,{className:`doc-workbench`,children:[(0,x.jsxs)(`div`,{className:`doc-workbench__top`,children:[(0,x.jsxs)(`div`,{className:`doc-stage`,children:[(0,x.jsxs)(`div`,{className:`doc-stage__toolbar`,children:[(0,x.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Stage background`,children:[`surface`,`canvas`,`grid`].map(e=>(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":n===e,onClick:()=>r(e),children:e},e))}),(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,x.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Local stage theme`,children:[`inherit`,`light`,`dark`].map(e=>(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":i===e,onClick:()=>a(e),children:e},e))}),(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:async()=>{await rt(window.location.href)&&(d(!0),setTimeout(()=>d(!1),1500))},title:`Copy shareable URL with current workbench state`,children:u?`Link copied ✓`:`Share`})]})]}),Qa.length>0&&(0,x.jsxs)(`div`,{className:`doc-presets`,children:[(0,x.jsx)(`span`,{className:`doc-presets__label`,children:`Presets`}),Qa.map(e=>(0,x.jsx)(`button`,{type:`button`,className:`doc-preset-chip`,"aria-pressed":c===e.id,onClick:()=>{qa(),l(e.id),e.apply()},children:e.label},e.id))]}),(0,x.jsx)(`div`,{className:oo,"data-color-scheme":i===`inherit`?void 0:i,style:{...i===`dark`?{backgroundColor:`#12181d`,color:`#f2f7fa`}:i===`light`?{backgroundColor:`#ffffff`,color:`#1d1d1d`}:{},...X},children:no()})]}),(0,x.jsxs)(`div`,{className:`doc-inspector`,children:[(0,x.jsxs)(`div`,{className:`doc-inspector__head`,children:[(0,x.jsxs)(`div`,{className:`doc-segmented`,role:`tablist`,"aria-label":`Inspector tabs`,children:[(0,x.jsx)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`props`,onClick:()=>s(`props`),children:`Props`}),(0,x.jsxs)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`tokens`,onClick:()=>s(`tokens`),children:[`CSS Tokens`,$a?` •`:``]})]}),(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:o===`tokens`?Y:Ya,title:`Reset`,children:`Reset`})]}),(0,x.jsx)(`div`,{className:`doc-inspector__body`,children:o===`props`?ro():(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tok-accent`,style:{flexDirection:`column`,alignItems:`flex-start`,gap:`3px`},children:[(0,x.jsx)(`span`,{children:`Accent emphasis`}),(0,x.jsx)(`code`,{style:{fontSize:`0.68rem`,color:`var(--doc-text-muted)`},children:`--eds-color-bg-accent-fill-emphasis-default`})]}),(0,x.jsxs)(`select`,{id:`tok-accent`,className:`doc-knob__select`,value:le,onChange:e=>ue(e.target.value),children:[(0,x.jsx)(`option`,{value:``,children:`EDS Default (#206f77)`}),(0,x.jsx)(`option`,{value:`#243746`,children:`Equinor Slate (#243746)`}),(0,x.jsx)(`option`,{value:`#0084c4`,children:`Info Blue (#0084c4)`}),(0,x.jsx)(`option`,{value:`#207720`,children:`Success Green (#207720)`}),(0,x.jsx)(`option`,{value:`#bc002a`,children:`Danger Crimson (#bc002a)`})]})]}),(0,x.jsx)($,{label:`Border radius (--eds-spacing-border-radius-rounded)`,value:de||`4px`,options:[`0px`,`4px`,`12px`,`9999px`],onChange:e=>fe(e===`4px`?``:e)}),e===`progress`&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-star`,children:(0,x.jsx)(`span`,{children:`--fwc-star-progress-color`})}),(0,x.jsx)(`input`,{id:`tok-star`,type:`color`,className:`doc-knob__input`,value:pe||`#ff1243`,onChange:e=>me(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-skel`,children:(0,x.jsx)(`span`,{children:`--fwc-skeleton-fill-color`})}),(0,x.jsx)(`input`,{id:`tok-skel`,type:`color`,className:`doc-knob__input`,value:he||`#eaeaea`,onChange:e=>ge(e.target.value)})]})]}),e===`avatar`&&(0,x.jsx)($,{label:`--fwc-avatar-size`,value:_e||`3.5rem`,options:[`2rem`,`3.5rem`,`5rem`],onChange:e=>ve(e===`3.5rem`?``:e)}),e===`selection-controls`&&(0,x.jsx)($,{label:`--fwc-checkbox-size`,value:ye||`18px`,options:[`14px`,`18px`,`26px`],onChange:e=>be(e===`18px`?``:e)}),e===`badge-chip`&&(0,x.jsx)($,{label:`--fwc-chip-size`,value:xe||`1.75rem`,options:[`1.25rem`,`1.75rem`,`2.5rem`],onChange:e=>Se(e===`1.75rem`?``:e)}),(0,x.jsx)(`p`,{style:{margin:0,fontSize:`0.75rem`,color:`var(--doc-text-muted)`},children:`Overrides cascade directly into Shadow DOM via CSS custom properties.`})]})})]})]}),(0,x.jsx)(at,{tabs:to})]}),(0,x.jsx)(ot,{events:f,onClear:()=>ee([])}),(0,x.jsx)(`div`,{id:`api`,children:(0,x.jsx)(it,{api:t.api})})]})}export{Os as ComponentWorkbench};