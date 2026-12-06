import{Ap as e,Ip as t,Lp as n,Np as r,Op as i,Rp as a,kp as o,r as s}from"./fusion-icon.CHFsTmc7.js";var c=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},l=`fwc-icon-button`,u=class extends o{constructor(){super(...arguments),this.color=`primary`,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.type=`button`}static{this.styles=n`
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    .control {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      padding: 0;
      background-color: transparent;
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      text-decoration: none;
      cursor: pointer;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host([rounded]) .control {
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid currentColor;
    }

    .control[data-size='x-small'] {
      width: 29px;
      height: 29px;
      --fusion-icon-size: 14px;
    }

    .control[data-size='small'] {
      width: 38px;
      height: 38px;
      --fusion-icon-size: 19px;
    }

    .control[data-size='medium'] {
      width: 48px;
      height: 48px;
      --fusion-icon-size: 24px;
    }

    .control[data-size='large'] {
      width: 58px;
      height: 58px;
      --fusion-icon-size: 29px;
    }

    .control[data-size='x-large'] {
      width: 67px;
      height: 67px;
      --fusion-icon-size: 34px;
    }

    .control[data-color='primary'] {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    .control[data-color='primary']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }

    .control[data-color='secondary'],
    .control[data-color='neutral'] {
      color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    .control[data-color='secondary']:hover:not(:disabled),
    .control[data-color='neutral']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #dcdcdc);
    }

    .control[data-color='success'] {
      color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    .control[data-color='success']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-success-fill-muted-hover, #e6faec);
    }

    .control[data-color='warning'] {
      color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    .control[data-color='warning']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-warning-fill-muted-hover, #ffe7d6);
    }

    .control[data-color='danger'] {
      color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    .control[data-color='danger']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-danger-fill-muted-hover, #ffc1c1);
    }

    .control[data-color='disabled'] {
      color: var(--eds-color-text-disabled, #aeaeae);
    }

    .control:focus-visible {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: 2px;
    }

    .control:disabled,
    .control[aria-disabled='true'] {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled);
      background-color: transparent;
    }
  `}handleClick(){this.disabled||this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:{icon:this.icon},bubbles:!0,composed:!0}))}renderInner(){return this.icon?r`<fwc-icon name=${this.icon}></fwc-icon>`:r`<slot></slot>`}render(){let t=this.label??(this.icon?`${this.icon} button`:void 0);return this.href&&!this.disabled?r`
        <a
          class="control"
          part="button"
          href=${this.href}
          target=${this.target??e}
          rel=${this.target===`_blank`?`noopener noreferrer`:e}
          data-color=${this.color}
          data-size=${this.size}
          aria-label=${t??e}
          @click=${this.handleClick}
        >
          ${this.renderInner()}
        </a>
      `:r`
      <button
        class="control"
        part="button"
        type=${this.type}
        data-color=${this.color}
        data-size=${this.size}
        ?disabled=${this.disabled}
        aria-label=${t??e}
        @click=${this.handleClick}
      >
        ${this.renderInner()}
      </button>
    `}};c([i({type:String})],u.prototype,`icon`,void 0),c([i({type:String})],u.prototype,`href`,void 0),c([i({type:String})],u.prototype,`target`,void 0),c([i({type:String,reflect:!0})],u.prototype,`color`,void 0),c([i({type:String,reflect:!0})],u.prototype,`size`,void 0),c([i({type:Boolean,reflect:!0})],u.prototype,`rounded`,void 0),c([i({type:Boolean,reflect:!0})],u.prototype,`disabled`,void 0),c([i({type:String})],u.prototype,`label`,void 0),c([i({type:String})],u.prototype,`type`,void 0);function d(){s(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button`)&&customElements.define(l,u)}var f=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},p=`fwc-chip`,m=class extends o{constructor(){super(...arguments),this.value=``,this.variant=`filled`,this.size=`medium`,this.color=`primary`,this.clickable=!1,this.removable=!1,this.disabled=!1,this.removeLabel=`Remove`}static{this.styles=n`
    :host {
      display: inline-flex;
      vertical-align: middle;
      font-family: inherit;
      --fwc-chip-fill-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-chip-ink-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --fwc-chip-border-color: var(--eds-color-border-accent-strong, #21767e);
      --fwc-chip-size: 1.75rem;
      --fwc-chip-font-size: 0.875rem;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    :host([size='small']) {
      --fwc-chip-size: 1.25rem;
      --fwc-chip-font-size: 0.625rem;
    }

    :host([size='medium']) {
      --fwc-chip-size: 1.75rem;
      --fwc-chip-font-size: 0.875rem;
    }

    :host([size='large']) {
      --fwc-chip-size: 2.5rem;
      --fwc-chip-font-size: 1.25rem;
    }

    /* Filled variant (EDS v2 step-9 emphasis palette) */
    :host([color='primary']),
    :host([color='accent']) {
      --fwc-chip-fill-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-chip-ink-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --fwc-chip-border-color: var(--eds-color-border-accent-strong, #21767e);
    }

    :host([color='secondary']),
    :host([color='neutral']) {
      --fwc-chip-fill-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --fwc-chip-ink-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-neutral-strong, #696969);
    }

    :host([color='info']) {
      --fwc-chip-fill-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
      --fwc-chip-ink-color: var(--eds-color-text-info-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-info-strong, #0084c4);
    }

    :host([color='success']) {
      --fwc-chip-fill-color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
      --fwc-chip-ink-color: var(--eds-color-text-success-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-success-strong, #227e22);
    }

    :host([color='danger']) {
      --fwc-chip-fill-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --fwc-chip-ink-color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-danger-strong, #c6002d);
    }

    :host([color='warning']) {
      --fwc-chip-fill-color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
      --fwc-chip-ink-color: var(--eds-color-text-warning-strong-on-emphasis, #ffffff);
      --fwc-chip-border-color: var(--eds-color-border-warning-strong, #a34e00);
    }

    /* Outlined variant (transparent fill, EDS step-9 text + step-8 border) */
    :host([variant='outlined'][color='primary']),
    :host([variant='outlined'][color='accent']) {
      --fwc-chip-ink-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --fwc-chip-border-color: var(--eds-color-border-accent-strong, #21767e);
    }

    :host([variant='outlined'][color='secondary']),
    :host([variant='outlined'][color='neutral']) {
      --fwc-chip-ink-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --fwc-chip-border-color: var(--eds-color-border-neutral-strong, #696969);
    }

    :host([variant='outlined'][color='info']) {
      --fwc-chip-ink-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
      --fwc-chip-border-color: var(--eds-color-border-info-strong, #0084c4);
    }

    :host([variant='outlined'][color='success']) {
      --fwc-chip-ink-color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
      --fwc-chip-border-color: var(--eds-color-border-success-strong, #227e22);
    }

    :host([variant='outlined'][color='danger']) {
      --fwc-chip-ink-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --fwc-chip-border-color: var(--eds-color-border-danger-strong, #c6002d);
    }

    :host([variant='outlined'][color='warning']) {
      --fwc-chip-ink-color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
      --fwc-chip-border-color: var(--eds-color-border-warning-strong, #a34e00);
    }

    :host([disabled]),
    :host([color='disabled']),
    :host([variant='outlined'][disabled]),
    :host([variant='outlined'][color='disabled']),
    :host([variant='filled'][disabled]),
    :host([variant='filled'][color='disabled']) {
      --fwc-chip-fill-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-chip-ink-color: var(--eds-color-text-disabled, #aeaeae);
      --fwc-chip-border-color: var(--eds-color-border-disabled, #aeaeae);
    }

    .chip {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.25em;
      min-width: var(--fwc-chip-size);
      height: var(--fwc-chip-size);
      padding: 0 0.6em;
      font-size: var(--fwc-chip-font-size);
      border-radius: var(--fwc-chip-font-size);
      border: 1px solid transparent;
      background-color: var(--fwc-chip-fill-color);
      color: var(--fwc-chip-ink-color);
      font-weight: 500;
      line-height: 1;
      box-sizing: border-box;
      --fusion-icon-size: 1.1em;
      transition:
        background-color 120ms ease,
        border-color 120ms ease;
    }

    .chip[data-variant='outlined'] {
      background-color: transparent;
      border-color: var(--fwc-chip-border-color);
    }

    :host([clickable]:not([disabled])) .chip {
      cursor: pointer;
    }

    .remove-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      padding: 2px;
      margin-inline-end: -4px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background: transparent;
      color: inherit;
      cursor: pointer;
    }

    .remove-btn:hover:not(:disabled) {
      opacity: 0.8;
    }

    .remove-btn:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #206f77);
      outline-offset: 1px;
    }

    .remove-btn:disabled {
      cursor: not-allowed;
    }
  `}handleRemove(e){if(e.stopPropagation(),this.disabled)return;let t={value:this.value};this.dispatchEvent(new CustomEvent(`remove`,{detail:t,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-remove`,{detail:t,bubbles:!0,composed:!0}))}render(){return(this.icon||this.removable)&&s(),r`
      <span
        class="chip"
        part="chip"
        data-variant=${this.variant}
        data-size=${this.size}
        data-color=${this.color}
      >
        <slot name="graphic">
          ${this.icon?r`<fwc-icon name=${this.icon}></fwc-icon>`:e}
        </slot>
        <span class="label" part="label"><slot>${this.value}</slot></span>
        ${this.removable?r`
                <button
                  class="remove-btn"
                  part="remove-button"
                  type="button"
                  ?disabled=${this.disabled}
                  aria-label=${this.removeLabel}
                  @click=${this.handleRemove}
                >
                  <fwc-icon name="close"></fwc-icon>
                </button>
              `:e}
      </span>
    `}};f([i({type:String})],m.prototype,`value`,void 0),f([i({type:String})],m.prototype,`icon`,void 0),f([i({type:String,reflect:!0})],m.prototype,`variant`,void 0),f([i({type:String,reflect:!0})],m.prototype,`size`,void 0),f([i({type:String,reflect:!0})],m.prototype,`color`,void 0),f([i({type:Boolean,reflect:!0})],m.prototype,`clickable`,void 0),f([i({type:Boolean,reflect:!0})],m.prototype,`removable`,void 0),f([i({type:Boolean,reflect:!0})],m.prototype,`disabled`,void 0),f([i({type:String,attribute:`remove-label`})],m.prototype,`removeLabel`,void 0);function h(){s(),typeof customElements<`u`&&!customElements.get(`fwc-chip`)&&customElements.define(p,m)}var g=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},_=`fwc-dots-progress`,v=class extends o{constructor(){super(...arguments),this.size=`medium`,this.color=`primary`,this.label=`Loading`}static{this.styles=n`
    :host {
      display: inline-flex;
      align-items: center;
      vertical-align: middle;
    }

    .dots {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }

    .dots[data-size='x-small'] {
      gap: 2px;
      --dot-size: 3px;
    }

    .dots[data-size='small'] {
      gap: 2.5px;
      --dot-size: 4px;
    }

    .dots[data-size='medium'] {
      gap: 3px;
      --dot-size: 5px;
    }

    .dots[data-size='large'] {
      gap: 4px;
      --dot-size: 6px;
    }

    .dots[data-size='x-large'] {
      gap: 5px;
      --dot-size: 8px;
    }

    .dots[data-color='primary'] {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    .dots[data-color='neutral'] {
      color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    .dots[data-color='success'] {
      color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    .dots[data-color='warning'] {
      color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    .dots[data-color='danger'] {
      color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    .dot {
      width: var(--dot-size, 8px);
      height: var(--dot-size, 8px);
      border-radius: var(--eds-spacing-border-radius-pill);
      background-color: currentColor;
      animation: fusion-dots-pulse 1.2s ease-in-out infinite;
    }

    .dot:nth-child(2) {
      animation-delay: 0.2s;
    }

    .dot:nth-child(3) {
      animation-delay: 0.4s;
    }

    @keyframes fusion-dots-pulse {
      0%,
      80%,
      100% {
        opacity: 0.25;
        transform: scale(0.8);
      }
      40% {
        opacity: 1;
        transform: scale(1);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .dot {
        animation: none;
        opacity: 0.7;
      }
    }
  `}render(){return r`
      <span
        class="dots"
        part="dots"
        role="progressbar"
        aria-label=${this.label}
        data-size=${this.size}
        data-color=${this.color}
      >
        <span class="dot"></span>
        <span class="dot"></span>
        <span class="dot"></span>
      </span>
    `}};g([i({type:String,reflect:!0})],v.prototype,`size`,void 0),g([i({type:String,reflect:!0})],v.prototype,`color`,void 0),g([i({type:String})],v.prototype,`label`,void 0);function y(){typeof customElements<`u`&&!customElements.get(`fwc-dots-progress`)&&customElements.define(_,v)}var b=(e,t)=>({value:{hex:t},getVariable:()=>`var(${e}, ${t})`}),x=(e,t)=>({getVariable:()=>`var(${e}, ${t})`}),S=e=>({getVariable:()=>e}),C=e=>({getVariable:t=>{switch(t){case`fontFamily`:return e.fontFamily??`Equinor, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`;case`fontSize`:return e.fontSize;case`fontWeight`:return e.fontWeight??`400`;case`lineHeight`:return e.lineHeight??`1.5`;case`color`:return e.color??`var(--eds-color-text-neutral-strong, #3d3d3d)`}}}),w={colors:{infographic:{primary__moss_green_100:b(`--eds-color-bg-accent-fill-emphasis-default`,`#007079`)},interactive:{primary__resting:b(`--eds-color-bg-accent-fill-emphasis-default`,`#007079`),primary__hover:b(`--eds-color-bg-accent-fill-emphasis-hover`,`#004f55`),primary__hover_alt:b(`--eds-color-bg-accent-fill-muted-default`,`#deedee`),primary__selected_highlight:b(`--eds-color-bg-accent-fill-muted-default`,`#e6faec`),primary__selected_hover:b(`--eds-color-bg-accent-fill-muted-hover`,`#c3f3d2`),secondary__resting:b(`--eds-color-bg-neutral-fill-emphasis-default`,`#243746`),secondary__highlight:b(`--eds-color-bg-neutral-fill-muted-hover`,`#d5eaf4`),secondary__link_hover:b(`--eds-color-bg-neutral-fill-emphasis-hover`,`#18252f`),danger__resting:b(`--eds-color-bg-danger-fill-emphasis-default`,`#eb0000`),danger__hover:b(`--eds-color-bg-danger-fill-emphasis-hover`,`#b30d2f`),danger__highlight:b(`--eds-color-bg-danger-fill-muted-default`,`#ffc1c1`),danger__text:b(`--eds-color-text-danger-subtle`,`#b30d2f`),success__resting:b(`--eds-color-bg-success-fill-emphasis-default`,`#4bb748`),success__hover:b(`--eds-color-bg-success-fill-emphasis-hover`,`#358132`),warning__resting:b(`--eds-color-bg-warning-fill-emphasis-default`,`#ff9200`),warning__hover:b(`--eds-color-bg-warning-fill-emphasis-hover`,`#ad6200`),disabled__fill:b(`--eds-color-bg-disabled`,`#eaeaea`),disabled__border:b(`--eds-color-border-disabled`,`#dcdcdc`),disabled__text:b(`--eds-color-text-disabled`,`#bebebe`),focus:b(`--eds-color-border-focus`,`#007079`),icon_on_interactive_colors:b(`--eds-color-text-accent-strong-on-emphasis`,`#ffffff`)},logo:{fill_positive:b(`--eds-color-bg-danger-fill-emphasis-default`,`#ff1243`)},text:{static_icons__default:b(`--eds-color-text-neutral-strong`,`#3d3d3d`),static_icons__secondary:b(`--eds-color-text-neutral-subtle`,`#565656`),static_icons__tertiary:b(`--eds-color-text-neutral-subtle`,`#6f6f6f`),static_icons__primary_white:b(`--eds-color-text-neutral-strong-on-emphasis`,`#ffffff`)},ui:{background__default:b(`--eds-color-bg-neutral-surface`,`#ffffff`),background__light:b(`--eds-color-bg-neutral-canvas`,`#f7f7f7`),background__medium:b(`--eds-color-border-neutral-subtle`,`#dcdcdc`),background__danger:b(`--eds-color-bg-danger-fill-muted-default`,`#ffc1c1`)}},elevation:{raised:S(`0 1px 5px rgba(0, 0, 0, 0.2), 0 3px 4px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.14)`)},spacing:{comfortable:{x_small:x(`--eds-spacing-horizontal-3xs`,`4px`),small:x(`--eds-spacing-horizontal-xs`,`8px`),medium_small:x(`--eds-spacing-horizontal-sm`,`12px`),medium:x(`--eds-spacing-horizontal-md`,`16px`),large:x(`--eds-spacing-horizontal-lg`,`24px`)}},typography:{heading:{h2:C({fontSize:`1.75rem`,fontWeight:`400`,lineHeight:`1.25`}),h6:C({fontSize:`1rem`,fontWeight:`500`,lineHeight:`1.5`})},input:{helper:C({fontSize:`0.75rem`,fontWeight:`500`,lineHeight:`1.333`}),label:C({fontSize:`0.75rem`,fontWeight:`500`,lineHeight:`1.333`})},paragraph:{body_long:C({fontSize:`1rem`,fontWeight:`400`,lineHeight:`1.5`}),body_short:C({fontSize:`1rem`,fontWeight:`400`,lineHeight:`1.25`}),body_short_bold:C({fontSize:`1rem`,fontWeight:`700`,lineHeight:`1.25`}),caption:C({fontSize:`0.875rem`,fontWeight:`500`,lineHeight:`1.143`}),meta:C({fontSize:`0.625rem`,fontWeight:`400`,lineHeight:`1.6`})}}},T={INITIAL:0,PENDING:1,COMPLETE:2,ERROR:3},E=Symbol(),D=class{get taskComplete(){return this.t||=this.i===1?new Promise(((e,t)=>{this.o=e,this.h=t})):this.i===3?Promise.reject(this.l):Promise.resolve(this.u),this.t}constructor(e,t,n){this.p=0,this.i=0,(this._=e).addController(this);let r=typeof t==`object`?t:{task:t,args:n};this.v=r.task,this.j=r.args,this.m=r.argsEqual??O,this.k=r.onComplete,this.A=r.onError,this.autoRun=r.autoRun??!0,`initialValue`in r&&(this.u=r.initialValue,this.i=2,this.O=this.T?.())}hostUpdate(){!0===this.autoRun&&this.S()}hostUpdated(){this.autoRun===`afterUpdate`&&this.S()}T(){if(this.j===void 0)return;let e=this.j();if(!Array.isArray(e))throw Error(`The args function must return an array`);return e}async S(){let e=this.T(),t=this.O;this.O=e,e===t||e===void 0||t!==void 0&&this.m(t,e)||await this.run(e)}async run(e){let t,n;e??=this.T(),this.O=e,this.i===1?this.q?.abort():(this.t=void 0,this.o=void 0,this.h=void 0),this.i=1,this.autoRun===`afterUpdate`?queueMicrotask((()=>this._.requestUpdate())):this._.requestUpdate();let r=++this.p;this.q=new AbortController;let i=!1;try{t=await this.v(e,{signal:this.q.signal})}catch(e){i=!0,n=e}if(this.p===r){if(t===E)this.i=0;else{if(!1===i){try{this.k?.(t)}catch{}this.i=2,this.o?.(t)}else{try{this.A?.(n)}catch{}this.i=3,this.h?.(n)}this.u=t,this.l=n}this._.requestUpdate()}}abort(e){this.i===1&&this.q?.abort(e)}get value(){return this.u}get error(){return this.l}get status(){return this.i}render(e){switch(this.i){case 0:return e.initial?.();case 1:return e.pending?.();case 2:return e.complete?.(this.value);case 3:return e.error?.(this.error);default:throw Error(`Unexpected status: `+this.i)}}},O=(e,n)=>e===n||e.length===n.length&&e.every(((e,r)=>!t(e,n[r]))),k=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},A=`fwc-skeleton`,j=class extends o{constructor(){super(...arguments),this.fluid=!1,this.inactive=!1}static{this.styles=n`
    :host {
      display: block;
      position: relative;
      overflow: hidden;
      vertical-align: middle;
      --fwc-skeleton-fill-color: var(--eds-color-bg-disabled, #eaeaea);
      --fwc-skeleton-ink-color: var(--eds-color-text-disabled, #6f6f6f);
      background-color: var(--fwc-skeleton-fill-color);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      height: 1em;
    }

    :host([fluid]:not([variant='circle'])) {
      width: 100%;
    }

    :host(:not([variant])[size='x-small']),
    :host([variant='rectangle'][size='x-small']) {
      height: 1.25rem;
      font-size: 0.625rem;
      line-height: 1.25rem;
    }
    :host(:not([variant])[size='x-small']:not([fluid])),
    :host([variant='rectangle'][size='x-small']:not([fluid])) {
      width: 3rem;
    }
    :host(:not([variant])[size='small']),
    :host([variant='rectangle'][size='small']) {
      height: 2.5rem;
      font-size: 1.25rem;
      line-height: 2.5rem;
    }
    :host(:not([variant])[size='small']:not([fluid])),
    :host([variant='rectangle'][size='small']:not([fluid])) {
      width: 5rem;
    }
    :host(:not([variant])[size='medium']),
    :host([variant='rectangle'][size='medium']) {
      height: 5rem;
      font-size: 3rem;
      line-height: 5rem;
    }
    :host(:not([variant])[size='medium']:not([fluid])),
    :host([variant='rectangle'][size='medium']:not([fluid])) {
      width: 10rem;
    }
    :host(:not([variant])[size='large']),
    :host([variant='rectangle'][size='large']) {
      height: 7.5rem;
      font-size: 5rem;
      line-height: 7.5rem;
    }
    :host(:not([variant])[size='large']:not([fluid])),
    :host([variant='rectangle'][size='large']:not([fluid])) {
      width: 15rem;
    }

    :host([variant='text'][size='x-small']) {
      height: 1em;
      line-height: 1em;
    }
    :host([variant='text'][size='x-small']:not([fluid])) {
      width: 5rem;
    }
    :host([variant='text'][size='small']) {
      height: 1em;
      line-height: 1em;
    }
    :host([variant='text'][size='small']:not([fluid])) {
      width: 10rem;
    }
    :host([variant='text'][size='medium']) {
      height: 1em;
      line-height: 1em;
    }
    :host([variant='text'][size='medium']:not([fluid])) {
      width: 20rem;
    }
    :host([variant='text'][size='large']) {
      height: 1em;
      line-height: 1em;
    }
    :host([variant='text'][size='large']:not([fluid])) {
      width: 30rem;
    }

    :host([variant='circle']) {
      border-radius: 50%;
    }
    :host([variant='circle'][size='x-small']) {
      width: 1.25rem;
      height: 1.25rem;
      font-size: 0.625rem;
      line-height: 1.25rem;
    }
    :host([variant='circle'][size='small']) {
      width: 2rem;
      height: 2rem;
      font-size: 1rem;
      line-height: 2rem;
    }
    :host([variant='circle'][size='medium']) {
      width: 3.5rem;
      height: 3.5rem;
      font-size: 2rem;
      line-height: 3.5rem;
    }
    :host([variant='circle'][size='large']) {
      width: 5rem;
      height: 5rem;
      font-size: 3rem;
      line-height: 5rem;
    }

    :host([variant='square'][size='x-small']) {
      height: 1.25rem;
      font-size: 0.625rem;
      line-height: 1.25rem;
    }
    :host([variant='square'][size='x-small']:not([fluid])) {
      width: 1.25rem;
    }
    :host([variant='square'][size='small']) {
      height: 2.5rem;
      font-size: 1.25rem;
      line-height: 2.5rem;
    }
    :host([variant='square'][size='small']:not([fluid])) {
      width: 2.5rem;
    }
    :host([variant='square'][size='medium']) {
      height: 5rem;
      font-size: 3rem;
      line-height: 5rem;
    }
    :host([variant='square'][size='medium']:not([fluid])) {
      width: 5rem;
    }
    :host([variant='square'][size='large']) {
      height: 7.5rem;
      font-size: 5rem;
      line-height: 7.5rem;
    }
    :host([variant='square'][size='large']:not([fluid])) {
      width: 7.5rem;
    }

    :host([variant='rectangle'][size='x-small']) {
      height: 1.25rem;
      font-size: 0.625rem;
      line-height: 1.25rem;
    }
    :host([variant='rectangle'][size='x-small']:not([fluid])) {
      width: 3rem;
    }
    :host([variant='rectangle'][size='small']) {
      height: 2.5rem;
      font-size: 1.25rem;
      line-height: 2.5rem;
    }
    :host([variant='rectangle'][size='small']:not([fluid])) {
      width: 5rem;
    }
    :host([variant='rectangle'][size='medium']) {
      height: 5rem;
      font-size: 3rem;
      line-height: 5rem;
    }
    :host([variant='rectangle'][size='medium']:not([fluid])) {
      width: 10rem;
    }
    :host([variant='rectangle'][size='large']) {
      height: 7.5rem;
      font-size: 5rem;
      line-height: 7.5rem;
    }
    :host([variant='rectangle'][size='large']:not([fluid])) {
      width: 15rem;
    }

    :host(:not([inactive]))::after {
      background-image: linear-gradient(90deg, transparent, rgba(0, 0, 0, 0.05), transparent);
      animation: 1.6s linear 0.5s infinite normal none running fusion-skeleton-shine;
      content: '';
      position: absolute;
      transform: translateX(-100%);
      inset: 0;
      pointer-events: none;
    }

    .skeleton {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      color: var(--fwc-skeleton-ink-color);
      font-size: 0.875em;
      box-sizing: border-box;
    }

    :host([variant='text']) .skeleton {
      justify-content: flex-start;
    }

    :host(:not([variant='text'])) .skeleton {
      justify-content: center;
    }

    @keyframes fusion-skeleton-shine {
      0% {
        transform: translateX(-100%);
      }
      100% {
        transform: translateX(100%);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      :host(:not([inactive]))::after {
        animation: none;
      }
    }
  `}render(){return this.icon&&s(),r`
      <span
        id="root"
        class="skeleton"
        part="skeleton"
        role="status"
        aria-busy=${this.inactive?`false`:`true`}
        aria-label="Loading"
        data-size=${this.size}
        data-variant=${this.variant}
        data-inactive=${String(this.inactive)}
      >
        <slot>${this.icon?r`<fwc-icon icon=${this.icon}></fwc-icon>`:e}</slot>
      </span>
    `}};k([i({type:String,reflect:!0})],j.prototype,`size`,void 0),k([i({type:String,reflect:!0})],j.prototype,`variant`,void 0),k([i({type:Boolean,reflect:!0})],j.prototype,`fluid`,void 0),k([i({type:Boolean,reflect:!0})],j.prototype,`inactive`,void 0),k([i({type:String})],j.prototype,`icon`,void 0);function M(){typeof customElements<`u`&&!customElements.get(`fwc-skeleton`)&&customElements.define(A,j)}var N=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},P=`fwc-skeleton-wrapper`,F=class extends o{constructor(){super(...arguments),this.direction=`vertical`}static{this.styles=n`
    :host {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    :host([direction='vertical']) {
      flex-direction: column;
      align-items: flex-start;
    }

    :host([direction='horizontal']) {
      flex-direction: row;
      align-items: center;
    }
  `}render(){return r`<slot></slot>`}};N([i({type:String,reflect:!0})],F.prototype,`direction`,void 0);function I(){typeof customElements<`u`&&!customElements.get(`fwc-skeleton-wrapper`)&&customElements.define(P,F)}var L=n`
  :host {
    display: block;
    position: relative;
    width: 100%;
    --textinput-dense-size: 32px;
    --fwc-list-item-vertical-padding: 0.5rem;
    --fwc-text-field-base-color: ${a(w.colors.text.static_icons__tertiary.getVariable(`color`))};
    --fwc-text-field-fill-color: ${a(w.colors.ui.background__light.getVariable(`color`))};
    --fwc-text-field-ink-color: ${a(w.colors.text.static_icons__default.getVariable(`color`))};
    --fwc-text-field-disabled-ink-color: ${a(w.colors.text.static_icons__default.getVariable(`color`))};
  }
  .input {
    position: relative;
  }
  fwc-textinput {
    width: 100%;
    display: flex;
  }
  .input:not(.variant-page-dense):not(.variant-header):not(.variant-header-filled) fwc-textinput::part(field) {
    min-height: 52px;
  }
  fwc-textinput[disabled] {
    opacity: 0.5;
  }
  .interactive {
    cursor: pointer;
  }
  [slot='trailing'] {
    position: absolute;
    top: 2px;
    right: 2px;
    bottom: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: var(--textinput-dense-size);
    color: ${a(w.colors.interactive.primary__resting.getVariable(`color`))};
    font-size: 0.8em;
  }
  .list {
    position: absolute;
    top: calc(100% + 4px);
    left: 0;
    width: 100%;
    height: auto;
    overflow: hidden;
    z-index: 99;
    box-shadow:
      0px 1px 5px rgba(0, 0, 0, 0.2),
      0px 3px 4px rgba(0, 0, 0, 0.12),
      0px 2px 4px rgba(0, 0, 0, 0.14);
    border-radius: 4px;
  }
  .list-scroll {
    width: 100%;
    height: auto;
    overflow: hidden auto;
    scrollbar-width: thin;
    scrollbar-color: ${a(w.colors.ui.background__medium.getVariable(`color`))} transparent;
  }
  fwc-list {
    background-color: ${a(w.colors.ui.background__light.getVariable(`color`))};
  }
  .variant-outlined fwc-list {
    background-color: ${a(w.colors.ui.background__default.getVariable(`color`))};
  }
  fwc-list-item {
    --fwc-list-item-vertical-padding: 0.5rem;
  }
  fwc-list-item[disabled] {
    background-color: ${a(w.colors.ui.background__light.getVariable(`color`))};
  }
  fwc-list-item[disabled] [slot='graphic'],
  fwc-list-item[disabled] [slot='meta'],
  fwc-list-item[disabled] .item-text {
    opacity: 0.6;
  }
  fwc-list-item[twoline] [slot='graphic'] svg {
    font-size: 1.5rem;
  }
  .item-text {
    display: flex;
    flex-direction: column;
    font-size: 1em;
  }
  .item-title {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    font-size: 1em;
    line-height: 1.6;
  }
  .item-subtitle {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;
    font-size: 0.8em;
    font-style: italic;
    line-height: 1.6;
  }
  [slot='graphic'] {
    display: flex;
  }
  [slot='graphic'] svg {
    height: 1em;
    width: auto;
  }
  [slot='meta'] {
    display: flex;
  }
  fwc-divider {
    display: flex;
    align-items: center;
    height: 1em;
  }
  .section-title {
    font-weight: 600;
    font-size: 16px;
    padding: 0 1em;
    margin: 1em 0 0;
  }
  .item-error {
    color: ${a(w.colors.interactive.danger__resting.getVariable(`color`))};
  }
`;export{d as _,M as a,w as c,y as d,p as f,u as g,l as h,j as i,_ as l,h as m,I as n,D as o,m as p,A as r,T as s,L as t,v as u};