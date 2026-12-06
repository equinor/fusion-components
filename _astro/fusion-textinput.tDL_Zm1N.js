import{Ap as e,Dp as t,Lp as n,Np as r,Op as i,kp as a,r as o}from"./fusion-icon.CHFsTmc7.js";import{o as s}from"./unsafe-html.mffBDy01.js";var c=t=>t??e,l=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},u=`fwc-checkbox`,d=class extends a{constructor(){super(...arguments),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this.required=!1,this.name=``,this.value=`on`,this.reducedTouchTarget=!1}static{this.styles=n`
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
    `}};l([i({type:String,reflect:!0})],d.prototype,`size`,void 0),l([i({type:Boolean,reflect:!0})],d.prototype,`checked`,void 0),l([i({type:Boolean,reflect:!0})],d.prototype,`indeterminate`,void 0),l([i({type:Boolean,reflect:!0})],d.prototype,`disabled`,void 0),l([i({type:Boolean,reflect:!0})],d.prototype,`required`,void 0),l([i({type:String,reflect:!0})],d.prototype,`name`,void 0),l([i({type:String})],d.prototype,`value`,void 0),l([i({type:Boolean,attribute:`reduced-touch-target`,reflect:!0})],d.prototype,`reducedTouchTarget`,void 0),l([i({type:String})],d.prototype,`label`,void 0),l([s(`input`)],d.prototype,`inputEl`,void 0);function f(){typeof customElements<`u`&&!customElements.get(`fwc-checkbox`)&&customElements.define(u,d)}var p=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},m=`fwc-list-item`,h=class extends a{constructor(){super(...arguments),this.value=``,this.group=null,this.disabled=!1,this.twoline=!1,this.activated=!1,this.selected=!1,this.noninteractive=!1,this.graphic=null,this.hasMeta=!1,this.handleActivate=()=>{this.requestSelect(`interaction`)},this.handleKeydown=e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),this.requestSelect(`interaction`))}}static{this.styles=n`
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
    `}renderMeta(){return r`<span class="meta" part="meta"><slot name="meta"></slot></span>`}render(){return r`${this.renderGraphic()}${this.renderText()}${this.renderMeta()}`}};p([i({type:String,reflect:!0})],h.prototype,`value`,void 0),p([i({type:String,reflect:!0})],h.prototype,`group`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`disabled`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`twoline`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`activated`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`selected`,void 0),p([i({type:Boolean,reflect:!0})],h.prototype,`noninteractive`,void 0),p([i({type:String,reflect:!0})],h.prototype,`graphic`,void 0),p([i({type:Boolean,reflect:!0,attribute:`has-meta`})],h.prototype,`hasMeta`,void 0),p([i({attribute:!1})],h.prototype,`dataSource`,void 0);function g(){typeof customElements<`u`&&!customElements.get(`fwc-list-item`)&&customElements.define(m,h)}var _=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},v=`fwc-check-list-item`,y=class extends h{constructor(){super(...arguments),this.left=!1,this.graphic=`control`}handleCheckboxChange(e){e.stopPropagation();let t=e.target;this.selected!==t.checked&&(this.selected=t.checked,this.dispatchEvent(new CustomEvent(`request-selected`,{detail:{source:`interaction`,selected:this.selected,item:this},bubbles:!0,composed:!0})))}render(){let e=r`
      <fwc-checkbox
        .checked=${this.selected}
        ?disabled=${this.disabled}
        @click=${e=>e.stopPropagation()}
        @change=${this.handleCheckboxChange}
      ></fwc-checkbox>
    `;return r`
      ${this.left?e:this.renderGraphic()}
      ${this.renderText()}
      ${this.left?b(this.renderMeta()):e}
    `}};_([i({type:Boolean,reflect:!0})],y.prototype,`left`,void 0),_([i({type:String,reflect:!0})],y.prototype,`graphic`,void 0);function b(e){return e}function x(){f(),typeof customElements<`u`&&!customElements.get(`fwc-check-list-item`)&&customElements.define(v,y)}var S=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},C=`fwc-radio`,w=class extends a{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.required=!1,this.name=``,this.value=``,this.reducedTouchTarget=!1}static{this.styles=n`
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
  `}focus(e){this.inputEl?.focus(e)}syncRadioGroup(){if(!this.name)return;let e=this.getRootNode();if(!e||typeof e.querySelectorAll!=`function`)return;let t=e.querySelectorAll(C);for(let e of t)e!==this&&e.name===this.name&&e.checked&&(e.checked=!1)}handleChange(e){if(this.disabled)return;let t=e.target;this.checked=t.checked,this.checked&&this.syncRadioGroup(),this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-change`,{detail:{checked:this.checked,value:this.value,name:this.name},bubbles:!0,composed:!0}))}render(){return r`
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
    `}};S([i({type:Boolean,reflect:!0})],w.prototype,`checked`,void 0),S([i({type:Boolean,reflect:!0})],w.prototype,`disabled`,void 0),S([i({type:Boolean,reflect:!0})],w.prototype,`required`,void 0),S([i({type:String,reflect:!0})],w.prototype,`name`,void 0),S([i({type:String,reflect:!0})],w.prototype,`value`,void 0),S([i({type:Boolean,attribute:`reduced-touch-target`,reflect:!0})],w.prototype,`reducedTouchTarget`,void 0),S([i({type:String})],w.prototype,`label`,void 0),S([s(`input`)],w.prototype,`inputEl`,void 0);function T(){typeof customElements<`u`&&!customElements.get(`fwc-radio`)&&customElements.define(C,w)}var E=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ee=`fwc-radio-list-item`,D=class extends h{constructor(){super(...arguments),this.left=!1,this.graphic=`control`}handleRadioChange(e){e.stopPropagation();let t=e.target;this.selected!==t.checked&&(this.selected=t.checked,this.dispatchEvent(new CustomEvent(`request-selected`,{detail:{source:`interaction`,selected:this.selected,item:this},bubbles:!0,composed:!0})))}render(){let e=r`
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
    `}};E([i({type:Boolean,reflect:!0})],D.prototype,`left`,void 0),E([i({type:String,reflect:!0})],D.prototype,`graphic`,void 0);function O(){T(),typeof customElements<`u`&&!customElements.get(`fwc-radio-list-item`)&&customElements.define(ee,D)}var k=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},A=`fwc-list`,j=class extends a{constructor(){super(...arguments),this.activatable=!1,this.multi=!1,this.wrapFocus=!1,this.noninteractive=!1,this.innerRole=`list`,this.innerAriaLabel=null,this.handleRequestSelected=e=>{if(e.stopPropagation(),this.noninteractive)return;let t=this.items,n=e.detail?.item,r=t.indexOf(n);if(!(r<0||n.disabled)){if(this.multi){let e=new Set;t.forEach((t,n)=>{t.selected&&e.add(n)}),e.has(r)?e.delete(r):e.add(r),this.select(e)}else this.select(r);this.dispatchEvent(new CustomEvent(`action`,{detail:{index:r},bubbles:!0,composed:!0}))}}}static{this.styles=n`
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
  `}get items(){let e=this.shadowRoot?.querySelector(`slot`);if(e){let t=e.assignedElements({flatten:!0}).filter(e=>e instanceof h);if(t.length>0)return t}return Array.from(this.children).filter(e=>e instanceof h)}get selected(){let e=this.items.filter(e=>e.selected);return this.multi?e:e[0]??null}get index(){let e=this.items;if(this.multi){let t=new Set;return e.forEach((e,n)=>{e.selected&&t.add(n)}),t}return e.findIndex(e=>e.selected)}select(e){let t=this.items,n=e instanceof Set?e:e>=0?new Set([e]):new Set,r=[],i=[];t.forEach((e,t)=>{let a=n.has(t);e.selected!==a&&(a?r.push(t):i.push(t),e.selected=a),e.activated=this.activatable&&a}),(r.length>0||i.length>0)&&this.dispatchEvent(new CustomEvent(`selected`,{detail:{index:this.index,diff:{added:r,removed:i}},bubbles:!0,composed:!0}))}updated(e){if(e.has(`noninteractive`))for(let e of this.items)e.noninteractive=this.noninteractive;if(e.has(`activatable`))for(let e of this.items)e.activated=this.activatable&&e.selected}connectedCallback(){super.connectedCallback(),this.addEventListener(`request-selected`,this.handleRequestSelected)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`request-selected`,this.handleRequestSelected)}focusItemAtIndex(e){let t=this.items[e];t&&!t.disabled&&!t.noninteractive&&t.focus()}handleKeydown(e){if(e.key!==`ArrowDown`&&e.key!==`ArrowUp`)return;let t=this.items.filter(e=>!e.disabled&&!e.noninteractive);if(t.length===0)return;let n=-1;for(let e=0;e<t.length;e+=1)if(t[e]===document.activeElement){n=e;break}e.preventDefault();let r=e.key===`ArrowDown`?1:-1,i=n+r;i=this.wrapFocus?(i+t.length)%t.length:Math.max(0,Math.min(t.length-1,i)),t[i]?.focus()}render(){return r`
      <div
        class="list"
        part="list"
        role=${c(this.innerRole??void 0)}
        aria-label=${c(this.innerAriaLabel??void 0)}
        @keydown=${this.handleKeydown}
      >
        <slot></slot>
      </div>
    `}};k([i({type:Boolean,reflect:!0})],j.prototype,`activatable`,void 0),k([i({type:Boolean,reflect:!0})],j.prototype,`multi`,void 0),k([i({type:Boolean,reflect:!0,attribute:`wrap-focus`})],j.prototype,`wrapFocus`,void 0),k([i({type:Boolean,reflect:!0})],j.prototype,`noninteractive`,void 0),k([i({type:String,attribute:`inner-role`})],j.prototype,`innerRole`,void 0),k([i({type:String,attribute:`inner-aria-label`})],j.prototype,`innerAriaLabel`,void 0),k([i({type:String,attribute:`empty-message`})],j.prototype,`emptyMessage`,void 0);function te(){g(),x(),O(),typeof customElements<`u`&&!customElements.get(`fwc-list`)&&customElements.define(A,j)}var ne=[`top`,`right`,`bottom`,`left`],re=[`start`,`end`],ie=ne.reduce((e,t)=>e.concat(t,t+`-`+re[0],t+`-`+re[1]),[]),M=Math.min,N=Math.max,ae=Math.round,oe=Math.floor,P=e=>({x:e,y:e}),se={left:`right`,right:`left`,bottom:`top`,top:`bottom`};function ce(e,t,n){return N(e,M(t,n))}function F(e,t){return typeof e==`function`?e(t):e}function I(e){return e.split(`-`)[0]}function L(e){return e.split(`-`)[1]}function le(e){return e===`x`?`y`:`x`}function ue(e){return e===`y`?`height`:`width`}function R(e){let t=e[0];return t===`t`||t===`b`?`y`:`x`}function de(e){return le(R(e))}function fe(e,t,n){n===void 0&&(n=!1);let r=L(e),i=de(e),a=ue(i),o=i===`x`?r===(n?`end`:`start`)?`right`:`left`:r===`start`?`bottom`:`top`;return t.reference[a]>t.floating[a]&&(o=xe(o)),[o,xe(o)]}function pe(e){let t=xe(e);return[me(e),t,me(t)]}function me(e){return e.includes(`start`)?e.replace(`start`,`end`):e.replace(`end`,`start`)}var he=[`left`,`right`],ge=[`right`,`left`],_e=[`top`,`bottom`],ve=[`bottom`,`top`];function ye(e,t,n){switch(e){case`top`:case`bottom`:return n?t?ge:he:t?he:ge;case`left`:case`right`:return t?_e:ve;default:return[]}}function be(e,t,n,r){let i=L(e),a=ye(I(e),n===`start`,r);return i&&(a=a.map(e=>e+`-`+i),t&&(a=a.concat(a.map(me)))),a}function xe(e){let t=I(e);return se[t]+e.slice(t.length)}function Se(e){return{top:e.top??0,right:e.right??0,bottom:e.bottom??0,left:e.left??0}}function Ce(e){return typeof e==`number`?{top:e,right:e,bottom:e,left:e}:Se(e)}function we(e){let{x:t,y:n,width:r,height:i}=e;return{width:r,height:i,top:n,left:t,right:t+r,bottom:n+i,x:t,y:n}}function Te(e,t,n){let{reference:r,floating:i}=e,a=R(t),o=de(t),s=ue(o),c=I(t),l=a===`y`,u=r.x+r.width/2-i.width/2,d=r.y+r.height/2-i.height/2,f=r[s]/2-i[s]/2,p;switch(c){case`top`:p={x:u,y:r.y-i.height};break;case`bottom`:p={x:u,y:r.y+r.height};break;case`right`:p={x:r.x+r.width,y:d};break;case`left`:p={x:r.x-i.width,y:d};break;default:p={x:r.x,y:r.y}}let m=L(t);return m&&(p[o]+=f*(m===`end`?1:-1)*(n&&l?-1:1)),p}async function Ee(e,t){t===void 0&&(t={});let{x:n,y:r,platform:i,rects:a,elements:o,strategy:s}=e,{boundary:c=`clippingAncestors`,rootBoundary:l=`viewport`,elementContext:u=`floating`,altBoundary:d=!1,padding:f=0}=F(t,e),p=Ce(f),m=o[d?u===`floating`?`reference`:`floating`:u],h=we(await i.getClippingRect({element:await(i.isElement==null?void 0:i.isElement(m))??!0?m:m.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(o.floating)),boundary:c,rootBoundary:l,strategy:s})),g=u===`floating`?{x:n,y:r,width:a.floating.width,height:a.floating.height}:a.reference,_=await(i.getOffsetParent==null?void 0:i.getOffsetParent(o.floating)),v=await(i.isElement==null?void 0:i.isElement(_))&&await(i.getScale==null?void 0:i.getScale(_))||{x:1,y:1},y=we(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:o,rect:g,offsetParent:_,strategy:s}):g);return{top:(h.top-y.top+p.top)/v.y,bottom:(y.bottom-h.bottom+p.bottom)/v.y,left:(h.left-y.left+p.left)/v.x,right:(y.right-h.right+p.right)/v.x}}var De=50,Oe=async(e,t,n)=>{let{placement:r=`bottom`,strategy:i=`absolute`,middleware:a=[],platform:o}=n,s=o.detectOverflow?o:{...o,detectOverflow:Ee},c=await(o.isRTL==null?void 0:o.isRTL(t)),l=await o.getElementRects({reference:e,floating:t,strategy:i}),{x:u,y:d}=Te(l,r,c),f=r,p=0,m={};for(let n=0;n<a.length;n++){let h=a[n];if(!h)continue;let{name:g,fn:_}=h,{x:v,y,data:b,reset:x}=await _({x:u,y:d,initialPlacement:r,placement:f,strategy:i,middlewareData:m,rects:l,platform:s,elements:{reference:e,floating:t}});u=v??u,d=y??d,m[g]={...m[g],...b},x&&p<De&&(p++,typeof x==`object`&&(x.placement&&(f=x.placement),x.rects&&(l=x.rects===!0?await o.getElementRects({reference:e,floating:t,strategy:i}):x.rects),{x:u,y:d}=Te(l,f,c)),n=-1)}return{x:u,y:d,placement:f,strategy:i,middlewareData:m}},ke=e=>({name:`arrow`,options:e,async fn(t){let{x:n,y:r,placement:i,rects:a,platform:o,elements:s,middlewareData:c}=t,{element:l,padding:u=0}=F(e,t)||{};if(l==null)return{};let d=Ce(u),f={x:n,y:r},p=de(i),m=ue(p),h=await o.getDimensions(l),g=p===`y`,_=g?`top`:`left`,v=g?`bottom`:`right`,y=g?`clientHeight`:`clientWidth`,b=a.reference[m]+a.reference[p]-f[p]-a.floating[m],x=f[p]-a.reference[p],S=await(o.getOffsetParent==null?void 0:o.getOffsetParent(l)),C=S?S[y]:0;C&&await(o.isElement==null?void 0:o.isElement(S))||(C=s.floating[y]||a.floating[m]);let w=b/2-x/2,T=C/2-h[m]/2-1,E=M(d[_],T),ee=M(d[v],T),D=C-h[m]-ee,O=C/2-h[m]/2+w,k=ce(E,O,D),A=!c.arrow&&L(i)!=null&&O!==k&&a.reference[m]/2-(O<E?E:ee)-h[m]/2<0,j=A?O<E?O-E:O-D:0;return{[p]:f[p]+j,data:{[p]:k,centerOffset:O-k-j,...A&&{alignmentOffset:j}},reset:A}}});function Ae(e,t,n){return(e?[...n.filter(t=>L(t)===e),...n.filter(t=>L(t)!==e)]:n.filter(e=>I(e)===e)).filter(n=>!e||L(n)===e||(t?me(n)!==n:!1))}var je=function(e){return e===void 0&&(e={}),{name:`autoPlacement`,options:e,async fn(t){let{rects:n,middlewareData:r,placement:i,platform:a,elements:o}=t,{crossAxis:s=!1,alignment:c,allowedPlacements:l=ie,autoAlignment:u=!0,...d}=F(e,t),f=c!==void 0||l===ie?Ae(c||null,u,l):l,p=r.autoPlacement?.index||0,m=f[p];if(m==null)return{};if(i!==m)return{reset:{placement:f[0]}};let h=await a.detectOverflow(t,d),g=fe(m,n,await(a.isRTL==null?void 0:a.isRTL(o.floating))),_=[h[I(m)],h[g[0]],h[g[1]]],v=[...r.autoPlacement?.overflows||[],{placement:m,overflows:_}],y=f[p+1];if(y)return{data:{index:p+1,overflows:v},reset:{placement:y}};let b=v.map(e=>{let t=L(e.placement);return[e.placement,t&&s?e.overflows.slice(0,2).reduce((e,t)=>e+t,0):e.overflows[0],e.overflows]}).sort((e,t)=>e[1]-t[1]),x=b.filter(e=>e[2].slice(0,L(e[0])?2:3).every(e=>e<=0))[0]?.[0]||b[0][0];return x===i?{}:{data:{index:p+1,overflows:v},reset:{placement:x}}}}},Me=function(e){return e===void 0&&(e={}),{name:`flip`,options:e,async fn(t){var n;let{placement:r,middlewareData:i,rects:a,initialPlacement:o,platform:s,elements:c}=t,{mainAxis:l=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:f=`bestFit`,fallbackAxisSideDirection:p=`none`,flipAlignment:m=!0,...h}=F(e,t);if((n=i.arrow)!=null&&n.alignmentOffset)return{};let g=I(r),_=R(o),v=I(o)===o,y=await(s.isRTL==null?void 0:s.isRTL(c.floating)),b=d||(v||!m?[xe(o)]:pe(o)),x=p!==`none`;!d&&x&&b.push(...be(o,m,p,y));let S=[o,...b],C=await s.detectOverflow(t,h),w=[],T=i.flip?.overflows||[];if(l&&w.push(C[g]),u){let e=fe(r,a,y);w.push(C[e[0]],C[e[1]])}if(T=[...T,{placement:r,overflows:w}],!w.every(e=>e<=0)){let e=(i.flip?.index||0)+1,t=S[e];if(t&&(u!==`alignment`||_===R(t)||T.every(e=>R(e.placement)!==_||e.overflows[0]>0)))return{data:{index:e,overflows:T},reset:{placement:t}};let n=T.filter(e=>e.overflows[0]<=0).sort((e,t)=>e.overflows[1]-t.overflows[1])[0]?.placement;if(!n)switch(f){case`bestFit`:{let e=T.filter(e=>{if(x){let t=R(e.placement);return t===_||t===`y`}return!0}).map(e=>[e.placement,e.overflows.filter(e=>e>0).reduce((e,t)=>e+t,0)]).sort((e,t)=>e[1]-t[1])[0]?.[0];e&&(n=e);break}case`initialPlacement`:n=o}if(r!==n)return{reset:{placement:n}}}return{}}}},Ne=new Set([`left`,`top`]);async function Pe(e,t){let{placement:n,platform:r,elements:i}=e,a=await(r.isRTL==null?void 0:r.isRTL(i.floating)),o=I(n),s=L(n),c=R(n)===`y`,l=Ne.has(o)?-1:1,u=a&&c?-1:1,d=F(t,e),{mainAxis:f,crossAxis:p,alignmentAxis:m}=typeof d==`number`?{mainAxis:d,crossAxis:0,alignmentAxis:null}:{mainAxis:d.mainAxis||0,crossAxis:d.crossAxis||0,alignmentAxis:d.alignmentAxis};return s&&typeof m==`number`&&(p=s===`end`?m*-1:m),c?{x:p*u,y:f*l}:{x:f*l,y:p*u}}var Fe=function(e){return e===void 0&&(e=0),{name:`offset`,options:e,async fn(t){var n;let{x:r,y:i,placement:a,middlewareData:o}=t,s=await Pe(t,e);return a===o.offset?.placement&&(n=o.arrow)!=null&&n.alignmentOffset?{}:{x:r+s.x,y:i+s.y,data:{...s,placement:a}}}}},Ie=function(e){return e===void 0&&(e={}),{name:`shift`,options:e,async fn(t){let{x:n,y:r,placement:i,platform:a}=t,{mainAxis:o=!0,crossAxis:s=!1,limiter:c={fn:e=>{let{x:t,y:n}=e;return{x:t,y:n}}},...l}=F(e,t),u={x:n,y:r},d=await a.detectOverflow(t,l),f=R(i),p=le(f),m=u[p],h=u[f],g=(e,t)=>ce(t+d[e===`y`?`top`:`left`],t,t-d[e===`y`?`bottom`:`right`]);o&&(m=g(p,m)),s&&(h=g(f,h));let _=c.fn({...t,[p]:m,[f]:h});return{..._,data:{x:_.x-n,y:_.y-r,enabled:{[p]:o,[f]:s}}}}}};function z(){return typeof window<`u`}function B(e){return Le(e)?(e.nodeName||``).toLowerCase():`#document`}function V(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function H(e){return((Le(e)?e.ownerDocument:e.document)||window.document)?.documentElement}function Le(e){return z()?e instanceof Node||e instanceof V(e).Node:!1}function U(e){return z()?e instanceof Element||e instanceof V(e).Element:!1}function W(e){return z()?e instanceof HTMLElement||e instanceof V(e).HTMLElement:!1}function Re(e){return!z()||typeof ShadowRoot>`u`?!1:e instanceof ShadowRoot||e instanceof V(e).ShadowRoot}function ze(e){let{overflow:t,overflowX:n,overflowY:r,display:i}=q(e);return/auto|scroll|overlay|hidden|clip/.test(t+r+n)&&i!==`inline`&&i!==`contents`}function Be(e){return/^(table|td|th)$/.test(B(e))}function Ve(e){try{if(e.matches(`:popover-open`))return!0}catch{}try{return e.matches(`:modal`)}catch{return!1}}var He=/transform|translate|scale|rotate|perspective|filter/,Ue=/paint|layout|strict|content/,G=e=>!!e&&e!==`none`,We;function Ge(e){let t=U(e)?q(e):e;return G(t.transform)||G(t.translate)||G(t.scale)||G(t.rotate)||G(t.perspective)||!qe()&&(G(t.backdropFilter)||G(t.filter))||He.test(t.willChange||``)||Ue.test(t.contain||``)}function Ke(e){let t=J(e);for(;W(t)&&!K(t);){if(Ge(t))return t;if(Ve(t))return null;t=J(t)}return null}function qe(){return We??=typeof CSS<`u`&&CSS.supports&&CSS.supports(`-webkit-backdrop-filter`,`none`),We}function K(e){return/^(html|body|#document)$/.test(B(e))}function q(e){return V(e).getComputedStyle(e)}function Je(e){return U(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function J(e){if(B(e)===`html`)return e;let t=e.assignedSlot||e.parentNode||Re(e)&&e.host||H(e);return Re(t)?t.host:t}function Ye(e){let t=J(e);return K(t)?(e.ownerDocument||e).body:W(t)&&ze(t)?t:Ye(t)}function Y(e,t,n){t===void 0&&(t=[]),n===void 0&&(n=!0);let r=Ye(e),i=r===e.ownerDocument?.body,a=V(r);if(i){let e=Xe(a);return t.concat(a,a.visualViewport||[],ze(r)?r:[],e&&n?Y(e):[])}return t.concat(r,Y(r,[],n))}function Xe(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}function Ze(e){let t=q(e),n=parseFloat(t.width)||0,r=parseFloat(t.height)||0,i=W(e),a=i?e.offsetWidth:n,o=i?e.offsetHeight:r,s=ae(n)!==a||ae(r)!==o;return s&&(n=a,r=o),{width:n,height:r,$:s}}function Qe(e){return U(e)?e:e.contextElement}function X(e){let t=Qe(e);if(!W(t))return P(1);let n=t.getBoundingClientRect(),{width:r,height:i,$:a}=Ze(t),o=(a?ae(n.width):n.width)/r,s=(a?ae(n.height):n.height)/i;return o&&Number.isFinite(o)||(o=1),s&&Number.isFinite(s)||(s=1),{x:o,y:s}}var $e=P(0);function et(e){let t=V(e);return!qe()||!t.visualViewport?$e:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function tt(e,t,n){return t===void 0&&(t=!1),!!n&&t&&n===V(e)}function Z(e,t,n,r){t===void 0&&(t=!1),n===void 0&&(n=!1);let i=e.getBoundingClientRect(),a=Qe(e),o=P(1);t&&(r?U(r)&&(o=X(r)):o=X(e));let s=tt(a,n,r)?et(a):P(0),c=(i.left+s.x)/o.x,l=(i.top+s.y)/o.y,u=i.width/o.x,d=i.height/o.y;if(a&&r){let e=V(a),t=U(r)?V(r):r,n=e,i=Xe(n);for(;i&&t!==n;){let e=X(i),t=i.getBoundingClientRect(),r=q(i),a=t.left+(i.clientLeft+parseFloat(r.paddingLeft))*e.x,o=t.top+(i.clientTop+parseFloat(r.paddingTop))*e.y;c*=e.x,l*=e.y,u*=e.x,d*=e.y,c+=a,l+=o,n=V(i),i=Xe(n)}}return we({width:u,height:d,x:c,y:l})}function nt(e,t){let n=Je(e).scrollLeft;return t?t.left+n:Z(H(e)).left+n}function rt(e,t){let n=e.getBoundingClientRect();return{x:n.left+t.scrollLeft-nt(e,n),y:n.top+t.scrollTop}}function it(e){let{elements:t,rect:n,offsetParent:r,strategy:i}=e,a=i===`fixed`,o=H(r),s=t?Ve(t.floating):!1;if(r===o||s&&a)return n;let c={scrollLeft:0,scrollTop:0},l=P(1),u=P(0),d=W(r);if((d||!a)&&((B(r)!==`body`||ze(o))&&(c=Je(r)),d)){let e=Z(r);l=X(r),u.x=e.x+r.clientLeft,u.y=e.y+r.clientTop}let f=o&&!d&&!a?rt(o,c):P(0);return{width:n.width*l.x,height:n.height*l.y,x:n.x*l.x-c.scrollLeft*l.x+u.x+f.x,y:n.y*l.y-c.scrollTop*l.y+u.y+f.y}}function at(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function ot(e){let t=Je(e),n=e.ownerDocument.body,r=N(e.scrollWidth,e.clientWidth,n.scrollWidth,n.clientWidth),i=N(e.scrollHeight,e.clientHeight,n.scrollHeight,n.clientHeight),a=-t.scrollLeft+nt(e),o=-t.scrollTop;return q(n).direction===`rtl`&&(a+=N(e.clientWidth,n.clientWidth)-r),{width:r,height:i,x:a,y:o}}var st=25;function ct(e,t,n){n===void 0&&(n=`viewport`);let r=n===`layoutViewport`,i=V(e),a=H(e),o=i.visualViewport,s=a.clientWidth,c=a.clientHeight,l=0,u=0;if(o){let e=!qe()||t===`fixed`;r?e||(l=-o.offsetLeft,u=-o.offsetTop):(s=o.width,c=o.height,e&&(l=o.offsetLeft,u=o.offsetTop))}if(nt(a)<=0){let e=a.ownerDocument,t=e.body,n=getComputedStyle(t),r=e.compatMode===`CSS1Compat`&&parseFloat(n.marginLeft)+parseFloat(n.marginRight)||0,i=Math.abs(a.clientWidth-t.clientWidth-r),o=getComputedStyle(a).scrollbarGutter===`stable both-edges`?i/2:i;o<=st&&(s-=o)}return{width:s,height:c,x:l,y:u}}function lt(e,t){let n=Z(e,!0,t===`fixed`),r=n.top+e.clientTop,i=n.left+e.clientLeft,a=X(e);return{width:e.clientWidth*a.x,height:e.clientHeight*a.y,x:i*a.x,y:r*a.y}}function ut(e,t,n){let r;if(t===`viewport`||t===`layoutViewport`)r=ct(e,n,t);else if(t===`document`)r=ot(H(e));else if(U(t))r=lt(t,n);else{let n=et(e);r={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return we(r)}function dt(e,t){let n=t.get(e);if(n)return n;let r=Y(e,[],!1).filter(e=>U(e)&&B(e)!==`body`),i=null,a=q(e).position===`fixed`,o=a?J(e):e;for(;U(o)&&!K(o);){let e=q(o),t=Ge(o),n=i?i.position:a?`fixed`:``;!t&&(n===`fixed`||n===`absolute`&&e.position===`static`)?r=r.filter(e=>e!==o):i=e,o=J(o)}return t.set(e,r),r}function ft(e){let{element:t,boundary:n,rootBoundary:r,strategy:i}=e,a=[...n===`clippingAncestors`?Ve(t)?[]:dt(t,this._c):[].concat(n),r],o=ut(t,a[0],i),s=o.top,c=o.right,l=o.bottom,u=o.left;for(let e=1;e<a.length;e++){let n=ut(t,a[e],i);s=N(n.top,s),c=M(n.right,c),l=M(n.bottom,l),u=N(n.left,u)}return{width:c-u,height:l-s,x:u,y:s}}function pt(e){let{width:t,height:n}=Ze(e);return{width:t,height:n}}function mt(e,t,n){let r=W(t),i=H(t),a=n===`fixed`,o=Z(e,!0,a,t),s={scrollLeft:0,scrollTop:0},c=P(0);if((r||!a)&&((B(t)!==`body`||ze(i))&&(s=Je(t)),r)){let e=Z(t,!0,a,t);c.x=e.x+t.clientLeft,c.y=e.y+t.clientTop}!r&&i&&(c.x=nt(i));let l=i&&!r&&!a?rt(i,s):P(0);return{x:o.left+s.scrollLeft-c.x-l.x,y:o.top+s.scrollTop-c.y-l.y,width:o.width,height:o.height}}function ht(e){return q(e).position===`static`}function gt(e,t){if(!W(e)||q(e).position===`fixed`)return null;if(t)return t(e);let n=e.offsetParent;return H(e)===n&&(n=n.ownerDocument.body),n}function _t(e,t){let n=V(e);if(Ve(e))return n;if(!W(e)){let t=J(e);for(;t&&!K(t);){if(U(t)&&!ht(t))return t;t=J(t)}return n}let r=gt(e,t);for(;r&&Be(r)&&ht(r);)r=gt(r,t);return r&&K(r)&&ht(r)&&!Ge(r)?n:r||Ke(e)||n}var vt=async function(e){let t=this.getOffsetParent||_t,n=await(0,this.getDimensions)(e.floating);return{reference:mt(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};function yt(e){return q(e).direction===`rtl`}var bt={convertOffsetParentRelativeRectToViewportRelativeRect:it,getDocumentElement:H,getClippingRect:ft,getOffsetParent:_t,getElementRects:vt,getClientRects:at,getDimensions:pt,getScale:X,isElement:U,isRTL:yt};function xt(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function St(e,t,n){let r=null,i,a=H(e);function o(){var e;clearTimeout(i),(e=r)==null||e.disconnect(),r=null}function s(n,c){n===void 0&&(n=!1),c===void 0&&(c=1),o();let l=e.getBoundingClientRect(),{left:u,top:d,width:f,height:p}=l;if(n||t(),!f||!p)return;let m=oe(d),h=oe(a.clientWidth-(u+f)),g=oe(a.clientHeight-(d+p)),_=oe(u),v={rootMargin:-m+`px `+-h+`px `+-g+`px `+-_+`px`,threshold:N(0,M(1,c))||1},y=!0;function b(t){let n=t[0].intersectionRatio;if(!xt(l,e.getBoundingClientRect()))return s();if(n!==c){if(!y)return s();n?s(!1,n):i=setTimeout(()=>{s(!1,1e-7)},1e3)}y=!1}try{r=new IntersectionObserver(b,{...v,root:a.ownerDocument})}catch{r=new IntersectionObserver(b,v)}r.observe(e)}let c=V(e),l=()=>s(n);return c.addEventListener(`resize`,l),s(!0),()=>{c.removeEventListener(`resize`,l),o()}}function Ct(e,t,n,r){r===void 0&&(r={});let{ancestorScroll:i=!0,ancestorResize:a=!0,elementResize:o=typeof ResizeObserver==`function`,layoutShift:s=typeof IntersectionObserver==`function`,animationFrame:c=!1}=r,l=Qe(e),u=i||a?[...l?Y(l):[],...t?Y(t):[]]:[];u.forEach(e=>{i&&e.addEventListener(`scroll`,n),a&&e.addEventListener(`resize`,n)});let d=l&&s?St(l,n,a):null,f=-1,p=null;o&&(p=new ResizeObserver(e=>{let[r]=e;r&&r.target===l&&p&&t&&(p.unobserve(t),cancelAnimationFrame(f),f=requestAnimationFrame(()=>{var e;(e=p)==null||e.observe(t)})),n()}),l&&!c&&p.observe(l),t&&p.observe(t));let m,h=c?Z(e):null;c&&g();function g(){let t=Z(e);h&&!xt(h,t)&&n(),h=t,m=requestAnimationFrame(g)}return n(),()=>{var e;u.forEach(e=>{i&&e.removeEventListener(`scroll`,n),a&&e.removeEventListener(`resize`,n)}),d?.(),(e=p)==null||e.disconnect(),p=null,c&&cancelAnimationFrame(m)}}var wt=Fe,Tt=je,Et=Ie,Dt=Me,Ot=ke,kt=(e,t,n)=>{let r=new Map,i=n??{},a={...bt,...i.platform,_c:r};return Oe(e,t,{...i,platform:a})},Q=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},At=`fwc-textinput`,$=class extends a{constructor(){super(...arguments),this.outlined=!1,this.invalid=!1,this.name=``,this.value=``,this.type=`text`,this.variant=`filled`,this.helperPersistent=!1,this.errorMessage=``,this.disabled=!1,this.readonly=!1,this.required=!1,this.dense=!1,this.autocomplete=``,this.charCounter=!1,this.isFocused=!1,this.validationError=``,this.inputId=`fusion-textinput-${Math.random().toString(36).slice(2,9)}`}static{this.styles=n`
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
    `}};Q([i({type:Boolean,reflect:!0})],$.prototype,`outlined`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`invalid`,void 0),Q([i({type:String,reflect:!0})],$.prototype,`name`,void 0),Q([i({type:String})],$.prototype,`value`,void 0),Q([i({type:String,reflect:!0})],$.prototype,`type`,void 0),Q([i({type:String,reflect:!0})],$.prototype,`variant`,void 0),Q([i({type:String})],$.prototype,`label`,void 0),Q([i({type:String})],$.prototype,`placeholder`,void 0),Q([i({type:String})],$.prototype,`helper`,void 0),Q([i({type:Boolean,attribute:`helper-persistent`,reflect:!0})],$.prototype,`helperPersistent`,void 0),Q([i({type:String,attribute:`error-message`})],$.prototype,`errorMessage`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`disabled`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`readonly`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`required`,void 0),Q([i({type:Boolean,reflect:!0})],$.prototype,`dense`,void 0),Q([i({type:Number,attribute:`max-length`})],$.prototype,`maxLength`,void 0),Q([i({type:String})],$.prototype,`min`,void 0),Q([i({type:String})],$.prototype,`max`,void 0),Q([i({type:String})],$.prototype,`step`,void 0),Q([i({type:String})],$.prototype,`pattern`,void 0),Q([i({type:String})],$.prototype,`autocomplete`,void 0),Q([i({type:Boolean,attribute:`char-counter`})],$.prototype,`charCounter`,void 0),Q([i({type:String,attribute:`prefix-text`})],$.prototype,`prefixText`,void 0),Q([i({type:String,attribute:`suffix-text`})],$.prototype,`suffixText`,void 0),Q([i({type:String})],$.prototype,`icon`,void 0),Q([i({type:String,attribute:`icon-trailing`})],$.prototype,`iconTrailing`,void 0),Q([t()],$.prototype,`isFocused`,void 0),Q([t()],$.prototype,`validationError`,void 0),Q([s(`input`)],$.prototype,`inputEl`,void 0);function jt(){o(),typeof customElements<`u`&&!customElements.get(`fwc-textinput`)&&customElements.define(At,$)}export{u as C,c as E,h as S,f as T,w as _,Tt as a,y as b,Dt as c,A as d,j as f,C as g,D as h,Ot as i,wt as l,ee as m,$ as n,Ct as o,te as p,jt as r,kt as s,At as t,Et as u,T as v,d as w,m as x,v as y};