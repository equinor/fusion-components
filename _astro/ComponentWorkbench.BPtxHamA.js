import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Dp as n,Lp as r,Np as i,Op as a,a as o,ba as s,kp as c,r as l,xa as u}from"./fusion-icon.CHFsTmc7.js";import{t as d}from"./create-component.WATJux6N.js";import{t as f}from"./react.CV8pkG9t.js";import{a as ee,c as p,i as te,l as ne,n as re,o as m,r as ie,s as ae,t as oe,u as se}from"./switch.BOQETW6Y.js";import{t as ce}from"./jsx-runtime.DeJmsdMv.js";import{c as le,f as ue,i as de,l as fe,m as pe,o as me,p as he,s as ge,t as _e,u as ve}from"./element.css.DqO072zh.js";import{a as ye,c as be,d as xe,i as Se,l as Ce,n as we,o as h,r as Te,s as g,t as Ee,u as De}from"./textinput.cnUJiHfq.js";import{T as _,_ as Oe,b as ke,d as Ae,f as je,g as Me,h as Ne,m as Pe,n as Fe,p as Ie,r as Le,t as v,u as Re,v as ze,x as Be,y as Ve}from"./fusion-textinput.jqmlLrZi.js";import{n as He,o as y,r as Ue,t as We}from"./unsafe-html.mffBDy01.js";import{t as Ge}from"./popover.DihDMjjv.js";import{t as Ke}from"./icon.BwBFI5rV.js";import{t as qe}from"./clipboard.TX1oMr84.js";import{t as Je}from"./ApiReference.BVOUGT1g.js";import{CodeTabs as Ye}from"./CodeTabs.Brny4HHg.js";import{t as Xe}from"./EventLogStrip.B4x8EyIk.js";var b=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ze=`fwc-avatar`,x=class extends c{constructor(){super(...arguments),this.alt=``,this.value=``,this.size=`medium`,this.color=`primary`,this.clickable=!1,this.border=!1,this.elevated=!1,this.disabled=!1,this.imageFailed=!1}static{this.styles=r`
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
    `}};b([a({type:String})],x.prototype,`src`,void 0),b([a({type:String})],x.prototype,`alt`,void 0),b([a({type:String})],x.prototype,`value`,void 0),b([a({type:String,reflect:!0})],x.prototype,`size`,void 0),b([a({type:String,reflect:!0})],x.prototype,`color`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`clickable`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`border`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`elevated`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`disabled`,void 0),b([n()],x.prototype,`imageFailed`,void 0);function Qe(){typeof customElements<`u`&&!customElements.get(`fwc-avatar`)&&customElements.define(Ze,x)}Qe();var S=e(f(),1),$e=d({tagName:Ze,elementClass:x,react:S,events:{onFusionClick:`fusion-click`}}),C=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},et=`fwc-banner`,tt={info:`info_circle`,warning:`warning_outlined`,danger:`error_outlined`,success:`check_circle_outlined`,neutral:`info_circle`};function w(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var T=class extends c{constructor(){super(...arguments),this.dismissible=!1,this.closeLabel=`Dismiss`}static{this.styles=r`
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
  `}get effectiveTone(){return this.tone??this.variant??`info`}handleActionsSlotChange(){this.requestUpdate()}handleDismiss(){let e={tone:this.effectiveTone};this.dispatchEvent(new CustomEvent(`close`,{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.effectiveTone,n=this.icon??tt[e],r=e===`danger`||e===`warning`,a=e===`danger`?`assertive`:`polite`,o=w(this,`actions`);return i`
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
    `}};C([a({type:String,reflect:!0})],T.prototype,`tone`,void 0),C([a({type:String,reflect:!0})],T.prototype,`variant`,void 0),C([a({type:String,reflect:!0})],T.prototype,`icon`,void 0),C([a({type:String})],T.prototype,`message`,void 0),C([a({type:Boolean,reflect:!0})],T.prototype,`dismissible`,void 0),C([a({type:String,attribute:`close-label`})],T.prototype,`closeLabel`,void 0);function nt(){l(),fe(),typeof customElements<`u`&&!customElements.get(`fwc-banner`)&&customElements.define(et,T)}nt();var E=ce();function rt({variant:e,children:t,...n}){return(0,E.jsx)(`span`,{slot:`icon`,"data-variant":e,...n,children:t})}function it({children:e,...t}){return(0,E.jsx)(`span`,{...t,children:e})}function at({children:e,...t}){return(0,E.jsx)(`div`,{slot:`actions`,...t,children:e})}var ot=Object.assign(d({tagName:et,elementClass:T,react:S,events:{onClose:`close`,onFusionClose:`fusion-close`}}),{Icon:rt,Message:it,Actions:at}),D=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},st=`fwc-card`;function ct(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}function lt(e){for(let t of e.childNodes)if(t instanceof Element){if(!t.hasAttribute(`slot`))return!0}else if(t.nodeType===Node.TEXT_NODE&&(t.textContent?.trim().length??0)>0)return!0;return!1}var O=class extends c{constructor(){super(...arguments),this.variant=`default`,this.elevation=`none`,this.padding=`md`,this.interactive=!1,this.clickable=!1}static{this.styles=r`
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
  `}get isInteractive(){return this.interactive||this.clickable}handleSlotChange(){this.requestUpdate()}emitClick(e){if(!this.isInteractive)return;let t={variant:this.variant,originalEvent:e};this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:t,bubbles:!0,composed:!0}))}handleClick(e){this.emitClick(e)}handleKeyDown(e){this.isInteractive&&e.target===e.currentTarget&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.emitClick(e))}render(){let e=ct(this,`media`),n=ct(this,`header`),r=lt(this),a=ct(this,`actions`),o=n||!!this.heading||!!this.subheading,s=this.isInteractive;return i`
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
    `}};D([a({type:String,reflect:!0})],O.prototype,`variant`,void 0),D([a({type:String,reflect:!0})],O.prototype,`elevation`,void 0),D([a({type:String,reflect:!0})],O.prototype,`padding`,void 0),D([a({type:Boolean,reflect:!0})],O.prototype,`interactive`,void 0),D([a({type:Boolean,reflect:!0})],O.prototype,`clickable`,void 0),D([a({type:String})],O.prototype,`heading`,void 0),D([a({type:String})],O.prototype,`subheading`,void 0);function ut(){typeof customElements<`u`&&!customElements.get(`fwc-card`)&&customElements.define(st,O)}ut();function dt({children:e,...t}){return(0,E.jsx)(`div`,{slot:`header`,...t,children:e})}function ft({children:e,style:t,...n}){return(0,E.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-4xs, 0.125rem)`,minWidth:0,...t},...n,children:e})}function pt({children:e,...t}){return(0,E.jsx)(`div`,{...t,children:e})}function mt({children:e,...t}){return(0,E.jsx)(`div`,{slot:`actions`,...t,children:e})}function ht({children:e,...t}){return(0,E.jsx)(`div`,{slot:`media`,...t,children:e})}var gt=Object.assign(d({tagName:st,elementClass:O,react:S,events:{onFusionClick:`fusion-click`}}),{Header:dt,HeaderTitle:ft,Content:pt,Actions:mt,Media:ht}),_t=class extends We{};_t.directiveName=`unsafeSVG`,_t.resultType=2;var vt=Ue(_t),yt=class e extends CustomEvent{static{this.eventName=`select`}constructor(t){super(e.eventName,t)}},bt=`fusion-searchable-dropdown-connect`,xt=class e extends CustomEvent{static{this.eventName=bt}constructor(t){super(e.eventName,t)}},St=class{#e;#t;#n;#r;constructor(e){this._isOpen=!1,this.#n=``,this.#r=[],this.updateResolver=e=>{this.resolver=e,e?.initialResult&&(this.#r=e.initialResult),e?.closeHandler&&(this.#e=e.closeHandler),e&&this.task.run([this.#n]),this.#t.requestUpdate()},this._handleGlobalClick=e=>{(e.composedPath?.()??[]).includes(this.#t)||e.target&&e.target!==this.#t&&(this.isOpen=!1)},this._handleGlobalKeyUp=e=>{e.key===`Escape`?this.#t.textInputElement&&(this.isOpen=!1):e.key===`Tab`&&document.activeElement?.id!==this.#t.id&&(this.isOpen=!1)},this.closeClick=e=>{if(e.type===`keydown`){let t=e;if(t.key!==`Enter`&&t.key!==`Space`&&t.key!==` `)return;this.#t.trailingIconElement?.blur()}this.#t.textInputElement?.blur(),this.#t.selectedItems.clear(),this.setHostValue(),this.#n=``,this.isOpen=!1,this.#e&&this.#e(e);let t=new CustomEvent(`dropdownClosed`,{detail:{date:Date.now()},bubbles:!0,composed:!0});this.#t.dispatchEvent(t)},this.#t=e,this.#t.addController(this),this.handleSelect=this.handleSelect.bind(this),this.handleKeyup=this.handleKeyup.bind(this),this.task=new ve(this.#t,async([e])=>{if(!this.resolver?.searchQuery)return[];let t;return e?(t=await this.resolver.searchQuery(e),t.length||(t=[{id:`no-result`,title:this.#t.noContentText,isDisabled:!0}])):t=this.#r.length?this.#r:[{id:`initial`,title:this.#t.initialText,isDisabled:!0}],this.result=t,t},()=>[this.#n])}hostConnected(){requestAnimationFrame(()=>{this.#t.textInputElement&&this.#t.autofocus&&this.#t.textInputElement.focus()});let e=new xt({detail:{disconnectedCallback:e=>{this.disconnectProvider=e},updateResolver:this.updateResolver},bubbles:!0,composed:!0,cancelable:!1});this.#t.dispatchEvent(e),document.body.addEventListener(`click`,this._handleGlobalClick)}hostDisconnected(){this.disconnectProvider&&this.disconnectProvider(),this.timer&&clearTimeout(this.timer),document.body.removeEventListener(`click`,this._handleGlobalClick),document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp)}updateSelectedByProp(){let{selectedId:e}=this.#t;if(this.#t.selectedItems.clear(),e){let t=this.flatResult.find(t=>t.id===e);t&&this.#t.selectedItems.add(t.id)}this.setHostValue()}setHostValue(){this.#t.value=this.allSelectedItems.map(e=>e.title).join(`, `)}get allSelectedItems(){return this.flatResult.filter(e=>this.#t.selectedItems.has(e.id))}get flatResult(){return this.result?this.result.reduce((e,t)=>t.type===`divider`?e:t.type===`section`&&t.children?(e.push(...t.children),e):(e.push(t),e),[]):[]}handleSelect(e){if(e.stopPropagation(),e.explicitOriginalTarget&&e.explicitOriginalTarget.type===`checkbox`)return;let t=this.flatResult;if(!t.length)return;let n=t[e.detail.index];if(!n?.id)return;let{id:r}=n;this.#t.selectedItems.has(r)?this.#t.selectedItems.delete(r):(this.#t.multiple||this.#t.selectedItems.clear(),this.#t.selectedItems.add(r)),this.setHostValue(),this.#t.multiple||(this.isOpen=!1),this.#t.dispatchEvent(new yt({detail:{selected:this.allSelectedItems},bubbles:!0,composed:!0}))}set isOpen(e){this._isOpen=e,this.#t.selectedItems.size&&this.task.run(),this._isOpen?document.body.addEventListener(`keyup`,this._handleGlobalKeyUp):(document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp),this.#t.textInputElement?.blur()),this.#t.requestUpdate()}get isOpen(){return this._isOpen}handleKeyup(e){let t=e.target;if(e.key===`ArrowDown`||e.key===`Enter`){this._isOpen&&this.result?.length&&this.#t.listElement?.focusItemAtIndex(0);return}this.timer&&clearTimeout(this.timer);let n=(t?.value??``).trim().toLowerCase();this.timer=setTimeout(()=>{this.#n=n,this.#t.requestUpdate()},250)}search(e){return this.#n=e.trim().toLowerCase(),this.task.run([this.#n])}},Ct=`fwc-searchable-dropdown-provider`,wt=class extends c{#e;#t;get resolver(){return this.#e}set resolver(e){this.#e=e,this.connectResolver(e)}constructor(){super(),this.#t=new Set,this.handleConnect=e=>{e.stopPropagation();let{updateResolver:t,disconnectedCallback:n}=e.detail;this.#t.add(t),n(()=>{this.#t.delete(t)}),t(this.#e)},this.addEventListener(bt,this.handleConnect)}connectedCallback(){super.connectedCallback(),this.addEventListener(bt,this.handleConnect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(bt,this.handleConnect)}connectResolver(e){this.#e=e;for(let t of this.#t)t(e)}render(){return i`<slot></slot>`}};function Tt(){typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown-provider`)&&customElements.define(Ct,wt)}var k=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Et=`fwc-searchable-dropdown`,A=class extends c{static{this.styles=[_e]}static get observedAttributes(){return[...super.observedAttributes,`select-text-on-focus`,`leading-icon`,`trailing-icon`,`dropdown-height`,`initial-text`,`no-content-text`,`selected-id`]}attributeChangedCallback(e,t,n){e===`select-text-on-focus`?this.selectTextOnFocus=n!==null&&n!==`false`:e===`leading-icon`&&n!==null?this.leadingIcon=n:e===`trailing-icon`&&n!==null?this.trailingIcon=n:e===`dropdown-height`&&n!==null?this.dropdownHeight=n:e===`initial-text`&&n!==null?this.initialText=n:e===`no-content-text`&&n!==null?this.noContentText=n:e===`selected-id`&&(this.selectedId=n??void 0),super.attributeChangedCallback(e,t,n)}constructor(){super(),this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=``,this.trailingIcon=`close`,this.value=``,this.variant=`page`,this.selectedItems=new Set,this.controller=new St(this)}updated(e){super.updated(e),e.has(`resolver`)&&this.resolver&&this.controller.updateResolver(this.resolver),e.has(`selectedId`)&&this.controller.updateSelectedByProp()}renderResultItem(e){let n=!!e.subTitle,r=e.meta||this.meta,a=e.graphic||this.graphic;return e.type===`divider`?i`<fwc-divider color="medium"></fwc-divider>`:r===`check`?i`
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
    `}renderItemGraphic(e,n){return e?n===`inline-svg`?i`<span slot="graphic">${vt(e)}</span>`:n===`inline-html`?i`<span slot="graphic">${He(e)}</span>`:i`<fwc-icon slot="graphic" icon=${e}></fwc-icon>`:t}renderItemMeta(e,n){return e?n===`inline-svg`?i`<span slot="meta">${vt(e)}</span>`:n===`inline-html`?i`<span slot="meta">${He(e)}</span>`:i`<fwc-icon slot="meta" icon=${e}></fwc-icon>`:t}renderResult(e){return i`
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
          icon=${_(this.leadingIcon)}
          label=${_(this.label)}
          placeholder=${_(this.placeholder)}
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
    `}};k([a({type:Boolean,reflect:!0})],A.prototype,`autofocus`,void 0),k([a({type:Boolean})],A.prototype,`selectTextOnFocus`,void 0),k([a({type:Boolean})],A.prototype,`disabled`,void 0),k([a({type:String})],A.prototype,`dropdownHeight`,void 0),k([a({type:String})],A.prototype,`graphic`,void 0),k([a({type:String})],A.prototype,`initialText`,void 0),k([a({type:String})],A.prototype,`noContentText`,void 0),k([a({type:String})],A.prototype,`label`,void 0),k([a({type:String})],A.prototype,`leadingIcon`,void 0),k([a({type:String})],A.prototype,`meta`,void 0),k([a({type:Boolean})],A.prototype,`multiple`,void 0),k([a({type:String})],A.prototype,`placeholder`,void 0),k([a({type:String})],A.prototype,`selectedId`,void 0),k([a({type:String})],A.prototype,`trailingIcon`,void 0),k([a({type:String})],A.prototype,`value`,void 0),k([a({type:String})],A.prototype,`variant`,void 0),k([a({attribute:!1})],A.prototype,`resolver`,void 0),k([y(`fwc-textinput`)],A.prototype,`textInputElement`,void 0),k([y(`fwc-list`)],A.prototype,`listElement`,void 0),k([y(`fwc-icon[slot="trailing"]`)],A.prototype,`trailingIconElement`,void 0);function Dt(){ye(),l(),je(),de(),Le(),Tt(),typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown`)&&customElements.define(Et,A)}var Ot=`ctx-selector-clear`,kt=class e extends CustomEvent{static{this.eventName=Ot}constructor(t={date:Date.now()}){super(e.eventName,{bubbles:!0,composed:!0,cancelable:!0,detail:t})}},At={id:`default-context-placeholder`,title:`Select Context`,subTitle:`Context`,graphic:`list`,isDisabled:!0},j=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},jt=`fwc-context-selector`,M=class extends c{constructor(){super(...arguments),this.open=!1,this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=`Search context...`,this.trailingIcon=`close`,this.value=``,this.variant=`header`,this.activeItem=At,this._handleExternalClear=e=>{(e.composedPath?.()??[]).includes(this)||(this.activeItem=At,this.open=!1)},this._handleDocumentClick=e=>{this.open&&((e.composedPath?.()??[]).includes(this)||(this.open=!1))},this._handleDocumentKeydown=e=>{this.open&&e.key===`Escape`&&(this.open=!1)},this._openSearch=e=>{e.stopPropagation(),this.disabled||(this.open=!0)},this._handleDropdownSelect=e=>{let t=e.detail?.selected?.[0];t&&(this.activeItem=t),this.open=!1},this._handleDropdownClosed=()=>{this.open=!1},this._handleDropdownInput=()=>{let e=this.dropdownElement;if(!e)return;this.#e&&clearTimeout(this.#e);let t=e.value;this.#e=setTimeout(()=>{e.controller.search(t)},150)}}static{this.styles=r`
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
  `}#e;connectedCallback(){super.connectedCallback(),document.addEventListener(Ot,this._handleExternalClear),document.addEventListener(`click`,this._handleDocumentClick),document.addEventListener(`keydown`,this._handleDocumentKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(Ot,this._handleExternalClear),document.removeEventListener(`click`,this._handleDocumentClick),document.removeEventListener(`keydown`,this._handleDocumentKeydown),this.#e&&clearTimeout(this.#e)}willUpdate(e){super.willUpdate(e),e.has(`previewItem`)&&(this.activeItem=this.previewItem??At)}async updated(e){if(super.updated(e),e.has(`open`)&&this.open){await this.updateComplete;let e=this.dropdownElement;e&&(await e.updateComplete,e.controller.isOpen=!0,e.textInputElement?.focus())}}clear(e){e?.stopPropagation(),this.activeItem=At,this.open=!1,this.dropdownElement&&(this.dropdownElement.selectedItems.clear(),this.dropdownElement.value=``),this.dispatchEvent(new kt({date:Date.now()}))}render(){let e=!(!this.activeItem||this.activeItem.isDisabled);return this.open?i`
        <div class="root">
          <div class="dropdown-wrap" part="dropdown">
            <fwc-searchable-dropdown
              autofocus
              ?select-text-on-focus=${this.selectTextOnFocus}
              ?disabled=${this.disabled}
              dropdown-height=${this.dropdownHeight}
              graphic=${_(this.graphic)}
              initial-text=${this.initialText}
              no-content-text=${this.noContentText}
              label=${_(this.label)}
              leading-icon=${this.leadingIcon}
              meta=${_(this.meta)}
              ?multiple=${this.multiple}
              placeholder=${this.placeholder}
              selected-id=${_(this.selectedId)}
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
      `:i`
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
              ${this.activeItem.title??At.title}
            </span>
            ${this.activeItem.subTitle?i`<span class="subtitle">${this.activeItem.subTitle}</span>`:t}
          </button>
          ${e?i`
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
    `}};j([a({attribute:!1})],M.prototype,`previewItem`,void 0),j([a({type:Boolean,reflect:!0})],M.prototype,`open`,void 0),j([a({type:Boolean,reflect:!0})],M.prototype,`autofocus`,void 0),j([a({type:Boolean,attribute:`select-text-on-focus`})],M.prototype,`selectTextOnFocus`,void 0),j([a({type:Boolean,reflect:!0})],M.prototype,`disabled`,void 0),j([a({type:String,attribute:`dropdown-height`})],M.prototype,`dropdownHeight`,void 0),j([a({type:String})],M.prototype,`graphic`,void 0),j([a({type:String,attribute:`initial-text`})],M.prototype,`initialText`,void 0),j([a({type:String,attribute:`no-content-text`})],M.prototype,`noContentText`,void 0),j([a({type:String})],M.prototype,`label`,void 0),j([a({type:String,attribute:`leading-icon`})],M.prototype,`leadingIcon`,void 0),j([a({type:String})],M.prototype,`meta`,void 0),j([a({type:Boolean})],M.prototype,`multiple`,void 0),j([a({type:String})],M.prototype,`placeholder`,void 0),j([a({type:String,attribute:`selected-id`})],M.prototype,`selectedId`,void 0),j([a({type:String,attribute:`trailing-icon`})],M.prototype,`trailingIcon`,void 0),j([a({type:String})],M.prototype,`value`,void 0),j([a({type:String})],M.prototype,`variant`,void 0),j([a({attribute:!1})],M.prototype,`resolver`,void 0),j([n()],M.prototype,`activeItem`,void 0),j([y(`fwc-searchable-dropdown`)],M.prototype,`dropdownElement`,void 0);function Mt(){l(),Dt(),typeof customElements<`u`&&!customElements.get(`fwc-context-selector`)&&customElements.define(jt,M)}Mt(),Tt(),Dt();var Nt=d({tagName:Ct,elementClass:wt,react:S}),Pt=d({tagName:Et,elementClass:A,react:S,events:{onSelect:`select`}});function Ft({resolver:e,children:t}){return(0,E.jsx)(Nt,{resolver:e,children:t})}var It=d({tagName:jt,elementClass:M,react:S,events:{onSelect:`select`,onClearContext:Ot,onDropdownClosed:`dropdownClosed`}}),Lt=6048e5,Rt=864e5,zt=43200,Bt=1440,Vt=Symbol.for(`constructDateFrom`);function N(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&Vt in e?e[Vt](t):e instanceof Date?new e.constructor(t):new Date(t)}function P(e,t){return N(t||e,e)}var Ht={};function Ut(){return Ht}function Wt(e,t){let n=Ut(),r=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??n.weekStartsOn??n.locale?.options?.weekStartsOn??0,i=P(e,t?.in),a=i.getDay(),o=(a<r?7:0)+a-r;return i.setDate(i.getDate()-o),i.setHours(0,0,0,0),i}function Gt(e,t){return Wt(e,{...t,weekStartsOn:1})}function Kt(e,t){let n=P(e,t?.in),r=n.getFullYear(),i=N(n,0);i.setFullYear(r+1,0,4),i.setHours(0,0,0,0);let a=Gt(i),o=N(n,0);o.setFullYear(r,0,4),o.setHours(0,0,0,0);let s=Gt(o);return n.getTime()>=a.getTime()?r+1:n.getTime()>=s.getTime()?r:r-1}function qt(e){let t=P(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),+e-n}function Jt(e,...t){let n=N.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function Yt(e,t){let n=P(e,t?.in);return n.setHours(0,0,0,0),n}function Xt(e,t,n){let[r,i]=Jt(n?.in,e,t),a=Yt(r),o=Yt(i),s=+a-qt(a),c=+o-qt(o);return Math.round((s-c)/Rt)}function Zt(e,t){let n=Kt(e,t),r=N(t?.in||e,0);return r.setFullYear(n,0,4),r.setHours(0,0,0,0),Gt(r)}function Qt(e,t){let n=+P(e)-P(t);return n<0?-1:n>0?1:n}function $t(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function en(e){return!(!$t(e)&&typeof e!=`number`||isNaN(+P(e)))}function tn(e,t,n){let[r,i]=Jt(n?.in,e,t),a=r.getFullYear()-i.getFullYear(),o=r.getMonth()-i.getMonth();return a*12+o}function nn(e){return t=>{let n=(e?Math[e]:Math.trunc)(t);return n===0?0:n}}function rn(e,t){return+P(e)-P(t)}function an(e,t){let n=P(e,t?.in);return n.setHours(23,59,59,999),n}function on(e,t){let n=P(e,t?.in),r=n.getMonth();return n.setFullYear(n.getFullYear(),r+1,0),n.setHours(23,59,59,999),n}function sn(e,t){let n=P(e,t?.in);return+an(n,t)==+on(n,t)}function cn(e,t,n){let[r,i,a]=Jt(n?.in,e,e,t),o=Qt(i,a),s=Math.abs(tn(i,a));if(s<1)return 0;i.getMonth()===1&&i.getDate()>27&&i.setDate(30),i.setMonth(i.getMonth()-o*s);let c=Qt(i,a)===-o;sn(r)&&s===1&&Qt(r,a)===1&&(c=!1);let l=o*(s-+c);return l===0?0:l}function ln(e,t,n){let r=rn(e,t)/1e3;return nn(n?.roundingMethod)(r)}function un(e,t){let n=P(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}var dn={lessThanXSeconds:{one:`less than a second`,other:`less than {{count}} seconds`},xSeconds:{one:`1 second`,other:`{{count}} seconds`},halfAMinute:`half a minute`,lessThanXMinutes:{one:`less than a minute`,other:`less than {{count}} minutes`},xMinutes:{one:`1 minute`,other:`{{count}} minutes`},aboutXHours:{one:`about 1 hour`,other:`about {{count}} hours`},xHours:{one:`1 hour`,other:`{{count}} hours`},xDays:{one:`1 day`,other:`{{count}} days`},aboutXWeeks:{one:`about 1 week`,other:`about {{count}} weeks`},xWeeks:{one:`1 week`,other:`{{count}} weeks`},aboutXMonths:{one:`about 1 month`,other:`about {{count}} months`},xMonths:{one:`1 month`,other:`{{count}} months`},aboutXYears:{one:`about 1 year`,other:`about {{count}} years`},xYears:{one:`1 year`,other:`{{count}} years`},overXYears:{one:`over 1 year`,other:`over {{count}} years`},almostXYears:{one:`almost 1 year`,other:`almost {{count}} years`}},fn=(e,t,n)=>{let r,i=dn[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,t.toString()),n?.addSuffix?n.comparison&&n.comparison>0?`in `+r:r+` ago`:r};function F(e){return(t={})=>{let n=t.width?String(t.width):e.defaultWidth;return e.formats[n]||e.formats[e.defaultWidth]}}var pn={date:F({formats:{full:`EEEE, MMMM do, y`,long:`MMMM do, y`,medium:`MMM d, y`,short:`MM/dd/yyyy`},defaultWidth:`full`}),time:F({formats:{full:`h:mm:ss a zzzz`,long:`h:mm:ss a z`,medium:`h:mm:ss a`,short:`h:mm a`},defaultWidth:`full`}),dateTime:F({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},mn={lastWeek:`'last' eeee 'at' p`,yesterday:`'yesterday at' p`,today:`'today at' p`,tomorrow:`'tomorrow at' p`,nextWeek:`eeee 'at' p`,other:`P`},hn=(e,t,n,r)=>mn[e];function I(e){return(t,n)=>{let r=n?.context?String(n.context):`standalone`,i;if(r===`formatting`&&e.formattingValues){let t=e.defaultFormattingWidth||e.defaultWidth,r=n?.width?String(n.width):t;i=e.formattingValues[r]||e.formattingValues[t]}else{let t=e.defaultWidth,r=n?.width?String(n.width):e.defaultWidth;i=e.values[r]||e.values[t]}let a=e.argumentCallback?e.argumentCallback(t):t;return i[a]}}var gn={ordinalNumber:(e,t)=>{let n=Number(e),r=n%100;if(r>20||r<10)switch(r%10){case 1:return n+`st`;case 2:return n+`nd`;case 3:return n+`rd`}return n+`th`},era:I({values:{narrow:[`B`,`A`],abbreviated:[`BC`,`AD`],wide:[`Before Christ`,`Anno Domini`]},defaultWidth:`wide`}),quarter:I({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1st quarter`,`2nd quarter`,`3rd quarter`,`4th quarter`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:I({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],wide:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]},defaultWidth:`wide`}),day:I({values:{narrow:[`S`,`M`,`T`,`W`,`T`,`F`,`S`],short:[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],abbreviated:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],wide:[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]},defaultWidth:`wide`}),dayPeriod:I({values:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`}},defaultWidth:`wide`,formattingValues:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`}},defaultFormattingWidth:`wide`})};function L(e){return(t,n={})=>{let r=n.width,i=r&&e.matchPatterns[r]||e.matchPatterns[e.defaultMatchWidth],a=t.match(i);if(!a)return null;let o=a[0],s=r&&e.parsePatterns[r]||e.parsePatterns[e.defaultParseWidth],c=Array.isArray(s)?vn(s,e=>e.test(o)):_n(s,e=>e.test(o)),l;l=e.valueCallback?e.valueCallback(c):c,l=n.valueCallback?n.valueCallback(l):l;let u=t.slice(o.length);return{value:l,rest:u}}}function _n(e,t){for(let n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&t(e[n]))return n}function vn(e,t){for(let n=0;n<e.length;n++)if(t(e[n]))return n}function yn(e){return(t,n={})=>{let r=t.match(e.matchPattern);if(!r)return null;let i=r[0],a=t.match(e.parsePattern);if(!a)return null;let o=e.valueCallback?e.valueCallback(a[0]):a[0];o=n.valueCallback?n.valueCallback(o):o;let s=t.slice(i.length);return{value:o,rest:s}}}var bn={ordinalNumber:yn({matchPattern:/^(\d+)(th|st|nd|rd)?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:L({matchPatterns:{narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^b/i,/^(a|c)/i]},defaultParseWidth:`any`}),quarter:L({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:L({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:L({matchPatterns:{narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},defaultParseWidth:`any`}),dayPeriod:L({matchPatterns:{narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},defaultParseWidth:`any`})},R={code:`en-US`,formatDistance:fn,formatLong:pn,formatRelative:hn,localize:gn,match:bn,options:{weekStartsOn:0,firstWeekContainsDate:1}};function xn(e,t){let n=P(e,t?.in);return Xt(n,un(n))+1}function Sn(e,t){let n=P(e,t?.in),r=+Gt(n)-Zt(n);return Math.round(r/Lt)+1}function Cn(e,t){let n=P(e,t?.in),r=n.getFullYear(),i=Ut(),a=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??i.firstWeekContainsDate??i.locale?.options?.firstWeekContainsDate??1,o=N(t?.in||e,0);o.setFullYear(r+1,0,a),o.setHours(0,0,0,0);let s=Wt(o,t),c=N(t?.in||e,0);c.setFullYear(r,0,a),c.setHours(0,0,0,0);let l=Wt(c,t);return+n>=+s?r+1:+n>=+l?r:r-1}function wn(e,t){let n=Ut(),r=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??n.firstWeekContainsDate??n.locale?.options?.firstWeekContainsDate??1,i=Cn(e,t),a=N(t?.in||e,0);return a.setFullYear(i,0,r),a.setHours(0,0,0,0),Wt(a,t)}function Tn(e,t){let n=P(e,t?.in),r=+Wt(n,t)-wn(n,t);return Math.round(r/Lt)+1}function z(e,t){return(e<0?`-`:``)+Math.abs(e).toString().padStart(t,`0`)}var En={y(e,t){let n=e.getFullYear(),r=n>0?n:1-n;return z(t===`yy`?r%100:r,t.length)},M(e,t){let n=e.getMonth();return t===`M`?String(n+1):z(n+1,2)},d(e,t){return z(e.getDate(),t.length)},a(e,t){let n=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.toUpperCase();case`aaa`:return n;case`aaaaa`:return n[0];default:return n===`am`?`a.m.`:`p.m.`}},h(e,t){return z(e.getHours()%12||12,t.length)},H(e,t){return z(e.getHours(),t.length)},m(e,t){return z(e.getMinutes(),t.length)},s(e,t){return z(e.getSeconds(),t.length)},S(e,t){let n=t.length,r=e.getMilliseconds();return z(Math.trunc(r*10**(n-3)),t.length)}},Dn={am:`am`,pm:`pm`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},On={G:function(e,t,n){let r=+(e.getFullYear()>0);switch(t){case`G`:case`GG`:case`GGG`:return n.era(r,{width:`abbreviated`});case`GGGGG`:return n.era(r,{width:`narrow`});default:return n.era(r,{width:`wide`})}},y:function(e,t,n){if(t===`yo`){let t=e.getFullYear(),r=t>0?t:1-t;return n.ordinalNumber(r,{unit:`year`})}return En.y(e,t)},Y:function(e,t,n,r){let i=Cn(e,r),a=i>0?i:1-i;return t===`YY`?z(a%100,2):t===`Yo`?n.ordinalNumber(a,{unit:`year`}):z(a,t.length)},R:function(e,t){return z(Kt(e),t.length)},u:function(e,t){return z(e.getFullYear(),t.length)},Q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`Q`:return String(r);case`QQ`:return z(r,2);case`Qo`:return n.ordinalNumber(r,{unit:`quarter`});case`QQQ`:return n.quarter(r,{width:`abbreviated`,context:`formatting`});case`QQQQQ`:return n.quarter(r,{width:`narrow`,context:`formatting`});default:return n.quarter(r,{width:`wide`,context:`formatting`})}},q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`q`:return String(r);case`qq`:return z(r,2);case`qo`:return n.ordinalNumber(r,{unit:`quarter`});case`qqq`:return n.quarter(r,{width:`abbreviated`,context:`standalone`});case`qqqqq`:return n.quarter(r,{width:`narrow`,context:`standalone`});default:return n.quarter(r,{width:`wide`,context:`standalone`})}},M:function(e,t,n){let r=e.getMonth();switch(t){case`M`:case`MM`:return En.M(e,t);case`Mo`:return n.ordinalNumber(r+1,{unit:`month`});case`MMM`:return n.month(r,{width:`abbreviated`,context:`formatting`});case`MMMMM`:return n.month(r,{width:`narrow`,context:`formatting`});default:return n.month(r,{width:`wide`,context:`formatting`})}},L:function(e,t,n){let r=e.getMonth();switch(t){case`L`:return String(r+1);case`LL`:return z(r+1,2);case`Lo`:return n.ordinalNumber(r+1,{unit:`month`});case`LLL`:return n.month(r,{width:`abbreviated`,context:`standalone`});case`LLLLL`:return n.month(r,{width:`narrow`,context:`standalone`});default:return n.month(r,{width:`wide`,context:`standalone`})}},w:function(e,t,n,r){let i=Tn(e,r);return t===`wo`?n.ordinalNumber(i,{unit:`week`}):z(i,t.length)},I:function(e,t,n){let r=Sn(e);return t===`Io`?n.ordinalNumber(r,{unit:`week`}):z(r,t.length)},d:function(e,t,n){return t===`do`?n.ordinalNumber(e.getDate(),{unit:`date`}):En.d(e,t)},D:function(e,t,n){let r=xn(e);return t===`Do`?n.ordinalNumber(r,{unit:`dayOfYear`}):z(r,t.length)},E:function(e,t,n){let r=e.getDay();switch(t){case`E`:case`EE`:case`EEE`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`EEEEE`:return n.day(r,{width:`narrow`,context:`formatting`});case`EEEEEE`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},e:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`e`:return String(a);case`ee`:return z(a,2);case`eo`:return n.ordinalNumber(a,{unit:`day`});case`eee`:return n.day(i,{width:`abbreviated`,context:`formatting`});case`eeeee`:return n.day(i,{width:`narrow`,context:`formatting`});case`eeeeee`:return n.day(i,{width:`short`,context:`formatting`});default:return n.day(i,{width:`wide`,context:`formatting`})}},c:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`c`:return String(a);case`cc`:return z(a,t.length);case`co`:return n.ordinalNumber(a,{unit:`day`});case`ccc`:return n.day(i,{width:`abbreviated`,context:`standalone`});case`ccccc`:return n.day(i,{width:`narrow`,context:`standalone`});case`cccccc`:return n.day(i,{width:`short`,context:`standalone`});default:return n.day(i,{width:`wide`,context:`standalone`})}},i:function(e,t,n){let r=e.getDay(),i=r===0?7:r;switch(t){case`i`:return String(i);case`ii`:return z(i,t.length);case`io`:return n.ordinalNumber(i,{unit:`day`});case`iii`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`iiiii`:return n.day(r,{width:`narrow`,context:`formatting`});case`iiiiii`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},a:function(e,t,n){let r=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`});case`aaa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`aaaaa`:return n.dayPeriod(r,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(r,{width:`wide`,context:`formatting`})}},b:function(e,t,n){let r=e.getHours(),i;switch(i=r===12?Dn.noon:r===0?Dn.midnight:r/12>=1?`pm`:`am`,t){case`b`:case`bb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`bbb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`bbbbb`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},B:function(e,t,n){let r=e.getHours(),i;switch(i=r>=17?Dn.evening:r>=12?Dn.afternoon:r>=4?Dn.morning:Dn.night,t){case`B`:case`BB`:case`BBB`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`BBBBB`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},h:function(e,t,n){if(t===`ho`){let t=e.getHours()%12;return t===0&&(t=12),n.ordinalNumber(t,{unit:`hour`})}return En.h(e,t)},H:function(e,t,n){return t===`Ho`?n.ordinalNumber(e.getHours(),{unit:`hour`}):En.H(e,t)},K:function(e,t,n){let r=e.getHours()%12;return t===`Ko`?n.ordinalNumber(r,{unit:`hour`}):z(r,t.length)},k:function(e,t,n){let r=e.getHours();return r===0&&(r=24),t===`ko`?n.ordinalNumber(r,{unit:`hour`}):z(r,t.length)},m:function(e,t,n){return t===`mo`?n.ordinalNumber(e.getMinutes(),{unit:`minute`}):En.m(e,t)},s:function(e,t,n){return t===`so`?n.ordinalNumber(e.getSeconds(),{unit:`second`}):En.s(e,t)},S:function(e,t){return En.S(e,t)},X:function(e,t,n){let r=e.getTimezoneOffset();if(r===0)return`Z`;switch(t){case`X`:return An(r);case`XXXX`:case`XX`:return jn(r);default:return jn(r,`:`)}},x:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`x`:return An(r);case`xxxx`:case`xx`:return jn(r);default:return jn(r,`:`)}},O:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`O`:case`OO`:case`OOO`:return`GMT`+kn(r,`:`);default:return`GMT`+jn(r,`:`)}},z:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`z`:case`zz`:case`zzz`:return`GMT`+kn(r,`:`);default:return`GMT`+jn(r,`:`)}},t:function(e,t,n){return z(Math.trunc(e/1e3),t.length)},T:function(e,t,n){return z(+e,t.length)}};function kn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=Math.trunc(r/60),a=r%60;return a===0?n+String(i):n+String(i)+t+z(a,2)}function An(e,t){return e%60==0?(e>0?`-`:`+`)+z(Math.abs(e)/60,2):jn(e,t)}function jn(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=z(Math.trunc(r/60),2),a=z(r%60,2);return n+i+t+a}var Mn=(e,t)=>{switch(e){case`P`:return t.date({width:`short`});case`PP`:return t.date({width:`medium`});case`PPP`:return t.date({width:`long`});default:return t.date({width:`full`})}},Nn=(e,t)=>{switch(e){case`p`:return t.time({width:`short`});case`pp`:return t.time({width:`medium`});case`ppp`:return t.time({width:`long`});default:return t.time({width:`full`})}},Pn={p:Nn,P:(e,t)=>{let n=e.match(/(P+)(p+)?/)||[],r=n[1],i=n[2];if(!i)return Mn(e,t);let a;switch(r){case`P`:a=t.dateTime({width:`short`});break;case`PP`:a=t.dateTime({width:`medium`});break;case`PPP`:a=t.dateTime({width:`long`});break;default:a=t.dateTime({width:`full`})}return a.replace(`{{date}}`,Mn(r,t)).replace(`{{time}}`,Nn(i,t))}},Fn=/^D+$/,In=/^Y+$/,Ln=[`D`,`DD`,`YY`,`YYYY`];function Rn(e){return Fn.test(e)}function zn(e){return In.test(e)}function Bn(e,t,n){let r=Vn(e,t,n);if(console.warn(r),Ln.includes(e))throw RangeError(r)}function Vn(e,t,n){let r=e[0]===`Y`?`years`:`days of the month`;return`Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}var Hn=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,Un=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,Wn=/^'([^]*?)'?$/,Gn=/''/g,Kn=/[a-zA-Z]/;function qn(e,t,n){let r=Ut(),i=n?.locale??r.locale??R,a=n?.firstWeekContainsDate??n?.locale?.options?.firstWeekContainsDate??r.firstWeekContainsDate??r.locale?.options?.firstWeekContainsDate??1,o=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0,s=P(e,n?.in);if(!en(s))throw RangeError(`Invalid time value`);let c=t.match(Un).map(e=>{let t=e[0];return t===`p`||t===`P`?(0,Pn[t])(e,i.formatLong):e}).join(``).match(Hn).map(e=>{if(e===`''`)return{isToken:!1,value:`'`};let t=e[0];if(t===`'`)return{isToken:!1,value:Jn(e)};if(On[t])return{isToken:!0,value:e};if(t.match(Kn))throw RangeError("Format string contains an unescaped latin alphabet character `"+t+"`");return{isToken:!1,value:e}});i.localize.preprocessor&&(c=i.localize.preprocessor(s,c));let l={firstWeekContainsDate:a,weekStartsOn:o,locale:i};return c.map(r=>{if(!r.isToken)return r.value;let a=r.value;return(!n?.useAdditionalWeekYearTokens&&zn(a)||!n?.useAdditionalDayOfYearTokens&&Rn(a))&&Bn(a,t,String(e)),(0,On[a[0]])(s,a,i.localize,l)}).join(``)}function Jn(e){let t=e.match(Wn);return t?t[1].replace(Gn,`'`):e}function Yn(e,t,n){let r=Ut(),i=n?.locale??r.locale??R,a=Qt(e,t);if(isNaN(a))throw RangeError(`Invalid time value`);let o=Object.assign({},n,{addSuffix:n?.addSuffix,comparison:a}),[s,c]=Jt(n?.in,...a>0?[t,e]:[e,t]),l=ln(c,s),u=(qt(c)-qt(s))/1e3,d=Math.round((l-u)/60),f;if(d<2)return n?.includeSeconds?l<5?i.formatDistance(`lessThanXSeconds`,5,o):l<10?i.formatDistance(`lessThanXSeconds`,10,o):l<20?i.formatDistance(`lessThanXSeconds`,20,o):l<40?i.formatDistance(`halfAMinute`,0,o):l<60?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,1,o):d===0?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,d,o);if(d<45)return i.formatDistance(`xMinutes`,d,o);if(d<90)return i.formatDistance(`aboutXHours`,1,o);if(d<1440){let e=Math.round(d/60);return i.formatDistance(`aboutXHours`,e,o)}if(d<2520)return i.formatDistance(`xDays`,1,o);if(d<43200){let e=Math.round(d/Bt);return i.formatDistance(`xDays`,e,o)}if(d<86400)return f=Math.round(d/zt),i.formatDistance(`aboutXMonths`,f,o);if(f=cn(c,s),f<12){let e=Math.round(d/zt);return i.formatDistance(`xMonths`,e,o)}{let e=f%12,t=Math.trunc(f/12);return e<3?i.formatDistance(`aboutXYears`,t,o):e<9?i.formatDistance(`overXYears`,t,o):i.formatDistance(`almostXYears`,t+1,o)}}function Xn(e,t,n){let[r,i]=Jt(n?.in,e,t),a=Ut(),o=n?.locale??a.locale??R,s=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??a.weekStartsOn??a.locale?.options?.weekStartsOn??0,c=Xt(r,i);if(isNaN(c))throw RangeError(`Invalid time value`);let l;return l=c<-6?`other`:c<-1?`lastWeek`:c<0?`yesterday`:c<1?`today`:c<2?`tomorrow`:c<7?`nextWeek`:`other`,qn(r,o.formatRelative(l,r,i,{locale:o,weekStartsOn:s}),{locale:o,weekStartsOn:s})}var Zn={code:`en-GB`,formatDistance:fn,formatLong:{date:F({formats:{full:`EEEE, d MMMM yyyy`,long:`d MMMM yyyy`,medium:`d MMM yyyy`,short:`dd/MM/yyyy`},defaultWidth:`full`}),time:F({formats:{full:`HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:F({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},formatRelative:hn,localize:gn,match:bn,options:{weekStartsOn:1,firstWeekContainsDate:4}},Qn={lessThanXSeconds:{one:`mindre enn ett sekund`,other:`mindre enn {{count}} sekunder`},xSeconds:{one:`ett sekund`,other:`{{count}} sekunder`},halfAMinute:`et halvt minutt`,lessThanXMinutes:{one:`mindre enn ett minutt`,other:`mindre enn {{count}} minutter`},xMinutes:{one:`ett minutt`,other:`{{count}} minutter`},aboutXHours:{one:`omtrent en time`,other:`omtrent {{count}} timer`},xHours:{one:`en time`,other:`{{count}} timer`},xDays:{one:`en dag`,other:`{{count}} dager`},aboutXWeeks:{one:`omtrent en uke`,other:`omtrent {{count}} uker`},xWeeks:{one:`en uke`,other:`{{count}} uker`},aboutXMonths:{one:`omtrent en måned`,other:`omtrent {{count}} måneder`},xMonths:{one:`en måned`,other:`{{count}} måneder`},aboutXYears:{one:`omtrent ett år`,other:`omtrent {{count}} år`},xYears:{one:`ett år`,other:`{{count}} år`},overXYears:{one:`over ett år`,other:`over {{count}} år`},almostXYears:{one:`nesten ett år`,other:`nesten {{count}} år`}},$n=(e,t,n)=>{let r,i=Qn[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,String(t)),n?.addSuffix?n.comparison&&n.comparison>0?`om `+r:r+` siden`:r},er={date:F({formats:{full:`EEEE d. MMMM y`,long:`d. MMMM y`,medium:`d. MMM y`,short:`dd.MM.y`},defaultWidth:`full`}),time:F({formats:{full:`'kl'. HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:F({formats:{full:`{{date}} 'kl.' {{time}}`,long:`{{date}} 'kl.' {{time}}`,medium:`{{date}} {{time}}`,short:`{{date}} {{time}}`},defaultWidth:`full`})},tr={lastWeek:`'forrige' eeee 'kl.' p`,yesterday:`'i går kl.' p`,today:`'i dag kl.' p`,tomorrow:`'i morgen kl.' p`,nextWeek:`EEEE 'kl.' p`,other:`P`},nr={code:`nb`,formatDistance:$n,formatLong:er,formatRelative:(e,t,n,r)=>tr[e],localize:{ordinalNumber:(e,t)=>Number(e)+`.`,era:I({values:{narrow:[`f.Kr.`,`e.Kr.`],abbreviated:[`f.Kr.`,`e.Kr.`],wide:[`før Kristus`,`etter Kristus`]},defaultWidth:`wide`}),quarter:I({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1. kvartal`,`2. kvartal`,`3. kvartal`,`4. kvartal`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:I({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`jan.`,`feb.`,`mars`,`apr.`,`mai`,`juni`,`juli`,`aug.`,`sep.`,`okt.`,`nov.`,`des.`],wide:[`januar`,`februar`,`mars`,`april`,`mai`,`juni`,`juli`,`august`,`september`,`oktober`,`november`,`desember`]},defaultWidth:`wide`}),day:I({values:{narrow:[`S`,`M`,`T`,`O`,`T`,`F`,`L`],short:[`sø`,`ma`,`ti`,`on`,`to`,`fr`,`lø`],abbreviated:[`søn`,`man`,`tir`,`ons`,`tor`,`fre`,`lør`],wide:[`søndag`,`mandag`,`tirsdag`,`onsdag`,`torsdag`,`fredag`,`lørdag`]},defaultWidth:`wide`}),dayPeriod:I({values:{narrow:{am:`a`,pm:`p`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},abbreviated:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morgenen`,afternoon:`på ettermiddagen`,evening:`på kvelden`,night:`på natten`}},defaultWidth:`wide`})},match:{ordinalNumber:yn({matchPattern:/^(\d+)\.?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:L({matchPatterns:{narrow:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,abbreviated:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,wide:/^(før Kristus|før vår tid|etter Kristus|vår tid)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^f/i,/^e/i]},defaultParseWidth:`any`}),quarter:L({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](\.)? kvartal/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:L({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mars?|apr|mai|juni?|juli?|aug|sep|okt|nov|des)\.?/i,wide:/^(januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^mai/i,/^jun/i,/^jul/i,/^aug/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:L({matchPatterns:{narrow:/^[smtofl]/i,short:/^(sø|ma|ti|on|to|fr|lø)/i,abbreviated:/^(søn|man|tir|ons|tor|fre|lør)/i,wide:/^(søndag|mandag|tirsdag|onsdag|torsdag|fredag|lørdag)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^s/i,/^m/i,/^ti/i,/^o/i,/^to/i,/^f/i,/^l/i]},defaultParseWidth:`any`}),dayPeriod:L({matchPatterns:{narrow:/^(midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten)|[ap])/i,any:/^([ap]\.?\s?m\.?|midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a(\.?\s?m\.?)?$/i,pm:/^p(\.?\s?m\.?)?$/i,midnight:/^midn/i,noon:/^midd/i,morning:/morgen/i,afternoon:/ettermiddag/i,evening:/kveld/i,night:/natt/i}},defaultParseWidth:`any`})},options:{weekStartsOn:1,firstWeekContainsDate:4}},rr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ir=`fwc-datetime`,ar={date:`PP`,datetime:`PPpp`,time:`p`,iso:`yyyy-MM-dd'T'HH:mm:ssXXX`},or={"en-GB":Zn,enGB:Zn,"en-US":R,enUS:R,nb:nr,"nb-NO":nr,no:nr};function sr(e){return e?or[e]??or[e.replace(`_`,`-`)]??Zn:Zn}function B(e){if(e==null||e===``)return;let t=e instanceof Date?e:new Date(e);return en(t)?t:void 0}var cr={fromAttribute(e){return B(e)},toAttribute(e){let t=B(e);return t?t.toISOString():null}},lr={fromAttribute(e){if(e)return e in ar?ar[e]:e}},ur=class extends c{constructor(){super(...arguments),this.date=new Date,this.locale=`en-GB`}get resolvedDate(){return B(this.date)}get formatted(){let e=this.resolvedDate;if(!e)return``;let t=this.format??`datetime`,n=t in ar?ar[t]:t,r=sr(this.locale);try{return qn(e,n,{locale:r})}catch{return qn(e,n,{locale:r,useAdditionalWeekYearTokens:!0,useAdditionalDayOfYearTokens:!0})}}createRenderRoot(){return this}render(){let e=this.resolvedDate?.toISOString();return i`<time datetime=${_(e)}>${this.formatted}</time>`}};rr([a({reflect:!0,converter:cr})],ur.prototype,`date`,void 0),rr([a({type:String,converter:lr})],ur.prototype,`format`,void 0),rr([a({type:String})],ur.prototype,`locale`,void 0);function dr(){typeof customElements<`u`&&!customElements.get(`fwc-datetime`)&&customElements.define(ir,ur)}var fr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},pr=`fwc-daterange`,mr={fromAttribute(e){return B(e)},toAttribute(e){let t=B(e);return t?t.toISOString():null}},V=class extends c{constructor(){super(...arguments),this.from=new Date,this.variant=`datetime`,this.locale=`en-GB`,this.seconds=!1,this.weekstart=1,this.suffix=!1,this.capitalize=!1}createRenderRoot(){return this}get fromDate(){return B(this.from)??new Date}get toDate(){return B(this.to)}formatText(e){return this.capitalize&&e.length>0?e.charAt(0).toUpperCase()+e.slice(1):e}get distance(){return this.formatText(Yn(this.fromDate,this.toDate??new Date,{locale:sr(this.locale),addSuffix:this.suffix,includeSeconds:this.seconds}))}get relative(){return this.formatText(Xn(this.fromDate,this.toDate??new Date,{locale:sr(this.locale),weekStartsOn:this.weekstart}))}render(){let e=this.format!==void 0&&this.variant===`datetime`?`datetime`:this.variant;if(e===`distance`)return i`<span>${this.distance}</span>`;if(e===`relative`)return i`<span>${this.relative}</span>`;let n=this.toDate;return i`
      <fwc-datetime
        .date=${this.fromDate}
        locale=${this.locale}
        format=${_(this.format)}
      ></fwc-datetime>
      ${n?i`
              <span aria-hidden="true"> – </span>
              <fwc-datetime
                .date=${n}
                locale=${this.locale}
                format=${_(this.format)}
              ></fwc-datetime>
            `:t}
    `}};fr([a({converter:mr})],V.prototype,`from`,void 0),fr([a({converter:mr})],V.prototype,`to`,void 0),fr([a({type:String,reflect:!0})],V.prototype,`variant`,void 0),fr([a({type:String})],V.prototype,`format`,void 0),fr([a({type:String,reflect:!0})],V.prototype,`locale`,void 0),fr([a({type:Boolean})],V.prototype,`seconds`,void 0),fr([a({type:Number})],V.prototype,`weekstart`,void 0),fr([a({type:Boolean})],V.prototype,`suffix`,void 0),fr([a({type:Boolean})],V.prototype,`capitalize`,void 0);function hr(){dr(),typeof customElements<`u`&&!customElements.get(`fwc-daterange`)&&customElements.define(pr,V)}dr(),hr();var gr=d({tagName:ir,elementClass:ur,react:S}),_r=d({tagName:pr,elementClass:V,react:S}),H=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},vr=`fwc-dialog`,yr={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},U=class extends c{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.closable=!0,this.size=`md`,this.hasHeaderSlot=!1,this.hasActionsSlot=!1,this.isSyncingClose=!1,this.handleDocumentKeyDown=e=>{this.open&&e.key===`Escape`&&(e.preventDefault(),this.handleEscapeAttempt())}}static{this.styles=r`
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
    `}};H([a({type:Boolean,reflect:!0})],U.prototype,`open`,void 0),H([a({converter:yr,reflect:!0})],U.prototype,`dismissible`,void 0),H([a({attribute:`is-dismissable`,converter:yr})],U.prototype,`isDismissable`,null),H([a({converter:yr,reflect:!0})],U.prototype,`closable`,void 0),H([a({attribute:`show-close`,converter:yr})],U.prototype,`showClose`,null),H([a({type:String,reflect:!0})],U.prototype,`size`,void 0),H([a({type:String})],U.prototype,`heading`,void 0),H([n()],U.prototype,`hasHeaderSlot`,void 0),H([n()],U.prototype,`hasActionsSlot`,void 0),H([y(`dialog.dialog`)],U.prototype,`dialogEl`,void 0);function br(){fe(),typeof customElements<`u`&&!customElements.get(`fwc-dialog`)&&customElements.define(vr,U)}br();var xr=d({tagName:vr,elementClass:U,react:S,events:{onClose:`close`,onFusionClose:`fusion-close`,onCancel:`cancel`}});function Sr({children:e,...t}){return(0,E.jsx)(`div`,{slot:`header`,...t,children:e})}function Cr({children:e,style:t,...n}){return(0,E.jsx)(`h2`,{style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...t},...n,children:e})}function wr({children:e,scrollable:t,...n}){return(0,E.jsx)(`div`,{...n,children:e})}var Tr=wr;function Er({children:e,style:t,...n}){return(0,E.jsx)(`div`,{slot:`actions`,style:{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:`var(--eds-spacing-horizontal-xs, 8px)`,...t},...n,children:e})}var Dr=Object.assign(xr,{Header:Sr,Title:Cr,CustomContent:wr,Content:Tr,Actions:Er}),Or=d({tagName:Te,elementClass:Se,react:S});function kr(e){return e==null?!1:typeof e==`string`?e.trim().length>0:e instanceof Set?e.size>0:Array.isArray(e)?e.length>0:!!e}function Ar(e,t,n,r){let i=e;for(let a of Object.values(t)){if(r?.includes(a.key))continue;let t=n[a.key];t!==void 0&&(i=a.filterFn(i,t,e))}return i}function jr(e,t){switch(t.type){case`REGISTER_FILTER`:{let{filter:n}=t,r=e.filters[n.key],i=r&&r.title===n.title&&r.filterFn===n.filterFn&&r.initial===n.initial&&r.hasChanged===n.hasChanged,a=Object.hasOwn(e.selections,n.key);if(i&&(a||n.initial===void 0))return e;let o=!a&&n.initial!==void 0?{...e.selections,[n.key]:n.initial}:e.selections;return{filters:i?e.filters:{...e.filters,[n.key]:n},selections:o}}case`UNREGISTER_FILTER`:{if(!Object.hasOwn(e.filters,t.key))return e;let n={...e.filters};return delete n[t.key],{...e,filters:n}}case`SET_SELECTION`:return Object.is(e.selections[t.key],t.value)?e:{...e,selections:{...e.selections,[t.key]:t.value}};case`REMOVE_SELECTION`:{let n=e.selections[t.key];if(n===void 0)return e;if(t.value!==void 0&&n instanceof Set){let r=new Set(n);return r.delete(t.value),{...e,selections:{...e.selections,[t.key]:r}}}let r={...e.selections};return typeof n==`string`?r[t.key]=``:n instanceof Set?r[t.key]=new Set:delete r[t.key],{...e,selections:r}}case`CLEAR_SELECTIONS`:{let t={};for(let[n,r]of Object.entries(e.selections))typeof r==`string`?t[n]=``:r instanceof Set&&(t[n]=new Set);return{...e,selections:t}}default:return e}}var Mr=S.createContext(null);function W(){let e=S.useContext(Mr);if(!e)throw Error(`useFilterContext must be used within a <FilterProvider>.`);return e}function Nr({data:e,initialSelection:t,initialFilters:n,children:r}){let[i,a]=S.useReducer(jr,void 0,()=>({filters:{...n??{}},selections:{...t??{}}})),o=S.useCallback(e=>{a({type:`REGISTER_FILTER`,filter:e})},[]),s=S.useCallback(e=>{a({type:`UNREGISTER_FILTER`,key:e})},[]),c=S.useCallback((e,t)=>{a({type:`SET_SELECTION`,key:e,value:t})},[]),l=S.useCallback((e,t)=>{a({type:`REMOVE_SELECTION`,key:e,value:t})},[]),u=S.useCallback(()=>{a({type:`CLEAR_SELECTIONS`})},[]),d=S.useMemo(()=>Ar(e,i.filters,i.selections),[e,i.filters,i.selections]),f=S.useMemo(()=>({source:e,data:d,filters:i.filters,selections:i.selections,registerFilter:o,unregisterFilter:s,setSelection:c,removeSelection:l,clearSelections:u}),[e,d,i.filters,i.selections,o,s,c,l,u]);return(0,E.jsx)(Mr.Provider,{value:f,children:r})}function G(e){let{registerFilter:t,unregisterFilter:n,setSelection:r}=W(),{key:i}=e;return S.useLayoutEffect(()=>{t(e)},[t,e]),S.useLayoutEffect(()=>()=>{n(i)},[n,i]),S.useCallback(e=>{r(i,e)},[r,i])}function Pr(e){let{source:t,data:n,filters:r,selections:i}=W(),a=e?.exclude?.join(`\0`)??``;return S.useMemo(()=>a?Ar(t,r,i,e?.exclude):n,[n,a,r,e?.exclude,i,t])}function Fr(e){let{selections:t}=W();return t[e]}function Ir(){let{filters:e,selections:t,clearSelections:n}=W(),r=S.useMemo(()=>{let n={};for(let r of Object.values(e)){let e=t[r.key];(r.hasChanged?r.hasChanged(e,r.initial):kr(e))&&(n[r.key]=e)}return n},[e,t]);return{clear:n,hasChanges:Object.keys(r).length>0,changed:r}}function Lr(e,t){if(e&&typeof e==`object`)return t.split(`.`).reduce((e,t)=>{if(e&&typeof e==`object`&&t in e)return e[t]},e)}function Rr(e,t){if(typeof t==`function`){let n=t(e);return n?Array.isArray(n)?n:[n]:[]}let n=Lr(e,t);if(n==null||n===``)return[];if(Array.isArray(n))return n.filter(e=>e!=null&&e!==``).map(e=>({key:String(e),label:String(e)}));let r=String(n);return[{key:r,label:r}]}var zr=(e,t)=>e.label.localeCompare(t.label);function Br({filterKey:e,title:t,selector:n=e,enableAll:r=!1,initial:i,filterFn:a,sortFn:o=zr,hideEmpty:s=!1,className:c,style:l}){let{source:u}=W(),d=Pr({exclude:S.useMemo(()=>[e],[e])}),f=S.useMemo(()=>a||((e,t)=>!t||t.size===0?e:e.filter(e=>Rr(e,n).some(e=>t.has(e.key)))),[a,n]),p=G(S.useMemo(()=>({key:e,title:t??e,initial:i,filterFn:f,hasChanged:e=>!!(e&&e.size>0)}),[e,t,i,f])),te=Fr(e),ne=S.useMemo(()=>te??new Set,[te]),re=S.useMemo(()=>{let e=new Map;for(let t of u){let r=new Set;for(let i of Rr(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t?t.totalCount+=1:e.set(i.key,{label:i.label??i.key,totalCount:1,count:0})}}for(let t of d){let r=new Set;for(let i of Rr(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t&&(t.count+=1)}}let t=[];for(let[n,r]of e.entries()){let e=r.count===0&&!ne.has(n);s&&e||t.push({key:n,label:r.label,count:r.count,totalCount:r.totalCount,inactive:e})}return t.sort(o)},[u,d,n,ne,s,o]),m=S.useMemo(()=>re.map(e=>e.key),[re]),ie=m.length>0&&m.every(e=>ne.has(e)),oe=ne.size>0&&!ie,se=S.useCallback((e,t)=>{let n=new Set(ne);t?n.add(e):n.delete(e),p(n)},[ne,p]),ce=S.useCallback(e=>{p(e?new Set(m):new Set)},[m,p]);return(0,E.jsxs)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-3xs, 0.25rem)`,minWidth:`180px`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,...l},children:[t&&(0,E.jsx)(`div`,{style:{fontSize:`0.8125rem`,fontWeight:600,letterSpacing:`0.01em`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,paddingBottom:`var(--eds-spacing-vertical-3xs, 0.25rem)`,borderBottom:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`},children:t}),(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2px`,maxHeight:`220px`,overflowY:`auto`,paddingRight:`2px`},children:[r&&(0,E.jsxs)(`div`,{"data-filter-option":`all`,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`},children:[(0,E.jsx)(ee,{label:`Select all`,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,E.jsx)(ae,{name:`${e}-all`,checked:ie,indeterminate:oe,reducedTouchTarget:!0,onFusionChange:e=>ce(e.detail.checked)})}),(0,E.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:d.length})]}),re.map(e=>{let t=ne.has(e.key);return(0,E.jsxs)(`div`,{"data-filter-option":e.key,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`,opacity:e.inactive?.5:1},children:[(0,E.jsx)(ee,{label:e.label,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,E.jsx)(ae,{name:e.key,value:e.key,checked:t,reducedTouchTarget:!0,onFusionChange:t=>se(e.key,t.detail.checked)})}),(0,E.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:e.count})]},e.key)})]})]})}function K({variant:e=`ghost`,color:t=`primary`,size:n=`sm`,icon:r=`refresh`,disabled:i=!1,className:a,style:o,children:s}){let{clear:c,hasChanges:l}=Ir();return(0,E.jsx)(p,{variant:e,color:t,size:n,icon:r,disabled:i||!l,className:a,style:o,"data-filter-clear":``,onFusionClick:c,children:s??`Clear filters`})}var Vr={small:`var(--eds-spacing-horizontal-sm, 0.75rem)`,medium:`var(--eds-spacing-horizontal-md, 1rem)`,large:`var(--eds-spacing-horizontal-lg, 1.5rem)`};function Hr({spacing:e=`medium`,className:t,style:n,children:r,...i}){return(0,E.jsx)(`div`,{...i,className:t,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(190px, 1fr))`,gap:Vr[e],alignItems:`start`,...n},children:r})}var Ur=d({tagName:v,elementClass:Fe,react:S,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}});function Wr(e){return e==null?``:typeof e==`string`||typeof e==`number`||typeof e==`boolean`?String(e):Array.isArray(e)?e.map(Wr).join(` `):typeof e==`object`?Object.values(e).map(Wr).join(` `):``}function Gr(e,t){let n=t.trim().toLowerCase();return n?e.filter(e=>Wr(e).toLowerCase().includes(n)):e}function Kr({filterKey:e,title:t,label:n,placeholder:r=`Search...`,initial:i=``,filterFn:a,disabled:o=!1,variant:s=`outlined`,className:c,style:l}){let u=a??Gr,d=G(S.useMemo(()=>({key:e,title:t??n??`Search`,initial:i,filterFn:u,hasChanged:e=>!!(e&&e.trim().length>0)}),[e,t,n,i,u])),f=Fr(e)??``;return(0,E.jsx)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,minWidth:`200px`,...l},children:(0,E.jsx)(Ur,{type:`search`,icon:`search`,dense:!0,variant:s,label:n,placeholder:r,disabled:o,value:f,onFusionInput:e=>d(e.detail.value),style:{width:`100%`}})})}function qr(e){if(e==null)return[];if(typeof e==`string`){let t=e.trim();return t?[t]:[]}return e instanceof Set?Array.from(e,e=>String(e)):Array.isArray(e)?e.map(e=>String(e)):[]}function Jr({variant:e,color:t,size:n,chips:r,mode:i=`value`,className:a,style:o,...s}){let{filters:c,selections:l,removeSelection:u}=W(),d=e??r?.variant??`outlined`,f=t??r?.color??`primary`,ee=n??r?.size??`medium`,p=S.useMemo(()=>{let e=[];for(let t of Object.values(c)){let n=qr(l[t.key]);if(n.length===0)continue;let r=t.title??t.key;if(i===`group`)e.push({id:t.key,filterKey:t.key,filterTitle:r,label:`${r} (${n.length})`});else for(let i of n)e.push({id:`${t.key}:${i}`,filterKey:t.key,filterTitle:r,value:typeof l[t.key]==`string`?void 0:i,label:`${r}: ${i}`})}return e},[c,l,i]);return p.length===0?null:(0,E.jsx)(`div`,{...s,className:a,"data-filter-selection-chips":``,style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,...o},children:p.map(e=>(0,E.jsx)(m,{value:e.id,removable:!0,variant:d,color:f,size:ee,onFusionRemove:()=>u(e.filterKey,e.value),children:e.label},e.id))})}function Yr({showBar:e=!0,showSelector:t=!1,showFilters:n=!0,showSelection:r=!0,selectedFilters:i,searchKey:a=`search`,searchPlaceholder:o=`Search...`,searchFn:s,className:c,style:l,children:u,...d}){let[f,te]=S.useState(n),[ne,re]=S.useState(!1);S.useEffect(()=>{te(n)},[n]);let m=S.useMemo(()=>{let e=[];return S.Children.forEach(u,t=>{S.isValidElement(t)&&t.props.filterKey&&e.push({key:t.props.filterKey,title:t.props.title??t.props.filterKey,element:t})}),e},[u]),[ie,oe]=S.useState(()=>new Set(i??m.map(e=>e.key)));S.useEffect(()=>{oe(i?new Set(i):e=>{let t=new Set(e),n=!1;for(let e of m)t.has(e.key)||(t.add(e.key),n=!0);return n?t:e})},[m,i]);let se=S.useCallback((e,t)=>{oe(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r})},[]),ce=S.useMemo(()=>m.filter(e=>ie.has(e.key)).map(e=>e.element),[m,ie]),le=r===!0||r===`collapsed`&&!f;return(0,E.jsxs)(`div`,{...d,className:c,"data-filter-panel":``,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-sm, 0.75rem)`,padding:`var(--eds-spacing-inset-md-vertical-squared, 1rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.5rem)`,border:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`,backgroundColor:`var(--eds-color-bg-neutral-surface, #ffffff)`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,boxSizing:`border-box`,...l},children:[e&&(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-sm, 0.75rem)`},children:[(0,E.jsx)(Kr,{filterKey:a,title:`Search`,placeholder:o,filterFn:s,style:{flex:`1 1 220px`,maxWidth:`340px`}}),(0,E.jsxs)(`div`,{style:{marginLeft:`auto`,display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`},children:[(0,E.jsx)(K,{}),t&&m.length>0&&(0,E.jsxs)(Ge,{placement:`bottom-end`,show:ne,onClose:()=>re(!1),children:[(0,E.jsx)(p,{variant:`outlined`,size:`sm`,icon:`filter_alt`,onFusionClick:()=>re(e=>!e),children:`Facets`}),(0,E.jsx)(`div`,{slot:`popover`,style:{display:`flex`,flexDirection:`column`,gap:`4px`,minWidth:`170px`},children:m.map(e=>(0,E.jsx)(ee,{label:e.title,nowrap:!0,children:(0,E.jsx)(ae,{checked:ie.has(e.key),reducedTouchTarget:!0,onFusionChange:t=>se(e.key,t.detail.checked)})},e.key))})]}),m.length>0&&(0,E.jsx)(p,{variant:`outlined`,size:`sm`,icon:f?`chevron_up`:`chevron_down`,trailingIcon:!0,"data-filter-toggle":``,onFusionClick:()=>te(e=>!e),children:f?`Hide filters`:`Show filters`})]})]}),le&&(0,E.jsx)(Jr,{}),m.length>0&&(0,E.jsxs)(`div`,{"data-filter-facets":``,"data-open":f?`true`:`false`,style:{display:f?`flex`:`none`,flexDirection:`column`,gap:`0.75rem`},children:[e&&(0,E.jsx)(Or,{color:`subtle`,spacing:`small`}),(0,E.jsx)(`div`,{style:{padding:`var(--eds-spacing-inset-sm-vertical-squared, 0.75rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.25rem)`,backgroundColor:`var(--eds-color-bg-neutral-canvas, #f7f7f7)`},children:(0,E.jsx)(Hr,{children:ce})})]})]})}var q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Xr=`fwc-icon-button-toggle`,J=class extends c{constructor(){super(...arguments),this.on=!1,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.ariaLabel=null}static{this.styles=r`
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
        aria-label=${_(n??void 0)}
        @click=${this.handleClick}
      >
        ${this.on?i`<slot name="onIcon">${e?i`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`:i`<slot name="offIcon">${e?i`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`}
      </button>
    `}};q([a({type:Boolean,reflect:!0})],J.prototype,`on`,void 0),q([a({type:String,attribute:`on-icon`})],J.prototype,`onIcon`,void 0),q([a({type:String,attribute:`off-icon`})],J.prototype,`offIcon`,void 0),q([a({type:String,reflect:!0})],J.prototype,`color`,void 0),q([a({type:String,attribute:`on-color`})],J.prototype,`onColor`,void 0),q([a({type:String,attribute:`off-color`})],J.prototype,`offColor`,void 0),q([a({type:String,reflect:!0})],J.prototype,`size`,void 0),q([a({type:Boolean,reflect:!0})],J.prototype,`rounded`,void 0),q([a({type:Boolean,reflect:!0})],J.prototype,`disabled`,void 0),q([a({type:String,attribute:`aria-label`})],J.prototype,`ariaLabel`,void 0),q([a({type:String,attribute:`aria-label-on`})],J.prototype,`ariaLabelOn`,void 0),q([a({type:String,attribute:`aria-label-off`})],J.prototype,`ariaLabelOff`,void 0);function Zr(){l(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button-toggle`)&&customElements.define(Xr,J)}fe(),Zr();var Qr=d({tagName:ge,elementClass:le,react:S,events:{onFusionClick:`fusion-click`}}),$r=d({tagName:Xr,elementClass:J,react:S,events:{onChange:`change`}}),ei=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ti=`fwc-intersection`,ni=e=>{if(!e)return;let t=e.split(`,`).map(e=>Number.parseFloat(e.trim())).filter(e=>!Number.isNaN(e));if(t.length!==0)return t.length===1?t[0]:t},ri=class extends c{constructor(){super(...arguments),this.disabled=!1,this.once=!1}get intersected(){return this.hasAttribute(`intersected`)}get options(){return{rootMargin:this.margin,threshold:this.threshold}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.disabled||this.attachObserver()}disconnectedCallback(){super.disconnectedCallback(),this.detachObserver()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`disabled`,`margin`,`threshold`].includes(e)&&t!==n&&(this.disabled?this.detachObserver():this.isConnected&&this.attachObserver())}attachObserver(){this.detachObserver(),typeof IntersectionObserver<`u`&&(this.observer=new IntersectionObserver(e=>{let t=e[0];if(!t)return;t.isIntersecting?(this.setAttribute(`intersected`,``),this.once&&this.detachObserver()):this.removeAttribute(`intersected`);let n={entry:t,intersected:t.isIntersecting};this.dispatchEvent(new CustomEvent(`intersect`,{detail:n,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-intersect`,{detail:n,bubbles:!0,composed:!0}))},this.options),this.observer.observe(this))}detachObserver(){this.observer?.disconnect(),this.observer=void 0}};ei([a({type:Boolean,reflect:!0})],ri.prototype,`disabled`,void 0),ei([a({type:Boolean,reflect:!0})],ri.prototype,`once`,void 0),ei([a({type:String})],ri.prototype,`margin`,void 0),ei([a({converter:{fromAttribute:ni}})],ri.prototype,`threshold`,void 0);function ii(){typeof customElements<`u`&&!customElements.get(`fwc-intersection`)&&customElements.define(ti,ri)}ii();var ai=d({tagName:ti,elementClass:ri,react:S,events:{onIntersect:`intersect`}}),oi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},si=`fwc-layout`,ci=class extends c{constructor(){super(...arguments),this.sidebar=!1}static{this.styles=r`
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
    `}};oi([a({type:Boolean,reflect:!0})],ci.prototype,`sidebar`,void 0);function li(){typeof customElements<`u`&&!customElements.get(`fwc-layout`)&&customElements.define(si,ci)}li();var ui=d({tagName:si,elementClass:ci,react:S}),di=d({tagName:Re,elementClass:Ae,react:S,events:{onAction:`action`,onSelected:`selected`}}),fi=d({tagName:ke,elementClass:Be,react:S}),pi=d({tagName:ze,elementClass:Ve,react:S}),mi=d({tagName:Ie,elementClass:Pe,react:S});De();var hi=d({tagName:be,elementClass:Ce,react:S,events:{onAction:`action`,onOpened:`opened`,onClosed:`closed`}}),gi=`fwc-page`,_i=class extends c{static{this.styles=r`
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
    `}};function vi(){typeof customElements<`u`&&!customElements.get(`fwc-page`)&&customElements.define(gi,_i)}var yi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},bi=`fwc-page-header`,xi=class extends c{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=r`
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
    `}};yi([a({type:Boolean,reflect:!0})],xi.prototype,`collapsed`,void 0);function Si(){typeof customElements<`u`&&!customElements.get(`fwc-page-header`)&&customElements.define(bi,xi)}vi(),Si();var Ci=d({tagName:gi,elementClass:_i,react:S}),wi=d({tagName:bi,elementClass:xi,react:S}),Ti=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ei=`fwc-picture`,Y=class extends c{constructor(){super(...arguments),this.src=``,this.alt=``,this.position=`center`,this.cover=!1,this.lazy=!1,this.hasLoaded=!1,this.hasError=!1}static{this.styles=r`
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
    `}};Ti([a({type:String})],Y.prototype,`src`,void 0),Ti([a({type:String})],Y.prototype,`alt`,void 0),Ti([a({type:String,reflect:!0})],Y.prototype,`position`,void 0),Ti([a({type:Boolean,reflect:!0})],Y.prototype,`cover`,void 0),Ti([a({type:Boolean,reflect:!0})],Y.prototype,`lazy`,void 0),Ti([n()],Y.prototype,`hasLoaded`,void 0),Ti([n()],Y.prototype,`hasError`,void 0),Ti([n()],Y.prototype,`width`,void 0),Ti([n()],Y.prototype,`height`,void 0);function Di(){typeof customElements<`u`&&!customElements.get(`fwc-picture`)&&customElements.define(Ei,Y)}Di();var Oi=d({tagName:Ei,elementClass:Y,react:S});Oe();var ki=d({tagName:Ne,elementClass:Me,react:S,events:{onFusionChange:`fusion-change`}}),Ai=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ji=`fwc-ripple`,Mi=class extends c{constructor(){super(...arguments),this.primary=!1,this.accent=!1,this.unbounded=!1,this.activated=!1,this.selected=!1,this.disabled=!1}static{this.styles=r`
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
  `}trigger(e,t){if(this.disabled)return;let n=this.shadowRoot?.querySelector(`.surface`);if(!n)return;let r=this.getBoundingClientRect(),i=Math.max(r.width,r.height,24),a=document.createElement(`span`);a.className=`wave`,a.style.width=`${i}px`,a.style.height=`${i}px`;let o=(e??r.width/2)-i/2,s=(t??r.height/2)-i/2;a.style.left=`${o}px`,a.style.top=`${s}px`,n.append(a),a.addEventListener(`animationend`,()=>a.remove(),{once:!0})}render(){return i`<span class="surface" part="surface" aria-hidden="true"></span>`}};Ai([a({type:Boolean,reflect:!0})],Mi.prototype,`primary`,void 0),Ai([a({type:Boolean,reflect:!0})],Mi.prototype,`accent`,void 0),Ai([a({type:Boolean,reflect:!0})],Mi.prototype,`unbounded`,void 0),Ai([a({type:Boolean,reflect:!0})],Mi.prototype,`activated`,void 0),Ai([a({type:Boolean,reflect:!0})],Mi.prototype,`selected`,void 0),Ai([a({type:Boolean,reflect:!0})],Mi.prototype,`disabled`,void 0);function Ni(){typeof customElements<`u`&&!customElements.get(`fwc-ripple`)&&customElements.define(ji,Mi)}Ni();var Pi=d({tagName:ji,elementClass:Mi,react:S}),Fi=d({tagName:h,elementClass:g,react:S,events:{onSelected:`selected`,onChange:`change`}}),X=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ii=`fwc-side-sheet`,Li=480,Ri=24,zi={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},Z=class extends c{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.animated=!0,this.modal=!0,this.minWidth=Li,this.enableFullscreen=!1,this.panelWidth=Li,this.resizing=!1,this.fullscreen=!1,this.hasTitleSlot=!1,this.hasSubtitleSlot=!1,this.hasIndicatorSlot=!1,this.dragStartX=0,this.dragStartWidth=Li,this.handleDocumentKeyDown=e=>{this.open&&this.dismissible&&e.key===`Escape`&&(e.preventDefault(),this.requestClose(`escape`))},this.handleFullscreenChange=()=>{typeof document<`u`&&(!document.fullscreenElement&&this.fullscreen&&this.panelEl?this.fullscreen=!1:document.fullscreenElement===this.panelEl&&(this.fullscreen=!0))},this.handleWindowPointerMove=e=>{if(!this.resizing)return;let t=this.dragStartX-e.clientX;this.panelWidth=this.clampWidth(this.dragStartWidth+t)},this.handleWindowPointerUp=()=>{this.stopPointerResize(!0)}}static{this.styles=r`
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
  `}get isOpen(){return this.open}set isOpen(e){this.open=!!e}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get currentWidth(){return this.clampWidth(this.panelWidth)}get isFullscreen(){return this.fullscreen}connectedCallback(){super.connectedCallback(),this.panelWidth=this.resolveInitialWidth(),typeof document<`u`&&document.addEventListener(`fullscreenchange`,this.handleFullscreenChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.stopPointerResize(!1),typeof document<`u`&&document.removeEventListener(`fullscreenchange`,this.handleFullscreenChange)}willUpdate(e){if(e.has(`width`)||e.has(`minWidth`)||e.has(`maxWidth`)){let t=e.has(`width`)&&this.width!==void 0?this.width:Math.max(this.panelWidth,this.getMinWidth());this.panelWidth=this.clampWidth(t)}}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen()))}show(){this.open=!0}close(e=`api`){this.requestClose(e)}toggleFullscreen(){this.fullscreen?this.exitFullscreen():this.enterFullscreen()}getMinWidth(){return Number.isFinite(this.minWidth)&&this.minWidth>0?this.minWidth:Li}getMaxWidth(){let e=typeof window<`u`&&Number.isFinite(window.innerWidth)&&window.innerWidth>0?window.innerWidth:1/0,t=this.maxWidth!==void 0&&Number.isFinite(this.maxWidth)&&this.maxWidth>0?this.maxWidth:1/0;return Math.max(this.getMinWidth(),Math.min(e,t))}clampWidth(e){let t=this.getMinWidth(),n=this.getMaxWidth();return Math.round(Math.min(n,Math.max(t,e)))}resolveInitialWidth(){let e=this.width!==void 0&&Number.isFinite(this.width)?this.width:this.getMinWidth();return this.clampWidth(e)}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}enterFullscreen(){this.fullscreen=!0,this.panelEl&&typeof this.panelEl.requestFullscreen==`function`&&Promise.resolve(this.panelEl.requestFullscreen()).catch(()=>{})}exitFullscreen(){this.fullscreen=!1,typeof document<`u`&&document.fullscreenElement&&typeof document.exitFullscreen==`function`&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}handleScrimClick(){this.modal&&this.dismissible&&this.requestClose(`backdrop`)}handleCloseClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}handleResizePointerDown(e){if(e.button!==0&&e.pointerType===`mouse`)return;e.preventDefault(),e.stopPropagation(),this.dragStartX=e.clientX,this.dragStartWidth=this.currentWidth,this.resizing=!0,this.activePointerId=e.pointerId;let t=e.currentTarget;if(this.dragHandleEl=t??void 0,t&&typeof t.setPointerCapture==`function`)try{t.setPointerCapture(e.pointerId)}catch{}window.addEventListener(`pointermove`,this.handleWindowPointerMove),window.addEventListener(`pointerup`,this.handleWindowPointerUp),window.addEventListener(`pointercancel`,this.handleWindowPointerUp)}stopPointerResize(e){if(this.resizing){if(window.removeEventListener(`pointermove`,this.handleWindowPointerMove),window.removeEventListener(`pointerup`,this.handleWindowPointerUp),window.removeEventListener(`pointercancel`,this.handleWindowPointerUp),this.dragHandleEl&&this.activePointerId!==void 0&&typeof this.dragHandleEl.releasePointerCapture==`function`)try{this.dragHandleEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragHandleEl=void 0,this.resizing=!1,e&&this.emitResize()}}handleResizeKeyDown(e){if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let t=e.key===`ArrowLeft`?Ri:-24,n=this.clampWidth(this.currentWidth+t);n!==this.panelWidth&&(this.panelWidth=n,this.emitResize())}emitResize(){let e={width:this.currentWidth};this.dispatchEvent(new CustomEvent(`resize`,{detail:e,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-resize`,{detail:e,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasTitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="title"]`)),this.hasSubtitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="subtitle"]`)),this.hasIndicatorSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="indicator"]`))}handleTitleSlotChange(e){this.hasTitleSlot=this.slotHasContent(e.target)}handleSubtitleSlotChange(e){this.hasSubtitleSlot=this.slotHasContent(e.target)}handleIndicatorSlotChange(e){this.hasIndicatorSlot=this.slotHasContent(e.target)}renderControls(){return i`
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
              ${this.indicatorColor?i`
                      <span
                        class="indicator"
                        part="indicator"
                        style=${xe({backgroundColor:this.indicatorColor})}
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
    `}};X([a({type:Boolean,reflect:!0})],Z.prototype,`open`,void 0),X([a({attribute:`is-open`,converter:zi})],Z.prototype,`isOpen`,null),X([a({converter:zi,reflect:!0})],Z.prototype,`dismissible`,void 0),X([a({attribute:`is-dismissable`,converter:zi})],Z.prototype,`isDismissable`,null),X([a({attribute:`animate`,converter:zi,reflect:!0})],Z.prototype,`animated`,void 0),X([a({converter:zi,reflect:!0})],Z.prototype,`modal`,void 0),X([a({type:Number,attribute:`min-width`})],Z.prototype,`minWidth`,void 0),X([a({type:Number})],Z.prototype,`width`,void 0),X([a({type:Number,attribute:`max-width`})],Z.prototype,`maxWidth`,void 0),X([a({type:Boolean,attribute:`enable-fullscreen`,reflect:!0})],Z.prototype,`enableFullscreen`,void 0),X([a({type:String})],Z.prototype,`heading`,void 0),X([a({type:String,attribute:`sub-heading`})],Z.prototype,`subHeading`,void 0),X([a({type:String,attribute:`indicator-color`})],Z.prototype,`indicatorColor`,void 0),X([n()],Z.prototype,`panelWidth`,void 0),X([n()],Z.prototype,`resizing`,void 0),X([n()],Z.prototype,`fullscreen`,void 0),X([n()],Z.prototype,`hasTitleSlot`,void 0),X([n()],Z.prototype,`hasSubtitleSlot`,void 0),X([n()],Z.prototype,`hasIndicatorSlot`,void 0),X([y(`.panel`)],Z.prototype,`panelEl`,void 0);function Bi(){o({fullscreen:s,fullscreen_exit:u}),fe(),typeof customElements<`u`&&!customElements.get(`fwc-side-sheet`)&&customElements.define(Ii,Z)}Bi();var Vi=d({tagName:Ii,elementClass:Z,react:S,events:{onClose:`close`,onFusionClose:`fusion-close`,onResize:`resize`,onFusionResize:`fusion-resize`}}),Hi=S.forwardRef(function({animate:e,animated:t,...n},r){let i=e??t;return(0,E.jsx)(Vi,{ref:r,...n,animated:i})});function Ui({title:e,children:t,style:n,...r}){return(0,E.jsx)(`h2`,{slot:`title`,style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...n},...r,children:e??t})}function Wi({subTitle:e,children:t,style:n,...r}){return(0,E.jsx)(`p`,{slot:`subtitle`,style:{margin:0,fontSize:`0.75rem`,lineHeight:1.4,color:`var(--eds-color-text-neutral-subtle, #565656)`,...n},...r,children:e??t})}function Gi({children:e,style:t,...n}){return(0,E.jsx)(`div`,{slot:`actions`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-3xs, 4px)`,...t},...n,children:e})}function Ki({children:e,...t}){return(0,E.jsx)(`div`,{...t,children:e})}function qi({color:e,style:t,...n}){return(0,E.jsx)(`span`,{slot:`indicator`,style:{display:`block`,width:`8px`,height:`3rem`,marginInlineEnd:`var(--eds-spacing-horizontal-md, 1rem)`,borderRadius:`2px`,backgroundColor:e??`var(--eds-color-bg-accent-fill-emphasis-default, #007079)`,flexShrink:0,...t},...n})}var Ji=Object.assign(Hi,{Title:Ui,SubTitle:Wi,Actions:Gi,Content:Ki,Indicator:qi});pe(),me();var Yi=d({tagName:ue,elementClass:he,react:S}),Xi=d({tagName:Ee,elementClass:we,react:S,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),Zi=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Qi=`fwc-typography`,$i={h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,h5:`h5`,h6:`h6`,ingress:`p`,body_short:`p`,body_long:`p`,body_short_bold:`p`,body_short_italic:`p`,body_short_link:`p`,body_long_bold:`p`,body_long_italic:`p`,body_long_link:`p`,caption:`span`,overline:`span`,meta:`span`},ea=class extends c{constructor(){super(...arguments),this.variant=`body_short`,this.bold=!1,this.italic=!1,this.noWrap=!1,this.nowrap=!1}static{this.styles=r`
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
  `}resolveTag(){return this.as?this.as:$i[this.variant]??`p`}resolveTone(){let e=this.tone??this.color;if(e)return e;if(this.variant!==`body_short_link`&&this.variant!==`body_long_link`)return`default`}willUpdate(){let e=this.resolveTag(),t=this.lines,n=typeof t==`number`&&Number.isFinite(t)&&t>0,r=e===`span`&&!this.noWrap&&!this.nowrap&&!n;this.toggleAttribute(`data-inline`,r)}render(){let e=this.resolveTag(),t=this.resolveTone(),n=this.lines,r=typeof n==`number`&&Number.isFinite(n)&&n>0,a=r?`--_fwc-lines: ${Math.floor(n)};`:``,o=i`<slot></slot>`;switch(e){case`h1`:return i`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h1>`;case`h2`:return i`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h2>`;case`h3`:return i`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h3>`;case`h4`:return i`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h4>`;case`h5`:return i`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h5>`;case`h6`:return i`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</h6>`;case`span`:return i`<span class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</span>`;case`div`:return i`<div class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</div>`;default:return i`<p class="text" part="text" data-variant=${this.variant} data-tone=${t??``} ?data-clamped=${r} style=${a}>${o}</p>`}}};Zi([a({type:String,reflect:!0})],ea.prototype,`variant`,void 0),Zi([a({type:String,reflect:!0})],ea.prototype,`as`,void 0),Zi([a({type:String,reflect:!0})],ea.prototype,`color`,void 0),Zi([a({type:String,reflect:!0})],ea.prototype,`tone`,void 0),Zi([a({type:Boolean,reflect:!0})],ea.prototype,`bold`,void 0),Zi([a({type:Boolean,reflect:!0})],ea.prototype,`italic`,void 0),Zi([a({type:Number,reflect:!0})],ea.prototype,`lines`,void 0),Zi([a({type:Boolean,reflect:!0,attribute:`no-wrap`})],ea.prototype,`noWrap`,void 0),Zi([a({type:Boolean,reflect:!0})],ea.prototype,`nowrap`,void 0);function ta(){typeof customElements<`u`&&!customElements.get(`fwc-typography`)&&customElements.define(Qi,ea)}ta();var na=d({tagName:Qi,elementClass:ea,react:S}),ra=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>`,ia=[{id:`ctx-1`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`ctx-2`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`ctx-3`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`ctx-4`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`ctx-5`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`},{id:`ctx-6`,title:`Rosebank Development`,subTitle:`PDP International · Aberdeen`,graphic:`list`},{id:`ctx-7`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`}],aa=[{id:`section-context`,title:`Context`,type:`section`,children:[{id:`custom-svg`,title:`custom svg`,subTitle:`foo bar baz`,graphic:ra,graphicType:`inline-svg`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`custom-content`,title:`custom content`,subTitle:`foo bar baz`,graphic:`<div style="background: #eb0037; color: #fff; padding: .35rem; border-radius: 4px; display: inline-flex;">${ra}</div>`,graphicType:`inline-html`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`context-1`,title:`Context 1`,graphic:`list`,meta:`alarm`},{id:`context-2`,title:`Context 2`,graphic:`list`,isDisabled:!0},{id:`context-3`,title:`Context 3`,subTitle:`sub title 3`,graphic:`list`},{id:`context-4`,title:`Context 4`,subTitle:`sub title 4`,graphic:`list`,isError:!0},{id:`context-5`,title:`Context 5`,graphic:`list`}]},{id:`section-favourites`,title:`Favourites`,type:`section`,children:[{id:`fav-1`,title:`Favourite 1`,meta:`check`},{id:`fav-2`,title:`Favourite 2`,meta:`check`},{id:`fav-3`,title:`Favourite 3`,meta:`check`},{id:`fav-4`,title:`Favourite 4`,meta:`check`}]}];function oa(e={}){let{initialResult:t=aa,items:n=ia,closeHandler:r}=e;return{initialResult:t,searchQuery:e=>{let r=e.trim().toLowerCase();if(!r)return t;let i=n.filter(e=>e.title?.toLowerCase().includes(r)||e.subTitle?.toLowerCase().includes(r));return i.length>0?i:[{id:`no-results`,title:`No results found`,subTitle:`No matches for "${e}"`,isDisabled:!0}]},...r?{closeHandler:r}:{}}}oa();var sa=new Map([{slug:`button`,title:`Button & LinkButton`,category:`Form Controls`,description:`Primary, secondary, and danger action triggers plus semantic anchor links styled with EDS v2 step-9 emphasis and outline tokens.`,tags:[`fwc-button`,`fwc-link-button`],webSubpath:`@equinor/fusion-components-web/button`,reactSubpath:`@equinor/fusion-components-react/button`,a2uiComponent:`Button`,api:{props:[{prop:`variant`,attr:`variant`,type:`'contained' | 'outlined' | 'ghost'`,defaultValue:`'contained'`,description:`Visual emphasis variant (also accepts primary/secondary/danger shorthands).`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 semantic palette color.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Control height and horizontal padding.`},{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Compact 24px toolbar density.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional registered EDS icon name.`},{prop:`trailingIcon`,attr:`trailing-icon`,type:`boolean`,defaultValue:`false`,description:`Render icon after label text.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable interaction and apply disabled EDS styling.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, color, originalEvent }`,description:`Dispatched when an enabled button is activated.`}],slots:[{slot:`default`,description:`Button label text (falls back to label property).`},{slot:`icon / trailingIcon`,description:`Custom icon slots on LinkButton.`}]}},{slug:`icon-button`,title:`Icon Button & Toggle`,category:`Form Controls`,description:`Compact icon-only actions and stateful two-icon toggles with full EDS v2 palette colors, 5 sizes, and optional rounded frames.`,tags:[`fwc-icon-button`,`fwc-icon-button-toggle`],webSubpath:`@equinor/fusion-components-web/icon-button`,reactSubpath:`@equinor/fusion-components-react/icon-button`,api:{props:[{prop:`icon`,attr:`icon`,type:`string`,description:`EDS icon name for <fwc-icon-button>.`},{prop:`onIcon / offIcon`,attr:`on-icon / off-icon`,type:`string`,description:`Active and inactive icon names on <fwc-icon-button-toggle>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 step-9 interactive icon color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large'`,defaultValue:`'medium'`,description:`Icon and touch target scale.`},{prop:`rounded`,attr:`rounded`,type:`boolean`,defaultValue:`false`,description:`Render circular surface ring around the icon button.`},{prop:`on`,attr:`on`,type:`boolean`,defaultValue:`false`,description:`Toggle state on <fwc-icon-button-toggle>.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ icon }`,description:`Fired by <fwc-icon-button> on click.`},{event:`change`,reactProp:`onChange`,payload:`{ isOn: boolean }`,description:`Fired by <fwc-icon-button-toggle> when toggled.`}]}},{slug:`selection-controls`,title:`Checkbox, Radio & Switch`,category:`Form Controls`,description:`Accessible EDS v2 binary and mutually exclusive selection primitives with keyboard navigation and indeterminate support.`,tags:[`fwc-checkbox`,`fwc-radio`,`fwc-switch`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/checkbox`,a2uiComponent:`CheckBox`,api:{props:[{prop:`checked`,attr:`checked`,type:`boolean`,defaultValue:`false`,description:`Checked state on Checkbox and Radio.`},{prop:`indeterminate`,attr:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Mixed state indicator on Checkbox.`},{prop:`selected`,attr:`selected`,type:`boolean`,defaultValue:`false`,description:`Active state on Switch.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable user interaction.`},{prop:`name`,attr:`name`,type:`string`,description:`Radio group name for automatic mutual exclusion.`}],events:[{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ checked | selected, value }`,description:`Typed change event dispatched on user toggle.`}]}},{slug:`text-inputs`,title:`Text Input, Area & FormField`,category:`Form Controls`,description:`Single-line text fields, multiline text areas, and accessible formfield wrappers with filled/outlined variants, validation errors, and character counters.`,tags:[`fwc-textinput`,`fwc-textarea`,`fwc-formfield`],webSubpath:`@equinor/fusion-components-web/textinput`,reactSubpath:`@equinor/fusion-components-react/textinput`,a2uiComponent:`TextField`,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label displayed above the control.`},{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Current text value.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Use crisp outlined container instead of filled canvas.`},{prop:`errorMessage`,attr:`error-message`,type:`string`,description:`Validation error message rendered in EDS danger-subtle ink.`},{prop:`charCounter`,attr:`char-counter`,type:`boolean`,defaultValue:`false`,description:`Show live length / maxLength counter.`},{prop:`maxLength`,attr:`max-length`,type:`number`,description:`Maximum permitted character count.`},{prop:`rows`,attr:`rows`,type:`number`,defaultValue:`3`,description:`Visible row height on <fwc-textarea>.`}],events:[{event:`fusion-input`,reactProp:`onFusionInput`,payload:`{ value: string }`,description:`Fired continuously as text changes.`},{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ value: string }`,description:`Fired on commit/blur.`}]}},{slug:`select`,title:`Select & Searchable Dropdown`,category:`Form Controls`,description:`Accessible combobox selection and provider-driven async searchable dropdowns built on @floating-ui/dom.`,tags:[`fwc-select`,`fwc-searchable-dropdown`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/select`,reactSubpath:`@equinor/fusion-components-react/select`,a2uiComponent:`ChoicePicker`,tallStage:!0,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label above the trigger.`},{prop:`value`,attr:`value`,type:`string`,description:`Selected option value or search input text.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Render outlined border variant.`},{prop:`leadingIcon`,attr:`leading-icon`,type:`string`,defaultValue:`'search'`,description:`Leading EDS icon on <fwc-searchable-dropdown>.`},{prop:`multiple`,attr:`multiple`,type:`boolean`,defaultValue:`false`,description:`Enable multi-select in SearchableDropdown.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value, index }`,description:`Fired when a <fwc-select> option is chosen.`},{event:`select`,reactProp:`onSelect`,payload:`{ selected: SearchableDropdownResult }`,description:`Fired when a <fwc-searchable-dropdown> item is chosen.`}]}},{slug:`typography`,title:`Typography`,category:`Display & Feedback`,description:`EDS v2 typography scale covering headings, ingress, body variants, captions, overlines, semantic colors, and line clamping.`,tags:[`fwc-typography`],webSubpath:`@equinor/fusion-components-web/typography`,reactSubpath:`@equinor/fusion-components-react/typography`,a2uiComponent:`Text`,api:{props:[{prop:`variant`,attr:`variant`,type:`'h1'–'h6' | 'ingress' | 'body_short' | 'body_long' | 'caption' | 'overline' | 'meta' | '*_bold' | '*_italic' | '*_link'`,defaultValue:`'body_short'`,description:`EDS v2 typographic preset.`},{prop:`as`,attr:`as`,type:`'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'`,description:`Optional semantic HTML element override.`},{prop:`tone / color`,attr:`tone / color`,type:`'default' | 'strong' | 'subtle' | 'primary' | 'accent' | 'danger' | 'warning' | 'success' | 'disabled'`,defaultValue:`'default'`,description:`EDS v2 semantic ink color.`},{prop:`bold / italic`,attr:`bold / italic`,type:`boolean`,defaultValue:`false`,description:`Force bold weight or italic style.`},{prop:`lines`,attr:`lines`,type:`number`,description:`Clamp text to a maximum number of lines with ellipsis.`},{prop:`noWrap / nowrap`,attr:`no-wrap / nowrap`,type:`boolean`,defaultValue:`false`,description:`Single-line truncation with ellipsis.`}],slots:[{slot:`default`,description:`Text content rendered inside the semantic element.`}]}},{slug:`banner`,title:`Banner`,category:`Display & Feedback`,description:`Accessible status and alert banners with EDS v2 semantic surfaces, default per-tone icons, actions slot, and optional dismiss control.`,tags:[`fwc-banner`],webSubpath:`@equinor/fusion-components-web/banner`,reactSubpath:`@equinor/fusion-components-react/banner`,stretchStage:!0,api:{props:[{prop:`tone / variant`,attr:`tone / variant`,type:`'info' | 'warning' | 'danger' | 'success' | 'neutral'`,defaultValue:`'info'`,description:`Semantic tone controlling surface, border, icon, and ARIA role.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name override (auto-defaults per tone).`},{prop:`message`,attr:`message`,type:`string`,description:`Fallback message text when no default slot content is supplied.`},{prop:`dismissible`,attr:`dismissible`,type:`boolean`,defaultValue:`false`,description:`Render a dismiss icon button.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ tone }`,description:`Fired when the dismiss button is clicked.`}],slots:[{slot:`icon`,description:`Custom leading icon (Banner.Icon in React).`},{slot:`default`,description:`Banner message content (Banner.Message in React).`},{slot:`actions`,description:`Trailing action buttons (Banner.Actions in React).`}]}},{slug:`card`,title:`Card`,category:`Display & Feedback`,description:`Structured EDS v2 surface container with semantic variants, elevation levels, inset padding, interactive keyboard/hover affordance, and header/media/actions slots.`,tags:[`fwc-card`],webSubpath:`@equinor/fusion-components-web/card`,reactSubpath:`@equinor/fusion-components-react/card`,a2uiComponent:`Card`,stretchStage:!0,api:{props:[{prop:`variant`,attr:`variant`,type:`'default' | 'info' | 'warning' | 'danger' | 'success'`,defaultValue:`'default'`,description:`EDS v2 surface and border palette.`},{prop:`elevation`,attr:`elevation`,type:`'none' | 'raised' | 'overlay'`,defaultValue:`'none'`,description:`Surface shadow elevation level.`},{prop:`padding`,attr:`padding`,type:`'none' | 'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Internal inset padding scale.`},{prop:`interactive / clickable`,attr:`interactive / clickable`,type:`boolean`,defaultValue:`false`,description:`Enable hover border highlight, focus ring, and Enter/Space activation.`},{prop:`heading / subheading`,attr:`heading / subheading`,type:`string`,description:`Built-in header title and subtitle when slot="header" is omitted.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, originalEvent }`,description:`Fired when an interactive card is clicked or activated via keyboard.`}],slots:[{slot:`media`,description:`Full-bleed top media region (Card.Media).`},{slot:`header`,description:`Header row (Card.Header / Card.HeaderTitle).`},{slot:`default`,description:`Body content (Card.Content).`},{slot:`actions`,description:`Footer actions row (Card.Actions).`}]}},{slug:`badge-chip`,title:`Badge & Chip`,category:`Display & Feedback`,description:`Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.`,tags:[`fwc-badge`,`fwc-chip`],webSubpath:`@equinor/fusion-components-web/badge`,reactSubpath:`@equinor/fusion-components-react/badge`,a2uiComponent:`Badge`,api:{props:[{prop:`tone`,attr:`tone`,type:`'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic tone for pill-mode <fwc-badge>.`},{prop:`emphasis`,attr:`emphasis`,type:`'subtle' | 'strong'`,defaultValue:`'subtle'`,description:`Muted surface vs solid emphasis pill.`},{prop:`circular`,attr:`circular`,type:`boolean`,defaultValue:`false`,description:`Enable circular overlay mode for anchoring to avatars/icons.`},{prop:`variant`,attr:`variant`,type:`'filled' | 'outlined'`,defaultValue:`'filled'`,description:`Surface variant on <fwc-chip>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 color palette on Chip and circular Badge.`},{prop:`removable`,attr:`removable`,type:`boolean`,defaultValue:`false`,description:`Show close button on <fwc-chip>.`}],events:[{event:`fusion-remove`,reactProp:`onFusionRemove`,payload:`{ value: string }`,description:`Fired when a removable chip close button is clicked.`}]}},{slug:`avatar`,title:`Avatar & Picture`,category:`Display & Feedback`,description:`Identity avatars with initials, photos, borders, and corner badge slots alongside responsive picture frames.`,tags:[`fwc-avatar`,`fwc-picture`],webSubpath:`@equinor/fusion-components-web/avatar`,reactSubpath:`@equinor/fusion-components-react/avatar`,api:{props:[{prop:`value`,attr:`value`,type:`string`,description:`Initials or character shown when no image src is provided.`},{prop:`src`,attr:`src`,type:`string`,description:`Image URL for Avatar or Picture.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`Solid fill or ring border color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Avatar diameter scale.`},{prop:`border`,attr:`border`,type:`boolean`,defaultValue:`false`,description:`Render colored ring border around canvas interior.`}],slots:[{slot:`badge`,description:`Anchor a circular <fwc-badge slot="badge"> around the avatar perimeter.`}]}},{slug:`progress`,title:`Progress & Skeleton`,category:`Display & Feedback`,description:`Circular, pulsing dots, and Equinor star progress indicators plus animated skeleton loading placeholders.`,tags:[`fwc-circular-progress`,`fwc-dots-progress`,`fwc-star-progress`,`fwc-skeleton`],webSubpath:`@equinor/fusion-components-web/progress-indicator`,reactSubpath:`@equinor/fusion-components-react/progress-indicator`,api:{props:[{prop:`color`,attr:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 step-9 indicator color (Star defaults to Equinor Energy Red).`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large' | number`,defaultValue:`'medium'`,description:`Named scale or pixel size on StarProgress.`},{prop:`variant`,attr:`variant`,type:`'text' | 'circle' | 'rectangle' | 'square'`,description:`Geometry shape on <fwc-skeleton>.`},{prop:`inactive`,attr:`inactive`,type:`boolean`,defaultValue:`false`,description:`Pause shimmer animation on <fwc-skeleton>.`}],tokens:[{token:`--fwc-skeleton-fill-color`,defaultValue:`var(--eds-color-bg-disabled)`,description:`Custom skeleton fill background.`},{token:`--fwc-star-progress-color`,defaultValue:`#ff1243`,description:`Override Equinor Energy Red star fill.`}]}},{slug:`utilities`,title:`Divider, Ripple & Intersection`,category:`Display & Feedback`,description:`Horizontal and vertical dividers, lightweight CSS interaction ripples, and viewport intersection observers.`,tags:[`fwc-divider`,`fwc-ripple`,`fwc-intersection`],webSubpath:`@equinor/fusion-components-web/divider`,reactSubpath:`@equinor/fusion-components-react/divider`,a2uiComponent:`Divider`,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Divider axis.`},{prop:`spacing`,attr:`spacing`,type:`'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Margin around the divider rule.`},{prop:`variant`,attr:`variant`,type:`'full' | 'list' | 'inset'`,defaultValue:`'full'`,description:`Inset rule style.`},{prop:`primary`,attr:`primary`,type:`boolean`,defaultValue:`false`,description:`Accent tint on <fwc-ripple>.`}]}},{slug:`list`,title:`List & List Items`,category:`Overlays & Lists`,description:`Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.`,tags:[`fwc-list`,`fwc-list-item`,`fwc-check-list-item`,`fwc-radio-list-item`],webSubpath:`@equinor/fusion-components-web/list`,reactSubpath:`@equinor/fusion-components-react/list`,stretchStage:!0,api:{props:[{prop:`activatable`,attr:`activatable`,type:`boolean`,defaultValue:`false`,description:`Highlight active selected row.`},{prop:`multi`,attr:`multi`,type:`boolean`,defaultValue:`false`,description:`Allow selecting multiple rows simultaneously.`},{prop:`twoline`,attr:`twoline`,type:`boolean`,defaultValue:`false`,description:`Enable secondary text line slot on list items.`},{prop:`hasMeta`,attr:`has-meta`,type:`boolean`,defaultValue:`false`,description:`Render trailing metadata slot.`}],events:[{event:`selected`,reactProp:`onSelected`,payload:`{ index, diff }`,description:`Fired when list selection updates.`}],slots:[{slot:`graphic`,description:`Leading icon or avatar.`},{slot:`secondary`,description:`Second line text when twoline is enabled.`},{slot:`meta`,description:`Trailing metadata or icon when has-meta is enabled.`}]}},{slug:`overlays`,title:`Popover & Menu`,category:`Overlays & Lists`,description:`Floating UI anchored popovers and dropdown menus with automatic flip/shift collision handling and zero Popper.js.`,tags:[`fwc-popover`,`fwc-menu`],webSubpath:`@equinor/fusion-components-web/popover`,reactSubpath:`@equinor/fusion-components-react/popover`,tallStage:!0,api:{props:[{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right' | 'bottom-start'`,defaultValue:`'bottom'`,description:`Floating UI anchor placement.`},{prop:`show`,attr:`show`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-popover>.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-menu>.`},{prop:`fullwidth`,attr:`fullwidth`,type:`boolean`,defaultValue:`false`,description:`Stretch menu surface width to match container.`}],slots:[{slot:`default`,description:`Trigger element on <fwc-popover>; list items on <fwc-menu>.`},{slot:`popover`,description:`Floating popover content (hidden cleanly until opened).`}]}},{slug:`dialog`,title:`Dialog`,category:`Overlays & Lists`,description:`Native HTML <dialog> modal with comfortable responsive sizing (sm/md/lg/full), Escape & backdrop dismissal, EDS v2 Light/Dark tokens, and compound React helpers.`,tags:[`fwc-dialog`],webSubpath:`@equinor/fusion-components-web/dialog`,reactSubpath:`@equinor/fusion-components-react/dialog`,api:{props:[{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controls whether the modal dialog is open.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,defaultValue:`'md'`,description:`Responsive width preset (sm: 420px, md: 560px, lg: 780px, full: calc(100vw - 3rem)).`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via backdrop click and Escape key.`},{prop:`closable / showClose`,attr:`closable / show-close`,type:`boolean`,defaultValue:`true`,description:`Renders the built-in top-right close icon button.`},{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`undefined`,description:`Heading text shown when slot="header" is not provided.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted whenever the dialog closes.`},{event:`cancel`,reactProp:`onCancel`,payload:`void`,description:`Cancelable event dispatched before Escape dismissal.`}],slots:[{slot:`header`,description:`Custom header content (or Dialog.Header / Dialog.Title).`},{slot:`(default)`,description:`Scrollable main dialog body content.`},{slot:`actions`,description:`Right-aligned footer action buttons (Dialog.Actions).`}],tokens:[{token:`--fwc-dialog-width`,defaultValue:`min(560px, calc(100vw - 2rem))`,description:`Override dialog panel width.`},{token:`--fwc-dialog-max-width`,defaultValue:`calc(100vw - 2rem)`,description:`Maximum dialog panel width.`},{token:`--fwc-dialog-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Native ::backdrop scrim color.`}]}},{slug:`side-sheet`,title:`SideSheet`,category:`Overlays & Lists`,description:`Slide-over right-anchored panel ported from @equinor/fusion-react-side-sheet with native Pointer Events drag resizing, fullscreen toggle, portal header offset, and full EDS v2 Light/Dark support.`,tags:[`fwc-side-sheet`],webSubpath:`@equinor/fusion-components-web/side-sheet`,reactSubpath:`@equinor/fusion-components-react/side-sheet`,api:{props:[{prop:`open / isOpen`,attr:`open / is-open`,type:`boolean`,defaultValue:`false`,description:`Controls visibility of the side sheet.`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via scrim click and Escape key.`},{prop:`modal`,attr:`modal`,type:`boolean`,defaultValue:`true`,description:`Renders backdrop scrim behind the side sheet when true.`},{prop:`minWidth`,attr:`min-width`,type:`number`,defaultValue:`480`,description:`Minimum panel width in pixels.`},{prop:`width / maxWidth`,attr:`width / max-width`,type:`number`,defaultValue:`minWidth / viewport`,description:`Optional initial width and upper resize bound in pixels.`},{prop:`enableFullscreen`,attr:`enable-fullscreen`,type:`boolean`,defaultValue:`false`,description:`Shows the built-in fullscreen toggle button in the header.`},{prop:`animated (React: animate)`,attr:`animate`,type:`boolean`,defaultValue:`true`,description:`Enables slide-in and scrim fade animations.`},{prop:`heading / subHeading / indicatorColor`,attr:`heading / sub-heading / indicator-color`,type:`string`,defaultValue:`undefined`,description:`Convenience header title, subtitle, and indicator accent bar color.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted when the side sheet closes.`},{event:`resize / fusion-resize`,reactProp:`onResize / onFusionResize`,payload:`{ width: number }`,description:`Emitted when left-edge pointer or keyboard resizing completes.`}],slots:[{slot:`indicator`,description:`Vertical colored accent bar (SideSheet.Indicator).`},{slot:`title`,description:`Header title (SideSheet.Title).`},{slot:`subtitle`,description:`Header subtitle (SideSheet.SubTitle).`},{slot:`actions`,description:`Header actions left of fullscreen/close (SideSheet.Actions).`},{slot:`(default)`,description:`Scrollable content body (SideSheet.Content).`}],tokens:[{token:`--fwc-side-sheet-top`,defaultValue:`var(--header-height, 0px)`,description:`Top offset below a Fusion Portal header.`},{token:`--fwc-side-sheet-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Backdrop scrim color in modal mode.`}]}},{slug:`context-selector`,title:`ContextSelector`,category:`Fusion Domain`,description:`Fusion context picker combining a compact selected-context preview trigger, clear action (ctx-selector-clear), and async searchable dropdown styled with EDS v2 Light/Dark tokens.`,tags:[`fwc-context-selector`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/context-selector`,reactSubpath:`@equinor/fusion-components-react/context-selector`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`previewItem`,attr:`(property)`,type:`ContextResultItem | undefined`,description:`Currently active context item displayed in the preview trigger.`},{prop:`resolver`,attr:`(property)`,type:`ContextResolver | undefined`,description:`Async/sync resolver (alternatively supplied via ancestor ContextProvider / <fwc-searchable-dropdown-provider>).`},{prop:`placeholder`,attr:`placeholder`,type:`string`,defaultValue:`'Search context...'`,description:`Placeholder text displayed in the search input when open.`},{prop:`variant`,attr:`variant`,type:`'header' | 'page' | 'page-outlined' | 'page-dense'`,defaultValue:`'header'`,description:`Visual style forwarded to the inner <fwc-searchable-dropdown>.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables opening and clearing the context selector.`}],events:[{event:`select`,reactProp:`onSelect`,payload:`{ selected: ContextResult }`,description:`Dispatched when a user selects a context item from the dropdown.`},{event:`ctx-selector-clear`,reactProp:`onClearContext`,payload:`{ date?: number }`,description:`Dispatched when the active context is cleared via the clear button or clear().`},{event:`dropdownClosed`,reactProp:`onDropdownClosed`,payload:`{ date: number }`,description:`Dispatched when the inner searchable dropdown closes.`}]}},{slug:`filter`,title:`Filter`,category:`Fusion Domain`,description:`Modernized multi-facet React filter suite (FilterProvider, FilterPanel, CheckboxFilter, SearchFilter, SelectionChips, ClearFilterButton, and hooks) built on Fusion Web Components and EDS v2 tokens.`,tags:[`fwc-textinput`,`fwc-checkbox`,`fwc-chip`,`fwc-button`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/filter`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`data`,attr:`(FilterProvider)`,type:`TData[]`,description:`Source dataset managed by FilterProvider.`},{prop:`initialSelection`,attr:`(FilterProvider)`,type:`Partial<Record<string, unknown>>`,description:`Optional initial active selections keyed by filterKey.`},{prop:`showBar / showFilters / showSelection / showSelector`,attr:`(FilterPanel)`,type:`boolean`,defaultValue:`true / true / true / false`,description:`Controls visibility of the toolbar, facet panel, active selection chips, and facet visibility popover.`},{prop:`filterKey / title / selector / enableAll`,attr:`(CheckboxFilter)`,type:`string / string / keyof TData | fn / boolean`,description:`Configures a multi-select facet group with cross-filtered counts and optional Select all checkbox.`}],events:[{event:`useFilterData({ exclude })`,reactProp:`Hook`,payload:`TData[]`,description:`Returns the live filtered dataset (optionally excluding specified facets).`},{event:`useClearFilter()`,reactProp:`Hook`,payload:`{ clear, hasChanges, changed }`,description:`Clears all active selections and reports active filter state.`}]}},{slug:`layout-page`,title:`Layout & Page`,category:`Fusion Domain`,description:`Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.`,tags:[`fwc-layout`,`fwc-page`,`fwc-page-header`],webSubpath:`@equinor/fusion-components-web/layout`,reactSubpath:`@equinor/fusion-components-react/layout`,stretchStage:!0,api:{props:[{prop:`sidebar`,attr:`sidebar`,type:`boolean`,defaultValue:`false`,description:`Show the left sidebar column on <fwc-layout>.`},{prop:`title`,attr:`title`,type:`string`,description:`Primary page title on <fwc-page-header>.`},{prop:`subtitle`,attr:`subtitle`,type:`string`,description:`Secondary description on <fwc-page-header>.`}],slots:[{slot:`sidebar / content`,description:`Named layout regions on <fwc-layout>.`},{slot:`header / main / footer`,description:`Named page regions on <fwc-page>.`}]}},{slug:`dates`,title:`Date & DateRange`,category:`Fusion Domain`,description:`Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.`,tags:[`fwc-datetime`,`fwc-daterange`],webSubpath:`@equinor/fusion-components-web/date`,reactSubpath:`@equinor/fusion-components-react/date`,api:{props:[{prop:`date`,attr:`date`,type:`string | Date`,description:`ISO timestamp or Date rendered by <fwc-datetime>.`},{prop:`from / to`,attr:`from / to`,type:`string | Date`,description:`Start and end timestamps for <fwc-daterange>.`},{prop:`variant`,attr:`variant`,type:`'default' | 'distance' | 'relative'`,defaultValue:`'default'`,description:`Range formatting mode.`},{prop:`format`,attr:`format`,type:`string`,description:`Custom display format pattern.`}]}}].map(e=>[e.slug,e])),ca=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#206f77"/><stop offset="100%" stop-color="#243746"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="380" cy="70" r="32" fill="#ff1243" opacity="0.9"/><path d="M0 190 Q120 135 240 175 T480 155 L480 240 L0 240 Z" fill="#12212c" opacity="0.75"/></svg>`),la=[{id:`johan-sverdrup`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`troll-elec`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`dogger-bank`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`northern-lights`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`snohvit-future`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`},{id:`fusion-core`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`}];function ua(){return{initialResult:[{id:`sec-recent`,title:`Equinor Assets & Projects`,type:`section`,children:la}],searchQuery:async e=>{let t=e.trim().toLowerCase();return t?la.filter(e=>e.title?.toLowerCase().includes(t)||e.subTitle?.toLowerCase().includes(t)):la}}}var da=[{id:`js-p2`,name:`Johan Sverdrup Phase 2`,status:`Active`,discipline:`Subsea`,location:`Stavanger`},{id:`troll-a`,name:`Troll A Electrification`,status:`Active`,discipline:`Operations`,location:`Bergen`},{id:`hywind`,name:`Hywind Tampen Floating Wind`,status:`Active`,discipline:`Renewables`,location:`Bergen`},{id:`dogger`,name:`Dogger Bank Wind Farm`,status:`Planned`,discipline:`Renewables`,location:`UK`},{id:`nl-ccs`,name:`Northern Lights CO2 Terminal`,status:`Active`,discipline:`Low Carbon`,location:`Oslo`},{id:`snohvit`,name:`Snøhvit Future Compression`,status:`Maintenance`,discipline:`Operations`,location:`Hammerfest`},{id:`rosebank`,name:`Rosebank Subsea Tieback`,status:`Planned`,discipline:`Subsea`,location:`UK`},{id:`krafla`,name:`Krafla Unmanned Platform`,status:`Maintenance`,discipline:`Subsea`,location:`Stavanger`}],fa={Active:`success`,Planned:`info`,Maintenance:`warning`};function pa(){let e=Pr();return(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,E.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,fontSize:`0.8125rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-secondary))`},children:[(0,E.jsxs)(`strong`,{"data-testid":`filter-result-count`,children:[`Showing `,e.length,` of `,da.length,` assets`]}),(0,E.jsx)(`span`,{children:`Live multi-facet filtering`})]}),(0,E.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(230px, 1fr))`,gap:`8px`},children:[e.map(e=>(0,E.jsxs)(`div`,{"data-testid":`filter-row-${e.id}`,style:{padding:`10px 12px`,borderRadius:`6px`,border:`1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`,display:`flex`,flexDirection:`column`,gap:`4px`},children:[(0,E.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`8px`},children:[(0,E.jsx)(`strong`,{style:{fontSize:`0.84375rem`},children:e.name}),(0,E.jsx)(se,{tone:fa[e.status],emphasis:`subtle`,size:`sm`,children:e.status})]}),(0,E.jsxs)(`div`,{style:{fontSize:`0.75rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:[e.discipline,` · `,e.location]})]},e.id)),e.length===0&&(0,E.jsx)(`div`,{style:{gridColumn:`1 / -1`,padding:`16px`,textAlign:`center`,fontSize:`0.84375rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:`No Equinor assets match the current filters.`})]})]})}function Q({label:e,checked:t,onChange:n}){return(0,E.jsxs)(`div`,{className:`doc-knob doc-knob--row`,children:[(0,E.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,E.jsx)(`button`,{type:`button`,role:`switch`,className:`doc-toggle`,"aria-label":e,"aria-checked":t,onClick:()=>n(!t)})]})}function $({label:e,value:t,options:n,onChange:r}){return(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,E.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":e,children:n.map(e=>(0,E.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":t===e,onClick:()=>r(e),children:e},e))})]})}function ma({slug:e}){let t=sa.get(e),[n,r]=(0,S.useState)(`grid`),[i,a]=(0,S.useState)(`inherit`),[o,s]=(0,S.useState)(`props`),[c,l]=(0,S.useState)(``),[u,d]=(0,S.useState)(!1),[f,ce]=(0,S.useState)([]),[le,ue]=(0,S.useState)(``),[de,fe]=(0,S.useState)(``),[pe,me]=(0,S.useState)(``),[he,ge]=(0,S.useState)(``),[_e,ve]=(0,S.useState)(``),[ye,be]=(0,S.useState)(``),[xe,Se]=(0,S.useState)(``),[Ce,we]=(0,S.useState)(`Deploy release`),[h,Te]=(0,S.useState)(`contained`),[g,Ee]=(0,S.useState)(`primary`),[De,_]=(0,S.useState)(`md`),[Oe,ke]=(0,S.useState)(!1),[Ae,je]=(0,S.useState)(!1),[Me,Ne]=(0,S.useState)(!0),[Pe,Fe]=(0,S.useState)(!1),[Ie,Le]=(0,S.useState)(`primary`),[v,Re]=(0,S.useState)(`medium`),[ze,Be]=(0,S.useState)(!1),[Ve,He]=(0,S.useState)(!1),[y,Ue]=(0,S.useState)(!0),[We,b]=(0,S.useState)(!0),[Ze,x]=(0,S.useState)(!1),[Qe,C]=(0,S.useState)(!0),[et,tt]=(0,S.useState)(`north`),[w,T]=(0,S.useState)(!1),[nt,rt]=(0,S.useState)(`Facility name`),[it,at]=(0,S.useState)(`Johan Sverdrup`),[D,st]=(0,S.useState)(!1),[ct,lt]=(0,S.useState)(!1),[O,ut]=(0,S.useState)(!0),[dt,ft]=(0,S.useState)(`EDS v2 tokenized field with live counter.`),[pt,mt]=(0,S.useState)(3),[ht,_t]=(0,S.useState)(!1),[vt,yt]=(0,S.useState)(!1),[bt,xt]=(0,S.useState)(`search`),St=(0,S.useMemo)(()=>oa(),[]),[Ct,wt]=(0,S.useState)(`h3`),[Tt,k]=(0,S.useState)(`default`),[Et,A]=(0,S.useState)(!1),[Dt,Ot]=(0,S.useState)(!1),[kt,At]=(0,S.useState)(!1),[j,jt]=(0,S.useState)(`Johan Sverdrup Phase 2 Operations`),[M,Mt]=(0,S.useState)(`info`),[Lt,Rt]=(0,S.useState)(!0),[zt,Bt]=(0,S.useState)(`Telemetry pipeline synced 14 assets with zero warnings.`),[Vt,N]=(0,S.useState)(`default`),[P,Ht]=(0,S.useState)(`raised`),[Ut,Wt]=(0,S.useState)(`md`),[Gt,Kt]=(0,S.useState)(!0),[qt,Jt]=(0,S.useState)(`Johan Sverdrup`),[Yt,Xt]=(0,S.useState)(`North Sea · Production Active`),[Zt,Qt]=(0,S.useState)(`success`),[$t,en]=(0,S.useState)(`subtle`),[tn,nn]=(0,S.useState)(`md`),[rn,an]=(0,S.useState)(`Operational`),[on,sn]=(0,S.useState)(`filled`),[cn,ln]=(0,S.useState)(`primary`),[un,dn]=(0,S.useState)(`medium`),[fn,F]=(0,S.useState)(!0),[pn,mn]=(0,S.useState)(`OR`),[hn,I]=(0,S.useState)(`primary`),[gn,L]=(0,S.useState)(`medium`),[_n,vn]=(0,S.useState)(!1),[yn,bn]=(0,S.useState)(!0),[R,xn]=(0,S.useState)(`primary`),[Sn,Cn]=(0,S.useState)(`medium`),[wn,Tn]=(0,S.useState)(!1),[z,En]=(0,S.useState)(`horizontal`),[Dn,On]=(0,S.useState)(`medium`),[kn,An]=(0,S.useState)(!1),[jn,Mn]=(0,S.useState)(!0),[Nn,Pn]=(0,S.useState)(!1),[Fn,In]=(0,S.useState)(`bottom-start`),[Ln,Rn]=(0,S.useState)(!1),[zn,Bn]=(0,S.useState)(null),[Vn,Hn]=(0,S.useState)(!1),[Un,Wn]=(0,S.useState)(`md`),[Gn,Kn]=(0,S.useState)(!0),[qn,Jn]=(0,S.useState)(!0),[Yn,Xn]=(0,S.useState)(!1),[Zn,Qn]=(0,S.useState)(!0),[$n,er]=(0,S.useState)(!0),[tr,nr]=(0,S.useState)(!0),[rr,ir]=(0,S.useState)(!0),[ar,or]=(0,S.useState)(480),[sr,B]=(0,S.useState)(`#007079`),[cr,lr]=(0,S.useState)(null),ur=(0,S.useMemo)(()=>ua(),[]),[dr,fr]=(0,S.useState)(`header`),[pr,mr]=(0,S.useState)(`Search Equinor assets & projects...`),[V,hr]=(0,S.useState)(!1),[H,vr]=(0,S.useState)(la[0]),[yr,U]=(0,S.useState)(!0),[br,xr]=(0,S.useState)(!0),[Sr,Cr]=(0,S.useState)(!0),[wr,Tr]=(0,S.useState)(!0),[Er,kr]=(0,S.useState)(!0),[Ar,jr]=(0,S.useState)(!0),[Mr,W]=(0,S.useState)(`datetime`),G=(0,S.useCallback)((e,t)=>{let n=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),r=t===void 0?void 0:JSON.stringify(t);ce(t=>[{id:Date.now()+Math.random(),time:n,name:e,detail:r},...t].slice(0,20))},[]),Pr=()=>{ue(``),fe(``),me(``),ge(``),ve(``),be(``),Se(``)},Fr=()=>{we(`Deploy release`),Te(`contained`),Ee(`primary`),_(`md`),ke(!1),je(!1),Ne(!0),Fe(!1),Le(`primary`),Re(`medium`),Be(!1),He(!1),Ue(!0),b(!0),x(!1),C(!0),tt(`north`),T(!1),st(!1),lt(!1),ut(!0),_t(!1),yt(!1),wt(`h3`),k(`default`),A(!1),Ot(!1),At(!1),jt(`Johan Sverdrup Phase 2 Operations`),Mt(`info`),Rt(!0),Bt(`Telemetry pipeline synced 14 assets with zero warnings.`),N(`default`),Ht(`raised`),Wt(`md`),Kt(!0),Jt(`Johan Sverdrup`),Xt(`North Sea · Production Active`),Qt(`success`),en(`subtle`),nn(`md`),sn(`filled`),ln(`primary`),dn(`medium`),F(!0),I(`primary`),L(`medium`),vn(!1),bn(!0),xn(`primary`),Cn(`medium`),Tn(!1),En(`horizontal`),On(`medium`),An(!1),Mn(!0),Pn(!1),In(`bottom-start`),Rn(!1),jr(!0),W(`datetime`)},Ir=()=>{l(``),r(`grid`),a(`inherit`),Pr(),Fr(),typeof window<`u`&&window.location.search&&window.history.replaceState(null,``,window.location.pathname)},[Lr,Rr]=(0,S.useState)(!1);(0,S.useEffect)(()=>{if(typeof window>`u`)return;let t=new URLSearchParams(window.location.search),n=t.get(`theme`);(n===`light`||n===`dark`||n===`inherit`)&&a(n);let i=t.get(`bg`);if((i===`surface`||i===`canvas`||i===`grid`)&&r(i),e===`button`){let e=t.get(`variant`);(e===`contained`||e===`outlined`||e===`ghost`)&&Te(e);let n=t.get(`color`);(n===`primary`||n===`secondary`||n===`danger`)&&Ee(n);let r=t.get(`size`);(r===`sm`||r===`md`||r===`lg`)&&_(r),t.get(`dense`)===`1`&&ke(!0),t.get(`disabled`)===`1`&&je(!0)}else if(e===`icon-button`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&Le(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Re(n),t.get(`rounded`)===`1`&&Be(!0),t.get(`disabled`)===`1`&&He(!0),t.get(`toggle`)===`0`&&Ue(!1)}else if(e===`selection-controls`)t.get(`checked`)===`0`&&b(!1),t.get(`indeterminate`)===`1`&&x(!0),t.get(`switch`)===`0`&&C(!1),t.get(`disabled`)===`1`&&T(!0);else if(e===`text-inputs`)t.get(`outlined`)===`1`&&st(!0),t.get(`error`)===`1`&&lt(!0);else if(e===`select`)t.get(`outlined`)===`1`&&_t(!0),t.get(`disabled`)===`1`&&yt(!0);else if(e===`badge-chip`){let e=t.get(`tone`);(e===`neutral`||e===`accent`||e===`info`||e===`success`||e===`warning`||e===`danger`)&&Qt(e);let n=t.get(`emphasis`);(n===`subtle`||n===`strong`)&&en(n);let r=t.get(`chipVariant`);(r===`filled`||r===`outlined`)&&sn(r)}else if(e===`avatar`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&I(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`)&&L(n),t.get(`border`)===`1`&&vn(!0),t.get(`badge`)===`0`&&bn(!1)}else if(e===`progress`){let e=t.get(`color`);(e===`primary`||e===`neutral`||e===`success`||e===`warning`||e===`danger`)&&xn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Cn(n),t.get(`inactive`)===`1`&&Tn(!0)}else if(e===`overlays`){let e=t.get(`placement`);(e===`top`||e===`bottom`||e===`left`||e===`right`||e===`bottom-start`||e===`bottom-end`||e===`top-start`||e===`top-end`)&&In(e),t.get(`popover`)===`1`&&Pn(!0),t.get(`menu`)===`1`&&Rn(!0)}else if(e===`dates`){let e=t.get(`range`);(e===`datetime`||e===`distance`||e===`relative`)&&W(e)}Rr(!0)},[e]),(0,S.useEffect)(()=>{if(!Lr||typeof window>`u`)return;let t=new URLSearchParams;i!==`inherit`&&t.set(`theme`,i),n!==`grid`&&t.set(`bg`,n),e===`button`?(h!==`contained`&&t.set(`variant`,h),g!==`primary`&&t.set(`color`,g),De!==`md`&&t.set(`size`,De),Oe&&t.set(`dense`,`1`),Ae&&t.set(`disabled`,`1`)):e===`icon-button`?(Ie!==`primary`&&t.set(`color`,Ie),v!==`medium`&&t.set(`size`,v),ze&&t.set(`rounded`,`1`),Ve&&t.set(`disabled`,`1`),y||t.set(`toggle`,`0`)):e===`selection-controls`?(We||t.set(`checked`,`0`),Ze&&t.set(`indeterminate`,`1`),Qe||t.set(`switch`,`0`),w&&t.set(`disabled`,`1`)):e===`text-inputs`?(D&&t.set(`outlined`,`1`),ct&&t.set(`error`,`1`)):e===`select`?(ht&&t.set(`outlined`,`1`),vt&&t.set(`disabled`,`1`)):e===`badge-chip`?(Zt!==`success`&&t.set(`tone`,Zt),$t!==`subtle`&&t.set(`emphasis`,$t),on!==`filled`&&t.set(`chipVariant`,on)):e===`avatar`?(hn!==`primary`&&t.set(`color`,hn),gn!==`medium`&&t.set(`size`,gn),_n&&t.set(`border`,`1`),yn||t.set(`badge`,`0`)):e===`progress`?(R!==`primary`&&t.set(`color`,R),Sn!==`medium`&&t.set(`size`,Sn),wn&&t.set(`inactive`,`1`)):e===`overlays`?(Fn!==`bottom-start`&&t.set(`placement`,Fn),Nn&&t.set(`popover`,`1`),Ln&&t.set(`menu`,`1`)):e===`dates`&&Mr!==`datetime`&&t.set(`range`,Mr);let r=t.toString(),a=r?`${window.location.pathname}?${r}`:window.location.pathname;a!==`${window.location.pathname}${window.location.search}`&&window.history.replaceState(null,``,a)},[Lr,e,i,n,h,g,De,Oe,Ae,Ie,v,ze,Ve,y,We,Ze,Qe,w,D,ct,ht,vt,Zt,$t,on,hn,gn,_n,yn,R,Sn,wn,Fn,Nn,Ln,Mr]);let zr=(()=>{switch(e){case`button`:return[{id:`primary`,label:`Primary CTA`,apply:()=>{Te(`contained`),Ee(`primary`),_(`md`),ke(!1),je(!1),Ne(!0)}},{id:`danger`,label:`Danger + Icon`,apply:()=>{Te(`contained`),Ee(`danger`),_(`md`),ke(!1),je(!1),Ne(!0)}},{id:`outlined`,label:`Outlined Secondary`,apply:()=>{Te(`outlined`),Ee(`secondary`),ke(!1),je(!1)}},{id:`dense`,label:`Dense Toolbar`,apply:()=>{Te(`ghost`),Ee(`primary`),_(`sm`),ke(!0),je(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>{Te(`contained`),je(!0)}}];case`icon-button`:return[{id:`primary`,label:`Primary Action`,apply:()=>{Le(`primary`),Re(`medium`),Be(!1),He(!1),Ue(!0)}},{id:`danger-round`,label:`Danger Rounded`,apply:()=>{Le(`danger`),Be(!0),He(!1)}},{id:`toggle-off`,label:`Toggle Off`,apply:()=>{Ue(!1),He(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>He(!0)}];case`selection-controls`:return[{id:`active`,label:`All Active`,apply:()=>{b(!0),x(!1),C(!0),T(!1)}},{id:`indeterminate`,label:`Indeterminate`,apply:()=>{x(!0),T(!1)}},{id:`disabled`,label:`Disabled Group`,apply:()=>T(!0)}];case`text-inputs`:return[{id:`filled`,label:`Default Filled`,apply:()=>{st(!1),lt(!1),ut(!0)}},{id:`outlined`,label:`Outlined + Counter`,apply:()=>{st(!0),lt(!1),ut(!0)}},{id:`error`,label:`Error State`,apply:()=>{lt(!0)}}];case`select`:return[{id:`std`,label:`Standard`,apply:()=>{_t(!1),yt(!1),xt(`search`)}},{id:`outlined`,label:`Outlined + List Icon`,apply:()=>{_t(!0),yt(!1),xt(`list`)}},{id:`disabled`,label:`Disabled`,apply:()=>yt(!0)}];case`typography`:return[{id:`heading`,label:`Section Heading`,apply:()=>{wt(`h3`),k(`default`),A(!1),Ot(!1),At(!1)}},{id:`accent-overline`,label:`Accent Overline`,apply:()=>{wt(`overline`),k(`accent`),A(!1),Ot(!1),At(!1)}},{id:`danger-caption`,label:`Danger Caption`,apply:()=>{wt(`caption`),k(`danger`),A(!1),Ot(!1),At(!1)}}];case`banner`:return[{id:`info`,label:`Info Notice`,apply:()=>{Mt(`info`),Rt(!0)}},{id:`warning`,label:`Warning Alert`,apply:()=>{Mt(`warning`),Rt(!0)}},{id:`danger`,label:`Danger Alert`,apply:()=>{Mt(`danger`),Rt(!0)}},{id:`success`,label:`Success Confirmation`,apply:()=>{Mt(`success`),Rt(!1)}}];case`card`:return[{id:`raised`,label:`Raised Interactive`,apply:()=>{N(`default`),Ht(`raised`),Wt(`md`),Kt(!0)}},{id:`info`,label:`Info Surface`,apply:()=>{N(`info`),Ht(`none`),Wt(`md`),Kt(!1)}},{id:`overlay`,label:`Overlay Large`,apply:()=>{N(`default`),Ht(`overlay`),Wt(`lg`),Kt(!0)}}];case`badge-chip`:return[{id:`operational`,label:`Operational`,apply:()=>{Qt(`success`),en(`subtle`),an(`Operational`),sn(`filled`),ln(`primary`)}},{id:`warning`,label:`Warning Strong`,apply:()=>{Qt(`warning`),en(`strong`),an(`Degraded`),sn(`filled`),ln(`warning`)}},{id:`danger`,label:`Danger Alert`,apply:()=>{Qt(`danger`),en(`strong`),an(`Incident`),sn(`outlined`),ln(`danger`)}}];case`avatar`:return[{id:`badge`,label:`With Status Badge`,apply:()=>{I(`primary`),L(`medium`),vn(!1),bn(!0)}},{id:`bordered`,label:`Bordered Large`,apply:()=>{I(`primary`),L(`large`),vn(!0),bn(!0)}},{id:`danger`,label:`Danger Accent`,apply:()=>{I(`danger`),vn(!1)}}];case`progress`:return[{id:`primary`,label:`Primary Loaders`,apply:()=>{xn(`primary`),Cn(`medium`),Tn(!1)}},{id:`large`,label:`Large Scale`,apply:()=>{xn(`primary`),Cn(`large`),Tn(!1)}},{id:`paused`,label:`Paused Skeletons`,apply:()=>Tn(!0)}];case`overlays`:return[{id:`pop-bottom`,label:`Open Popover (Bottom)`,apply:()=>{In(`bottom-start`),Pn(!0),Rn(!1)}},{id:`pop-top`,label:`Popover (Top)`,apply:()=>{In(`top`),Pn(!0),Rn(!1)}},{id:`menu`,label:`Open Menu`,apply:()=>{Pn(!1),Rn(!0)}}];case`dialog`:return[{id:`dlg-md`,label:`Medium (560px)`,apply:()=>{Wn(`md`),Kn(!0),Jn(!0),Hn(!0)}},{id:`dlg-lg`,label:`Large Form (780px)`,apply:()=>{Wn(`lg`),Kn(!0),Jn(!0),Hn(!0)}},{id:`dlg-blocking`,label:`Non-dismissible`,apply:()=>{Wn(`sm`),Kn(!1),Jn(!1),Hn(!0)}}];case`side-sheet`:return[{id:`ss-default`,label:`Default (480px + Fullscreen)`,apply:()=>{or(480),er(!0),Qn(!0),nr(!0),B(`#007079`),Xn(!0)}},{id:`ss-wide`,label:`Wide Inspector (640px)`,apply:()=>{or(640),er(!0),nr(!0),B(`#243746`),Xn(!0)}},{id:`ss-nonblocking`,label:`Non-blocking Docked`,apply:()=>{or(420),er(!1),Qn(!0),B(`#eb0000`),Xn(!0)}}];case`dates`:return[{id:`dt`,label:`DateTime`,apply:()=>W(`datetime`)},{id:`dist`,label:`Distance`,apply:()=>W(`distance`)},{id:`rel`,label:`Relative`,apply:()=>W(`relative`)}];default:return[]}})(),K={};le&&(K[`--eds-color-bg-accent-fill-emphasis-default`]=le),de&&(K[`--eds-spacing-border-radius-rounded`]=de),pe&&(K[`--fwc-star-progress-color`]=pe),he&&(K[`--fwc-skeleton-fill-color`]=he),_e&&(K[`--fwc-avatar-size`]=_e),ye&&(K[`--fwc-checkbox-size`]=ye),xe&&(K[`--fwc-chip-size`]=xe);let Vr=Object.keys(K).length>0;if(!t)return null;let Hr=(()=>{switch(e){case`button`:{let e=[`variant="${h}"`,`color="${g}"`,De===`md`?``:`size="${De}"`,Oe?`dense`:``,Me?`icon="notifications"`:``,Me&&Pe?`trailing-icon`:``,Ae?`disabled`:``].filter(Boolean).join(` `);return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/button';\n\n<fwc-button ${e}>${Ce}</fwc-button>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Button } from '@equinor/fusion-components-react/button';\n\n<Button\n  variant="${h}"\n  color="${g}"\n  size="${De}"${Oe?`
  dense`:``}${Me?`
  icon="notifications"`:``}${Me&&Pe?`
  trailingIcon`:``}${Ae?`
  disabled`:``}\n  onFusionClick={(e) => console.log(e.detail)}\n>\n  ${Ce}\n</Button>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<!-- Option A: One-script autoloader + scoped <fwc-theme> -->\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n<!-- Option B: One-by-one code-split entries (shared Lit chunk) -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script> -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"><\/script> -->\n\n<fwc-theme color-scheme="light">\n  <fwc-button ${e}>${Ce}</fwc-button>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`cta_btn`,component:`Button`,variant:h===`ghost`?`ghost`:g===`danger`?`danger`:g===`secondary`?`secondary`:`primary`,size:De,child:`cta_label`,action:{event:{name:`deploy_release`}}},null,2)}]}case`icon-button`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/icon-button';\n\n<fwc-icon-button icon="notifications" color="${Ie}" size="${v}"${ze?` rounded`:``}${Ve?` disabled`:``}></fwc-icon-button>\n<fwc-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${v}"${ze?` rounded`:``}${y?` on`:``}></fwc-icon-button-toggle>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { IconButton, IconButtonToggle } from '@equinor/fusion-components-react/icon-button';\n\n<IconButton icon="notifications" color="${Ie}" size="${v}"${ze?` rounded`:``}${Ve?` disabled`:``} />\n<IconButtonToggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="${v}"${ze?` rounded`:``}${y?` on`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon-button.js"><\/script>\n\n<fwc-theme>\n  <fwc-icon-button icon="notifications" color="${Ie}" size="${v}"></fwc-icon-button>\n</fwc-theme>`}];case`selection-controls`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fwc-checkbox${We?` checked`:``}${Ze?` indeterminate`:``}${w?` disabled`:``}></fwc-checkbox>\n<fwc-switch${Qe?` selected`:``}${w?` disabled`:``}></fwc-switch>\n<fwc-radio name="basin" value="north"${et===`north`?` checked`:``}></fwc-radio>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${We}} indeterminate={${Ze}} disabled={${w}} />\n<Switch selected={${Qe}} disabled={${w}} />\n<Radio name="basin" value="north" checked={${et===`north`}} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-checkbox${We?` checked`:``}></fwc-checkbox>\n  <fwc-switch${Qe?` selected`:``}></fwc-switch>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`confirm`,component:`CheckBox`,label:`Enable strict EDS v2 tokens`,value:{"@path":`/enabled`}},null,2)}];case`text-inputs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fwc-textinput label="${nt}" value="${it}"${D?` outlined`:``}${ct?` error-message="Required field"`:``}${O?` char-counter max-length="40"`:``}></fwc-textinput>\n<fwc-textarea label="Notes" rows="${pt}"${D?` outlined`:``}></fwc-textarea>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${nt}"\n  value="${it}"${D?`
  outlined`:``}${ct?`
  errorMessage="Required field"`:``}${O?`
  charCounter
  maxLength={40}`:``}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/textinput.js"><\/script>\n\n<fwc-theme>\n  <fwc-textinput label="${nt}" value="${it}"${D?` outlined`:``}></fwc-textinput>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`facility`,component:`TextField`,label:nt,variant:`shortText`,value:{"@path":`/facility`}},null,2)}];case`select`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-select label="Environment"${ht?` outlined`:``}${vt?` disabled`:``}>\n  <fwc-list-item value="prod" selected>Production</fwc-list-item>\n  <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  <fwc-list-item value="ci">Continuous Integration</fwc-list-item>\n</fwc-select>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Select, ListItem } from '@equinor/fusion-components-react';\n\n<Select label="Environment"${ht?` outlined`:``}${vt?` disabled`:``}>\n  <ListItem value="prod" selected>Production</ListItem>\n  <ListItem value="qa">Quality Assurance</ListItem>\n</Select>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/select.js"><\/script>\n\n<fwc-theme>\n  <fwc-select label="Environment"${ht?` outlined`:``}${vt?` disabled`:``}>\n    <fwc-list-item value="prod" selected>Production</fwc-list-item>\n    <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  </fwc-select>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`env_picker`,component:`ChoicePicker`,label:`Environment`,variant:`mutuallyExclusive`,value:{"@path":`/env`},options:[{label:`Production`,value:`prod`},{label:`QA`,value:`qa`}]},null,2)}];case`typography`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/typography';\n\n<fwc-typography variant="${Ct}"${Tt==="default"?``:` tone="${Tt}"`}${Et?` bold`:``}${Dt?` italic`:``}${kt?` no-wrap`:``}>${j}</fwc-typography>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Typography } from '@equinor/fusion-components-react/typography';\n\n<Typography variant="${Ct}"${Tt==="default"?``:` tone="${Tt}"`}${Et?` bold`:``}${Dt?` italic`:``}${kt?` noWrap`:``}>\n  ${j}\n</Typography>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/typography.js"><\/script>\n\n<fwc-theme>\n  <fwc-typography variant="${Ct}">${j}</fwc-typography>\n</fwc-theme>`}];case`banner`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/banner';\n\n<fwc-banner tone="${M}"${Lt?` dismissible`:``}>\n  ${zt}\n  <fwc-button slot="actions" variant="outlined" size="sm">Inspect</fwc-button>\n</fwc-banner>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Banner } from '@equinor/fusion-components-react/banner';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Banner tone="${M}"${Lt?` dismissible onClose={(e) => console.log(e.detail)}`:``}>\n  <Banner.Message>${zt}</Banner.Message>\n  <Banner.Actions>\n    <Button variant="outlined" size="sm">Inspect</Button>\n  </Banner.Actions>\n</Banner>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/banner.js"><\/script>\n\n<fwc-theme>\n  <fwc-banner tone="${M}"${Lt?` dismissible`:``}>${zt}</fwc-banner>\n</fwc-theme>`}];case`card`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/card';\n\n<fwc-card variant="${Vt}" elevation="${P}" padding="${Ut}"${Gt?` interactive`:``} heading="${qt}" subheading="${Yt}">\n  <p>Structured EDS v2 card surface with slots for media, header, body, and actions.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined" size="sm">Open</fwc-button>\n  </div>\n</fwc-card>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Card } from '@equinor/fusion-components-react/card';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Card variant="${Vt}" elevation="${P}" padding="${Ut}"${Gt?` interactive onFusionClick={(e) => console.log(e.detail)}`:``} heading="${qt}" subheading="${Yt}">\n  <Card.Content>Structured EDS v2 card surface.</Card.Content>\n  <Card.Actions>\n    <Button variant="outlined" size="sm">Open</Button>\n  </Card.Actions>\n</Card>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/card.js"><\/script>\n\n<fwc-theme>\n  <fwc-card variant="${Vt}" elevation="${P}" heading="${qt}">Card body</fwc-card>\n</fwc-theme>`}];case`badge-chip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fwc-badge tone="${Zt}" emphasis="${$t}" size="${tn}">${rn}</fwc-badge>\n<fwc-chip variant="${on}" color="${cn}" size="${un}" value="North Sea"${fn?` removable`:``}></fwc-chip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Badge, Chip } from '@equinor/fusion-components-react';\n\n<Badge tone="${Zt}" emphasis="${$t}" size="${tn}">${rn}</Badge>\n<Chip variant="${on}" color="${cn}" size="${un}" value="North Sea"${fn?` removable`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/chip.js"><\/script>\n\n<fwc-theme>\n  <fwc-badge tone="${Zt}" emphasis="${$t}">${rn}</fwc-badge>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`status`,component:`Badge`,text:rn,tone:Zt,emphasis:$t},null,2)}];case`overlays`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fwc-popover placement="${Fn}"${Nn?` show`:``}>\n  <fwc-button variant="outlined">Toggle popover</fwc-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fwc-popover>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Popover, Button } from '@equinor/fusion-components-react';\n\n<Popover placement="${Fn}" show={open}>\n  <Button variant="outlined" onFusionClick={() => setOpen(!open)}>Toggle popover</Button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</Popover>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/popover.js"><\/script>\n\n<fwc-theme>\n  <fwc-popover placement="${Fn}">\n    <fwc-button variant="outlined">Toggle popover</fwc-button>\n    <div slot="popover">Anchored via @floating-ui/dom</div>\n  </fwc-popover>\n</fwc-theme>`}];case`dialog`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/dialog';\nimport '@equinor/fusion-components-web/button';\n\n<fwc-dialog\n  size="${Un}"${Vn?`
  open`:``}${Gn?``:`
  dismissible="false"`}${qn?``:`
  closable="false"`}\n  heading="Publish delivery plan"\n>\n  <p>Confirm the changes before publishing to GitHub.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined">Cancel</fwc-button>\n    <fwc-button variant="contained">Publish</fwc-button>\n  </div>\n</fwc-dialog>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Dialog } from '@equinor/fusion-components-react/dialog';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Dialog\n  open={open}\n  size="${Un}"\n  isDismissable={${Gn}}\n  closable={${qn}}\n  onClose={() => setOpen(false)}\n>\n  <Dialog.Header>\n    <Dialog.Title>Publish delivery plan</Dialog.Title>\n  </Dialog.Header>\n  <Dialog.CustomContent>\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </Dialog.CustomContent>\n  <Dialog.Actions>\n    <Button variant="outlined" onFusionClick={() => setOpen(false)}>Cancel</Button>\n    <Button variant="contained" onFusionClick={() => setOpen(false)}>Publish</Button>\n  </Dialog.Actions>\n</Dialog>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-dialog open size="${Un}" heading="Publish delivery plan">\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </fwc-dialog>\n</fwc-theme>`}];case`side-sheet`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/side-sheet';\n\n<fwc-side-sheet${Yn?`
  open`:``}\n  min-width="${ar}"${Zn?``:`
  dismissible="false"`}${$n?``:`
  modal="false"`}${tr?`
  enable-fullscreen`:``}${rr?``:`
  animate="false"`}\n  indicator-color="${sr}"\n  heading="Artifact Inspector"\n  sub-heading="Drag the left edge to resize"\n>\n  <p>Inspect details without leaving the main workspace.</p>\n</fwc-side-sheet>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SideSheet } from '@equinor/fusion-components-react/side-sheet';\n\n<SideSheet\n  isOpen={open}\n  isDismissable={${Zn}}\n  modal={${$n}}\n  minWidth={${ar}}\n  enableFullscreen={${tr}}\n  animate={${rr}}\n  onClose={() => setOpen(false)}\n>\n  <SideSheet.Indicator color="${sr}" />\n  <SideSheet.Title title="Artifact Inspector" />\n  <SideSheet.SubTitle subTitle="Drag the left edge to resize" />\n  <SideSheet.Content>\n    <p>Inspect details without leaving the main workspace.</p>\n  </SideSheet.Content>\n</SideSheet>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-side-sheet open min-width="${ar}" enable-fullscreen heading="Artifact Inspector">\n    <p>Drag the left edge handle to resize.</p>\n  </fwc-side-sheet>\n</fwc-theme>`}];case`context-selector`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/context-selector';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-searchable-dropdown-provider>\n  <fwc-context-selector\n    variant="${dr}"\n    placeholder="${pr}"${V?`
    disabled`:``}\n  ></fwc-context-selector>\n</fwc-searchable-dropdown-provider>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import {\n  ContextProvider,\n  ContextSearch,\n} from '@equinor/fusion-components-react/context-selector';\n\n<ContextProvider resolver={resolver}>\n  <ContextSearch\n    variant="${dr}"\n    placeholder="${pr}"${V?`
    disabled`:``}\n    previewItem={selected}\n    onSelect={(e) => setSelected(e.detail.selected[0])}\n    onClearContext={() => setSelected(undefined)}\n  />\n</ContextProvider>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-context-selector variant="${dr}" placeholder="${pr}"></fwc-context-selector>\n</fwc-theme>`}];case`filter`:return[{id:`react`,label:`React Filter Suite`,language:`tsx`,code:`import {\n  FilterProvider,\n  FilterPanel,\n  CheckboxFilter,\n  useFilterData,\n} from '@equinor/fusion-components-react/filter';\n\n<FilterProvider data={assets} initialSelection={{ status: new Set(['Active']) }}>\n  <FilterPanel\n    showBar={${yr}}\n    showFilters={${br}}\n    showSelection={${Sr}}\n    showSelector={${wr}}\n  >\n    <CheckboxFilter filterKey="status" title="Status" enableAll={${Er}} />\n    <CheckboxFilter filterKey="discipline" title="Discipline" enableAll={${Er}} />\n    <CheckboxFilter filterKey="location" title="Location" />\n  </FilterPanel>\n  <FilteredAssetGrid />\n</FilterProvider>`},{id:`html`,label:`Hooks API`,language:`tsx`,code:`import {
  useFilterData,
  useFilterSelection,
  useClearFilter,
} from '@equinor/fusion-components-react/filter';

function FilteredAssetGrid() {
  const items = useFilterData<Asset>();
  const { clear, hasChanges } = useClearFilter();
  return <div>{items.length} matching assets</div>;
}`}];default:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '${t.webSubpath}';\n\n<${t.tags[0]}></${t.tags[0]}>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ... } from '${t.reactSubpath}';`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/${t.webSubpath.split(`/`).pop()}.js"><\/script>\n\n<fwc-theme>\n  <${t.tags[0]}></${t.tags[0]}>\n</fwc-theme>`}]}})(),Wr=Vr?Hr.map(e=>{let t=Object.entries(K);if(e.id===`html`||e.id===`bundle`){let n=`<style>\n  .demo-host {\n${t.map(([e,t])=>`    ${e}: ${t};`).join(`
`)}\n  }\n</style>\n\n`;return{...e,code:`${n}${e.code}`}}if(e.id===`react`){let n=`const tokenOverrides = {\n${t.map(([e,t])=>`  '${e}': '${t}',`).join(`
`)}\n} as React.CSSProperties;\n\n`;return{...e,code:`${n}${e.code}`}}return e}):Hr,Gr=()=>{switch(e){case`button`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`16px`},children:[(0,E.jsx)(p,{variant:h,color:g,size:De,dense:Oe,disabled:Ae,icon:Me?`notifications`:void 0,trailingIcon:Pe,onFusionClick:e=>G(`fusion-click`,{variant:e.detail?.variant,color:g}),children:Ce}),(0,E.jsx)(ne,{href:`#api`,variant:h===`contained`||h===`outlined`||h===`ghost`?h:`outlined`,color:g,dense:Oe,disabled:Ae,icon:Me?`external_link`:void 0,trailingIcon:Pe,label:`API docs link`})]});case`icon-button`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,E.jsx)(Qr,{icon:`notifications`,color:Ie,size:v,rounded:ze,disabled:Ve,label:`Notifications`,onFusionClick:e=>G(`fusion-click`,e.detail)}),(0,E.jsx)($r,{onIcon:`wifi`,offIcon:`wifi_off`,onColor:`success`,offColor:`danger`,size:v,rounded:ze,disabled:Ve,on:y,onChange:e=>{let t=e.detail;typeof t?.isOn==`boolean`&&(Ue(t.isOn),G(`toggle-change`,t))}})]});case`selection-controls`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,E.jsx)(ee,{label:`Strict tokens`,children:(0,E.jsx)(ae,{checked:We,indeterminate:Ze,disabled:w,onFusionChange:e=>{b(!!e.detail?.checked),x(!1),G(`checkbox:fusion-change`,e.detail)}})}),(0,E.jsx)(ee,{label:`Auto-deploy`,children:(0,E.jsx)(oe,{selected:Qe,disabled:w,onFusionChange:e=>{C(!!e.detail?.selected),G(`switch:fusion-change`,e.detail)}})}),(0,E.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`12px`},children:[(0,E.jsx)(ee,{label:`North Sea`,children:(0,E.jsx)(ki,{name:`basin-demo`,value:`north`,checked:et===`north`,disabled:w,onFusionChange:()=>{tt(`north`),G(`radio:fusion-change`,{value:`north`})}})}),(0,E.jsx)(ee,{label:`Barents`,children:(0,E.jsx)(ki,{name:`basin-demo`,value:`barents`,checked:et===`barents`,disabled:w,onFusionChange:()=>{tt(`barents`),G(`radio:fusion-change`,{value:`barents`})}})})]})]});case`text-inputs`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`20px`,width:`100%`,maxWidth:`640px`},children:[(0,E.jsx)(Ur,{label:nt,value:it,icon:`search`,outlined:D,errorMessage:ct?`Field requires a valid facility code`:``,charCounter:O,maxLength:40,helper:`Equinor asset identifier`,helperPersistent:!0,onFusionInput:e=>{at(e.detail?.value??``),G(`textinput:fusion-input`,e.detail)}}),(0,E.jsx)(Xi,{label:`Operational note`,value:dt,rows:pt,outlined:D,errorMessage:ct?`Description is required`:``,charCounter:O,maxLength:140,onFusionInput:e=>{ft(e.detail?.value??``),G(`textarea:fusion-input`,e.detail)}})]});case`select`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:`24px`,width:`100%`,maxWidth:`680px`},children:[(0,E.jsxs)(Fi,{label:`Target environment`,outlined:ht,disabled:vt,onChange:e=>G(`select:change`,e.detail),children:[(0,E.jsx)(fi,{value:`prod`,selected:!0,children:`Production`}),(0,E.jsx)(fi,{value:`qa`,children:`Quality Assurance`}),(0,E.jsx)(fi,{value:`ci`,children:`Continuous Integration`})]}),(0,E.jsx)(`div`,{style:{flex:`1 1 260px`,minWidth:`240px`},children:(0,E.jsx)(Nt,{resolver:St,children:(0,E.jsx)(Pt,{label:`Search Fusion apps`,placeholder:`Type to search (e.g. fusion, portal)…`,leadingIcon:bt,disabled:vt,onSelect:e=>G(`searchable-dropdown:select`,e.detail)})})})]});case`typography`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,width:`100%`,maxWidth:`560px`},children:[(0,E.jsx)(na,{variant:Ct,tone:Tt,bold:Et,italic:Dt,noWrap:kt,children:j}),(0,E.jsx)(na,{variant:`body_short`,tone:`subtle`,children:`EDS v2 semantic tokens adapt automatically between Light and Dark color schemes.`})]});case`banner`:return(0,E.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`},children:(0,E.jsxs)(ot,{tone:M,dismissible:Lt,onClose:e=>G(`banner:close`,e.detail),children:[(0,E.jsx)(ot.Message,{children:zt}),(0,E.jsx)(ot.Actions,{children:(0,E.jsx)(p,{variant:`outlined`,size:`sm`,onFusionClick:()=>G(`banner:action`,{tone:M}),children:`Inspect`})})]})});case`card`:return(0,E.jsx)(`div`,{style:{width:`100%`,maxWidth:`420px`},children:(0,E.jsxs)(gt,{variant:Vt,elevation:P,padding:Ut,interactive:Gt,heading:qt,subheading:Yt,onFusionClick:e=>G(`card:fusion-click`,{variant:e.detail?.variant}),children:[(0,E.jsx)(gt.Content,{children:(0,E.jsx)(na,{variant:`body_long`,tone:`subtle`,children:`Structured EDS v2 card container supporting semantic surfaces, elevation tokens, and keyboard-accessible interactions.`})}),(0,E.jsxs)(gt.Actions,{children:[(0,E.jsx)(p,{variant:`outlined`,size:`sm`,children:`Details`}),(0,E.jsx)(p,{variant:`ghost`,size:`sm`,children:`Share`})]})]})});case`badge-chip`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,E.jsx)(se,{tone:Zt,emphasis:$t,size:tn,children:rn}),(0,E.jsx)(m,{variant:on,color:cn,size:un,value:`North Sea`,removable:fn,style:xe?{"--fwc-chip-size":xe}:void 0,onFusionRemove:e=>G(`chip:fusion-remove`,e.detail)}),(0,E.jsx)(`div`,{style:{position:`relative`,display:`inline-flex`},children:(0,E.jsx)($e,{value:`FC`,color:`primary`,size:`medium`,children:(0,E.jsx)(se,{slot:`badge`,circular:!0,color:`success`,icon:`check`,size:`small`})})})]});case`avatar`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,E.jsx)($e,{value:pn,color:hn,size:gn,border:_n,style:_e?{"--fwc-avatar-size":_e}:void 0,children:yn&&(0,E.jsx)(se,{slot:`badge`,circular:!0,color:`success`,icon:`person`,size:`small`})}),(0,E.jsx)(Oi,{src:ca,alt:`Equinor offshore illustration`,style:{width:`220px`,height:`110px`,borderRadius:`6px`,overflow:`hidden`}})]});case`progress`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`24px`,width:`100%`},children:[(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`28px`},children:[(0,E.jsx)(re,{color:R,size:Sn}),(0,E.jsx)(ie,{color:R,size:Sn}),(0,E.jsx)(te,{color:R,size:Sn})]}),(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,width:`100%`,maxWidth:`420px`},children:[(0,E.jsx)(Yi,{fluid:!0,inactive:wn}),(0,E.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,alignItems:`center`},children:[(0,E.jsx)(Yi,{variant:`circle`,size:`medium`,inactive:wn}),(0,E.jsx)(Yi,{variant:`rectangle`,size:`small`,fluid:!0,inactive:wn})]})]})]});case`utilities`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`100%`,maxWidth:`520px`},children:[z===`horizontal`?(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section A`}),(0,E.jsx)(Or,{orientation:`horizontal`,spacing:Dn}),(0,E.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section B`})]}):(0,E.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,height:`48px`,gap:`12px`},children:[(0,E.jsx)(`span`,{children:`Left`}),(0,E.jsx)(Or,{orientation:`vertical`,spacing:Dn}),(0,E.jsx)(`span`,{children:`Right`})]}),(0,E.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`16px`},children:[(0,E.jsxs)(`div`,{style:{position:`relative`,padding:`12px 20px`,borderRadius:`6px`,border:`1px solid var(--doc-border-default)`,cursor:`pointer`,userSelect:`none`},children:[`Click for Ripple`,(0,E.jsx)(Pi,{primary:!0})]}),(0,E.jsx)(ai,{onIntersect:e=>G(`intersection`,e.detail),children:(0,E.jsx)(`span`,{className:`doc-pill doc-pill--accent`,children:`Observed in viewport`})})]})]});case`list`:return(0,E.jsx)(`div`,{style:{maxWidth:`420px`,border:`1px solid var(--doc-border-subtle)`,borderRadius:`6px`},children:(0,E.jsxs)(di,{activatable:jn,multi:kn,onSelected:e=>G(`list:selected`,e.detail),children:[(0,E.jsxs)(fi,{graphic:`icon`,hasMeta:!0,children:[(0,E.jsx)(Ke,{slot:`graphic`,name:`home`}),(0,E.jsx)(`span`,{children:`Overview Dashboard`}),(0,E.jsx)(Ke,{slot:`meta`,name:`chevron_right`})]}),(0,E.jsxs)(fi,{twoline:!0,graphic:`icon`,children:[(0,E.jsx)(Ke,{slot:`graphic`,name:`settings`}),(0,E.jsx)(`span`,{children:`Workspace Policies`}),(0,E.jsx)(`span`,{slot:`secondary`,children:`EDS v2 tokens & permissions`})]}),(0,E.jsx)(pi,{children:`Enable automatic telemetry`}),(0,E.jsx)(mi,{children:`Norway East cluster`})]})});case`overlays`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`32px`},children:[(0,E.jsxs)(Ge,{placement:Fn,show:Nn,onToggle:e=>{let t=e.detail;typeof t?.show==`boolean`&&(Pn(t.show),G(`popover:toggle`,t))},children:[(0,E.jsx)(p,{variant:`outlined`,onFusionClick:()=>{let e=!Nn;Pn(e),G(`popover:click`,{show:e})},children:Nn?`Close popover`:`Open popover`}),(0,E.jsxs)(`div`,{slot:`popover`,style:{maxWidth:`240px`,fontSize:`0.84375rem`},children:[(0,E.jsx)(`strong`,{children:`Floating UI Popover`}),(0,E.jsxs)(`p`,{style:{margin:`6px 0 0`,color:`var(--doc-text-secondary)`},children:[`Properly placed in `,(0,E.jsx)(`code`,{children:`slot="popover"`}),` so it stays completely hidden until opened.`]})]})]}),(0,E.jsxs)(`div`,{ref:Bn,style:{position:`relative`,display:`inline-block`},children:[(0,E.jsx)(p,{variant:`contained`,icon:`chevron_down`,trailingIcon:!0,onFusionClick:()=>{let e=!Ln;Rn(e),G(`menu:toggle`,{open:e})},children:`Actions menu`}),(0,E.jsxs)(hi,{open:Ln,anchor:zn,onAction:e=>{G(`menu:action`,e.detail),Rn(!1)},onClosed:()=>Rn(!1),children:[(0,E.jsx)(fi,{value:`inspect`,children:`Inspect tokens`}),(0,E.jsx)(fi,{value:`export`,children:`Export manifest`}),(0,E.jsx)(fi,{value:`archive`,children:`Archive item`})]})]})]});case`dialog`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,E.jsxs)(p,{variant:`contained`,onFusionClick:()=>{Hn(!0),G(`dialog:open`,{size:Un})},children:[`Open `,Un.toUpperCase(),` dialog`]}),(0,E.jsxs)(Dr,{open:Vn,size:Un,isDismissable:Gn,closable:qn,onClose:e=>{Hn(!1),G(`dialog:close`,e.detail)},children:[(0,E.jsx)(Dr.Header,{children:(0,E.jsx)(Dr.Title,{children:`Publish delivery plan`})}),(0,E.jsxs)(Dr.CustomContent,{children:[(0,E.jsxs)(`p`,{style:{marginTop:0},children:[(0,E.jsx)(`code`,{children:`<fwc-dialog>`}),` uses the native HTML `,(0,E.jsx)(`code`,{children:`<dialog>`}),` `,`element for top-layer stacking, focus trapping, and EDS v2 Light/Dark styling.`]}),(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,E.jsx)(Ur,{label:`Release title`,value:`Fusion Components v0.2`,outlined:!0}),(0,E.jsx)(Xi,{label:`Summary notes`,value:`Added responsive Dialog and resizable SideSheet components.`,outlined:!0,rows:3})]})]}),(0,E.jsxs)(Dr.Actions,{children:[(0,E.jsx)(p,{variant:`outlined`,onFusionClick:()=>{Hn(!1),G(`dialog:action`,{action:`cancel`})},children:`Cancel`}),(0,E.jsx)(p,{variant:`contained`,onFusionClick:()=>{Hn(!1),G(`dialog:action`,{action:`publish`})},children:`Publish`})]})]})]});case`side-sheet`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,E.jsx)(p,{variant:`contained`,onFusionClick:()=>{Xn(!0),G(`side-sheet:open`,{minWidth:ar})},children:`Open SideSheet`}),cr!==null&&(0,E.jsxs)(se,{tone:`info`,emphasis:`subtle`,children:[`Resized: `,cr,`px`]}),(0,E.jsxs)(Ji,{isOpen:Yn,isDismissable:Zn,modal:$n,minWidth:ar,enableFullscreen:tr,animate:rr,onClose:e=>{Xn(!1),G(`side-sheet:close`,e.detail)},onResize:e=>{lr(e.detail.width),G(`side-sheet:resize`,e.detail)},children:[(0,E.jsx)(Ji.Indicator,{color:sr}),(0,E.jsx)(Ji.Title,{title:`Artifact Inspector`}),(0,E.jsx)(Ji.SubTitle,{subTitle:`Drag the left edge handle to resize`}),(0,E.jsx)(Ji.Actions,{children:(0,E.jsx)(Qr,{icon:`refresh`,size:`small`,color:`neutral`,label:`Refresh`,onFusionClick:()=>G(`side-sheet:action`,{action:`refresh`})})}),(0,E.jsxs)(Ji.Content,{children:[(0,E.jsxs)(`p`,{style:{marginTop:0},children:[`Ported from `,(0,E.jsx)(`code`,{children:`@equinor/fusion-react-side-sheet`}),` with native Pointer Events resizing, fullscreen toggle, and EDS v2 Light & Dark surface tokens.`]}),(0,E.jsx)(Or,{}),(0,E.jsx)(`p`,{children:`Try dragging the double-bar handle along the left edge or toggling fullscreen from the header bar.`})]})]})]});case`context-selector`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`,maxWidth:`420px`},children:[(0,E.jsx)(Ft,{resolver:ur,children:(0,E.jsx)(It,{variant:dr,placeholder:pr,disabled:V,previewItem:H,onSelect:e=>{let t=e.detail?.selected?.[0];vr(t),G(`select`,t?{id:t.id,title:t.title}:{})},onClearContext:e=>{vr(void 0),G(`ctx-selector-clear`,e.detail)}})}),(0,E.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,flexWrap:`wrap`},children:[(0,E.jsx)(se,{tone:H?`success`:`neutral`,emphasis:`subtle`,size:`sm`,children:H?`Active: ${H.title}`:`No context selected`}),!H&&(0,E.jsx)(p,{variant:`ghost`,size:`sm`,onFusionClick:()=>{vr(la[0]),G(`preset:restore`,{id:la[0]?.id})},children:`Restore default`})]})]});case`filter`:return(0,E.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`},children:(0,E.jsxs)(Nr,{data:da,initialSelection:{status:new Set([`Active`])},children:[(0,E.jsxs)(Yr,{showBar:yr,showFilters:br,showSelection:Sr,showSelector:wr,searchPlaceholder:`Search Equinor assets...`,children:[(0,E.jsx)(Br,{filterKey:`status`,title:`Status`,enableAll:Er}),(0,E.jsx)(Br,{filterKey:`discipline`,title:`Discipline`,enableAll:Er}),(0,E.jsx)(Br,{filterKey:`location`,title:`Location`})]}),(0,E.jsx)(pa,{})]})});case`layout-page`:return(0,E.jsx)(`div`,{style:{height:`280px`,border:`1px solid var(--doc-border-default)`,borderRadius:`6px`,overflow:`hidden`},children:(0,E.jsxs)(ui,{sidebar:Ar,children:[(0,E.jsxs)(`div`,{slot:`sidebar`,style:{width:`180px`,padding:`14px`,borderRight:`1px solid var(--doc-border-subtle)`,backgroundColor:`var(--doc-bg-subtle)`,fontSize:`0.84375rem`},children:[(0,E.jsx)(`strong`,{children:`Sidebar`}),(0,E.jsx)(`p`,{style:{margin:`8px 0 0`,color:`var(--doc-text-secondary)`},children:`Collapsible navigation column.`})]}),(0,E.jsx)(`div`,{slot:`content`,style:{height:`100%`},children:(0,E.jsxs)(Ci,{children:[(0,E.jsxs)(wi,{slot:`header`,children:[(0,E.jsx)(`span`,{slot:`breadcrumbs`,style:{fontSize:`0.75rem`},children:`Johan Sverdrup / Phase 2`}),(0,E.jsx)(`strong`,{slot:`title`,children:`Asset Telemetry`})]}),(0,E.jsxs)(`div`,{slot:`main`,style:{padding:`16px`,fontSize:`0.875rem`},children:[`Scrollable main region inside `,(0,E.jsx)(`code`,{children:`<fwc-page>`}),`.`]}),(0,E.jsx)(`div`,{slot:`footer`,style:{padding:`8px 16px`,borderTop:`1px solid var(--doc-border-subtle)`,fontSize:`0.78125rem`,color:`var(--doc-text-muted)`},children:`Footer status bar`})]})})]})});case`dates`:return(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,fontSize:`0.9375rem`},children:[(0,E.jsxs)(`div`,{children:[(0,E.jsx)(`strong`,{children:`DateTime:`}),` `,(0,E.jsx)(gr,{date:`2026-12-03T09:30:00Z`})]}),(0,E.jsxs)(`div`,{children:[(0,E.jsxs)(`strong`,{children:[`DateRange (`,Mr,`):`]}),` `,(0,E.jsx)(_r,{from:`2026-01-15`,to:`2026-12-03`,variant:Mr})]})]})}},Kr=()=>{switch(e){case`button`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`btn-label`,children:`Label`}),(0,E.jsx)(`input`,{id:`btn-label`,className:`doc-knob__input`,value:Ce,onChange:e=>we(e.target.value)})]}),(0,E.jsx)($,{label:`Variant`,value:h,options:[`contained`,`outlined`,`ghost`],onChange:e=>Te(e)}),(0,E.jsx)($,{label:`Color`,value:g,options:[`primary`,`secondary`,`danger`],onChange:Ee}),(0,E.jsx)($,{label:`Size`,value:De,options:[`sm`,`md`,`lg`],onChange:_}),(0,E.jsx)(Q,{label:`Dense`,checked:Oe,onChange:ke}),(0,E.jsx)(Q,{label:`Icon`,checked:Me,onChange:Ne}),(0,E.jsx)(Q,{label:`Trailing icon`,checked:Pe,onChange:Fe}),(0,E.jsx)(Q,{label:`Disabled`,checked:Ae,onChange:je})]});case`icon-button`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-color`,children:`Color`}),(0,E.jsx)(`select`,{id:`ib-color`,className:`doc-knob__select`,value:Ie,onChange:e=>Le(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-size`,children:`Size`}),(0,E.jsx)(`select`,{id:`ib-size`,className:`doc-knob__select`,value:v,onChange:e=>Re(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)(Q,{label:`Rounded`,checked:ze,onChange:Be}),(0,E.jsx)(Q,{label:`Toggle on`,checked:y,onChange:Ue}),(0,E.jsx)(Q,{label:`Disabled`,checked:Ve,onChange:He})]});case`selection-controls`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Q,{label:`Checkbox checked`,checked:We,onChange:b}),(0,E.jsx)(Q,{label:`Indeterminate`,checked:Ze,onChange:x}),(0,E.jsx)(Q,{label:`Switch selected`,checked:Qe,onChange:C}),(0,E.jsx)(Q,{label:`Disabled`,checked:w,onChange:T})]});case`text-inputs`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ti-label`,children:`Label`}),(0,E.jsx)(`input`,{id:`ti-label`,className:`doc-knob__input`,value:nt,onChange:e=>rt(e.target.value)})]}),(0,E.jsx)(Q,{label:`Outlined`,checked:D,onChange:st}),(0,E.jsx)(Q,{label:`Error state`,checked:ct,onChange:lt}),(0,E.jsx)(Q,{label:`Char counter`,checked:O,onChange:ut}),(0,E.jsx)($,{label:`TextArea rows`,value:String(pt),options:[`2`,`3`,`5`],onChange:e=>mt(Number(e))})]});case`select`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Q,{label:`Outlined`,checked:ht,onChange:_t}),(0,E.jsx)(Q,{label:`Disabled`,checked:vt,onChange:yt}),(0,E.jsx)($,{label:`Dropdown icon`,value:bt,options:[`search`,`list`],onChange:xt})]});case`typography`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-text`,children:`Text`}),(0,E.jsx)(`input`,{id:`typo-text`,className:`doc-knob__input`,value:j,onChange:e=>jt(e.target.value)})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-variant`,children:`Variant`}),(0,E.jsx)(`select`,{id:`typo-variant`,className:`doc-knob__select`,value:Ct,onChange:e=>{wt(e.target.value)},children:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`ingress`,`body_short`,`body_long`,`caption`,`overline`,`meta`,`body_short_bold`,`body_short_italic`,`body_short_link`,`body_long_bold`,`body_long_italic`,`body_long_link`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-tone`,children:`Tone / Color`}),(0,E.jsx)(`select`,{id:`typo-tone`,className:`doc-knob__select`,value:Tt,onChange:e=>{k(e.target.value)},children:[`default`,`strong`,`subtle`,`primary`,`accent`,`danger`,`warning`,`success`,`disabled`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)(Q,{label:`Bold`,checked:Et,onChange:A}),(0,E.jsx)(Q,{label:`Italic`,checked:Dt,onChange:Ot}),(0,E.jsx)(Q,{label:`No wrap`,checked:kt,onChange:At})]});case`banner`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-msg`,children:`Message`}),(0,E.jsx)(`input`,{id:`banner-msg`,className:`doc-knob__input`,value:zt,onChange:e=>Bt(e.target.value)})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-tone`,children:`Tone`}),(0,E.jsx)(`select`,{id:`banner-tone`,className:`doc-knob__select`,value:M,onChange:e=>{Mt(e.target.value)},children:[`info`,`warning`,`danger`,`success`,`neutral`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)(Q,{label:`Dismissible`,checked:Lt,onChange:Rt})]});case`card`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-heading`,children:`Heading`}),(0,E.jsx)(`input`,{id:`card-heading`,className:`doc-knob__input`,value:qt,onChange:e=>Jt(e.target.value)})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-sub`,children:`Subheading`}),(0,E.jsx)(`input`,{id:`card-sub`,className:`doc-knob__input`,value:Yt,onChange:e=>Xt(e.target.value)})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-variant`,children:`Variant`}),(0,E.jsx)(`select`,{id:`card-variant`,className:`doc-knob__select`,value:Vt,onChange:e=>{N(e.target.value)},children:[`default`,`info`,`warning`,`danger`,`success`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)($,{label:`Elevation`,value:P,options:[`none`,`raised`,`overlay`],onChange:Ht}),(0,E.jsx)($,{label:`Padding`,value:Ut,options:[`none`,`sm`,`md`,`lg`],onChange:Wt}),(0,E.jsx)(Q,{label:`Interactive`,checked:Gt,onChange:Kt})]});case`badge-chip`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-txt`,children:`Badge text`}),(0,E.jsx)(`input`,{id:`bg-txt`,className:`doc-knob__input`,value:rn,onChange:e=>an(e.target.value)})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-tone`,children:`Badge tone`}),(0,E.jsx)(`select`,{id:`bg-tone`,className:`doc-knob__select`,value:Zt,onChange:e=>Qt(e.target.value),children:[`neutral`,`accent`,`info`,`success`,`warning`,`danger`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)($,{label:`Badge emphasis`,value:$t,options:[`subtle`,`strong`],onChange:en}),(0,E.jsx)($,{label:`Chip variant`,value:on,options:[`filled`,`outlined`],onChange:sn}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ch-col`,children:`Chip color`}),(0,E.jsx)(`select`,{id:`ch-col`,className:`doc-knob__select`,value:cn,onChange:e=>ln(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)($,{label:`Chip size`,value:un,options:[`small`,`medium`,`large`],onChange:dn}),(0,E.jsx)(Q,{label:`Chip removable`,checked:fn,onChange:F})]});case`avatar`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-val`,children:`Initials`}),(0,E.jsx)(`input`,{id:`av-val`,className:`doc-knob__input`,value:pn,onChange:e=>mn(e.target.value)})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-col`,children:`Color`}),(0,E.jsx)(`select`,{id:`av-col`,className:`doc-knob__select`,value:hn,onChange:e=>I(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)($,{label:`Size`,value:gn,options:[`x-small`,`small`,`medium`,`large`],onChange:L}),(0,E.jsx)(Q,{label:`Border ring`,checked:_n,onChange:vn}),(0,E.jsx)(Q,{label:`Corner badge`,checked:yn,onChange:bn})]});case`progress`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-col`,children:`Color`}),(0,E.jsx)(`select`,{id:`pr-col`,className:`doc-knob__select`,value:R,onChange:e=>xn(e.target.value),children:[`primary`,`neutral`,`success`,`warning`,`danger`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-sz`,children:`Size`}),(0,E.jsx)(`select`,{id:`pr-sz`,className:`doc-knob__select`,value:Sn,onChange:e=>Cn(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)(Q,{label:`Skeleton inactive`,checked:wn,onChange:Tn})]});case`utilities`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)($,{label:`Orientation`,value:z,options:[`horizontal`,`vertical`],onChange:En}),(0,E.jsx)($,{label:`Spacing`,value:Dn,options:[`small`,`medium`,`large`],onChange:On})]});case`list`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Q,{label:`Activatable`,checked:jn,onChange:Mn}),(0,E.jsx)(Q,{label:`Multi-select`,checked:kn,onChange:An})]});case`overlays`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Q,{label:`Popover open`,checked:Nn,onChange:Pn}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pop-pl`,children:`Placement`}),(0,E.jsx)(`select`,{id:`pop-pl`,className:`doc-knob__select`,value:Fn,onChange:e=>In(e.target.value),children:[`top`,`bottom`,`bottom-start`,`left`,`right`].map(e=>(0,E.jsx)(`option`,{value:e,children:e},e))})]}),(0,E.jsx)(Q,{label:`Menu open`,checked:Ln,onChange:Rn})]});case`dialog`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Q,{label:`Open`,checked:Vn,onChange:Hn}),(0,E.jsx)($,{label:`Size`,value:Un,options:[`sm`,`md`,`lg`,`full`],onChange:Wn}),(0,E.jsx)(Q,{label:`Dismissible (Escape/backdrop)`,checked:Gn,onChange:Kn}),(0,E.jsx)(Q,{label:`Show close button`,checked:qn,onChange:Jn})]});case`side-sheet`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Q,{label:`Open`,checked:Yn,onChange:Xn}),(0,E.jsx)(Q,{label:`Dismissible (Escape/scrim)`,checked:Zn,onChange:Qn}),(0,E.jsx)(Q,{label:`Modal scrim`,checked:$n,onChange:er}),(0,E.jsx)(Q,{label:`Enable fullscreen`,checked:tr,onChange:nr}),(0,E.jsx)(Q,{label:`Animate`,checked:rr,onChange:ir}),(0,E.jsx)($,{label:`Min width`,value:String(ar),options:[`360`,`480`,`640`],onChange:e=>or(Number(e))}),(0,E.jsx)($,{label:`Indicator`,value:sr,options:[`#007079`,`#243746`,`#eb0000`],onChange:B})]});case`context-selector`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)($,{label:`Variant`,value:dr,options:[`header`,`page`,`page-outlined`],onChange:fr}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ctx-placeholder`,children:`Placeholder`}),(0,E.jsx)(`input`,{id:`ctx-placeholder`,className:`doc-knob__input`,value:pr,onChange:e=>mr(e.target.value)})]}),(0,E.jsx)(Q,{label:`Disabled`,checked:V,onChange:hr})]});case`filter`:return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(Q,{label:`Show toolbar`,checked:yr,onChange:U}),(0,E.jsx)(Q,{label:`Show facet panel`,checked:br,onChange:xr}),(0,E.jsx)(Q,{label:`Show selection chips`,checked:Sr,onChange:Cr}),(0,E.jsx)(Q,{label:`Facet selector popover`,checked:wr,onChange:Tr}),(0,E.jsx)(Q,{label:`Enable "Select all"`,checked:Er,onChange:kr})]});case`layout-page`:return(0,E.jsx)(Q,{label:`Show sidebar`,checked:Ar,onChange:jr});case`dates`:return(0,E.jsx)($,{label:`Range variant`,value:Mr,options:[`datetime`,`distance`,`relative`],onChange:W})}},qr=[`doc-stage__canvas`,t.tallStage?`doc-stage__canvas--tall`:``,t.stretchStage?`doc-stage__canvas--stretch`:``,n===`canvas`?`doc-stage__canvas--canvas`:``,n===`grid`?`doc-stage__canvas--grid`:``].filter(Boolean).join(` `);return(0,E.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,E.jsxs)(`div`,{className:`doc-workbench`,children:[(0,E.jsxs)(`div`,{className:`doc-workbench__top`,children:[(0,E.jsxs)(`div`,{className:`doc-stage`,children:[(0,E.jsxs)(`div`,{className:`doc-stage__toolbar`,children:[(0,E.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Stage background`,children:[`surface`,`canvas`,`grid`].map(e=>(0,E.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":n===e,onClick:()=>r(e),children:e},e))}),(0,E.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,E.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Local stage theme`,children:[`inherit`,`light`,`dark`].map(e=>(0,E.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":i===e,onClick:()=>a(e),children:e},e))}),(0,E.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:async()=>{await qe(window.location.href)&&(d(!0),setTimeout(()=>d(!1),1500))},title:`Copy shareable URL with current workbench state`,children:u?`Link copied ✓`:`Share`})]})]}),zr.length>0&&(0,E.jsxs)(`div`,{className:`doc-presets`,children:[(0,E.jsx)(`span`,{className:`doc-presets__label`,children:`Presets`}),zr.map(e=>(0,E.jsx)(`button`,{type:`button`,className:`doc-preset-chip`,"aria-pressed":c===e.id,onClick:()=>{Fr(),l(e.id),e.apply()},children:e.label},e.id))]}),(0,E.jsx)(`div`,{className:qr,"data-color-scheme":i===`inherit`?void 0:i,style:{...i===`dark`?{backgroundColor:`#12181d`,color:`#f2f7fa`}:i===`light`?{backgroundColor:`#ffffff`,color:`#1d1d1d`}:{},...K},children:Gr()})]}),(0,E.jsxs)(`div`,{className:`doc-inspector`,children:[(0,E.jsxs)(`div`,{className:`doc-inspector__head`,children:[(0,E.jsxs)(`div`,{className:`doc-segmented`,role:`tablist`,"aria-label":`Inspector tabs`,children:[(0,E.jsx)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`props`,onClick:()=>s(`props`),children:`Props`}),(0,E.jsxs)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`tokens`,onClick:()=>s(`tokens`),children:[`CSS Tokens`,Vr?` •`:``]})]}),(0,E.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:o===`tokens`?Pr:Ir,title:`Reset`,children:`Reset`})]}),(0,E.jsx)(`div`,{className:`doc-inspector__body`,children:o===`props`?Kr():(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tok-accent`,style:{flexDirection:`column`,alignItems:`flex-start`,gap:`3px`},children:[(0,E.jsx)(`span`,{children:`Accent emphasis`}),(0,E.jsx)(`code`,{style:{fontSize:`0.68rem`,color:`var(--doc-text-muted)`},children:`--eds-color-bg-accent-fill-emphasis-default`})]}),(0,E.jsxs)(`select`,{id:`tok-accent`,className:`doc-knob__select`,value:le,onChange:e=>ue(e.target.value),children:[(0,E.jsx)(`option`,{value:``,children:`EDS Default (#206f77)`}),(0,E.jsx)(`option`,{value:`#243746`,children:`Equinor Slate (#243746)`}),(0,E.jsx)(`option`,{value:`#0084c4`,children:`Info Blue (#0084c4)`}),(0,E.jsx)(`option`,{value:`#207720`,children:`Success Green (#207720)`}),(0,E.jsx)(`option`,{value:`#bc002a`,children:`Danger Crimson (#bc002a)`})]})]}),(0,E.jsx)($,{label:`Border radius (--eds-spacing-border-radius-rounded)`,value:de||`4px`,options:[`0px`,`4px`,`12px`,`9999px`],onChange:e=>fe(e===`4px`?``:e)}),e===`progress`&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-star`,children:(0,E.jsx)(`span`,{children:`--fwc-star-progress-color`})}),(0,E.jsx)(`input`,{id:`tok-star`,type:`color`,className:`doc-knob__input`,value:pe||`#ff1243`,onChange:e=>me(e.target.value)})]}),(0,E.jsxs)(`div`,{className:`doc-knob`,children:[(0,E.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-skel`,children:(0,E.jsx)(`span`,{children:`--fwc-skeleton-fill-color`})}),(0,E.jsx)(`input`,{id:`tok-skel`,type:`color`,className:`doc-knob__input`,value:he||`#eaeaea`,onChange:e=>ge(e.target.value)})]})]}),e===`avatar`&&(0,E.jsx)($,{label:`--fwc-avatar-size`,value:_e||`3.5rem`,options:[`2rem`,`3.5rem`,`5rem`],onChange:e=>ve(e===`3.5rem`?``:e)}),e===`selection-controls`&&(0,E.jsx)($,{label:`--fwc-checkbox-size`,value:ye||`18px`,options:[`14px`,`18px`,`26px`],onChange:e=>be(e===`18px`?``:e)}),e===`badge-chip`&&(0,E.jsx)($,{label:`--fwc-chip-size`,value:xe||`1.75rem`,options:[`1.25rem`,`1.75rem`,`2.5rem`],onChange:e=>Se(e===`1.75rem`?``:e)}),(0,E.jsx)(`p`,{style:{margin:0,fontSize:`0.75rem`,color:`var(--doc-text-muted)`},children:`Overrides cascade directly into Shadow DOM via CSS custom properties.`})]})})]})]}),(0,E.jsx)(Ye,{tabs:Wr})]}),(0,E.jsx)(Xe,{events:f,onClear:()=>ce([])}),(0,E.jsx)(`div`,{id:`api`,children:(0,E.jsx)(Je,{api:t.api})})]})}export{ma as ComponentWorkbench};