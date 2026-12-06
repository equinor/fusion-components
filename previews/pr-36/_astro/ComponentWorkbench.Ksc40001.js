import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Dp as n,Lp as r,Np as i,Op as a,a as o,ba as s,kp as c,r as l,xa as ee}from"./fusion-icon.CHFsTmc7.js";import{t as u}from"./create-component.WATJux6N.js";import{t as d}from"./react.CV8pkG9t.js";import{a as te,c as ne,i as re,l as ie,n as ae,o as oe,r as se,s as ce,t as le,u as ue}from"./switch.CIlj5y4s.js";import{t as de}from"./jsx-runtime.DeJmsdMv.js";import{_ as fe,a as pe,d as me,g as he,h as ge,i as _e,n as ve,o as ye,r as be,t as xe}from"./element.css.CM7RxjE1.js";import{a as Se,c as Ce,d as we,i as Te,l as Ee,n as De,o as f,r as Oe,s as p,t as ke,u as Ae}from"./textinput.BgbkFeXi.js";import{O as m,_ as je,a as Me,b as Ne,c as Pe,d as Fe,f as Ie,g as Le,h as Re,l as ze,m as Be,n as h,o as Ve,p as He,r as Ue,s as We,t as Ge,u as Ke,v as qe,x as Je,y as Ye}from"./fusion-textinput.iyRsgqqf.js";import{t as Xe}from"./icon.BwBFI5rV.js";import{n as Ze,o as g,r as Qe,t as $e}from"./unsafe-html.mffBDy01.js";import{t as et}from"./clipboard.TX1oMr84.js";import{t as tt}from"./ApiReference.BVOUGT1g.js";import{CodeTabs as nt}from"./CodeTabs.Brny4HHg.js";import{t as rt}from"./EventLogStrip.B4x8EyIk.js";var _=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},it=`fwc-avatar`,v=class extends c{constructor(){super(...arguments),this.alt=``,this.value=``,this.size=`medium`,this.color=`primary`,this.clickable=!1,this.border=!1,this.elevated=!1,this.disabled=!1,this.imageFailed=!1}static{this.styles=r`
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
    `}};_([a({type:String})],v.prototype,`src`,void 0),_([a({type:String})],v.prototype,`alt`,void 0),_([a({type:String})],v.prototype,`value`,void 0),_([a({type:String,reflect:!0})],v.prototype,`size`,void 0),_([a({type:String,reflect:!0})],v.prototype,`color`,void 0),_([a({type:Boolean,reflect:!0})],v.prototype,`clickable`,void 0),_([a({type:Boolean,reflect:!0})],v.prototype,`border`,void 0),_([a({type:Boolean,reflect:!0})],v.prototype,`elevated`,void 0),_([a({type:Boolean,reflect:!0})],v.prototype,`disabled`,void 0),_([n()],v.prototype,`imageFailed`,void 0);function at(){typeof customElements<`u`&&!customElements.get(`fwc-avatar`)&&customElements.define(it,v)}at();var y=e(d(),1),ot=u({tagName:it,elementClass:v,react:y,events:{onFusionClick:`fusion-click`}}),b=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},st=`fwc-banner`,ct={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`,success:`check_circle_outlined`,neutral:`info_circle`};function lt(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var x=class extends c{constructor(){super(...arguments),this.dismissible=!1,this.closeLabel=`Dismiss`}static{this.styles=r`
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
  `}get effectiveTone(){return this.tone??this.variant??`info`}handleActionsSlotChange(){this.requestUpdate()}handleDismiss(){let e={tone:this.effectiveTone};this.dispatchEvent(new CustomEvent(`close`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.effectiveTone,n=this.icon??ct[e],r=e===`danger`||e===`warning`,a=e===`danger`?`assertive`:`polite`,o=lt(this,`actions`);return i`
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
    `}};b([a({type:String,reflect:!0})],x.prototype,`tone`,void 0),b([a({type:String,reflect:!0})],x.prototype,`variant`,void 0),b([a({type:String,reflect:!0})],x.prototype,`icon`,void 0),b([a({type:String})],x.prototype,`message`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`dismissible`,void 0),b([a({type:String,attribute:`close-label`})],x.prototype,`closeLabel`,void 0);function ut(){l(),fe(),typeof customElements<`u`&&!customElements.get(`fwc-banner`)&&customElements.define(st,x)}ut();var S=de();function dt({variant:e,children:t,...n}){return(0,S.jsx)(`span`,{slot:`icon`,"data-variant":e,...n,children:t})}function ft({children:e,...t}){return(0,S.jsx)(`span`,{...t,children:e})}function pt({children:e,...t}){return(0,S.jsx)(`div`,{slot:`actions`,...t,children:e})}var mt=Object.assign(u({tagName:st,elementClass:x,react:y,events:{onClose:`close`,onFusionClose:`fusion-close`}}),{Icon:dt,Message:ft,Actions:pt}),ht=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},gt=`fwc-card`;function _t(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function vt(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var yt=class extends c{constructor(){super(...arguments),this.variant=`default`,this.elevation=`none`,this.padding=`md`,this.interactive=!1,this.clickable=!1}static{this.styles=r`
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
    `}};ht([a({type:String,reflect:!0})],yt.prototype,`variant`,void 0),ht([a({type:String,reflect:!0})],yt.prototype,`elevation`,void 0),ht([a({type:String,reflect:!0})],yt.prototype,`padding`,void 0),ht([a({type:Boolean,reflect:!0})],yt.prototype,`interactive`,void 0),ht([a({type:Boolean,reflect:!0})],yt.prototype,`clickable`,void 0),ht([a({type:String})],yt.prototype,`heading`,void 0),ht([a({type:String})],yt.prototype,`subheading`,void 0);function bt(){typeof customElements<`u`&&!customElements.get(`fwc-card`)&&customElements.define(gt,yt)}bt();function xt({children:e,...t}){return(0,S.jsx)(`div`,{slot:`header`,...t,children:e})}function St({children:e,style:t,...n}){return(0,S.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-4xs, 0.125rem)`,minWidth:0,...t},...n,children:e})}function Ct({children:e,...t}){return(0,S.jsx)(`div`,{...t,children:e})}function wt({children:e,...t}){return(0,S.jsx)(`div`,{slot:`actions`,...t,children:e})}function Tt({children:e,...t}){return(0,S.jsx)(`div`,{slot:`media`,...t,children:e})}var Et=Object.assign(u({tagName:gt,elementClass:yt,react:y,events:{onFusionClick:`fusion-click`}}),{Header:xt,HeaderTitle:St,Content:Ct,Actions:wt,Media:Tt}),Dt=6048e5,Ot=864e5,kt=43200,At=1440,jt=Symbol.for(`constructDateFrom`);function C(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&jt in e?e[jt](t):e instanceof Date?new e.constructor(t):new Date(t)}function w(e,t){return C(t||e,e)}var Mt={};function Nt(){return Mt}function Pt(e,t){let n=Nt(),r=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??n.weekStartsOn??n.locale?.options?.weekStartsOn??0,i=w(e,t?.in),a=i.getDay(),o=(a<r?7:0)+a-r;return i.setDate(i.getDate()-o),i.setHours(0,0,0,0),i}function Ft(e,t){return Pt(e,{...t,weekStartsOn:1})}function It(e,t){let n=w(e,t?.in),r=n.getFullYear(),i=C(n,0);i.setFullYear(r+1,0,4),i.setHours(0,0,0,0);let a=Ft(i),o=C(n,0);o.setFullYear(r,0,4),o.setHours(0,0,0,0);let s=Ft(o);return n.getTime()>=a.getTime()?r+1:n.getTime()>=s.getTime()?r:r-1}function Lt(e){let t=w(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),+e-n}function T(e,...t){let n=C.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function Rt(e,t){let n=w(e,t?.in);return n.setHours(0,0,0,0),n}function zt(e,t,n){let[r,i]=T(n?.in,e,t),a=Rt(r),o=Rt(i),s=+a-Lt(a),c=+o-Lt(o);return Math.round((s-c)/Ot)}function Bt(e,t){let n=It(e,t),r=C(t?.in||e,0);return r.setFullYear(n,0,4),r.setHours(0,0,0,0),Ft(r)}function Vt(e,t){let n=+w(e)-w(t);return n<0?-1:n>0?1:n}function Ht(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function Ut(e){return!(!Ht(e)&&typeof e!=`number`||isNaN(+w(e)))}function Wt(e,t,n){let[r,i]=T(n?.in,e,t),a=r.getFullYear()-i.getFullYear(),o=r.getMonth()-i.getMonth();return a*12+o}function Gt(e){return t=>{let n=(e?Math[e]:Math.trunc)(t);return n===0?0:n}}function Kt(e,t){return+w(e)-w(t)}function qt(e,t){let n=w(e,t?.in);return n.setHours(23,59,59,999),n}function Jt(e,t){let n=w(e,t?.in),r=n.getMonth();return n.setFullYear(n.getFullYear(),r+1,0),n.setHours(23,59,59,999),n}function Yt(e,t){let n=w(e,t?.in);return+qt(n,t)==+Jt(n,t)}function Xt(e,t,n){let[r,i,a]=T(n?.in,e,e,t),o=Vt(i,a),s=Math.abs(Wt(i,a));if(s<1)return 0;i.getMonth()===1&&i.getDate()>27&&i.setDate(30),i.setMonth(i.getMonth()-o*s);let c=Vt(i,a)===-o;Yt(r)&&s===1&&Vt(r,a)===1&&(c=!1);let l=o*(s-+c);return l===0?0:l}function Zt(e,t,n){let r=Kt(e,t)/1e3;return Gt(n?.roundingMethod)(r)}function Qt(e,t){let n=w(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}var $t={lessThanXSeconds:{one:`less than a second`,other:`less than {{count}} seconds`},xSeconds:{one:`1 second`,other:`{{count}} seconds`},halfAMinute:`half a minute`,lessThanXMinutes:{one:`less than a minute`,other:`less than {{count}} minutes`},xMinutes:{one:`1 minute`,other:`{{count}} minutes`},aboutXHours:{one:`about 1 hour`,other:`about {{count}} hours`},xHours:{one:`1 hour`,other:`{{count}} hours`},xDays:{one:`1 day`,other:`{{count}} days`},aboutXWeeks:{one:`about 1 week`,other:`about {{count}} weeks`},xWeeks:{one:`1 week`,other:`{{count}} weeks`},aboutXMonths:{one:`about 1 month`,other:`about {{count}} months`},xMonths:{one:`1 month`,other:`{{count}} months`},aboutXYears:{one:`about 1 year`,other:`about {{count}} years`},xYears:{one:`1 year`,other:`{{count}} years`},overXYears:{one:`over 1 year`,other:`over {{count}} years`},almostXYears:{one:`almost 1 year`,other:`almost {{count}} years`}},en=(e,t,n)=>{let r,i=$t[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,t.toString()),n?.addSuffix?n.comparison&&n.comparison>0?`in `+r:r+` ago`:r};function E(e){return(t={})=>{let n=t.width?String(t.width):e.defaultWidth;return e.formats[n]||e.formats[e.defaultWidth]}}var tn={date:E({formats:{full:`EEEE, MMMM do, y`,long:`MMMM do, y`,medium:`MMM d, y`,short:`MM/dd/yyyy`},defaultWidth:`full`}),time:E({formats:{full:`h:mm:ss a zzzz`,long:`h:mm:ss a z`,medium:`h:mm:ss a`,short:`h:mm a`},defaultWidth:`full`}),dateTime:E({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},nn={lastWeek:`'last' eeee 'at' p`,yesterday:`'yesterday at' p`,today:`'today at' p`,tomorrow:`'tomorrow at' p`,nextWeek:`eeee 'at' p`,other:`P`},rn=(e,t,n,r)=>nn[e];function D(e){return(t,n)=>{let r=n?.context?String(n.context):`standalone`,i;if(r===`formatting`&&e.formattingValues){let t=e.defaultFormattingWidth||e.defaultWidth,r=n?.width?String(n.width):t;i=e.formattingValues[r]||e.formattingValues[t]}else{let t=e.defaultWidth,r=n?.width?String(n.width):e.defaultWidth;i=e.values[r]||e.values[t]}let a=e.argumentCallback?e.argumentCallback(t):t;return i[a]}}var an={ordinalNumber:(e,t)=>{let n=Number(e),r=n%100;if(r>20||r<10)switch(r%10){case 1:return n+`st`;case 2:return n+`nd`;case 3:return n+`rd`}return n+`th`},era:D({values:{narrow:[`B`,`A`],abbreviated:[`BC`,`AD`],wide:[`Before Christ`,`Anno Domini`]},defaultWidth:`wide`}),quarter:D({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1st quarter`,`2nd quarter`,`3rd quarter`,`4th quarter`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:D({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],wide:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]},defaultWidth:`wide`}),day:D({values:{narrow:[`S`,`M`,`T`,`W`,`T`,`F`,`S`],short:[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],abbreviated:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],wide:[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]},defaultWidth:`wide`}),dayPeriod:D({values:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`}},defaultWidth:`wide`,formattingValues:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`}},defaultFormattingWidth:`wide`})};function O(e){return(t,n={})=>{let r=n.width,i=r&&e.matchPatterns[r]||e.matchPatterns[e.defaultMatchWidth],a=t.match(i);if(!a)return null;let o=a[0],s=r&&e.parsePatterns[r]||e.parsePatterns[e.defaultParseWidth],c=Array.isArray(s)?sn(s,e=>e.test(o)):on(s,e=>e.test(o)),l;l=e.valueCallback?e.valueCallback(c):c,l=n.valueCallback?n.valueCallback(l):l;let ee=t.slice(o.length);return{value:l,rest:ee}}}function on(e,t){for(let n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&t(e[n]))return n}function sn(e,t){for(let n=0;n<e.length;n++)if(t(e[n]))return n}function cn(e){return(t,n={})=>{let r=t.match(e.matchPattern);if(!r)return null;let i=r[0],a=t.match(e.parsePattern);if(!a)return null;let o=e.valueCallback?e.valueCallback(a[0]):a[0];o=n.valueCallback?n.valueCallback(o):o;let s=t.slice(i.length);return{value:o,rest:s}}}var ln={ordinalNumber:cn({matchPattern:/^(\d+)(th|st|nd|rd)?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:O({matchPatterns:{narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^b/i,/^(a|c)/i]},defaultParseWidth:`any`}),quarter:O({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:O({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:O({matchPatterns:{narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},defaultParseWidth:`any`}),dayPeriod:O({matchPatterns:{narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},defaultParseWidth:`any`})},un={code:`en-US`,formatDistance:en,formatLong:tn,formatRelative:rn,localize:an,match:ln,options:{weekStartsOn:0,firstWeekContainsDate:1}};function dn(e,t){let n=w(e,t?.in);return zt(n,Qt(n))+1}function fn(e,t){let n=w(e,t?.in),r=+Ft(n)-Bt(n);return Math.round(r/Dt)+1}function pn(e,t){let n=w(e,t?.in),r=n.getFullYear(),i=Nt(),a=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??i.firstWeekContainsDate??i.locale?.options?.firstWeekContainsDate??1,o=C(t?.in||e,0);o.setFullYear(r+1,0,a),o.setHours(0,0,0,0);let s=Pt(o,t),c=C(t?.in||e,0);c.setFullYear(r,0,a),c.setHours(0,0,0,0);let l=Pt(c,t);return+n>=+s?r+1:+n>=+l?r:r-1}function mn(e,t){let n=Nt(),r=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??n.firstWeekContainsDate??n.locale?.options?.firstWeekContainsDate??1,i=pn(e,t),a=C(t?.in||e,0);return a.setFullYear(i,0,r),a.setHours(0,0,0,0),Pt(a,t)}function hn(e,t){let n=w(e,t?.in),r=+Pt(n,t)-mn(n,t);return Math.round(r/Dt)+1}function k(e,t){return(e<0?`-`:``)+Math.abs(e).toString().padStart(t,`0`)}var A={y(e,t){let n=e.getFullYear(),r=n>0?n:1-n;return k(t===`yy`?r%100:r,t.length)},M(e,t){let n=e.getMonth();return t===`M`?String(n+1):k(n+1,2)},d(e,t){return k(e.getDate(),t.length)},a(e,t){let n=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.toUpperCase();case`aaa`:return n;case`aaaaa`:return n[0];default:return n===`am`?`a.m.`:`p.m.`}},h(e,t){return k(e.getHours()%12||12,t.length)},H(e,t){return k(e.getHours(),t.length)},m(e,t){return k(e.getMinutes(),t.length)},s(e,t){return k(e.getSeconds(),t.length)},S(e,t){let n=t.length,r=e.getMilliseconds();return k(Math.trunc(r*10**(n-3)),t.length)}},j={am:`am`,pm:`pm`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},gn={G:function(e,t,n){let r=+(e.getFullYear()>0);switch(t){case`G`:case`GG`:case`GGG`:return n.era(r,{width:`abbreviated`});case`GGGGG`:return n.era(r,{width:`narrow`});default:return n.era(r,{width:`wide`})}},y:function(e,t,n){if(t===`yo`){let t=e.getFullYear(),r=t>0?t:1-t;return n.ordinalNumber(r,{unit:`year`})}return A.y(e,t)},Y:function(e,t,n,r){let i=pn(e,r),a=i>0?i:1-i;return t===`YY`?k(a%100,2):t===`Yo`?n.ordinalNumber(a,{unit:`year`}):k(a,t.length)},R:function(e,t){return k(It(e),t.length)},u:function(e,t){return k(e.getFullYear(),t.length)},Q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`Q`:return String(r);case`QQ`:return k(r,2);case`Qo`:return n.ordinalNumber(r,{unit:`quarter`});case`QQQ`:return n.quarter(r,{width:`abbreviated`,context:`formatting`});case`QQQQQ`:return n.quarter(r,{width:`narrow`,context:`formatting`});default:return n.quarter(r,{width:`wide`,context:`formatting`})}},q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`q`:return String(r);case`qq`:return k(r,2);case`qo`:return n.ordinalNumber(r,{unit:`quarter`});case`qqq`:return n.quarter(r,{width:`abbreviated`,context:`standalone`});case`qqqqq`:return n.quarter(r,{width:`narrow`,context:`standalone`});default:return n.quarter(r,{width:`wide`,context:`standalone`})}},M:function(e,t,n){let r=e.getMonth();switch(t){case`M`:case`MM`:return A.M(e,t);case`Mo`:return n.ordinalNumber(r+1,{unit:`month`});case`MMM`:return n.month(r,{width:`abbreviated`,context:`formatting`});case`MMMMM`:return n.month(r,{width:`narrow`,context:`formatting`});default:return n.month(r,{width:`wide`,context:`formatting`})}},L:function(e,t,n){let r=e.getMonth();switch(t){case`L`:return String(r+1);case`LL`:return k(r+1,2);case`Lo`:return n.ordinalNumber(r+1,{unit:`month`});case`LLL`:return n.month(r,{width:`abbreviated`,context:`standalone`});case`LLLLL`:return n.month(r,{width:`narrow`,context:`standalone`});default:return n.month(r,{width:`wide`,context:`standalone`})}},w:function(e,t,n,r){let i=hn(e,r);return t===`wo`?n.ordinalNumber(i,{unit:`week`}):k(i,t.length)},I:function(e,t,n){let r=fn(e);return t===`Io`?n.ordinalNumber(r,{unit:`week`}):k(r,t.length)},d:function(e,t,n){return t===`do`?n.ordinalNumber(e.getDate(),{unit:`date`}):A.d(e,t)},D:function(e,t,n){let r=dn(e);return t===`Do`?n.ordinalNumber(r,{unit:`dayOfYear`}):k(r,t.length)},E:function(e,t,n){let r=e.getDay();switch(t){case`E`:case`EE`:case`EEE`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`EEEEE`:return n.day(r,{width:`narrow`,context:`formatting`});case`EEEEEE`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},e:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`e`:return String(a);case`ee`:return k(a,2);case`eo`:return n.ordinalNumber(a,{unit:`day`});case`eee`:return n.day(i,{width:`abbreviated`,context:`formatting`});case`eeeee`:return n.day(i,{width:`narrow`,context:`formatting`});case`eeeeee`:return n.day(i,{width:`short`,context:`formatting`});default:return n.day(i,{width:`wide`,context:`formatting`})}},c:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`c`:return String(a);case`cc`:return k(a,t.length);case`co`:return n.ordinalNumber(a,{unit:`day`});case`ccc`:return n.day(i,{width:`abbreviated`,context:`standalone`});case`ccccc`:return n.day(i,{width:`narrow`,context:`standalone`});case`cccccc`:return n.day(i,{width:`short`,context:`standalone`});default:return n.day(i,{width:`wide`,context:`standalone`})}},i:function(e,t,n){let r=e.getDay(),i=r===0?7:r;switch(t){case`i`:return String(i);case`ii`:return k(i,t.length);case`io`:return n.ordinalNumber(i,{unit:`day`});case`iii`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`iiiii`:return n.day(r,{width:`narrow`,context:`formatting`});case`iiiiii`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},a:function(e,t,n){let r=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`});case`aaa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`aaaaa`:return n.dayPeriod(r,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(r,{width:`wide`,context:`formatting`})}},b:function(e,t,n){let r=e.getHours(),i;switch(i=r===12?j.noon:r===0?j.midnight:r/12>=1?`pm`:`am`,t){case`b`:case`bb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`bbb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`bbbbb`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},B:function(e,t,n){let r=e.getHours(),i;switch(i=r>=17?j.evening:r>=12?j.afternoon:r>=4?j.morning:j.night,t){case`B`:case`BB`:case`BBB`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`BBBBB`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},h:function(e,t,n){if(t===`ho`){let t=e.getHours()%12;return t===0&&(t=12),n.ordinalNumber(t,{unit:`hour`})}return A.h(e,t)},H:function(e,t,n){return t===`Ho`?n.ordinalNumber(e.getHours(),{unit:`hour`}):A.H(e,t)},K:function(e,t,n){let r=e.getHours()%12;return t===`Ko`?n.ordinalNumber(r,{unit:`hour`}):k(r,t.length)},k:function(e,t,n){let r=e.getHours();return r===0&&(r=24),t===`ko`?n.ordinalNumber(r,{unit:`hour`}):k(r,t.length)},m:function(e,t,n){return t===`mo`?n.ordinalNumber(e.getMinutes(),{unit:`minute`}):A.m(e,t)},s:function(e,t,n){return t===`so`?n.ordinalNumber(e.getSeconds(),{unit:`second`}):A.s(e,t)},S:function(e,t){return A.S(e,t)},X:function(e,t,n){let r=e.getTimezoneOffset();if(r===0)return`Z`;switch(t){case`X`:return vn(r);case`XXXX`:case`XX`:return M(r);default:return M(r,`:`)}},x:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`x`:return vn(r);case`xxxx`:case`xx`:return M(r);default:return M(r,`:`)}},O:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`O`:case`OO`:case`OOO`:return`GMT`+_n(r,`:`);default:return`GMT`+M(r,`:`)}},z:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`z`:case`zz`:case`zzz`:return`GMT`+_n(r,`:`);default:return`GMT`+M(r,`:`)}},t:function(e,t,n){return k(Math.trunc(e/1e3),t.length)},T:function(e,t,n){return k(+e,t.length)}};function _n(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=Math.trunc(r/60),a=r%60;return a===0?n+String(i):n+String(i)+t+k(a,2)}function vn(e,t){return e%60==0?(e>0?`-`:`+`)+k(Math.abs(e)/60,2):M(e,t)}function M(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=k(Math.trunc(r/60),2),a=k(r%60,2);return n+i+t+a}var yn=(e,t)=>{switch(e){case`P`:return t.date({width:`short`});case`PP`:return t.date({width:`medium`});case`PPP`:return t.date({width:`long`});default:return t.date({width:`full`})}},bn=(e,t)=>{switch(e){case`p`:return t.time({width:`short`});case`pp`:return t.time({width:`medium`});case`ppp`:return t.time({width:`long`});default:return t.time({width:`full`})}},xn={p:bn,P:(e,t)=>{let n=e.match(/(P+)(p+)?/)||[],r=n[1],i=n[2];if(!i)return yn(e,t);let a;switch(r){case`P`:a=t.dateTime({width:`short`});break;case`PP`:a=t.dateTime({width:`medium`});break;case`PPP`:a=t.dateTime({width:`long`});break;default:a=t.dateTime({width:`full`})}return a.replace(`{{date}}`,yn(r,t)).replace(`{{time}}`,bn(i,t))}},Sn=/^D+$/,Cn=/^Y+$/,wn=[`D`,`DD`,`YY`,`YYYY`];function Tn(e){return Sn.test(e)}function En(e){return Cn.test(e)}function Dn(e,t,n){let r=On(e,t,n);if(console.warn(r),wn.includes(e))throw RangeError(r)}function On(e,t,n){let r=e[0]===`Y`?`years`:`days of the month`;return`Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}var kn=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,An=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,jn=/^'([^]*?)'?$/,Mn=/''/g,Nn=/[a-zA-Z]/;function Pn(e,t,n){let r=Nt(),i=n?.locale??r.locale??un,a=n?.firstWeekContainsDate??n?.locale?.options?.firstWeekContainsDate??r.firstWeekContainsDate??r.locale?.options?.firstWeekContainsDate??1,o=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0,s=w(e,n?.in);if(!Ut(s))throw RangeError(`Invalid time value`);let c=t.match(An).map(e=>{let t=e[0];return t===`p`||t===`P`?(0,xn[t])(e,i.formatLong):e}).join(``).match(kn).map(e=>{if(e===`''`)return{isToken:!1,value:`'`};let t=e[0];if(t===`'`)return{isToken:!1,value:Fn(e)};if(gn[t])return{isToken:!0,value:e};if(t.match(Nn))throw RangeError("Format string contains an unescaped latin alphabet character `"+t+"`");return{isToken:!1,value:e}});i.localize.preprocessor&&(c=i.localize.preprocessor(s,c));let l={firstWeekContainsDate:a,weekStartsOn:o,locale:i};return c.map(r=>{if(!r.isToken)return r.value;let a=r.value;return(!n?.useAdditionalWeekYearTokens&&En(a)||!n?.useAdditionalDayOfYearTokens&&Tn(a))&&Dn(a,t,String(e)),(0,gn[a[0]])(s,a,i.localize,l)}).join(``)}function Fn(e){let t=e.match(jn);return t?t[1].replace(Mn,`'`):e}function In(e,t,n){let r=Nt(),i=n?.locale??r.locale??un,a=Vt(e,t);if(isNaN(a))throw RangeError(`Invalid time value`);let o=Object.assign({},n,{addSuffix:n?.addSuffix,comparison:a}),[s,c]=T(n?.in,...a>0?[t,e]:[e,t]),l=Zt(c,s),ee=(Lt(c)-Lt(s))/1e3,u=Math.round((l-ee)/60),d;if(u<2)return n?.includeSeconds?l<5?i.formatDistance(`lessThanXSeconds`,5,o):l<10?i.formatDistance(`lessThanXSeconds`,10,o):l<20?i.formatDistance(`lessThanXSeconds`,20,o):l<40?i.formatDistance(`halfAMinute`,0,o):l<60?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,1,o):u===0?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,u,o);if(u<45)return i.formatDistance(`xMinutes`,u,o);if(u<90)return i.formatDistance(`aboutXHours`,1,o);if(u<1440){let e=Math.round(u/60);return i.formatDistance(`aboutXHours`,e,o)}if(u<2520)return i.formatDistance(`xDays`,1,o);if(u<43200){let e=Math.round(u/At);return i.formatDistance(`xDays`,e,o)}if(u<86400)return d=Math.round(u/kt),i.formatDistance(`aboutXMonths`,d,o);if(d=Xt(c,s),d<12){let e=Math.round(u/kt);return i.formatDistance(`xMonths`,e,o)}{let e=d%12,t=Math.trunc(d/12);return e<3?i.formatDistance(`aboutXYears`,t,o):e<9?i.formatDistance(`overXYears`,t,o):i.formatDistance(`almostXYears`,t+1,o)}}function Ln(e,t,n){let[r,i]=T(n?.in,e,t),a=Nt(),o=n?.locale??a.locale??un,s=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??a.weekStartsOn??a.locale?.options?.weekStartsOn??0,c=zt(r,i);if(isNaN(c))throw RangeError(`Invalid time value`);let l;return l=c<-6?`other`:c<-1?`lastWeek`:c<0?`yesterday`:c<1?`today`:c<2?`tomorrow`:c<7?`nextWeek`:`other`,Pn(r,o.formatRelative(l,r,i,{locale:o,weekStartsOn:s}),{locale:o,weekStartsOn:s})}var Rn={code:`en-GB`,formatDistance:en,formatLong:{date:E({formats:{full:`EEEE, d MMMM yyyy`,long:`d MMMM yyyy`,medium:`d MMM yyyy`,short:`dd/MM/yyyy`},defaultWidth:`full`}),time:E({formats:{full:`HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:E({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},formatRelative:rn,localize:an,match:ln,options:{weekStartsOn:1,firstWeekContainsDate:4}},zn={lessThanXSeconds:{one:`mindre enn ett sekund`,other:`mindre enn {{count}} sekunder`},xSeconds:{one:`ett sekund`,other:`{{count}} sekunder`},halfAMinute:`et halvt minutt`,lessThanXMinutes:{one:`mindre enn ett minutt`,other:`mindre enn {{count}} minutter`},xMinutes:{one:`ett minutt`,other:`{{count}} minutter`},aboutXHours:{one:`omtrent en time`,other:`omtrent {{count}} timer`},xHours:{one:`en time`,other:`{{count}} timer`},xDays:{one:`en dag`,other:`{{count}} dager`},aboutXWeeks:{one:`omtrent en uke`,other:`omtrent {{count}} uker`},xWeeks:{one:`en uke`,other:`{{count}} uker`},aboutXMonths:{one:`omtrent en måned`,other:`omtrent {{count}} måneder`},xMonths:{one:`en måned`,other:`{{count}} måneder`},aboutXYears:{one:`omtrent ett år`,other:`omtrent {{count}} år`},xYears:{one:`ett år`,other:`{{count}} år`},overXYears:{one:`over ett år`,other:`over {{count}} år`},almostXYears:{one:`nesten ett år`,other:`nesten {{count}} år`}},Bn=(e,t,n)=>{let r,i=zn[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,String(t)),n?.addSuffix?n.comparison&&n.comparison>0?`om `+r:r+` siden`:r},Vn={date:E({formats:{full:`EEEE d. MMMM y`,long:`d. MMMM y`,medium:`d. MMM y`,short:`dd.MM.y`},defaultWidth:`full`}),time:E({formats:{full:`'kl'. HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:E({formats:{full:`{{date}} 'kl.' {{time}}`,long:`{{date}} 'kl.' {{time}}`,medium:`{{date}} {{time}}`,short:`{{date}} {{time}}`},defaultWidth:`full`})},Hn={lastWeek:`'forrige' eeee 'kl.' p`,yesterday:`'i går kl.' p`,today:`'i dag kl.' p`,tomorrow:`'i morgen kl.' p`,nextWeek:`EEEE 'kl.' p`,other:`P`},Un={code:`nb`,formatDistance:Bn,formatLong:Vn,formatRelative:(e,t,n,r)=>Hn[e],localize:{ordinalNumber:(e,t)=>Number(e)+`.`,era:D({values:{narrow:[`f.Kr.`,`e.Kr.`],abbreviated:[`f.Kr.`,`e.Kr.`],wide:[`før Kristus`,`etter Kristus`]},defaultWidth:`wide`}),quarter:D({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1. kvartal`,`2. kvartal`,`3. kvartal`,`4. kvartal`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:D({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`jan.`,`feb.`,`mars`,`apr.`,`mai`,`juni`,`juli`,`aug.`,`sep.`,`okt.`,`nov.`,`des.`],wide:[`januar`,`februar`,`mars`,`april`,`mai`,`juni`,`juli`,`august`,`september`,`oktober`,`november`,`desember`]},defaultWidth:`wide`}),day:D({values:{narrow:[`S`,`M`,`T`,`O`,`T`,`F`,`L`],short:[`sø`,`ma`,`ti`,`on`,`to`,`fr`,`lø`],abbreviated:[`søn`,`man`,`tir`,`ons`,`tor`,`fre`,`lør`],wide:[`søndag`,`mandag`,`tirsdag`,`onsdag`,`torsdag`,`fredag`,`lørdag`]},defaultWidth:`wide`}),dayPeriod:D({values:{narrow:{am:`a`,pm:`p`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},abbreviated:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morgenen`,afternoon:`på ettermiddagen`,evening:`på kvelden`,night:`på natten`}},defaultWidth:`wide`})},match:{ordinalNumber:cn({matchPattern:/^(\d+)\.?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:O({matchPatterns:{narrow:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,abbreviated:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,wide:/^(før Kristus|før vår tid|etter Kristus|vår tid)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^f/i,/^e/i]},defaultParseWidth:`any`}),quarter:O({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](\.)? kvartal/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:O({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mars?|apr|mai|juni?|juli?|aug|sep|okt|nov|des)\.?/i,wide:/^(januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^mai/i,/^jun/i,/^jul/i,/^aug/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:O({matchPatterns:{narrow:/^[smtofl]/i,short:/^(sø|ma|ti|on|to|fr|lø)/i,abbreviated:/^(søn|man|tir|ons|tor|fre|lør)/i,wide:/^(søndag|mandag|tirsdag|onsdag|torsdag|fredag|lørdag)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^s/i,/^m/i,/^ti/i,/^o/i,/^to/i,/^f/i,/^l/i]},defaultParseWidth:`any`}),dayPeriod:O({matchPatterns:{narrow:/^(midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten)|[ap])/i,any:/^([ap]\.?\s?m\.?|midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a(\.?\s?m\.?)?$/i,pm:/^p(\.?\s?m\.?)?$/i,midnight:/^midn/i,noon:/^midd/i,morning:/morgen/i,afternoon:/ettermiddag/i,evening:/kveld/i,night:/natt/i}},defaultParseWidth:`any`})},options:{weekStartsOn:1,firstWeekContainsDate:4}},N=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Wn=`fwc-datetime`,Gn={date:`PP`,datetime:`PPpp`,time:`p`,iso:`yyyy-MM-dd'T'HH:mm:ssXXX`},Kn={"en-GB":Rn,enGB:Rn,"en-US":un,enUS:un,nb:Un,"nb-NO":Un,no:Un};function qn(e){return e?Kn[e]??Kn[e.replace(`_`,`-`)]??Rn:Rn}function P(e){if(e==null||e===``)return;let t=e instanceof Date?e:new Date(e);return Ut(t)?t:void 0}var Jn={fromAttribute(e){return P(e)},toAttribute(e){let t=P(e);return t?t.toISOString():null}},Yn={fromAttribute(e){if(e)return e in Gn?Gn[e]:e}},F=class extends c{constructor(){super(...arguments),this.date=new Date,this.locale=`en-GB`}get resolvedDate(){return P(this.date)}get formatted(){let e=this.resolvedDate;if(!e)return``;let t=this.format??`datetime`,n=t in Gn?Gn[t]:t,r=qn(this.locale);try{return Pn(e,n,{locale:r})}catch{return Pn(e,n,{locale:r,useAdditionalWeekYearTokens:!0,useAdditionalDayOfYearTokens:!0})}}createRenderRoot(){return this}render(){let e=this.resolvedDate?.toISOString();return i`<time datetime=${m(e)}>${this.formatted}</time>`}};N([a({reflect:!0,converter:Jn})],F.prototype,`date`,void 0),N([a({type:String,converter:Yn})],F.prototype,`format`,void 0),N([a({type:String})],F.prototype,`locale`,void 0);function Xn(){typeof customElements<`u`&&!customElements.get(`fwc-datetime`)&&customElements.define(Wn,F)}var I=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Zn=`fwc-daterange`,Qn={fromAttribute(e){return P(e)},toAttribute(e){let t=P(e);return t?t.toISOString():null}},L=class extends c{constructor(){super(...arguments),this.from=new Date,this.variant=`datetime`,this.locale=`en-GB`,this.seconds=!1,this.weekstart=1,this.suffix=!1,this.capitalize=!1}createRenderRoot(){return this}get fromDate(){return P(this.from)??new Date}get toDate(){return P(this.to)}formatText(e){return this.capitalize&&e.length>0?e.charAt(0).toUpperCase()+e.slice(1):e}get distance(){return this.formatText(In(this.fromDate,this.toDate??new Date,{locale:qn(this.locale),addSuffix:this.suffix,includeSeconds:this.seconds}))}get relative(){return this.formatText(Ln(this.fromDate,this.toDate??new Date,{locale:qn(this.locale),weekStartsOn:this.weekstart}))}render(){let e=this.format!==void 0&&this.variant===`datetime`?`datetime`:this.variant;if(e===`distance`)return i`<span>${this.distance}</span>`;if(e===`relative`)return i`<span>${this.relative}</span>`;let n=this.toDate;return i`
      <fwc-datetime
        .date=${this.fromDate}
        locale=${this.locale}
        format=${m(this.format)}
      ></fwc-datetime>
      ${n?i`
              <span aria-hidden="true"> – </span>
              <fwc-datetime
                .date=${n}
                locale=${this.locale}
                format=${m(this.format)}
              ></fwc-datetime>
            `:t}
    `}};I([a({converter:Qn})],L.prototype,`from`,void 0),I([a({converter:Qn})],L.prototype,`to`,void 0),I([a({type:String,reflect:!0})],L.prototype,`variant`,void 0),I([a({type:String})],L.prototype,`format`,void 0),I([a({type:String,reflect:!0})],L.prototype,`locale`,void 0),I([a({type:Boolean})],L.prototype,`seconds`,void 0),I([a({type:Number})],L.prototype,`weekstart`,void 0),I([a({type:Boolean})],L.prototype,`suffix`,void 0),I([a({type:Boolean})],L.prototype,`capitalize`,void 0);function $n(){Xn(),typeof customElements<`u`&&!customElements.get(`fwc-daterange`)&&customElements.define(Zn,L)}Xn(),$n();var er=u({tagName:Wn,elementClass:F,react:y}),tr=u({tagName:Zn,elementClass:L,react:y}),R=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nr=`fwc-dialog`,rr={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},z=class extends c{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.closable=!0,this.size=`md`,this.hasHeaderSlot=!1,this.hasActionsSlot=!1,this.isSyncingClose=!1,this.handleDocumentKeyDown=e=>{this.open&&e.key===`Escape`&&(e.preventDefault(),this.handleEscapeAttempt())}}static{this.styles=r`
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
    `}};R([a({type:Boolean,reflect:!0})],z.prototype,`open`,void 0),R([a({converter:rr,reflect:!0})],z.prototype,`dismissible`,void 0),R([a({attribute:`is-dismissable`,converter:rr})],z.prototype,`isDismissable`,null),R([a({converter:rr,reflect:!0})],z.prototype,`closable`,void 0),R([a({attribute:`show-close`,converter:rr})],z.prototype,`showClose`,null),R([a({type:String,reflect:!0})],z.prototype,`size`,void 0),R([a({type:String})],z.prototype,`heading`,void 0),R([n()],z.prototype,`hasHeaderSlot`,void 0),R([n()],z.prototype,`hasActionsSlot`,void 0),R([g(`dialog.dialog`)],z.prototype,`dialogEl`,void 0);function ir(){fe(),typeof customElements<`u`&&!customElements.get(`fwc-dialog`)&&customElements.define(nr,z)}ir();var ar=u({tagName:nr,elementClass:z,react:y,events:{onClose:`close`,onFusionClose:`fusion-close`,onCancel:`cancel`}});function or({children:e,...t}){return(0,S.jsx)(`div`,{slot:`header`,...t,children:e})}function sr({children:e,style:t,...n}){return(0,S.jsx)(`h2`,{style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...t},...n,children:e})}function cr({children:e,scrollable:t,...n}){return(0,S.jsx)(`div`,{...n,children:e})}var lr=cr;function ur({children:e,style:t,...n}){return(0,S.jsx)(`div`,{slot:`actions`,style:{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:`var(--eds-spacing-horizontal-xs, 8px)`,...t},...n,children:e})}var dr=Object.assign(ar,{Header:or,Title:sr,CustomContent:cr,Content:lr,Actions:ur}),fr=u({tagName:Oe,elementClass:Te,react:y}),B=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},pr=`fwc-icon-button-toggle`,V=class extends c{constructor(){super(...arguments),this.on=!1,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.ariaLabel=null}static{this.styles=r`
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
        aria-label=${m(n??void 0)}
        @click=${this.handleClick}
      >
        ${this.on?i`<slot name="onIcon">${e?i`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`:i`<slot name="offIcon">${e?i`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`}
      </button>
    `}};B([a({type:Boolean,reflect:!0})],V.prototype,`on`,void 0),B([a({type:String,attribute:`on-icon`})],V.prototype,`onIcon`,void 0),B([a({type:String,attribute:`off-icon`})],V.prototype,`offIcon`,void 0),B([a({type:String,reflect:!0})],V.prototype,`color`,void 0),B([a({type:String,attribute:`on-color`})],V.prototype,`onColor`,void 0),B([a({type:String,attribute:`off-color`})],V.prototype,`offColor`,void 0),B([a({type:String,reflect:!0})],V.prototype,`size`,void 0),B([a({type:Boolean,reflect:!0})],V.prototype,`rounded`,void 0),B([a({type:Boolean,reflect:!0})],V.prototype,`disabled`,void 0),B([a({type:String,attribute:`aria-label`})],V.prototype,`ariaLabel`,void 0),B([a({type:String,attribute:`aria-label-on`})],V.prototype,`ariaLabelOn`,void 0),B([a({type:String,attribute:`aria-label-off`})],V.prototype,`ariaLabelOff`,void 0);function mr(){l(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button-toggle`)&&customElements.define(pr,V)}fe(),mr();var hr=u({tagName:ge,elementClass:he,react:y,events:{onFusionClick:`fusion-click`}}),gr=u({tagName:pr,elementClass:V,react:y,events:{onChange:`change`}}),_r=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},vr=`fwc-intersection`,yr=e=>{if(!e)return;let t=e.split(`,`).map(e=>Number.parseFloat(e.trim())).filter(e=>!Number.isNaN(e));if(t.length!==0)return t.length===1?t[0]:t},br=class extends c{constructor(){super(...arguments),this.disabled=!1,this.once=!1}get intersected(){return this.hasAttribute(`intersected`)}get options(){return{rootMargin:this.margin,threshold:this.threshold}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.disabled||this.attachObserver()}disconnectedCallback(){super.disconnectedCallback(),this.detachObserver()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`disabled`,`margin`,`threshold`].includes(e)&&t!==n&&(this.disabled?this.detachObserver():this.isConnected&&this.attachObserver())}attachObserver(){this.detachObserver(),typeof IntersectionObserver<`u`&&(this.observer=new IntersectionObserver(e=>{let t=e[0];if(!t)return;t.isIntersecting?(this.setAttribute(`intersected`,``),this.once&&this.detachObserver()):this.removeAttribute(`intersected`);let n={entry:t,intersected:t.isIntersecting};this.dispatchEvent(new CustomEvent(`intersect`,{detail:n,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-intersect`,{detail:n,bubbles:!0,composed:!0}))},this.options),this.observer.observe(this))}detachObserver(){this.observer?.disconnect(),this.observer=void 0}};_r([a({type:Boolean,reflect:!0})],br.prototype,`disabled`,void 0),_r([a({type:Boolean,reflect:!0})],br.prototype,`once`,void 0),_r([a({type:String})],br.prototype,`margin`,void 0),_r([a({converter:{fromAttribute:yr}})],br.prototype,`threshold`,void 0);function xr(){typeof customElements<`u`&&!customElements.get(`fwc-intersection`)&&customElements.define(vr,br)}xr();var Sr=u({tagName:vr,elementClass:br,react:y,events:{onIntersect:`intersect`}}),Cr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},wr=`fwc-layout`,Tr=class extends c{constructor(){super(...arguments),this.sidebar=!1}static{this.styles=r`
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
    `}};Cr([a({type:Boolean,reflect:!0})],Tr.prototype,`sidebar`,void 0);function Er(){typeof customElements<`u`&&!customElements.get(`fwc-layout`)&&customElements.define(wr,Tr)}Er();var Dr=u({tagName:wr,elementClass:Tr,react:y}),Or=u({tagName:Ke,elementClass:Fe,react:y,events:{onAction:`action`,onSelected:`selected`}}),kr=u({tagName:Ne,elementClass:Je,react:y}),Ar=u({tagName:qe,elementClass:Ye,react:y}),jr=u({tagName:He,elementClass:Be,react:y});Ae();var Mr=u({tagName:Ce,elementClass:Ee,react:y,events:{onAction:`action`,onOpened:`opened`,onClosed:`closed`}}),Nr=`fwc-page`,Pr=class extends c{static{this.styles=r`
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
    `}};function Fr(){typeof customElements<`u`&&!customElements.get(`fwc-page`)&&customElements.define(Nr,Pr)}var Ir=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Lr=`fwc-page-header`,Rr=class extends c{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=r`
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
    `}};Ir([a({type:Boolean,reflect:!0})],Rr.prototype,`collapsed`,void 0);function zr(){typeof customElements<`u`&&!customElements.get(`fwc-page-header`)&&customElements.define(Lr,Rr)}Fr(),zr();var Br=u({tagName:Nr,elementClass:Pr,react:y}),Vr=u({tagName:Lr,elementClass:Rr,react:y}),Hr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ur=`fwc-picture`,H=class extends c{constructor(){super(...arguments),this.src=``,this.alt=``,this.position=`center`,this.cover=!1,this.lazy=!1,this.hasLoaded=!1,this.hasError=!1}static{this.styles=r`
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
    `}};Hr([a({type:String})],H.prototype,`src`,void 0),Hr([a({type:String})],H.prototype,`alt`,void 0),Hr([a({type:String,reflect:!0})],H.prototype,`position`,void 0),Hr([a({type:Boolean,reflect:!0})],H.prototype,`cover`,void 0),Hr([a({type:Boolean,reflect:!0})],H.prototype,`lazy`,void 0),Hr([n()],H.prototype,`hasLoaded`,void 0),Hr([n()],H.prototype,`hasError`,void 0),Hr([n()],H.prototype,`width`,void 0),Hr([n()],H.prototype,`height`,void 0);function Wr(){typeof customElements<`u`&&!customElements.get(`fwc-picture`)&&customElements.define(Ur,H)}Wr();var Gr=u({tagName:Ur,elementClass:H,react:y}),U=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},W=`fwc-popover`,G=class extends c{constructor(){super(...arguments),this.placement=`bottom`,this.disabled=!1,this.show=!1,this.flip=!0,this.offset=[0,8],this.triggers=[`click`],this.handleDocumentPointerDown=e=>{this.show&&(e.composedPath().includes(this)||this.setVisible(!1))}}static{this.styles=r`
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
  `}disconnectedCallback(){super.disconnectedCallback(),this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown)}updated(e){(e.has(`show`)||e.has(`disabled`)||e.has(`placement`)||e.has(`flip`)||e.has(`offset`))&&(this.show&&!this.disabled?(this.startPositioning(),document.addEventListener(`pointerdown`,this.handleDocumentPointerDown)):(this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown)))}startPositioning(){if(this.stopPositioning(),!this.anchorEl||!this.popoverEl)return;let e=this.anchorEl,t=this.popoverEl,n=()=>{let[n,r]=this.offset??[0,8],i=[Pe({mainAxis:r,crossAxis:n}),...this.flip?[We()]:[],ze({padding:8})];Ve(e,t,{placement:this.placement,strategy:`fixed`,middleware:i}).then(({x:e,y:n})=>{t.style.left=`${e}px`,t.style.top=`${n}px`})};this.cleanupAutoUpdate=Me(e,t,n),n()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}setVisible(e){this.disabled||this.show===e||(this.show=e,this.dispatchEvent(new CustomEvent(`toggle`,{detail:{show:this.show},bubbles:!0,composed:!0})))}handleClick(){this.triggers.includes(`click`)&&this.setVisible(!this.show)}handleMouseEnter(){this.triggers.includes(`hover`)&&this.setVisible(!0)}handleMouseLeave(){this.triggers.includes(`hover`)&&this.setVisible(!1)}render(){let e=this.show&&!this.disabled;return i`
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
    `}};U([a({type:String,reflect:!0})],G.prototype,`placement`,void 0),U([a({type:Boolean,reflect:!0})],G.prototype,`disabled`,void 0),U([a({type:Boolean,reflect:!0})],G.prototype,`show`,void 0),U([a({type:Boolean,reflect:!0})],G.prototype,`flip`,void 0),U([a({attribute:!1})],G.prototype,`offset`,void 0),U([a({attribute:!1})],G.prototype,`triggers`,void 0),U([g(`.anchor`)],G.prototype,`anchorEl`,void 0),U([g(`.popover`)],G.prototype,`popoverEl`,void 0);function Kr(){typeof customElements<`u`&&!customElements.get(`fwc-popover`)&&customElements.define(W,G)}Kr();var qr=u({tagName:W,elementClass:G,react:y,events:{onOpen:`open`,onClose:`close`}});je();var Jr=u({tagName:Re,elementClass:Le,react:y,events:{onFusionChange:`fusion-change`}}),Yr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Xr=`fwc-ripple`,Zr=class extends c{constructor(){super(...arguments),this.primary=!1,this.accent=!1,this.unbounded=!1,this.activated=!1,this.selected=!1,this.disabled=!1}static{this.styles=r`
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
  `}trigger(e,t){if(this.disabled)return;let n=this.shadowRoot?.querySelector(`.surface`);if(!n)return;let r=this.getBoundingClientRect(),i=Math.max(r.width,r.height,24),a=document.createElement(`span`);a.className=`wave`,a.style.width=`${i}px`,a.style.height=`${i}px`;let o=(e??r.width/2)-i/2,s=(t??r.height/2)-i/2;a.style.left=`${o}px`,a.style.top=`${s}px`,n.append(a),a.addEventListener(`animationend`,()=>a.remove(),{once:!0})}render(){return i`<span class="surface" part="surface" aria-hidden="true"></span>`}};Yr([a({type:Boolean,reflect:!0})],Zr.prototype,`primary`,void 0),Yr([a({type:Boolean,reflect:!0})],Zr.prototype,`accent`,void 0),Yr([a({type:Boolean,reflect:!0})],Zr.prototype,`unbounded`,void 0),Yr([a({type:Boolean,reflect:!0})],Zr.prototype,`activated`,void 0),Yr([a({type:Boolean,reflect:!0})],Zr.prototype,`selected`,void 0),Yr([a({type:Boolean,reflect:!0})],Zr.prototype,`disabled`,void 0);function Qr(){typeof customElements<`u`&&!customElements.get(`fwc-ripple`)&&customElements.define(Xr,Zr)}Qr();var $r=u({tagName:Xr,elementClass:Zr,react:y}),K=class extends $e{};K.directiveName=`unsafeSVG`,K.resultType=2;var ei=Qe(K),ti=class e extends CustomEvent{static{this.eventName=`select`}constructor(t){super(e.eventName,t)}},ni=`fusion-searchable-dropdown-connect`,ri=class e extends CustomEvent{static{this.eventName=ni}constructor(t){super(e.eventName,t)}},ii=class{#e;#t;#n;#r;constructor(e){this._isOpen=!1,this.#n=``,this.#r=[],this.updateResolver=e=>{this.resolver=e,e?.initialResult&&(this.#r=e.initialResult),e?.closeHandler&&(this.#e=e.closeHandler),e&&this.task.run([this.#n]),this.#t.requestUpdate()},this._handleGlobalClick=e=>{(e.composedPath?.()??[]).includes(this.#t)||e.target&&e.target!==this.#t&&(this.isOpen=!1)},this._handleGlobalKeyUp=e=>{e.key===`Escape`?this.#t.textInputElement&&(this.isOpen=!1):e.key===`Tab`&&document.activeElement?.id!==this.#t.id&&(this.isOpen=!1)},this.closeClick=e=>{if(e.type===`keydown`){let t=e;if(t.key!==`Enter`&&t.key!==`Space`&&t.key!==` `)return;this.#t.trailingIconElement?.blur()}this.#t.textInputElement?.blur(),this.#t.selectedItems.clear(),this.setHostValue(),this.#n=``,this.isOpen=!1,this.#e&&this.#e(e);let t=new CustomEvent(`dropdownClosed`,{detail:{date:Date.now()},bubbles:!0,composed:!0});this.#t.dispatchEvent(t)},this.#t=e,this.#t.addController(this),this.handleSelect=this.handleSelect.bind(this),this.handleKeyup=this.handleKeyup.bind(this),this.task=new ye(this.#t,async([e])=>{if(!this.resolver?.searchQuery)return[];let t;return e?(t=await this.resolver.searchQuery(e),t.length||(t=[{id:`no-result`,title:this.#t.noContentText,isDisabled:!0}])):t=this.#r.length?this.#r:[{id:`initial`,title:this.#t.initialText,isDisabled:!0}],this.result=t,t},()=>[this.#n])}hostConnected(){requestAnimationFrame(()=>{this.#t.textInputElement&&this.#t.autofocus&&this.#t.textInputElement.focus()});let e=new ri({detail:{disconnectedCallback:e=>{this.disconnectProvider=e},updateResolver:this.updateResolver},bubbles:!0,composed:!0,cancelable:!1});this.#t.dispatchEvent(e),document.body.addEventListener(`click`,this._handleGlobalClick)}hostDisconnected(){this.disconnectProvider&&this.disconnectProvider(),this.timer&&clearTimeout(this.timer),document.body.removeEventListener(`click`,this._handleGlobalClick),document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp)}updateSelectedByProp(){let{selectedId:e}=this.#t;if(this.#t.selectedItems.clear(),e){let t=this.flatResult.find(t=>t.id===e);t&&this.#t.selectedItems.add(t.id)}this.setHostValue()}setHostValue(){this.#t.value=this.allSelectedItems.map(e=>e.title).join(`, `)}get allSelectedItems(){return this.flatResult.filter(e=>this.#t.selectedItems.has(e.id))}get flatResult(){return this.result?this.result.reduce((e,t)=>t.type===`divider`?e:t.type===`section`&&t.children?(e.push(...t.children),e):(e.push(t),e),[]):[]}handleSelect(e){if(e.stopPropagation(),e.explicitOriginalTarget&&e.explicitOriginalTarget.type===`checkbox`)return;let t=this.flatResult;if(!t.length)return;let n=t[e.detail.index];if(!n?.id)return;let{id:r}=n;this.#t.selectedItems.has(r)?this.#t.selectedItems.delete(r):(this.#t.multiple||this.#t.selectedItems.clear(),this.#t.selectedItems.add(r)),this.setHostValue(),this.#t.multiple||(this.isOpen=!1),this.#t.dispatchEvent(new ti({detail:{selected:this.allSelectedItems},bubbles:!0,composed:!0}))}set isOpen(e){this._isOpen=e,this.#t.selectedItems.size&&this.task.run(),this._isOpen?document.body.addEventListener(`keyup`,this._handleGlobalKeyUp):(document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp),this.#t.textInputElement?.blur()),this.#t.requestUpdate()}get isOpen(){return this._isOpen}handleKeyup(e){let t=e.target;if(e.key===`ArrowDown`||e.key===`Enter`){this._isOpen&&this.result?.length&&this.#t.listElement?.focusItemAtIndex(0);return}this.timer&&clearTimeout(this.timer);let n=(t?.value??``).trim().toLowerCase();this.timer=setTimeout(()=>{this.#n=n,this.#t.requestUpdate()},250)}search(e){return this.#n=e.trim().toLowerCase(),this.task.run([this.#n])}},ai=`fwc-searchable-dropdown-provider`,oi=class extends c{#e;#t;get resolver(){return this.#e}set resolver(e){this.#e=e,this.connectResolver(e)}constructor(){super(),this.#t=new Set,this.handleConnect=e=>{e.stopPropagation();let{updateResolver:t,disconnectedCallback:n}=e.detail;this.#t.add(t),n(()=>{this.#t.delete(t)}),t(this.#e)},this.addEventListener(ni,this.handleConnect)}connectedCallback(){super.connectedCallback(),this.addEventListener(ni,this.handleConnect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(ni,this.handleConnect)}connectResolver(e){this.#e=e;for(let t of this.#t)t(e)}render(){return i`<slot></slot>`}};function si(){typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown-provider`)&&customElements.define(ai,oi)}var q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ci=`fwc-searchable-dropdown`,J=class extends c{static{this.styles=[xe]}static get observedAttributes(){return[...super.observedAttributes,`select-text-on-focus`,`leading-icon`,`trailing-icon`,`dropdown-height`,`initial-text`,`no-content-text`,`selected-id`]}attributeChangedCallback(e,t,n){e===`select-text-on-focus`?this.selectTextOnFocus=n!==null&&n!==`false`:e===`leading-icon`&&n!==null?this.leadingIcon=n:e===`trailing-icon`&&n!==null?this.trailingIcon=n:e===`dropdown-height`&&n!==null?this.dropdownHeight=n:e===`initial-text`&&n!==null?this.initialText=n:e===`no-content-text`&&n!==null?this.noContentText=n:e===`selected-id`&&(this.selectedId=n??void 0),super.attributeChangedCallback(e,t,n)}constructor(){super(),this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=``,this.trailingIcon=`close`,this.value=``,this.variant=`page`,this.selectedItems=new Set,this.controller=new ii(this)}updated(e){super.updated(e),e.has(`resolver`)&&this.resolver&&this.controller.updateResolver(this.resolver),e.has(`selectedId`)&&this.controller.updateSelectedByProp()}renderResultItem(e){let n=!!e.subTitle,r=e.meta||this.meta,a=e.graphic||this.graphic;return e.type===`divider`?i`<fwc-divider color="medium"></fwc-divider>`:r===`check`?i`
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
    `}renderItemGraphic(e,n){return e?n===`inline-svg`?i`<span slot="graphic">${ei(e)}</span>`:n===`inline-html`?i`<span slot="graphic">${Ze(e)}</span>`:i`<fwc-icon slot="graphic" icon=${e}></fwc-icon>`:t}renderItemMeta(e,n){return e?n===`inline-svg`?i`<span slot="meta">${ei(e)}</span>`:n===`inline-html`?i`<span slot="meta">${Ze(e)}</span>`:i`<fwc-icon slot="meta" icon=${e}></fwc-icon>`:t}renderResult(e){return i`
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
          icon=${m(this.leadingIcon)}
          label=${m(this.label)}
          placeholder=${m(this.placeholder)}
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
    `}};q([a({type:Boolean,reflect:!0})],J.prototype,`autofocus`,void 0),q([a({type:Boolean})],J.prototype,`selectTextOnFocus`,void 0),q([a({type:Boolean})],J.prototype,`disabled`,void 0),q([a({type:String})],J.prototype,`dropdownHeight`,void 0),q([a({type:String})],J.prototype,`graphic`,void 0),q([a({type:String})],J.prototype,`initialText`,void 0),q([a({type:String})],J.prototype,`noContentText`,void 0),q([a({type:String})],J.prototype,`label`,void 0),q([a({type:String})],J.prototype,`leadingIcon`,void 0),q([a({type:String})],J.prototype,`meta`,void 0),q([a({type:Boolean})],J.prototype,`multiple`,void 0),q([a({type:String})],J.prototype,`placeholder`,void 0),q([a({type:String})],J.prototype,`selectedId`,void 0),q([a({type:String})],J.prototype,`trailingIcon`,void 0),q([a({type:String})],J.prototype,`value`,void 0),q([a({type:String})],J.prototype,`variant`,void 0),q([a({attribute:!1})],J.prototype,`resolver`,void 0),q([g(`fwc-textinput`)],J.prototype,`textInputElement`,void 0),q([g(`fwc-list`)],J.prototype,`listElement`,void 0),q([g(`fwc-icon[slot="trailing"]`)],J.prototype,`trailingIconElement`,void 0);function li(){Se(),l(),Ie(),me(),Ue(),si(),typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown`)&&customElements.define(ci,J)}si(),li();var ui=u({tagName:ai,elementClass:oi,react:y}),di=u({tagName:ci,elementClass:J,react:y,events:{onSelect:`select`}}),fi=u({tagName:f,elementClass:p,react:y,events:{onSelected:`selected`,onChange:`change`}}),Y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},pi=`fwc-side-sheet`,mi=480,hi=24,gi={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},X=class extends c{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.animated=!0,this.modal=!0,this.minWidth=mi,this.enableFullscreen=!1,this.panelWidth=mi,this.resizing=!1,this.fullscreen=!1,this.hasTitleSlot=!1,this.hasSubtitleSlot=!1,this.hasIndicatorSlot=!1,this.dragStartX=0,this.dragStartWidth=mi,this.handleDocumentKeyDown=e=>{this.open&&this.dismissible&&e.key===`Escape`&&(e.preventDefault(),this.requestClose(`escape`))},this.handleFullscreenChange=()=>{typeof document<`u`&&(!document.fullscreenElement&&this.fullscreen&&this.panelEl?this.fullscreen=!1:document.fullscreenElement===this.panelEl&&(this.fullscreen=!0))},this.handleWindowPointerMove=e=>{if(!this.resizing)return;let t=this.dragStartX-e.clientX;this.panelWidth=this.clampWidth(this.dragStartWidth+t)},this.handleWindowPointerUp=()=>{this.stopPointerResize(!0)}}static{this.styles=r`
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
        style=${we(r)}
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
                        style=${we({backgroundColor:this.indicatorColor})}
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
    `}};Y([a({type:Boolean,reflect:!0})],X.prototype,`open`,void 0),Y([a({attribute:`is-open`,converter:gi})],X.prototype,`isOpen`,null),Y([a({converter:gi,reflect:!0})],X.prototype,`dismissible`,void 0),Y([a({attribute:`is-dismissable`,converter:gi})],X.prototype,`isDismissable`,null),Y([a({attribute:`animate`,converter:gi,reflect:!0})],X.prototype,`animated`,void 0),Y([a({converter:gi,reflect:!0})],X.prototype,`modal`,void 0),Y([a({type:Number,attribute:`min-width`})],X.prototype,`minWidth`,void 0),Y([a({type:Number})],X.prototype,`width`,void 0),Y([a({type:Number,attribute:`max-width`})],X.prototype,`maxWidth`,void 0),Y([a({type:Boolean,attribute:`enable-fullscreen`,reflect:!0})],X.prototype,`enableFullscreen`,void 0),Y([a({type:String})],X.prototype,`heading`,void 0),Y([a({type:String,attribute:`sub-heading`})],X.prototype,`subHeading`,void 0),Y([a({type:String,attribute:`indicator-color`})],X.prototype,`indicatorColor`,void 0),Y([n()],X.prototype,`panelWidth`,void 0),Y([n()],X.prototype,`resizing`,void 0),Y([n()],X.prototype,`fullscreen`,void 0),Y([n()],X.prototype,`hasTitleSlot`,void 0),Y([n()],X.prototype,`hasSubtitleSlot`,void 0),Y([n()],X.prototype,`hasIndicatorSlot`,void 0),Y([g(`.panel`)],X.prototype,`panelEl`,void 0);function _i(){o({fullscreen:s,fullscreen_exit:ee}),fe(),typeof customElements<`u`&&!customElements.get(`fwc-side-sheet`)&&customElements.define(pi,X)}_i();var vi=u({tagName:pi,elementClass:X,react:y,events:{onClose:`close`,onFusionClose:`fusion-close`,onResize:`resize`,onFusionResize:`fusion-resize`}}),yi=y.forwardRef(function({animate:e,animated:t,...n},r){let i=e??t;return(0,S.jsx)(vi,{ref:r,...n,animated:i})});function bi({title:e,children:t,style:n,...r}){return(0,S.jsx)(`h2`,{slot:`title`,style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...n},...r,children:e??t})}function xi({subTitle:e,children:t,style:n,...r}){return(0,S.jsx)(`p`,{slot:`subtitle`,style:{margin:0,fontSize:`0.75rem`,lineHeight:1.4,color:`var(--eds-color-text-neutral-subtle, #565656)`,...n},...r,children:e??t})}function Si({children:e,style:t,...n}){return(0,S.jsx)(`div`,{slot:`actions`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-3xs, 4px)`,...t},...n,children:e})}function Ci({children:e,...t}){return(0,S.jsx)(`div`,{...t,children:e})}function wi({color:e,style:t,...n}){return(0,S.jsx)(`span`,{slot:`indicator`,style:{display:`block`,width:`8px`,height:`3rem`,marginInlineEnd:`var(--eds-spacing-horizontal-md, 1rem)`,borderRadius:`2px`,backgroundColor:e??`var(--eds-color-bg-accent-fill-emphasis-default, #007079)`,flexShrink:0,...t},...n})}var Ti=Object.assign(yi,{Title:bi,SubTitle:xi,Actions:Si,Content:Ci,Indicator:wi});pe(),ve();var Ei=u({tagName:be,elementClass:_e,react:y}),Di=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Oi=`fwc-step`,ki=class extends c{constructor(){super(...arguments),this.stepKey=``,this.title=``,this.disabled=!1,this.done=!1,this.active=!1}static{this.styles=r`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tabpanel`),this.hidden=!this.active}willUpdate(e){e.has(`active`)&&(this.hidden=!this.active)}updated(e){super.updated(e),(e.has(`stepKey`)||e.has(`title`)||e.has(`description`)||e.has(`disabled`)||e.has(`done`)||e.has(`position`)||e.has(`badge`))&&this.dispatchEvent(new CustomEvent(`fwc-step-updated`,{bubbles:!0,composed:!0}))}getCustomBadgeText(){return this.badge?this.badge:this.querySelector(`[slot="badge"]`)?.textContent?.trim()||void 0}handleBadgeSlotChange(){this.dispatchEvent(new CustomEvent(`fwc-step-updated`,{bubbles:!0,composed:!0}))}render(){return i`
      <div class="badge-slot-sink" aria-hidden="true">
        <slot name="badge" @slotchange=${this.handleBadgeSlotChange}></slot>
      </div>
      <slot></slot>
    `}};Di([a({type:String,reflect:!0,attribute:`step-key`})],ki.prototype,`stepKey`,void 0),Di([a({type:String,reflect:!0})],ki.prototype,`title`,void 0),Di([a({type:String,reflect:!0})],ki.prototype,`description`,void 0),Di([a({type:Boolean,reflect:!0})],ki.prototype,`disabled`,void 0),Di([a({type:Boolean,reflect:!0})],ki.prototype,`done`,void 0),Di([a({type:Number,reflect:!0})],ki.prototype,`position`,void 0),Di([a({type:String,reflect:!0})],ki.prototype,`badge`,void 0),Di([a({type:Boolean,reflect:!0})],ki.prototype,`active`,void 0);function Ai(){typeof customElements<`u`&&!customElements.get(`fwc-step`)&&customElements.define(Oi,ki)}var ji=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Mi=`fwc-stepper`,Ni=class extends c{constructor(){super(...arguments),this.forceOrder=!1,this.hideNavButtons=!1,this.verticalSteps=!1,this.horizontalTitle=!1,this.divider=!1,this.currentStepKey=``,this.stepsVersion=0,this.handleStepUpdated=e=>{e.stopPropagation(),this.stepsVersion+=1}}static{this.styles=r`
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
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-step-updated`,this.handleStepUpdated)}disconnectedCallback(){this.removeEventListener(`fwc-step-updated`,this.handleStepUpdated),super.disconnectedCallback()}willUpdate(e){e.has(`stepKey`)&&this.stepKey!==void 0?this.currentStepKey=this.stepKey:e.has(`initialStepKey`)&&this.stepKey===void 0&&!this.currentStepKey&&this.initialStepKey&&(this.currentStepKey=this.initialStepKey)}updated(){this.syncStepElements()}get activeStepKey(){return this.stepKey===void 0?this.currentStepKey?this.currentStepKey:this.initialStepKey?this.initialStepKey:this.getStepElements()[0]?.stepKey??``:this.stepKey}next(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.find(e=>e.position>t.position&&!e.disabled);n&&this.selectStep(n.key)}previous(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.filter(e=>e.position<t.position&&!e.disabled),r=n[n.length-1];r&&this.selectStep(r.key)}goToStep(e){let t=this.getResolvedSteps().find(t=>t.key===e);t&&!t.disabled&&this.selectStep(t.key)}handleSlotChange(){let e=this.getStepElements();if(!this.currentStepKey&&this.stepKey===void 0){let t=this.initialStepKey&&e.some(e=>e.stepKey===this.initialStepKey)?this.initialStepKey:e[0]?.stepKey??``;t&&(this.currentStepKey=t)}this.stepsVersion+=1,this.syncStepElements()}getStepElements(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===Oi)}getResolvedSteps(){let e=this.getStepElements(),t=this.activeStepKey,n=e.findIndex(e=>e.stepKey===t),r=n===-1?0:n,i=r+1;return e.map((e,t)=>{let n=e.position??t+1,a=t===r,o=this.forceOrder?n<i:!!e.done;return{element:e,key:e.stepKey||`step-${n}`,title:e.title,description:e.description,position:n,disabled:!!e.disabled,done:o,active:a,customBadge:e.getCustomBadgeText()}})}syncStepElements(){let e=this.getResolvedSteps();for(let t of e)t.element.active!==t.active&&(t.element.active=t.active)}selectStep(e){let t=this.getResolvedSteps(),n=t.find(t=>t.key===e);if(!n||n.disabled||n.key===this.activeStepKey)return;this.stepKey===void 0&&(this.currentStepKey=e);let r=t.map(e=>({key:e.key,position:e.position,disabled:e.disabled,done:this.forceOrder?e.position<n.position:e.done}));this.dispatchEvent(new CustomEvent(`change`,{detail:{stepKey:e,allSteps:r},bubbles:!0,composed:!0}))}handleStepClick(e){this.forceOrder||e.disabled||this.selectStep(e.key)}renderBadge(e){let t=e.disabled?`disabled`:e.active?`active`:e.done?`done`:`default`,n=e.customBadge?e.customBadge:e.done?i`<fwc-icon name="done"></fwc-icon>`:e.position;return i`
      <span class="badge" part="badge" data-state=${t} aria-hidden="true">
        ${n}
      </span>
    `}renderMeta(e){return i`
      <span class="meta" part="meta">
        <span
          class="step-title"
          part="title"
          data-active=${e.active?`true`:`false`}
          data-disabled=${e.disabled?`true`:`false`}
        >
          ${e.title}
        </span>
        ${e.description?i`
                <span
                  class="step-description"
                  part="description"
                  data-disabled=${e.disabled?`true`:`false`}
                >
                  ${e.description}
                </span>
              `:t}
      </span>
    `}renderStepItem(e,n,r){let a=n===0,o=n===r.length-1,s=n>0?r[n-1]:void 0,c=!this.forceOrder&&!e.disabled;return this.verticalSteps?i`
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
              ${o?t:i`
                      <span
                        class="connector-vertical ${e.done?`connector-vertical--done`:``}"
                        aria-hidden="true"
                      ></span>
                    `}
            </span>
            ${this.renderMeta(e)}
          </button>
        </div>
      `:this.horizontalTitle?i`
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
          ${o?t:i`
                  <span
                    class="connector-inline ${e.done?`connector-inline--done`:``}"
                    aria-hidden="true"
                  ></span>
                `}
        </div>
      `:i`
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
              class="connector connector--before ${a?`connector--hidden`:``} ${!a&&s?.done?`connector--done`:``}"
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
    `}render(){this.stepsVersion;let e=this.getResolvedSteps(),n=e.find(e=>e.active),r=n?e.some(e=>e.position<n.position&&!e.disabled):!1,a=n?e.some(e=>e.position>n.position&&!e.disabled):!1;return i`
      <div class="container" part="container">
        <div class="header" part="header">
          ${this.hideNavButtons?t:i`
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
                      ?disabled=${!a}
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
    `}};ji([a({type:String,attribute:`step-key`})],Ni.prototype,`stepKey`,void 0),ji([a({type:String,attribute:`initial-step-key`})],Ni.prototype,`initialStepKey`,void 0),ji([a({type:Boolean,reflect:!0,attribute:`force-order`})],Ni.prototype,`forceOrder`,void 0),ji([a({type:Boolean,reflect:!0,attribute:`hide-nav-buttons`})],Ni.prototype,`hideNavButtons`,void 0),ji([a({type:Boolean,reflect:!0,attribute:`vertical-steps`})],Ni.prototype,`verticalSteps`,void 0),ji([a({type:Boolean,reflect:!0,attribute:`horizontal-title`})],Ni.prototype,`horizontalTitle`,void 0),ji([a({type:Boolean,reflect:!0})],Ni.prototype,`divider`,void 0),ji([n()],Ni.prototype,`currentStepKey`,void 0),ji([n()],Ni.prototype,`stepsVersion`,void 0);function Pi(){l(),Ai(),typeof customElements<`u`&&!customElements.get(`fwc-stepper`)&&customElements.define(Mi,Ni)}Pi(),Ai();var Fi=u({tagName:Mi,elementClass:Ni,react:y,events:{onStepChange:`change`}}),Ii=u({tagName:Oi,elementClass:ki,react:y});function Li({onChange:e,forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,children:c,className:l,style:ee}){let u=y.useCallback(t=>{e?.(t.detail.stepKey,t.detail.allSteps)},[e]);return(0,S.jsx)(Fi,{forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,onStepChange:u,className:l,style:ee,children:c})}function Ri({title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,children:s,className:c,style:l}){return(0,S.jsx)(Ii,{title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,className:c,style:l,children:s})}var zi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Bi=`fwc-tab`,Vi=0,Hi=class extends c{constructor(){super(...arguments),this.title=``,this.align=`left`,this.disabled=!1,this.active=!1,this.handleHostClick=e=>{this.disabled?(e.preventDefault(),e.stopPropagation()):this.dispatchEvent(new CustomEvent(`fwc-tab-select`,{detail:{tab:this},bubbles:!0,composed:!0}))}}static{this.styles=r`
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
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tab`),this.id||=(Vi+=1,`fwc-tab-${Vi}`),this.syncSlot(),this.syncAria(),this.addEventListener(`click`,this.handleHostClick)}disconnectedCallback(){this.removeEventListener(`click`,this.handleHostClick),super.disconnectedCallback()}willUpdate(){this.syncSlot(),this.syncAria()}syncSlot(){let e=this.align===`right`?`tab-right`:`tab`;this.getAttribute(`slot`)!==e&&this.setAttribute(`slot`,e)}syncAria(){this.setAttribute(`aria-selected`,this.active?`true`:`false`),this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`),this.setAttribute(`tabindex`,!this.disabled&&this.active?`0`:`-1`)}render(){return i`
      <span class="label" part="label">
        <slot>${this.title}</slot>
      </span>
    `}};zi([a({type:String,reflect:!0,attribute:`tab-key`})],Hi.prototype,`tabKey`,void 0),zi([a({type:String,reflect:!0})],Hi.prototype,`title`,void 0),zi([a({type:String,reflect:!0})],Hi.prototype,`align`,void 0),zi([a({type:Boolean,reflect:!0})],Hi.prototype,`disabled`,void 0),zi([a({type:Boolean,reflect:!0})],Hi.prototype,`active`,void 0);function Ui(){typeof customElements<`u`&&!customElements.get(`fwc-tab`)&&customElements.define(Bi,Hi)}var Wi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Gi=`fwc-tab-panel`,Ki=0,qi=class extends c{constructor(){super(...arguments),this.active=!1}static{this.styles=r`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      padding-top: var(--fwc-tab-panel-padding-top, var(--eds-spacing-vertical-md, 16px));
    }

    :host(:not([active])) {
      display: none;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`tabpanel`),this.id||=(Ki+=1,`fwc-tab-panel-${Ki}`),this.hasAttribute(`slot`)||this.setAttribute(`slot`,`panel`),this.syncVisibility()}willUpdate(){this.syncVisibility()}syncVisibility(){this.hidden=!this.active}render(){return i`<slot></slot>`}};Wi([a({type:String,reflect:!0,attribute:`tab-key`})],qi.prototype,`tabKey`,void 0),Wi([a({type:Boolean,reflect:!0})],qi.prototype,`active`,void 0);function Ji(){typeof customElements<`u`&&!customElements.get(`fwc-tab-panel`)&&customElements.define(Gi,qi)}var Yi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Xi=`fwc-tabs`,Zi={fromAttribute:e=>e!==null&&e!==`false`,toAttribute:e=>e?``:null},Qi=class extends c{constructor(){super(...arguments),this.activeIndex=0,this.variant=`default`,this.scrollable=!1,this.displayLine=!0,this.initializedUrlSync=!1,this.handlePopState=()=>{let e=this.readUrlParamValue();if(e===null)return;let t=this.resolveTabIndex(e);t!==-1&&t!==this.activeIndex&&this.activateIndex(t,{emit:!0,focus:!1,syncUrl:!1})},this.handleTabSelectEvent=e=>{e.stopPropagation();let t=this.getOrderedTabs().indexOf(e.detail.tab);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})},this.handleKeyDown=e=>{if(e.defaultPrevented)return;let t=this.getOrderedTabs();if(t.length===0)return;let n=e.composedPath(),r=this.shadowRoot?.querySelector(`[role="tablist"]`),i=t.findIndex(e=>n.includes(e));if(!(i!==-1||r&&n.includes(r)))return;let a=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0,o=i===-1?a:i,s;switch(e.key){case`ArrowRight`:s=this.findNextEnabledIndex(t,o,1);break;case`ArrowLeft`:s=this.findNextEnabledIndex(t,o,-1);break;case`Home`:s=t.findIndex(e=>!e.disabled);break;case`End`:for(let e=t.length-1;e>=0;--e)if(!t[e]?.disabled){s=e;break}break;case`Enter`:case` `:i!==-1&&!t[i]?.disabled&&(e.preventDefault(),this.activateIndex(i,{emit:!0,focus:!0}));return;default:return}s!==void 0&&s!==-1&&(e.preventDefault(),this.activateIndex(s,{emit:!0,focus:!0}))}}static{this.styles=r`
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
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.addEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.addEventListener(`popstate`,this.handlePopState)}disconnectedCallback(){this.removeEventListener(`fwc-tab-select`,this.handleTabSelectEvent),this.removeEventListener(`keydown`,this.handleKeyDown),typeof window<`u`&&window.removeEventListener(`popstate`,this.handlePopState),super.disconnectedCallback()}firstUpdated(){this.initializeFromUrlOrProps(),this.syncChildren()}updated(e){if(super.updated(e),e.has(`activeTab`)||e.has(`activeIndex`)||e.has(`urlParam`)){if(e.has(`urlParam`)&&this.urlParam&&!this.initializedUrlSync)this.initializeFromUrlOrProps();else if(e.has(`activeTab`)&&this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&e!==this.activeIndex&&(this.activeIndex=e)}else if(e.has(`activeIndex`)){let e=this.getOrderedTabs()[this.activeIndex];e&&(this.activeTab=e.tabKey??this.activeIndex)}this.syncChildren()}}selectTab(e){let t=this.resolveTabIndex(e);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})}getOrderedTabs(){let e=Array.from(this.children).filter(e=>e.tagName.toLowerCase()===Bi),t=[],n=[];for(let r of e)r.align===`right`?n.push(r):t.push(r);return[...t,...n]}getPanels(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===Gi)}resolveTabIndex(e){let t=this.getOrderedTabs();if(t.length===0)return-1;if(typeof e==`string`){let n=t.findIndex(t=>t.tabKey===e);if(n!==-1)return n;if(/^\d+$/.test(e)){let n=Number.parseInt(e,10);if(n>=0&&n<t.length)return n}return-1}return typeof e==`number`&&Number.isInteger(e)&&e>=0&&e<t.length?e:-1}readUrlParamValue(){if(!this.urlParam||typeof window>`u`)return null;try{return new URLSearchParams(window.location.search).get(this.urlParam)}catch{return null}}writeUrlParamValue(e){if(this.urlParam&&typeof window<`u`&&window.history?.replaceState)try{let t=new URL(window.location.href);t.searchParams.set(this.urlParam,e),window.history.replaceState(window.history.state,``,t.toString())}catch{}}initializeFromUrlOrProps(){let e=this.getOrderedTabs();if(e.length!==0){if(!this.initializedUrlSync&&this.urlParam){this.initializedUrlSync=!0;let t=this.readUrlParamValue();if(t!==null){let n=this.resolveTabIndex(t);if(n!==-1){this.activeIndex=n,this.activeTab=e[n]?.tabKey??n;return}}}if(this.activeTab!==void 0){let e=this.resolveTabIndex(this.activeTab);e!==-1&&(this.activeIndex=e)}else typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)||(this.activeIndex=0)}}handleSlotChange(){this.getOrderedTabs().length!==0&&(this.initializeFromUrlOrProps(),this.syncChildren())}activateIndex(e,t){let n=this.getOrderedTabs()[e];if(!n||n.disabled)return;let r=e!==this.activeIndex;this.activeIndex=e,this.activeTab=n.tabKey??e,this.syncChildren(),t.focus&&(n.focus(),n.scrollIntoView?.({block:`nearest`,inline:`nearest`})),t.syncUrl!==!1&&this.urlParam&&this.writeUrlParamValue(n.tabKey??String(e)),t.emit&&r&&this.dispatchEvent(new CustomEvent(`change`,{detail:{index:e,...n.tabKey===void 0?{}:{tabKey:n.tabKey}},bubbles:!0,composed:!0}))}syncChildren(){let e=this.getOrderedTabs(),t=this.getPanels();if(e.length===0)return;let n=typeof this.activeIndex==`number`&&Number.isInteger(this.activeIndex)?this.activeIndex:0;(n<0||n>=e.length)&&(n=0);let r=e[n]?.tabKey;e.forEach((e,r)=>{e.active=r===n;let i=e.tabKey===void 0?t[r]:t.find(t=>t.tabKey===e.tabKey)??t[r];i&&(i.id&&e.setAttribute(`aria-controls`,i.id),e.id&&i.setAttribute(`aria-labelledby`,e.id))}),t.forEach((e,t)=>{e.active=r!==void 0&&e.tabKey!==void 0?e.tabKey===r:t===n})}findNextEnabledIndex(e,t,n){let r=e.length;for(let i=1;i<=r;i+=1){let a=(t+n*i+r)%r;if(!e[a]?.disabled)return a}return t}render(){let e=this.panelHeight?`height: ${this.panelHeight}; overflow-y: auto; overflow-x: hidden;`:``;return i`
      <div class="tablist" role="tablist" part="tablist" @keydown=${this.handleKeyDown}>
        <slot name="tab" @slotchange=${this.handleSlotChange}></slot>
        <span class="spacer" aria-hidden="true"></span>
        <slot name="tab-right" @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div class="panels" part="panels" style=${e}>
        <slot name="panel" @slotchange=${this.handleSlotChange}></slot>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};Yi([a({type:Number,reflect:!0,attribute:`active-index`})],Qi.prototype,`activeIndex`,void 0),Yi([a({attribute:`active-tab`})],Qi.prototype,`activeTab`,void 0),Yi([a({type:String,reflect:!0})],Qi.prototype,`variant`,void 0),Yi([a({type:Boolean,reflect:!0})],Qi.prototype,`scrollable`,void 0),Yi([a({reflect:!0,attribute:`display-line`,converter:Zi})],Qi.prototype,`displayLine`,void 0),Yi([a({type:String,attribute:`panel-height`})],Qi.prototype,`panelHeight`,void 0),Yi([a({type:String,attribute:`url-param`})],Qi.prototype,`urlParam`,void 0);function $i(){Ui(),Ji(),typeof customElements<`u`&&!customElements.get(`fwc-tabs`)&&customElements.define(Xi,Qi)}$i(),Ui(),Ji();var ea=u({tagName:Xi,elementClass:Qi,react:y,events:{onChange:`change`}}),ta=u({tagName:Bi,elementClass:Hi,react:y}),na=u({tagName:Gi,elementClass:qi,react:y}),ra=y.createContext(void 0);function ia({id:e,tabKey:t,title:n,right:r,align:i,disabled:a,active:o,children:s,className:c,style:l}){return(0,S.jsx)(ta,{tabKey:t??e,title:typeof n==`string`?n:void 0,align:i??(r?`right`:`left`),disabled:a,active:o,className:c,style:l,children:n??s})}var aa=na;function oa(e){return y.isValidElement(e)&&e.type===ia}function sa(e){return y.isValidElement(e)&&e.type===aa}function ca(e){if(e!==void 0)return typeof e==`number`?`${e}px`:e}function la({activeIndex:e,activeTab:t,variant:n=`default`,scrollable:r=!1,displayLine:i=!0,panelHeight:a,height:o,urlParam:s,onChange:c,children:l,className:ee,style:u}){let d=y.useContext(ra),te=y.Children.toArray(l),ne=te.some(sa),re=te.filter(oa),ie=!ne&&re.length>0&&re.every(e=>e.props.title!==void 0||e.props.component!==void 0||e.props.children!==void 0),ae=y.useMemo(()=>{if(!ie)return[];let e=[],t=[];for(let n of re)n.props.right||n.props.align===`right`?t.push(n):e.push(n);return[...e,...t]},[ie,re]),oe=y.useMemo(()=>(ie?ae:re).map((e,t)=>e.props.tabKey??e.props.id??String(t)).join(`\0`),[ie,ae,re]),se=d?.registerTabs;y.useEffect(()=>{if(!se)return;let e=oe?oe.split(`\0`):[];se(e)},[se,oe]);let ce=e??(d?d.activeTab:void 0),le=t??(d?d.activeTabKey:void 0),ue=s??d?.urlParam,de=ca(a??o),fe=y.useCallback(e=>{d&&(e.detail.tabKey===void 0?d.setActiveTabIndex(e.detail.index):d.setActiveTab(e.detail.tabKey)),c?.(e)},[d,c]),pe={...ce===void 0?{}:{activeIndex:ce},...le===void 0?{}:{activeTab:le},variant:n,scrollable:r,displayLine:i,panelHeight:de,urlParam:ue,onChange:fe,className:ee,style:u};return ie?(0,S.jsxs)(ea,{...pe,children:[ae.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`,r=e.props.align??(e.props.right?`right`:`left`);return(0,S.jsx)(ta,{tabKey:n,align:r,disabled:e.props.disabled,className:e.props.className,style:e.props.style,children:e.props.title??n},`${n}-tab`)}),ae.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`;return(0,S.jsx)(na,{tabKey:n,children:e.props.component??e.props.children},`${n}-panel`)})]}):(0,S.jsx)(ea,{...pe,children:l})}var ua=u({tagName:ke,elementClass:De,react:y,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),da=u({tagName:Ge,elementClass:h,react:y,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),fa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},pa=`fwc-typography`,ma={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,ingress:`p`,body_short:`p`,body_long:`p`,body_short_bold:`p`,body_short_italic:`p`,body_short_link:`p`,body_long_bold:`p`,body_long_italic:`p`,body_long_link:`p`,caption:`span`,overline:`span`,meta:`span`},ha=class extends c{constructor(){super(...arguments),this.variant=`body_short`,this.bold=!1,this.italic=!1,this.noWrap=!1,this.nowrap=!1}static{this.styles=r`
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
  `}resolveTag(){return this.as?this.as:ma[this.variant]??`p`}resolveTone(){let e=this.tone??this.color;if(e)return e;if(this.variant!==`body_short_link`&&this.variant!==`body_long_link`)return`default`}willUpdate(){let e=this.resolveTag(),t=this.lines,n=typeof t==`number`&&Number.isFinite(t)&&t>0,r=e===`span`&&!this.noWrap&&!this.nowrap&&!n;this.toggleAttribute(`data-inline`,r)}render(){let e=this.resolveTag(),t=this.resolveTone(),n=this.lines,r=typeof n==`number`&&Number.isFinite(n)&&n>0,a=r?`--_fwc-lines: ${Math.floor(n)};`:``,o=i`<slot></slot>`;switch(e){case`h1`:return i`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h1>`;case`h2`:return i`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h2>`;case`h3`:return i`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h3>`;case`h4`:return i`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h4>`;case`h5`:return i`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h5>`;case`h6`:return i`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h6>`;case`span`:return i`<span class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</span>`;case`div`:return i`<div class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</div>`;default:return i`<p class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</p>`}}};fa([a({type:String,reflect:!0})],ha.prototype,`variant`,void 0),fa([a({type:String,reflect:!0})],ha.prototype,`as`,void 0),fa([a({type:String,reflect:!0})],ha.prototype,`color`,void 0),fa([a({type:String,reflect:!0})],ha.prototype,`tone`,void 0),fa([a({type:Boolean,reflect:!0})],ha.prototype,`bold`,void 0),fa([a({type:Boolean,reflect:!0})],ha.prototype,`italic`,void 0),fa([a({type:Number,reflect:!0})],ha.prototype,`lines`,void 0),fa([a({type:Boolean,reflect:!0,attribute:`no-wrap`})],ha.prototype,`noWrap`,void 0),fa([a({type:Boolean,reflect:!0})],ha.prototype,`nowrap`,void 0);function ga(){typeof customElements<`u`&&!customElements.get(`fwc-typography`)&&customElements.define(pa,ha)}ga();var Z=u({tagName:pa,elementClass:ha,react:y}),_a=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>`,va=[{id:`ctx-1`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`ctx-2`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`ctx-3`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`ctx-4`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`ctx-5`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`},{id:`ctx-6`,title:`Rosebank Development`,subTitle:`PDP International · Aberdeen`,graphic:`list`},{id:`ctx-7`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`}],ya=[{id:`section-context`,title:`Context`,type:`section`,children:[{id:`custom-svg`,title:`custom svg`,subTitle:`foo bar baz`,graphic:_a,graphicType:`inline-svg`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`custom-content`,title:`custom content`,subTitle:`foo bar baz`,graphic:`<div style="background: #eb0037; color: #fff; padding: .35rem; border-radius: 4px; display: inline-flex;">${_a}</div>`,graphicType:`inline-html`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`context-1`,title:`Context 1`,graphic:`list`,meta:`alarm`},{id:`context-2`,title:`Context 2`,graphic:`list`,isDisabled:!0},{id:`context-3`,title:`Context 3`,subTitle:`sub title 3`,graphic:`list`},{id:`context-4`,title:`Context 4`,subTitle:`sub title 4`,graphic:`list`,isError:!0},{id:`context-5`,title:`Context 5`,graphic:`list`}]},{id:`section-favourites`,title:`Favourites`,type:`section`,children:[{id:`fav-1`,title:`Favourite 1`,meta:`check`},{id:`fav-2`,title:`Favourite 2`,meta:`check`},{id:`fav-3`,title:`Favourite 3`,meta:`check`},{id:`fav-4`,title:`Favourite 4`,meta:`check`}]}];function ba(e={}){let{initialResult:t=ya,items:n=va,closeHandler:r}=e;return{initialResult:t,searchQuery:e=>{let r=e.trim().toLowerCase();if(!r)return t;let i=n.filter(e=>e.title?.toLowerCase().includes(r)||e.subTitle?.toLowerCase().includes(r));return i.length>0?i:[{id:`no-results`,title:`No results found`,subTitle:`No matches for "${e}"`,isDisabled:!0}]},...r?{closeHandler:r}:{}}}ba();var xa=new Map([{slug:`button`,title:`Button & LinkButton`,category:`Form Controls`,description:`Primary, secondary, and danger action triggers plus semantic anchor links styled with EDS v2 step-9 emphasis and outline tokens.`,tags:[`fwc-button`,`fwc-link-button`],webSubpath:`@equinor/fusion-components-web/button`,reactSubpath:`@equinor/fusion-components-react/button`,a2uiComponent:`Button`,api:{props:[{prop:`variant`,attr:`variant`,type:`'contained' | 'outlined' | 'ghost'`,defaultValue:`'contained'`,description:`Visual emphasis variant (also accepts primary/secondary/danger shorthands).`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 semantic palette color.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Control height and horizontal padding.`},{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Compact 24px toolbar density.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional registered EDS icon name.`},{prop:`trailingIcon`,attr:`trailing-icon`,type:`boolean`,defaultValue:`false`,description:`Render icon after label text.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable interaction and apply disabled EDS styling.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, color, originalEvent }`,description:`Dispatched when an enabled button is activated.`}],slots:[{slot:`default`,description:`Button label text (falls back to label property).`},{slot:`icon / trailingIcon`,description:`Custom icon slots on LinkButton.`}]}},{slug:`icon-button`,title:`Icon Button & Toggle`,category:`Form Controls`,description:`Compact icon-only actions and stateful two-icon toggles with full EDS v2 palette colors, 5 sizes, and optional rounded frames.`,tags:[`fwc-icon-button`,`fwc-icon-button-toggle`],webSubpath:`@equinor/fusion-components-web/icon-button`,reactSubpath:`@equinor/fusion-components-react/icon-button`,api:{props:[{prop:`icon`,attr:`icon`,type:`string`,description:`EDS icon name for <fwc-icon-button>.`},{prop:`onIcon / offIcon`,attr:`on-icon / off-icon`,type:`string`,description:`Active and inactive icon names on <fwc-icon-button-toggle>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 step-9 interactive icon color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large'`,defaultValue:`'medium'`,description:`Icon and touch target scale.`},{prop:`rounded`,attr:`rounded`,type:`boolean`,defaultValue:`false`,description:`Render circular surface ring around the icon button.`},{prop:`on`,attr:`on`,type:`boolean`,defaultValue:`false`,description:`Toggle state on <fwc-icon-button-toggle>.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ icon }`,description:`Fired by <fwc-icon-button> on click.`},{event:`change`,reactProp:`onChange`,payload:`{ isOn: boolean }`,description:`Fired by <fwc-icon-button-toggle> when toggled.`}]}},{slug:`selection-controls`,title:`Checkbox, Radio & Switch`,category:`Form Controls`,description:`Accessible EDS v2 binary and mutually exclusive selection primitives with keyboard navigation and indeterminate support.`,tags:[`fwc-checkbox`,`fwc-radio`,`fwc-switch`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/checkbox`,a2uiComponent:`CheckBox`,api:{props:[{prop:`checked`,attr:`checked`,type:`boolean`,defaultValue:`false`,description:`Checked state on Checkbox and Radio.`},{prop:`indeterminate`,attr:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Mixed state indicator on Checkbox.`},{prop:`selected`,attr:`selected`,type:`boolean`,defaultValue:`false`,description:`Active state on Switch.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable user interaction.`},{prop:`name`,attr:`name`,type:`string`,description:`Radio group name for automatic mutual exclusion.`}],events:[{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ checked | selected, value }`,description:`Typed change event dispatched on user toggle.`}]}},{slug:`text-inputs`,title:`Text Input, Area & FormField`,category:`Form Controls`,description:`Single-line text fields, multiline text areas, and accessible formfield wrappers with filled/outlined variants, validation errors, and character counters.`,tags:[`fwc-textinput`,`fwc-textarea`,`fwc-formfield`],webSubpath:`@equinor/fusion-components-web/textinput`,reactSubpath:`@equinor/fusion-components-react/textinput`,a2uiComponent:`TextField`,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label displayed above the control.`},{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Current text value.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Use crisp outlined container instead of filled canvas.`},{prop:`errorMessage`,attr:`error-message`,type:`string`,description:`Validation error message rendered in EDS danger-subtle ink.`},{prop:`charCounter`,attr:`char-counter`,type:`boolean`,defaultValue:`false`,description:`Show live length / maxLength counter.`},{prop:`maxLength`,attr:`max-length`,type:`number`,description:`Maximum permitted character count.`},{prop:`rows`,attr:`rows`,type:`number`,defaultValue:`3`,description:`Visible row height on <fwc-textarea>.`}],events:[{event:`fusion-input`,reactProp:`onFusionInput`,payload:`{ value: string }`,description:`Fired continuously as text changes.`},{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ value: string }`,description:`Fired on commit/blur.`}]}},{slug:`select`,title:`Select & Searchable Dropdown`,category:`Form Controls`,description:`Accessible combobox selection and provider-driven async searchable dropdowns built on @floating-ui/dom.`,tags:[`fwc-select`,`fwc-searchable-dropdown`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/select`,reactSubpath:`@equinor/fusion-components-react/select`,a2uiComponent:`ChoicePicker`,tallStage:!0,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label above the trigger.`},{prop:`value`,attr:`value`,type:`string`,description:`Selected option value or search input text.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Render outlined border variant.`},{prop:`leadingIcon`,attr:`leading-icon`,type:`string`,defaultValue:`'search'`,description:`Leading EDS icon on <fwc-searchable-dropdown>.`},{prop:`multiple`,attr:`multiple`,type:`boolean`,defaultValue:`false`,description:`Enable multi-select in SearchableDropdown.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value, index }`,description:`Fired when a <fwc-select> option is chosen.`},{event:`select`,reactProp:`onSelect`,payload:`{ selected: SearchableDropdownResult }`,description:`Fired when a <fwc-searchable-dropdown> item is chosen.`}]}},{slug:`typography`,title:`Typography`,category:`Display & Feedback`,description:`EDS v2 typography scale covering headings, ingress, body variants, captions, overlines, semantic colors, and line clamping.`,tags:[`fwc-typography`],webSubpath:`@equinor/fusion-components-web/typography`,reactSubpath:`@equinor/fusion-components-react/typography`,a2uiComponent:`Text`,api:{props:[{prop:`variant`,attr:`variant`,type:`'h1'–'h6' | 'ingress' | 'body_short' | 'body_long' | 'caption' | 'overline' | 'meta' | '*_bold' | '*_italic' | '*_link'`,defaultValue:`'body_short'`,description:`EDS v2 typographic preset.`},{prop:`as`,attr:`as`,type:`'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'`,description:`Optional semantic HTML element override.`},{prop:`tone / color`,attr:`tone / color`,type:`'default' | 'strong' | 'subtle' | 'primary' | 'accent' | 'danger' | 'warning' | 'success' | 'disabled'`,defaultValue:`'default'`,description:`EDS v2 semantic ink color.`},{prop:`bold / italic`,attr:`bold / italic`,type:`boolean`,defaultValue:`false`,description:`Force bold weight or italic style.`},{prop:`lines`,attr:`lines`,type:`number`,description:`Clamp text to a maximum number of lines with ellipsis.`},{prop:`noWrap / nowrap`,attr:`no-wrap / nowrap`,type:`boolean`,defaultValue:`false`,description:`Single-line truncation with ellipsis.`}],slots:[{slot:`default`,description:`Text content rendered inside the semantic element.`}]}},{slug:`banner`,title:`Banner`,category:`Display & Feedback`,description:`Accessible status and alert banners with EDS v2 semantic surfaces, default per-tone icons, actions slot, and optional dismiss control.`,tags:[`fwc-banner`],webSubpath:`@equinor/fusion-components-web/banner`,reactSubpath:`@equinor/fusion-components-react/banner`,stretchStage:!0,api:{props:[{prop:`tone / variant`,attr:`tone / variant`,type:`'info' | 'warning' | 'danger' | 'success' | 'neutral'`,defaultValue:`'info'`,description:`Semantic tone controlling surface, border, icon, and ARIA role.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name override (auto-defaults per tone).`},{prop:`message`,attr:`message`,type:`string`,description:`Fallback message text when no default slot content is supplied.`},{prop:`dismissible`,attr:`dismissible`,type:`boolean`,defaultValue:`false`,description:`Render a dismiss icon button.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ tone }`,description:`Fired when the dismiss button is clicked.`}],slots:[{slot:`icon`,description:`Custom leading icon (Banner.Icon in React).`},{slot:`default`,description:`Banner message content (Banner.Message in React).`},{slot:`actions`,description:`Trailing action buttons (Banner.Actions in React).`}]}},{slug:`card`,title:`Card`,category:`Display & Feedback`,description:`Structured EDS v2 surface container with semantic variants, elevation levels, inset padding, interactive keyboard/hover affordance, and header/media/actions slots.`,tags:[`fwc-card`],webSubpath:`@equinor/fusion-components-web/card`,reactSubpath:`@equinor/fusion-components-react/card`,a2uiComponent:`Card`,stretchStage:!0,api:{props:[{prop:`variant`,attr:`variant`,type:`'default' | 'info' | 'warning' | 'danger' | 'success'`,defaultValue:`'default'`,description:`EDS v2 surface and border palette.`},{prop:`elevation`,attr:`elevation`,type:`'none' | 'raised' | 'overlay'`,defaultValue:`'none'`,description:`Surface shadow elevation level.`},{prop:`padding`,attr:`padding`,type:`'none' | 'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Internal inset padding scale.`},{prop:`interactive / clickable`,attr:`interactive / clickable`,type:`boolean`,defaultValue:`false`,description:`Enable hover border highlight, focus ring, and Enter/Space activation.`},{prop:`heading / subheading`,attr:`heading / subheading`,type:`string`,description:`Built-in header title and subtitle when slot="header" is omitted.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, originalEvent }`,description:`Fired when an interactive card is clicked or activated via keyboard.`}],slots:[{slot:`media`,description:`Full-bleed top media region (Card.Media).`},{slot:`header`,description:`Header row (Card.Header / Card.HeaderTitle).`},{slot:`default`,description:`Body content (Card.Content).`},{slot:`actions`,description:`Footer actions row (Card.Actions).`}]}},{slug:`badge-chip`,title:`Badge & Chip`,category:`Display & Feedback`,description:`Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.`,tags:[`fwc-badge`,`fwc-chip`],webSubpath:`@equinor/fusion-components-web/badge`,reactSubpath:`@equinor/fusion-components-react/badge`,a2uiComponent:`Badge`,api:{props:[{prop:`tone`,attr:`tone`,type:`'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic tone for pill-mode <fwc-badge>.`},{prop:`emphasis`,attr:`emphasis`,type:`'subtle' | 'strong'`,defaultValue:`'subtle'`,description:`Muted surface vs solid emphasis pill.`},{prop:`circular`,attr:`circular`,type:`boolean`,defaultValue:`false`,description:`Enable circular overlay mode for anchoring to avatars/icons.`},{prop:`variant`,attr:`variant`,type:`'filled' | 'outlined'`,defaultValue:`'filled'`,description:`Surface variant on <fwc-chip>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 color palette on Chip and circular Badge.`},{prop:`removable`,attr:`removable`,type:`boolean`,defaultValue:`false`,description:`Show close button on <fwc-chip>.`}],events:[{event:`fusion-remove`,reactProp:`onFusionRemove`,payload:`{ value: string }`,description:`Fired when a removable chip close button is clicked.`}]}},{slug:`avatar`,title:`Avatar & Picture`,category:`Display & Feedback`,description:`Identity avatars with initials, photos, borders, and corner badge slots alongside responsive picture frames.`,tags:[`fwc-avatar`,`fwc-picture`],webSubpath:`@equinor/fusion-components-web/avatar`,reactSubpath:`@equinor/fusion-components-react/avatar`,api:{props:[{prop:`value`,attr:`value`,type:`string`,description:`Initials or character shown when no image src is provided.`},{prop:`src`,attr:`src`,type:`string`,description:`Image URL for Avatar or Picture.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`Solid fill or ring border color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Avatar diameter scale.`},{prop:`border`,attr:`border`,type:`boolean`,defaultValue:`false`,description:`Render colored ring border around canvas interior.`}],slots:[{slot:`badge`,description:`Anchor a circular <fwc-badge slot="badge"> around the avatar perimeter.`}]}},{slug:`progress`,title:`Progress & Skeleton`,category:`Display & Feedback`,description:`Circular, pulsing dots, and Equinor star progress indicators plus animated skeleton loading placeholders.`,tags:[`fwc-circular-progress`,`fwc-dots-progress`,`fwc-star-progress`,`fwc-skeleton`],webSubpath:`@equinor/fusion-components-web/progress-indicator`,reactSubpath:`@equinor/fusion-components-react/progress-indicator`,api:{props:[{prop:`color`,attr:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 step-9 indicator color (Star defaults to Equinor Energy Red).`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large' | number`,defaultValue:`'medium'`,description:`Named scale or pixel size on StarProgress.`},{prop:`variant`,attr:`variant`,type:`'text' | 'circle' | 'rectangle' | 'square'`,description:`Geometry shape on <fwc-skeleton>.`},{prop:`inactive`,attr:`inactive`,type:`boolean`,defaultValue:`false`,description:`Pause shimmer animation on <fwc-skeleton>.`}],tokens:[{token:`--fwc-skeleton-fill-color`,defaultValue:`var(--eds-color-bg-disabled)`,description:`Custom skeleton fill background.`},{token:`--fwc-star-progress-color`,defaultValue:`#ff1243`,description:`Override Equinor Energy Red star fill.`}]}},{slug:`utilities`,title:`Divider, Ripple & Intersection`,category:`Display & Feedback`,description:`Horizontal and vertical dividers, lightweight CSS interaction ripples, and viewport intersection observers.`,tags:[`fwc-divider`,`fwc-ripple`,`fwc-intersection`],webSubpath:`@equinor/fusion-components-web/divider`,reactSubpath:`@equinor/fusion-components-react/divider`,a2uiComponent:`Divider`,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Divider axis.`},{prop:`spacing`,attr:`spacing`,type:`'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Margin around the divider rule.`},{prop:`variant`,attr:`variant`,type:`'full' | 'list' | 'inset'`,defaultValue:`'full'`,description:`Inset rule style.`},{prop:`primary`,attr:`primary`,type:`boolean`,defaultValue:`false`,description:`Accent tint on <fwc-ripple>.`}]}},{slug:`list`,title:`List & List Items`,category:`Overlays & Lists`,description:`Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.`,tags:[`fwc-list`,`fwc-list-item`,`fwc-check-list-item`,`fwc-radio-list-item`],webSubpath:`@equinor/fusion-components-web/list`,reactSubpath:`@equinor/fusion-components-react/list`,stretchStage:!0,api:{props:[{prop:`activatable`,attr:`activatable`,type:`boolean`,defaultValue:`false`,description:`Highlight active selected row.`},{prop:`multi`,attr:`multi`,type:`boolean`,defaultValue:`false`,description:`Allow selecting multiple rows simultaneously.`},{prop:`twoline`,attr:`twoline`,type:`boolean`,defaultValue:`false`,description:`Enable secondary text line slot on list items.`},{prop:`hasMeta`,attr:`has-meta`,type:`boolean`,defaultValue:`false`,description:`Render trailing metadata slot.`}],events:[{event:`selected`,reactProp:`onSelected`,payload:`{ index, diff }`,description:`Fired when list selection updates.`}],slots:[{slot:`graphic`,description:`Leading icon or avatar.`},{slot:`secondary`,description:`Second line text when twoline is enabled.`},{slot:`meta`,description:`Trailing metadata or icon when has-meta is enabled.`}]}},{slug:`overlays`,title:`Popover & Menu`,category:`Overlays & Lists`,description:`Floating UI anchored popovers and dropdown menus with automatic flip/shift collision handling and zero Popper.js.`,tags:[`fwc-popover`,`fwc-menu`],webSubpath:`@equinor/fusion-components-web/popover`,reactSubpath:`@equinor/fusion-components-react/popover`,tallStage:!0,api:{props:[{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right' | 'bottom-start'`,defaultValue:`'bottom'`,description:`Floating UI anchor placement.`},{prop:`show`,attr:`show`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-popover>.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-menu>.`},{prop:`fullwidth`,attr:`fullwidth`,type:`boolean`,defaultValue:`false`,description:`Stretch menu surface width to match container.`}],slots:[{slot:`default`,description:`Trigger element on <fwc-popover>; list items on <fwc-menu>.`},{slot:`popover`,description:`Floating popover content (hidden cleanly until opened).`}]}},{slug:`dialog`,title:`Dialog`,category:`Overlays & Lists`,description:`Native HTML <dialog> modal with comfortable responsive sizing (sm/md/lg/full), Escape & backdrop dismissal, EDS v2 Light/Dark tokens, and compound React helpers.`,tags:[`fwc-dialog`],webSubpath:`@equinor/fusion-components-web/dialog`,reactSubpath:`@equinor/fusion-components-react/dialog`,api:{props:[{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controls whether the modal dialog is open.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,defaultValue:`'md'`,description:`Responsive width preset (sm: 420px, md: 560px, lg: 780px, full: calc(100vw - 3rem)).`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via backdrop click and Escape key.`},{prop:`closable / showClose`,attr:`closable / show-close`,type:`boolean`,defaultValue:`true`,description:`Renders the built-in top-right close icon button.`},{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`undefined`,description:`Heading text shown when slot="header" is not provided.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted whenever the dialog closes.`},{event:`cancel`,reactProp:`onCancel`,payload:`void`,description:`Cancelable event dispatched before Escape dismissal.`}],slots:[{slot:`header`,description:`Custom header content (or Dialog.Header / Dialog.Title).`},{slot:`(default)`,description:`Scrollable main dialog body content.`},{slot:`actions`,description:`Right-aligned footer action buttons (Dialog.Actions).`}],tokens:[{token:`--fwc-dialog-width`,defaultValue:`min(560px, calc(100vw - 2rem))`,description:`Override dialog panel width.`},{token:`--fwc-dialog-max-width`,defaultValue:`calc(100vw - 2rem)`,description:`Maximum dialog panel width.`},{token:`--fwc-dialog-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Native ::backdrop scrim color.`}]}},{slug:`side-sheet`,title:`SideSheet`,category:`Overlays & Lists`,description:`Slide-over right-anchored panel ported from @equinor/fusion-react-side-sheet with native Pointer Events drag resizing, fullscreen toggle, portal header offset, and full EDS v2 Light/Dark support.`,tags:[`fwc-side-sheet`],webSubpath:`@equinor/fusion-components-web/side-sheet`,reactSubpath:`@equinor/fusion-components-react/side-sheet`,api:{props:[{prop:`open / isOpen`,attr:`open / is-open`,type:`boolean`,defaultValue:`false`,description:`Controls visibility of the side sheet.`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via scrim click and Escape key.`},{prop:`modal`,attr:`modal`,type:`boolean`,defaultValue:`true`,description:`Renders backdrop scrim behind the side sheet when true.`},{prop:`minWidth`,attr:`min-width`,type:`number`,defaultValue:`480`,description:`Minimum panel width in pixels.`},{prop:`width / maxWidth`,attr:`width / max-width`,type:`number`,defaultValue:`minWidth / viewport`,description:`Optional initial width and upper resize bound in pixels.`},{prop:`enableFullscreen`,attr:`enable-fullscreen`,type:`boolean`,defaultValue:`false`,description:`Shows the built-in fullscreen toggle button in the header.`},{prop:`animated (React: animate)`,attr:`animate`,type:`boolean`,defaultValue:`true`,description:`Enables slide-in and scrim fade animations.`},{prop:`heading / subHeading / indicatorColor`,attr:`heading / sub-heading / indicator-color`,type:`string`,defaultValue:`undefined`,description:`Convenience header title, subtitle, and indicator accent bar color.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted when the side sheet closes.`},{event:`resize / fusion-resize`,reactProp:`onResize / onFusionResize`,payload:`{ width: number }`,description:`Emitted when left-edge pointer or keyboard resizing completes.`}],slots:[{slot:`indicator`,description:`Vertical colored accent bar (SideSheet.Indicator).`},{slot:`title`,description:`Header title (SideSheet.Title).`},{slot:`subtitle`,description:`Header subtitle (SideSheet.SubTitle).`},{slot:`actions`,description:`Header actions left of fullscreen/close (SideSheet.Actions).`},{slot:`(default)`,description:`Scrollable content body (SideSheet.Content).`}],tokens:[{token:`--fwc-side-sheet-top`,defaultValue:`var(--header-height, 0px)`,description:`Top offset below a Fusion Portal header.`},{token:`--fwc-side-sheet-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Backdrop scrim color in modal mode.`}]}},{slug:`tabs`,title:`Tabs`,category:`Overlays & Lists`,description:`Accessible EDS v2 tabs (<fwc-tabs>, <fwc-tab>, <fwc-tab-panel>) supporting left/right alignment, scrollable strips, fullWidth/minWidth variants, WAI-ARIA keyboard navigation, optional URL query-param sync, and React TabProvider / useActiveTab.`,tags:[`fwc-tabs`,`fwc-tab`,`fwc-tab-panel`],webSubpath:`@equinor/fusion-components-web/tabs`,reactSubpath:`@equinor/fusion-components-react/tabs`,stretchStage:!0,api:{props:[{prop:`activeIndex`,attr:`active-index`,type:`number`,defaultValue:`0`,description:`Zero-based index of the currently active tab.`},{prop:`activeTab`,attr:`active-tab`,type:`string | number`,description:`Active tab key or numeric index.`},{prop:`variant`,attr:`variant`,type:`'default' | 'fullWidth' | 'minWidth'`,defaultValue:`'default'`,description:`Tab strip width distribution mode.`},{prop:`scrollable`,attr:`scrollable`,type:`boolean`,defaultValue:`false`,description:`Allow horizontal scrolling when tabs overflow.`},{prop:`displayLine`,attr:`display-line`,type:`boolean`,defaultValue:`true`,description:`Display bottom divider line beneath the tab strip.`},{prop:`panelHeight`,attr:`panel-height`,type:`string`,description:`Optional fixed CSS height enabling vertical scrolling on tab panels.`},{prop:`urlParam`,attr:`url-param`,type:`string`,description:`Optional URL query parameter name to sync active tab state.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ index: number; tabKey?: string }`,description:`Dispatched when the active tab changes.`}],slots:[{slot:`tab`,description:`Left-aligned <fwc-tab> triggers (assigned automatically).`},{slot:`tab-right`,description:`Right-aligned <fwc-tab align="right"> triggers (assigned automatically).`},{slot:`panel`,description:`<fwc-tab-panel> content panels (assigned automatically).`}]}},{slug:`stepper`,title:`Stepper`,category:`Overlays & Lists`,description:`Multi-step workflow stepper (<fwc-stepper>, <fwc-step>) ported from @equinor/fusion-react-stepper with controlled/uncontrolled navigation, forceOrder sequential enforcement, horizontal and vertical layouts, custom step badges, and EDS v2 Light/Dark styling.`,tags:[`fwc-stepper`,`fwc-step`],webSubpath:`@equinor/fusion-components-web/stepper`,reactSubpath:`@equinor/fusion-components-react/stepper`,stretchStage:!0,api:{props:[{prop:`stepKey`,attr:`step-key`,type:`string`,description:`Controlled active step key.`},{prop:`initialStepKey`,attr:`initial-step-key`,type:`string`,description:`Initial active step key for uncontrolled usage.`},{prop:`forceOrder`,attr:`force-order`,type:`boolean`,defaultValue:`false`,description:`Disable direct step clicks and auto-complete prior steps.`},{prop:`hideNavButtons`,attr:`hide-nav-buttons`,type:`boolean`,defaultValue:`false`,description:`Hide built-in Previous and Next navigation buttons.`},{prop:`verticalSteps`,attr:`vertical-steps`,type:`boolean`,defaultValue:`false`,description:`Render step indicators vertically beside the content pane.`},{prop:`horizontalTitle`,attr:`horizontal-title`,type:`boolean`,defaultValue:`false`,description:`Place each step title inline beside its badge in horizontal layout.`},{prop:`divider`,attr:`divider`,type:`boolean`,defaultValue:`false`,description:`Render a border divider between the step bar and step content.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ stepKey: string; allSteps: StepKey[] }`,description:`Dispatched when the active step changes.`}],slots:[{slot:`default`,description:`<fwc-step> elements defining each step and its content.`},{slot:`badge`,description:`Optional custom badge slot on <fwc-step>.`}]}},{slug:`layout-page`,title:`Layout & Page`,category:`Fusion Domain`,description:`Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.`,tags:[`fwc-layout`,`fwc-page`,`fwc-page-header`],webSubpath:`@equinor/fusion-components-web/layout`,reactSubpath:`@equinor/fusion-components-react/layout`,stretchStage:!0,api:{props:[{prop:`sidebar`,attr:`sidebar`,type:`boolean`,defaultValue:`false`,description:`Show the left sidebar column on <fwc-layout>.`},{prop:`title`,attr:`title`,type:`string`,description:`Primary page title on <fwc-page-header>.`},{prop:`subtitle`,attr:`subtitle`,type:`string`,description:`Secondary description on <fwc-page-header>.`}],slots:[{slot:`sidebar / content`,description:`Named layout regions on <fwc-layout>.`},{slot:`header / main / footer`,description:`Named page regions on <fwc-page>.`}]}},{slug:`dates`,title:`Date & DateRange`,category:`Fusion Domain`,description:`Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.`,tags:[`fwc-datetime`,`fwc-daterange`],webSubpath:`@equinor/fusion-components-web/date`,reactSubpath:`@equinor/fusion-components-react/date`,api:{props:[{prop:`date`,attr:`date`,type:`string | Date`,description:`ISO timestamp or Date rendered by <fwc-datetime>.`},{prop:`from / to`,attr:`from / to`,type:`string | Date`,description:`Start and end timestamps for <fwc-daterange>.`},{prop:`variant`,attr:`variant`,type:`'default' | 'distance' | 'relative'`,defaultValue:`'default'`,description:`Range formatting mode.`},{prop:`format`,attr:`format`,type:`string`,description:`Custom display format pattern.`}]}}].map(e=>[e.slug,e])),Sa=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#206f77"/><stop offset="100%" stop-color="#243746"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="380" cy="70" r="32" fill="#ff1243" opacity="0.9"/><path d="M0 190 Q120 135 240 175 T480 155 L480 240 L0 240 Z" fill="#12212c" opacity="0.75"/></svg>`);function Q({label:e,checked:t,onChange:n}){return(0,S.jsxs)(`div`,{className:`doc-knob doc-knob--row`,children:[(0,S.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,S.jsx)(`button`,{type:`button`,role:`switch`,className:`doc-toggle`,"aria-label":e,"aria-checked":t,onClick:()=>n(!t)})]})}function $({label:e,value:t,options:n,onChange:r}){return(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,S.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":e,children:n.map(e=>(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":t===e,onClick:()=>r(e),children:e},e))})]})}function Ca({slug:e}){let t=xa.get(e),[n,r]=(0,y.useState)(`grid`),[i,a]=(0,y.useState)(`inherit`),[o,s]=(0,y.useState)(`props`),[c,l]=(0,y.useState)(``),[ee,u]=(0,y.useState)(!1),[d,de]=(0,y.useState)([]),[fe,pe]=(0,y.useState)(``),[me,he]=(0,y.useState)(``),[ge,_e]=(0,y.useState)(``),[ve,ye]=(0,y.useState)(``),[be,xe]=(0,y.useState)(``),[Se,Ce]=(0,y.useState)(``),[we,Te]=(0,y.useState)(``),[Ee,De]=(0,y.useState)(`Deploy release`),[f,Oe]=(0,y.useState)(`contained`),[p,ke]=(0,y.useState)(`primary`),[Ae,m]=(0,y.useState)(`md`),[je,Me]=(0,y.useState)(!1),[Ne,Pe]=(0,y.useState)(!1),[Fe,Ie]=(0,y.useState)(!0),[Le,Re]=(0,y.useState)(!1),[ze,Be]=(0,y.useState)(`primary`),[h,Ve]=(0,y.useState)(`medium`),[He,Ue]=(0,y.useState)(!1),[We,Ge]=(0,y.useState)(!1),[Ke,qe]=(0,y.useState)(!0),[Je,Ye]=(0,y.useState)(!0),[Ze,g]=(0,y.useState)(!1),[Qe,$e]=(0,y.useState)(!0),[_,it]=(0,y.useState)(`north`),[v,at]=(0,y.useState)(!1),[b,st]=(0,y.useState)(`Facility name`),[ct,lt]=(0,y.useState)(`Johan Sverdrup`),[x,ut]=(0,y.useState)(!1),[dt,ft]=(0,y.useState)(!1),[pt,ht]=(0,y.useState)(!0),[gt,_t]=(0,y.useState)(`EDS v2 tokenized field with live counter.`),[vt,yt]=(0,y.useState)(3),[bt,xt]=(0,y.useState)(!1),[St,Ct]=(0,y.useState)(!1),[wt,Tt]=(0,y.useState)(`search`),Dt=(0,y.useMemo)(()=>ba(),[]),[Ot,kt]=(0,y.useState)(`h3`),[At,jt]=(0,y.useState)(`default`),[C,w]=(0,y.useState)(!1),[Mt,Nt]=(0,y.useState)(!1),[Pt,Ft]=(0,y.useState)(!1),[It,Lt]=(0,y.useState)(`Johan Sverdrup Phase 2 Operations`),[T,Rt]=(0,y.useState)(`info`),[zt,Bt]=(0,y.useState)(!0),[Vt,Ht]=(0,y.useState)(`Telemetry pipeline synced 14 assets with zero warnings.`),[Ut,Wt]=(0,y.useState)(`default`),[Gt,Kt]=(0,y.useState)(`raised`),[qt,Jt]=(0,y.useState)(`md`),[Yt,Xt]=(0,y.useState)(!0),[Zt,Qt]=(0,y.useState)(`Johan Sverdrup`),[$t,en]=(0,y.useState)(`North Sea · Production Active`),[E,tn]=(0,y.useState)(`success`),[nn,rn]=(0,y.useState)(`subtle`),[D,an]=(0,y.useState)(`md`),[O,on]=(0,y.useState)(`Operational`),[sn,cn]=(0,y.useState)(`filled`),[ln,un]=(0,y.useState)(`primary`),[dn,fn]=(0,y.useState)(`medium`),[pn,mn]=(0,y.useState)(!0),[hn,k]=(0,y.useState)(`OR`),[A,j]=(0,y.useState)(`primary`),[gn,_n]=(0,y.useState)(`medium`),[vn,M]=(0,y.useState)(!1),[yn,bn]=(0,y.useState)(!0),[xn,Sn]=(0,y.useState)(`primary`),[Cn,wn]=(0,y.useState)(`medium`),[Tn,En]=(0,y.useState)(!1),[Dn,On]=(0,y.useState)(`horizontal`),[kn,An]=(0,y.useState)(`medium`),[jn,Mn]=(0,y.useState)(!1),[Nn,Pn]=(0,y.useState)(!0),[Fn,In]=(0,y.useState)(!1),[Ln,Rn]=(0,y.useState)(`bottom-start`),[zn,Bn]=(0,y.useState)(!1),[Vn,Hn]=(0,y.useState)(null),[Un,N]=(0,y.useState)(!1),[Wn,Gn]=(0,y.useState)(`md`),[Kn,qn]=(0,y.useState)(!0),[P,Jn]=(0,y.useState)(!0),[Yn,F]=(0,y.useState)(!1),[Xn,I]=(0,y.useState)(!0),[Zn,Qn]=(0,y.useState)(!0),[L,$n]=(0,y.useState)(!0),[R,nr]=(0,y.useState)(!0),[rr,z]=(0,y.useState)(480),[ir,ar]=(0,y.useState)(`#007079`),[or,sr]=(0,y.useState)(null),[cr,lr]=(0,y.useState)(`default`),[ur,B]=(0,y.useState)(!0),[pr,V]=(0,y.useState)(!1),[mr,_r]=(0,y.useState)(!0),[vr,yr]=(0,y.useState)(!1),[br,xr]=(0,y.useState)(!1),[Cr,wr]=(0,y.useState)(!1),[Tr,Er]=(0,y.useState)(!1),[Nr,Pr]=(0,y.useState)(!1),[Fr,Ir]=(0,y.useState)(!1),[Lr,Rr]=(0,y.useState)(!0),[zr,Hr]=(0,y.useState)(!0),[Ur,H]=(0,y.useState)(!0),[Wr,U]=(0,y.useState)(`datetime`),W=(0,y.useCallback)((e,t)=>{let n=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),r=t===void 0?void 0:JSON.stringify(t);de(t=>[{id:Date.now()+Math.random(),time:n,name:e,detail:r},...t].slice(0,20))},[]),G=()=>{pe(``),he(``),_e(``),ye(``),xe(``),Ce(``),Te(``)},Kr=()=>{De(`Deploy release`),Oe(`contained`),ke(`primary`),m(`md`),Me(!1),Pe(!1),Ie(!0),Re(!1),Be(`primary`),Ve(`medium`),Ue(!1),Ge(!1),qe(!0),Ye(!0),g(!1),$e(!0),it(`north`),at(!1),ut(!1),ft(!1),ht(!0),xt(!1),Ct(!1),kt(`h3`),jt(`default`),w(!1),Nt(!1),Ft(!1),Lt(`Johan Sverdrup Phase 2 Operations`),Rt(`info`),Bt(!0),Ht(`Telemetry pipeline synced 14 assets with zero warnings.`),Wt(`default`),Kt(`raised`),Jt(`md`),Xt(!0),Qt(`Johan Sverdrup`),en(`North Sea · Production Active`),tn(`success`),rn(`subtle`),an(`md`),cn(`filled`),un(`primary`),fn(`medium`),mn(!0),j(`primary`),_n(`medium`),M(!1),bn(!0),Sn(`primary`),wn(`medium`),En(!1),On(`horizontal`),An(`medium`),Mn(!1),Pn(!0),In(!1),Rn(`bottom-start`),Bn(!1),lr(`default`),B(!0),V(!1),_r(!0),yr(!1),xr(!1),wr(!1),Er(!1),Pr(!1),Ir(!1),Rr(!0),Hr(!0),H(!0),U(`datetime`)},Yr=()=>{l(``),r(`grid`),a(`inherit`),G(),Kr(),typeof window<`u`&&window.location.search&&window.history.replaceState(null,``,window.location.pathname)},[Xr,Zr]=(0,y.useState)(!1);(0,y.useEffect)(()=>{if(typeof window>`u`)return;let t=new URLSearchParams(window.location.search),n=t.get(`theme`);(n===`light`||n===`dark`||n===`inherit`)&&a(n);let i=t.get(`bg`);if((i===`surface`||i===`canvas`||i===`grid`)&&r(i),e===`button`){let e=t.get(`variant`);(e===`contained`||e===`outlined`||e===`ghost`)&&Oe(e);let n=t.get(`color`);(n===`primary`||n===`secondary`||n===`danger`)&&ke(n);let r=t.get(`size`);(r===`sm`||r===`md`||r===`lg`)&&m(r),t.get(`dense`)===`1`&&Me(!0),t.get(`disabled`)===`1`&&Pe(!0)}else if(e===`icon-button`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&Be(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Ve(n),t.get(`rounded`)===`1`&&Ue(!0),t.get(`disabled`)===`1`&&Ge(!0),t.get(`toggle`)===`0`&&qe(!1)}else if(e===`selection-controls`)t.get(`checked`)===`0`&&Ye(!1),t.get(`indeterminate`)===`1`&&g(!0),t.get(`switch`)===`0`&&$e(!1),t.get(`disabled`)===`1`&&at(!0);else if(e===`text-inputs`)t.get(`outlined`)===`1`&&ut(!0),t.get(`error`)===`1`&&ft(!0);else if(e===`select`)t.get(`outlined`)===`1`&&xt(!0),t.get(`disabled`)===`1`&&Ct(!0);else if(e===`badge-chip`){let e=t.get(`tone`);(e===`neutral`||e===`accent`||e===`info`||e===`success`||e===`warning`||e===`danger`)&&tn(e);let n=t.get(`emphasis`);(n===`subtle`||n===`strong`)&&rn(n);let r=t.get(`chipVariant`);(r===`filled`||r===`outlined`)&&cn(r)}else if(e===`avatar`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&j(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`)&&_n(n),t.get(`border`)===`1`&&M(!0),t.get(`badge`)===`0`&&bn(!1)}else if(e===`progress`){let e=t.get(`color`);(e===`primary`||e===`neutral`||e===`success`||e===`warning`||e===`danger`)&&Sn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&wn(n),t.get(`inactive`)===`1`&&En(!0)}else if(e===`overlays`){let e=t.get(`placement`);(e===`top`||e===`bottom`||e===`left`||e===`right`||e===`bottom-start`||e===`bottom-end`||e===`top-start`||e===`top-end`)&&Rn(e),t.get(`popover`)===`1`&&In(!0),t.get(`menu`)===`1`&&Bn(!0)}else if(e===`dates`){let e=t.get(`range`);(e===`datetime`||e===`distance`||e===`relative`)&&U(e)}Zr(!0)},[e]),(0,y.useEffect)(()=>{if(!Xr||typeof window>`u`)return;let t=new URLSearchParams;i!==`inherit`&&t.set(`theme`,i),n!==`grid`&&t.set(`bg`,n),e===`button`?(f!==`contained`&&t.set(`variant`,f),p!==`primary`&&t.set(`color`,p),Ae!==`md`&&t.set(`size`,Ae),je&&t.set(`dense`,`1`),Ne&&t.set(`disabled`,`1`)):e===`icon-button`?(ze!==`primary`&&t.set(`color`,ze),h!==`medium`&&t.set(`size`,h),He&&t.set(`rounded`,`1`),We&&t.set(`disabled`,`1`),Ke||t.set(`toggle`,`0`)):e===`selection-controls`?(Je||t.set(`checked`,`0`),Ze&&t.set(`indeterminate`,`1`),Qe||t.set(`switch`,`0`),v&&t.set(`disabled`,`1`)):e===`text-inputs`?(x&&t.set(`outlined`,`1`),dt&&t.set(`error`,`1`)):e===`select`?(bt&&t.set(`outlined`,`1`),St&&t.set(`disabled`,`1`)):e===`badge-chip`?(E!==`success`&&t.set(`tone`,E),nn!==`subtle`&&t.set(`emphasis`,nn),sn!==`filled`&&t.set(`chipVariant`,sn)):e===`avatar`?(A!==`primary`&&t.set(`color`,A),gn!==`medium`&&t.set(`size`,gn),vn&&t.set(`border`,`1`),yn||t.set(`badge`,`0`)):e===`progress`?(xn!==`primary`&&t.set(`color`,xn),Cn!==`medium`&&t.set(`size`,Cn),Tn&&t.set(`inactive`,`1`)):e===`overlays`?(Ln!==`bottom-start`&&t.set(`placement`,Ln),Fn&&t.set(`popover`,`1`),zn&&t.set(`menu`,`1`)):e===`dates`&&Wr!==`datetime`&&t.set(`range`,Wr);let r=t.toString(),a=r?`${window.location.pathname}?${r}`:window.location.pathname;a!==`${window.location.pathname}${window.location.search}`&&window.history.replaceState(null,``,a)},[Xr,e,i,n,f,p,Ae,je,Ne,ze,h,He,We,Ke,Je,Ze,Qe,v,x,dt,bt,St,E,nn,sn,A,gn,vn,yn,xn,Cn,Tn,Ln,Fn,zn,Wr]);let Qr=(()=>{switch(e){case`button`:return[{id:`primary`,label:`Primary CTA`,apply:()=>{Oe(`contained`),ke(`primary`),m(`md`),Me(!1),Pe(!1),Ie(!0)}},{id:`danger`,label:`Danger + Icon`,apply:()=>{Oe(`contained`),ke(`danger`),m(`md`),Me(!1),Pe(!1),Ie(!0)}},{id:`outlined`,label:`Outlined Secondary`,apply:()=>{Oe(`outlined`),ke(`secondary`),Me(!1),Pe(!1)}},{id:`dense`,label:`Dense Toolbar`,apply:()=>{Oe(`ghost`),ke(`primary`),m(`sm`),Me(!0),Pe(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>{Oe(`contained`),Pe(!0)}}];case`icon-button`:return[{id:`primary`,label:`Primary Action`,apply:()=>{Be(`primary`),Ve(`medium`),Ue(!1),Ge(!1),qe(!0)}},{id:`danger-round`,label:`Danger Rounded`,apply:()=>{Be(`danger`),Ue(!0),Ge(!1)}},{id:`toggle-off`,label:`Toggle Off`,apply:()=>{qe(!1),Ge(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>Ge(!0)}];case`selection-controls`:return[{id:`active`,label:`All Active`,apply:()=>{Ye(!0),g(!1),$e(!0),at(!1)}},{id:`indeterminate`,label:`Indeterminate`,apply:()=>{g(!0),at(!1)}},{id:`disabled`,label:`Disabled Group`,apply:()=>at(!0)}];case`text-inputs`:return[{id:`filled`,label:`Default Filled`,apply:()=>{ut(!1),ft(!1),ht(!0)}},{id:`outlined`,label:`Outlined + Counter`,apply:()=>{ut(!0),ft(!1),ht(!0)}},{id:`error`,label:`Error State`,apply:()=>{ft(!0)}}];case`select`:return[{id:`std`,label:`Standard`,apply:()=>{xt(!1),Ct(!1),Tt(`search`)}},{id:`outlined`,label:`Outlined + List Icon`,apply:()=>{xt(!0),Ct(!1),Tt(`list`)}},{id:`disabled`,label:`Disabled`,apply:()=>Ct(!0)}];case`typography`:return[{id:`heading`,label:`Section Heading`,apply:()=>{kt(`h3`),jt(`default`),w(!1),Nt(!1),Ft(!1)}},{id:`accent-overline`,label:`Accent Overline`,apply:()=>{kt(`overline`),jt(`accent`),w(!1),Nt(!1),Ft(!1)}},{id:`danger-caption`,label:`Danger Caption`,apply:()=>{kt(`caption`),jt(`danger`),w(!1),Nt(!1),Ft(!1)}}];case`banner`:return[{id:`info`,label:`Info Notice`,apply:()=>{Rt(`info`),Bt(!0)}},{id:`warning`,label:`Warning Alert`,apply:()=>{Rt(`warning`),Bt(!0)}},{id:`danger`,label:`Danger Alert`,apply:()=>{Rt(`danger`),Bt(!0)}},{id:`success`,label:`Success Confirmation`,apply:()=>{Rt(`success`),Bt(!1)}}];case`card`:return[{id:`raised`,label:`Raised Interactive`,apply:()=>{Wt(`default`),Kt(`raised`),Jt(`md`),Xt(!0)}},{id:`info`,label:`Info Surface`,apply:()=>{Wt(`info`),Kt(`none`),Jt(`md`),Xt(!1)}},{id:`overlay`,label:`Overlay Large`,apply:()=>{Wt(`default`),Kt(`overlay`),Jt(`lg`),Xt(!0)}}];case`badge-chip`:return[{id:`operational`,label:`Operational`,apply:()=>{tn(`success`),rn(`subtle`),on(`Operational`),cn(`filled`),un(`primary`)}},{id:`warning`,label:`Warning Strong`,apply:()=>{tn(`warning`),rn(`strong`),on(`Degraded`),cn(`filled`),un(`warning`)}},{id:`danger`,label:`Danger Alert`,apply:()=>{tn(`danger`),rn(`strong`),on(`Incident`),cn(`outlined`),un(`danger`)}}];case`avatar`:return[{id:`badge`,label:`With Status Badge`,apply:()=>{j(`primary`),_n(`medium`),M(!1),bn(!0)}},{id:`bordered`,label:`Bordered Large`,apply:()=>{j(`primary`),_n(`large`),M(!0),bn(!0)}},{id:`danger`,label:`Danger Accent`,apply:()=>{j(`danger`),M(!1)}}];case`progress`:return[{id:`primary`,label:`Primary Loaders`,apply:()=>{Sn(`primary`),wn(`medium`),En(!1)}},{id:`large`,label:`Large Scale`,apply:()=>{Sn(`primary`),wn(`large`),En(!1)}},{id:`paused`,label:`Paused Skeletons`,apply:()=>En(!0)}];case`overlays`:return[{id:`pop-bottom`,label:`Open Popover (Bottom)`,apply:()=>{Rn(`bottom-start`),In(!0),Bn(!1)}},{id:`pop-top`,label:`Popover (Top)`,apply:()=>{Rn(`top`),In(!0),Bn(!1)}},{id:`menu`,label:`Open Menu`,apply:()=>{In(!1),Bn(!0)}}];case`dialog`:return[{id:`dlg-md`,label:`Medium (560px)`,apply:()=>{Gn(`md`),qn(!0),Jn(!0),N(!0)}},{id:`dlg-lg`,label:`Large Form (780px)`,apply:()=>{Gn(`lg`),qn(!0),Jn(!0),N(!0)}},{id:`dlg-blocking`,label:`Non-dismissible`,apply:()=>{Gn(`sm`),qn(!1),Jn(!1),N(!0)}}];case`side-sheet`:return[{id:`ss-default`,label:`Default (480px + Fullscreen)`,apply:()=>{z(480),Qn(!0),I(!0),$n(!0),ar(`#007079`),F(!0)}},{id:`ss-wide`,label:`Wide Inspector (640px)`,apply:()=>{z(640),Qn(!0),$n(!0),ar(`#243746`),F(!0)}},{id:`ss-nonblocking`,label:`Non-blocking Docked`,apply:()=>{z(420),Qn(!1),I(!0),ar(`#eb0000`),F(!0)}}];case`dates`:return[{id:`dt`,label:`DateTime`,apply:()=>U(`datetime`)},{id:`dist`,label:`Distance`,apply:()=>U(`distance`)},{id:`rel`,label:`Relative`,apply:()=>U(`relative`)}];default:return[]}})(),K={};fe&&(K[`--eds-color-bg-accent-fill-emphasis-default`]=fe),me&&(K[`--eds-spacing-border-radius-rounded`]=me),ge&&(K[`--fwc-star-progress-color`]=ge),ve&&(K[`--fwc-skeleton-fill-color`]=ve),be&&(K[`--fwc-avatar-size`]=be),Se&&(K[`--fwc-checkbox-size`]=Se),we&&(K[`--fwc-chip-size`]=we);let ei=Object.keys(K).length>0;if(!t)return null;let ti=(()=>{switch(e){case`button`:{let e=[`variant="${f}"`,`color="${p}"`,Ae===`md`?``:`size="${Ae}"`,je?`dense`:``,Fe?`icon="notifications"`:``,Fe&&Le?`trailing-icon`:``,Ne?`disabled`:``].filter(Boolean).join(` `);return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/button';\n\n<fwc-button ${e}>${Ee}</fwc-button>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Button } from '@equinor/fusion-components-react/button';\n\n<Button\n  variant="${f}"\n  color="${p}"\n  size="${Ae}"${je?`
  dense`:``}${Fe?`
  icon="notifications"`:``}${Fe&&Le?`
  trailingIcon`:``}${Ne?`
  disabled`:``}\n  onFusionClick={(e) => console.log(e.detail)}\n>\n  ${Ee}\n</Button>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<!-- Option A: One-script autoloader + scoped <fwc-theme> -->\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n<!-- Option B: One-by-one code-split entries (shared Lit chunk) -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script> -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"><\/script> -->\n\n<fwc-theme color-scheme="light">\n  <fwc-button ${e}>${Ee}</fwc-button>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`cta_btn`,component:`Button`,variant:f===`ghost`?`ghost`:p===`danger`?`danger`:p===`secondary`?`secondary`:`primary`,size:Ae,child:`cta_label`,action:{event:{name:`deploy_release`}}},null,2)}]}case`icon-button`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/icon-button';\n\n<fwc-icon-button icon="notifications" color="${ze}" size="${h}"${He?` rounded`:``}${We?` disabled`:``}></fwc-icon-button>\n<fwc-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${h}"${He?` rounded`:``}${Ke?` on`:``}></fwc-icon-button-toggle>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { IconButton, IconButtonToggle } from '@equinor/fusion-components-react/icon-button';\n\n<IconButton icon="notifications" color="${ze}" size="${h}"${He?` rounded`:``}${We?` disabled`:``} />\n<IconButtonToggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="${h}"${He?` rounded`:``}${Ke?` on`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon-button.js"><\/script>\n\n<fwc-theme>\n  <fwc-icon-button icon="notifications" color="${ze}" size="${h}"></fwc-icon-button>\n</fwc-theme>`}];case`selection-controls`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fwc-checkbox${Je?` checked`:``}${Ze?` indeterminate`:``}${v?` disabled`:``}></fwc-checkbox>\n<fwc-switch${Qe?` selected`:``}${v?` disabled`:``}></fwc-switch>\n<fwc-radio name="basin" value="north"${_===`north`?` checked`:``}></fwc-radio>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${Je}} indeterminate={${Ze}} disabled={${v}} />\n<Switch selected={${Qe}} disabled={${v}} />\n<Radio name="basin" value="north" checked={${_===`north`}} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-checkbox${Je?` checked`:``}></fwc-checkbox>\n  <fwc-switch${Qe?` selected`:``}></fwc-switch>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`confirm`,component:`CheckBox`,label:`Enable strict EDS v2 tokens`,value:{"@path":`/enabled`}},null,2)}];case`text-inputs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fwc-textinput label="${b}" value="${ct}"${x?` outlined`:``}${dt?` error-message="Required field"`:``}${pt?` char-counter max-length="40"`:``}></fwc-textinput>\n<fwc-textarea label="Notes" rows="${vt}"${x?` outlined`:``}></fwc-textarea>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${b}"\n  value="${ct}"${x?`
  outlined`:``}${dt?`
  errorMessage="Required field"`:``}${pt?`
  charCounter
  maxLength={40}`:``}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/textinput.js"><\/script>\n\n<fwc-theme>\n  <fwc-textinput label="${b}" value="${ct}"${x?` outlined`:``}></fwc-textinput>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`facility`,component:`TextField`,label:b,variant:`shortText`,value:{"@path":`/facility`}},null,2)}];case`select`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-select label="Environment"${bt?` outlined`:``}${St?` disabled`:``}>\n  <fwc-list-item value="prod" selected>Production</fwc-list-item>\n  <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  <fwc-list-item value="ci">Continuous Integration</fwc-list-item>\n</fwc-select>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Select, ListItem } from '@equinor/fusion-components-react';\n\n<Select label="Environment"${bt?` outlined`:``}${St?` disabled`:``}>\n  <ListItem value="prod" selected>Production</ListItem>\n  <ListItem value="qa">Quality Assurance</ListItem>\n</Select>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/select.js"><\/script>\n\n<fwc-theme>\n  <fwc-select label="Environment"${bt?` outlined`:``}${St?` disabled`:``}>\n    <fwc-list-item value="prod" selected>Production</fwc-list-item>\n    <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  </fwc-select>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`env_picker`,component:`ChoicePicker`,label:`Environment`,variant:`mutuallyExclusive`,value:{"@path":`/env`},options:[{label:`Production`,value:`prod`},{label:`QA`,value:`qa`}]},null,2)}];case`typography`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/typography';\n\n<fwc-typography variant="${Ot}"${At==="default"?``:` tone="${At}"`}${C?` bold`:``}${Mt?` italic`:``}${Pt?` no-wrap`:``}>${It}</fwc-typography>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Typography } from '@equinor/fusion-components-react/typography';\n\n<Typography variant="${Ot}"${At==="default"?``:` tone="${At}"`}${C?` bold`:``}${Mt?` italic`:``}${Pt?` noWrap`:``}>\n  ${It}\n</Typography>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/typography.js"><\/script>\n\n<fwc-theme>\n  <fwc-typography variant="${Ot}">${It}</fwc-typography>\n</fwc-theme>`}];case`banner`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/banner';\n\n<fwc-banner tone="${T}"${zt?` dismissible`:``}>\n  ${Vt}\n  <fwc-button slot="actions" variant="outlined" size="sm">Inspect</fwc-button>\n</fwc-banner>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Banner } from '@equinor/fusion-components-react/banner';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Banner tone="${T}"${zt?` dismissible onClose={(e) => console.log(e.detail)}`:``}>\n  <Banner.Message>${Vt}</Banner.Message>\n  <Banner.Actions>\n    <Button variant="outlined" size="sm">Inspect</Button>\n  </Banner.Actions>\n</Banner>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/banner.js"><\/script>\n\n<fwc-theme>\n  <fwc-banner tone="${T}"${zt?` dismissible`:``}>${Vt}</fwc-banner>\n</fwc-theme>`}];case`card`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/card';\n\n<fwc-card variant="${Ut}" elevation="${Gt}" padding="${qt}"${Yt?` interactive`:``} heading="${Zt}" subheading="${$t}">\n  <p>Structured EDS v2 card surface with slots for media, header, body, and actions.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined" size="sm">Open</fwc-button>\n  </div>\n</fwc-card>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Card } from '@equinor/fusion-components-react/card';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Card variant="${Ut}" elevation="${Gt}" padding="${qt}"${Yt?` interactive onFusionClick={(e) => console.log(e.detail)}`:``} heading="${Zt}" subheading="${$t}">\n  <Card.Content>Structured EDS v2 card surface.</Card.Content>\n  <Card.Actions>\n    <Button variant="outlined" size="sm">Open</Button>\n  </Card.Actions>\n</Card>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/card.js"><\/script>\n\n<fwc-theme>\n  <fwc-card variant="${Ut}" elevation="${Gt}" heading="${Zt}">Card body</fwc-card>\n</fwc-theme>`}];case`badge-chip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fwc-badge tone="${E}" emphasis="${nn}" size="${D}">${O}</fwc-badge>\n<fwc-chip variant="${sn}" color="${ln}" size="${dn}" value="North Sea"${pn?` removable`:``}></fwc-chip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Badge, Chip } from '@equinor/fusion-components-react';\n\n<Badge tone="${E}" emphasis="${nn}" size="${D}">${O}</Badge>\n<Chip variant="${sn}" color="${ln}" size="${dn}" value="North Sea"${pn?` removable`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/chip.js"><\/script>\n\n<fwc-theme>\n  <fwc-badge tone="${E}" emphasis="${nn}">${O}</fwc-badge>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`status`,component:`Badge`,text:O,tone:E,emphasis:nn},null,2)}];case`overlays`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fwc-popover placement="${Ln}"${Fn?` show`:``}>\n  <fwc-button variant="outlined">Toggle popover</fwc-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fwc-popover>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Popover, Button } from '@equinor/fusion-components-react';\n\n<Popover placement="${Ln}" show={open}>\n  <Button variant="outlined" onFusionClick={() => setOpen(!open)}>Toggle popover</Button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</Popover>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/popover.js"><\/script>\n\n<fwc-theme>\n  <fwc-popover placement="${Ln}">\n    <fwc-button variant="outlined">Toggle popover</fwc-button>\n    <div slot="popover">Anchored via @floating-ui/dom</div>\n  </fwc-popover>\n</fwc-theme>`}];case`dialog`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/dialog';\nimport '@equinor/fusion-components-web/button';\n\n<fwc-dialog\n  size="${Wn}"${Un?`
  open`:``}${Kn?``:`
  dismissible="false"`}${P?``:`
  closable="false"`}\n  heading="Publish delivery plan"\n>\n  <p>Confirm the changes before publishing to GitHub.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined">Cancel</fwc-button>\n    <fwc-button variant="contained">Publish</fwc-button>\n  </div>\n</fwc-dialog>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Dialog } from '@equinor/fusion-components-react/dialog';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Dialog\n  open={open}\n  size="${Wn}"\n  isDismissable={${Kn}}\n  closable={${P}}\n  onClose={() => setOpen(false)}\n>\n  <Dialog.Header>\n    <Dialog.Title>Publish delivery plan</Dialog.Title>\n  </Dialog.Header>\n  <Dialog.CustomContent>\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </Dialog.CustomContent>\n  <Dialog.Actions>\n    <Button variant="outlined" onFusionClick={() => setOpen(false)}>Cancel</Button>\n    <Button variant="contained" onFusionClick={() => setOpen(false)}>Publish</Button>\n  </Dialog.Actions>\n</Dialog>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-dialog open size="${Wn}" heading="Publish delivery plan">\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </fwc-dialog>\n</fwc-theme>`}];case`side-sheet`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/side-sheet';\n\n<fwc-side-sheet${Yn?`
  open`:``}\n  min-width="${rr}"${Xn?``:`
  dismissible="false"`}${Zn?``:`
  modal="false"`}${L?`
  enable-fullscreen`:``}${R?``:`
  animate="false"`}\n  indicator-color="${ir}"\n  heading="Artifact Inspector"\n  sub-heading="Drag the left edge to resize"\n>\n  <p>Inspect details without leaving the main workspace.</p>\n</fwc-side-sheet>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SideSheet } from '@equinor/fusion-components-react/side-sheet';\n\n<SideSheet\n  isOpen={open}\n  isDismissable={${Xn}}\n  modal={${Zn}}\n  minWidth={${rr}}\n  enableFullscreen={${L}}\n  animate={${R}}\n  onClose={() => setOpen(false)}\n>\n  <SideSheet.Indicator color="${ir}" />\n  <SideSheet.Title title="Artifact Inspector" />\n  <SideSheet.SubTitle subTitle="Drag the left edge to resize" />\n  <SideSheet.Content>\n    <p>Inspect details without leaving the main workspace.</p>\n  </SideSheet.Content>\n</SideSheet>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-side-sheet open min-width="${rr}" enable-fullscreen heading="Artifact Inspector">\n    <p>Drag the left edge handle to resize.</p>\n  </fwc-side-sheet>\n</fwc-theme>`}];case`tabs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/tabs';\n\n<fwc-tabs variant="${cr}"${pr?` scrollable`:``}${ur?``:` display-line="false"`}${vr?` panel-height="140px"`:``}>\n  <fwc-tab tab-key="overview">Overview</fwc-tab>\n  <fwc-tab tab-key="telemetry">Telemetry</fwc-tab>\n  <fwc-tab tab-key="audit"${br?` disabled`:``}>Audit Log</fwc-tab>\n  <fwc-tab tab-key="settings"${mr?` align="right"`:``}>Settings</fwc-tab>\n  <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="telemetry">Telemetry content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="audit">Audit log content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n</fwc-tabs>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Tabs, Tab } from '@equinor/fusion-components-react/tabs';\n\n<Tabs variant="${cr}"${pr?` scrollable`:``}${ur?``:` displayLine={false}`}${vr?` panelHeight="140px"`:``} onChange={(e) => console.log(e.detail)}>\n  <Tab tabKey="overview" title="Overview">Overview content</Tab>\n  <Tab tabKey="telemetry" title="Telemetry">Telemetry content</Tab>\n  <Tab tabKey="audit" title="Audit Log"${br?` disabled`:``}>Audit log content</Tab>\n  <Tab tabKey="settings" title="Settings"${mr?` right`:``}>Settings content</Tab>\n</Tabs>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-tabs variant="${cr}">\n    <fwc-tab tab-key="overview">Overview</fwc-tab>\n    <fwc-tab tab-key="settings" align="right">Settings</fwc-tab>\n    <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n    <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n  </fwc-tabs>\n</fwc-theme>`}];case`stepper`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/stepper';\n\n<fwc-stepper initial-step-key="config"${Cr?` force-order`:``}${Tr?` hide-nav-buttons`:``}${Nr?` vertical-steps`:``}${Fr?` horizontal-title`:``}${Lr?` divider`:``}>\n  <fwc-step step-key="config" title="Configure" description="Select target environment"${zr?` done`:``}>\n    <p>Configure deployment parameters and target cluster.</p>\n  </fwc-step>\n  <fwc-step step-key="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts and telemetry checks.</p>\n  </fwc-step>\n  <fwc-step step-key="release" title="Release" description="Publish to Fusion Portal">\n    <p>Review release notes and publish to production.</p>\n  </fwc-step>\n</fwc-stepper>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Stepper, Step } from '@equinor/fusion-components-react/stepper';\n\n<Stepper\n  initialStepKey="config"${Cr?`
  forceOrder`:``}${Tr?`
  hideNavButtons`:``}${Nr?`
  verticalSteps`:``}${Fr?`
  horizontalTitle`:``}${Lr?`
  divider`:``}\n  onChange={(stepKey, allSteps) => console.log(stepKey, allSteps)}\n>\n  <Step stepKey="config" title="Configure" description="Select target environment"${zr?` done`:``}>\n    <p>Configure deployment parameters.</p>\n  </Step>\n  <Step stepKey="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts.</p>\n  </Step>\n  <Step stepKey="release" title="Release" description="Publish to Fusion Portal">\n    <p>Publish to production.</p>\n  </Step>\n</Stepper>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-stepper initial-step-key="config"${Lr?` divider`:``}>\n    <fwc-step step-key="config" title="Configure">Step 1 content</fwc-step>\n    <fwc-step step-key="validate" title="Validate">Step 2 content</fwc-step>\n  </fwc-stepper>\n</fwc-theme>`}];default:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '${t.webSubpath}';\n\n<${t.tags[0]}></${t.tags[0]}>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ... } from '${t.reactSubpath}';`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/${t.webSubpath.split(`/`).pop()}.js"><\/script>\n\n<fwc-theme>\n  <${t.tags[0]}></${t.tags[0]}>\n</fwc-theme>`}]}})(),ni=ei?ti.map(e=>{let t=Object.entries(K);if(e.id===`html`||e.id===`bundle`){let n=`<style>\n  .demo-host {\n${t.map(([e,t])=>`    ${e}: ${t};`).join(`
`)}\n  }\n</style>\n\n`;return{...e,code:`${n}${e.code}`}}if(e.id===`react`){let n=`const tokenOverrides = {\n${t.map(([e,t])=>`  '${e}': '${t}',`).join(`
`)}\n} as React.CSSProperties;\n\n`;return{...e,code:`${n}${e.code}`}}return e}):ti,ri=()=>{switch(e){case`button`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`16px`},children:[(0,S.jsx)(ne,{variant:f,color:p,size:Ae,dense:je,disabled:Ne,icon:Fe?`notifications`:void 0,trailingIcon:Le,onFusionClick:e=>W(`fusion-click`,{variant:e.detail?.variant,color:p}),children:Ee}),(0,S.jsx)(ie,{href:`#api`,variant:f===`contained`||f===`outlined`||f===`ghost`?f:`outlined`,color:p,dense:je,disabled:Ne,icon:Fe?`external_link`:void 0,trailingIcon:Le,label:`API docs link`})]});case`icon-button`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,S.jsx)(hr,{icon:`notifications`,color:ze,size:h,rounded:He,disabled:We,label:`Notifications`,onFusionClick:e=>W(`fusion-click`,e.detail)}),(0,S.jsx)(gr,{onIcon:`wifi`,offIcon:`wifi_off`,onColor:`success`,offColor:`danger`,size:h,rounded:He,disabled:We,on:Ke,onChange:e=>{let t=e.detail;typeof t?.isOn==`boolean`&&(qe(t.isOn),W(`toggle-change`,t))}})]});case`selection-controls`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,S.jsx)(te,{label:`Strict tokens`,children:(0,S.jsx)(ce,{checked:Je,indeterminate:Ze,disabled:v,onFusionChange:e=>{Ye(!!e.detail?.checked),g(!1),W(`checkbox:fusion-change`,e.detail)}})}),(0,S.jsx)(te,{label:`Auto-deploy`,children:(0,S.jsx)(le,{selected:Qe,disabled:v,onFusionChange:e=>{$e(!!e.detail?.selected),W(`switch:fusion-change`,e.detail)}})}),(0,S.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`12px`},children:[(0,S.jsx)(te,{label:`North Sea`,children:(0,S.jsx)(Jr,{name:`basin-demo`,value:`north`,checked:_===`north`,disabled:v,onFusionChange:()=>{it(`north`),W(`radio:fusion-change`,{value:`north`})}})}),(0,S.jsx)(te,{label:`Barents`,children:(0,S.jsx)(Jr,{name:`basin-demo`,value:`barents`,checked:_===`barents`,disabled:v,onFusionChange:()=>{it(`barents`),W(`radio:fusion-change`,{value:`barents`})}})})]})]});case`text-inputs`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`20px`,width:`100%`,maxWidth:`640px`},children:[(0,S.jsx)(da,{label:b,value:ct,icon:`search`,outlined:x,errorMessage:dt?`Field requires a valid facility code`:``,charCounter:pt,maxLength:40,helper:`Equinor asset identifier`,helperPersistent:!0,onFusionInput:e=>{lt(e.detail?.value??``),W(`textinput:fusion-input`,e.detail)}}),(0,S.jsx)(ua,{label:`Operational note`,value:gt,rows:vt,outlined:x,errorMessage:dt?`Description is required`:``,charCounter:pt,maxLength:140,onFusionInput:e=>{_t(e.detail?.value??``),W(`textarea:fusion-input`,e.detail)}})]});case`select`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:`24px`,width:`100%`,maxWidth:`680px`},children:[(0,S.jsxs)(fi,{label:`Target environment`,outlined:bt,disabled:St,onChange:e=>W(`select:change`,e.detail),children:[(0,S.jsx)(kr,{value:`prod`,selected:!0,children:`Production`}),(0,S.jsx)(kr,{value:`qa`,children:`Quality Assurance`}),(0,S.jsx)(kr,{value:`ci`,children:`Continuous Integration`})]}),(0,S.jsx)(`div`,{style:{flex:`1 1 260px`,minWidth:`240px`},children:(0,S.jsx)(ui,{resolver:Dt,children:(0,S.jsx)(di,{label:`Search Fusion apps`,placeholder:`Type to search (e.g. fusion, portal)…`,leadingIcon:wt,disabled:St,onSelect:e=>W(`searchable-dropdown:select`,e.detail)})})})]});case`typography`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,width:`100%`,maxWidth:`560px`},children:[(0,S.jsx)(Z,{variant:Ot,tone:At,bold:C,italic:Mt,noWrap:Pt,children:It}),(0,S.jsx)(Z,{variant:`body_short`,tone:`subtle`,children:`EDS v2 semantic tokens adapt automatically between Light and Dark color schemes.`})]});case`banner`:return(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`},children:(0,S.jsxs)(mt,{tone:T,dismissible:zt,onClose:e=>W(`banner:close`,e.detail),children:[(0,S.jsx)(mt.Message,{children:Vt}),(0,S.jsx)(mt.Actions,{children:(0,S.jsx)(ne,{variant:`outlined`,size:`sm`,onFusionClick:()=>W(`banner:action`,{tone:T}),children:`Inspect`})})]})});case`card`:return(0,S.jsx)(`div`,{style:{width:`100%`,maxWidth:`420px`},children:(0,S.jsxs)(Et,{variant:Ut,elevation:Gt,padding:qt,interactive:Yt,heading:Zt,subheading:$t,onFusionClick:e=>W(`card:fusion-click`,{variant:e.detail?.variant}),children:[(0,S.jsx)(Et.Content,{children:(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Structured EDS v2 card container supporting semantic surfaces, elevation tokens, and keyboard-accessible interactions.`})}),(0,S.jsxs)(Et.Actions,{children:[(0,S.jsx)(ne,{variant:`outlined`,size:`sm`,children:`Details`}),(0,S.jsx)(ne,{variant:`ghost`,size:`sm`,children:`Share`})]})]})});case`badge-chip`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,S.jsx)(ue,{tone:E,emphasis:nn,size:D,children:O}),(0,S.jsx)(oe,{variant:sn,color:ln,size:dn,value:`North Sea`,removable:pn,style:we?{"--fwc-chip-size":we}:void 0,onFusionRemove:e=>W(`chip:fusion-remove`,e.detail)}),(0,S.jsx)(`div`,{style:{position:`relative`,display:`inline-flex`},children:(0,S.jsx)(ot,{value:`FC`,color:`primary`,size:`medium`,children:(0,S.jsx)(ue,{slot:`badge`,circular:!0,color:`success`,icon:`check`,size:`small`})})})]});case`avatar`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,S.jsx)(ot,{value:hn,color:A,size:gn,border:vn,style:be?{"--fwc-avatar-size":be}:void 0,children:yn&&(0,S.jsx)(ue,{slot:`badge`,circular:!0,color:`success`,icon:`person`,size:`small`})}),(0,S.jsx)(Gr,{src:Sa,alt:`Equinor offshore illustration`,style:{width:`220px`,height:`110px`,borderRadius:`6px`,overflow:`hidden`}})]});case`progress`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`24px`,width:`100%`},children:[(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`28px`},children:[(0,S.jsx)(ae,{color:xn,size:Cn}),(0,S.jsx)(se,{color:xn,size:Cn}),(0,S.jsx)(re,{color:xn,size:Cn})]}),(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,width:`100%`,maxWidth:`420px`},children:[(0,S.jsx)(Ei,{fluid:!0,inactive:Tn}),(0,S.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,alignItems:`center`},children:[(0,S.jsx)(Ei,{variant:`circle`,size:`medium`,inactive:Tn}),(0,S.jsx)(Ei,{variant:`rectangle`,size:`small`,fluid:!0,inactive:Tn})]})]})]});case`utilities`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`100%`,maxWidth:`520px`},children:[Dn===`horizontal`?(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section A`}),(0,S.jsx)(fr,{orientation:`horizontal`,spacing:kn}),(0,S.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section B`})]}):(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,height:`48px`,gap:`12px`},children:[(0,S.jsx)(`span`,{children:`Left`}),(0,S.jsx)(fr,{orientation:`vertical`,spacing:kn}),(0,S.jsx)(`span`,{children:`Right`})]}),(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`16px`},children:[(0,S.jsxs)(`div`,{style:{position:`relative`,padding:`12px 20px`,borderRadius:`6px`,border:`1px solid var(--doc-border-default)`,cursor:`pointer`,userSelect:`none`},children:[`Click for Ripple`,(0,S.jsx)($r,{primary:!0})]}),(0,S.jsx)(Sr,{onIntersect:e=>W(`intersection`,e.detail),children:(0,S.jsx)(`span`,{className:`doc-pill doc-pill--accent`,children:`Observed in viewport`})})]})]});case`list`:return(0,S.jsx)(`div`,{style:{maxWidth:`420px`,border:`1px solid var(--doc-border-subtle)`,borderRadius:`6px`},children:(0,S.jsxs)(Or,{activatable:Nn,multi:jn,onSelected:e=>W(`list:selected`,e.detail),children:[(0,S.jsxs)(kr,{graphic:`icon`,hasMeta:!0,children:[(0,S.jsx)(Xe,{slot:`graphic`,name:`home`}),(0,S.jsx)(`span`,{children:`Overview Dashboard`}),(0,S.jsx)(Xe,{slot:`meta`,name:`chevron_right`})]}),(0,S.jsxs)(kr,{twoline:!0,graphic:`icon`,children:[(0,S.jsx)(Xe,{slot:`graphic`,name:`settings`}),(0,S.jsx)(`span`,{children:`Workspace Policies`}),(0,S.jsx)(`span`,{slot:`secondary`,children:`EDS v2 tokens & permissions`})]}),(0,S.jsx)(Ar,{children:`Enable automatic telemetry`}),(0,S.jsx)(jr,{children:`Norway East cluster`})]})});case`overlays`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`32px`},children:[(0,S.jsxs)(qr,{placement:Ln,show:Fn,onToggle:e=>{let t=e.detail;typeof t?.show==`boolean`&&(In(t.show),W(`popover:toggle`,t))},children:[(0,S.jsx)(ne,{variant:`outlined`,onFusionClick:()=>{let e=!Fn;In(e),W(`popover:click`,{show:e})},children:Fn?`Close popover`:`Open popover`}),(0,S.jsxs)(`div`,{slot:`popover`,style:{maxWidth:`240px`,fontSize:`0.84375rem`},children:[(0,S.jsx)(`strong`,{children:`Floating UI Popover`}),(0,S.jsxs)(`p`,{style:{margin:`6px 0 0`,color:`var(--doc-text-secondary)`},children:[`Properly placed in `,(0,S.jsx)(`code`,{children:`slot="popover"`}),` so it stays completely hidden until opened.`]})]})]}),(0,S.jsxs)(`div`,{ref:Hn,style:{position:`relative`,display:`inline-block`},children:[(0,S.jsx)(ne,{variant:`contained`,icon:`chevron_down`,trailingIcon:!0,onFusionClick:()=>{let e=!zn;Bn(e),W(`menu:toggle`,{open:e})},children:`Actions menu`}),(0,S.jsxs)(Mr,{open:zn,anchor:Vn,onAction:e=>{W(`menu:action`,e.detail),Bn(!1)},onClosed:()=>Bn(!1),children:[(0,S.jsx)(kr,{value:`inspect`,children:`Inspect tokens`}),(0,S.jsx)(kr,{value:`export`,children:`Export manifest`}),(0,S.jsx)(kr,{value:`archive`,children:`Archive item`})]})]})]});case`dialog`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,S.jsxs)(ne,{variant:`contained`,onFusionClick:()=>{N(!0),W(`dialog:open`,{size:Wn})},children:[`Open `,Wn.toUpperCase(),` dialog`]}),(0,S.jsxs)(dr,{open:Un,size:Wn,isDismissable:Kn,closable:P,onClose:e=>{N(!1),W(`dialog:close`,e.detail)},children:[(0,S.jsx)(dr.Header,{children:(0,S.jsx)(dr.Title,{children:`Publish delivery plan`})}),(0,S.jsxs)(dr.CustomContent,{children:[(0,S.jsxs)(`p`,{style:{marginTop:0},children:[(0,S.jsx)(`code`,{children:`<fwc-dialog>`}),` uses the native HTML `,(0,S.jsx)(`code`,{children:`<dialog>`}),` `,`element for top-layer stacking, focus trapping, and EDS v2 Light/Dark styling.`]}),(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,S.jsx)(da,{label:`Release title`,value:`Fusion Components v0.2`,outlined:!0}),(0,S.jsx)(ua,{label:`Summary notes`,value:`Added responsive Dialog and resizable SideSheet components.`,outlined:!0,rows:3})]})]}),(0,S.jsxs)(dr.Actions,{children:[(0,S.jsx)(ne,{variant:`outlined`,onFusionClick:()=>{N(!1),W(`dialog:action`,{action:`cancel`})},children:`Cancel`}),(0,S.jsx)(ne,{variant:`contained`,onFusionClick:()=>{N(!1),W(`dialog:action`,{action:`publish`})},children:`Publish`})]})]})]});case`side-sheet`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,S.jsx)(ne,{variant:`contained`,onFusionClick:()=>{F(!0),W(`side-sheet:open`,{minWidth:rr})},children:`Open SideSheet`}),or!==null&&(0,S.jsxs)(ue,{tone:`info`,emphasis:`subtle`,children:[`Resized: `,or,`px`]}),(0,S.jsxs)(Ti,{isOpen:Yn,isDismissable:Xn,modal:Zn,minWidth:rr,enableFullscreen:L,animate:R,onClose:e=>{F(!1),W(`side-sheet:close`,e.detail)},onResize:e=>{sr(e.detail.width),W(`side-sheet:resize`,e.detail)},children:[(0,S.jsx)(Ti.Indicator,{color:ir}),(0,S.jsx)(Ti.Title,{title:`Artifact Inspector`}),(0,S.jsx)(Ti.SubTitle,{subTitle:`Drag the left edge handle to resize`}),(0,S.jsx)(Ti.Actions,{children:(0,S.jsx)(hr,{icon:`refresh`,size:`small`,color:`neutral`,label:`Refresh`,onFusionClick:()=>W(`side-sheet:action`,{action:`refresh`})})}),(0,S.jsxs)(Ti.Content,{children:[(0,S.jsxs)(`p`,{style:{marginTop:0},children:[`Ported from `,(0,S.jsx)(`code`,{children:`@equinor/fusion-react-side-sheet`}),` with native Pointer Events resizing, fullscreen toggle, and EDS v2 Light & Dark surface tokens.`]}),(0,S.jsx)(fr,{}),(0,S.jsx)(`p`,{children:`Try dragging the double-bar handle along the left edge or toggling fullscreen from the header bar.`})]})]})]});case`tabs`:return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsxs)(la,{variant:cr,scrollable:pr,displayLine:ur,panelHeight:vr?`140px`:void 0,onChange:e=>W(`tabs:change`,e.detail),children:[(0,S.jsx)(ia,{tabKey:`overview`,title:`Overview`,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Asset Overview`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Johan Sverdrup Phase 2 operations summary styled with EDS v2 Light & Dark semantic tokens. Use ArrowLeft, ArrowRight, Home, and End keys to navigate tabs.`})]})}),(0,S.jsx)(ia,{tabKey:`telemetry`,title:`Telemetry`,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Live Telemetry`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`14 active sensors streaming at 99.98% uptime across North Sea clusters.`})]})}),(0,S.jsx)(ia,{tabKey:`audit`,title:`Audit Log`,disabled:br,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Audit Trail`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Latest deployment verified with zero policy warnings.`})]})}),(0,S.jsx)(ia,{tabKey:`settings`,title:`Settings`,right:mr,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Workspace Settings`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Right-aligned tabs separate utility views from primary navigation tabs.`})]})})]})});case`stepper`:return(0,S.jsx)(`div`,{style:{width:`100%`},children:(0,S.jsxs)(Li,{initialStepKey:`config`,forceOrder:Cr,hideNavButtons:Tr,verticalSteps:Nr,horizontalTitle:Fr,divider:Lr,onChange:(e,t)=>W(`stepper:change`,{stepKey:e,done:t.filter(e=>e.done).map(e=>e.key)}),children:[(0,S.jsx)(Ri,{stepKey:`config`,title:`Configure`,description:`Target environment`,done:zr,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Step 1: Configuration`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Select target environment, region, and EDS v2 token profile before validation.`})]})}),(0,S.jsx)(Ri,{stepKey:`validate`,title:`Validate`,description:`Automated checks`,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Step 2: Validation`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Verify contract schemas, accessibility roles, and Light/Dark visual snapshots.`})]})}),(0,S.jsx)(Ri,{stepKey:`release`,title:`Release`,description:`Publish package`,children:(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,S.jsx)(Z,{variant:`h6`,children:`Step 3: Release`}),(0,S.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Approve the changeset and publish to the Equinor Fusion Portal CDN.`})]})})]})});case`layout-page`:return(0,S.jsx)(`div`,{style:{height:`280px`,border:`1px solid var(--doc-border-default)`,borderRadius:`6px`,overflow:`hidden`},children:(0,S.jsxs)(Dr,{sidebar:Ur,children:[(0,S.jsxs)(`div`,{slot:`sidebar`,style:{width:`180px`,padding:`14px`,borderRight:`1px solid var(--doc-border-subtle)`,backgroundColor:`var(--doc-bg-subtle)`,fontSize:`0.84375rem`},children:[(0,S.jsx)(`strong`,{children:`Sidebar`}),(0,S.jsx)(`p`,{style:{margin:`8px 0 0`,color:`var(--doc-text-secondary)`},children:`Collapsible navigation column.`})]}),(0,S.jsx)(`div`,{slot:`content`,style:{height:`100%`},children:(0,S.jsxs)(Br,{children:[(0,S.jsxs)(Vr,{slot:`header`,children:[(0,S.jsx)(`span`,{slot:`breadcrumbs`,style:{fontSize:`0.75rem`},children:`Johan Sverdrup / Phase 2`}),(0,S.jsx)(`strong`,{slot:`title`,children:`Asset Telemetry`})]}),(0,S.jsxs)(`div`,{slot:`main`,style:{padding:`16px`,fontSize:`0.875rem`},children:[`Scrollable main region inside `,(0,S.jsx)(`code`,{children:`<fwc-page>`}),`.`]}),(0,S.jsx)(`div`,{slot:`footer`,style:{padding:`8px 16px`,borderTop:`1px solid var(--doc-border-subtle)`,fontSize:`0.78125rem`,color:`var(--doc-text-muted)`},children:`Footer status bar`})]})})]})});case`dates`:return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,fontSize:`0.9375rem`},children:[(0,S.jsxs)(`div`,{children:[(0,S.jsx)(`strong`,{children:`DateTime:`}),` `,(0,S.jsx)(er,{date:`2026-12-03T09:30:00Z`})]}),(0,S.jsxs)(`div`,{children:[(0,S.jsxs)(`strong`,{children:[`DateRange (`,Wr,`):`]}),` `,(0,S.jsx)(tr,{from:`2026-01-15`,to:`2026-12-03`,variant:Wr})]})]})}},ii=()=>{switch(e){case`button`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`btn-label`,children:`Label`}),(0,S.jsx)(`input`,{id:`btn-label`,className:`doc-knob__input`,value:Ee,onChange:e=>De(e.target.value)})]}),(0,S.jsx)($,{label:`Variant`,value:f,options:[`contained`,`outlined`,`ghost`],onChange:e=>Oe(e)}),(0,S.jsx)($,{label:`Color`,value:p,options:[`primary`,`secondary`,`danger`],onChange:ke}),(0,S.jsx)($,{label:`Size`,value:Ae,options:[`sm`,`md`,`lg`],onChange:m}),(0,S.jsx)(Q,{label:`Dense`,checked:je,onChange:Me}),(0,S.jsx)(Q,{label:`Icon`,checked:Fe,onChange:Ie}),(0,S.jsx)(Q,{label:`Trailing icon`,checked:Le,onChange:Re}),(0,S.jsx)(Q,{label:`Disabled`,checked:Ne,onChange:Pe})]});case`icon-button`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-color`,children:`Color`}),(0,S.jsx)(`select`,{id:`ib-color`,className:`doc-knob__select`,value:ze,onChange:e=>Be(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-size`,children:`Size`}),(0,S.jsx)(`select`,{id:`ib-size`,className:`doc-knob__select`,value:h,onChange:e=>Ve(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Rounded`,checked:He,onChange:Ue}),(0,S.jsx)(Q,{label:`Toggle on`,checked:Ke,onChange:qe}),(0,S.jsx)(Q,{label:`Disabled`,checked:We,onChange:Ge})]});case`selection-controls`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Checkbox checked`,checked:Je,onChange:Ye}),(0,S.jsx)(Q,{label:`Indeterminate`,checked:Ze,onChange:g}),(0,S.jsx)(Q,{label:`Switch selected`,checked:Qe,onChange:$e}),(0,S.jsx)(Q,{label:`Disabled`,checked:v,onChange:at})]});case`text-inputs`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ti-label`,children:`Label`}),(0,S.jsx)(`input`,{id:`ti-label`,className:`doc-knob__input`,value:b,onChange:e=>st(e.target.value)})]}),(0,S.jsx)(Q,{label:`Outlined`,checked:x,onChange:ut}),(0,S.jsx)(Q,{label:`Error state`,checked:dt,onChange:ft}),(0,S.jsx)(Q,{label:`Char counter`,checked:pt,onChange:ht}),(0,S.jsx)($,{label:`TextArea rows`,value:String(vt),options:[`2`,`3`,`5`],onChange:e=>yt(Number(e))})]});case`select`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Outlined`,checked:bt,onChange:xt}),(0,S.jsx)(Q,{label:`Disabled`,checked:St,onChange:Ct}),(0,S.jsx)($,{label:`Dropdown icon`,value:wt,options:[`search`,`list`],onChange:Tt})]});case`typography`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-text`,children:`Text`}),(0,S.jsx)(`input`,{id:`typo-text`,className:`doc-knob__input`,value:It,onChange:e=>Lt(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-variant`,children:`Variant`}),(0,S.jsx)(`select`,{id:`typo-variant`,className:`doc-knob__select`,value:Ot,onChange:e=>{kt(e.target.value)},children:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`ingress`,`body_short`,`body_long`,`caption`,`overline`,`meta`,`body_short_bold`,`body_short_italic`,`body_short_link`,`body_long_bold`,`body_long_italic`,`body_long_link`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-tone`,children:`Tone / Color`}),(0,S.jsx)(`select`,{id:`typo-tone`,className:`doc-knob__select`,value:At,onChange:e=>{jt(e.target.value)},children:[`default`,`strong`,`subtle`,`primary`,`accent`,`danger`,`warning`,`success`,`disabled`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Bold`,checked:C,onChange:w}),(0,S.jsx)(Q,{label:`Italic`,checked:Mt,onChange:Nt}),(0,S.jsx)(Q,{label:`No wrap`,checked:Pt,onChange:Ft})]});case`banner`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-msg`,children:`Message`}),(0,S.jsx)(`input`,{id:`banner-msg`,className:`doc-knob__input`,value:Vt,onChange:e=>Ht(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-tone`,children:`Tone`}),(0,S.jsx)(`select`,{id:`banner-tone`,className:`doc-knob__select`,value:T,onChange:e=>{Rt(e.target.value)},children:[`info`,`warning`,`danger`,`success`,`neutral`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Dismissible`,checked:zt,onChange:Bt})]});case`card`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-heading`,children:`Heading`}),(0,S.jsx)(`input`,{id:`card-heading`,className:`doc-knob__input`,value:Zt,onChange:e=>Qt(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-sub`,children:`Subheading`}),(0,S.jsx)(`input`,{id:`card-sub`,className:`doc-knob__input`,value:$t,onChange:e=>en(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-variant`,children:`Variant`}),(0,S.jsx)(`select`,{id:`card-variant`,className:`doc-knob__select`,value:Ut,onChange:e=>{Wt(e.target.value)},children:[`default`,`info`,`warning`,`danger`,`success`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)($,{label:`Elevation`,value:Gt,options:[`none`,`raised`,`overlay`],onChange:Kt}),(0,S.jsx)($,{label:`Padding`,value:qt,options:[`none`,`sm`,`md`,`lg`],onChange:Jt}),(0,S.jsx)(Q,{label:`Interactive`,checked:Yt,onChange:Xt})]});case`badge-chip`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-txt`,children:`Badge text`}),(0,S.jsx)(`input`,{id:`bg-txt`,className:`doc-knob__input`,value:O,onChange:e=>on(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-tone`,children:`Badge tone`}),(0,S.jsx)(`select`,{id:`bg-tone`,className:`doc-knob__select`,value:E,onChange:e=>tn(e.target.value),children:[`neutral`,`accent`,`info`,`success`,`warning`,`danger`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)($,{label:`Badge emphasis`,value:nn,options:[`subtle`,`strong`],onChange:rn}),(0,S.jsx)($,{label:`Chip variant`,value:sn,options:[`filled`,`outlined`],onChange:cn}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ch-col`,children:`Chip color`}),(0,S.jsx)(`select`,{id:`ch-col`,className:`doc-knob__select`,value:ln,onChange:e=>un(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)($,{label:`Chip size`,value:dn,options:[`small`,`medium`,`large`],onChange:fn}),(0,S.jsx)(Q,{label:`Chip removable`,checked:pn,onChange:mn})]});case`avatar`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-val`,children:`Initials`}),(0,S.jsx)(`input`,{id:`av-val`,className:`doc-knob__input`,value:hn,onChange:e=>k(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-col`,children:`Color`}),(0,S.jsx)(`select`,{id:`av-col`,className:`doc-knob__select`,value:A,onChange:e=>j(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)($,{label:`Size`,value:gn,options:[`x-small`,`small`,`medium`,`large`],onChange:_n}),(0,S.jsx)(Q,{label:`Border ring`,checked:vn,onChange:M}),(0,S.jsx)(Q,{label:`Corner badge`,checked:yn,onChange:bn})]});case`progress`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-col`,children:`Color`}),(0,S.jsx)(`select`,{id:`pr-col`,className:`doc-knob__select`,value:xn,onChange:e=>Sn(e.target.value),children:[`primary`,`neutral`,`success`,`warning`,`danger`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-sz`,children:`Size`}),(0,S.jsx)(`select`,{id:`pr-sz`,className:`doc-knob__select`,value:Cn,onChange:e=>wn(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Skeleton inactive`,checked:Tn,onChange:En})]});case`utilities`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)($,{label:`Orientation`,value:Dn,options:[`horizontal`,`vertical`],onChange:On}),(0,S.jsx)($,{label:`Spacing`,value:kn,options:[`small`,`medium`,`large`],onChange:An})]});case`list`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Activatable`,checked:Nn,onChange:Pn}),(0,S.jsx)(Q,{label:`Multi-select`,checked:jn,onChange:Mn})]});case`overlays`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Popover open`,checked:Fn,onChange:In}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pop-pl`,children:`Placement`}),(0,S.jsx)(`select`,{id:`pop-pl`,className:`doc-knob__select`,value:Ln,onChange:e=>Rn(e.target.value),children:[`top`,`bottom`,`bottom-start`,`left`,`right`].map(e=>(0,S.jsx)(`option`,{value:e,children:e},e))})]}),(0,S.jsx)(Q,{label:`Menu open`,checked:zn,onChange:Bn})]});case`dialog`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Open`,checked:Un,onChange:N}),(0,S.jsx)($,{label:`Size`,value:Wn,options:[`sm`,`md`,`lg`,`full`],onChange:Gn}),(0,S.jsx)(Q,{label:`Dismissible (Escape/backdrop)`,checked:Kn,onChange:qn}),(0,S.jsx)(Q,{label:`Show close button`,checked:P,onChange:Jn})]});case`side-sheet`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Open`,checked:Yn,onChange:F}),(0,S.jsx)(Q,{label:`Dismissible (Escape/scrim)`,checked:Xn,onChange:I}),(0,S.jsx)(Q,{label:`Modal scrim`,checked:Zn,onChange:Qn}),(0,S.jsx)(Q,{label:`Enable fullscreen`,checked:L,onChange:$n}),(0,S.jsx)(Q,{label:`Animate`,checked:R,onChange:nr}),(0,S.jsx)($,{label:`Min width`,value:String(rr),options:[`360`,`480`,`640`],onChange:e=>z(Number(e))}),(0,S.jsx)($,{label:`Indicator`,value:ir,options:[`#007079`,`#243746`,`#eb0000`],onChange:ar})]});case`tabs`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)($,{label:`Variant`,value:cr,options:[`default`,`fullWidth`,`minWidth`],onChange:lr}),(0,S.jsx)(Q,{label:`Display line`,checked:ur,onChange:B}),(0,S.jsx)(Q,{label:`Scrollable`,checked:pr,onChange:V}),(0,S.jsx)(Q,{label:`Right-aligned tab`,checked:mr,onChange:_r}),(0,S.jsx)(Q,{label:`Fixed panel height`,checked:vr,onChange:yr}),(0,S.jsx)(Q,{label:`Disable 3rd tab`,checked:br,onChange:xr})]});case`stepper`:return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(Q,{label:`Force order`,checked:Cr,onChange:wr}),(0,S.jsx)(Q,{label:`Vertical steps`,checked:Nr,onChange:Pr}),(0,S.jsx)(Q,{label:`Horizontal title`,checked:Fr,onChange:Ir}),(0,S.jsx)(Q,{label:`Divider`,checked:Lr,onChange:Rr}),(0,S.jsx)(Q,{label:`Hide nav buttons`,checked:Tr,onChange:Er}),(0,S.jsx)(Q,{label:`Mark step 1 done`,checked:zr,onChange:Hr})]});case`layout-page`:return(0,S.jsx)(Q,{label:`Show sidebar`,checked:Ur,onChange:H});case`dates`:return(0,S.jsx)($,{label:`Range variant`,value:Wr,options:[`datetime`,`distance`,`relative`],onChange:U})}},ai=[`doc-stage__canvas`,t.tallStage?`doc-stage__canvas--tall`:``,t.stretchStage?`doc-stage__canvas--stretch`:``,n===`canvas`?`doc-stage__canvas--canvas`:``,n===`grid`?`doc-stage__canvas--grid`:``].filter(Boolean).join(` `);return(0,S.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,S.jsxs)(`div`,{className:`doc-workbench`,children:[(0,S.jsxs)(`div`,{className:`doc-workbench__top`,children:[(0,S.jsxs)(`div`,{className:`doc-stage`,children:[(0,S.jsxs)(`div`,{className:`doc-stage__toolbar`,children:[(0,S.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Stage background`,children:[`surface`,`canvas`,`grid`].map(e=>(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":n===e,onClick:()=>r(e),children:e},e))}),(0,S.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,S.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Local stage theme`,children:[`inherit`,`light`,`dark`].map(e=>(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":i===e,onClick:()=>a(e),children:e},e))}),(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:async()=>{await et(window.location.href)&&(u(!0),setTimeout(()=>u(!1),1500))},title:`Copy shareable URL with current workbench state`,children:ee?`Link copied ✓`:`Share`})]})]}),Qr.length>0&&(0,S.jsxs)(`div`,{className:`doc-presets`,children:[(0,S.jsx)(`span`,{className:`doc-presets__label`,children:`Presets`}),Qr.map(e=>(0,S.jsx)(`button`,{type:`button`,className:`doc-preset-chip`,"aria-pressed":c===e.id,onClick:()=>{Kr(),l(e.id),e.apply()},children:e.label},e.id))]}),(0,S.jsx)(`div`,{className:ai,"data-color-scheme":i===`inherit`?void 0:i,style:{...i===`dark`?{backgroundColor:`#12181d`,color:`#f2f7fa`}:i===`light`?{backgroundColor:`#ffffff`,color:`#1d1d1d`}:{},...K},children:ri()})]}),(0,S.jsxs)(`div`,{className:`doc-inspector`,children:[(0,S.jsxs)(`div`,{className:`doc-inspector__head`,children:[(0,S.jsxs)(`div`,{className:`doc-segmented`,role:`tablist`,"aria-label":`Inspector tabs`,children:[(0,S.jsx)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`props`,onClick:()=>s(`props`),children:`Props`}),(0,S.jsxs)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`tokens`,onClick:()=>s(`tokens`),children:[`CSS Tokens`,ei?` •`:``]})]}),(0,S.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:o===`tokens`?G:Yr,title:`Reset`,children:`Reset`})]}),(0,S.jsx)(`div`,{className:`doc-inspector__body`,children:o===`props`?ii():(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tok-accent`,style:{flexDirection:`column`,alignItems:`flex-start`,gap:`3px`},children:[(0,S.jsx)(`span`,{children:`Accent emphasis`}),(0,S.jsx)(`code`,{style:{fontSize:`0.68rem`,color:`var(--doc-text-muted)`},children:`--eds-color-bg-accent-fill-emphasis-default`})]}),(0,S.jsxs)(`select`,{id:`tok-accent`,className:`doc-knob__select`,value:fe,onChange:e=>pe(e.target.value),children:[(0,S.jsx)(`option`,{value:``,children:`EDS Default (#206f77)`}),(0,S.jsx)(`option`,{value:`#243746`,children:`Equinor Slate (#243746)`}),(0,S.jsx)(`option`,{value:`#0084c4`,children:`Info Blue (#0084c4)`}),(0,S.jsx)(`option`,{value:`#207720`,children:`Success Green (#207720)`}),(0,S.jsx)(`option`,{value:`#bc002a`,children:`Danger Crimson (#bc002a)`})]})]}),(0,S.jsx)($,{label:`Border radius (--eds-spacing-border-radius-rounded)`,value:me||`4px`,options:[`0px`,`4px`,`12px`,`9999px`],onChange:e=>he(e===`4px`?``:e)}),e===`progress`&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-star`,children:(0,S.jsx)(`span`,{children:`--fwc-star-progress-color`})}),(0,S.jsx)(`input`,{id:`tok-star`,type:`color`,className:`doc-knob__input`,value:ge||`#ff1243`,onChange:e=>_e(e.target.value)})]}),(0,S.jsxs)(`div`,{className:`doc-knob`,children:[(0,S.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-skel`,children:(0,S.jsx)(`span`,{children:`--fwc-skeleton-fill-color`})}),(0,S.jsx)(`input`,{id:`tok-skel`,type:`color`,className:`doc-knob__input`,value:ve||`#eaeaea`,onChange:e=>ye(e.target.value)})]})]}),e===`avatar`&&(0,S.jsx)($,{label:`--fwc-avatar-size`,value:be||`3.5rem`,options:[`2rem`,`3.5rem`,`5rem`],onChange:e=>xe(e===`3.5rem`?``:e)}),e===`selection-controls`&&(0,S.jsx)($,{label:`--fwc-checkbox-size`,value:Se||`18px`,options:[`14px`,`18px`,`26px`],onChange:e=>Ce(e===`18px`?``:e)}),e===`badge-chip`&&(0,S.jsx)($,{label:`--fwc-chip-size`,value:we||`1.75rem`,options:[`1.25rem`,`1.75rem`,`2.5rem`],onChange:e=>Te(e===`1.75rem`?``:e)}),(0,S.jsx)(`p`,{style:{margin:0,fontSize:`0.75rem`,color:`var(--doc-text-muted)`},children:`Overrides cascade directly into Shadow DOM via CSS custom properties.`})]})})]})]}),(0,S.jsx)(nt,{tabs:ni})]}),(0,S.jsx)(rt,{events:d,onClear:()=>de([])}),(0,S.jsx)(`div`,{id:`api`,children:(0,S.jsx)(tt,{api:t.api})})]})}export{Ca as ComponentWorkbench};