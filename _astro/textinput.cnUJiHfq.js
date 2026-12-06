import{Ap as e,Dp as t,Lp as n,Mp as r,Np as i,Op as a,kp as o,r as s}from"./fusion-icon.CHFsTmc7.js";import{a as c,i as l,o as u,r as d}from"./unsafe-html.mffBDy01.js";import{a as f,c as p,f as m,l as h,o as g,r as _,s as v,x as y}from"./fusion-textinput.jqmlLrZi.js";var b=`important`,x=` !`+b,S=d(class extends l{constructor(e){if(super(e),e.type!==c.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(x);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?b:``):n[e]=r}}return r}});m();var C=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},w=`fwc-menu`,T=class extends o{constructor(){super(...arguments),this.open=!1,this.anchor=null,this.placement=`bottom-start`,this.multi=!1,this.activatable=!1,this.fullwidth=!1,this.stayOpenOnBodyClick=!1,this.innerRole=`menu`,this.innerAriaLabel=null,this.handleDocumentPointerDown=e=>{if(!this.open||this.stayOpenOnBodyClick)return;let t=e.composedPath();t.includes(this)||this.anchor&&t.includes(this.anchor)||(this.open=!1)},this.handleDocumentKeydown=e=>{this.open&&e.key===`Escape`&&(this.open=!1)}}static{this.styles=n`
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
  `}get items(){return Array.from(this.children).filter(e=>e instanceof y)}get selected(){let e=this.items.filter(e=>e.selected);return this.multi?e:e[0]??null}get index(){if(this.multi){let e=new Set;return this.items.forEach((t,n)=>{t.selected&&e.add(n)}),e}return this.items.findIndex(e=>e.selected)}show(){this.open=!0}close(){this.open=!1}select(e){this.listEl?.select(e)}disconnectedCallback(){super.disconnectedCallback(),this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown),document.removeEventListener(`keydown`,this.handleDocumentKeydown)}updated(e){e.has(`open`)?this.open?(this.startPositioning(),document.addEventListener(`pointerdown`,this.handleDocumentPointerDown),document.addEventListener(`keydown`,this.handleDocumentKeydown),this.dispatchEvent(new CustomEvent(`opened`,{bubbles:!0,composed:!0}))):(this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown),document.removeEventListener(`keydown`,this.handleDocumentKeydown),e.get(`open`)===!0&&this.dispatchEvent(new CustomEvent(`closed`,{bubbles:!0,composed:!0}))):this.open&&(e.has(`anchor`)||e.has(`placement`)||e.has(`fullwidth`))&&this.startPositioning()}startPositioning(){this.stopPositioning();let e=this.surfaceEl;if(!e||!this.anchor)return;let t=this.anchor,n=()=>{if(this.fullwidth){let n=`${t.getBoundingClientRect().width}px`;e.style.width=n,e.style.minWidth=n}else e.style.width=``,e.style.minWidth=``;g(t,e,{placement:this.placement,strategy:`fixed`,middleware:[p(4),v(),h({padding:8})]}).then(({x:t,y:n})=>{e.style.left=`${t}px`,e.style.top=`${n}px`})};this.cleanupAutoUpdate=f(t,e,n),n()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}handleAction(e){this.multi||(this.open=!1),this.dispatchEvent(new CustomEvent(`action`,{detail:e.detail,bubbles:!0,composed:!0}))}render(){let e=this.anchor?``:`inline`;return i`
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
    `}};C([a({type:Boolean,reflect:!0})],T.prototype,`open`,void 0),C([a({attribute:!1})],T.prototype,`anchor`,void 0),C([a({type:String,reflect:!0})],T.prototype,`placement`,void 0),C([a({type:Boolean,reflect:!0})],T.prototype,`multi`,void 0),C([a({type:Boolean,reflect:!0})],T.prototype,`activatable`,void 0),C([a({type:Boolean,reflect:!0})],T.prototype,`fullwidth`,void 0),C([a({type:Boolean,attribute:`stay-open-on-body-click`})],T.prototype,`stayOpenOnBodyClick`,void 0),C([a({type:String,attribute:`inner-role`})],T.prototype,`innerRole`,void 0),C([a({type:String,attribute:`inner-aria-label`})],T.prototype,`innerAriaLabel`,void 0),C([u(`.surface`)],T.prototype,`surfaceEl`,void 0),C([u(`fwc-list`)],T.prototype,`listEl`,void 0);function E(){m(),typeof customElements<`u`&&!customElements.get(`fwc-menu`)&&customElements.define(w,T)}var D=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},O=`fwc-select`,k=class extends o{constructor(){super(...arguments),this.label=``,this.value=``,this.name=``,this.placeholder=``,this.outlined=!1,this.dense=!1,this.disabled=!1,this.required=!1,this.invalid=!1,this.helper=``,this.validationMessage=``,this.menuOpen=!1,this.selectedText=``,this.handleItemSelected=e=>{let t=e.detail?.item??(e.target instanceof y?e.target:null);if(!t)return;let n=this.items.indexOf(t);n<0||(e.stopPropagation(),this.selectItemAtIndex(n,!0))}}static{this.styles=n`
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
  `}get items(){return Array.from(this.children).filter(e=>e instanceof y)}get index(){return this.items.findIndex(e=>e.selected)}connectedCallback(){super.connectedCallback(),this.addEventListener(`request-selected`,this.handleItemSelected)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`request-selected`,this.handleItemSelected)}firstUpdated(){this.syncSelectionFromValue()}updated(e){e.has(`value`)&&this.syncSelectionFromValue()}syncSelectionFromValue(){let e=this.items,t;for(let n of e){let e=n.selected||n.hasAttribute(`selected`),r=this.value===``?e:n.value===this.value;n.selected=r,r&&!t&&(t=n)}let n=t?.text||t?.textContent?.trim()||``;this.selectedText=n,t&&this.value===``&&(this.value=t.value||n)}handleTriggerClick(){this.disabled||(this.menuOpen=!this.menuOpen)}handleTriggerKeydown(e){this.disabled||(e.key===`ArrowDown`||e.key===`Enter`||e.key===` `?(e.preventDefault(),this.menuOpen=!0):e.key===`Escape`&&(this.menuOpen=!1))}selectItemAtIndex(e,t){let n=this.items,r=n[e];if(!r)return;n.forEach((t,n)=>{t.selected=n===e});let i=r.text||r.textContent?.trim()||``;if(this.value=r.value||i,this.selectedText=i,this.menuOpen=!1,t){let t={value:this.value,index:e};this.dispatchEvent(new CustomEvent(`selected`,{detail:t,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`change`,{detail:t,bubbles:!0,composed:!0}))}}handleMenuSelected(e){e.stopPropagation();let t=e.detail?.diff?.added,n=Array.isArray(t)&&t.length>0?t[0]:typeof e.detail?.index==`number`?e.detail.index:e.detail?.index instanceof Set?[...e.detail.index][0]:-1;typeof n==`number`&&n>=0&&this.selectItemAtIndex(n,!0)}handleMenuClosed(){this.menuOpen=!1}render(){let t=this.invalid&&this.validationMessage?this.validationMessage:this.helper;return i`
      ${this.label?i`<span class="label" part="label">${this.label}${this.required?` *`:``}</span>`:e}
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
        ${this.icon?i`<fwc-icon name=${this.icon}></fwc-icon>`:e}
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
      ${t?i`<span class="helper" part="helper">${t}</span>`:e}
    `}};D([a({type:String})],k.prototype,`label`,void 0),D([a({type:String,reflect:!0})],k.prototype,`value`,void 0),D([a({type:String})],k.prototype,`name`,void 0),D([a({type:String})],k.prototype,`placeholder`,void 0),D([a({type:Boolean,reflect:!0})],k.prototype,`outlined`,void 0),D([a({type:Boolean,reflect:!0})],k.prototype,`dense`,void 0),D([a({type:Boolean,reflect:!0})],k.prototype,`disabled`,void 0),D([a({type:Boolean,reflect:!0})],k.prototype,`required`,void 0),D([a({type:Boolean,reflect:!0})],k.prototype,`invalid`,void 0),D([a({type:String})],k.prototype,`helper`,void 0),D([a({type:String,attribute:`validation-message`})],k.prototype,`validationMessage`,void 0),D([a({type:String})],k.prototype,`icon`,void 0),D([t()],k.prototype,`menuOpen`,void 0),D([t()],k.prototype,`selectedText`,void 0),D([u(`.trigger`)],k.prototype,`triggerEl`,void 0);function A(){s(),E(),typeof customElements<`u`&&!customElements.get(`fwc-select`)&&customElements.define(O,k)}A();var j=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},M=`fwc-divider`,N=class extends o{constructor(){super(...arguments),this.orientation=`horizontal`,this.variant=`full`,this.spacing=`medium`,this.color=`subtle`}static{this.styles=n`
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
  `}render(){return i`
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
    `}};j([a({type:String,reflect:!0})],N.prototype,`orientation`,void 0),j([a({type:String,reflect:!0})],N.prototype,`variant`,void 0),j([a({type:String,reflect:!0})],N.prototype,`spacing`,void 0),j([a({type:String,reflect:!0})],N.prototype,`color`,void 0);function P(){typeof customElements<`u`&&!customElements.get(`fwc-divider`)&&customElements.define(M,N)}P();var F=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},I=`fwc-textarea`,L=class extends o{constructor(){super(...arguments),this.outlined=!1,this.invalid=!1,this.name=``,this.value=``,this.rows=3,this.variant=`filled`,this.helperPersistent=!1,this.errorMessage=``,this.disabled=!1,this.readonly=!1,this.required=!1,this.charCounter=!1,this.resize=`vertical`,this.isFocused=!1,this.validationError=``,this.textareaId=`fusion-textarea-${Math.random().toString(36).slice(2,9)}`}static{this.styles=n`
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
  `}static get observedAttributes(){return[...super.observedAttributes,`errormessage`,`validationmessage`,`validation-message`,`charcounter`,`maxlength`,`helperpersistent`]}attributeChangedCallback(e,t,n){if(e===`errormessage`||e===`validationmessage`||e===`validation-message`)this.errorMessage=n??``;else if(e===`charcounter`)this.charCounter=n!==null&&n!==`false`;else if(e===`maxlength`){let e=n===null?NaN:Number(n);this.maxLength=Number.isFinite(e)?e:void 0}else e===`helperpersistent`&&(this.helperPersistent=n!==null&&n!==`false`);super.attributeChangedCallback(e,t,n)}focus(e){this.textareaEl?.focus(e)}setCustomValidity(e){this.textareaEl?.setCustomValidity(e),this.validationError=e}clearValidity(){this.textareaEl?.setCustomValidity(``),this.validationError=``}checkValidity(){if(!this.textareaEl)return!this.errorMessage&&!this.validationError;let e=this.textareaEl.checkValidity();return this.validationError=e?``:this.textareaEl.validationMessage,e}reportValidity(){let e=this.checkValidity();return e||this.dispatchEvent(new Event(`invalid`,{bubbles:!1,composed:!0})),e}updated(e){e.has(`errorMessage`)&&this.setCustomValidity(this.errorMessage)}handleInput(e){let t=e.target;this.value=t.value,this.validationError&&!this.errorMessage&&this.checkValidity(),this.dispatchEvent(new Event(`input`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-input`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleChange(e){let t=e.target;this.value=t.value,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-change`,{detail:{value:this.value},bubbles:!0,composed:!0}))}handleBlur(){this.isFocused=!1,this.reportValidity()}render(){let t=this.errorMessage||this.validationError,n=!!(this.invalid||t),r=n||this.helperPersistent||this.isFocused,a=n?t:r?this.helper??``:``,o=this.charCounter&&typeof this.maxLength==`number`,s=!!a||o;return i`
      ${this.label?i`<label class="label" part="label" for=${this.textareaId}>${this.label}</label>`:e}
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
      ${s?i`
              <div class="meta" part="meta" data-invalid=${String(n)}>
                <span>${a}</span>
                ${o?i`<span>${this.value.length} / ${this.maxLength}</span>`:e}
              </div>
            `:e}
    `}};F([a({type:Boolean,reflect:!0})],L.prototype,`outlined`,void 0),F([a({type:Boolean,reflect:!0})],L.prototype,`invalid`,void 0),F([a({type:String,reflect:!0})],L.prototype,`name`,void 0),F([a({type:String})],L.prototype,`value`,void 0),F([a({type:Number})],L.prototype,`rows`,void 0),F([a({type:Number})],L.prototype,`cols`,void 0),F([a({type:String,reflect:!0})],L.prototype,`variant`,void 0),F([a({type:String})],L.prototype,`label`,void 0),F([a({type:String})],L.prototype,`placeholder`,void 0),F([a({type:String})],L.prototype,`helper`,void 0),F([a({type:Boolean,attribute:`helper-persistent`,reflect:!0})],L.prototype,`helperPersistent`,void 0),F([a({type:String,attribute:`error-message`})],L.prototype,`errorMessage`,void 0),F([a({type:Boolean,reflect:!0})],L.prototype,`disabled`,void 0),F([a({type:Boolean,reflect:!0})],L.prototype,`readonly`,void 0),F([a({type:Boolean,reflect:!0})],L.prototype,`required`,void 0),F([a({type:Number,attribute:`max-length`})],L.prototype,`maxLength`,void 0),F([a({type:Boolean,attribute:`char-counter`})],L.prototype,`charCounter`,void 0),F([a({type:String})],L.prototype,`resize`,void 0),F([t()],L.prototype,`isFocused`,void 0),F([t()],L.prototype,`validationError`,void 0),F([u(`textarea`)],L.prototype,`textareaEl`,void 0);function R(){typeof customElements<`u`&&!customElements.get(`fwc-textarea`)&&customElements.define(I,L)}R(),_();export{P as a,w as c,S as d,N as i,T as l,L as n,O as o,M as r,k as s,I as t,E as u};