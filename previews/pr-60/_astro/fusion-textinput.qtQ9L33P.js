import{Ap as e,Dp as t,Lp as n,Np as r,Op as i,kp as a,r as o}from"./fusion-icon.CHFsTmc7.js";import{o as s}from"./unsafe-html.mffBDy01.js";var c=t=>t??e,l=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},u=`fwc-icon-button`,d=class extends a{constructor(){super(...arguments),this.color=`primary`,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.type=`button`}static{this.styles=n`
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
    `}};l([i({type:String})],d.prototype,`icon`,void 0),l([i({type:String})],d.prototype,`href`,void 0),l([i({type:String})],d.prototype,`target`,void 0),l([i({type:String,reflect:!0})],d.prototype,`color`,void 0),l([i({type:String,reflect:!0})],d.prototype,`size`,void 0),l([i({type:Boolean,reflect:!0})],d.prototype,`rounded`,void 0),l([i({type:Boolean,reflect:!0})],d.prototype,`disabled`,void 0),l([i({type:String})],d.prototype,`label`,void 0),l([i({type:String})],d.prototype,`type`,void 0);function f(){o(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button`)&&customElements.define(u,d)}var p=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},m=`fwc-checkbox`,h=class extends a{constructor(){super(...arguments),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this.required=!1,this.name=``,this.value=`on`,this.reducedTouchTarget=!1}static{this.styles=n`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      cursor: pointer;
      --_box-size: var(--fwc-checkbox-size, var(--fusion-checkbox-size, 18px));
      --_touch-pad: var(
        --fwc-checkbox-spacing,
        var(--fusion-checkbox-spacing, calc(var(--_box-size) / 2))
      );
    }

    :host([size='x-small']) {
      --_box-size: 8px;
    }

    :host([size='smaller']) {
      --_box-size: 12px;
    }

    :host([size='small']) {
      --_box-size: 16px;
    }

    :host([size='medium']) {
      --_box-size: 24px;
    }

    :host([size='large']) {
      --_box-size: 32px;
    }

    :host([size='x-large']) {
      --_box-size: 64px;
    }

    :host([reduced-touch-target]),
    :host([reducedtouchtarget]) {
      --_touch-pad: 4px;
    }

    :host([disabled]) {
      cursor: not-allowed;
      pointer-events: none;
    }

    .wrapper {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: var(--_touch-pad);
      border-radius: var(--eds-spacing-border-radius-pill);
      transition: background-color 120ms ease;
    }

    .wrapper:hover {
      background-color: var(--eds-color-bg-accent-fill-muted-hover);
    }

    :host([disabled]) .wrapper:hover {
      background-color: transparent;
    }

    input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }

    .box {
      width: var(--_box-size);
      height: var(--_box-size);
      border-radius: 2px;
      border: 2px solid var(--eds-color-border-accent-strong, #007079);
      background-color: transparent;
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition:
        background-color 120ms ease,
        border-color 120ms ease;
    }

    input:checked + .box,
    input:indeterminate + .box {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      border-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }

    input:focus-visible + .box {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    :host([disabled]) .box {
      border-color: var(--eds-color-border-disabled, #bebebe);
      background-color: transparent;
      color: var(--eds-color-text-disabled, #6f6f6f);
    }

    :host([disabled]) input:checked + .box,
    :host([disabled]) input:indeterminate + .box {
      background-color: var(--eds-color-bg-fill-emphasis-disabled, #eaeaea);
      border-color: var(--eds-color-bg-fill-emphasis-disabled, #eaeaea);
    }

    svg {
      width: 78%;
      height: 78%;
      fill: currentColor;
      display: block;
    }
  `}focus(e){this.inputEl?.focus(e)}handleChange(e){if(this.disabled)return;let t=e.target;this.checked=t.checked,this.indeterminate=!1,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-change`,{detail:{checked:this.checked,indeterminate:this.indeterminate,value:this.value},bubbles:!0,composed:!0}))}render(){return r`
      <span class="wrapper" part="wrapper">
        <input
          type="checkbox"
          name=${this.name||e}
          value=${this.value}
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label??e}
          aria-checked=${this.indeterminate?`mixed`:String(this.checked)}
          @change=${this.handleChange}
        />
        <span class="box" part="box" aria-hidden="true">
          ${this.indeterminate?r`<svg viewBox="0 0 24 24"><path d="M5 11h14v2H5z"></path></svg>`:this.checked?r`<svg viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg>`:e}
        </span>
      </span>
    `}};p([i({type:String,reflect:!0})],h.prototype,`size`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`checked`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`indeterminate`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`disabled`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`required`,void 0),p([i({type:String,reflect:!0})],h.prototype,`name`,void 0),p([i({type:String})],h.prototype,`value`,void 0),p([i({type:Boolean,attribute:`reduced-touch-target`,reflect:!0})],h.prototype,`reducedTouchTarget`,void 0),p([i({type:String})],h.prototype,`label`,void 0),p([s(`input`)],h.prototype,`inputEl`,void 0);function g(){typeof customElements<`u`&&!customElements.get(`fwc-checkbox`)&&customElements.define(m,h)}var _=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},v=`fwc-list-item`,y=class extends a{constructor(){super(...arguments),this.value=``,this.group=null,this.disabled=!1,this.twoline=!1,this.activated=!1,this.selected=!1,this.noninteractive=!1,this.graphic=null,this.hasMeta=!1,this.handleActivate=()=>{this.requestSelect(`interaction`)},this.handleKeydown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.requestSelect(`interaction`))}}static{this.styles=n`
    :host {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm);
      min-height: 2.75rem;
      padding: var(--eds-spacing-vertical-xs) var(--fusion-list-side-padding, var(--eds-spacing-horizontal-md));
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong);
      background-color: transparent;
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.35;
      cursor: pointer;
      user-select: none;
      outline: none;
      transition: background-color 120ms ease;
    }

    :host([twoline]) {
      min-height: 3.75rem;
    }

    :host(:hover:not([disabled]):not([noninteractive])) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover);
    }

    :host(:focus-visible:not([disabled]):not([noninteractive])) {
      outline: 2px solid var(--eds-color-border-focus);
      outline-offset: -2px;
    }

    :host([selected]),
    :host([activated]) {
      background-color: var(--eds-color-bg-accent-fill-muted-default, #deedee);
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    :host([selected]:hover:not([disabled]):not([noninteractive])),
    :host([activated]:hover:not([disabled]):not([noninteractive])) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover);
    }

    :host([disabled]) {
      cursor: not-allowed;
      color: var(--eds-color-text-disabled);
      pointer-events: none;
    }

    :host([noninteractive]) {
      cursor: default;
    }

    .graphic {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      color: var(--eds-color-text-neutral-subtle);
    }

    :host([selected]) .graphic,
    :host([activated]) .graphic {
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    .graphic--avatar {
      width: 2.5rem;
      height: 2.5rem;
    }

    .graphic--medium {
      width: 3rem;
      height: 3rem;
    }

    .graphic--large {
      width: 3.5rem;
      height: 3.5rem;
    }

    .text {
      display: flex;
      flex-direction: column;
      min-width: 0;
      flex: 1 1 auto;
    }

    .primary {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .secondary {
      font-size: 0.75rem;
      color: var(--eds-color-text-neutral-subtle);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .meta {
      display: inline-flex;
      align-items: center;
      flex: 0 0 auto;
      margin-inline-start: auto;
      color: var(--eds-color-text-neutral-subtle);
      font-size: 0.75rem;
    }
  `}static get observedAttributes(){return[...super.observedAttributes,`hasmeta`]}attributeChangedCallback(e,t,n){e===`hasmeta`&&(this.hasMeta=n!==null&&n!==`false`),super.attributeChangedCallback(e,t,n)}get text(){return(this.textContent??``).trim()}connectedCallback(){super.connectedCallback(),this.hasAttribute(`role`)||this.setAttribute(`role`,`listitem`),this.noninteractive||this.disabled||this.hasAttribute(`tabindex`)||this.setAttribute(`tabindex`,`0`),this.addEventListener(`click`,this.handleActivate),this.addEventListener(`keydown`,this.handleKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`click`,this.handleActivate),this.removeEventListener(`keydown`,this.handleKeydown)}updated(e){(e.has(`selected`)||e.has(`activated`))&&this.setAttribute(`aria-selected`,String(this.selected||this.activated)),e.has(`disabled`)&&this.setAttribute(`aria-disabled`,String(this.disabled))}requestSelect(e=`interaction`){this.disabled||this.noninteractive||this.dispatchEvent(new CustomEvent(`request-selected`,{detail:{source:e,selected:!this.selected,item:this},bubbles:!0,composed:!0}))}renderGraphic(){return this.graphic?r`<span class="graphic graphic--${this.graphic}" part="graphic"><slot name="graphic"></slot></span>`:e}renderText(){return r`
      <span class="text" part="text">
        <span class="primary"><slot></slot></span>
        ${this.twoline?r`<span class="secondary"><slot name="secondary"></slot></span>`:e}
      </span>
    `}renderMeta(){return r`<span class="meta" part="meta"><slot name="meta"></slot></span>`}render(){return r`${this.renderGraphic()}${this.renderText()}${this.renderMeta()}`}};_([i({type:String,reflect:!0})],y.prototype,`value`,void 0),_([i({type:String,reflect:!0})],y.prototype,`group`,void 0),_([i({type:Boolean,reflect:!0})],y.prototype,`disabled`,void 0),_([i({type:Boolean,reflect:!0})],y.prototype,`twoline`,void 0),_([i({type:Boolean,reflect:!0})],y.prototype,`activated`,void 0),_([i({type:Boolean,reflect:!0})],y.prototype,`selected`,void 0),_([i({type:Boolean,reflect:!0})],y.prototype,`noninteractive`,void 0),_([i({type:String,reflect:!0})],y.prototype,`graphic`,void 0),_([i({type:Boolean,reflect:!0,attribute:`has-meta`})],y.prototype,`hasMeta`,void 0),_([i({attribute:!1})],y.prototype,`dataSource`,void 0);function b(){typeof customElements<`u`&&!customElements.get(`fwc-list-item`)&&customElements.define(v,y)}var x=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},S=`fwc-check-list-item`,C=class extends y{constructor(){super(...arguments),this.left=!1,this.graphic=`control`}handleCheckboxChange(e){e.stopPropagation();let t=e.target;this.selected!==t.checked&&(this.selected=t.checked,this.dispatchEvent(new CustomEvent(`request-selected`,{detail:{source:`interaction`,selected:this.selected,item:this},bubbles:!0,composed:!0})))}render(){let e=r`
      <fwc-checkbox
        .checked=${this.selected}
        ?disabled=${this.disabled}
        @click=${e=>e.stopPropagation()}
        @change=${this.handleCheckboxChange}
      ></fwc-checkbox>
    `;return r`
      ${this.left?e:this.renderGraphic()}
      ${this.renderText()}
      ${this.left?w(this.renderMeta()):e}
    `}};x([i({type:Boolean,reflect:!0})],C.prototype,`left`,void 0),x([i({type:String,reflect:!0})],C.prototype,`graphic`,void 0);function w(e){return e}function T(){g(),typeof customElements<`u`&&!customElements.get(`fwc-check-list-item`)&&customElements.define(S,C)}var E=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ee=`fwc-radio`,D=class extends a{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.required=!1,this.name=``,this.value=``,this.reducedTouchTarget=!1}static{this.styles=n`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      cursor: pointer;
      --_size: var(--fusion-radio-size, 18px);
      --_touch-pad: var(--fusion-radio-spacing, 9px);
    }

    :host([reduced-touch-target]) {
      --_touch-pad: 4px;
    }

    :host([disabled]) {
      cursor: not-allowed;
      pointer-events: none;
    }

    .wrapper {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: var(--_touch-pad);
      border-radius: var(--eds-spacing-border-radius-pill);
      transition: background-color 120ms ease;
    }

    .wrapper:hover {
      background-color: var(--eds-color-bg-accent-fill-muted-hover);
    }

    :host([disabled]) .wrapper:hover {
      background-color: transparent;
    }

    input {
      position: absolute;
      inset: 0;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }

    .circle {
      width: var(--_size);
      height: var(--_size);
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      border: 2px solid var(--eds-color-border-accent-strong, #007079);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: border-color 120ms ease;
    }

    .dot {
      width: calc(var(--_size) * 0.5);
      height: calc(var(--_size) * 0.5);
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      transform: scale(0);
      transition: transform 120ms ease;
    }

    input:checked + .circle .dot {
      transform: scale(1);
    }

    input:focus-visible + .circle {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    :host([disabled]) .circle {
      border-color: var(--eds-color-border-disabled, #bebebe);
    }

    :host([disabled]) .dot {
      background-color: var(--eds-color-bg-fill-emphasis-disabled, #eaeaea);
    }
  `}focus(e){this.inputEl?.focus(e)}syncRadioGroup(){if(!this.name)return;let e=this.getRootNode();if(!e||typeof e.querySelectorAll!=`function`)return;let t=e.querySelectorAll(ee);for(let e of t)e!==this&&e.name===this.name&&e.checked&&(e.checked=!1)}handleChange(e){if(this.disabled)return;let t=e.target;this.checked=t.checked,this.checked&&this.syncRadioGroup(),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-change`,{detail:{checked:this.checked,value:this.value,name:this.name},bubbles:!0,composed:!0}))}render(){return r`
      <span class="wrapper" part="wrapper">
        <input
          type="radio"
          name=${this.name||e}
          value=${this.value}
          .checked=${this.checked}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label??e}
          @change=${this.handleChange}
        />
        <span class="circle" part="circle" aria-hidden="true">
          <span class="dot" part="dot"></span>
        </span>
      </span>
    `}};E([i({type:Boolean,reflect:!0})],D.prototype,`checked`,void 0),E([i({type:Boolean,reflect:!0})],D.prototype,`disabled`,void 0),E([i({type:Boolean,reflect:!0})],D.prototype,`required`,void 0),E([i({type:String,reflect:!0})],D.prototype,`name`,void 0),E([i({type:String,reflect:!0})],D.prototype,`value`,void 0),E([i({type:Boolean,attribute:`reduced-touch-target`,reflect:!0})],D.prototype,`reducedTouchTarget`,void 0),E([i({type:String})],D.prototype,`label`,void 0),E([s(`input`)],D.prototype,`inputEl`,void 0);function O(){typeof customElements<`u`&&!customElements.get(`fwc-radio`)&&customElements.define(ee,D)}var k=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},A=`fwc-radio-list-item`,j=class extends y{constructor(){super(...arguments),this.left=!1,this.graphic=`control`}handleRadioChange(e){e.stopPropagation();let t=e.target;this.selected!==t.checked&&(this.selected=t.checked,this.dispatchEvent(new CustomEvent(`request-selected`,{detail:{source:`interaction`,selected:this.selected,item:this},bubbles:!0,composed:!0})))}render(){let e=r`
      <fwc-radio
        .checked=${this.selected}
        .name=${this.group??`fusion-radio-list`}
        .value=${this.value}
        ?disabled=${this.disabled}
        @click=${e=>e.stopPropagation()}
        @change=${this.handleRadioChange}
      ></fwc-radio>
    `;return r`
      ${this.left?e:this.renderGraphic()}
      ${this.renderText()}
      ${this.left?this.renderMeta():e}
    `}};k([i({type:Boolean,reflect:!0})],j.prototype,`left`,void 0),k([i({type:String,reflect:!0})],j.prototype,`graphic`,void 0);function te(){O(),typeof customElements<`u`&&!customElements.get(`fwc-radio-list-item`)&&customElements.define(A,j)}var M=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ne=`fwc-list`,N=class extends a{constructor(){super(...arguments),this.activatable=!1,this.multi=!1,this.wrapFocus=!1,this.noninteractive=!1,this.innerRole=`list`,this.innerAriaLabel=null,this.handleRequestSelected=e=>{if(e.stopPropagation(),this.noninteractive)return;let t=this.items,n=e.detail?.item,r=t.indexOf(n);if(!(r<0||n.disabled)){if(this.multi){let e=new Set;t.forEach((t,n)=>{t.selected&&e.add(n)}),e.has(r)?e.delete(r):e.add(r),this.select(e)}else this.select(r);this.dispatchEvent(new CustomEvent(`action`,{detail:{index:r},bubbles:!0,composed:!0}))}}}static{this.styles=n`
    :host {
      display: block;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
      background-color: var(--eds-color-bg-neutral-surface);
    }

    .list {
      display: flex;
      flex-direction: column;
      margin: 0;
      padding: var(--eds-spacing-vertical-2xs) 0;
      list-style: none;
    }
  `}get items(){let e=this.shadowRoot?.querySelector(`slot`);if(e){let t=e.assignedElements({flatten:!0}).filter(e=>e instanceof y);if(t.length>0)return t}return Array.from(this.children).filter(e=>e instanceof y)}get selected(){let e=this.items.filter(e=>e.selected);return this.multi?e:e[0]??null}get index(){let e=this.items;if(this.multi){let t=new Set;return e.forEach((e,n)=>{e.selected&&t.add(n)}),t}return e.findIndex(e=>e.selected)}select(e){let t=this.items,n=e instanceof Set?e:e>=0?new Set([e]):new Set,r=[],i=[];t.forEach((e,t)=>{let a=n.has(t);e.selected!==a&&(a?r.push(t):i.push(t),e.selected=a),e.activated=this.activatable&&a}),(r.length>0||i.length>0)&&this.dispatchEvent(new CustomEvent(`selected`,{detail:{index:this.index,diff:{added:r,removed:i}},bubbles:!0,composed:!0}))}updated(e){if(e.has(`noninteractive`))for(let e of this.items)e.noninteractive=this.noninteractive;if(e.has(`activatable`))for(let e of this.items)e.activated=this.activatable&&e.selected}connectedCallback(){super.connectedCallback(),this.addEventListener(`request-selected`,this.handleRequestSelected)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`request-selected`,this.handleRequestSelected)}focusItemAtIndex(e){let t=this.items[e];t&&!t.disabled&&!t.noninteractive&&t.focus()}handleKeydown(e){if(e.key!==`ArrowDown`&&e.key!==`ArrowUp`)return;let t=this.items.filter(e=>!e.disabled&&!e.noninteractive);if(t.length===0)return;let n=-1;for(let e=0;e<t.length;e+=1)if(t[e]===document.activeElement){n=e;break}e.preventDefault();let r=e.key===`ArrowDown`?1:-1,i=n+r;i=this.wrapFocus?(i+t.length)%t.length:Math.max(0,Math.min(t.length-1,i)),t[i]?.focus()}render(){return r`
      <div
        class="list"
        part="list"
        role=${c(this.innerRole??void 0)}
        aria-label=${c(this.innerAriaLabel??void 0)}
        @keydown=${this.handleKeydown}
      >
        <slot></slot>
      </div>
    `}};M([i({type:Boolean,reflect:!0})],N.prototype,`activatable`,void 0),M([i({type:Boolean,reflect:!0})],N.prototype,`multi`,void 0),M([i({type:Boolean,reflect:!0,attribute:`wrap-focus`})],N.prototype,`wrapFocus`,void 0),M([i({type:Boolean,reflect:!0})],N.prototype,`noninteractive`,void 0),M([i({type:String,attribute:`inner-role`})],N.prototype,`innerRole`,void 0),M([i({type:String,attribute:`inner-aria-label`})],N.prototype,`innerAriaLabel`,void 0),M([i({type:String,attribute:`empty-message`})],N.prototype,`emptyMessage`,void 0);function re(){b(),T(),te(),typeof customElements<`u`&&!customElements.get(`fwc-list`)&&customElements.define(ne,N)}var ie=[`top`,`right`,`bottom`,`left`],ae=[`start`,`end`],oe=ie.reduce((e,t)=>e.concat(t,t+`-`+ae[0],t+`-`+ae[1]),[]),P=Math.min,F=Math.max,se=Math.round,ce=Math.floor,I=e=>({x:e,y:e}),le={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function ue(e,t,n){return F(e,P(t,n))}function L(e,t){return typeof e==`function`?e(t):e}function R(e){return e.split(`-`)[0]}function z(e){return e.split(`-`)[1]}function de(e){return e===`x`?`y`:`x`}function fe(e){return e===`y`?`height`:`width`}function B(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function pe(e){return de(B(e))}function me(e,t,n){n===void 0&&(n=!1);let r=z(e),i=pe(e),a=fe(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=Ce(o)),[o,Ce(o)]}function he(e){let t=Ce(e);return[ge(e),t,ge(t)]}function ge(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var _e=[`left`,`right`],ve=[`right`,`left`],ye=[`top`,`bottom`],be=[`bottom`,`top`];function xe(e,t,n){switch(e){case`top`:case`bottom`:return n?t?ve:_e:t?_e:ve;case`left`:case`right`:return t?ye:be;default:return[]}}function Se(e,t,n,r){let i=z(e),a=xe(R(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(ge)))),a}function Ce(e){let t=R(e);return le[t]+e.slice(t.length)}function we(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function Te(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:we(e)}function Ee(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function De(e,t,n){let{reference:r,floating:i}=e,a=B(t),o=pe(t),s=fe(o),c=R(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=z(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function Oe(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=L(t,e),p=Te(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=Ee(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=Ee(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var ke=50,Ae=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:Oe},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=De(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<ke&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=De(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},je=e=>({name:`arrow`,options:e,async fn(t){let{x:n,y:r,placement:i,rects:a,platform:o,elements:s,middlewareData:c}=t,{element:l,padding:u=0}=L(e,t)||{};if(l==null)return{};let d=Te(u),f={x:n,y:r},p=pe(i),m=fe(p),h=await o.getDimensions(l),g=p===`y`,_=g?`top`:`left`,v=g?`bottom`:`right`,y=g?`clientHeight`:`clientWidth`,b=a.reference[m]+a.reference[p]-f[p]-a.floating[m],x=f[p]-a.reference[p],S=await(o.getOffsetParent==null?void 0:o.getOffsetParent(l)),C=S?S[y]:0;C&&await(o.isElement==null?void 0:o.isElement(S))||(C=s.floating[y]||a.floating[m]);let w=b/2-x/2,T=C/2-h[m]/2-1,E=P(d[_],T),ee=P(d[v],T),D=C-h[m]-ee,O=C/2-h[m]/2+w,k=ue(E,O,D),A=!c.arrow&&z(i)!=null&&O!==k&&a.reference[m]/2-(O<E?E:ee)-h[m]/2<0,j=A?O<E?O-E:O-D:0;return{[p]:f[p]+j,data:{[p]:k,centerOffset:O-k-j,...A&&{alignmentOffset:j}},reset:A}}});function Me(e,t,n){return(e?[...n.filter(t=>z(t)===e),...n.filter(t=>z(t)!==e)]:n.filter(e=>R(e)===e)).filter(n=>!e||z(n)===e||(t?ge(n)!==n:!1))}var Ne=function(e){return e===void 0&&(e={}),{name:`autoPlacement`,options:e,async fn(t){let{rects:n,middlewareData:r,placement:i,platform:a,elements:o}=t,{crossAxis:s=!1,alignment:c,allowedPlacements:l=oe,autoAlignment:u=!0,...d}=L(e,t),f=c!==void 0||l===oe?Me(c||null,u,l):l,p=r.autoPlacement?.index||0,m=f[p];if(m==null)return{};if(i!==m)return{reset:{placement:f[0]}};let h=await a.detectOverflow(t,d),g=me(m,n,await(a.isRTL==null?void 0:a.isRTL(o.floating))),_=[h[R(m)],h[g[0]],h[g[1]]],v=[...r.autoPlacement?.overflows||[],{placement:m,overflows:_}],y=f[p+1];if(y)return{data:{index:p+1,overflows:v},reset:{placement:y}};let b=v.map(e=>{let t=z(e.placement);return[e.placement,t&&s?e.overflows.slice(0,2).reduce((e,t)=>e+t,0):e.overflows[0],e.overflows]}).sort((e,t)=>e[1]-t[1]),x=b.filter(e=>e[2].slice(0,z(e[0])?2:3).every(e=>e<=0))[0]?.[0]||b[0][0];return x===i?{}:{data:{index:p+1,overflows:v},reset:{placement:x}}}}},Pe=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=L(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=R(r),_=B(o),v=R(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[Ce(o)]:he(o)),x=p!==`none`;!d&&x&&b.push(...Se(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=me(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(u!==`alignment`||_===B(t)||T.every(e=>B(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=B(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o}if(r!==n)return{reset:{placement:n}}}return{}}}},Fe=new Set([`left`,`top`]);async function Ie(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=R(n),s=z(n),c=B(n)===`y`,l=Fe.has(o)?-1:1,u=a&&c?-1:1,d=L(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}var Le=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await Ie(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},Re=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=L(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=B(i),p=de(f),m=u[p],h=u[f],g=(e,t)=>ue(t+d[e===`y`?`top`:`left`],t,t-d[e===`y`?`bottom`:`right`]);o&&(m=g(p,m)),s&&(h=g(f,h));let _=c.fn({...t,[p]:m,[f]:h});return{..._,data:{x:_.x-n,y:_.y-r,enabled:{[p]:o,[f]:s}}}}}};function ze(){return typeof window<`u`}function V(e){return Be(e)?(e.nodeName||``).toLowerCase():`#document`}function H(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function U(e){return((Be(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function Be(e){return ze()?e instanceof Node||e instanceof H(e).Node:!1}function W(e){return ze()?e instanceof Element||e instanceof H(e).Element:!1}function G(e){return ze()?e instanceof HTMLElement||e instanceof H(e).HTMLElement:!1}function Ve(e){return!ze()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof H(e).ShadowRoot}function He(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=J(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function Ue(e){return/^(table|td|th)$/.test(V(e))}function We(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var Ge=/transform|translate|scale|rotate|perspective|filter/,Ke=/paint|layout|strict|content/,K=e=>!!e&&e!==`none`,qe;function Je(e){let t=W(e)?J(e):e;return K(t.transform)||K(t.translate)||K(t.scale)||K(t.rotate)||K(t.perspective)||!Xe()&&(K(t.backdropFilter)||K(t.filter))||Ge.test(t.willChange||``)||Ke.test(t.contain||``)}function Ye(e){let t=Y(e);for(;G(t)&&!q(t);){if(Je(t))return t;if(We(t))return null;t=Y(t)}return null}function Xe(){return qe??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),qe}function q(e){return/^(html|body|#document)$/.test(V(e))}function J(e){return H(e).getComputedStyle(e)}function Ze(e){return W(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Y(e){if(V(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||Ve(e)&&e.host||U(e);return Ve(t)?t.host:t}function Qe(e){let t=Y(e);return q(t)?(e.ownerDocument||e).body:G(t)&&He(t)?t:Qe(t)}function $e(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=Qe(e),i=r===e.ownerDocument?.body,a=H(r);if(i){let e=et(a);return t.concat(a,a.visualViewport||[],He(r)?r:[],e&&n?$e(e):[])}return t.concat(r,$e(r,[],n))}function et(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function tt(e){let t=J(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=G(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=se(n)!==a||se(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function nt(e){return W(e)?e:e.contextElement}function X(e){let t=nt(e);if(!G(t))return I(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=tt(t),o=(a?se(n.width):n.width)/r,s=(a?se(n.height):n.height)/i;return o&&Number.isFinite(o)||(o=1),s&&Number.isFinite(s)||(s=1),{x:o,y:s}}var rt=I(0);function it(e){let t=H(e);return!Xe()||!t.visualViewport?rt:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function at(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===H(e)}function Z(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=nt(e),o=I(1);t&&(r?W(r)&&(o=X(r)):o=X(e));let s=at(a,n,r)?it(a):I(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=H(a),t=W(r)?H(r):r,n=e,i=et(n);for(;i&&t!==n;){let e=X(i),t=i.getBoundingClientRect(),r=J(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=H(i),i=et(n)}}return Ee({width:u,height:d,x:c,y:l})}function ot(e,t){let n=Ze(e).scrollLeft;return t?t.left+n:Z(U(e)).left+n}function st(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-ot(e,n),y:n.top+t.scrollTop}}function ct(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=U(r),s=t?We(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=I(1),u=I(0),d=G(r);if((d||!a)&&((V(r)!==`body`||He(o))&&(c=Ze(r)),d)){let e=Z(r);l=X(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?st(o,c):I(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function lt(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function ut(e){let t=Ze(e),n=e.ownerDocument.body,r=F(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=F(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+ot(e),o=-t.scrollTop;return J(n).direction===`rtl`&&(a+=F(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}var dt=25;function ft(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=H(e),a=U(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!Xe()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(ot(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=dt&&(s-=o)}return{width:s,height:c,x:l,y:u}}function pt(e,t){let n=Z(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=X(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function mt(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=ft(e,n,t);else if(t===`document`)r=ut(U(e));else if(W(t))r=pt(t,n);else{let n=it(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return Ee(r)}function ht(e,t){let n=t.get(e);if(n)return n;let r=$e(e,[],!1).filter(e=>W(e)&&V(e)!==`body`),i=null,a=J(e).position===`fixed`,o=a?Y(e):e;for(;W(o)&&!q(o);){let e=J(o),t=Je(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=Y(o)}return t.set(e,r),r}function gt(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?We(t)?[]:ht(t,this._c):[].concat(n),r],o=mt(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=mt(t,a[e],i);s=F(n.top,s),c=P(n.right,c),l=P(n.bottom,l),u=F(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function _t(e){let{width:t,height:n}=tt(e);return{width:t,height:n}}function vt(e,t,n){let r=G(t),i=U(t),a=n===`fixed`,o=Z(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=I(0);if((r||!a)&&((V(t)!==`body`||He(i))&&(s=Ze(t)),r)){let e=Z(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=ot(i));let l=i&&!r&&!a?st(i,s):I(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function yt(e){return J(e).position===`static`}function bt(e,t){if(!G(e)||J(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return U(e)===n&&(n=n.ownerDocument.body),n}function xt(e,t){let n=H(e);if(We(e))return n;if(!G(e)){let t=Y(e);for(;t&&!q(t);){if(W(t)&&!yt(t))return t;t=Y(t)}return n}let r=bt(e,t);for(;r&&Ue(r)&&yt(r);)r=bt(r,t);return r&&q(r)&&yt(r)&&!Je(r)?n:r||Ye(e)||n}var St=async function(e){let t=this.getOffsetParent||xt,n=await(0,this.getDimensions)(e.floating);return{reference:vt(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function Ct(e){return J(e).direction===`rtl`}var wt={convertOffsetParentRelativeRectToViewportRelativeRect:ct,getDocumentElement:U,getClippingRect:gt,getOffsetParent:xt,getElementRects:St,getClientRects:lt,getDimensions:_t,getScale:X,isElement:W,isRTL:Ct};function Tt(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function Et(e,t,n){let r=null,i,a=U(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=ce(d),h=ce(a.clientWidth-(u+f)),g=ce(a.clientHeight-(d+p)),_=ce(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:F(0,P(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!Tt(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=H(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function Dt(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=nt(e),u=i||a?[...l?$e(l):[],...t?$e(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?Et(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?Z(e):null;c&&g();function g(){let t=Z(e);h&&!Tt(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var Ot=Le,kt=Ne,At=Re,jt=Pe,Mt=je,Nt=(e,t,n)=>{let r=new Map,i=n??{},a={...wt,...i.platform,_c:r};return Ae(e,t,{...i,platform:a})},Q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Pt=`fwc-textinput`,$=class extends a{constructor(){super(...arguments),this.outlined=!1,this.invalid=!1,this.name=``,this.value=``,this.type=`text`,this.variant=`filled`,this.helperPersistent=!1,this.errorMessage=``,this.disabled=!1,this.readonly=!1,this.required=!1,this.dense=!1,this.autocomplete=``,this.charCounter=!1,this.isFocused=!1,this.validationError=``,this.inputId=`fusion-textinput-${Math.random().toString(36).slice(2,9)}`}static{this.styles=n`
    :host {
      display: inline-flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-4xs);
      min-width: 180px;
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

    .field {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-2xs);
      min-height: 36px;
      padding-inline: var(--eds-spacing-horizontal-sm);
      border-radius: var(--eds-spacing-border-radius-rounded);
      background-color: var(--eds-color-bg-neutral-canvas, #f7f7f7);
      border: 1px solid transparent;
      border-bottom: 1px solid var(--eds-color-border-neutral-strong);
      box-sizing: border-box;
      transition:
        border-color 120ms ease,
        background-color 120ms ease,
        box-shadow 120ms ease;
    }

    :host([dense]) .field {
      min-height: 28px;
      padding-inline: var(--eds-spacing-horizontal-xs);
    }

    :host([variant='outlined']) .field,
    :host([outlined]) .field {
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 1px solid var(--eds-color-border-neutral-medium, #6f6f6f);
    }

    .field:focus-within {
      border-color: var(--eds-color-border-accent-strong);
      box-shadow: inset 0 -1px 0 0 var(--eds-color-border-accent-strong);
    }

    :host([variant='outlined']) .field:focus-within,
    :host([outlined]) .field:focus-within {
      box-shadow: 0 0 0 1px var(--eds-color-border-focus);
    }

    .field[data-invalid='true'] {
      border-color: var(--eds-color-border-danger-strong, #c6002d);
      box-shadow: inset 0 -1px 0 0 var(--eds-color-border-danger-strong, #c6002d);
    }

    :host([variant='outlined']) .field[data-invalid='true'],
    :host([outlined]) .field[data-invalid='true'] {
      border-color: var(--eds-color-border-danger-strong, #c6002d);
      box-shadow: none;
    }

    :host([disabled]) .field {
      background-color: var(--eds-color-bg-disabled);
      border-color: var(--eds-color-border-disabled);
      color: var(--eds-color-text-disabled);
    }

    input {
      flex: 1 1 auto;
      min-width: 0;
      border: 0;
      outline: 0;
      background: transparent;
      color: inherit;
      font-family: inherit;
      font-size: 0.875rem;
      line-height: 1.4;
      padding-block: var(--eds-spacing-vertical-2xs);
    }

    input::placeholder {
      color: var(--eds-color-text-neutral-subtle);
    }

    .affix {
      font-size: 0.8125rem;
      color: var(--eds-color-text-neutral-subtle);
      user-select: none;
    }

    fwc-icon {
      --fusion-icon-size: 18px;
      color: var(--eds-color-text-neutral-subtle);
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
  `}static get observedAttributes(){return[...super.observedAttributes,`errormessage`,`validationmessage`,`validation-message`,`charcounter`,`maxlength`,`icontrailing`,`helperpersistent`,`prefixtext`,`suffixtext`]}attributeChangedCallback(e,t,n){if(e===`errormessage`||e===`validationmessage`||e===`validation-message`)this.errorMessage=n??``;else if(e===`charcounter`)this.charCounter=n!==null&&n!==`false`;else if(e===`maxlength`){let e=n===null?NaN:Number(n);this.maxLength=Number.isFinite(e)?e:void 0}else e===`icontrailing`?this.iconTrailing=n??void 0:e===`helperpersistent`?this.helperPersistent=n!==null&&n!==`false`:e===`prefixtext`?this.prefixText=n??void 0:e===`suffixtext`&&(this.suffixText=n??void 0);super.attributeChangedCallback(e,t,n)}focus(e){this.inputEl?.focus(e)}blur(){this.inputEl?.blur()}select(){this.inputEl?.select()}setCustomValidity(e){this.inputEl?.setCustomValidity(e),this.validationError=e}clearValidity(){this.inputEl?.setCustomValidity(``),this.validationError=``}checkValidity(){if(!this.inputEl)return!this.errorMessage&&!this.validationError;let e=this.inputEl.checkValidity();return this.validationError=e?``:this.inputEl.validationMessage,e}reportValidity(){let e=this.checkValidity();return e||this.dispatchEvent(new Event(`invalid`,{bubbles:!1,composed:!0})),e}updated(e){e.has(`errorMessage`)&&this.setCustomValidity(this.errorMessage)}handleInput(e){let t=e.target;this.value=t.value,this.validationError&&!this.errorMessage&&this.checkValidity(),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-input`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleChange(e){let t=e.target;this.value=t.value,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-change`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleBlur(){this.isFocused=!1,this.reportValidity()}render(){let t=this.errorMessage||this.validationError,n=!!(this.invalid||t),i=n||this.helperPersistent||this.isFocused,a=n?t:i?this.helper??``:``,o=this.charCounter&&typeof this.maxLength==`number`,s=!!a||o;return r`
      ${this.label?r`<label class="label" part="label" for=${this.inputId}>${this.label}</label>`:e}
      <div class="field" part="field" data-invalid=${String(n)}>
        <slot name="leading"></slot>
        ${this.icon?r`<fwc-icon name=${this.icon}></fwc-icon>`:e}
        ${this.prefixText?r`<span class="affix">${this.prefixText}</span>`:e}
        <input
          id=${this.inputId}
          part="input"
          name=${this.name||e}
          type=${this.type}
          .value=${this.value}
          placeholder=${this.placeholder??e}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          maxlength=${this.maxLength??e}
          min=${this.min??e}
          max=${this.max??e}
          step=${this.step??e}
          pattern=${this.pattern??e}
          autocomplete=${this.autocomplete||e}
          aria-invalid=${n?`true`:e}
          @focus=${()=>{this.isFocused=!0}}
          @blur=${this.handleBlur}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
        ${this.suffixText?r`<span class="affix">${this.suffixText}</span>`:e}
        ${this.iconTrailing?r`<fwc-icon name=${this.iconTrailing}></fwc-icon>`:e}
        <slot name="trailing"></slot>
      </div>
      ${s?r`
              <div class="meta" part="meta" data-invalid=${String(n)}>
                <span>${a}</span>
                ${o?r`<span>${this.value.length} / ${this.maxLength}</span>`:e}
              </div>
            `:e}
    `}};Q([i({type:Boolean,reflect:!0})],$.prototype,`outlined`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`invalid`,void 0),Q([i({type:String,reflect:!0})],$.prototype,`name`,void 0),Q([i({type:String})],$.prototype,`value`,void 0),Q([i({type:String,reflect:!0})],$.prototype,`type`,void 0),Q([i({type:String,reflect:!0})],$.prototype,`variant`,void 0),Q([i({type:String})],$.prototype,`label`,void 0),Q([i({type:String})],$.prototype,`placeholder`,void 0),Q([i({type:String})],$.prototype,`helper`,void 0),Q([i({type:Boolean,attribute:`helper-persistent`,reflect:!0})],$.prototype,`helperPersistent`,void 0),Q([i({type:String,attribute:`error-message`})],$.prototype,`errorMessage`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`disabled`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`readonly`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`required`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`dense`,void 0),Q([i({type:Number,attribute:`max-length`})],$.prototype,`maxLength`,void 0),Q([i({type:String})],$.prototype,`min`,void 0),Q([i({type:String})],$.prototype,`max`,void 0),Q([i({type:String})],$.prototype,`step`,void 0),Q([i({type:String})],$.prototype,`pattern`,void 0),Q([i({type:String})],$.prototype,`autocomplete`,void 0),Q([i({type:Boolean,attribute:`char-counter`})],$.prototype,`charCounter`,void 0),Q([i({type:String,attribute:`prefix-text`})],$.prototype,`prefixText`,void 0),Q([i({type:String,attribute:`suffix-text`})],$.prototype,`suffixText`,void 0),Q([i({type:String})],$.prototype,`icon`,void 0),Q([i({type:String,attribute:`icon-trailing`})],$.prototype,`iconTrailing`,void 0),Q([t()],$.prototype,`isFocused`,void 0),Q([t()],$.prototype,`validationError`,void 0),Q([s(`input`)],$.prototype,`inputEl`,void 0);function Ft(){o(),typeof customElements<`u`&&!customElements.get(`fwc-textinput`)&&customElements.define(Pt,$)}export{m as C,d as D,u as E,f as O,y as S,g as T,D as _,kt as a,C as b,jt as c,ne as d,N as f,ee as g,j as h,Mt as i,c as k,Ot as l,A as m,$ as n,Dt as o,re as p,Ft as r,Nt as s,Pt as t,At as u,O as v,h as w,v as x,S as y};