import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Dp as n,Lp as r,Np as i,Op as a,a as o,ba as s,kp as c,r as l,xa as ee}from"./fusion-icon.CHFsTmc7.js";import{t as u}from"./create-component.WATJux6N.js";import{t as te}from"./react.CV8pkG9t.js";import{a as ne,c as re,i as ie,l as ae,n as oe,o as se,r as ce,s as le,t as ue,u as de}from"./switch.CLbs4Dbk.js";import{t as fe}from"./jsx-runtime.DeJmsdMv.js";import{_ as pe,a as me,d as he,g as ge,h as _e,i as ve,n as ye,o as be,r as xe,t as Se}from"./element.css.CM7RxjE1.js";import{a as Ce,c as we,d as Te,i as Ee,l as De,n as Oe,o as d,r as ke,s as f,t as Ae,u as je}from"./textinput.BgbkFeXi.js";import{O as p,_ as Me,a as Ne,b as Pe,c as Fe,d as Ie,f as Le,g as Re,h as ze,l as Be,m as Ve,n as m,o as He,p as Ue,r as We,s as Ge,t as Ke,u as qe,v as Je,x as Ye,y as Xe}from"./fusion-textinput.iyRsgqqf.js";import{t as Ze}from"./icon.BwBFI5rV.js";import{n as Qe,o as h,r as $e,t as et}from"./unsafe-html.mffBDy01.js";import{t as tt}from"./clipboard.TX1oMr84.js";import{t as nt}from"./ApiReference.BVOUGT1g.js";import{CodeTabs as rt}from"./CodeTabs.Brny4HHg.js";import{t as it}from"./EventLogStrip.B4x8EyIk.js";var g=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},at=`fwc-avatar`,_=class extends c{constructor(){super(...arguments),this.alt=``,this.value=``,this.size=`medium`,this.color=`primary`,this.clickable=!1,this.border=!1,this.elevated=!1,this.disabled=!1,this.imageFailed=!1}static{this.styles=r`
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
  `}willUpdate(e){e.has(`src`)&&(this.imageFailed=!1)}handleClick(){this.disabled||this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:{value:this.value},bubbles:!0,composed:!0}))}renderContent(){return this.src&&!this.imageFailed?i`
        <img
          src=${this.src}
          alt=${this.alt||this.value}
          @error=${()=>{this.imageFailed=!0}}
        />
      `:i`<slot>${this.value}</slot>`}render(){let e=this.clickable?i`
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
        `:i`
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
        `;return i`
      ${e}
      <span class="badge-slot" part="badge"><slot name="badge"></slot></span>
    `}};g([a({type:String})],_.prototype,`src`,void 0),g([a({type:String})],_.prototype,`alt`,void 0),g([a({type:String})],_.prototype,`value`,void 0),g([a({type:String,reflect:!0})],_.prototype,`size`,void 0),g([a({type:String,reflect:!0})],_.prototype,`color`,void 0),g([a({type:Boolean,reflect:!0})],_.prototype,`clickable`,void 0),g([a({type:Boolean,reflect:!0})],_.prototype,`border`,void 0),g([a({type:Boolean,reflect:!0})],_.prototype,`elevated`,void 0),g([a({type:Boolean,reflect:!0})],_.prototype,`disabled`,void 0),g([n()],_.prototype,`imageFailed`,void 0);function ot(){typeof customElements<`u`&&!customElements.get(`fwc-avatar`)&&customElements.define(at,_)}ot();var v=e(te(),1),st=u({tagName:at,elementClass:_,react:v,events:{onFusionClick:`fusion-click`}}),y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ct=`fwc-banner`,lt={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`,success:`check_circle_outlined`,neutral:`info_circle`};function ut(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var b=class extends c{constructor(){super(...arguments),this.dismissible=!1,this.closeLabel=`Dismiss`}static{this.styles=r`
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
  `}get effectiveTone(){return this.tone??this.variant??`info`}handleActionsSlotChange(){this.requestUpdate()}handleDismiss(){let e={tone:this.effectiveTone};this.dispatchEvent(new CustomEvent(`close`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.effectiveTone,n=this.icon??lt[e],r=e===`danger`||e===`warning`,a=e===`danger`?`assertive`:`polite`,o=ut(this,`actions`);return i`
      <div
        class="banner"
        part="banner"
        role=${r?`alert`:`status`}
        aria-live=${a}
        data-tone=${e}
      >
        <span class="icon" part="icon">
          <slot name="icon">
            ${n?i`<fwc-icon name=${n}></fwc-icon>`:t}
          </slot>
        </span>

        <div class="message" part="message">
          <slot>${this.message??t}</slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!o&&!this.dismissible}>
          <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          ${this.dismissible?i`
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
    `}};y([a({type:String,reflect:!0})],b.prototype,`tone`,void 0),y([a({type:String,reflect:!0})],b.prototype,`variant`,void 0),y([a({type:String,reflect:!0})],b.prototype,`icon`,void 0),y([a({type:String})],b.prototype,`message`,void 0),y([a({type:Boolean,reflect:!0})],b.prototype,`dismissible`,void 0),y([a({type:String,attribute:`close-label`})],b.prototype,`closeLabel`,void 0);function dt(){l(),pe(),typeof customElements<`u`&&!customElements.get(`fwc-banner`)&&customElements.define(ct,b)}dt();var x=fe();function ft({variant:e,children:t,...n}){return(0,x.jsx)(`span`,{slot:`icon`,"data-variant":e,...n,children:t})}function pt({children:e,...t}){return(0,x.jsx)(`span`,{...t,children:e})}function mt({children:e,...t}){return(0,x.jsx)(`div`,{slot:`actions`,...t,children:e})}var ht=Object.assign(u({tagName:ct,elementClass:b,react:v,events:{onClose:`close`,onFusionClose:`fusion-close`}}),{Icon:ft,Message:pt,Actions:mt}),S=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},gt=`fwc-card`;function _t(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function vt(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var yt=class extends c{constructor(){super(...arguments),this.variant=`default`,this.elevation=`none`,this.padding=`md`,this.interactive=!1,this.clickable=!1}static{this.styles=r`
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
  `}get isInteractive(){return this.interactive||this.clickable}handleSlotChange(){this.requestUpdate()}emitClick(e){if(!this.isInteractive)return;let t={variant:this.variant,originalEvent:e};this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:t,bubbles:!0,composed:!0}))}handleClick(e){this.emitClick(e)}handleKeyDown(e){this.isInteractive&&e.target===e.currentTarget&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.emitClick(e))}render(){let e=_t(this,`media`),n=_t(this,`header`),r=vt(this),a=_t(this,`actions`),o=n||!!this.heading||!!this.subheading,s=this.isInteractive;return i`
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
              ${this.heading?i`<h3 class="heading" part="heading">${this.heading}</h3>`:t}
              ${this.subheading?i`<p class="subheading" part="subheading">${this.subheading}</p>`:t}
            </div>
          </slot>
        </div>

        <div class="body" part="body" ?hidden=${!r&&(o||e||a)}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!a}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};S([a({type:String,reflect:!0})],yt.prototype,`variant`,void 0),S([a({type:String,reflect:!0})],yt.prototype,`elevation`,void 0),S([a({type:String,reflect:!0})],yt.prototype,`padding`,void 0),S([a({type:Boolean,reflect:!0})],yt.prototype,`interactive`,void 0),S([a({type:Boolean,reflect:!0})],yt.prototype,`clickable`,void 0),S([a({type:String})],yt.prototype,`heading`,void 0),S([a({type:String})],yt.prototype,`subheading`,void 0);function bt(){typeof customElements<`u`&&!customElements.get(`fwc-card`)&&customElements.define(gt,yt)}bt();function xt({children:e,...t}){return(0,x.jsx)(`div`,{slot:`header`,...t,children:e})}function St({children:e,style:t,...n}){return(0,x.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-4xs, 0.125rem)`,minWidth:0,...t},...n,children:e})}function Ct({children:e,...t}){return(0,x.jsx)(`div`,{...t,children:e})}function wt({children:e,...t}){return(0,x.jsx)(`div`,{slot:`actions`,...t,children:e})}function Tt({children:e,...t}){return(0,x.jsx)(`div`,{slot:`media`,...t,children:e})}var Et=Object.assign(u({tagName:gt,elementClass:yt,react:v,events:{onFusionClick:`fusion-click`}}),{Header:xt,HeaderTitle:St,Content:Ct,Actions:wt,Media:Tt}),Dt=6048e5,Ot=864e5,kt=43200,At=1440,jt=Symbol.for(`constructDateFrom`);function C(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&jt in e?e[jt](t):e instanceof Date?new e.constructor(t):new Date(t)}function w(e,t){return C(t||e,e)}var Mt={};function T(){return Mt}function Nt(e,t){let n=T(),r=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??n.weekStartsOn??n.locale?.options?.weekStartsOn??0,i=w(e,t?.in),a=i.getDay(),o=(a<r?7:0)+a-r;return i.setDate(i.getDate()-o),i.setHours(0,0,0,0),i}function Pt(e,t){return Nt(e,{...t,weekStartsOn:1})}function Ft(e,t){let n=w(e,t?.in),r=n.getFullYear(),i=C(n,0);i.setFullYear(r+1,0,4),i.setHours(0,0,0,0);let a=Pt(i),o=C(n,0);o.setFullYear(r,0,4),o.setHours(0,0,0,0);let s=Pt(o);return n.getTime()>=a.getTime()?r+1:n.getTime()>=s.getTime()?r:r-1}function It(e){let t=w(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),+e-n}function E(e,...t){let n=C.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function Lt(e,t){let n=w(e,t?.in);return n.setHours(0,0,0,0),n}function Rt(e,t,n){let[r,i]=E(n?.in,e,t),a=Lt(r),o=Lt(i),s=+a-It(a),c=+o-It(o);return Math.round((s-c)/Ot)}function zt(e,t){let n=Ft(e,t),r=C(t?.in||e,0);return r.setFullYear(n,0,4),r.setHours(0,0,0,0),Pt(r)}function Bt(e,t){let n=+w(e)-w(t);return n<0?-1:n>0?1:n}function Vt(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function Ht(e){return!(!Vt(e)&&typeof e!=`number`||isNaN(+w(e)))}function Ut(e,t,n){let[r,i]=E(n?.in,e,t),a=r.getFullYear()-i.getFullYear(),o=r.getMonth()-i.getMonth();return a*12+o}function Wt(e){return t=>{let n=(e?Math[e]:Math.trunc)(t);return n===0?0:n}}function Gt(e,t){return+w(e)-w(t)}function Kt(e,t){let n=w(e,t?.in);return n.setHours(23,59,59,999),n}function qt(e,t){let n=w(e,t?.in),r=n.getMonth();return n.setFullYear(n.getFullYear(),r+1,0),n.setHours(23,59,59,999),n}function Jt(e,t){let n=w(e,t?.in);return+Kt(n,t)==+qt(n,t)}function Yt(e,t,n){let[r,i,a]=E(n?.in,e,e,t),o=Bt(i,a),s=Math.abs(Ut(i,a));if(s<1)return 0;i.getMonth()===1&&i.getDate()>27&&i.setDate(30),i.setMonth(i.getMonth()-o*s);let c=Bt(i,a)===-o;Jt(r)&&s===1&&Bt(r,a)===1&&(c=!1);let l=o*(s-+c);return l===0?0:l}function Xt(e,t,n){let r=Gt(e,t)/1e3;return Wt(n?.roundingMethod)(r)}function Zt(e,t){let n=w(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}var Qt={lessThanXSeconds:{one:`less than a second`,other:`less than {{count}} seconds`},xSeconds:{one:`1 second`,other:`{{count}} seconds`},halfAMinute:`half a minute`,lessThanXMinutes:{one:`less than a minute`,other:`less than {{count}} minutes`},xMinutes:{one:`1 minute`,other:`{{count}} minutes`},aboutXHours:{one:`about 1 hour`,other:`about {{count}} hours`},xHours:{one:`1 hour`,other:`{{count}} hours`},xDays:{one:`1 day`,other:`{{count}} days`},aboutXWeeks:{one:`about 1 week`,other:`about {{count}} weeks`},xWeeks:{one:`1 week`,other:`{{count}} weeks`},aboutXMonths:{one:`about 1 month`,other:`about {{count}} months`},xMonths:{one:`1 month`,other:`{{count}} months`},aboutXYears:{one:`about 1 year`,other:`about {{count}} years`},xYears:{one:`1 year`,other:`{{count}} years`},overXYears:{one:`over 1 year`,other:`over {{count}} years`},almostXYears:{one:`almost 1 year`,other:`almost {{count}} years`}},$t=(e,t,n)=>{let r,i=Qt[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,t.toString()),n?.addSuffix?n.comparison&&n.comparison>0?`in `+r:r+` ago`:r};function D(e){return(t={})=>{let n=t.width?String(t.width):e.defaultWidth;return e.formats[n]||e.formats[e.defaultWidth]}}var en={date:D({formats:{full:`EEEE, MMMM do, y`,long:`MMMM do, y`,medium:`MMM d, y`,short:`MM/dd/yyyy`},defaultWidth:`full`}),time:D({formats:{full:`h:mm:ss a zzzz`,long:`h:mm:ss a z`,medium:`h:mm:ss a`,short:`h:mm a`},defaultWidth:`full`}),dateTime:D({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},tn={lastWeek:`'last' eeee 'at' p`,yesterday:`'yesterday at' p`,today:`'today at' p`,tomorrow:`'tomorrow at' p`,nextWeek:`eeee 'at' p`,other:`P`},nn=(e,t,n,r)=>tn[e];function O(e){return(t,n)=>{let r=n?.context?String(n.context):`standalone`,i;if(r===`formatting`&&e.formattingValues){let t=e.defaultFormattingWidth||e.defaultWidth,r=n?.width?String(n.width):t;i=e.formattingValues[r]||e.formattingValues[t]}else{let t=e.defaultWidth,r=n?.width?String(n.width):e.defaultWidth;i=e.values[r]||e.values[t]}let a=e.argumentCallback?e.argumentCallback(t):t;return i[a]}}var rn={ordinalNumber:(e,t)=>{let n=Number(e),r=n%100;if(r>20||r<10)switch(r%10){case 1:return n+`st`;case 2:return n+`nd`;case 3:return n+`rd`}return n+`th`},era:O({values:{narrow:[`B`,`A`],abbreviated:[`BC`,`AD`],wide:[`Before Christ`,`Anno Domini`]},defaultWidth:`wide`}),quarter:O({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1st quarter`,`2nd quarter`,`3rd quarter`,`4th quarter`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:O({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],wide:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]},defaultWidth:`wide`}),day:O({values:{narrow:[`S`,`M`,`T`,`W`,`T`,`F`,`S`],short:[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],abbreviated:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],wide:[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]},defaultWidth:`wide`}),dayPeriod:O({values:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`}},defaultWidth:`wide`,formattingValues:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`}},defaultFormattingWidth:`wide`})};function k(e){return(t,n={})=>{let r=n.width,i=r&&e.matchPatterns[r]||e.matchPatterns[e.defaultMatchWidth],a=t.match(i);if(!a)return null;let o=a[0],s=r&&e.parsePatterns[r]||e.parsePatterns[e.defaultParseWidth],c=Array.isArray(s)?on(s,e=>e.test(o)):an(s,e=>e.test(o)),l;l=e.valueCallback?e.valueCallback(c):c,l=n.valueCallback?n.valueCallback(l):l;let ee=t.slice(o.length);return{value:l,rest:ee}}}function an(e,t){for(let n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&t(e[n]))return n}function on(e,t){for(let n=0;n<e.length;n++)if(t(e[n]))return n}function sn(e){return(t,n={})=>{let r=t.match(e.matchPattern);if(!r)return null;let i=r[0],a=t.match(e.parsePattern);if(!a)return null;let o=e.valueCallback?e.valueCallback(a[0]):a[0];o=n.valueCallback?n.valueCallback(o):o;let s=t.slice(i.length);return{value:o,rest:s}}}var cn={ordinalNumber:sn({matchPattern:/^(\d+)(th|st|nd|rd)?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:k({matchPatterns:{narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^b/i,/^(a|c)/i]},defaultParseWidth:`any`}),quarter:k({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:k({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:k({matchPatterns:{narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},defaultParseWidth:`any`}),dayPeriod:k({matchPatterns:{narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},defaultParseWidth:`any`})},A={code:`en-US`,formatDistance:$t,formatLong:en,formatRelative:nn,localize:rn,match:cn,options:{weekStartsOn:0,firstWeekContainsDate:1}};function ln(e,t){let n=w(e,t?.in);return Rt(n,Zt(n))+1}function un(e,t){let n=w(e,t?.in),r=+Pt(n)-zt(n);return Math.round(r/Dt)+1}function dn(e,t){let n=w(e,t?.in),r=n.getFullYear(),i=T(),a=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??i.firstWeekContainsDate??i.locale?.options?.firstWeekContainsDate??1,o=C(t?.in||e,0);o.setFullYear(r+1,0,a),o.setHours(0,0,0,0);let s=Nt(o,t),c=C(t?.in||e,0);c.setFullYear(r,0,a),c.setHours(0,0,0,0);let l=Nt(c,t);return+n>=+s?r+1:+n>=+l?r:r-1}function fn(e,t){let n=T(),r=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??n.firstWeekContainsDate??n.locale?.options?.firstWeekContainsDate??1,i=dn(e,t),a=C(t?.in||e,0);return a.setFullYear(i,0,r),a.setHours(0,0,0,0),Nt(a,t)}function pn(e,t){let n=w(e,t?.in),r=+Nt(n,t)-fn(n,t);return Math.round(r/Dt)+1}function j(e,t){return(e<0?`-`:``)+Math.abs(e).toString().padStart(t,`0`)}var M={y(e,t){let n=e.getFullYear(),r=n>0?n:1-n;return j(t===`yy`?r%100:r,t.length)},M(e,t){let n=e.getMonth();return t===`M`?String(n+1):j(n+1,2)},d(e,t){return j(e.getDate(),t.length)},a(e,t){let n=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.toUpperCase();case`aaa`:return n;case`aaaaa`:return n[0];default:return n===`am`?`a.m.`:`p.m.`}},h(e,t){return j(e.getHours()%12||12,t.length)},H(e,t){return j(e.getHours(),t.length)},m(e,t){return j(e.getMinutes(),t.length)},s(e,t){return j(e.getSeconds(),t.length)},S(e,t){let n=t.length,r=e.getMilliseconds();return j(Math.trunc(r*10**(n-3)),t.length)}},N={am:`am`,pm:`pm`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},mn={G:function(e,t,n){let r=+(e.getFullYear()>0);switch(t){case`G`:case`GG`:case`GGG`:return n.era(r,{width:`abbreviated`});case`GGGGG`:return n.era(r,{width:`narrow`});default:return n.era(r,{width:`wide`})}},y:function(e,t,n){if(t===`yo`){let t=e.getFullYear(),r=t>0?t:1-t;return n.ordinalNumber(r,{unit:`year`})}return M.y(e,t)},Y:function(e,t,n,r){let i=dn(e,r),a=i>0?i:1-i;return t===`YY`?j(a%100,2):t===`Yo`?n.ordinalNumber(a,{unit:`year`}):j(a,t.length)},R:function(e,t){return j(Ft(e),t.length)},u:function(e,t){return j(e.getFullYear(),t.length)},Q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`Q`:return String(r);case`QQ`:return j(r,2);case`Qo`:return n.ordinalNumber(r,{unit:`quarter`});case`QQQ`:return n.quarter(r,{width:`abbreviated`,context:`formatting`});case`QQQQQ`:return n.quarter(r,{width:`narrow`,context:`formatting`});default:return n.quarter(r,{width:`wide`,context:`formatting`})}},q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`q`:return String(r);case`qq`:return j(r,2);case`qo`:return n.ordinalNumber(r,{unit:`quarter`});case`qqq`:return n.quarter(r,{width:`abbreviated`,context:`standalone`});case`qqqqq`:return n.quarter(r,{width:`narrow`,context:`standalone`});default:return n.quarter(r,{width:`wide`,context:`standalone`})}},M:function(e,t,n){let r=e.getMonth();switch(t){case`M`:case`MM`:return M.M(e,t);case`Mo`:return n.ordinalNumber(r+1,{unit:`month`});case`MMM`:return n.month(r,{width:`abbreviated`,context:`formatting`});case`MMMMM`:return n.month(r,{width:`narrow`,context:`formatting`});default:return n.month(r,{width:`wide`,context:`formatting`})}},L:function(e,t,n){let r=e.getMonth();switch(t){case`L`:return String(r+1);case`LL`:return j(r+1,2);case`Lo`:return n.ordinalNumber(r+1,{unit:`month`});case`LLL`:return n.month(r,{width:`abbreviated`,context:`standalone`});case`LLLLL`:return n.month(r,{width:`narrow`,context:`standalone`});default:return n.month(r,{width:`wide`,context:`standalone`})}},w:function(e,t,n,r){let i=pn(e,r);return t===`wo`?n.ordinalNumber(i,{unit:`week`}):j(i,t.length)},I:function(e,t,n){let r=un(e);return t===`Io`?n.ordinalNumber(r,{unit:`week`}):j(r,t.length)},d:function(e,t,n){return t===`do`?n.ordinalNumber(e.getDate(),{unit:`date`}):M.d(e,t)},D:function(e,t,n){let r=ln(e);return t===`Do`?n.ordinalNumber(r,{unit:`dayOfYear`}):j(r,t.length)},E:function(e,t,n){let r=e.getDay();switch(t){case`E`:case`EE`:case`EEE`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`EEEEE`:return n.day(r,{width:`narrow`,context:`formatting`});case`EEEEEE`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},e:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`e`:return String(a);case`ee`:return j(a,2);case`eo`:return n.ordinalNumber(a,{unit:`day`});case`eee`:return n.day(i,{width:`abbreviated`,context:`formatting`});case`eeeee`:return n.day(i,{width:`narrow`,context:`formatting`});case`eeeeee`:return n.day(i,{width:`short`,context:`formatting`});default:return n.day(i,{width:`wide`,context:`formatting`})}},c:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`c`:return String(a);case`cc`:return j(a,t.length);case`co`:return n.ordinalNumber(a,{unit:`day`});case`ccc`:return n.day(i,{width:`abbreviated`,context:`standalone`});case`ccccc`:return n.day(i,{width:`narrow`,context:`standalone`});case`cccccc`:return n.day(i,{width:`short`,context:`standalone`});default:return n.day(i,{width:`wide`,context:`standalone`})}},i:function(e,t,n){let r=e.getDay(),i=r===0?7:r;switch(t){case`i`:return String(i);case`ii`:return j(i,t.length);case`io`:return n.ordinalNumber(i,{unit:`day`});case`iii`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`iiiii`:return n.day(r,{width:`narrow`,context:`formatting`});case`iiiiii`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},a:function(e,t,n){let r=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`});case`aaa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`aaaaa`:return n.dayPeriod(r,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(r,{width:`wide`,context:`formatting`})}},b:function(e,t,n){let r=e.getHours(),i;switch(i=r===12?N.noon:r===0?N.midnight:r/12>=1?`pm`:`am`,t){case`b`:case`bb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`bbb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`bbbbb`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},B:function(e,t,n){let r=e.getHours(),i;switch(i=r>=17?N.evening:r>=12?N.afternoon:r>=4?N.morning:N.night,t){case`B`:case`BB`:case`BBB`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`BBBBB`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},h:function(e,t,n){if(t===`ho`){let t=e.getHours()%12;return t===0&&(t=12),n.ordinalNumber(t,{unit:`hour`})}return M.h(e,t)},H:function(e,t,n){return t===`Ho`?n.ordinalNumber(e.getHours(),{unit:`hour`}):M.H(e,t)},K:function(e,t,n){let r=e.getHours()%12;return t===`Ko`?n.ordinalNumber(r,{unit:`hour`}):j(r,t.length)},k:function(e,t,n){let r=e.getHours();return r===0&&(r=24),t===`ko`?n.ordinalNumber(r,{unit:`hour`}):j(r,t.length)},m:function(e,t,n){return t===`mo`?n.ordinalNumber(e.getMinutes(),{unit:`minute`}):M.m(e,t)},s:function(e,t,n){return t===`so`?n.ordinalNumber(e.getSeconds(),{unit:`second`}):M.s(e,t)},S:function(e,t){return M.S(e,t)},X:function(e,t,n){let r=e.getTimezoneOffset();if(r===0)return`Z`;switch(t){case`X`:return gn(r);case`XXXX`:case`XX`:return P(r);default:return P(r,`:`)}},x:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`x`:return gn(r);case`xxxx`:case`xx`:return P(r);default:return P(r,`:`)}},O:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`O`:case`OO`:case`OOO`:return`GMT`+hn(r,`:`);default:return`GMT`+P(r,`:`)}},z:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`z`:case`zz`:case`zzz`:return`GMT`+hn(r,`:`);default:return`GMT`+P(r,`:`)}},t:function(e,t,n){return j(Math.trunc(e/1e3),t.length)},T:function(e,t,n){return j(+e,t.length)}};function hn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=Math.trunc(r/60),a=r%60;return a===0?n+String(i):n+String(i)+t+j(a,2)}function gn(e,t){return e%60==0?(e>0?`-`:`+`)+j(Math.abs(e)/60,2):P(e,t)}function P(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=j(Math.trunc(r/60),2),a=j(r%60,2);return n+i+t+a}var _n=(e,t)=>{switch(e){case`P`:return t.date({width:`short`});case`PP`:return t.date({width:`medium`});case`PPP`:return t.date({width:`long`});default:return t.date({width:`full`})}},vn=(e,t)=>{switch(e){case`p`:return t.time({width:`short`});case`pp`:return t.time({width:`medium`});case`ppp`:return t.time({width:`long`});default:return t.time({width:`full`})}},yn={p:vn,P:(e,t)=>{let n=e.match(/(P+)(p+)?/)||[],r=n[1],i=n[2];if(!i)return _n(e,t);let a;switch(r){case`P`:a=t.dateTime({width:`short`});break;case`PP`:a=t.dateTime({width:`medium`});break;case`PPP`:a=t.dateTime({width:`long`});break;default:a=t.dateTime({width:`full`})}return a.replace(`{{date}}`,_n(r,t)).replace(`{{time}}`,vn(i,t))}},bn=/^D+$/,xn=/^Y+$/,Sn=[`D`,`DD`,`YY`,`YYYY`];function Cn(e){return bn.test(e)}function wn(e){return xn.test(e)}function Tn(e,t,n){let r=En(e,t,n);if(console.warn(r),Sn.includes(e))throw RangeError(r)}function En(e,t,n){let r=e[0]===`Y`?`years`:`days of the month`;return`Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}var Dn=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,On=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,kn=/^'([^]*?)'?$/,An=/''/g,jn=/[a-zA-Z]/;function Mn(e,t,n){let r=T(),i=n?.locale??r.locale??A,a=n?.firstWeekContainsDate??n?.locale?.options?.firstWeekContainsDate??r.firstWeekContainsDate??r.locale?.options?.firstWeekContainsDate??1,o=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0,s=w(e,n?.in);if(!Ht(s))throw RangeError(`Invalid time value`);let c=t.match(On).map(e=>{let t=e[0];return t===`p`||t===`P`?(0,yn[t])(e,i.formatLong):e}).join(``).match(Dn).map(e=>{if(e===`''`)return{isToken:!1,value:`'`};let t=e[0];if(t===`'`)return{isToken:!1,value:Nn(e)};if(mn[t])return{isToken:!0,value:e};if(t.match(jn))throw RangeError("Format string contains an unescaped latin alphabet character `"+t+"`");return{isToken:!1,value:e}});i.localize.preprocessor&&(c=i.localize.preprocessor(s,c));let l={firstWeekContainsDate:a,weekStartsOn:o,locale:i};return c.map(r=>{if(!r.isToken)return r.value;let a=r.value;return(!n?.useAdditionalWeekYearTokens&&wn(a)||!n?.useAdditionalDayOfYearTokens&&Cn(a))&&Tn(a,t,String(e)),(0,mn[a[0]])(s,a,i.localize,l)}).join(``)}function Nn(e){let t=e.match(kn);return t?t[1].replace(An,`'`):e}function Pn(e,t,n){let r=T(),i=n?.locale??r.locale??A,a=Bt(e,t);if(isNaN(a))throw RangeError(`Invalid time value`);let o=Object.assign({},n,{addSuffix:n?.addSuffix,comparison:a}),[s,c]=E(n?.in,...a>0?[t,e]:[e,t]),l=Xt(c,s),ee=(It(c)-It(s))/1e3,u=Math.round((l-ee)/60),te;if(u<2)return n?.includeSeconds?l<5?i.formatDistance(`lessThanXSeconds`,5,o):l<10?i.formatDistance(`lessThanXSeconds`,10,o):l<20?i.formatDistance(`lessThanXSeconds`,20,o):l<40?i.formatDistance(`halfAMinute`,0,o):l<60?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,1,o):u===0?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,u,o);if(u<45)return i.formatDistance(`xMinutes`,u,o);if(u<90)return i.formatDistance(`aboutXHours`,1,o);if(u<1440){let e=Math.round(u/60);return i.formatDistance(`aboutXHours`,e,o)}if(u<2520)return i.formatDistance(`xDays`,1,o);if(u<43200){let e=Math.round(u/At);return i.formatDistance(`xDays`,e,o)}if(u<86400)return te=Math.round(u/kt),i.formatDistance(`aboutXMonths`,te,o);if(te=Yt(c,s),te<12){let e=Math.round(u/kt);return i.formatDistance(`xMonths`,e,o)}{let e=te%12,t=Math.trunc(te/12);return e<3?i.formatDistance(`aboutXYears`,t,o):e<9?i.formatDistance(`overXYears`,t,o):i.formatDistance(`almostXYears`,t+1,o)}}function Fn(e,t,n){let[r,i]=E(n?.in,e,t),a=T(),o=n?.locale??a.locale??A,s=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??a.weekStartsOn??a.locale?.options?.weekStartsOn??0,c=Rt(r,i);if(isNaN(c))throw RangeError(`Invalid time value`);let l;return l=c<-6?`other`:c<-1?`lastWeek`:c<0?`yesterday`:c<1?`today`:c<2?`tomorrow`:c<7?`nextWeek`:`other`,Mn(r,o.formatRelative(l,r,i,{locale:o,weekStartsOn:s}),{locale:o,weekStartsOn:s})}var In={code:`en-GB`,formatDistance:$t,formatLong:{date:D({formats:{full:`EEEE, d MMMM yyyy`,long:`d MMMM yyyy`,medium:`d MMM yyyy`,short:`dd/MM/yyyy`},defaultWidth:`full`}),time:D({formats:{full:`HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:D({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},formatRelative:nn,localize:rn,match:cn,options:{weekStartsOn:1,firstWeekContainsDate:4}},Ln={lessThanXSeconds:{one:`mindre enn ett sekund`,other:`mindre enn {{count}} sekunder`},xSeconds:{one:`ett sekund`,other:`{{count}} sekunder`},halfAMinute:`et halvt minutt`,lessThanXMinutes:{one:`mindre enn ett minutt`,other:`mindre enn {{count}} minutter`},xMinutes:{one:`ett minutt`,other:`{{count}} minutter`},aboutXHours:{one:`omtrent en time`,other:`omtrent {{count}} timer`},xHours:{one:`en time`,other:`{{count}} timer`},xDays:{one:`en dag`,other:`{{count}} dager`},aboutXWeeks:{one:`omtrent en uke`,other:`omtrent {{count}} uker`},xWeeks:{one:`en uke`,other:`{{count}} uker`},aboutXMonths:{one:`omtrent en måned`,other:`omtrent {{count}} måneder`},xMonths:{one:`en måned`,other:`{{count}} måneder`},aboutXYears:{one:`omtrent ett år`,other:`omtrent {{count}} år`},xYears:{one:`ett år`,other:`{{count}} år`},overXYears:{one:`over ett år`,other:`over {{count}} år`},almostXYears:{one:`nesten ett år`,other:`nesten {{count}} år`}},Rn=(e,t,n)=>{let r,i=Ln[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,String(t)),n?.addSuffix?n.comparison&&n.comparison>0?`om `+r:r+` siden`:r},zn={date:D({formats:{full:`EEEE d. MMMM y`,long:`d. MMMM y`,medium:`d. MMM y`,short:`dd.MM.y`},defaultWidth:`full`}),time:D({formats:{full:`'kl'. HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:D({formats:{full:`{{date}} 'kl.' {{time}}`,long:`{{date}} 'kl.' {{time}}`,medium:`{{date}} {{time}}`,short:`{{date}} {{time}}`},defaultWidth:`full`})},Bn={lastWeek:`'forrige' eeee 'kl.' p`,yesterday:`'i går kl.' p`,today:`'i dag kl.' p`,tomorrow:`'i morgen kl.' p`,nextWeek:`EEEE 'kl.' p`,other:`P`},Vn={code:`nb`,formatDistance:Rn,formatLong:zn,formatRelative:(e,t,n,r)=>Bn[e],localize:{ordinalNumber:(e,t)=>Number(e)+`.`,era:O({values:{narrow:[`f.Kr.`,`e.Kr.`],abbreviated:[`f.Kr.`,`e.Kr.`],wide:[`før Kristus`,`etter Kristus`]},defaultWidth:`wide`}),quarter:O({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1. kvartal`,`2. kvartal`,`3. kvartal`,`4. kvartal`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:O({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`jan.`,`feb.`,`mars`,`apr.`,`mai`,`juni`,`juli`,`aug.`,`sep.`,`okt.`,`nov.`,`des.`],wide:[`januar`,`februar`,`mars`,`april`,`mai`,`juni`,`juli`,`august`,`september`,`oktober`,`november`,`desember`]},defaultWidth:`wide`}),day:O({values:{narrow:[`S`,`M`,`T`,`O`,`T`,`F`,`L`],short:[`sø`,`ma`,`ti`,`on`,`to`,`fr`,`lø`],abbreviated:[`søn`,`man`,`tir`,`ons`,`tor`,`fre`,`lør`],wide:[`søndag`,`mandag`,`tirsdag`,`onsdag`,`torsdag`,`fredag`,`lørdag`]},defaultWidth:`wide`}),dayPeriod:O({values:{narrow:{am:`a`,pm:`p`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},abbreviated:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morgenen`,afternoon:`på ettermiddagen`,evening:`på kvelden`,night:`på natten`}},defaultWidth:`wide`})},match:{ordinalNumber:sn({matchPattern:/^(\d+)\.?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:k({matchPatterns:{narrow:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,abbreviated:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,wide:/^(før Kristus|før vår tid|etter Kristus|vår tid)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^f/i,/^e/i]},defaultParseWidth:`any`}),quarter:k({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](\.)? kvartal/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:k({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mars?|apr|mai|juni?|juli?|aug|sep|okt|nov|des)\.?/i,wide:/^(januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^mai/i,/^jun/i,/^jul/i,/^aug/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:k({matchPatterns:{narrow:/^[smtofl]/i,short:/^(sø|ma|ti|on|to|fr|lø)/i,abbreviated:/^(søn|man|tir|ons|tor|fre|lør)/i,wide:/^(søndag|mandag|tirsdag|onsdag|torsdag|fredag|lørdag)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^s/i,/^m/i,/^ti/i,/^o/i,/^to/i,/^f/i,/^l/i]},defaultParseWidth:`any`}),dayPeriod:k({matchPatterns:{narrow:/^(midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten)|[ap])/i,any:/^([ap]\.?\s?m\.?|midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a(\.?\s?m\.?)?$/i,pm:/^p(\.?\s?m\.?)?$/i,midnight:/^midn/i,noon:/^midd/i,morning:/morgen/i,afternoon:/ettermiddag/i,evening:/kveld/i,night:/natt/i}},defaultParseWidth:`any`})},options:{weekStartsOn:1,firstWeekContainsDate:4}},F=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Hn=`fwc-datetime`,Un={date:`PP`,datetime:`PPpp`,time:`p`,iso:`yyyy-MM-dd'T'HH:mm:ssXXX`},Wn={"en-GB":In,enGB:In,"en-US":A,enUS:A,nb:Vn,"nb-NO":Vn,no:Vn};function Gn(e){return e?Wn[e]??Wn[e.replace(`_`,`-`)]??In:In}function I(e){if(e==null||e===``)return;let t=e instanceof Date?e:new Date(e);return Ht(t)?t:void 0}var Kn={fromAttribute(e){return I(e)},toAttribute(e){let t=I(e);return t?t.toISOString():null}},qn={fromAttribute(e){if(e)return e in Un?Un[e]:e}},L=class extends c{constructor(){super(...arguments),this.date=new Date,this.locale=`en-GB`}get resolvedDate(){return I(this.date)}get formatted(){let e=this.resolvedDate;if(!e)return``;let t=this.format??`datetime`,n=t in Un?Un[t]:t,r=Gn(this.locale);try{return Mn(e,n,{locale:r})}catch{return Mn(e,n,{locale:r,useAdditionalWeekYearTokens:!0,useAdditionalDayOfYearTokens:!0})}}createRenderRoot(){return this}render(){let e=this.resolvedDate?.toISOString();return i`<time datetime=${p(e)}>${this.formatted}</time>`}};F([a({reflect:!0,converter:Kn})],L.prototype,`date`,void 0),F([a({type:String,converter:qn})],L.prototype,`format`,void 0),F([a({type:String})],L.prototype,`locale`,void 0);function Jn(){typeof customElements<`u`&&!customElements.get(`fwc-datetime`)&&customElements.define(Hn,L)}var R=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Yn=`fwc-daterange`,Xn={fromAttribute(e){return I(e)},toAttribute(e){let t=I(e);return t?t.toISOString():null}},z=class extends c{constructor(){super(...arguments),this.from=new Date,this.variant=`datetime`,this.locale=`en-GB`,this.seconds=!1,this.weekstart=1,this.suffix=!1,this.capitalize=!1}createRenderRoot(){return this}get fromDate(){return I(this.from)??new Date}get toDate(){return I(this.to)}formatText(e){return this.capitalize&&e.length>0?e.charAt(0).toUpperCase()+e.slice(1):e}get distance(){return this.formatText(Pn(this.fromDate,this.toDate??new Date,{locale:Gn(this.locale),addSuffix:this.suffix,includeSeconds:this.seconds}))}get relative(){return this.formatText(Fn(this.fromDate,this.toDate??new Date,{locale:Gn(this.locale),weekStartsOn:this.weekstart}))}render(){let e=this.format!==void 0&&this.variant===`datetime`?`datetime`:this.variant;if(e===`distance`)return i`<span>${this.distance}</span>`;if(e===`relative`)return i`<span>${this.relative}</span>`;let n=this.toDate;return i`
      <fwc-datetime
        .date=${this.fromDate}
        locale=${this.locale}
        format=${p(this.format)}
      ></fwc-datetime>
      ${n?i`
              <span aria-hidden="true"> – </span>
              <fwc-datetime
                .date=${n}
                locale=${this.locale}
                format=${p(this.format)}
              ></fwc-datetime>
            `:t}
    `}};R([a({converter:Xn})],z.prototype,`from`,void 0),R([a({converter:Xn})],z.prototype,`to`,void 0),R([a({type:String,reflect:!0})],z.prototype,`variant`,void 0),R([a({type:String})],z.prototype,`format`,void 0),R([a({type:String,reflect:!0})],z.prototype,`locale`,void 0),R([a({type:Boolean})],z.prototype,`seconds`,void 0),R([a({type:Number})],z.prototype,`weekstart`,void 0),R([a({type:Boolean})],z.prototype,`suffix`,void 0),R([a({type:Boolean})],z.prototype,`capitalize`,void 0);function Zn(){Jn(),typeof customElements<`u`&&!customElements.get(`fwc-daterange`)&&customElements.define(Yn,z)}Jn(),Zn();var Qn=u({tagName:Hn,elementClass:L,react:v}),$n=u({tagName:Yn,elementClass:z,react:v}),B=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},er=`fwc-dialog`,tr={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},V=class extends c{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.closable=!0,this.size=`md`,this.hasHeaderSlot=!1,this.hasActionsSlot=!1,this.isSyncingClose=!1,this.handleDocumentKeyDown=e=>{this.open&&e.key===`Escape`&&(e.preventDefault(),this.handleEscapeAttempt())}}static{this.styles=r`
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
  `}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get showClose(){return this.closable}set showClose(e){this.closable=!!e}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.closeNativeDialog()}firstUpdated(){this.syncSlotPresence()}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.openNativeDialog(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.closeNativeDialog()))}show(){this.open=!0}showModal(){this.open=!0}close(e=`api`){this.requestClose(e)}openNativeDialog(){let e=this.dialogEl;if(e&&!e.open){if(typeof e.showModal==`function`)try{e.showModal();return}catch{}e.setAttribute(`open`,``)}}closeNativeDialog(){let e=this.dialogEl;if(e){if(typeof e.close==`function`&&e.open){this.isSyncingClose=!0;try{e.close()}catch{e.removeAttribute(`open`)}finally{this.isSyncingClose=!1}}else e.hasAttribute(`open`)&&e.removeAttribute(`open`)}}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}handleEscapeAttempt(){if(!this.open||!this.dismissible)return;let e=new CustomEvent(`cancel`,{bubbles:!1,composed:!0,cancelable:!0});this.dispatchEvent(e)&&this.requestClose(`escape`)}handleNativeCancel(e){e.preventDefault(),this.handleEscapeAttempt()}handleNativeClose(){!this.isSyncingClose&&this.open&&this.requestClose(`api`)}handleDialogClick(e){this.dismissible&&this.open&&e.target===this.dialogEl&&this.requestClose(`backdrop`)}handleCloseButtonClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.closeNativeDialog();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasHeaderSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="header"]`)),this.hasActionsSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="actions"]`))}handleHeaderSlotChange(e){this.hasHeaderSlot=this.slotHasContent(e.target)}handleActionsSlotChange(e){this.hasActionsSlot=this.slotHasContent(e.target)}render(){let e=this.hasHeaderSlot||!!this.heading||this.closable;return i`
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
                ${this.heading?i`<h2 class="heading" part="heading">${this.heading}</h2>`:t}
              </slot>
            </div>
            ${this.closable?i`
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
    `}};B([a({type:Boolean,reflect:!0})],V.prototype,`open`,void 0),B([a({converter:tr,reflect:!0})],V.prototype,`dismissible`,void 0),B([a({attribute:`is-dismissable`,converter:tr})],V.prototype,`isDismissable`,null),B([a({converter:tr,reflect:!0})],V.prototype,`closable`,void 0),B([a({attribute:`show-close`,converter:tr})],V.prototype,`showClose`,null),B([a({type:String,reflect:!0})],V.prototype,`size`,void 0),B([a({type:String})],V.prototype,`heading`,void 0),B([n()],V.prototype,`hasHeaderSlot`,void 0),B([n()],V.prototype,`hasActionsSlot`,void 0),B([h(`dialog.dialog`)],V.prototype,`dialogEl`,void 0);function nr(){pe(),typeof customElements<`u`&&!customElements.get(`fwc-dialog`)&&customElements.define(er,V)}nr();var rr=u({tagName:er,elementClass:V,react:v,events:{onClose:`close`,onFusionClose:`fusion-close`,onCancel:`cancel`}});function ir({children:e,...t}){return(0,x.jsx)(`div`,{slot:`header`,...t,children:e})}function ar({children:e,style:t,...n}){return(0,x.jsx)(`h2`,{style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...t},...n,children:e})}function or({children:e,scrollable:t,...n}){return(0,x.jsx)(`div`,{...n,children:e})}var sr=or;function cr({children:e,style:t,...n}){return(0,x.jsx)(`div`,{slot:`actions`,style:{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:`var(--eds-spacing-horizontal-xs, 8px)`,...t},...n,children:e})}var lr=Object.assign(rr,{Header:ir,Title:ar,CustomContent:or,Content:sr,Actions:cr}),ur=u({tagName:ke,elementClass:Ee,react:v}),H=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},U=`fwc-icon-button-toggle`,W=class extends c{constructor(){super(...arguments),this.on=!1,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.ariaLabel=null}static{this.styles=r`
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
  `}static get observedAttributes(){return[...super.observedAttributes,`onicon`,`officon`,`oncolor`,`offcolor`]}attributeChangedCallback(e,t,n){e===`onicon`?this.onIcon=n??void 0:e===`officon`?this.offIcon=n??void 0:e===`oncolor`?this.onColor=n??void 0:e===`offcolor`&&(this.offColor=n??void 0),super.attributeChangedCallback(e,t,n)}willUpdate(){let e=this.color??`primary`,t=this.on?this.onColor??e:this.offColor??e;this.dataset.activeColor=t}handleClick(){if(this.disabled)return;this.on=!this.on;let e={isOn:this.on};this.dispatchEvent(new CustomEvent(`change`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`icon-button-toggle-change`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.on?this.onIcon:this.offIcon,n=this.on?this.ariaLabelOn??this.ariaLabel:this.ariaLabelOff??this.ariaLabel;return i`
      <button
        part="button"
        type="button"
        ?disabled=${this.disabled}
        aria-pressed=${String(this.on)}
        aria-label=${p(n??void 0)}
        @click=${this.handleClick}
      >
        ${this.on?i`<slot name="onIcon">${e?i`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`:i`<slot name="offIcon">${e?i`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`}
      </button>
    `}};H([a({type:Boolean,reflect:!0})],W.prototype,`on`,void 0),H([a({type:String,attribute:`on-icon`})],W.prototype,`onIcon`,void 0),H([a({type:String,attribute:`off-icon`})],W.prototype,`offIcon`,void 0),H([a({type:String,reflect:!0})],W.prototype,`color`,void 0),H([a({type:String,attribute:`on-color`})],W.prototype,`onColor`,void 0),H([a({type:String,attribute:`off-color`})],W.prototype,`offColor`,void 0),H([a({type:String,reflect:!0})],W.prototype,`size`,void 0),H([a({type:Boolean,reflect:!0})],W.prototype,`rounded`,void 0),H([a({type:Boolean,reflect:!0})],W.prototype,`disabled`,void 0),H([a({type:String,attribute:`aria-label`})],W.prototype,`ariaLabel`,void 0),H([a({type:String,attribute:`aria-label-on`})],W.prototype,`ariaLabelOn`,void 0),H([a({type:String,attribute:`aria-label-off`})],W.prototype,`ariaLabelOff`,void 0);function dr(){l(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button-toggle`)&&customElements.define(U,W)}pe(),dr();var fr=u({tagName:_e,elementClass:ge,react:v,events:{onFusionClick:`fusion-click`}}),pr=u({tagName:U,elementClass:W,react:v,events:{onChange:`change`}}),mr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},hr=`fwc-intersection`,gr=e=>{if(!e)return;let t=e.split(`,`).map(e=>Number.parseFloat(e.trim())).filter(e=>!Number.isNaN(e));if(t.length!==0)return t.length===1?t[0]:t},_r=class extends c{constructor(){super(...arguments),this.disabled=!1,this.once=!1}get intersected(){return this.hasAttribute(`intersected`)}get options(){return{rootMargin:this.margin,threshold:this.threshold}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.disabled||this.attachObserver()}disconnectedCallback(){super.disconnectedCallback(),this.detachObserver()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`disabled`,`margin`,`threshold`].includes(e)&&t!==n&&(this.disabled?this.detachObserver():this.isConnected&&this.attachObserver())}attachObserver(){this.detachObserver(),typeof IntersectionObserver<`u`&&(this.observer=new IntersectionObserver(e=>{let t=e[0];if(!t)return;t.isIntersecting?(this.setAttribute(`intersected`,``),this.once&&this.detachObserver()):this.removeAttribute(`intersected`);let n={entry:t,intersected:t.isIntersecting};this.dispatchEvent(new CustomEvent(`intersect`,{detail:n,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-intersect`,{detail:n,bubbles:!0,composed:!0}))},this.options),this.observer.observe(this))}detachObserver(){this.observer?.disconnect(),this.observer=void 0}};mr([a({type:Boolean,reflect:!0})],_r.prototype,`disabled`,void 0),mr([a({type:Boolean,reflect:!0})],_r.prototype,`once`,void 0),mr([a({type:String})],_r.prototype,`margin`,void 0),mr([a({converter:{fromAttribute:gr}})],_r.prototype,`threshold`,void 0);function G(){typeof customElements<`u`&&!customElements.get(`fwc-intersection`)&&customElements.define(hr,_r)}G();var vr=u({tagName:hr,elementClass:_r,react:v,events:{onIntersect:`intersect`}}),yr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},br=`fwc-layout`,xr=class extends c{constructor(){super(...arguments),this.sidebar=!1}static{this.styles=r`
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
  `}render(){return i`
      <div class="layout ${this.sidebar?`with-sidebar`:``}" part="layout">
        ${this.sidebar?i`<aside class="sidebar" part="sidebar"><slot name="sidebar"></slot></aside>`:t}
        <div class="content" part="content">
          <slot name="content"></slot>
          <slot></slot>
        </div>
      </div>
    `}};yr([a({type:Boolean,reflect:!0})],xr.prototype,`sidebar`,void 0);function Sr(){typeof customElements<`u`&&!customElements.get(`fwc-layout`)&&customElements.define(br,xr)}Sr();var Cr=u({tagName:br,elementClass:xr,react:v}),wr=u({tagName:qe,elementClass:Ie,react:v,events:{onAction:`action`,onSelected:`selected`}}),Tr=u({tagName:Pe,elementClass:Ye,react:v}),Er=u({tagName:Je,elementClass:Xe,react:v}),Dr=u({tagName:Ue,elementClass:Ve,react:v});je();var Or=u({tagName:we,elementClass:De,react:v,events:{onAction:`action`,onOpened:`opened`,onClosed:`closed`}}),kr=`fwc-page`,Ar=class extends c{static{this.styles=r`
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
  `}render(){return i`
      <section class="page" part="page">
        <slot name="header"></slot>
        <main part="main">
          <slot name="main"></slot>
          <slot></slot>
        </main>
        <slot name="footer"></slot>
      </section>
    `}};function jr(){typeof customElements<`u`&&!customElements.get(`fwc-page`)&&customElements.define(kr,Ar)}var Mr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Nr=`fwc-page-header`,Pr=class extends c{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=r`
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
  `}render(){return i`
      <header class=${this.collapsed?`collapsed`:`expanded`} part="header">
        <div class="breadcrumbs"><slot name="breadcrumbs"></slot></div>
        <div class="title"><slot name="title"></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
        <div class="toolbar"><slot name="toolbar"></slot></div>
      </header>
    `}};Mr([a({type:Boolean,reflect:!0})],Pr.prototype,`collapsed`,void 0);function Fr(){typeof customElements<`u`&&!customElements.get(`fwc-page-header`)&&customElements.define(Nr,Pr)}jr(),Fr();var Ir=u({tagName:kr,elementClass:Ar,react:v}),Lr=u({tagName:Nr,elementClass:Pr,react:v}),Rr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},zr=`fwc-picture`,K=class extends c{constructor(){super(...arguments),this.src=``,this.alt=``,this.position=`center`,this.cover=!1,this.lazy=!1,this.hasLoaded=!1,this.hasError=!1}static{this.styles=r`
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
  `}get loaded(){return this.hasLoaded}willUpdate(e){e.has(`src`)&&(this.hasLoaded=!1,this.hasError=!1,this.removeAttribute(`loaded`))}handleLoad(e){let t=e.target;this.width=t.naturalWidth,this.height=t.naturalHeight,this.hasLoaded=!0,this.hasError=!1,this.setAttribute(`loaded`,``),this.dispatchEvent(new CustomEvent(`loaded`,{detail:{src:this.src,width:this.width,height:this.height},bubbles:!0,composed:!0}))}handleError(){this.hasLoaded=!1,this.hasError=!0,this.removeAttribute(`loaded`),this.dispatchEvent(new CustomEvent(`error`,{detail:{src:this.src},bubbles:!0,composed:!0}))}render(){return i`
      ${this.src&&!this.hasError?i`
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
      ${this.hasLoaded?t:i`<div class="fallback" part="fallback"><slot></slot></div>`}
    `}};Rr([a({type:String})],K.prototype,`src`,void 0),Rr([a({type:String})],K.prototype,`alt`,void 0),Rr([a({type:String,reflect:!0})],K.prototype,`position`,void 0),Rr([a({type:Boolean,reflect:!0})],K.prototype,`cover`,void 0),Rr([a({type:Boolean,reflect:!0})],K.prototype,`lazy`,void 0),Rr([n()],K.prototype,`hasLoaded`,void 0),Rr([n()],K.prototype,`hasError`,void 0),Rr([n()],K.prototype,`width`,void 0),Rr([n()],K.prototype,`height`,void 0);function Br(){typeof customElements<`u`&&!customElements.get(`fwc-picture`)&&customElements.define(zr,K)}Br();var Vr=u({tagName:zr,elementClass:K,react:v}),Hr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ur=`fwc-popover`,Wr=class extends c{constructor(){super(...arguments),this.placement=`bottom`,this.disabled=!1,this.show=!1,this.flip=!0,this.offset=[0,8],this.triggers=[`click`],this.handleDocumentPointerDown=e=>{this.show&&(e.composedPath().includes(this)||this.setVisible(!1))}}static{this.styles=r`
    :host {
      display: inline-block;
      position: relative;
      font-family: inherit;
    }

    .anchor {
      display: inline-flex;
      align-items: center;
    }

    .popover {
      position: fixed;
      top: 0;
      left: 0;
      z-index: var(--fusion-popover-z-index, 1000);
      min-width: 120px;
      padding: var(--eds-spacing-vertical-sm) var(--eds-spacing-horizontal-sm);
      border-radius: var(--eds-spacing-border-radius-rounded);
      border: 1px solid var(--eds-color-border-neutral-subtle);
      background-color: var(--eds-color-bg-neutral-surface);
      color: var(--eds-color-text-neutral-strong);
      box-shadow: var(--eds-elevation-high);
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 120ms ease;
    }

    .popover.open {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
    }
  `}disconnectedCallback(){super.disconnectedCallback(),this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown)}updated(e){(e.has(`show`)||e.has(`disabled`)||e.has(`placement`)||e.has(`flip`)||e.has(`offset`))&&(this.show&&!this.disabled?(this.startPositioning(),document.addEventListener(`pointerdown`,this.handleDocumentPointerDown)):(this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown)))}startPositioning(){if(this.stopPositioning(),!this.anchorEl||!this.popoverEl)return;let e=this.anchorEl,t=this.popoverEl,n=()=>{let[n,r]=this.offset??[0,8],i=[Fe({mainAxis:r,crossAxis:n}),...this.flip?[Ge()]:[],Be({padding:8})];He(e,t,{placement:this.placement,strategy:`fixed`,middleware:i}).then(({x:e,y:n})=>{t.style.left=`${e}px`,t.style.top=`${n}px`})};this.cleanupAutoUpdate=Ne(e,t,n),n()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}setVisible(e){this.disabled||this.show===e||(this.show=e,this.dispatchEvent(new CustomEvent(`toggle`,{detail:{show:this.show},bubbles:!0,composed:!0})))}handleClick(){this.triggers.includes(`click`)&&this.setVisible(!this.show)}handleMouseEnter(){this.triggers.includes(`hover`)&&this.setVisible(!0)}handleMouseLeave(){this.triggers.includes(`hover`)&&this.setVisible(!1)}render(){let e=this.show&&!this.disabled;return i`
      <span
        class="anchor"
        part="anchor"
        @click=${this.handleClick}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <slot></slot>
      </span>
      <div
        class="popover ${e?`open`:``}"
        part="popover"
        role="dialog"
        aria-hidden=${e?`false`:`true`}
      >
        <slot name="popover"></slot>
      </div>
    `}};Hr([a({type:String,reflect:!0})],Wr.prototype,`placement`,void 0),Hr([a({type:Boolean,reflect:!0})],Wr.prototype,`disabled`,void 0),Hr([a({type:Boolean,reflect:!0})],Wr.prototype,`show`,void 0),Hr([a({type:Boolean,reflect:!0})],Wr.prototype,`flip`,void 0),Hr([a({attribute:!1})],Wr.prototype,`offset`,void 0),Hr([a({attribute:!1})],Wr.prototype,`triggers`,void 0),Hr([h(`.anchor`)],Wr.prototype,`anchorEl`,void 0),Hr([h(`.popover`)],Wr.prototype,`popoverEl`,void 0);function Gr(){typeof customElements<`u`&&!customElements.get(`fwc-popover`)&&customElements.define(Ur,Wr)}Gr();var Kr=u({tagName:Ur,elementClass:Wr,react:v,events:{onOpen:`open`,onClose:`close`}});Me();var qr=u({tagName:ze,elementClass:Re,react:v,events:{onFusionChange:`fusion-change`}}),Jr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Yr=`fwc-ripple`,Xr=class extends c{constructor(){super(...arguments),this.primary=!1,this.accent=!1,this.unbounded=!1,this.activated=!1,this.selected=!1,this.disabled=!1}static{this.styles=r`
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
  `}trigger(e,t){if(this.disabled)return;let n=this.shadowRoot?.querySelector(`.surface`);if(!n)return;let r=this.getBoundingClientRect(),i=Math.max(r.width,r.height,24),a=document.createElement(`span`);a.className=`wave`,a.style.width=`${i}px`,a.style.height=`${i}px`;let o=(e??r.width/2)-i/2,s=(t??r.height/2)-i/2;a.style.left=`${o}px`,a.style.top=`${s}px`,n.append(a),a.addEventListener(`animationend`,()=>a.remove(),{once:!0})}render(){return i`<span class="surface" part="surface" aria-hidden="true"></span>`}};Jr([a({type:Boolean,reflect:!0})],Xr.prototype,`primary`,void 0),Jr([a({type:Boolean,reflect:!0})],Xr.prototype,`accent`,void 0),Jr([a({type:Boolean,reflect:!0})],Xr.prototype,`unbounded`,void 0),Jr([a({type:Boolean,reflect:!0})],Xr.prototype,`activated`,void 0),Jr([a({type:Boolean,reflect:!0})],Xr.prototype,`selected`,void 0),Jr([a({type:Boolean,reflect:!0})],Xr.prototype,`disabled`,void 0);function Zr(){typeof customElements<`u`&&!customElements.get(`fwc-ripple`)&&customElements.define(Yr,Xr)}Zr();var Qr=u({tagName:Yr,elementClass:Xr,react:v}),$r=class extends et{};$r.directiveName=`unsafeSVG`,$r.resultType=2;var ei=$e($r),ti=class e extends CustomEvent{static{this.eventName=`select`}constructor(t){super(e.eventName,t)}},ni=`fusion-searchable-dropdown-connect`,ri=class e extends CustomEvent{static{this.eventName=ni}constructor(t){super(e.eventName,t)}},ii=class{#e;#t;#n;#r;constructor(e){this._isOpen=!1,this.#n=``,this.#r=[],this.updateResolver=e=>{this.resolver=e,e?.initialResult&&(this.#r=e.initialResult),e?.closeHandler&&(this.#e=e.closeHandler),e&&this.task.run([this.#n]),this.#t.requestUpdate()},this._handleGlobalClick=e=>{(e.composedPath?.()??[]).includes(this.#t)||e.target&&e.target!==this.#t&&(this.isOpen=!1)},this._handleGlobalKeyUp=e=>{e.key===`Escape`?this.#t.textInputElement&&(this.isOpen=!1):e.key===`Tab`&&document.activeElement?.id!==this.#t.id&&(this.isOpen=!1)},this.closeClick=e=>{if(e.type===`keydown`){let t=e;if(t.key!==`Enter`&&t.key!==`Space`&&t.key!==` `)return;this.#t.trailingIconElement?.blur()}this.#t.textInputElement?.blur(),this.#t.selectedItems.clear(),this.setHostValue(),this.#n=``,this.isOpen=!1,this.#e&&this.#e(e);let t=new CustomEvent(`dropdownClosed`,{detail:{date:Date.now()},bubbles:!0,composed:!0});this.#t.dispatchEvent(t)},this.#t=e,this.#t.addController(this),this.handleSelect=this.handleSelect.bind(this),this.handleKeyup=this.handleKeyup.bind(this),this.task=new be(this.#t,async([e])=>{if(!this.resolver?.searchQuery)return[];let t;return e?(t=await this.resolver.searchQuery(e),t.length||(t=[{id:`no-result`,title:this.#t.noContentText,isDisabled:!0}])):t=this.#r.length?this.#r:[{id:`initial`,title:this.#t.initialText,isDisabled:!0}],this.result=t,t},()=>[this.#n])}hostConnected(){requestAnimationFrame(()=>{this.#t.textInputElement&&this.#t.autofocus&&this.#t.textInputElement.focus()});let e=new ri({detail:{disconnectedCallback:e=>{this.disconnectProvider=e},updateResolver:this.updateResolver},bubbles:!0,composed:!0,cancelable:!1});this.#t.dispatchEvent(e),document.body.addEventListener(`click`,this._handleGlobalClick)}hostDisconnected(){this.disconnectProvider&&this.disconnectProvider(),this.timer&&clearTimeout(this.timer),document.body.removeEventListener(`click`,this._handleGlobalClick),document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp)}updateSelectedByProp(){let{selectedId:e}=this.#t;if(this.#t.selectedItems.clear(),e){let t=this.flatResult.find(t=>t.id===e);t&&this.#t.selectedItems.add(t.id)}this.setHostValue()}setHostValue(){this.#t.value=this.allSelectedItems.map(e=>e.title).join(`, `)}get allSelectedItems(){return this.flatResult.filter(e=>this.#t.selectedItems.has(e.id))}get flatResult(){return this.result?this.result.reduce((e,t)=>t.type===`divider`?e:t.type===`section`&&t.children?(e.push(...t.children),e):(e.push(t),e),[]):[]}handleSelect(e){if(e.stopPropagation(),e.explicitOriginalTarget&&e.explicitOriginalTarget.type===`checkbox`)return;let t=this.flatResult;if(!t.length)return;let n=t[e.detail.index];if(!n?.id)return;let{id:r}=n;this.#t.selectedItems.has(r)?this.#t.selectedItems.delete(r):(this.#t.multiple||this.#t.selectedItems.clear(),this.#t.selectedItems.add(r)),this.setHostValue(),this.#t.multiple||(this.isOpen=!1),this.#t.dispatchEvent(new ti({detail:{selected:this.allSelectedItems},bubbles:!0,composed:!0}))}set isOpen(e){this._isOpen=e,this.#t.selectedItems.size&&this.task.run(),this._isOpen?document.body.addEventListener(`keyup`,this._handleGlobalKeyUp):(document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp),this.#t.textInputElement?.blur()),this.#t.requestUpdate()}get isOpen(){return this._isOpen}handleKeyup(e){let t=e.target;if(e.key===`ArrowDown`||e.key===`Enter`){this._isOpen&&this.result?.length&&this.#t.listElement?.focusItemAtIndex(0);return}this.timer&&clearTimeout(this.timer);let n=(t?.value??``).trim().toLowerCase();this.timer=setTimeout(()=>{this.#n=n,this.#t.requestUpdate()},250)}search(e){return this.#n=e.trim().toLowerCase(),this.task.run([this.#n])}},ai=`fwc-searchable-dropdown-provider`,oi=class extends c{#e;#t;get resolver(){return this.#e}set resolver(e){this.#e=e,this.connectResolver(e)}constructor(){super(),this.#t=new Set,this.handleConnect=e=>{e.stopPropagation();let{updateResolver:t,disconnectedCallback:n}=e.detail;this.#t.add(t),n(()=>{this.#t.delete(t)}),t(this.#e)},this.addEventListener(ni,this.handleConnect)}connectedCallback(){super.connectedCallback(),this.addEventListener(ni,this.handleConnect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(ni,this.handleConnect)}connectResolver(e){this.#e=e;for(let t of this.#t)t(e)}render(){return i`<slot></slot>`}};function si(){typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown-provider`)&&customElements.define(ai,oi)}var q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ci=`fwc-searchable-dropdown`,J=class extends c{static{this.styles=[Se]}static get observedAttributes(){return[...super.observedAttributes,`select-text-on-focus`,`leading-icon`,`trailing-icon`,`dropdown-height`,`initial-text`,`no-content-text`,`selected-id`]}attributeChangedCallback(e,t,n){e===`select-text-on-focus`?this.selectTextOnFocus=n!==null&&n!==`false`:e===`leading-icon`&&n!==null?this.leadingIcon=n:e===`trailing-icon`&&n!==null?this.trailingIcon=n:e===`dropdown-height`&&n!==null?this.dropdownHeight=n:e===`initial-text`&&n!==null?this.initialText=n:e===`no-content-text`&&n!==null?this.noContentText=n:e===`selected-id`&&(this.selectedId=n??void 0),super.attributeChangedCallback(e,t,n)}constructor(){super(),this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=``,this.trailingIcon=`close`,this.value=``,this.variant=`page`,this.selectedItems=new Set,this.controller=new ii(this)}updated(e){super.updated(e),e.has(`resolver`)&&this.resolver&&this.controller.updateResolver(this.resolver),e.has(`selectedId`)&&this.controller.updateSelectedByProp()}renderResultItem(e){let n=!!e.subTitle,r=e.meta||this.meta,a=e.graphic||this.graphic;return e.type===`divider`?i`<fwc-divider color="medium"></fwc-divider>`:r===`check`?i`
        <fwc-check-list-item
          ?disabled=${!!e.isDisabled}
          ?selected=${this.selectedItems.has(e.id)||!!e.isSelected}
          ?twoline=${n}
          graphic=${a?`icon`:t}
          value=${e.id}
        >
          ${this.renderItemGraphic(a,e.graphicType)}
          <div class="item-text ${e.isError?`item-error`:``}">
            <span class="item-title">${e.title}</span>
            ${n?i`<span class="item-subtitle">${e.subTitle}</span>`:t}
          </div>
        </fwc-check-list-item>
      `:i`
      <fwc-list-item
        ?disabled=${!!e.isDisabled}
        ?selected=${this.selectedItems.has(e.id)||!!e.isSelected}
        ?twoline=${n}
        graphic=${a?`icon`:t}
        ?has-meta=${!!r}
        value=${e.id}
      >
        ${this.renderItemGraphic(a,e.graphicType)}
        <div class="item-text ${e.isError?`item-error`:``}">
          <span class="item-title">${e.title}</span>
          ${n?i`<span class="item-subtitle">${e.subTitle}</span>`:t}
        </div>
        ${this.renderItemMeta(r,e.metaType)}
      </fwc-list-item>
    `}renderItemGraphic(e,n){return e?n===`inline-svg`?i`<span slot="graphic">${ei(e)}</span>`:n===`inline-html`?i`<span slot="graphic">${Qe(e)}</span>`:i`<fwc-icon slot="graphic" icon=${e}></fwc-icon>`:t}renderItemMeta(e,n){return e?n===`inline-svg`?i`<span slot="meta">${ei(e)}</span>`:n===`inline-html`?i`<span slot="meta">${Qe(e)}</span>`:i`<fwc-icon slot="meta" icon=${e}></fwc-icon>`:t}renderResult(e){return i`
      <div class="list">
        <div class="list-scroll" style="max-height: ${this.dropdownHeight};">
          <fwc-list
            ?activatable=${!this.multiple}
            ?multi=${this.multiple}
            @action=${this.controller.handleSelect}
          >
            ${e.map(e=>e.type===`section`?i`
                  <div class="section-title">${e.title}</div>
                  ${e.children?.map(e=>this.renderResultItem(e))}
                `:this.renderResultItem(e))}
          </fwc-list>
        </div>
      </div>
    `}renderCloseIcon(){return!this.controller.isOpen&&!this.value?t:i`
      <fwc-icon
        aria-label="close"
        class="interactive"
        icon=${this.trailingIcon}
        slot="trailing"
        tabindex="0"
        @click=${this.controller.closeClick}
        @keydown=${this.controller.closeClick}
      ></fwc-icon>
    `}renderLoading(){return i`
      <div class="list">
        <div class="list-scroll" style="max-height: ${this.dropdownHeight};">
          <fwc-list>
            <fwc-list-item disabled>
              <fwc-dots-progress color="primary"></fwc-dots-progress>
            </fwc-list-item>
          </fwc-list>
        </div>
      </div>
    `}renderDropdown(){return this.controller.isOpen?i`
      ${this.controller.task.render({initial:()=>this.renderLoading(),pending:()=>this.renderLoading(),complete:e=>this.renderResult(e),error:e=>i`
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
    `:t}render(){let e=this.variant===`page-outlined`,t=this.variant===`page-dense`||this.variant===`header`||this.variant===`header-filled`;return i`
      <div class="input variant-${this.variant}">
        <fwc-textinput
          .value=${this.value}
          ?dense=${t}
          ?disabled=${this.disabled}
          ?outlined=${e}
          variant=${e?`outlined`:`filled`}
          icon=${p(this.leadingIcon)}
          label=${p(this.label)}
          placeholder=${p(this.placeholder)}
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
    `}};q([a({type:Boolean,reflect:!0})],J.prototype,`autofocus`,void 0),q([a({type:Boolean})],J.prototype,`selectTextOnFocus`,void 0),q([a({type:Boolean})],J.prototype,`disabled`,void 0),q([a({type:String})],J.prototype,`dropdownHeight`,void 0),q([a({type:String})],J.prototype,`graphic`,void 0),q([a({type:String})],J.prototype,`initialText`,void 0),q([a({type:String})],J.prototype,`noContentText`,void 0),q([a({type:String})],J.prototype,`label`,void 0),q([a({type:String})],J.prototype,`leadingIcon`,void 0),q([a({type:String})],J.prototype,`meta`,void 0),q([a({type:Boolean})],J.prototype,`multiple`,void 0),q([a({type:String})],J.prototype,`placeholder`,void 0),q([a({type:String})],J.prototype,`selectedId`,void 0),q([a({type:String})],J.prototype,`trailingIcon`,void 0),q([a({type:String})],J.prototype,`value`,void 0),q([a({type:String})],J.prototype,`variant`,void 0),q([a({attribute:!1})],J.prototype,`resolver`,void 0),q([h(`fwc-textinput`)],J.prototype,`textInputElement`,void 0),q([h(`fwc-list`)],J.prototype,`listElement`,void 0),q([h(`fwc-icon[slot="trailing"]`)],J.prototype,`trailingIconElement`,void 0);function li(){Ce(),l(),Le(),he(),We(),si(),typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown`)&&customElements.define(ci,J)}si(),li();var ui=u({tagName:ai,elementClass:oi,react:v}),di=u({tagName:ci,elementClass:J,react:v,events:{onSelect:`select`}}),fi=u({tagName:d,elementClass:f,react:v,events:{onSelected:`selected`,onChange:`change`}}),Y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},pi=`fwc-side-sheet`,mi=480,hi=24,gi={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},X=class extends c{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.animated=!0,this.modal=!0,this.minWidth=mi,this.enableFullscreen=!1,this.panelWidth=mi,this.resizing=!1,this.fullscreen=!1,this.hasTitleSlot=!1,this.hasSubtitleSlot=!1,this.hasIndicatorSlot=!1,this.dragStartX=0,this.dragStartWidth=mi,this.handleDocumentKeyDown=e=>{this.open&&this.dismissible&&e.key===`Escape`&&(e.preventDefault(),this.requestClose(`escape`))},this.handleFullscreenChange=()=>{typeof document<`u`&&(!document.fullscreenElement&&this.fullscreen&&this.panelEl?this.fullscreen=!1:document.fullscreenElement===this.panelEl&&(this.fullscreen=!0))},this.handleWindowPointerMove=e=>{if(!this.resizing)return;let t=this.dragStartX-e.clientX;this.panelWidth=this.clampWidth(this.dragStartWidth+t)},this.handleWindowPointerUp=()=>{this.stopPointerResize(!0)}}static{this.styles=r`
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
  `}get isOpen(){return this.open}set isOpen(e){this.open=!!e}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get currentWidth(){return this.clampWidth(this.panelWidth)}get isFullscreen(){return this.fullscreen}connectedCallback(){super.connectedCallback(),this.panelWidth=this.resolveInitialWidth(),typeof document<`u`&&document.addEventListener(`fullscreenchange`,this.handleFullscreenChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.stopPointerResize(!1),typeof document<`u`&&document.removeEventListener(`fullscreenchange`,this.handleFullscreenChange)}willUpdate(e){if(e.has(`width`)||e.has(`minWidth`)||e.has(`maxWidth`)){let t=e.has(`width`)&&this.width!==void 0?this.width:Math.max(this.panelWidth,this.getMinWidth());this.panelWidth=this.clampWidth(t)}}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen()))}show(){this.open=!0}close(e=`api`){this.requestClose(e)}toggleFullscreen(){this.fullscreen?this.exitFullscreen():this.enterFullscreen()}getMinWidth(){return Number.isFinite(this.minWidth)&&this.minWidth>0?this.minWidth:mi}getMaxWidth(){let e=typeof window<`u`&&Number.isFinite(window.innerWidth)&&window.innerWidth>0?window.innerWidth:1/0,t=this.maxWidth!==void 0&&Number.isFinite(this.maxWidth)&&this.maxWidth>0?this.maxWidth:1/0;return Math.max(this.getMinWidth(),Math.min(e,t))}clampWidth(e){let t=this.getMinWidth(),n=this.getMaxWidth();return Math.round(Math.min(n,Math.max(t,e)))}resolveInitialWidth(){let e=this.width!==void 0&&Number.isFinite(this.width)?this.width:this.getMinWidth();return this.clampWidth(e)}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}enterFullscreen(){this.fullscreen=!0,this.panelEl&&typeof this.panelEl.requestFullscreen==`function`&&Promise.resolve(this.panelEl.requestFullscreen()).catch(()=>{})}exitFullscreen(){this.fullscreen=!1,typeof document<`u`&&document.fullscreenElement&&typeof document.exitFullscreen==`function`&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}handleScrimClick(){this.modal&&this.dismissible&&this.requestClose(`backdrop`)}handleCloseClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}handleResizePointerDown(e){if(e.button!==0&&e.pointerType===`mouse`)return;e.preventDefault(),e.stopPropagation(),this.dragStartX=e.clientX,this.dragStartWidth=this.currentWidth,this.resizing=!0,this.activePointerId=e.pointerId;let t=e.currentTarget;if(this.dragHandleEl=t??void 0,t&&typeof t.setPointerCapture==`function`)try{t.setPointerCapture(e.pointerId)}catch{}window.addEventListener(`pointermove`,this.handleWindowPointerMove),window.addEventListener(`pointerup`,this.handleWindowPointerUp),window.addEventListener(`pointercancel`,this.handleWindowPointerUp)}stopPointerResize(e){if(this.resizing){if(window.removeEventListener(`pointermove`,this.handleWindowPointerMove),window.removeEventListener(`pointerup`,this.handleWindowPointerUp),window.removeEventListener(`pointercancel`,this.handleWindowPointerUp),this.dragHandleEl&&this.activePointerId!==void 0&&typeof this.dragHandleEl.releasePointerCapture==`function`)try{this.dragHandleEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragHandleEl=void 0,this.resizing=!1,e&&this.emitResize()}}handleResizeKeyDown(e){if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let t=e.key===`ArrowLeft`?hi:-24,n=this.clampWidth(this.currentWidth+t);n!==this.panelWidth&&(this.panelWidth=n,this.emitResize())}emitResize(){let e={width:this.currentWidth};this.dispatchEvent(new CustomEvent(`resize`,{detail:e,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-resize`,{detail:e,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasTitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="title"]`)),this.hasSubtitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="subtitle"]`)),this.hasIndicatorSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="indicator"]`))}handleTitleSlotChange(e){this.hasTitleSlot=this.slotHasContent(e.target)}handleSubtitleSlotChange(e){this.hasSubtitleSlot=this.slotHasContent(e.target)}handleIndicatorSlotChange(e){this.hasIndicatorSlot=this.slotHasContent(e.target)}renderControls(){return i`
      <slot name="actions"></slot>
      ${this.enableFullscreen?i`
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
    `}render(){if(!this.open)return t;let e=this.hasTitleSlot||this.hasSubtitleSlot||this.hasIndicatorSlot||!!this.heading||!!this.subHeading||!!this.indicatorColor,n=[`panel`,this.animated?`animated`:``,this.resizing?`resizing`:``,this.fullscreen?`fullscreen`:``].filter(Boolean).join(` `),r=this.fullscreen?{}:{width:`${this.currentWidth}px`};return i`
      ${this.modal?i`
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
        style=${Te(r)}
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
              ${this.indicatorColor?i`
                      <span
                        class="indicator"
                        part="indicator"
                        style=${Te({backgroundColor:this.indicatorColor})}
                      ></span>
                    `:t}
            </slot>
            <div class="titles">
              <slot name="title" @slotchange=${this.handleTitleSlotChange}>
                ${this.heading?i`<h2 class="title" part="title">${this.heading}</h2>`:t}
              </slot>
              <slot name="subtitle" @slotchange=${this.handleSubtitleSlotChange}>
                ${this.subHeading?i`<p class="subtitle" part="subtitle">${this.subHeading}</p>`:t}
              </slot>
            </div>
          </div>
          <div class="header-controls" part="controls">${this.renderControls()}</div>
        </header>

        <div class="content" part="content">
          <slot></slot>
        </div>
      </aside>
    `}};Y([a({type:Boolean,reflect:!0})],X.prototype,`open`,void 0),Y([a({attribute:`is-open`,converter:gi})],X.prototype,`isOpen`,null),Y([a({converter:gi,reflect:!0})],X.prototype,`dismissible`,void 0),Y([a({attribute:`is-dismissable`,converter:gi})],X.prototype,`isDismissable`,null),Y([a({attribute:`animate`,converter:gi,reflect:!0})],X.prototype,`animated`,void 0),Y([a({converter:gi,reflect:!0})],X.prototype,`modal`,void 0),Y([a({type:Number,attribute:`min-width`})],X.prototype,`minWidth`,void 0),Y([a({type:Number})],X.prototype,`width`,void 0),Y([a({type:Number,attribute:`max-width`})],X.prototype,`maxWidth`,void 0),Y([a({type:Boolean,attribute:`enable-fullscreen`,reflect:!0})],X.prototype,`enableFullscreen`,void 0),Y([a({type:String})],X.prototype,`heading`,void 0),Y([a({type:String,attribute:`sub-heading`})],X.prototype,`subHeading`,void 0),Y([a({type:String,attribute:`indicator-color`})],X.prototype,`indicatorColor`,void 0),Y([n()],X.prototype,`panelWidth`,void 0),Y([n()],X.prototype,`resizing`,void 0),Y([n()],X.prototype,`fullscreen`,void 0),Y([n()],X.prototype,`hasTitleSlot`,void 0),Y([n()],X.prototype,`hasSubtitleSlot`,void 0),Y([n()],X.prototype,`hasIndicatorSlot`,void 0),Y([h(`.panel`)],X.prototype,`panelEl`,void 0);function _i(){o({fullscreen:s,fullscreen_exit:ee}),pe(),typeof customElements<`u`&&!customElements.get(`fwc-side-sheet`)&&customElements.define(pi,X)}_i();var vi=u({tagName:pi,elementClass:X,react:v,events:{onClose:`close`,onFusionClose:`fusion-close`,onResize:`resize`,onFusionResize:`fusion-resize`}}),yi=v.forwardRef(function({animate:e,animated:t,...n},r){let i=e??t;return(0,x.jsx)(vi,{ref:r,...n,animated:i})});function bi({title:e,children:t,style:n,...r}){return(0,x.jsx)(`h2`,{slot:`title`,style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...n},...r,children:e??t})}function xi({subTitle:e,children:t,style:n,...r}){return(0,x.jsx)(`p`,{slot:`subtitle`,style:{margin:0,fontSize:`0.75rem`,lineHeight:1.4,color:`var(--eds-color-text-neutral-subtle, #565656)`,...n},...r,children:e??t})}function Si({children:e,style:t,...n}){return(0,x.jsx)(`div`,{slot:`actions`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-3xs, 4px)`,...t},...n,children:e})}function Ci({children:e,...t}){return(0,x.jsx)(`div`,{...t,children:e})}function wi({color:e,style:t,...n}){return(0,x.jsx)(`span`,{slot:`indicator`,style:{display:`block`,width:`8px`,height:`3rem`,marginInlineEnd:`var(--eds-spacing-horizontal-md, 1rem)`,borderRadius:`2px`,backgroundColor:e??`var(--eds-color-bg-accent-fill-emphasis-default, #007079)`,flexShrink:0,...t},...n})}var Ti=Object.assign(yi,{Title:bi,SubTitle:xi,Actions:Si,Content:Ci,Indicator:wi});me(),ye();var Ei=u({tagName:xe,elementClass:ve,react:v}),Di=u({tagName:Ae,elementClass:Oe,react:v,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),Oi=u({tagName:Ke,elementClass:m,react:v,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),ki=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ai=`fwc-typography`,ji={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,ingress:`p`,body_short:`p`,body_long:`p`,body_short_bold:`p`,body_short_italic:`p`,body_short_link:`p`,body_long_bold:`p`,body_long_italic:`p`,body_long_link:`p`,caption:`span`,overline:`span`,meta:`span`},Z=class extends c{constructor(){super(...arguments),this.variant=`body_short`,this.bold=!1,this.italic=!1,this.noWrap=!1,this.nowrap=!1}static{this.styles=r`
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
  `}resolveTag(){return this.as?this.as:ji[this.variant]??`p`}resolveTone(){let e=this.tone??this.color;if(e)return e;if(this.variant!==`body_short_link`&&this.variant!==`body_long_link`)return`default`}willUpdate(){let e=this.resolveTag(),t=this.lines,n=typeof t==`number`&&Number.isFinite(t)&&t>0,r=e===`span`&&!this.noWrap&&!this.nowrap&&!n;this.toggleAttribute(`data-inline`,r)}render(){let e=this.resolveTag(),t=this.resolveTone(),n=this.lines,r=typeof n==`number`&&Number.isFinite(n)&&n>0,a=r?`--_fwc-lines: ${Math.floor(n)};`:``,o=i`<slot></slot>`;switch(e){case`h1`:return i`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h1>`;case`h2`:return i`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h2>`;case`h3`:return i`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h3>`;case`h4`:return i`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h4>`;case`h5`:return i`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h5>`;case`h6`:return i`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h6>`;case`span`:return i`<span class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</span>`;case`div`:return i`<div class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</div>`;default:return i`<p class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</p>`}}};ki([a({type:String,reflect:!0})],Z.prototype,`variant`,void 0),ki([a({type:String,reflect:!0})],Z.prototype,`as`,void 0),ki([a({type:String,reflect:!0})],Z.prototype,`color`,void 0),ki([a({type:String,reflect:!0})],Z.prototype,`tone`,void 0),ki([a({type:Boolean,reflect:!0})],Z.prototype,`bold`,void 0),ki([a({type:Boolean,reflect:!0})],Z.prototype,`italic`,void 0),ki([a({type:Number,reflect:!0})],Z.prototype,`lines`,void 0),ki([a({type:Boolean,reflect:!0,attribute:`no-wrap`})],Z.prototype,`noWrap`,void 0),ki([a({type:Boolean,reflect:!0})],Z.prototype,`nowrap`,void 0);function Mi(){typeof customElements<`u`&&!customElements.get(`fwc-typography`)&&customElements.define(Ai,Z)}Mi();var Ni=u({tagName:Ai,elementClass:Z,react:v}),Pi=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>`,Fi=[{id:`ctx-1`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`ctx-2`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`ctx-3`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`ctx-4`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`ctx-5`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`},{id:`ctx-6`,title:`Rosebank Development`,subTitle:`PDP International · Aberdeen`,graphic:`list`},{id:`ctx-7`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`}],Ii=[{id:`section-context`,title:`Context`,type:`section`,children:[{id:`custom-svg`,title:`custom svg`,subTitle:`foo bar baz`,graphic:Pi,graphicType:`inline-svg`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`custom-content`,title:`custom content`,subTitle:`foo bar baz`,graphic:`<div style="background: #eb0037; color: #fff; padding: .35rem; border-radius: 4px; display: inline-flex;">${Pi}</div>`,graphicType:`inline-html`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`context-1`,title:`Context 1`,graphic:`list`,meta:`alarm`},{id:`context-2`,title:`Context 2`,graphic:`list`,isDisabled:!0},{id:`context-3`,title:`Context 3`,subTitle:`sub title 3`,graphic:`list`},{id:`context-4`,title:`Context 4`,subTitle:`sub title 4`,graphic:`list`,isError:!0},{id:`context-5`,title:`Context 5`,graphic:`list`}]},{id:`section-favourites`,title:`Favourites`,type:`section`,children:[{id:`fav-1`,title:`Favourite 1`,meta:`check`},{id:`fav-2`,title:`Favourite 2`,meta:`check`},{id:`fav-3`,title:`Favourite 3`,meta:`check`},{id:`fav-4`,title:`Favourite 4`,meta:`check`}]}];function Li(e={}){let{initialResult:t=Ii,items:n=Fi,closeHandler:r}=e;return{initialResult:t,searchQuery:e=>{let r=e.trim().toLowerCase();if(!r)return t;let i=n.filter(e=>e.title?.toLowerCase().includes(r)||e.subTitle?.toLowerCase().includes(r));return i.length>0?i:[{id:`no-results`,title:`No results found`,subTitle:`No matches for "${e}"`,isDisabled:!0}]},...r?{closeHandler:r}:{}}}Li();var Ri=new Map([{slug:`button`,title:`Button & LinkButton`,category:`Form Controls`,description:`Primary, secondary, and danger action triggers plus semantic anchor links styled with EDS v2 step-9 emphasis and outline tokens.`,tags:[`fwc-button`,`fwc-link-button`],webSubpath:`@equinor/fusion-components-web/button`,reactSubpath:`@equinor/fusion-components-react/button`,a2uiComponent:`Button`,api:{props:[{prop:`variant`,attr:`variant`,type:`'contained' | 'outlined' | 'ghost'`,defaultValue:`'contained'`,description:`Visual emphasis variant (also accepts primary/secondary/danger shorthands).`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 semantic palette color.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Control height and horizontal padding.`},{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Compact 24px toolbar density.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional registered EDS icon name.`},{prop:`trailingIcon`,attr:`trailing-icon`,type:`boolean`,defaultValue:`false`,description:`Render icon after label text.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable interaction and apply disabled EDS styling.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, color, originalEvent }`,description:`Dispatched when an enabled button is activated.`}],slots:[{slot:`default`,description:`Button label text (falls back to label property).`},{slot:`icon / trailingIcon`,description:`Custom icon slots on LinkButton.`}]}},{slug:`icon-button`,title:`Icon Button & Toggle`,category:`Form Controls`,description:`Compact icon-only actions and stateful two-icon toggles with full EDS v2 palette colors, 5 sizes, and optional rounded frames.`,tags:[`fwc-icon-button`,`fwc-icon-button-toggle`],webSubpath:`@equinor/fusion-components-web/icon-button`,reactSubpath:`@equinor/fusion-components-react/icon-button`,api:{props:[{prop:`icon`,attr:`icon`,type:`string`,description:`EDS icon name for <fwc-icon-button>.`},{prop:`onIcon / offIcon`,attr:`on-icon / off-icon`,type:`string`,description:`Active and inactive icon names on <fwc-icon-button-toggle>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 step-9 interactive icon color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large'`,defaultValue:`'medium'`,description:`Icon and touch target scale.`},{prop:`rounded`,attr:`rounded`,type:`boolean`,defaultValue:`false`,description:`Render circular surface ring around the icon button.`},{prop:`on`,attr:`on`,type:`boolean`,defaultValue:`false`,description:`Toggle state on <fwc-icon-button-toggle>.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ icon }`,description:`Fired by <fwc-icon-button> on click.`},{event:`change`,reactProp:`onChange`,payload:`{ isOn: boolean }`,description:`Fired by <fwc-icon-button-toggle> when toggled.`}]}},{slug:`selection-controls`,title:`Checkbox, Radio & Switch`,category:`Form Controls`,description:`Accessible EDS v2 binary and mutually exclusive selection primitives with keyboard navigation and indeterminate support.`,tags:[`fwc-checkbox`,`fwc-radio`,`fwc-switch`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/checkbox`,a2uiComponent:`CheckBox`,api:{props:[{prop:`checked`,attr:`checked`,type:`boolean`,defaultValue:`false`,description:`Checked state on Checkbox and Radio.`},{prop:`indeterminate`,attr:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Mixed state indicator on Checkbox.`},{prop:`selected`,attr:`selected`,type:`boolean`,defaultValue:`false`,description:`Active state on Switch.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable user interaction.`},{prop:`name`,attr:`name`,type:`string`,description:`Radio group name for automatic mutual exclusion.`}],events:[{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ checked | selected, value }`,description:`Typed change event dispatched on user toggle.`}]}},{slug:`text-inputs`,title:`Text Input, Area & FormField`,category:`Form Controls`,description:`Single-line text fields, multiline text areas, and accessible formfield wrappers with filled/outlined variants, validation errors, and character counters.`,tags:[`fwc-textinput`,`fwc-textarea`,`fwc-formfield`],webSubpath:`@equinor/fusion-components-web/textinput`,reactSubpath:`@equinor/fusion-components-react/textinput`,a2uiComponent:`TextField`,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label displayed above the control.`},{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Current text value.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Use crisp outlined container instead of filled canvas.`},{prop:`errorMessage`,attr:`error-message`,type:`string`,description:`Validation error message rendered in EDS danger-subtle ink.`},{prop:`charCounter`,attr:`char-counter`,type:`boolean`,defaultValue:`false`,description:`Show live length / maxLength counter.`},{prop:`maxLength`,attr:`max-length`,type:`number`,description:`Maximum permitted character count.`},{prop:`rows`,attr:`rows`,type:`number`,defaultValue:`3`,description:`Visible row height on <fwc-textarea>.`}],events:[{event:`fusion-input`,reactProp:`onFusionInput`,payload:`{ value: string }`,description:`Fired continuously as text changes.`},{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ value: string }`,description:`Fired on commit/blur.`}]}},{slug:`select`,title:`Select & Searchable Dropdown`,category:`Form Controls`,description:`Accessible combobox selection and provider-driven async searchable dropdowns built on @floating-ui/dom.`,tags:[`fwc-select`,`fwc-searchable-dropdown`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/select`,reactSubpath:`@equinor/fusion-components-react/select`,a2uiComponent:`ChoicePicker`,tallStage:!0,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label above the trigger.`},{prop:`value`,attr:`value`,type:`string`,description:`Selected option value or search input text.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Render outlined border variant.`},{prop:`leadingIcon`,attr:`leading-icon`,type:`string`,defaultValue:`'search'`,description:`Leading EDS icon on <fwc-searchable-dropdown>.`},{prop:`multiple`,attr:`multiple`,type:`boolean`,defaultValue:`false`,description:`Enable multi-select in SearchableDropdown.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value, index }`,description:`Fired when a <fwc-select> option is chosen.`},{event:`select`,reactProp:`onSelect`,payload:`{ selected: SearchableDropdownResult }`,description:`Fired when a <fwc-searchable-dropdown> item is chosen.`}]}},{slug:`typography`,title:`Typography`,category:`Display & Feedback`,description:`EDS v2 typography scale covering headings, ingress, body variants, captions, overlines, semantic colors, and line clamping.`,tags:[`fwc-typography`],webSubpath:`@equinor/fusion-components-web/typography`,reactSubpath:`@equinor/fusion-components-react/typography`,a2uiComponent:`Text`,api:{props:[{prop:`variant`,attr:`variant`,type:`'h1'–'h6' | 'ingress' | 'body_short' | 'body_long' | 'caption' | 'overline' | 'meta' | '*_bold' | '*_italic' | '*_link'`,defaultValue:`'body_short'`,description:`EDS v2 typographic preset.`},{prop:`as`,attr:`as`,type:`'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'`,description:`Optional semantic HTML element override.`},{prop:`tone / color`,attr:`tone / color`,type:`'default' | 'strong' | 'subtle' | 'primary' | 'accent' | 'danger' | 'warning' | 'success' | 'disabled'`,defaultValue:`'default'`,description:`EDS v2 semantic ink color.`},{prop:`bold / italic`,attr:`bold / italic`,type:`boolean`,defaultValue:`false`,description:`Force bold weight or italic style.`},{prop:`lines`,attr:`lines`,type:`number`,description:`Clamp text to a maximum number of lines with ellipsis.`},{prop:`noWrap / nowrap`,attr:`no-wrap / nowrap`,type:`boolean`,defaultValue:`false`,description:`Single-line truncation with ellipsis.`}],slots:[{slot:`default`,description:`Text content rendered inside the semantic element.`}]}},{slug:`banner`,title:`Banner`,category:`Display & Feedback`,description:`Accessible status and alert banners with EDS v2 semantic surfaces, default per-tone icons, actions slot, and optional dismiss control.`,tags:[`fwc-banner`],webSubpath:`@equinor/fusion-components-web/banner`,reactSubpath:`@equinor/fusion-components-react/banner`,stretchStage:!0,api:{props:[{prop:`tone / variant`,attr:`tone / variant`,type:`'info' | 'warning' | 'danger' | 'success' | 'neutral'`,defaultValue:`'info'`,description:`Semantic tone controlling surface, border, icon, and ARIA role.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name override (auto-defaults per tone).`},{prop:`message`,attr:`message`,type:`string`,description:`Fallback message text when no default slot content is supplied.`},{prop:`dismissible`,attr:`dismissible`,type:`boolean`,defaultValue:`false`,description:`Render a dismiss icon button.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ tone }`,description:`Fired when the dismiss button is clicked.`}],slots:[{slot:`icon`,description:`Custom leading icon (Banner.Icon in React).`},{slot:`default`,description:`Banner message content (Banner.Message in React).`},{slot:`actions`,description:`Trailing action buttons (Banner.Actions in React).`}]}},{slug:`card`,title:`Card`,category:`Display & Feedback`,description:`Structured EDS v2 surface container with semantic variants, elevation levels, inset padding, interactive keyboard/hover affordance, and header/media/actions slots.`,tags:[`fwc-card`],webSubpath:`@equinor/fusion-components-web/card`,reactSubpath:`@equinor/fusion-components-react/card`,a2uiComponent:`Card`,stretchStage:!0,api:{props:[{prop:`variant`,attr:`variant`,type:`'default' | 'info' | 'warning' | 'danger' | 'success'`,defaultValue:`'default'`,description:`EDS v2 surface and border palette.`},{prop:`elevation`,attr:`elevation`,type:`'none' | 'raised' | 'overlay'`,defaultValue:`'none'`,description:`Surface shadow elevation level.`},{prop:`padding`,attr:`padding`,type:`'none' | 'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Internal inset padding scale.`},{prop:`interactive / clickable`,attr:`interactive / clickable`,type:`boolean`,defaultValue:`false`,description:`Enable hover border highlight, focus ring, and Enter/Space activation.`},{prop:`heading / subheading`,attr:`heading / subheading`,type:`string`,description:`Built-in header title and subtitle when slot="header" is omitted.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, originalEvent }`,description:`Fired when an interactive card is clicked or activated via keyboard.`}],slots:[{slot:`media`,description:`Full-bleed top media region (Card.Media).`},{slot:`header`,description:`Header row (Card.Header / Card.HeaderTitle).`},{slot:`default`,description:`Body content (Card.Content).`},{slot:`actions`,description:`Footer actions row (Card.Actions).`}]}},{slug:`badge-chip`,title:`Badge & Chip`,category:`Display & Feedback`,description:`Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.`,tags:[`fwc-badge`,`fwc-chip`],webSubpath:`@equinor/fusion-components-web/badge`,reactSubpath:`@equinor/fusion-components-react/badge`,a2uiComponent:`Badge`,api:{props:[{prop:`tone`,attr:`tone`,type:`'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic tone for pill-mode <fwc-badge>.`},{prop:`emphasis`,attr:`emphasis`,type:`'subtle' | 'strong'`,defaultValue:`'subtle'`,description:`Muted surface vs solid emphasis pill.`},{prop:`circular`,attr:`circular`,type:`boolean`,defaultValue:`false`,description:`Enable circular overlay mode for anchoring to avatars/icons.`},{prop:`variant`,attr:`variant`,type:`'filled' | 'outlined'`,defaultValue:`'filled'`,description:`Surface variant on <fwc-chip>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 color palette on Chip and circular Badge.`},{prop:`removable`,attr:`removable`,type:`boolean`,defaultValue:`false`,description:`Show close button on <fwc-chip>.`}],events:[{event:`fusion-remove`,reactProp:`onFusionRemove`,payload:`{ value: string }`,description:`Fired when a removable chip close button is clicked.`}]}},{slug:`avatar`,title:`Avatar & Picture`,category:`Display & Feedback`,description:`Identity avatars with initials, photos, borders, and corner badge slots alongside responsive picture frames.`,tags:[`fwc-avatar`,`fwc-picture`],webSubpath:`@equinor/fusion-components-web/avatar`,reactSubpath:`@equinor/fusion-components-react/avatar`,api:{props:[{prop:`value`,attr:`value`,type:`string`,description:`Initials or character shown when no image src is provided.`},{prop:`src`,attr:`src`,type:`string`,description:`Image URL for Avatar or Picture.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`Solid fill or ring border color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Avatar diameter scale.`},{prop:`border`,attr:`border`,type:`boolean`,defaultValue:`false`,description:`Render colored ring border around canvas interior.`}],slots:[{slot:`badge`,description:`Anchor a circular <fwc-badge slot="badge"> around the avatar perimeter.`}]}},{slug:`progress`,title:`Progress & Skeleton`,category:`Display & Feedback`,description:`Circular, pulsing dots, and Equinor star progress indicators plus animated skeleton loading placeholders.`,tags:[`fwc-circular-progress`,`fwc-dots-progress`,`fwc-star-progress`,`fwc-skeleton`],webSubpath:`@equinor/fusion-components-web/progress-indicator`,reactSubpath:`@equinor/fusion-components-react/progress-indicator`,api:{props:[{prop:`color`,attr:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 step-9 indicator color (Star defaults to Equinor Energy Red).`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large' | number`,defaultValue:`'medium'`,description:`Named scale or pixel size on StarProgress.`},{prop:`variant`,attr:`variant`,type:`'text' | 'circle' | 'rectangle' | 'square'`,description:`Geometry shape on <fwc-skeleton>.`},{prop:`inactive`,attr:`inactive`,type:`boolean`,defaultValue:`false`,description:`Pause shimmer animation on <fwc-skeleton>.`}],tokens:[{token:`--fwc-skeleton-fill-color`,defaultValue:`var(--eds-color-bg-disabled)`,description:`Custom skeleton fill background.`},{token:`--fwc-star-progress-color`,defaultValue:`#ff1243`,description:`Override Equinor Energy Red star fill.`}]}},{slug:`utilities`,title:`Divider, Ripple & Intersection`,category:`Display & Feedback`,description:`Horizontal and vertical dividers, lightweight CSS interaction ripples, and viewport intersection observers.`,tags:[`fwc-divider`,`fwc-ripple`,`fwc-intersection`],webSubpath:`@equinor/fusion-components-web/divider`,reactSubpath:`@equinor/fusion-components-react/divider`,a2uiComponent:`Divider`,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Divider axis.`},{prop:`spacing`,attr:`spacing`,type:`'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Margin around the divider rule.`},{prop:`variant`,attr:`variant`,type:`'full' | 'list' | 'inset'`,defaultValue:`'full'`,description:`Inset rule style.`},{prop:`primary`,attr:`primary`,type:`boolean`,defaultValue:`false`,description:`Accent tint on <fwc-ripple>.`}]}},{slug:`list`,title:`List & List Items`,category:`Overlays & Lists`,description:`Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.`,tags:[`fwc-list`,`fwc-list-item`,`fwc-check-list-item`,`fwc-radio-list-item`],webSubpath:`@equinor/fusion-components-web/list`,reactSubpath:`@equinor/fusion-components-react/list`,stretchStage:!0,api:{props:[{prop:`activatable`,attr:`activatable`,type:`boolean`,defaultValue:`false`,description:`Highlight active selected row.`},{prop:`multi`,attr:`multi`,type:`boolean`,defaultValue:`false`,description:`Allow selecting multiple rows simultaneously.`},{prop:`twoline`,attr:`twoline`,type:`boolean`,defaultValue:`false`,description:`Enable secondary text line slot on list items.`},{prop:`hasMeta`,attr:`has-meta`,type:`boolean`,defaultValue:`false`,description:`Render trailing metadata slot.`}],events:[{event:`selected`,reactProp:`onSelected`,payload:`{ index, diff }`,description:`Fired when list selection updates.`}],slots:[{slot:`graphic`,description:`Leading icon or avatar.`},{slot:`secondary`,description:`Second line text when twoline is enabled.`},{slot:`meta`,description:`Trailing metadata or icon when has-meta is enabled.`}]}},{slug:`overlays`,title:`Popover & Menu`,category:`Overlays & Lists`,description:`Floating UI anchored popovers and dropdown menus with automatic flip/shift collision handling and zero Popper.js.`,tags:[`fwc-popover`,`fwc-menu`],webSubpath:`@equinor/fusion-components-web/popover`,reactSubpath:`@equinor/fusion-components-react/popover`,tallStage:!0,api:{props:[{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right' | 'bottom-start'`,defaultValue:`'bottom'`,description:`Floating UI anchor placement.`},{prop:`show`,attr:`show`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-popover>.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-menu>.`},{prop:`fullwidth`,attr:`fullwidth`,type:`boolean`,defaultValue:`false`,description:`Stretch menu surface width to match container.`}],slots:[{slot:`default`,description:`Trigger element on <fwc-popover>; list items on <fwc-menu>.`},{slot:`popover`,description:`Floating popover content (hidden cleanly until opened).`}]}},{slug:`dialog`,title:`Dialog`,category:`Overlays & Lists`,description:`Native HTML <dialog> modal with comfortable responsive sizing (sm/md/lg/full), Escape & backdrop dismissal, EDS v2 Light/Dark tokens, and compound React helpers.`,tags:[`fwc-dialog`],webSubpath:`@equinor/fusion-components-web/dialog`,reactSubpath:`@equinor/fusion-components-react/dialog`,api:{props:[{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controls whether the modal dialog is open.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,defaultValue:`'md'`,description:`Responsive width preset (sm: 420px, md: 560px, lg: 780px, full: calc(100vw - 3rem)).`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via backdrop click and Escape key.`},{prop:`closable / showClose`,attr:`closable / show-close`,type:`boolean`,defaultValue:`true`,description:`Renders the built-in top-right close icon button.`},{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`undefined`,description:`Heading text shown when slot="header" is not provided.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted whenever the dialog closes.`},{event:`cancel`,reactProp:`onCancel`,payload:`void`,description:`Cancelable event dispatched before Escape dismissal.`}],slots:[{slot:`header`,description:`Custom header content (or Dialog.Header / Dialog.Title).`},{slot:`(default)`,description:`Scrollable main dialog body content.`},{slot:`actions`,description:`Right-aligned footer action buttons (Dialog.Actions).`}],tokens:[{token:`--fwc-dialog-width`,defaultValue:`min(560px, calc(100vw - 2rem))`,description:`Override dialog panel width.`},{token:`--fwc-dialog-max-width`,defaultValue:`calc(100vw - 2rem)`,description:`Maximum dialog panel width.`},{token:`--fwc-dialog-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Native ::backdrop scrim color.`}]}},{slug:`side-sheet`,title:`SideSheet`,category:`Overlays & Lists`,description:`Slide-over right-anchored panel ported from @equinor/fusion-react-side-sheet with native Pointer Events drag resizing, fullscreen toggle, portal header offset, and full EDS v2 Light/Dark support.`,tags:[`fwc-side-sheet`],webSubpath:`@equinor/fusion-components-web/side-sheet`,reactSubpath:`@equinor/fusion-components-react/side-sheet`,api:{props:[{prop:`open / isOpen`,attr:`open / is-open`,type:`boolean`,defaultValue:`false`,description:`Controls visibility of the side sheet.`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via scrim click and Escape key.`},{prop:`modal`,attr:`modal`,type:`boolean`,defaultValue:`true`,description:`Renders backdrop scrim behind the side sheet when true.`},{prop:`minWidth`,attr:`min-width`,type:`number`,defaultValue:`480`,description:`Minimum panel width in pixels.`},{prop:`width / maxWidth`,attr:`width / max-width`,type:`number`,defaultValue:`minWidth / viewport`,description:`Optional initial width and upper resize bound in pixels.`},{prop:`enableFullscreen`,attr:`enable-fullscreen`,type:`boolean`,defaultValue:`false`,description:`Shows the built-in fullscreen toggle button in the header.`},{prop:`animated (React: animate)`,attr:`animate`,type:`boolean`,defaultValue:`true`,description:`Enables slide-in and scrim fade animations.`},{prop:`heading / subHeading / indicatorColor`,attr:`heading / sub-heading / indicator-color`,type:`string`,defaultValue:`undefined`,description:`Convenience header title, subtitle, and indicator accent bar color.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted when the side sheet closes.`},{event:`resize / fusion-resize`,reactProp:`onResize / onFusionResize`,payload:`{ width: number }`,description:`Emitted when left-edge pointer or keyboard resizing completes.`}],slots:[{slot:`indicator`,description:`Vertical colored accent bar (SideSheet.Indicator).`},{slot:`title`,description:`Header title (SideSheet.Title).`},{slot:`subtitle`,description:`Header subtitle (SideSheet.SubTitle).`},{slot:`actions`,description:`Header actions left of fullscreen/close (SideSheet.Actions).`},{slot:`(default)`,description:`Scrollable content body (SideSheet.Content).`}],tokens:[{token:`--fwc-side-sheet-top`,defaultValue:`var(--header-height, 0px)`,description:`Top offset below a Fusion Portal header.`},{token:`--fwc-side-sheet-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Backdrop scrim color in modal mode.`}]}},{slug:`layout-page`,title:`Layout & Page`,category:`Fusion Domain`,description:`Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.`,tags:[`fwc-layout`,`fwc-page`,`fwc-page-header`],webSubpath:`@equinor/fusion-components-web/layout`,reactSubpath:`@equinor/fusion-components-react/layout`,stretchStage:!0,api:{props:[{prop:`sidebar`,attr:`sidebar`,type:`boolean`,defaultValue:`false`,description:`Show the left sidebar column on <fwc-layout>.`},{prop:`title`,attr:`title`,type:`string`,description:`Primary page title on <fwc-page-header>.`},{prop:`subtitle`,attr:`subtitle`,type:`string`,description:`Secondary description on <fwc-page-header>.`}],slots:[{slot:`sidebar / content`,description:`Named layout regions on <fwc-layout>.`},{slot:`header / main / footer`,description:`Named page regions on <fwc-page>.`}]}},{slug:`dates`,title:`Date & DateRange`,category:`Fusion Domain`,description:`Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.`,tags:[`fwc-datetime`,`fwc-daterange`],webSubpath:`@equinor/fusion-components-web/date`,reactSubpath:`@equinor/fusion-components-react/date`,api:{props:[{prop:`date`,attr:`date`,type:`string | Date`,description:`ISO timestamp or Date rendered by <fwc-datetime>.`},{prop:`from / to`,attr:`from / to`,type:`string | Date`,description:`Start and end timestamps for <fwc-daterange>.`},{prop:`variant`,attr:`variant`,type:`'default' | 'distance' | 'relative'`,defaultValue:`'default'`,description:`Range formatting mode.`},{prop:`format`,attr:`format`,type:`string`,description:`Custom display format pattern.`}]}}].map(e=>[e.slug,e])),zi=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#206f77"/><stop offset="100%" stop-color="#243746"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="380" cy="70" r="32" fill="#ff1243" opacity="0.9"/><path d="M0 190 Q120 135 240 175 T480 155 L480 240 L0 240 Z" fill="#12212c" opacity="0.75"/></svg>`);function Q({label:e,checked:t,onChange:n}){return(0,x.jsxs)(`div`,{className:`doc-knob doc-knob--row`,children:[(0,x.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,x.jsx)(`button`,{type:`button`,role:`switch`,className:`doc-toggle`,"aria-label":e,"aria-checked":t,onClick:()=>n(!t)})]})}function $({label:e,value:t,options:n,onChange:r}){return(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,x.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":e,children:n.map(e=>(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":t===e,onClick:()=>r(e),children:e},e))})]})}function Bi({slug:e}){let t=Ri.get(e),[n,r]=(0,v.useState)(`grid`),[i,a]=(0,v.useState)(`inherit`),[o,s]=(0,v.useState)(`props`),[c,l]=(0,v.useState)(``),[ee,u]=(0,v.useState)(!1),[te,fe]=(0,v.useState)([]),[pe,me]=(0,v.useState)(``),[he,ge]=(0,v.useState)(``),[_e,ve]=(0,v.useState)(``),[ye,be]=(0,v.useState)(``),[xe,Se]=(0,v.useState)(``),[Ce,we]=(0,v.useState)(``),[Te,Ee]=(0,v.useState)(``),[De,Oe]=(0,v.useState)(`Deploy release`),[d,ke]=(0,v.useState)(`contained`),[f,Ae]=(0,v.useState)(`primary`),[je,p]=(0,v.useState)(`md`),[Me,Ne]=(0,v.useState)(!1),[Pe,Fe]=(0,v.useState)(!1),[Ie,Le]=(0,v.useState)(!0),[Re,ze]=(0,v.useState)(!1),[Be,Ve]=(0,v.useState)(`primary`),[m,He]=(0,v.useState)(`medium`),[Ue,We]=(0,v.useState)(!1),[Ge,Ke]=(0,v.useState)(!1),[qe,Je]=(0,v.useState)(!0),[Ye,Xe]=(0,v.useState)(!0),[Qe,h]=(0,v.useState)(!1),[$e,et]=(0,v.useState)(!0),[g,at]=(0,v.useState)(`north`),[_,ot]=(0,v.useState)(!1),[y,ct]=(0,v.useState)(`Facility name`),[lt,ut]=(0,v.useState)(`Johan Sverdrup`),[b,dt]=(0,v.useState)(!1),[ft,pt]=(0,v.useState)(!1),[mt,S]=(0,v.useState)(!0),[gt,_t]=(0,v.useState)(`EDS v2 tokenized field with live counter.`),[vt,yt]=(0,v.useState)(3),[bt,xt]=(0,v.useState)(!1),[St,Ct]=(0,v.useState)(!1),[wt,Tt]=(0,v.useState)(`search`),Dt=(0,v.useMemo)(()=>Li(),[]),[Ot,kt]=(0,v.useState)(`h3`),[At,jt]=(0,v.useState)(`default`),[C,w]=(0,v.useState)(!1),[Mt,T]=(0,v.useState)(!1),[Nt,Pt]=(0,v.useState)(!1),[Ft,It]=(0,v.useState)(`Johan Sverdrup Phase 2 Operations`),[E,Lt]=(0,v.useState)(`info`),[Rt,zt]=(0,v.useState)(!0),[Bt,Vt]=(0,v.useState)(`Telemetry pipeline synced 14 assets with zero warnings.`),[Ht,Ut]=(0,v.useState)(`default`),[Wt,Gt]=(0,v.useState)(`raised`),[Kt,qt]=(0,v.useState)(`md`),[Jt,Yt]=(0,v.useState)(!0),[Xt,Zt]=(0,v.useState)(`Johan Sverdrup`),[Qt,$t]=(0,v.useState)(`North Sea · Production Active`),[D,en]=(0,v.useState)(`success`),[tn,nn]=(0,v.useState)(`subtle`),[O,rn]=(0,v.useState)(`md`),[k,an]=(0,v.useState)(`Operational`),[on,sn]=(0,v.useState)(`filled`),[cn,A]=(0,v.useState)(`primary`),[ln,un]=(0,v.useState)(`medium`),[dn,fn]=(0,v.useState)(!0),[pn,j]=(0,v.useState)(`OR`),[M,N]=(0,v.useState)(`primary`),[mn,hn]=(0,v.useState)(`medium`),[gn,P]=(0,v.useState)(!1),[_n,vn]=(0,v.useState)(!0),[yn,bn]=(0,v.useState)(`primary`),[xn,Sn]=(0,v.useState)(`medium`),[Cn,wn]=(0,v.useState)(!1),[Tn,En]=(0,v.useState)(`horizontal`),[Dn,On]=(0,v.useState)(`medium`),[kn,An]=(0,v.useState)(!1),[jn,Mn]=(0,v.useState)(!0),[Nn,Pn]=(0,v.useState)(!1),[Fn,In]=(0,v.useState)(`bottom-start`),[Ln,Rn]=(0,v.useState)(!1),[zn,Bn]=(0,v.useState)(null),[Vn,F]=(0,v.useState)(!1),[Hn,Un]=(0,v.useState)(`md`),[Wn,Gn]=(0,v.useState)(!0),[I,Kn]=(0,v.useState)(!0),[qn,L]=(0,v.useState)(!1),[Jn,R]=(0,v.useState)(!0),[Yn,Xn]=(0,v.useState)(!0),[z,Zn]=(0,v.useState)(!0),[B,er]=(0,v.useState)(!0),[tr,V]=(0,v.useState)(480),[nr,rr]=(0,v.useState)(`#007079`),[ir,ar]=(0,v.useState)(null),[or,sr]=(0,v.useState)(!0),[cr,H]=(0,v.useState)(`datetime`),U=(0,v.useCallback)((e,t)=>{let n=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),r=t===void 0?void 0:JSON.stringify(t);fe(t=>[{id:Date.now()+Math.random(),time:n,name:e,detail:r},...t].slice(0,20))},[]),W=()=>{me(``),ge(``),ve(``),be(``),Se(``),we(``),Ee(``)},dr=()=>{Oe(`Deploy release`),ke(`contained`),Ae(`primary`),p(`md`),Ne(!1),Fe(!1),Le(!0),ze(!1),Ve(`primary`),He(`medium`),We(!1),Ke(!1),Je(!0),Xe(!0),h(!1),et(!0),at(`north`),ot(!1),dt(!1),pt(!1),S(!0),xt(!1),Ct(!1),kt(`h3`),jt(`default`),w(!1),T(!1),Pt(!1),It(`Johan Sverdrup Phase 2 Operations`),Lt(`info`),zt(!0),Vt(`Telemetry pipeline synced 14 assets with zero warnings.`),Ut(`default`),Gt(`raised`),qt(`md`),Yt(!0),Zt(`Johan Sverdrup`),$t(`North Sea · Production Active`),en(`success`),nn(`subtle`),rn(`md`),sn(`filled`),A(`primary`),un(`medium`),fn(!0),N(`primary`),hn(`medium`),P(!1),vn(!0),bn(`primary`),Sn(`medium`),wn(!1),En(`horizontal`),On(`medium`),An(!1),Mn(!0),Pn(!1),In(`bottom-start`),Rn(!1),sr(!0),H(`datetime`)},mr=()=>{l(``),r(`grid`),a(`inherit`),W(),dr(),typeof window<`u`&&window.location.search&&window.history.replaceState(null,``,window.location.pathname)},[hr,gr]=(0,v.useState)(!1);(0,v.useEffect)(()=>{if(typeof window>`u`)return;let t=new URLSearchParams(window.location.search),n=t.get(`theme`);(n===`light`||n===`dark`||n===`inherit`)&&a(n);let i=t.get(`bg`);if((i===`surface`||i===`canvas`||i===`grid`)&&r(i),e===`button`){let e=t.get(`variant`);(e===`contained`||e===`outlined`||e===`ghost`)&&ke(e);let n=t.get(`color`);(n===`primary`||n===`secondary`||n===`danger`)&&Ae(n);let r=t.get(`size`);(r===`sm`||r===`md`||r===`lg`)&&p(r),t.get(`dense`)===`1`&&Ne(!0),t.get(`disabled`)===`1`&&Fe(!0)}else if(e===`icon-button`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&Ve(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&He(n),t.get(`rounded`)===`1`&&We(!0),t.get(`disabled`)===`1`&&Ke(!0),t.get(`toggle`)===`0`&&Je(!1)}else if(e===`selection-controls`)t.get(`checked`)===`0`&&Xe(!1),t.get(`indeterminate`)===`1`&&h(!0),t.get(`switch`)===`0`&&et(!1),t.get(`disabled`)===`1`&&ot(!0);else if(e===`text-inputs`)t.get(`outlined`)===`1`&&dt(!0),t.get(`error`)===`1`&&pt(!0);else if(e===`select`)t.get(`outlined`)===`1`&&xt(!0),t.get(`disabled`)===`1`&&Ct(!0);else if(e===`badge-chip`){let e=t.get(`tone`);(e===`neutral`||e===`accent`||e===`info`||e===`success`||e===`warning`||e===`danger`)&&en(e);let n=t.get(`emphasis`);(n===`subtle`||n===`strong`)&&nn(n);let r=t.get(`chipVariant`);(r===`filled`||r===`outlined`)&&sn(r)}else if(e===`avatar`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&N(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`)&&hn(n),t.get(`border`)===`1`&&P(!0),t.get(`badge`)===`0`&&vn(!1)}else if(e===`progress`){let e=t.get(`color`);(e===`primary`||e===`neutral`||e===`success`||e===`warning`||e===`danger`)&&bn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Sn(n),t.get(`inactive`)===`1`&&wn(!0)}else if(e===`overlays`){let e=t.get(`placement`);(e===`top`||e===`bottom`||e===`left`||e===`right`||e===`bottom-start`||e===`bottom-end`||e===`top-start`||e===`top-end`)&&In(e),t.get(`popover`)===`1`&&Pn(!0),t.get(`menu`)===`1`&&Rn(!0)}else if(e===`dates`){let e=t.get(`range`);(e===`datetime`||e===`distance`||e===`relative`)&&H(e)}gr(!0)},[e]),(0,v.useEffect)(()=>{if(!hr||typeof window>`u`)return;let t=new URLSearchParams;i!==`inherit`&&t.set(`theme`,i),n!==`grid`&&t.set(`bg`,n),e===`button`?(d!==`contained`&&t.set(`variant`,d),f!==`primary`&&t.set(`color`,f),je!==`md`&&t.set(`size`,je),Me&&t.set(`dense`,`1`),Pe&&t.set(`disabled`,`1`)):e===`icon-button`?(Be!==`primary`&&t.set(`color`,Be),m!==`medium`&&t.set(`size`,m),Ue&&t.set(`rounded`,`1`),Ge&&t.set(`disabled`,`1`),qe||t.set(`toggle`,`0`)):e===`selection-controls`?(Ye||t.set(`checked`,`0`),Qe&&t.set(`indeterminate`,`1`),$e||t.set(`switch`,`0`),_&&t.set(`disabled`,`1`)):e===`text-inputs`?(b&&t.set(`outlined`,`1`),ft&&t.set(`error`,`1`)):e===`select`?(bt&&t.set(`outlined`,`1`),St&&t.set(`disabled`,`1`)):e===`badge-chip`?(D!==`success`&&t.set(`tone`,D),tn!==`subtle`&&t.set(`emphasis`,tn),on!==`filled`&&t.set(`chipVariant`,on)):e===`avatar`?(M!==`primary`&&t.set(`color`,M),mn!==`medium`&&t.set(`size`,mn),gn&&t.set(`border`,`1`),_n||t.set(`badge`,`0`)):e===`progress`?(yn!==`primary`&&t.set(`color`,yn),xn!==`medium`&&t.set(`size`,xn),Cn&&t.set(`inactive`,`1`)):e===`overlays`?(Fn!==`bottom-start`&&t.set(`placement`,Fn),Nn&&t.set(`popover`,`1`),Ln&&t.set(`menu`,`1`)):e===`dates`&&cr!==`datetime`&&t.set(`range`,cr);let r=t.toString(),a=r?`${window.location.pathname}?${r}`:window.location.pathname;a!==`${window.location.pathname}${window.location.search}`&&window.history.replaceState(null,``,a)},[hr,e,i,n,d,f,je,Me,Pe,Be,m,Ue,Ge,qe,Ye,Qe,$e,_,b,ft,bt,St,D,tn,on,M,mn,gn,_n,yn,xn,Cn,Fn,Nn,Ln,cr]);let _r=(()=>{switch(e){case`button`:return[{id:`primary`,label:`Primary CTA`,apply:()=>{ke(`contained`),Ae(`primary`),p(`md`),Ne(!1),Fe(!1),Le(!0)}},{id:`danger`,label:`Danger + Icon`,apply:()=>{ke(`contained`),Ae(`danger`),p(`md`),Ne(!1),Fe(!1),Le(!0)}},{id:`outlined`,label:`Outlined Secondary`,apply:()=>{ke(`outlined`),Ae(`secondary`),Ne(!1),Fe(!1)}},{id:`dense`,label:`Dense Toolbar`,apply:()=>{ke(`ghost`),Ae(`primary`),p(`sm`),Ne(!0),Fe(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>{ke(`contained`),Fe(!0)}}];case`icon-button`:return[{id:`primary`,label:`Primary Action`,apply:()=>{Ve(`primary`),He(`medium`),We(!1),Ke(!1),Je(!0)}},{id:`danger-round`,label:`Danger Rounded`,apply:()=>{Ve(`danger`),We(!0),Ke(!1)}},{id:`toggle-off`,label:`Toggle Off`,apply:()=>{Je(!1),Ke(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>Ke(!0)}];case`selection-controls`:return[{id:`active`,label:`All Active`,apply:()=>{Xe(!0),h(!1),et(!0),ot(!1)}},{id:`indeterminate`,label:`Indeterminate`,apply:()=>{h(!0),ot(!1)}},{id:`disabled`,label:`Disabled Group`,apply:()=>ot(!0)}];case`text-inputs`:return[{id:`filled`,label:`Default Filled`,apply:()=>{dt(!1),pt(!1),S(!0)}},{id:`outlined`,label:`Outlined + Counter`,apply:()=>{dt(!0),pt(!1),S(!0)}},{id:`error`,label:`Error State`,apply:()=>{pt(!0)}}];case`select`:return[{id:`std`,label:`Standard`,apply:()=>{xt(!1),Ct(!1),Tt(`search`)}},{id:`outlined`,label:`Outlined + List Icon`,apply:()=>{xt(!0),Ct(!1),Tt(`list`)}},{id:`disabled`,label:`Disabled`,apply:()=>Ct(!0)}];case`typography`:return[{id:`heading`,label:`Section Heading`,apply:()=>{kt(`h3`),jt(`default`),w(!1),T(!1),Pt(!1)}},{id:`accent-overline`,label:`Accent Overline`,apply:()=>{kt(`overline`),jt(`accent`),w(!1),T(!1),Pt(!1)}},{id:`danger-caption`,label:`Danger Caption`,apply:()=>{kt(`caption`),jt(`danger`),w(!1),T(!1),Pt(!1)}}];case`banner`:return[{id:`info`,label:`Info Notice`,apply:()=>{Lt(`info`),zt(!0)}},{id:`warning`,label:`Warning Alert`,apply:()=>{Lt(`warning`),zt(!0)}},{id:`danger`,label:`Danger Alert`,apply:()=>{Lt(`danger`),zt(!0)}},{id:`success`,label:`Success Confirmation`,apply:()=>{Lt(`success`),zt(!1)}}];case`card`:return[{id:`raised`,label:`Raised Interactive`,apply:()=>{Ut(`default`),Gt(`raised`),qt(`md`),Yt(!0)}},{id:`info`,label:`Info Surface`,apply:()=>{Ut(`info`),Gt(`none`),qt(`md`),Yt(!1)}},{id:`overlay`,label:`Overlay Large`,apply:()=>{Ut(`default`),Gt(`overlay`),qt(`lg`),Yt(!0)}}];case`badge-chip`:return[{id:`operational`,label:`Operational`,apply:()=>{en(`success`),nn(`subtle`),an(`Operational`),sn(`filled`),A(`primary`)}},{id:`warning`,label:`Warning Strong`,apply:()=>{en(`warning`),nn(`strong`),an(`Degraded`),sn(`filled`),A(`warning`)}},{id:`danger`,label:`Danger Alert`,apply:()=>{en(`danger`),nn(`strong`),an(`Incident`),sn(`outlined`),A(`danger`)}}];case`avatar`:return[{id:`badge`,label:`With Status Badge`,apply:()=>{N(`primary`),hn(`medium`),P(!1),vn(!0)}},{id:`bordered`,label:`Bordered Large`,apply:()=>{N(`primary`),hn(`large`),P(!0),vn(!0)}},{id:`danger`,label:`Danger Accent`,apply:()=>{N(`danger`),P(!1)}}];case`progress`:return[{id:`primary`,label:`Primary Loaders`,apply:()=>{bn(`primary`),Sn(`medium`),wn(!1)}},{id:`large`,label:`Large Scale`,apply:()=>{bn(`primary`),Sn(`large`),wn(!1)}},{id:`paused`,label:`Paused Skeletons`,apply:()=>wn(!0)}];case`overlays`:return[{id:`pop-bottom`,label:`Open Popover (Bottom)`,apply:()=>{In(`bottom-start`),Pn(!0),Rn(!1)}},{id:`pop-top`,label:`Popover (Top)`,apply:()=>{In(`top`),Pn(!0),Rn(!1)}},{id:`menu`,label:`Open Menu`,apply:()=>{Pn(!1),Rn(!0)}}];case`dialog`:return[{id:`dlg-md`,label:`Medium (560px)`,apply:()=>{Un(`md`),Gn(!0),Kn(!0),F(!0)}},{id:`dlg-lg`,label:`Large Form (780px)`,apply:()=>{Un(`lg`),Gn(!0),Kn(!0),F(!0)}},{id:`dlg-blocking`,label:`Non-dismissible`,apply:()=>{Un(`sm`),Gn(!1),Kn(!1),F(!0)}}];case`side-sheet`:return[{id:`ss-default`,label:`Default (480px + Fullscreen)`,apply:()=>{V(480),Xn(!0),R(!0),Zn(!0),rr(`#007079`),L(!0)}},{id:`ss-wide`,label:`Wide Inspector (640px)`,apply:()=>{V(640),Xn(!0),Zn(!0),rr(`#243746`),L(!0)}},{id:`ss-nonblocking`,label:`Non-blocking Docked`,apply:()=>{V(420),Xn(!1),R(!0),rr(`#eb0000`),L(!0)}}];case`dates`:return[{id:`dt`,label:`DateTime`,apply:()=>H(`datetime`)},{id:`dist`,label:`Distance`,apply:()=>H(`distance`)},{id:`rel`,label:`Relative`,apply:()=>H(`relative`)}];default:return[]}})(),G={};pe&&(G[`--eds-color-bg-accent-fill-emphasis-default`]=pe),he&&(G[`--eds-spacing-border-radius-rounded`]=he),_e&&(G[`--fwc-star-progress-color`]=_e),ye&&(G[`--fwc-skeleton-fill-color`]=ye),xe&&(G[`--fwc-avatar-size`]=xe),Ce&&(G[`--fwc-checkbox-size`]=Ce),Te&&(G[`--fwc-chip-size`]=Te);let yr=Object.keys(G).length>0;if(!t)return null;let br=(()=>{switch(e){case`button`:{let e=[`variant="${d}"`,`color="${f}"`,je===`md`?``:`size="${je}"`,Me?`dense`:``,Ie?`icon="notifications"`:``,Ie&&Re?`trailing-icon`:``,Pe?`disabled`:``].filter(Boolean).join(` `);return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/button';\n\n<fwc-button ${e}>${De}</fwc-button>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Button } from '@equinor/fusion-components-react/button';\n\n<Button\n  variant="${d}"\n  color="${f}"\n  size="${je}"${Me?`
  dense`:``}${Ie?`
  icon="notifications"`:``}${Ie&&Re?`
  trailingIcon`:``}${Pe?`
  disabled`:``}\n  onFusionClick={(e) => console.log(e.detail)}\n>\n  ${De}\n</Button>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<!-- Option A: One-script autoloader + scoped <fwc-theme> -->\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n<!-- Option B: One-by-one code-split entries (shared Lit chunk) -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script> -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"><\/script> -->\n\n<fwc-theme color-scheme="light">\n  <fwc-button ${e}>${De}</fwc-button>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`cta_btn`,component:`Button`,variant:d===`ghost`?`ghost`:f===`danger`?`danger`:f===`secondary`?`secondary`:`primary`,size:je,child:`cta_label`,action:{event:{name:`deploy_release`}}},null,2)}]}case`icon-button`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/icon-button';\n\n<fwc-icon-button icon="notifications" color="${Be}" size="${m}"${Ue?` rounded`:``}${Ge?` disabled`:``}></fwc-icon-button>\n<fwc-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${m}"${Ue?` rounded`:``}${qe?` on`:``}></fwc-icon-button-toggle>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { IconButton, IconButtonToggle } from '@equinor/fusion-components-react/icon-button';\n\n<IconButton icon="notifications" color="${Be}" size="${m}"${Ue?` rounded`:``}${Ge?` disabled`:``} />\n<IconButtonToggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="${m}"${Ue?` rounded`:``}${qe?` on`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon-button.js"><\/script>\n\n<fwc-theme>\n  <fwc-icon-button icon="notifications" color="${Be}" size="${m}"></fwc-icon-button>\n</fwc-theme>`}];case`selection-controls`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fwc-checkbox${Ye?` checked`:``}${Qe?` indeterminate`:``}${_?` disabled`:``}></fwc-checkbox>\n<fwc-switch${$e?` selected`:``}${_?` disabled`:``}></fwc-switch>\n<fwc-radio name="basin" value="north"${g===`north`?` checked`:``}></fwc-radio>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${Ye}} indeterminate={${Qe}} disabled={${_}} />\n<Switch selected={${$e}} disabled={${_}} />\n<Radio name="basin" value="north" checked={${g===`north`}} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-checkbox${Ye?` checked`:``}></fwc-checkbox>\n  <fwc-switch${$e?` selected`:``}></fwc-switch>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`confirm`,component:`CheckBox`,label:`Enable strict EDS v2 tokens`,value:{"@path":`/enabled`}},null,2)}];case`text-inputs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fwc-textinput label="${y}" value="${lt}"${b?` outlined`:``}${ft?` error-message="Required field"`:``}${mt?` char-counter max-length="40"`:``}></fwc-textinput>\n<fwc-textarea label="Notes" rows="${vt}"${b?` outlined`:``}></fwc-textarea>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${y}"\n  value="${lt}"${b?`
  outlined`:``}${ft?`
  errorMessage="Required field"`:``}${mt?`
  charCounter
  maxLength={40}`:``}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/textinput.js"><\/script>\n\n<fwc-theme>\n  <fwc-textinput label="${y}" value="${lt}"${b?` outlined`:``}></fwc-textinput>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`facility`,component:`TextField`,label:y,variant:`shortText`,value:{"@path":`/facility`}},null,2)}];case`select`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-select label="Environment"${bt?` outlined`:``}${St?` disabled`:``}>\n  <fwc-list-item value="prod" selected>Production</fwc-list-item>\n  <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  <fwc-list-item value="ci">Continuous Integration</fwc-list-item>\n</fwc-select>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Select, ListItem } from '@equinor/fusion-components-react';\n\n<Select label="Environment"${bt?` outlined`:``}${St?` disabled`:``}>\n  <ListItem value="prod" selected>Production</ListItem>\n  <ListItem value="qa">Quality Assurance</ListItem>\n</Select>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/select.js"><\/script>\n\n<fwc-theme>\n  <fwc-select label="Environment"${bt?` outlined`:``}${St?` disabled`:``}>\n    <fwc-list-item value="prod" selected>Production</fwc-list-item>\n    <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  </fwc-select>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`env_picker`,component:`ChoicePicker`,label:`Environment`,variant:`mutuallyExclusive`,value:{"@path":`/env`},options:[{label:`Production`,value:`prod`},{label:`QA`,value:`qa`}]},null,2)}];case`typography`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/typography';\n\n<fwc-typography variant="${Ot}"${At==="default"?``:` tone="${At}"`}${C?` bold`:``}${Mt?` italic`:``}${Nt?` no-wrap`:``}>${Ft}</fwc-typography>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Typography } from '@equinor/fusion-components-react/typography';\n\n<Typography variant="${Ot}"${At==="default"?``:` tone="${At}"`}${C?` bold`:``}${Mt?` italic`:``}${Nt?` noWrap`:``}>\n  ${Ft}\n</Typography>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/typography.js"><\/script>\n\n<fwc-theme>\n  <fwc-typography variant="${Ot}">${Ft}</fwc-typography>\n</fwc-theme>`}];case`banner`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/banner';\n\n<fwc-banner tone="${E}"${Rt?` dismissible`:``}>\n  ${Bt}\n  <fwc-button slot="actions" variant="outlined" size="sm">Inspect</fwc-button>\n</fwc-banner>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Banner } from '@equinor/fusion-components-react/banner';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Banner tone="${E}"${Rt?` dismissible onClose={(e) => console.log(e.detail)}`:``}>\n  <Banner.Message>${Bt}</Banner.Message>\n  <Banner.Actions>\n    <Button variant="outlined" size="sm">Inspect</Button>\n  </Banner.Actions>\n</Banner>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/banner.js"><\/script>\n\n<fwc-theme>\n  <fwc-banner tone="${E}"${Rt?` dismissible`:``}>${Bt}</fwc-banner>\n</fwc-theme>`}];case`card`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/card';\n\n<fwc-card variant="${Ht}" elevation="${Wt}" padding="${Kt}"${Jt?` interactive`:``} heading="${Xt}" subheading="${Qt}">\n  <p>Structured EDS v2 card surface with slots for media, header, body, and actions.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined" size="sm">Open</fwc-button>\n  </div>\n</fwc-card>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Card } from '@equinor/fusion-components-react/card';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Card variant="${Ht}" elevation="${Wt}" padding="${Kt}"${Jt?` interactive onFusionClick={(e) => console.log(e.detail)}`:``} heading="${Xt}" subheading="${Qt}">\n  <Card.Content>Structured EDS v2 card surface.</Card.Content>\n  <Card.Actions>\n    <Button variant="outlined" size="sm">Open</Button>\n  </Card.Actions>\n</Card>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/card.js"><\/script>\n\n<fwc-theme>\n  <fwc-card variant="${Ht}" elevation="${Wt}" heading="${Xt}">Card body</fwc-card>\n</fwc-theme>`}];case`badge-chip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fwc-badge tone="${D}" emphasis="${tn}" size="${O}">${k}</fwc-badge>\n<fwc-chip variant="${on}" color="${cn}" size="${ln}" value="North Sea"${dn?` removable`:``}></fwc-chip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Badge, Chip } from '@equinor/fusion-components-react';\n\n<Badge tone="${D}" emphasis="${tn}" size="${O}">${k}</Badge>\n<Chip variant="${on}" color="${cn}" size="${ln}" value="North Sea"${dn?` removable`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/chip.js"><\/script>\n\n<fwc-theme>\n  <fwc-badge tone="${D}" emphasis="${tn}">${k}</fwc-badge>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`status`,component:`Badge`,text:k,tone:D,emphasis:tn},null,2)}];case`overlays`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fwc-popover placement="${Fn}"${Nn?` show`:``}>\n  <fwc-button variant="outlined">Toggle popover</fwc-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fwc-popover>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Popover, Button } from '@equinor/fusion-components-react';\n\n<Popover placement="${Fn}" show={open}>\n  <Button variant="outlined" onFusionClick={() => setOpen(!open)}>Toggle popover</Button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</Popover>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/popover.js"><\/script>\n\n<fwc-theme>\n  <fwc-popover placement="${Fn}">\n    <fwc-button variant="outlined">Toggle popover</fwc-button>\n    <div slot="popover">Anchored via @floating-ui/dom</div>\n  </fwc-popover>\n</fwc-theme>`}];case`dialog`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/dialog';\nimport '@equinor/fusion-components-web/button';\n\n<fwc-dialog\n  size="${Hn}"${Vn?`
  open`:``}${Wn?``:`
  dismissible="false"`}${I?``:`
  closable="false"`}\n  heading="Publish delivery plan"\n>\n  <p>Confirm the changes before publishing to GitHub.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined">Cancel</fwc-button>\n    <fwc-button variant="contained">Publish</fwc-button>\n  </div>\n</fwc-dialog>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Dialog } from '@equinor/fusion-components-react/dialog';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Dialog\n  open={open}\n  size="${Hn}"\n  isDismissable={${Wn}}\n  closable={${I}}\n  onClose={() => setOpen(false)}\n>\n  <Dialog.Header>\n    <Dialog.Title>Publish delivery plan</Dialog.Title>\n  </Dialog.Header>\n  <Dialog.CustomContent>\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </Dialog.CustomContent>\n  <Dialog.Actions>\n    <Button variant="outlined" onFusionClick={() => setOpen(false)}>Cancel</Button>\n    <Button variant="contained" onFusionClick={() => setOpen(false)}>Publish</Button>\n  </Dialog.Actions>\n</Dialog>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-dialog open size="${Hn}" heading="Publish delivery plan">\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </fwc-dialog>\n</fwc-theme>`}];case`side-sheet`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/side-sheet';\n\n<fwc-side-sheet${qn?`
  open`:``}\n  min-width="${tr}"${Jn?``:`
  dismissible="false"`}${Yn?``:`
  modal="false"`}${z?`
  enable-fullscreen`:``}${B?``:`
  animate="false"`}\n  indicator-color="${nr}"\n  heading="Artifact Inspector"\n  sub-heading="Drag the left edge to resize"\n>\n  <p>Inspect details without leaving the main workspace.</p>\n</fwc-side-sheet>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SideSheet } from '@equinor/fusion-components-react/side-sheet';\n\n<SideSheet\n  isOpen={open}\n  isDismissable={${Jn}}\n  modal={${Yn}}\n  minWidth={${tr}}\n  enableFullscreen={${z}}\n  animate={${B}}\n  onClose={() => setOpen(false)}\n>\n  <SideSheet.Indicator color="${nr}" />\n  <SideSheet.Title title="Artifact Inspector" />\n  <SideSheet.SubTitle subTitle="Drag the left edge to resize" />\n  <SideSheet.Content>\n    <p>Inspect details without leaving the main workspace.</p>\n  </SideSheet.Content>\n</SideSheet>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-side-sheet open min-width="${tr}" enable-fullscreen heading="Artifact Inspector">\n    <p>Drag the left edge handle to resize.</p>\n  </fwc-side-sheet>\n</fwc-theme>`}];default:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '${t.webSubpath}';\n\n<${t.tags[0]}></${t.tags[0]}>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ... } from '${t.reactSubpath}';`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/${t.webSubpath.split(`/`).pop()}.js"><\/script>\n\n<fwc-theme>\n  <${t.tags[0]}></${t.tags[0]}>\n</fwc-theme>`}]}})(),xr=yr?br.map(e=>{let t=Object.entries(G);if(e.id===`html`||e.id===`bundle`){let n=`<style>\n  .demo-host {\n${t.map(([e,t])=>`    ${e}: ${t};`).join(`
`)}\n  }\n</style>\n\n`;return{...e,code:`${n}${e.code}`}}if(e.id===`react`){let n=`const tokenOverrides = {\n${t.map(([e,t])=>`  '${e}': '${t}',`).join(`
`)}\n} as React.CSSProperties;\n\n`;return{...e,code:`${n}${e.code}`}}return e}):br,Sr=()=>{switch(e){case`button`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`16px`},children:[(0,x.jsx)(re,{variant:d,color:f,size:je,dense:Me,disabled:Pe,icon:Ie?`notifications`:void 0,trailingIcon:Re,onFusionClick:e=>U(`fusion-click`,{variant:e.detail?.variant,color:f}),children:De}),(0,x.jsx)(ae,{href:`#api`,variant:d===`contained`||d===`outlined`||d===`ghost`?d:`outlined`,color:f,dense:Me,disabled:Pe,icon:Ie?`external_link`:void 0,trailingIcon:Re,label:`API docs link`})]});case`icon-button`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,x.jsx)(fr,{icon:`notifications`,color:Be,size:m,rounded:Ue,disabled:Ge,label:`Notifications`,onFusionClick:e=>U(`fusion-click`,e.detail)}),(0,x.jsx)(pr,{onIcon:`wifi`,offIcon:`wifi_off`,onColor:`success`,offColor:`danger`,size:m,rounded:Ue,disabled:Ge,on:qe,onChange:e=>{let t=e.detail;typeof t?.isOn==`boolean`&&(Je(t.isOn),U(`toggle-change`,t))}})]});case`selection-controls`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,x.jsx)(ne,{label:`Strict tokens`,children:(0,x.jsx)(le,{checked:Ye,indeterminate:Qe,disabled:_,onFusionChange:e=>{Xe(!!e.detail?.checked),h(!1),U(`checkbox:fusion-change`,e.detail)}})}),(0,x.jsx)(ne,{label:`Auto-deploy`,children:(0,x.jsx)(ue,{selected:$e,disabled:_,onFusionChange:e=>{et(!!e.detail?.selected),U(`switch:fusion-change`,e.detail)}})}),(0,x.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`12px`},children:[(0,x.jsx)(ne,{label:`North Sea`,children:(0,x.jsx)(qr,{name:`basin-demo`,value:`north`,checked:g===`north`,disabled:_,onFusionChange:()=>{at(`north`),U(`radio:fusion-change`,{value:`north`})}})}),(0,x.jsx)(ne,{label:`Barents`,children:(0,x.jsx)(qr,{name:`basin-demo`,value:`barents`,checked:g===`barents`,disabled:_,onFusionChange:()=>{at(`barents`),U(`radio:fusion-change`,{value:`barents`})}})})]})]});case`text-inputs`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`20px`,width:`100%`,maxWidth:`640px`},children:[(0,x.jsx)(Oi,{label:y,value:lt,icon:`search`,outlined:b,errorMessage:ft?`Field requires a valid facility code`:``,charCounter:mt,maxLength:40,helper:`Equinor asset identifier`,helperPersistent:!0,onFusionInput:e=>{ut(e.detail?.value??``),U(`textinput:fusion-input`,e.detail)}}),(0,x.jsx)(Di,{label:`Operational note`,value:gt,rows:vt,outlined:b,errorMessage:ft?`Description is required`:``,charCounter:mt,maxLength:140,onFusionInput:e=>{_t(e.detail?.value??``),U(`textarea:fusion-input`,e.detail)}})]});case`select`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:`24px`,width:`100%`,maxWidth:`680px`},children:[(0,x.jsxs)(fi,{label:`Target environment`,outlined:bt,disabled:St,onChange:e=>U(`select:change`,e.detail),children:[(0,x.jsx)(Tr,{value:`prod`,selected:!0,children:`Production`}),(0,x.jsx)(Tr,{value:`qa`,children:`Quality Assurance`}),(0,x.jsx)(Tr,{value:`ci`,children:`Continuous Integration`})]}),(0,x.jsx)(`div`,{style:{flex:`1 1 260px`,minWidth:`240px`},children:(0,x.jsx)(ui,{resolver:Dt,children:(0,x.jsx)(di,{label:`Search Fusion apps`,placeholder:`Type to search (e.g. fusion, portal)…`,leadingIcon:wt,disabled:St,onSelect:e=>U(`searchable-dropdown:select`,e.detail)})})})]});case`typography`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,width:`100%`,maxWidth:`560px`},children:[(0,x.jsx)(Ni,{variant:Ot,tone:At,bold:C,italic:Mt,noWrap:Nt,children:Ft}),(0,x.jsx)(Ni,{variant:`body_short`,tone:`subtle`,children:`EDS v2 semantic tokens adapt automatically between Light and Dark color schemes.`})]});case`banner`:return(0,x.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`},children:(0,x.jsxs)(ht,{tone:E,dismissible:Rt,onClose:e=>U(`banner:close`,e.detail),children:[(0,x.jsx)(ht.Message,{children:Bt}),(0,x.jsx)(ht.Actions,{children:(0,x.jsx)(re,{variant:`outlined`,size:`sm`,onFusionClick:()=>U(`banner:action`,{tone:E}),children:`Inspect`})})]})});case`card`:return(0,x.jsx)(`div`,{style:{width:`100%`,maxWidth:`420px`},children:(0,x.jsxs)(Et,{variant:Ht,elevation:Wt,padding:Kt,interactive:Jt,heading:Xt,subheading:Qt,onFusionClick:e=>U(`card:fusion-click`,{variant:e.detail?.variant}),children:[(0,x.jsx)(Et.Content,{children:(0,x.jsx)(Ni,{variant:`body_long`,tone:`subtle`,children:`Structured EDS v2 card container supporting semantic surfaces, elevation tokens, and keyboard-accessible interactions.`})}),(0,x.jsxs)(Et.Actions,{children:[(0,x.jsx)(re,{variant:`outlined`,size:`sm`,children:`Details`}),(0,x.jsx)(re,{variant:`ghost`,size:`sm`,children:`Share`})]})]})});case`badge-chip`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,x.jsx)(de,{tone:D,emphasis:tn,size:O,children:k}),(0,x.jsx)(se,{variant:on,color:cn,size:ln,value:`North Sea`,removable:dn,style:Te?{"--fwc-chip-size":Te}:void 0,onFusionRemove:e=>U(`chip:fusion-remove`,e.detail)}),(0,x.jsx)(`div`,{style:{position:`relative`,display:`inline-flex`},children:(0,x.jsx)(st,{value:`FC`,color:`primary`,size:`medium`,children:(0,x.jsx)(de,{slot:`badge`,circular:!0,color:`success`,icon:`check`,size:`small`})})})]});case`avatar`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,x.jsx)(st,{value:pn,color:M,size:mn,border:gn,style:xe?{"--fwc-avatar-size":xe}:void 0,children:_n&&(0,x.jsx)(de,{slot:`badge`,circular:!0,color:`success`,icon:`person`,size:`small`})}),(0,x.jsx)(Vr,{src:zi,alt:`Equinor offshore illustration`,style:{width:`220px`,height:`110px`,borderRadius:`6px`,overflow:`hidden`}})]});case`progress`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`24px`,width:`100%`},children:[(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`28px`},children:[(0,x.jsx)(oe,{color:yn,size:xn}),(0,x.jsx)(ce,{color:yn,size:xn}),(0,x.jsx)(ie,{color:yn,size:xn})]}),(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,width:`100%`,maxWidth:`420px`},children:[(0,x.jsx)(Ei,{fluid:!0,inactive:Cn}),(0,x.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,alignItems:`center`},children:[(0,x.jsx)(Ei,{variant:`circle`,size:`medium`,inactive:Cn}),(0,x.jsx)(Ei,{variant:`rectangle`,size:`small`,fluid:!0,inactive:Cn})]})]})]});case`utilities`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`100%`,maxWidth:`520px`},children:[Tn===`horizontal`?(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section A`}),(0,x.jsx)(ur,{orientation:`horizontal`,spacing:Dn}),(0,x.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section B`})]}):(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,height:`48px`,gap:`12px`},children:[(0,x.jsx)(`span`,{children:`Left`}),(0,x.jsx)(ur,{orientation:`vertical`,spacing:Dn}),(0,x.jsx)(`span`,{children:`Right`})]}),(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`16px`},children:[(0,x.jsxs)(`div`,{style:{position:`relative`,padding:`12px 20px`,borderRadius:`6px`,border:`1px solid var(--doc-border-default)`,cursor:`pointer`,userSelect:`none`},children:[`Click for Ripple`,(0,x.jsx)(Qr,{primary:!0})]}),(0,x.jsx)(vr,{onIntersect:e=>U(`intersection`,e.detail),children:(0,x.jsx)(`span`,{className:`doc-pill doc-pill--accent`,children:`Observed in viewport`})})]})]});case`list`:return(0,x.jsx)(`div`,{style:{maxWidth:`420px`,border:`1px solid var(--doc-border-subtle)`,borderRadius:`6px`},children:(0,x.jsxs)(wr,{activatable:jn,multi:kn,onSelected:e=>U(`list:selected`,e.detail),children:[(0,x.jsxs)(Tr,{graphic:`icon`,hasMeta:!0,children:[(0,x.jsx)(Ze,{slot:`graphic`,name:`home`}),(0,x.jsx)(`span`,{children:`Overview Dashboard`}),(0,x.jsx)(Ze,{slot:`meta`,name:`chevron_right`})]}),(0,x.jsxs)(Tr,{twoline:!0,graphic:`icon`,children:[(0,x.jsx)(Ze,{slot:`graphic`,name:`settings`}),(0,x.jsx)(`span`,{children:`Workspace Policies`}),(0,x.jsx)(`span`,{slot:`secondary`,children:`EDS v2 tokens & permissions`})]}),(0,x.jsx)(Er,{children:`Enable automatic telemetry`}),(0,x.jsx)(Dr,{children:`Norway East cluster`})]})});case`overlays`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`32px`},children:[(0,x.jsxs)(Kr,{placement:Fn,show:Nn,onToggle:e=>{let t=e.detail;typeof t?.show==`boolean`&&(Pn(t.show),U(`popover:toggle`,t))},children:[(0,x.jsx)(re,{variant:`outlined`,onFusionClick:()=>{let e=!Nn;Pn(e),U(`popover:click`,{show:e})},children:Nn?`Close popover`:`Open popover`}),(0,x.jsxs)(`div`,{slot:`popover`,style:{maxWidth:`240px`,fontSize:`0.84375rem`},children:[(0,x.jsx)(`strong`,{children:`Floating UI Popover`}),(0,x.jsxs)(`p`,{style:{margin:`6px 0 0`,color:`var(--doc-text-secondary)`},children:[`Properly placed in `,(0,x.jsx)(`code`,{children:`slot="popover"`}),` so it stays completely hidden until opened.`]})]})]}),(0,x.jsxs)(`div`,{ref:Bn,style:{position:`relative`,display:`inline-block`},children:[(0,x.jsx)(re,{variant:`contained`,icon:`chevron_down`,trailingIcon:!0,onFusionClick:()=>{let e=!Ln;Rn(e),U(`menu:toggle`,{open:e})},children:`Actions menu`}),(0,x.jsxs)(Or,{open:Ln,anchor:zn,onAction:e=>{U(`menu:action`,e.detail),Rn(!1)},onClosed:()=>Rn(!1),children:[(0,x.jsx)(Tr,{value:`inspect`,children:`Inspect tokens`}),(0,x.jsx)(Tr,{value:`export`,children:`Export manifest`}),(0,x.jsx)(Tr,{value:`archive`,children:`Archive item`})]})]})]});case`dialog`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,x.jsxs)(re,{variant:`contained`,onFusionClick:()=>{F(!0),U(`dialog:open`,{size:Hn})},children:[`Open `,Hn.toUpperCase(),` dialog`]}),(0,x.jsxs)(lr,{open:Vn,size:Hn,isDismissable:Wn,closable:I,onClose:e=>{F(!1),U(`dialog:close`,e.detail)},children:[(0,x.jsx)(lr.Header,{children:(0,x.jsx)(lr.Title,{children:`Publish delivery plan`})}),(0,x.jsxs)(lr.CustomContent,{children:[(0,x.jsxs)(`p`,{style:{marginTop:0},children:[(0,x.jsx)(`code`,{children:`<fwc-dialog>`}),` uses the native HTML `,(0,x.jsx)(`code`,{children:`<dialog>`}),` `,`element for top-layer stacking, focus trapping, and EDS v2 Light/Dark styling.`]}),(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,x.jsx)(Oi,{label:`Release title`,value:`Fusion Components v0.2`,outlined:!0}),(0,x.jsx)(Di,{label:`Summary notes`,value:`Added responsive Dialog and resizable SideSheet components.`,outlined:!0,rows:3})]})]}),(0,x.jsxs)(lr.Actions,{children:[(0,x.jsx)(re,{variant:`outlined`,onFusionClick:()=>{F(!1),U(`dialog:action`,{action:`cancel`})},children:`Cancel`}),(0,x.jsx)(re,{variant:`contained`,onFusionClick:()=>{F(!1),U(`dialog:action`,{action:`publish`})},children:`Publish`})]})]})]});case`side-sheet`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,x.jsx)(re,{variant:`contained`,onFusionClick:()=>{L(!0),U(`side-sheet:open`,{minWidth:tr})},children:`Open SideSheet`}),ir!==null&&(0,x.jsxs)(de,{tone:`info`,emphasis:`subtle`,children:[`Resized: `,ir,`px`]}),(0,x.jsxs)(Ti,{isOpen:qn,isDismissable:Jn,modal:Yn,minWidth:tr,enableFullscreen:z,animate:B,onClose:e=>{L(!1),U(`side-sheet:close`,e.detail)},onResize:e=>{ar(e.detail.width),U(`side-sheet:resize`,e.detail)},children:[(0,x.jsx)(Ti.Indicator,{color:nr}),(0,x.jsx)(Ti.Title,{title:`Artifact Inspector`}),(0,x.jsx)(Ti.SubTitle,{subTitle:`Drag the left edge handle to resize`}),(0,x.jsx)(Ti.Actions,{children:(0,x.jsx)(fr,{icon:`refresh`,size:`small`,color:`neutral`,label:`Refresh`,onFusionClick:()=>U(`side-sheet:action`,{action:`refresh`})})}),(0,x.jsxs)(Ti.Content,{children:[(0,x.jsxs)(`p`,{style:{marginTop:0},children:[`Ported from `,(0,x.jsx)(`code`,{children:`@equinor/fusion-react-side-sheet`}),` with native Pointer Events resizing, fullscreen toggle, and EDS v2 Light & Dark surface tokens.`]}),(0,x.jsx)(ur,{}),(0,x.jsx)(`p`,{children:`Try dragging the double-bar handle along the left edge or toggling fullscreen from the header bar.`})]})]})]});case`layout-page`:return(0,x.jsx)(`div`,{style:{height:`280px`,border:`1px solid var(--doc-border-default)`,borderRadius:`6px`,overflow:`hidden`},children:(0,x.jsxs)(Cr,{sidebar:or,children:[(0,x.jsxs)(`div`,{slot:`sidebar`,style:{width:`180px`,padding:`14px`,borderRight:`1px solid var(--doc-border-subtle)`,backgroundColor:`var(--doc-bg-subtle)`,fontSize:`0.84375rem`},children:[(0,x.jsx)(`strong`,{children:`Sidebar`}),(0,x.jsx)(`p`,{style:{margin:`8px 0 0`,color:`var(--doc-text-secondary)`},children:`Collapsible navigation column.`})]}),(0,x.jsx)(`div`,{slot:`content`,style:{height:`100%`},children:(0,x.jsxs)(Ir,{children:[(0,x.jsxs)(Lr,{slot:`header`,children:[(0,x.jsx)(`span`,{slot:`breadcrumbs`,style:{fontSize:`0.75rem`},children:`Johan Sverdrup / Phase 2`}),(0,x.jsx)(`strong`,{slot:`title`,children:`Asset Telemetry`})]}),(0,x.jsxs)(`div`,{slot:`main`,style:{padding:`16px`,fontSize:`0.875rem`},children:[`Scrollable main region inside `,(0,x.jsx)(`code`,{children:`<fwc-page>`}),`.`]}),(0,x.jsx)(`div`,{slot:`footer`,style:{padding:`8px 16px`,borderTop:`1px solid var(--doc-border-subtle)`,fontSize:`0.78125rem`,color:`var(--doc-text-muted)`},children:`Footer status bar`})]})})]})});case`dates`:return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,fontSize:`0.9375rem`},children:[(0,x.jsxs)(`div`,{children:[(0,x.jsx)(`strong`,{children:`DateTime:`}),` `,(0,x.jsx)(Qn,{date:`2026-12-03T09:30:00Z`})]}),(0,x.jsxs)(`div`,{children:[(0,x.jsxs)(`strong`,{children:[`DateRange (`,cr,`):`]}),` `,(0,x.jsx)($n,{from:`2026-01-15`,to:`2026-12-03`,variant:cr})]})]})}},kr=()=>{switch(e){case`button`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`btn-label`,children:`Label`}),(0,x.jsx)(`input`,{id:`btn-label`,className:`doc-knob__input`,value:De,onChange:e=>Oe(e.target.value)})]}),(0,x.jsx)($,{label:`Variant`,value:d,options:[`contained`,`outlined`,`ghost`],onChange:e=>ke(e)}),(0,x.jsx)($,{label:`Color`,value:f,options:[`primary`,`secondary`,`danger`],onChange:Ae}),(0,x.jsx)($,{label:`Size`,value:je,options:[`sm`,`md`,`lg`],onChange:p}),(0,x.jsx)(Q,{label:`Dense`,checked:Me,onChange:Ne}),(0,x.jsx)(Q,{label:`Icon`,checked:Ie,onChange:Le}),(0,x.jsx)(Q,{label:`Trailing icon`,checked:Re,onChange:ze}),(0,x.jsx)(Q,{label:`Disabled`,checked:Pe,onChange:Fe})]});case`icon-button`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-color`,children:`Color`}),(0,x.jsx)(`select`,{id:`ib-color`,className:`doc-knob__select`,value:Be,onChange:e=>Ve(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-size`,children:`Size`}),(0,x.jsx)(`select`,{id:`ib-size`,className:`doc-knob__select`,value:m,onChange:e=>He(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Rounded`,checked:Ue,onChange:We}),(0,x.jsx)(Q,{label:`Toggle on`,checked:qe,onChange:Je}),(0,x.jsx)(Q,{label:`Disabled`,checked:Ge,onChange:Ke})]});case`selection-controls`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Checkbox checked`,checked:Ye,onChange:Xe}),(0,x.jsx)(Q,{label:`Indeterminate`,checked:Qe,onChange:h}),(0,x.jsx)(Q,{label:`Switch selected`,checked:$e,onChange:et}),(0,x.jsx)(Q,{label:`Disabled`,checked:_,onChange:ot})]});case`text-inputs`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ti-label`,children:`Label`}),(0,x.jsx)(`input`,{id:`ti-label`,className:`doc-knob__input`,value:y,onChange:e=>ct(e.target.value)})]}),(0,x.jsx)(Q,{label:`Outlined`,checked:b,onChange:dt}),(0,x.jsx)(Q,{label:`Error state`,checked:ft,onChange:pt}),(0,x.jsx)(Q,{label:`Char counter`,checked:mt,onChange:S}),(0,x.jsx)($,{label:`TextArea rows`,value:String(vt),options:[`2`,`3`,`5`],onChange:e=>yt(Number(e))})]});case`select`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Outlined`,checked:bt,onChange:xt}),(0,x.jsx)(Q,{label:`Disabled`,checked:St,onChange:Ct}),(0,x.jsx)($,{label:`Dropdown icon`,value:wt,options:[`search`,`list`],onChange:Tt})]});case`typography`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-text`,children:`Text`}),(0,x.jsx)(`input`,{id:`typo-text`,className:`doc-knob__input`,value:Ft,onChange:e=>It(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-variant`,children:`Variant`}),(0,x.jsx)(`select`,{id:`typo-variant`,className:`doc-knob__select`,value:Ot,onChange:e=>{kt(e.target.value)},children:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`ingress`,`body_short`,`body_long`,`caption`,`overline`,`meta`,`body_short_bold`,`body_short_italic`,`body_short_link`,`body_long_bold`,`body_long_italic`,`body_long_link`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-tone`,children:`Tone / Color`}),(0,x.jsx)(`select`,{id:`typo-tone`,className:`doc-knob__select`,value:At,onChange:e=>{jt(e.target.value)},children:[`default`,`strong`,`subtle`,`primary`,`accent`,`danger`,`warning`,`success`,`disabled`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Bold`,checked:C,onChange:w}),(0,x.jsx)(Q,{label:`Italic`,checked:Mt,onChange:T}),(0,x.jsx)(Q,{label:`No wrap`,checked:Nt,onChange:Pt})]});case`banner`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-msg`,children:`Message`}),(0,x.jsx)(`input`,{id:`banner-msg`,className:`doc-knob__input`,value:Bt,onChange:e=>Vt(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-tone`,children:`Tone`}),(0,x.jsx)(`select`,{id:`banner-tone`,className:`doc-knob__select`,value:E,onChange:e=>{Lt(e.target.value)},children:[`info`,`warning`,`danger`,`success`,`neutral`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Dismissible`,checked:Rt,onChange:zt})]});case`card`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-heading`,children:`Heading`}),(0,x.jsx)(`input`,{id:`card-heading`,className:`doc-knob__input`,value:Xt,onChange:e=>Zt(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-sub`,children:`Subheading`}),(0,x.jsx)(`input`,{id:`card-sub`,className:`doc-knob__input`,value:Qt,onChange:e=>$t(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-variant`,children:`Variant`}),(0,x.jsx)(`select`,{id:`card-variant`,className:`doc-knob__select`,value:Ht,onChange:e=>{Ut(e.target.value)},children:[`default`,`info`,`warning`,`danger`,`success`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)($,{label:`Elevation`,value:Wt,options:[`none`,`raised`,`overlay`],onChange:Gt}),(0,x.jsx)($,{label:`Padding`,value:Kt,options:[`none`,`sm`,`md`,`lg`],onChange:qt}),(0,x.jsx)(Q,{label:`Interactive`,checked:Jt,onChange:Yt})]});case`badge-chip`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-txt`,children:`Badge text`}),(0,x.jsx)(`input`,{id:`bg-txt`,className:`doc-knob__input`,value:k,onChange:e=>an(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-tone`,children:`Badge tone`}),(0,x.jsx)(`select`,{id:`bg-tone`,className:`doc-knob__select`,value:D,onChange:e=>en(e.target.value),children:[`neutral`,`accent`,`info`,`success`,`warning`,`danger`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)($,{label:`Badge emphasis`,value:tn,options:[`subtle`,`strong`],onChange:nn}),(0,x.jsx)($,{label:`Chip variant`,value:on,options:[`filled`,`outlined`],onChange:sn}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ch-col`,children:`Chip color`}),(0,x.jsx)(`select`,{id:`ch-col`,className:`doc-knob__select`,value:cn,onChange:e=>A(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)($,{label:`Chip size`,value:ln,options:[`small`,`medium`,`large`],onChange:un}),(0,x.jsx)(Q,{label:`Chip removable`,checked:dn,onChange:fn})]});case`avatar`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-val`,children:`Initials`}),(0,x.jsx)(`input`,{id:`av-val`,className:`doc-knob__input`,value:pn,onChange:e=>j(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-col`,children:`Color`}),(0,x.jsx)(`select`,{id:`av-col`,className:`doc-knob__select`,value:M,onChange:e=>N(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)($,{label:`Size`,value:mn,options:[`x-small`,`small`,`medium`,`large`],onChange:hn}),(0,x.jsx)(Q,{label:`Border ring`,checked:gn,onChange:P}),(0,x.jsx)(Q,{label:`Corner badge`,checked:_n,onChange:vn})]});case`progress`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-col`,children:`Color`}),(0,x.jsx)(`select`,{id:`pr-col`,className:`doc-knob__select`,value:yn,onChange:e=>bn(e.target.value),children:[`primary`,`neutral`,`success`,`warning`,`danger`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-sz`,children:`Size`}),(0,x.jsx)(`select`,{id:`pr-sz`,className:`doc-knob__select`,value:xn,onChange:e=>Sn(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Skeleton inactive`,checked:Cn,onChange:wn})]});case`utilities`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)($,{label:`Orientation`,value:Tn,options:[`horizontal`,`vertical`],onChange:En}),(0,x.jsx)($,{label:`Spacing`,value:Dn,options:[`small`,`medium`,`large`],onChange:On})]});case`list`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Activatable`,checked:jn,onChange:Mn}),(0,x.jsx)(Q,{label:`Multi-select`,checked:kn,onChange:An})]});case`overlays`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Popover open`,checked:Nn,onChange:Pn}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pop-pl`,children:`Placement`}),(0,x.jsx)(`select`,{id:`pop-pl`,className:`doc-knob__select`,value:Fn,onChange:e=>In(e.target.value),children:[`top`,`bottom`,`bottom-start`,`left`,`right`].map(e=>(0,x.jsx)(`option`,{value:e,children:e},e))})]}),(0,x.jsx)(Q,{label:`Menu open`,checked:Ln,onChange:Rn})]});case`dialog`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Open`,checked:Vn,onChange:F}),(0,x.jsx)($,{label:`Size`,value:Hn,options:[`sm`,`md`,`lg`,`full`],onChange:Un}),(0,x.jsx)(Q,{label:`Dismissible (Escape/backdrop)`,checked:Wn,onChange:Gn}),(0,x.jsx)(Q,{label:`Show close button`,checked:I,onChange:Kn})]});case`side-sheet`:return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(Q,{label:`Open`,checked:qn,onChange:L}),(0,x.jsx)(Q,{label:`Dismissible (Escape/scrim)`,checked:Jn,onChange:R}),(0,x.jsx)(Q,{label:`Modal scrim`,checked:Yn,onChange:Xn}),(0,x.jsx)(Q,{label:`Enable fullscreen`,checked:z,onChange:Zn}),(0,x.jsx)(Q,{label:`Animate`,checked:B,onChange:er}),(0,x.jsx)($,{label:`Min width`,value:String(tr),options:[`360`,`480`,`640`],onChange:e=>V(Number(e))}),(0,x.jsx)($,{label:`Indicator`,value:nr,options:[`#007079`,`#243746`,`#eb0000`],onChange:rr})]});case`layout-page`:return(0,x.jsx)(Q,{label:`Show sidebar`,checked:or,onChange:sr});case`dates`:return(0,x.jsx)($,{label:`Range variant`,value:cr,options:[`datetime`,`distance`,`relative`],onChange:H})}},Ar=[`doc-stage__canvas`,t.tallStage?`doc-stage__canvas--tall`:``,t.stretchStage?`doc-stage__canvas--stretch`:``,n===`canvas`?`doc-stage__canvas--canvas`:``,n===`grid`?`doc-stage__canvas--grid`:``].filter(Boolean).join(` `);return(0,x.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,x.jsxs)(`div`,{className:`doc-workbench`,children:[(0,x.jsxs)(`div`,{className:`doc-workbench__top`,children:[(0,x.jsxs)(`div`,{className:`doc-stage`,children:[(0,x.jsxs)(`div`,{className:`doc-stage__toolbar`,children:[(0,x.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Stage background`,children:[`surface`,`canvas`,`grid`].map(e=>(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":n===e,onClick:()=>r(e),children:e},e))}),(0,x.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,x.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Local stage theme`,children:[`inherit`,`light`,`dark`].map(e=>(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":i===e,onClick:()=>a(e),children:e},e))}),(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:async()=>{await tt(window.location.href)&&(u(!0),setTimeout(()=>u(!1),1500))},title:`Copy shareable URL with current workbench state`,children:ee?`Link copied ✓`:`Share`})]})]}),_r.length>0&&(0,x.jsxs)(`div`,{className:`doc-presets`,children:[(0,x.jsx)(`span`,{className:`doc-presets__label`,children:`Presets`}),_r.map(e=>(0,x.jsx)(`button`,{type:`button`,className:`doc-preset-chip`,"aria-pressed":c===e.id,onClick:()=>{dr(),l(e.id),e.apply()},children:e.label},e.id))]}),(0,x.jsx)(`div`,{className:Ar,"data-color-scheme":i===`inherit`?void 0:i,style:{...i===`dark`?{backgroundColor:`#12181d`,color:`#f2f7fa`}:i===`light`?{backgroundColor:`#ffffff`,color:`#1d1d1d`}:{},...G},children:Sr()})]}),(0,x.jsxs)(`div`,{className:`doc-inspector`,children:[(0,x.jsxs)(`div`,{className:`doc-inspector__head`,children:[(0,x.jsxs)(`div`,{className:`doc-segmented`,role:`tablist`,"aria-label":`Inspector tabs`,children:[(0,x.jsx)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`props`,onClick:()=>s(`props`),children:`Props`}),(0,x.jsxs)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`tokens`,onClick:()=>s(`tokens`),children:[`CSS Tokens`,yr?` •`:``]})]}),(0,x.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:o===`tokens`?W:mr,title:`Reset`,children:`Reset`})]}),(0,x.jsx)(`div`,{className:`doc-inspector__body`,children:o===`props`?kr():(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tok-accent`,style:{flexDirection:`column`,alignItems:`flex-start`,gap:`3px`},children:[(0,x.jsx)(`span`,{children:`Accent emphasis`}),(0,x.jsx)(`code`,{style:{fontSize:`0.68rem`,color:`var(--doc-text-muted)`},children:`--eds-color-bg-accent-fill-emphasis-default`})]}),(0,x.jsxs)(`select`,{id:`tok-accent`,className:`doc-knob__select`,value:pe,onChange:e=>me(e.target.value),children:[(0,x.jsx)(`option`,{value:``,children:`EDS Default (#206f77)`}),(0,x.jsx)(`option`,{value:`#243746`,children:`Equinor Slate (#243746)`}),(0,x.jsx)(`option`,{value:`#0084c4`,children:`Info Blue (#0084c4)`}),(0,x.jsx)(`option`,{value:`#207720`,children:`Success Green (#207720)`}),(0,x.jsx)(`option`,{value:`#bc002a`,children:`Danger Crimson (#bc002a)`})]})]}),(0,x.jsx)($,{label:`Border radius (--eds-spacing-border-radius-rounded)`,value:he||`4px`,options:[`0px`,`4px`,`12px`,`9999px`],onChange:e=>ge(e===`4px`?``:e)}),e===`progress`&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-star`,children:(0,x.jsx)(`span`,{children:`--fwc-star-progress-color`})}),(0,x.jsx)(`input`,{id:`tok-star`,type:`color`,className:`doc-knob__input`,value:_e||`#ff1243`,onChange:e=>ve(e.target.value)})]}),(0,x.jsxs)(`div`,{className:`doc-knob`,children:[(0,x.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-skel`,children:(0,x.jsx)(`span`,{children:`--fwc-skeleton-fill-color`})}),(0,x.jsx)(`input`,{id:`tok-skel`,type:`color`,className:`doc-knob__input`,value:ye||`#eaeaea`,onChange:e=>be(e.target.value)})]})]}),e===`avatar`&&(0,x.jsx)($,{label:`--fwc-avatar-size`,value:xe||`3.5rem`,options:[`2rem`,`3.5rem`,`5rem`],onChange:e=>Se(e===`3.5rem`?``:e)}),e===`selection-controls`&&(0,x.jsx)($,{label:`--fwc-checkbox-size`,value:Ce||`18px`,options:[`14px`,`18px`,`26px`],onChange:e=>we(e===`18px`?``:e)}),e===`badge-chip`&&(0,x.jsx)($,{label:`--fwc-chip-size`,value:Te||`1.75rem`,options:[`1.25rem`,`1.75rem`,`2.5rem`],onChange:e=>Ee(e===`1.75rem`?``:e)}),(0,x.jsx)(`p`,{style:{margin:0,fontSize:`0.75rem`,color:`var(--doc-text-muted)`},children:`Overrides cascade directly into Shadow DOM via CSS custom properties.`})]})})]})]}),(0,x.jsx)(rt,{tabs:xr})]}),(0,x.jsx)(it,{events:te,onClear:()=>fe([])}),(0,x.jsx)(`div`,{id:`api`,children:(0,x.jsx)(nt,{api:t.api})})]})}export{Bi as ComponentWorkbench};