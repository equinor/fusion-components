import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Dp as n,Lp as r,Np as i,Op as a,a as o,ba as s,kp as c,r as l,xa as u}from"./fusion-icon.CHFsTmc7.js";import{t as d}from"./create-component.WATJux6N.js";import{t as f}from"./react.CV8pkG9t.js";import{a as ee,c as p,i as te,l as m,n as ne,o as h,r as re,s as ie,t as ae,u as oe}from"./switch.z6Y7Q7-C.js";import{t as se}from"./jsx-runtime.DeJmsdMv.js";import{A as ce,B as le,C as ue,D as de,E as fe,F as pe,I as me,L as he,M as ge,N as _e,O as ve,P as ye,R as be,S as xe,T as Se,V as Ce,_ as g,a as we,b as Te,c as Ee,d as De,f as Oe,g as ke,h as Ae,i as je,j as Me,k as Ne,l as Pe,m as Fe,n as Ie,o as Le,p as Re,r as ze,s as Be,t as Ve,u as He,v as Ue,w as We,x as Ge,y as Ke,z as qe}from"./textinput.CMM7I9Nm.js";import{D as Je,E as Ye,O as Xe,S as Ze,_ as Qe,b as $e,c as et,d as _,f as tt,g as nt,h as rt,i as it,k as v,l as at,m as ot,n as st,o as ct,p as lt,r as ut,s as dt,t as ft,u as pt,v as mt,x as ht,y as gt}from"./fusion-textinput.qtQ9L33P.js";import{n as _t,o as y,r as vt,t as yt}from"./unsafe-html.mffBDy01.js";import{d as bt,i as xt,l as St,o as Ct,s as wt,t as Tt,u as Et}from"./element.css.BJsVnC7Z.js";import{t as Dt}from"./popover.CFdP0Zn_.js";import{t as Ot}from"./icon.BwBFI5rV.js";import{t as kt}from"./clipboard.TX1oMr84.js";import{t as At}from"./ApiReference.BVOUGT1g.js";import{CodeTabs as jt}from"./CodeTabs.Brny4HHg.js";import{t as Mt}from"./EventLogStrip.B4x8EyIk.js";var b=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Nt=`fwc-avatar`,x=class extends c{constructor(){super(...arguments),this.alt=``,this.value=``,this.size=`medium`,this.color=`primary`,this.clickable=!1,this.border=!1,this.elevated=!1,this.disabled=!1,this.imageFailed=!1}static{this.styles=r`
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
    `}};b([a({type:String})],x.prototype,`src`,void 0),b([a({type:String})],x.prototype,`alt`,void 0),b([a({type:String})],x.prototype,`value`,void 0),b([a({type:String,reflect:!0})],x.prototype,`size`,void 0),b([a({type:String,reflect:!0})],x.prototype,`color`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`clickable`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`border`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`elevated`,void 0),b([a({type:Boolean,reflect:!0})],x.prototype,`disabled`,void 0),b([n()],x.prototype,`imageFailed`,void 0);function Pt(){typeof customElements<`u`&&!customElements.get(`fwc-avatar`)&&customElements.define(Nt,x)}Pt();var S=e(f(),1),Ft=d({tagName:Nt,elementClass:x,react:S,events:{onFusionClick:`fusion-click`}}),C=se();function It({variant:e,children:t,...n}){return(0,C.jsx)(`span`,{slot:`icon`,"data-variant":e,...n,children:t})}function Lt({children:e,...t}){return(0,C.jsx)(`span`,{...t,children:e})}function Rt({children:e,...t}){return(0,C.jsx)(`div`,{slot:`actions`,...t,children:e})}var zt=Object.assign(d({tagName:qe,elementClass:le,react:S,events:{onClose:`close`,onFusionClose:`fusion-close`}}),{Icon:It,Message:Lt,Actions:Rt});function Bt({children:e,...t}){return(0,C.jsx)(`div`,{slot:`header`,...t,children:e})}function Vt({children:e,style:t,...n}){return(0,C.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-4xs, 0.125rem)`,minWidth:0,...t},...n,children:e})}function Ht({children:e,...t}){return(0,C.jsx)(`div`,{...t,children:e})}function Ut({children:e,...t}){return(0,C.jsx)(`div`,{slot:`actions`,...t,children:e})}function Wt({children:e,...t}){return(0,C.jsx)(`div`,{slot:`media`,...t,children:e})}var Gt=Object.assign(d({tagName:he,elementClass:be,react:S,events:{onFusionClick:`fusion-click`}}),{Header:Bt,HeaderTitle:Vt,Content:Ht,Actions:Ut,Media:Wt}),Kt=class extends yt{};Kt.directiveName=`unsafeSVG`,Kt.resultType=2;var qt=vt(Kt),Jt=class e extends CustomEvent{static{this.eventName=`select`}constructor(t){super(e.eventName,t)}},Yt=`fusion-searchable-dropdown-connect`,Xt=class e extends CustomEvent{static{this.eventName=Yt}constructor(t){super(e.eventName,t)}},Zt=class{#e;#t;#n;#r;constructor(e){this._isOpen=!1,this.#n=``,this.#r=[],this.updateResolver=e=>{this.resolver=e,e?.initialResult&&(this.#r=e.initialResult),e?.closeHandler&&(this.#e=e.closeHandler),e&&this.task.run([this.#n]),this.#t.requestUpdate()},this._handleGlobalClick=e=>{(e.composedPath?.()??[]).includes(this.#t)||e.target&&e.target!==this.#t&&(this.isOpen=!1)},this._handleGlobalKeyUp=e=>{e.key===`Escape`?this.#t.textInputElement&&(this.isOpen=!1):e.key===`Tab`&&document.activeElement?.id!==this.#t.id&&(this.isOpen=!1)},this.closeClick=e=>{if(e.type===`keydown`){let t=e;if(t.key!==`Enter`&&t.key!==`Space`&&t.key!==` `)return;this.#t.trailingIconElement?.blur()}this.#t.textInputElement?.blur(),this.#t.selectedItems.clear(),this.setHostValue(),this.#n=``,this.isOpen=!1,this.#e&&this.#e(e);let t=new CustomEvent(`dropdownClosed`,{detail:{date:Date.now()},bubbles:!0,composed:!0});this.#t.dispatchEvent(t)},this.#t=e,this.#t.addController(this),this.handleSelect=this.handleSelect.bind(this),this.handleKeyup=this.handleKeyup.bind(this),this.task=new wt(this.#t,async([e])=>{if(!this.resolver?.searchQuery)return[];let t;return e?(t=await this.resolver.searchQuery(e),t.length||(t=[{id:`no-result`,title:this.#t.noContentText,isDisabled:!0}])):t=this.#r.length?this.#r:[{id:`initial`,title:this.#t.initialText,isDisabled:!0}],this.result=t,t},()=>[this.#n])}hostConnected(){requestAnimationFrame(()=>{this.#t.textInputElement&&this.#t.autofocus&&this.#t.textInputElement.focus()});let e=new Xt({detail:{disconnectedCallback:e=>{this.disconnectProvider=e},updateResolver:this.updateResolver},bubbles:!0,composed:!0,cancelable:!1});this.#t.dispatchEvent(e),document.body.addEventListener(`click`,this._handleGlobalClick)}hostDisconnected(){this.disconnectProvider&&this.disconnectProvider(),this.timer&&clearTimeout(this.timer),document.body.removeEventListener(`click`,this._handleGlobalClick),document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp)}updateSelectedByProp(){let{selectedId:e}=this.#t;if(this.#t.selectedItems.clear(),e){let t=this.flatResult.find(t=>t.id===e);t&&this.#t.selectedItems.add(t.id)}this.setHostValue()}setHostValue(){this.#t.value=this.allSelectedItems.map(e=>e.title).join(`, `)}get allSelectedItems(){return this.flatResult.filter(e=>this.#t.selectedItems.has(e.id))}get flatResult(){return this.result?this.result.reduce((e,t)=>t.type===`divider`?e:t.type===`section`&&t.children?(e.push(...t.children),e):(e.push(t),e),[]):[]}handleSelect(e){if(e.stopPropagation(),e.explicitOriginalTarget&&e.explicitOriginalTarget.type===`checkbox`)return;let t=this.flatResult;if(!t.length)return;let n=t[e.detail.index];if(!n?.id)return;let{id:r}=n;this.#t.selectedItems.has(r)?this.#t.selectedItems.delete(r):(this.#t.multiple||this.#t.selectedItems.clear(),this.#t.selectedItems.add(r)),this.setHostValue(),this.#t.multiple||(this.isOpen=!1),this.#t.dispatchEvent(new Jt({detail:{selected:this.allSelectedItems},bubbles:!0,composed:!0}))}set isOpen(e){this._isOpen=e,this.#t.selectedItems.size&&this.task.run(),this._isOpen?document.body.addEventListener(`keyup`,this._handleGlobalKeyUp):(document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp),this.#t.textInputElement?.blur()),this.#t.requestUpdate()}get isOpen(){return this._isOpen}handleKeyup(e){let t=e.target;if(e.key===`ArrowDown`||e.key===`Enter`){this._isOpen&&this.result?.length&&this.#t.listElement?.focusItemAtIndex(0);return}this.timer&&clearTimeout(this.timer);let n=(t?.value??``).trim().toLowerCase();this.timer=setTimeout(()=>{this.#n=n,this.#t.requestUpdate()},250)}search(e){return this.#n=e.trim().toLowerCase(),this.task.run([this.#n])}},Qt=`fwc-searchable-dropdown-provider`,$t=class extends c{#e;#t;get resolver(){return this.#e}set resolver(e){this.#e=e,this.connectResolver(e)}constructor(){super(),this.#t=new Set,this.handleConnect=e=>{e.stopPropagation();let{updateResolver:t,disconnectedCallback:n}=e.detail;this.#t.add(t),n(()=>{this.#t.delete(t)}),t(this.#e)},this.addEventListener(Yt,this.handleConnect)}connectedCallback(){super.connectedCallback(),this.addEventListener(Yt,this.handleConnect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(Yt,this.handleConnect)}connectResolver(e){this.#e=e;for(let t of this.#t)t(e)}render(){return i`<slot></slot>`}};function en(){typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown-provider`)&&customElements.define(Qt,$t)}var w=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},tn=`fwc-searchable-dropdown`,T=class extends c{static{this.styles=[Tt]}static get observedAttributes(){return[...super.observedAttributes,`select-text-on-focus`,`leading-icon`,`trailing-icon`,`dropdown-height`,`initial-text`,`no-content-text`,`selected-id`]}attributeChangedCallback(e,t,n){e===`select-text-on-focus`?this.selectTextOnFocus=n!==null&&n!==`false`:e===`leading-icon`&&n!==null?this.leadingIcon=n:e===`trailing-icon`&&n!==null?this.trailingIcon=n:e===`dropdown-height`&&n!==null?this.dropdownHeight=n:e===`initial-text`&&n!==null?this.initialText=n:e===`no-content-text`&&n!==null?this.noContentText=n:e===`selected-id`&&(this.selectedId=n??void 0),super.attributeChangedCallback(e,t,n)}constructor(){super(),this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=``,this.trailingIcon=`close`,this.value=``,this.variant=`page`,this.selectedItems=new Set,this.controller=new Zt(this)}updated(e){super.updated(e),e.has(`resolver`)&&this.resolver&&this.controller.updateResolver(this.resolver),e.has(`selectedId`)&&this.controller.updateSelectedByProp()}renderResultItem(e){let n=!!e.subTitle,r=e.meta||this.meta,a=e.graphic||this.graphic;return e.type===`divider`?i`<fwc-divider color="medium"></fwc-divider>`:r===`check`?i`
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
    `}renderItemGraphic(e,n){return e?n===`inline-svg`?i`<span slot="graphic">${qt(e)}</span>`:n===`inline-html`?i`<span slot="graphic">${_t(e)}</span>`:i`<fwc-icon slot="graphic" icon=${e}></fwc-icon>`:t}renderItemMeta(e,n){return e?n===`inline-svg`?i`<span slot="meta">${qt(e)}</span>`:n===`inline-html`?i`<span slot="meta">${_t(e)}</span>`:i`<fwc-icon slot="meta" icon=${e}></fwc-icon>`:t}renderResult(e){return i`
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
    `}};w([a({type:Boolean,reflect:!0})],T.prototype,`autofocus`,void 0),w([a({type:Boolean})],T.prototype,`selectTextOnFocus`,void 0),w([a({type:Boolean})],T.prototype,`disabled`,void 0),w([a({type:String})],T.prototype,`dropdownHeight`,void 0),w([a({type:String})],T.prototype,`graphic`,void 0),w([a({type:String})],T.prototype,`initialText`,void 0),w([a({type:String})],T.prototype,`noContentText`,void 0),w([a({type:String})],T.prototype,`label`,void 0),w([a({type:String})],T.prototype,`leadingIcon`,void 0),w([a({type:String})],T.prototype,`meta`,void 0),w([a({type:Boolean})],T.prototype,`multiple`,void 0),w([a({type:String})],T.prototype,`placeholder`,void 0),w([a({type:String})],T.prototype,`selectedId`,void 0),w([a({type:String})],T.prototype,`trailingIcon`,void 0),w([a({type:String})],T.prototype,`value`,void 0),w([a({type:String})],T.prototype,`variant`,void 0),w([a({attribute:!1})],T.prototype,`resolver`,void 0),w([y(`fwc-textinput`)],T.prototype,`textInputElement`,void 0),w([y(`fwc-list`)],T.prototype,`listElement`,void 0),w([y(`fwc-icon[slot="trailing"]`)],T.prototype,`trailingIconElement`,void 0);function nn(){Me(),l(),lt(),xt(),ut(),en(),typeof customElements<`u`&&!customElements.get(`fwc-searchable-dropdown`)&&customElements.define(tn,T)}var rn=`ctx-selector-clear`,an=class e extends CustomEvent{static{this.eventName=rn}constructor(t={date:Date.now()}){super(e.eventName,{bubbles:!0,composed:!0,cancelable:!0,detail:t})}},on={id:`default-context-placeholder`,title:`Select Context`,subTitle:`Context`,graphic:`list`,isDisabled:!0},E=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},sn=`fwc-context-selector`,D=class extends c{constructor(){super(...arguments),this.open=!1,this.autofocus=!1,this.selectTextOnFocus=!1,this.disabled=!1,this.dropdownHeight=`250px`,this.initialText=`Start typing to search`,this.noContentText=`No results found`,this.leadingIcon=`search`,this.multiple=!1,this.placeholder=`Search context...`,this.trailingIcon=`close`,this.value=``,this.variant=`header`,this.activeItem=on,this._handleExternalClear=e=>{(e.composedPath?.()??[]).includes(this)||(this.activeItem=on,this.open=!1)},this._handleDocumentClick=e=>{this.open&&((e.composedPath?.()??[]).includes(this)||(this.open=!1))},this._handleDocumentKeydown=e=>{this.open&&e.key===`Escape`&&(this.open=!1)},this._openSearch=e=>{e.stopPropagation(),this.disabled||(this.open=!0)},this._handleDropdownSelect=e=>{let t=e.detail?.selected?.[0];t&&(this.activeItem=t),this.open=!1},this._handleDropdownClosed=()=>{this.open=!1},this._handleDropdownInput=()=>{let e=this.dropdownElement;if(!e)return;this.#e&&clearTimeout(this.#e);let t=e.value;this.#e=setTimeout(()=>{e.controller.search(t)},150)}}static{this.styles=r`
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
  `}#e;connectedCallback(){super.connectedCallback(),document.addEventListener(rn,this._handleExternalClear),document.addEventListener(`click`,this._handleDocumentClick),document.addEventListener(`keydown`,this._handleDocumentKeydown)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(rn,this._handleExternalClear),document.removeEventListener(`click`,this._handleDocumentClick),document.removeEventListener(`keydown`,this._handleDocumentKeydown),this.#e&&clearTimeout(this.#e)}willUpdate(e){super.willUpdate(e),e.has(`previewItem`)&&(this.activeItem=this.previewItem??on)}async updated(e){if(super.updated(e),e.has(`open`)&&this.open){await this.updateComplete;let e=this.dropdownElement;e&&(await e.updateComplete,e.controller.isOpen=!0,e.textInputElement?.focus())}}clear(e){e?.stopPropagation(),this.activeItem=on,this.open=!1,this.dropdownElement&&(this.dropdownElement.selectedItems.clear(),this.dropdownElement.value=``),this.dispatchEvent(new an({date:Date.now()}))}render(){let e=!(!this.activeItem||this.activeItem.isDisabled);return this.open?i`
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
              ${this.activeItem.title??on.title}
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
    `}};E([a({attribute:!1})],D.prototype,`previewItem`,void 0),E([a({type:Boolean,reflect:!0})],D.prototype,`open`,void 0),E([a({type:Boolean,reflect:!0})],D.prototype,`autofocus`,void 0),E([a({type:Boolean,attribute:`select-text-on-focus`})],D.prototype,`selectTextOnFocus`,void 0),E([a({type:Boolean,reflect:!0})],D.prototype,`disabled`,void 0),E([a({type:String,attribute:`dropdown-height`})],D.prototype,`dropdownHeight`,void 0),E([a({type:String})],D.prototype,`graphic`,void 0),E([a({type:String,attribute:`initial-text`})],D.prototype,`initialText`,void 0),E([a({type:String,attribute:`no-content-text`})],D.prototype,`noContentText`,void 0),E([a({type:String})],D.prototype,`label`,void 0),E([a({type:String,attribute:`leading-icon`})],D.prototype,`leadingIcon`,void 0),E([a({type:String})],D.prototype,`meta`,void 0),E([a({type:Boolean})],D.prototype,`multiple`,void 0),E([a({type:String})],D.prototype,`placeholder`,void 0),E([a({type:String,attribute:`selected-id`})],D.prototype,`selectedId`,void 0),E([a({type:String,attribute:`trailing-icon`})],D.prototype,`trailingIcon`,void 0),E([a({type:String})],D.prototype,`value`,void 0),E([a({type:String})],D.prototype,`variant`,void 0),E([a({attribute:!1})],D.prototype,`resolver`,void 0),E([n()],D.prototype,`activeItem`,void 0),E([y(`fwc-searchable-dropdown`)],D.prototype,`dropdownElement`,void 0);function cn(){l(),nn(),typeof customElements<`u`&&!customElements.get(`fwc-context-selector`)&&customElements.define(sn,D)}cn(),en(),nn();var ln=d({tagName:Qt,elementClass:$t,react:S}),un=d({tagName:tn,elementClass:T,react:S,events:{onSelect:`select`}});function dn({resolver:e,children:t}){return(0,C.jsx)(ln,{resolver:e,children:t})}var fn=d({tagName:sn,elementClass:D,react:S,events:{onSelect:`select`,onClearContext:rn,onDropdownClosed:`dropdownClosed`}}),pn=6048e5,mn=864e5,hn=43200,gn=1440,_n=Symbol.for(`constructDateFrom`);function vn(e,t){return typeof e==`function`?e(t):e&&typeof e==`object`&&_n in e?e[_n](t):e instanceof Date?new e.constructor(t):new Date(t)}function O(e,t){return vn(t||e,e)}var yn={};function bn(){return yn}function xn(e,t){let n=bn(),r=t?.weekStartsOn??t?.locale?.options?.weekStartsOn??n.weekStartsOn??n.locale?.options?.weekStartsOn??0,i=O(e,t?.in),a=i.getDay(),o=(a<r?7:0)+a-r;return i.setDate(i.getDate()-o),i.setHours(0,0,0,0),i}function Sn(e,t){return xn(e,{...t,weekStartsOn:1})}function Cn(e,t){let n=O(e,t?.in),r=n.getFullYear(),i=vn(n,0);i.setFullYear(r+1,0,4),i.setHours(0,0,0,0);let a=Sn(i),o=vn(n,0);o.setFullYear(r,0,4),o.setHours(0,0,0,0);let s=Sn(o);return n.getTime()>=a.getTime()?r+1:n.getTime()>=s.getTime()?r:r-1}function wn(e){let t=O(e),n=new Date(Date.UTC(t.getFullYear(),t.getMonth(),t.getDate(),t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()));return n.setUTCFullYear(t.getFullYear()),+e-n}function Tn(e,...t){let n=vn.bind(null,e||t.find(e=>typeof e==`object`));return t.map(n)}function En(e,t){let n=O(e,t?.in);return n.setHours(0,0,0,0),n}function Dn(e,t,n){let[r,i]=Tn(n?.in,e,t),a=En(r),o=En(i),s=+a-wn(a),c=+o-wn(o);return Math.round((s-c)/mn)}function On(e,t){let n=Cn(e,t),r=vn(t?.in||e,0);return r.setFullYear(n,0,4),r.setHours(0,0,0,0),Sn(r)}function kn(e,t){let n=+O(e)-O(t);return n<0?-1:n>0?1:n}function An(e){return e instanceof Date||typeof e==`object`&&Object.prototype.toString.call(e)===`[object Date]`}function jn(e){return!(!An(e)&&typeof e!=`number`||isNaN(+O(e)))}function Mn(e,t,n){let[r,i]=Tn(n?.in,e,t),a=r.getFullYear()-i.getFullYear(),o=r.getMonth()-i.getMonth();return a*12+o}function Nn(e){return t=>{let n=(e?Math[e]:Math.trunc)(t);return n===0?0:n}}function Pn(e,t){return+O(e)-O(t)}function Fn(e,t){let n=O(e,t?.in);return n.setHours(23,59,59,999),n}function In(e,t){let n=O(e,t?.in),r=n.getMonth();return n.setFullYear(n.getFullYear(),r+1,0),n.setHours(23,59,59,999),n}function Ln(e,t){let n=O(e,t?.in);return+Fn(n,t)==+In(n,t)}function Rn(e,t,n){let[r,i,a]=Tn(n?.in,e,e,t),o=kn(i,a),s=Math.abs(Mn(i,a));if(s<1)return 0;i.getMonth()===1&&i.getDate()>27&&i.setDate(30),i.setMonth(i.getMonth()-o*s);let c=kn(i,a)===-o;Ln(r)&&s===1&&kn(r,a)===1&&(c=!1);let l=o*(s-+c);return l===0?0:l}function zn(e,t,n){let r=Pn(e,t)/1e3;return Nn(n?.roundingMethod)(r)}function Bn(e,t){let n=O(e,t?.in);return n.setFullYear(n.getFullYear(),0,1),n.setHours(0,0,0,0),n}var Vn={lessThanXSeconds:{one:`less than a second`,other:`less than {{count}} seconds`},xSeconds:{one:`1 second`,other:`{{count}} seconds`},halfAMinute:`half a minute`,lessThanXMinutes:{one:`less than a minute`,other:`less than {{count}} minutes`},xMinutes:{one:`1 minute`,other:`{{count}} minutes`},aboutXHours:{one:`about 1 hour`,other:`about {{count}} hours`},xHours:{one:`1 hour`,other:`{{count}} hours`},xDays:{one:`1 day`,other:`{{count}} days`},aboutXWeeks:{one:`about 1 week`,other:`about {{count}} weeks`},xWeeks:{one:`1 week`,other:`{{count}} weeks`},aboutXMonths:{one:`about 1 month`,other:`about {{count}} months`},xMonths:{one:`1 month`,other:`{{count}} months`},aboutXYears:{one:`about 1 year`,other:`about {{count}} years`},xYears:{one:`1 year`,other:`{{count}} years`},overXYears:{one:`over 1 year`,other:`over {{count}} years`},almostXYears:{one:`almost 1 year`,other:`almost {{count}} years`}},Hn=(e,t,n)=>{let r,i=Vn[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,t.toString()),n?.addSuffix?n.comparison&&n.comparison>0?`in `+r:r+` ago`:r};function Un(e){return(t={})=>{let n=t.width?String(t.width):e.defaultWidth;return e.formats[n]||e.formats[e.defaultWidth]}}var Wn={date:Un({formats:{full:`EEEE, MMMM do, y`,long:`MMMM do, y`,medium:`MMM d, y`,short:`MM/dd/yyyy`},defaultWidth:`full`}),time:Un({formats:{full:`h:mm:ss a zzzz`,long:`h:mm:ss a z`,medium:`h:mm:ss a`,short:`h:mm a`},defaultWidth:`full`}),dateTime:Un({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},Gn={lastWeek:`'last' eeee 'at' p`,yesterday:`'yesterday at' p`,today:`'today at' p`,tomorrow:`'tomorrow at' p`,nextWeek:`eeee 'at' p`,other:`P`},Kn=(e,t,n,r)=>Gn[e];function k(e){return(t,n)=>{let r=n?.context?String(n.context):`standalone`,i;if(r===`formatting`&&e.formattingValues){let t=e.defaultFormattingWidth||e.defaultWidth,r=n?.width?String(n.width):t;i=e.formattingValues[r]||e.formattingValues[t]}else{let t=e.defaultWidth,r=n?.width?String(n.width):e.defaultWidth;i=e.values[r]||e.values[t]}let a=e.argumentCallback?e.argumentCallback(t):t;return i[a]}}var qn={ordinalNumber:(e,t)=>{let n=Number(e),r=n%100;if(r>20||r<10)switch(r%10){case 1:return n+`st`;case 2:return n+`nd`;case 3:return n+`rd`}return n+`th`},era:k({values:{narrow:[`B`,`A`],abbreviated:[`BC`,`AD`],wide:[`Before Christ`,`Anno Domini`]},defaultWidth:`wide`}),quarter:k({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1st quarter`,`2nd quarter`,`3rd quarter`,`4th quarter`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:k({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],wide:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`]},defaultWidth:`wide`}),day:k({values:{narrow:[`S`,`M`,`T`,`W`,`T`,`F`,`S`],short:[`Su`,`Mo`,`Tu`,`We`,`Th`,`Fr`,`Sa`],abbreviated:[`Sun`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`],wide:[`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]},defaultWidth:`wide`}),dayPeriod:k({values:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`}},defaultWidth:`wide`,formattingValues:{narrow:{am:`a`,pm:`p`,midnight:`mi`,noon:`n`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},abbreviated:{am:`AM`,pm:`PM`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnight`,noon:`noon`,morning:`in the morning`,afternoon:`in the afternoon`,evening:`in the evening`,night:`at night`}},defaultFormattingWidth:`wide`})};function A(e){return(t,n={})=>{let r=n.width,i=r&&e.matchPatterns[r]||e.matchPatterns[e.defaultMatchWidth],a=t.match(i);if(!a)return null;let o=a[0],s=r&&e.parsePatterns[r]||e.parsePatterns[e.defaultParseWidth],c=Array.isArray(s)?Yn(s,e=>e.test(o)):Jn(s,e=>e.test(o)),l;l=e.valueCallback?e.valueCallback(c):c,l=n.valueCallback?n.valueCallback(l):l;let u=t.slice(o.length);return{value:l,rest:u}}}function Jn(e,t){for(let n in e)if(Object.prototype.hasOwnProperty.call(e,n)&&t(e[n]))return n}function Yn(e,t){for(let n=0;n<e.length;n++)if(t(e[n]))return n}function Xn(e){return(t,n={})=>{let r=t.match(e.matchPattern);if(!r)return null;let i=r[0],a=t.match(e.parsePattern);if(!a)return null;let o=e.valueCallback?e.valueCallback(a[0]):a[0];o=n.valueCallback?n.valueCallback(o):o;let s=t.slice(i.length);return{value:o,rest:s}}}var Zn={ordinalNumber:Xn({matchPattern:/^(\d+)(th|st|nd|rd)?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:A({matchPatterns:{narrow:/^(b|a)/i,abbreviated:/^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,wide:/^(before christ|before common era|anno domini|common era)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^b/i,/^(a|c)/i]},defaultParseWidth:`any`}),quarter:A({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](th|st|nd|rd)? quarter/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:A({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,wide:/^(january|february|march|april|may|june|july|august|september|october|november|december)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^may/i,/^jun/i,/^jul/i,/^au/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:A({matchPatterns:{narrow:/^[smtwf]/i,short:/^(su|mo|tu|we|th|fr|sa)/i,abbreviated:/^(sun|mon|tue|wed|thu|fri|sat)/i,wide:/^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^s/i,/^m/i,/^t/i,/^w/i,/^t/i,/^f/i,/^s/i],any:[/^su/i,/^m/i,/^tu/i,/^w/i,/^th/i,/^f/i,/^sa/i]},defaultParseWidth:`any`}),dayPeriod:A({matchPatterns:{narrow:/^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,any:/^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a/i,pm:/^p/i,midnight:/^mi/i,noon:/^no/i,morning:/morning/i,afternoon:/afternoon/i,evening:/evening/i,night:/night/i}},defaultParseWidth:`any`})},Qn={code:`en-US`,formatDistance:Hn,formatLong:Wn,formatRelative:Kn,localize:qn,match:Zn,options:{weekStartsOn:0,firstWeekContainsDate:1}};function $n(e,t){let n=O(e,t?.in);return Dn(n,Bn(n))+1}function er(e,t){let n=O(e,t?.in),r=+Sn(n)-On(n);return Math.round(r/pn)+1}function tr(e,t){let n=O(e,t?.in),r=n.getFullYear(),i=bn(),a=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??i.firstWeekContainsDate??i.locale?.options?.firstWeekContainsDate??1,o=vn(t?.in||e,0);o.setFullYear(r+1,0,a),o.setHours(0,0,0,0);let s=xn(o,t),c=vn(t?.in||e,0);c.setFullYear(r,0,a),c.setHours(0,0,0,0);let l=xn(c,t);return+n>=+s?r+1:+n>=+l?r:r-1}function nr(e,t){let n=bn(),r=t?.firstWeekContainsDate??t?.locale?.options?.firstWeekContainsDate??n.firstWeekContainsDate??n.locale?.options?.firstWeekContainsDate??1,i=tr(e,t),a=vn(t?.in||e,0);return a.setFullYear(i,0,r),a.setHours(0,0,0,0),xn(a,t)}function rr(e,t){let n=O(e,t?.in),r=+xn(n,t)-nr(n,t);return Math.round(r/pn)+1}function j(e,t){return(e<0?`-`:``)+Math.abs(e).toString().padStart(t,`0`)}var ir={y(e,t){let n=e.getFullYear(),r=n>0?n:1-n;return j(t===`yy`?r%100:r,t.length)},M(e,t){let n=e.getMonth();return t===`M`?String(n+1):j(n+1,2)},d(e,t){return j(e.getDate(),t.length)},a(e,t){let n=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.toUpperCase();case`aaa`:return n;case`aaaaa`:return n[0];default:return n===`am`?`a.m.`:`p.m.`}},h(e,t){return j(e.getHours()%12||12,t.length)},H(e,t){return j(e.getHours(),t.length)},m(e,t){return j(e.getMinutes(),t.length)},s(e,t){return j(e.getSeconds(),t.length)},S(e,t){let n=t.length,r=e.getMilliseconds();return j(Math.trunc(r*10**(n-3)),t.length)}},ar={am:`am`,pm:`pm`,midnight:`midnight`,noon:`noon`,morning:`morning`,afternoon:`afternoon`,evening:`evening`,night:`night`},or={G:function(e,t,n){let r=+(e.getFullYear()>0);switch(t){case`G`:case`GG`:case`GGG`:return n.era(r,{width:`abbreviated`});case`GGGGG`:return n.era(r,{width:`narrow`});default:return n.era(r,{width:`wide`})}},y:function(e,t,n){if(t===`yo`){let t=e.getFullYear(),r=t>0?t:1-t;return n.ordinalNumber(r,{unit:`year`})}return ir.y(e,t)},Y:function(e,t,n,r){let i=tr(e,r),a=i>0?i:1-i;return t===`YY`?j(a%100,2):t===`Yo`?n.ordinalNumber(a,{unit:`year`}):j(a,t.length)},R:function(e,t){return j(Cn(e),t.length)},u:function(e,t){return j(e.getFullYear(),t.length)},Q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`Q`:return String(r);case`QQ`:return j(r,2);case`Qo`:return n.ordinalNumber(r,{unit:`quarter`});case`QQQ`:return n.quarter(r,{width:`abbreviated`,context:`formatting`});case`QQQQQ`:return n.quarter(r,{width:`narrow`,context:`formatting`});default:return n.quarter(r,{width:`wide`,context:`formatting`})}},q:function(e,t,n){let r=Math.ceil((e.getMonth()+1)/3);switch(t){case`q`:return String(r);case`qq`:return j(r,2);case`qo`:return n.ordinalNumber(r,{unit:`quarter`});case`qqq`:return n.quarter(r,{width:`abbreviated`,context:`standalone`});case`qqqqq`:return n.quarter(r,{width:`narrow`,context:`standalone`});default:return n.quarter(r,{width:`wide`,context:`standalone`})}},M:function(e,t,n){let r=e.getMonth();switch(t){case`M`:case`MM`:return ir.M(e,t);case`Mo`:return n.ordinalNumber(r+1,{unit:`month`});case`MMM`:return n.month(r,{width:`abbreviated`,context:`formatting`});case`MMMMM`:return n.month(r,{width:`narrow`,context:`formatting`});default:return n.month(r,{width:`wide`,context:`formatting`})}},L:function(e,t,n){let r=e.getMonth();switch(t){case`L`:return String(r+1);case`LL`:return j(r+1,2);case`Lo`:return n.ordinalNumber(r+1,{unit:`month`});case`LLL`:return n.month(r,{width:`abbreviated`,context:`standalone`});case`LLLLL`:return n.month(r,{width:`narrow`,context:`standalone`});default:return n.month(r,{width:`wide`,context:`standalone`})}},w:function(e,t,n,r){let i=rr(e,r);return t===`wo`?n.ordinalNumber(i,{unit:`week`}):j(i,t.length)},I:function(e,t,n){let r=er(e);return t===`Io`?n.ordinalNumber(r,{unit:`week`}):j(r,t.length)},d:function(e,t,n){return t===`do`?n.ordinalNumber(e.getDate(),{unit:`date`}):ir.d(e,t)},D:function(e,t,n){let r=$n(e);return t===`Do`?n.ordinalNumber(r,{unit:`dayOfYear`}):j(r,t.length)},E:function(e,t,n){let r=e.getDay();switch(t){case`E`:case`EE`:case`EEE`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`EEEEE`:return n.day(r,{width:`narrow`,context:`formatting`});case`EEEEEE`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},e:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`e`:return String(a);case`ee`:return j(a,2);case`eo`:return n.ordinalNumber(a,{unit:`day`});case`eee`:return n.day(i,{width:`abbreviated`,context:`formatting`});case`eeeee`:return n.day(i,{width:`narrow`,context:`formatting`});case`eeeeee`:return n.day(i,{width:`short`,context:`formatting`});default:return n.day(i,{width:`wide`,context:`formatting`})}},c:function(e,t,n,r){let i=e.getDay(),a=(i-r.weekStartsOn+8)%7||7;switch(t){case`c`:return String(a);case`cc`:return j(a,t.length);case`co`:return n.ordinalNumber(a,{unit:`day`});case`ccc`:return n.day(i,{width:`abbreviated`,context:`standalone`});case`ccccc`:return n.day(i,{width:`narrow`,context:`standalone`});case`cccccc`:return n.day(i,{width:`short`,context:`standalone`});default:return n.day(i,{width:`wide`,context:`standalone`})}},i:function(e,t,n){let r=e.getDay(),i=r===0?7:r;switch(t){case`i`:return String(i);case`ii`:return j(i,t.length);case`io`:return n.ordinalNumber(i,{unit:`day`});case`iii`:return n.day(r,{width:`abbreviated`,context:`formatting`});case`iiiii`:return n.day(r,{width:`narrow`,context:`formatting`});case`iiiiii`:return n.day(r,{width:`short`,context:`formatting`});default:return n.day(r,{width:`wide`,context:`formatting`})}},a:function(e,t,n){let r=e.getHours()/12>=1?`pm`:`am`;switch(t){case`a`:case`aa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`});case`aaa`:return n.dayPeriod(r,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`aaaaa`:return n.dayPeriod(r,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(r,{width:`wide`,context:`formatting`})}},b:function(e,t,n){let r=e.getHours(),i;switch(i=r===12?ar.noon:r===0?ar.midnight:r/12>=1?`pm`:`am`,t){case`b`:case`bb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`bbb`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`}).toLowerCase();case`bbbbb`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},B:function(e,t,n){let r=e.getHours(),i;switch(i=r>=17?ar.evening:r>=12?ar.afternoon:r>=4?ar.morning:ar.night,t){case`B`:case`BB`:case`BBB`:return n.dayPeriod(i,{width:`abbreviated`,context:`formatting`});case`BBBBB`:return n.dayPeriod(i,{width:`narrow`,context:`formatting`});default:return n.dayPeriod(i,{width:`wide`,context:`formatting`})}},h:function(e,t,n){if(t===`ho`){let t=e.getHours()%12;return t===0&&(t=12),n.ordinalNumber(t,{unit:`hour`})}return ir.h(e,t)},H:function(e,t,n){return t===`Ho`?n.ordinalNumber(e.getHours(),{unit:`hour`}):ir.H(e,t)},K:function(e,t,n){let r=e.getHours()%12;return t===`Ko`?n.ordinalNumber(r,{unit:`hour`}):j(r,t.length)},k:function(e,t,n){let r=e.getHours();return r===0&&(r=24),t===`ko`?n.ordinalNumber(r,{unit:`hour`}):j(r,t.length)},m:function(e,t,n){return t===`mo`?n.ordinalNumber(e.getMinutes(),{unit:`minute`}):ir.m(e,t)},s:function(e,t,n){return t===`so`?n.ordinalNumber(e.getSeconds(),{unit:`second`}):ir.s(e,t)},S:function(e,t){return ir.S(e,t)},X:function(e,t,n){let r=e.getTimezoneOffset();if(r===0)return`Z`;switch(t){case`X`:return cr(r);case`XXXX`:case`XX`:return M(r);default:return M(r,`:`)}},x:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`x`:return cr(r);case`xxxx`:case`xx`:return M(r);default:return M(r,`:`)}},O:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`O`:case`OO`:case`OOO`:return`GMT`+sr(r,`:`);default:return`GMT`+M(r,`:`)}},z:function(e,t,n){let r=e.getTimezoneOffset();switch(t){case`z`:case`zz`:case`zzz`:return`GMT`+sr(r,`:`);default:return`GMT`+M(r,`:`)}},t:function(e,t,n){return j(Math.trunc(e/1e3),t.length)},T:function(e,t,n){return j(+e,t.length)}};function sr(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=Math.trunc(r/60),a=r%60;return a===0?n+String(i):n+String(i)+t+j(a,2)}function cr(e,t){return e%60==0?(e>0?`-`:`+`)+j(Math.abs(e)/60,2):M(e,t)}function M(e,t=``){let n=e>0?`-`:`+`,r=Math.abs(e),i=j(Math.trunc(r/60),2),a=j(r%60,2);return n+i+t+a}var lr=(e,t)=>{switch(e){case`P`:return t.date({width:`short`});case`PP`:return t.date({width:`medium`});case`PPP`:return t.date({width:`long`});default:return t.date({width:`full`})}},ur=(e,t)=>{switch(e){case`p`:return t.time({width:`short`});case`pp`:return t.time({width:`medium`});case`ppp`:return t.time({width:`long`});default:return t.time({width:`full`})}},dr={p:ur,P:(e,t)=>{let n=e.match(/(P+)(p+)?/)||[],r=n[1],i=n[2];if(!i)return lr(e,t);let a;switch(r){case`P`:a=t.dateTime({width:`short`});break;case`PP`:a=t.dateTime({width:`medium`});break;case`PPP`:a=t.dateTime({width:`long`});break;default:a=t.dateTime({width:`full`})}return a.replace(`{{date}}`,lr(r,t)).replace(`{{time}}`,ur(i,t))}},fr=/^D+$/,pr=/^Y+$/,mr=[`D`,`DD`,`YY`,`YYYY`];function hr(e){return fr.test(e)}function gr(e){return pr.test(e)}function _r(e,t,n){let r=vr(e,t,n);if(console.warn(r),mr.includes(e))throw RangeError(r)}function vr(e,t,n){let r=e[0]===`Y`?`years`:`days of the month`;return`Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`}var yr=/[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g,br=/P+p+|P+|p+|''|'(''|[^'])+('|$)|./g,xr=/^'([^]*?)'?$/,Sr=/''/g,Cr=/[a-zA-Z]/;function wr(e,t,n){let r=bn(),i=n?.locale??r.locale??Qn,a=n?.firstWeekContainsDate??n?.locale?.options?.firstWeekContainsDate??r.firstWeekContainsDate??r.locale?.options?.firstWeekContainsDate??1,o=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??r.weekStartsOn??r.locale?.options?.weekStartsOn??0,s=O(e,n?.in);if(!jn(s))throw RangeError(`Invalid time value`);let c=t.match(br).map(e=>{let t=e[0];return t===`p`||t===`P`?(0,dr[t])(e,i.formatLong):e}).join(``).match(yr).map(e=>{if(e===`''`)return{isToken:!1,value:`'`};let t=e[0];if(t===`'`)return{isToken:!1,value:Tr(e)};if(or[t])return{isToken:!0,value:e};if(t.match(Cr))throw RangeError("Format string contains an unescaped latin alphabet character `"+t+"`");return{isToken:!1,value:e}});i.localize.preprocessor&&(c=i.localize.preprocessor(s,c));let l={firstWeekContainsDate:a,weekStartsOn:o,locale:i};return c.map(r=>{if(!r.isToken)return r.value;let a=r.value;return(!n?.useAdditionalWeekYearTokens&&gr(a)||!n?.useAdditionalDayOfYearTokens&&hr(a))&&_r(a,t,String(e)),(0,or[a[0]])(s,a,i.localize,l)}).join(``)}function Tr(e){let t=e.match(xr);return t?t[1].replace(Sr,`'`):e}function Er(e,t,n){let r=bn(),i=n?.locale??r.locale??Qn,a=kn(e,t);if(isNaN(a))throw RangeError(`Invalid time value`);let o=Object.assign({},n,{addSuffix:n?.addSuffix,comparison:a}),[s,c]=Tn(n?.in,...a>0?[t,e]:[e,t]),l=zn(c,s),u=(wn(c)-wn(s))/1e3,d=Math.round((l-u)/60),f;if(d<2)return n?.includeSeconds?l<5?i.formatDistance(`lessThanXSeconds`,5,o):l<10?i.formatDistance(`lessThanXSeconds`,10,o):l<20?i.formatDistance(`lessThanXSeconds`,20,o):l<40?i.formatDistance(`halfAMinute`,0,o):l<60?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,1,o):d===0?i.formatDistance(`lessThanXMinutes`,1,o):i.formatDistance(`xMinutes`,d,o);if(d<45)return i.formatDistance(`xMinutes`,d,o);if(d<90)return i.formatDistance(`aboutXHours`,1,o);if(d<1440){let e=Math.round(d/60);return i.formatDistance(`aboutXHours`,e,o)}if(d<2520)return i.formatDistance(`xDays`,1,o);if(d<43200){let e=Math.round(d/gn);return i.formatDistance(`xDays`,e,o)}if(d<86400)return f=Math.round(d/hn),i.formatDistance(`aboutXMonths`,f,o);if(f=Rn(c,s),f<12){let e=Math.round(d/hn);return i.formatDistance(`xMonths`,e,o)}{let e=f%12,t=Math.trunc(f/12);return e<3?i.formatDistance(`aboutXYears`,t,o):e<9?i.formatDistance(`overXYears`,t,o):i.formatDistance(`almostXYears`,t+1,o)}}function Dr(e,t,n){let[r,i]=Tn(n?.in,e,t),a=bn(),o=n?.locale??a.locale??Qn,s=n?.weekStartsOn??n?.locale?.options?.weekStartsOn??a.weekStartsOn??a.locale?.options?.weekStartsOn??0,c=Dn(r,i);if(isNaN(c))throw RangeError(`Invalid time value`);let l;return l=c<-6?`other`:c<-1?`lastWeek`:c<0?`yesterday`:c<1?`today`:c<2?`tomorrow`:c<7?`nextWeek`:`other`,wr(r,o.formatRelative(l,r,i,{locale:o,weekStartsOn:s}),{locale:o,weekStartsOn:s})}var Or={code:`en-GB`,formatDistance:Hn,formatLong:{date:Un({formats:{full:`EEEE, d MMMM yyyy`,long:`d MMMM yyyy`,medium:`d MMM yyyy`,short:`dd/MM/yyyy`},defaultWidth:`full`}),time:Un({formats:{full:`HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:Un({formats:{full:`{{date}} 'at' {{time}}`,long:`{{date}} 'at' {{time}}`,medium:`{{date}}, {{time}}`,short:`{{date}}, {{time}}`},defaultWidth:`full`})},formatRelative:Kn,localize:qn,match:Zn,options:{weekStartsOn:1,firstWeekContainsDate:4}},kr={lessThanXSeconds:{one:`mindre enn ett sekund`,other:`mindre enn {{count}} sekunder`},xSeconds:{one:`ett sekund`,other:`{{count}} sekunder`},halfAMinute:`et halvt minutt`,lessThanXMinutes:{one:`mindre enn ett minutt`,other:`mindre enn {{count}} minutter`},xMinutes:{one:`ett minutt`,other:`{{count}} minutter`},aboutXHours:{one:`omtrent en time`,other:`omtrent {{count}} timer`},xHours:{one:`en time`,other:`{{count}} timer`},xDays:{one:`en dag`,other:`{{count}} dager`},aboutXWeeks:{one:`omtrent en uke`,other:`omtrent {{count}} uker`},xWeeks:{one:`en uke`,other:`{{count}} uker`},aboutXMonths:{one:`omtrent en måned`,other:`omtrent {{count}} måneder`},xMonths:{one:`en måned`,other:`{{count}} måneder`},aboutXYears:{one:`omtrent ett år`,other:`omtrent {{count}} år`},xYears:{one:`ett år`,other:`{{count}} år`},overXYears:{one:`over ett år`,other:`over {{count}} år`},almostXYears:{one:`nesten ett år`,other:`nesten {{count}} år`}},Ar=(e,t,n)=>{let r,i=kr[e];return r=typeof i==`string`?i:t===1?i.one:i.other.replace(`{{count}}`,String(t)),n?.addSuffix?n.comparison&&n.comparison>0?`om `+r:r+` siden`:r},jr={date:Un({formats:{full:`EEEE d. MMMM y`,long:`d. MMMM y`,medium:`d. MMM y`,short:`dd.MM.y`},defaultWidth:`full`}),time:Un({formats:{full:`'kl'. HH:mm:ss zzzz`,long:`HH:mm:ss z`,medium:`HH:mm:ss`,short:`HH:mm`},defaultWidth:`full`}),dateTime:Un({formats:{full:`{{date}} 'kl.' {{time}}`,long:`{{date}} 'kl.' {{time}}`,medium:`{{date}} {{time}}`,short:`{{date}} {{time}}`},defaultWidth:`full`})},Mr={lastWeek:`'forrige' eeee 'kl.' p`,yesterday:`'i går kl.' p`,today:`'i dag kl.' p`,tomorrow:`'i morgen kl.' p`,nextWeek:`EEEE 'kl.' p`,other:`P`},Nr={code:`nb`,formatDistance:Ar,formatLong:jr,formatRelative:(e,t,n,r)=>Mr[e],localize:{ordinalNumber:(e,t)=>Number(e)+`.`,era:k({values:{narrow:[`f.Kr.`,`e.Kr.`],abbreviated:[`f.Kr.`,`e.Kr.`],wide:[`før Kristus`,`etter Kristus`]},defaultWidth:`wide`}),quarter:k({values:{narrow:[`1`,`2`,`3`,`4`],abbreviated:[`Q1`,`Q2`,`Q3`,`Q4`],wide:[`1. kvartal`,`2. kvartal`,`3. kvartal`,`4. kvartal`]},defaultWidth:`wide`,argumentCallback:e=>e-1}),month:k({values:{narrow:[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`],abbreviated:[`jan.`,`feb.`,`mars`,`apr.`,`mai`,`juni`,`juli`,`aug.`,`sep.`,`okt.`,`nov.`,`des.`],wide:[`januar`,`februar`,`mars`,`april`,`mai`,`juni`,`juli`,`august`,`september`,`oktober`,`november`,`desember`]},defaultWidth:`wide`}),day:k({values:{narrow:[`S`,`M`,`T`,`O`,`T`,`F`,`L`],short:[`sø`,`ma`,`ti`,`on`,`to`,`fr`,`lø`],abbreviated:[`søn`,`man`,`tir`,`ons`,`tor`,`fre`,`lør`],wide:[`søndag`,`mandag`,`tirsdag`,`onsdag`,`torsdag`,`fredag`,`lørdag`]},defaultWidth:`wide`}),dayPeriod:k({values:{narrow:{am:`a`,pm:`p`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},abbreviated:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morg.`,afternoon:`på etterm.`,evening:`på kvelden`,night:`på natten`},wide:{am:`a.m.`,pm:`p.m.`,midnight:`midnatt`,noon:`middag`,morning:`på morgenen`,afternoon:`på ettermiddagen`,evening:`på kvelden`,night:`på natten`}},defaultWidth:`wide`})},match:{ordinalNumber:Xn({matchPattern:/^(\d+)\.?/i,parsePattern:/\d+/i,valueCallback:e=>parseInt(e,10)}),era:A({matchPatterns:{narrow:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,abbreviated:/^(f\.? ?Kr\.?|fvt\.?|e\.? ?Kr\.?|evt\.?)/i,wide:/^(før Kristus|før vår tid|etter Kristus|vår tid)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^f/i,/^e/i]},defaultParseWidth:`any`}),quarter:A({matchPatterns:{narrow:/^[1234]/i,abbreviated:/^q[1234]/i,wide:/^[1234](\.)? kvartal/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/1/i,/2/i,/3/i,/4/i]},defaultParseWidth:`any`,valueCallback:e=>e+1}),month:A({matchPatterns:{narrow:/^[jfmasond]/i,abbreviated:/^(jan|feb|mars?|apr|mai|juni?|juli?|aug|sep|okt|nov|des)\.?/i,wide:/^(januar|februar|mars|april|mai|juni|juli|august|september|oktober|november|desember)/i},defaultMatchWidth:`wide`,parsePatterns:{narrow:[/^j/i,/^f/i,/^m/i,/^a/i,/^m/i,/^j/i,/^j/i,/^a/i,/^s/i,/^o/i,/^n/i,/^d/i],any:[/^ja/i,/^f/i,/^mar/i,/^ap/i,/^mai/i,/^jun/i,/^jul/i,/^aug/i,/^s/i,/^o/i,/^n/i,/^d/i]},defaultParseWidth:`any`}),day:A({matchPatterns:{narrow:/^[smtofl]/i,short:/^(sø|ma|ti|on|to|fr|lø)/i,abbreviated:/^(søn|man|tir|ons|tor|fre|lør)/i,wide:/^(søndag|mandag|tirsdag|onsdag|torsdag|fredag|lørdag)/i},defaultMatchWidth:`wide`,parsePatterns:{any:[/^s/i,/^m/i,/^ti/i,/^o/i,/^to/i,/^f/i,/^l/i]},defaultParseWidth:`any`}),dayPeriod:A({matchPatterns:{narrow:/^(midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten)|[ap])/i,any:/^([ap]\.?\s?m\.?|midnatt|middag|(på) (morgenen|ettermiddagen|kvelden|natten))/i},defaultMatchWidth:`any`,parsePatterns:{any:{am:/^a(\.?\s?m\.?)?$/i,pm:/^p(\.?\s?m\.?)?$/i,midnight:/^midn/i,noon:/^midd/i,morning:/morgen/i,afternoon:/ettermiddag/i,evening:/kveld/i,night:/natt/i}},defaultParseWidth:`any`})},options:{weekStartsOn:1,firstWeekContainsDate:4}},Pr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Fr=`fwc-datetime`,Ir={date:`PP`,datetime:`PPpp`,time:`p`,iso:`yyyy-MM-dd'T'HH:mm:ssXXX`},Lr={"en-GB":Or,enGB:Or,"en-US":Qn,enUS:Qn,nb:Nr,"nb-NO":Nr,no:Nr};function Rr(e){return e?Lr[e]??Lr[e.replace(`_`,`-`)]??Or:Or}function zr(e){if(e==null||e===``)return;let t=e instanceof Date?e:new Date(e);return jn(t)?t:void 0}var Br={fromAttribute(e){return zr(e)},toAttribute(e){let t=zr(e);return t?t.toISOString():null}},Vr={fromAttribute(e){if(e)return e in Ir?Ir[e]:e}},Hr=class extends c{constructor(){super(...arguments),this.date=new Date,this.locale=`en-GB`}get resolvedDate(){return zr(this.date)}get formatted(){let e=this.resolvedDate;if(!e)return``;let t=this.format??`datetime`,n=t in Ir?Ir[t]:t,r=Rr(this.locale);try{return wr(e,n,{locale:r})}catch{return wr(e,n,{locale:r,useAdditionalWeekYearTokens:!0,useAdditionalDayOfYearTokens:!0})}}createRenderRoot(){return this}render(){let e=this.resolvedDate?.toISOString();return i`<time datetime=${v(e)}>${this.formatted}</time>`}};Pr([a({reflect:!0,converter:Br})],Hr.prototype,`date`,void 0),Pr([a({type:String,converter:Vr})],Hr.prototype,`format`,void 0),Pr([a({type:String})],Hr.prototype,`locale`,void 0);function Ur(){typeof customElements<`u`&&!customElements.get(`fwc-datetime`)&&customElements.define(Fr,Hr)}var Wr=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Gr=`fwc-daterange`,Kr={fromAttribute(e){return zr(e)},toAttribute(e){let t=zr(e);return t?t.toISOString():null}},N=class extends c{constructor(){super(...arguments),this.from=new Date,this.variant=`datetime`,this.locale=`en-GB`,this.seconds=!1,this.weekstart=1,this.suffix=!1,this.capitalize=!1}createRenderRoot(){return this}get fromDate(){return zr(this.from)??new Date}get toDate(){return zr(this.to)}formatText(e){return this.capitalize&&e.length>0?e.charAt(0).toUpperCase()+e.slice(1):e}get distance(){return this.formatText(Er(this.fromDate,this.toDate??new Date,{locale:Rr(this.locale),addSuffix:this.suffix,includeSeconds:this.seconds}))}get relative(){return this.formatText(Dr(this.fromDate,this.toDate??new Date,{locale:Rr(this.locale),weekStartsOn:this.weekstart}))}render(){let e=this.format!==void 0&&this.variant===`datetime`?`datetime`:this.variant;if(e===`distance`)return i`<span>${this.distance}</span>`;if(e===`relative`)return i`<span>${this.relative}</span>`;let n=this.toDate;return i`
      <fwc-datetime
        .date=${this.fromDate}
        locale=${this.locale}
        format=${v(this.format)}
      ></fwc-datetime>
      ${n?i`
              <span aria-hidden="true"> – </span>
              <fwc-datetime
                .date=${n}
                locale=${this.locale}
                format=${v(this.format)}
              ></fwc-datetime>
            `:t}
    `}};Wr([a({converter:Kr})],N.prototype,`from`,void 0),Wr([a({converter:Kr})],N.prototype,`to`,void 0),Wr([a({type:String,reflect:!0})],N.prototype,`variant`,void 0),Wr([a({type:String})],N.prototype,`format`,void 0),Wr([a({type:String,reflect:!0})],N.prototype,`locale`,void 0),Wr([a({type:Boolean})],N.prototype,`seconds`,void 0),Wr([a({type:Number})],N.prototype,`weekstart`,void 0),Wr([a({type:Boolean})],N.prototype,`suffix`,void 0),Wr([a({type:Boolean})],N.prototype,`capitalize`,void 0);function qr(){Ur(),typeof customElements<`u`&&!customElements.get(`fwc-daterange`)&&customElements.define(Gr,N)}Ur(),qr();var Jr=d({tagName:Fr,elementClass:Hr,react:S}),Yr=d({tagName:Gr,elementClass:N,react:S}),Xr=d({tagName:Se,elementClass:fe,react:S,events:{onClose:`close`,onFusionClose:`fusion-close`,onCancel:`cancel`}});function Zr({children:e,...t}){return(0,C.jsx)(`div`,{slot:`header`,...t,children:e})}function Qr({children:e,style:t,...n}){return(0,C.jsx)(`h2`,{style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...t},...n,children:e})}function $r({children:e,scrollable:t,...n}){return(0,C.jsx)(`div`,{...n,children:e})}var ei=$r;function ti({children:e,style:t,...n}){return(0,C.jsx)(`div`,{slot:`actions`,style:{display:`flex`,alignItems:`center`,justifyContent:`flex-end`,gap:`var(--eds-spacing-horizontal-xs, 8px)`,...t},...n,children:e})}var ni=Object.assign(Xr,{Header:Zr,Title:Qr,CustomContent:$r,Content:ei,Actions:ti}),ri=d({tagName:Ne,elementClass:ce,react:S}),ii=d({tagName:de,elementClass:ve,react:S});function ai(e){return e==null?!1:typeof e==`string`?e.trim().length>0:e instanceof Set?e.size>0:Array.isArray(e)?e.length>0:!!e}function oi(e,t,n,r){let i=e;for(let a of Object.values(t)){if(r?.includes(a.key))continue;let t=n[a.key];t!==void 0&&(i=a.filterFn(i,t,e))}return i}function si(e,t){switch(t.type){case`REGISTER_FILTER`:{let{filter:n}=t,r=e.filters[n.key],i=r&&r.title===n.title&&r.filterFn===n.filterFn&&r.initial===n.initial&&r.hasChanged===n.hasChanged,a=Object.hasOwn(e.selections,n.key);if(i&&(a||n.initial===void 0))return e;let o=!a&&n.initial!==void 0?{...e.selections,[n.key]:n.initial}:e.selections;return{filters:i?e.filters:{...e.filters,[n.key]:n},selections:o}}case`UNREGISTER_FILTER`:{if(!Object.hasOwn(e.filters,t.key))return e;let n={...e.filters};return delete n[t.key],{...e,filters:n}}case`SET_SELECTION`:return Object.is(e.selections[t.key],t.value)?e:{...e,selections:{...e.selections,[t.key]:t.value}};case`REMOVE_SELECTION`:{let n=e.selections[t.key];if(n===void 0)return e;if(t.value!==void 0&&n instanceof Set){let r=new Set(n);return r.delete(t.value),{...e,selections:{...e.selections,[t.key]:r}}}let r={...e.selections};return typeof n==`string`?r[t.key]=``:n instanceof Set?r[t.key]=new Set:delete r[t.key],{...e,selections:r}}case`CLEAR_SELECTIONS`:{let t={};for(let[n,r]of Object.entries(e.selections))typeof r==`string`?t[n]=``:r instanceof Set&&(t[n]=new Set);return{...e,selections:t}}default:return e}}var ci=S.createContext(null);function li(){let e=S.useContext(ci);if(!e)throw Error(`useFilterContext must be used within a <FilterProvider>.`);return e}function ui({data:e,initialSelection:t,initialFilters:n,children:r}){let[i,a]=S.useReducer(si,void 0,()=>({filters:{...n??{}},selections:{...t??{}}})),o=S.useCallback(e=>{a({type:`REGISTER_FILTER`,filter:e})},[]),s=S.useCallback(e=>{a({type:`UNREGISTER_FILTER`,key:e})},[]),c=S.useCallback((e,t)=>{a({type:`SET_SELECTION`,key:e,value:t})},[]),l=S.useCallback((e,t)=>{a({type:`REMOVE_SELECTION`,key:e,value:t})},[]),u=S.useCallback(()=>{a({type:`CLEAR_SELECTIONS`})},[]),d=S.useMemo(()=>oi(e,i.filters,i.selections),[e,i.filters,i.selections]),f=S.useMemo(()=>({source:e,data:d,filters:i.filters,selections:i.selections,registerFilter:o,unregisterFilter:s,setSelection:c,removeSelection:l,clearSelections:u}),[e,d,i.filters,i.selections,o,s,c,l,u]);return(0,C.jsx)(ci.Provider,{value:f,children:r})}function di(e){let{registerFilter:t,unregisterFilter:n,setSelection:r}=li(),{key:i}=e;return S.useLayoutEffect(()=>{t(e)},[t,e]),S.useLayoutEffect(()=>()=>{n(i)},[n,i]),S.useCallback(e=>{r(i,e)},[r,i])}function fi(e){let{source:t,data:n,filters:r,selections:i}=li(),a=e?.exclude?.join(`\0`)??``;return S.useMemo(()=>a?oi(t,r,i,e?.exclude):n,[n,a,r,e?.exclude,i,t])}function pi(e){let{selections:t}=li();return t[e]}function mi(){let{filters:e,selections:t,clearSelections:n}=li(),r=S.useMemo(()=>{let n={};for(let r of Object.values(e)){let e=t[r.key];(r.hasChanged?r.hasChanged(e,r.initial):ai(e))&&(n[r.key]=e)}return n},[e,t]);return{clear:n,hasChanges:Object.keys(r).length>0,changed:r}}function hi(e,t){if(e&&typeof e==`object`)return t.split(`.`).reduce((e,t)=>{if(e&&typeof e==`object`&&t in e)return e[t]},e)}function gi(e,t){if(typeof t==`function`){let n=t(e);return n?Array.isArray(n)?n:[n]:[]}let n=hi(e,t);if(n==null||n===``)return[];if(Array.isArray(n))return n.filter(e=>e!=null&&e!==``).map(e=>({key:String(e),label:String(e)}));let r=String(n);return[{key:r,label:r}]}var _i=(e,t)=>e.label.localeCompare(t.label);function vi({filterKey:e,title:t,selector:n=e,enableAll:r=!1,initial:i,filterFn:a,sortFn:o=_i,hideEmpty:s=!1,className:c,style:l}){let{source:u}=li(),d=fi({exclude:S.useMemo(()=>[e],[e])}),f=S.useMemo(()=>a||((e,t)=>!t||t.size===0?e:e.filter(e=>gi(e,n).some(e=>t.has(e.key)))),[a,n]),p=di(S.useMemo(()=>({key:e,title:t??e,initial:i,filterFn:f,hasChanged:e=>!!(e&&e.size>0)}),[e,t,i,f])),te=pi(e),m=S.useMemo(()=>te??new Set,[te]),ne=S.useMemo(()=>{let e=new Map;for(let t of u){let r=new Set;for(let i of gi(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t?t.totalCount+=1:e.set(i.key,{label:i.label??i.key,totalCount:1,count:0})}}for(let t of d){let r=new Set;for(let i of gi(t,n)){if(r.has(i.key))continue;r.add(i.key);let t=e.get(i.key);t&&(t.count+=1)}}let t=[];for(let[n,r]of e.entries()){let e=r.count===0&&!m.has(n);s&&e||t.push({key:n,label:r.label,count:r.count,totalCount:r.totalCount,inactive:e})}return t.sort(o)},[u,d,n,m,s,o]),h=S.useMemo(()=>ne.map(e=>e.key),[ne]),re=h.length>0&&h.every(e=>m.has(e)),ae=m.size>0&&!re,oe=S.useCallback((e,t)=>{let n=new Set(m);t?n.add(e):n.delete(e),p(n)},[m,p]),se=S.useCallback(e=>{p(e?new Set(h):new Set)},[h,p]);return(0,C.jsxs)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-3xs, 0.25rem)`,minWidth:`180px`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,...l},children:[t&&(0,C.jsx)(`div`,{style:{fontSize:`0.8125rem`,fontWeight:600,letterSpacing:`0.01em`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,paddingBottom:`var(--eds-spacing-vertical-3xs, 0.25rem)`,borderBottom:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`},children:t}),(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`2px`,maxHeight:`220px`,overflowY:`auto`,paddingRight:`2px`},children:[r&&(0,C.jsxs)(`div`,{"data-filter-option":`all`,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`},children:[(0,C.jsx)(ee,{label:`Select all`,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,C.jsx)(ie,{name:`${e}-all`,checked:re,indeterminate:ae,reducedTouchTarget:!0,onFusionChange:e=>se(e.detail.checked)})}),(0,C.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:d.length})]}),ne.map(e=>{let t=m.has(e.key);return(0,C.jsxs)(`div`,{"data-filter-option":e.key,style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,paddingBlock:`2px`,opacity:e.inactive?.5:1},children:[(0,C.jsx)(ee,{label:e.label,nowrap:!0,style:{flex:`1 1 auto`,minWidth:0},children:(0,C.jsx)(ie,{name:e.key,value:e.key,checked:t,reducedTouchTarget:!0,onFusionChange:t=>oe(e.key,t.detail.checked)})}),(0,C.jsx)(`span`,{style:{fontSize:`0.75rem`,fontVariantNumeric:`tabular-nums`,color:`var(--eds-color-text-neutral-subtle, #6f6f6f)`,flex:`0 0 auto`},children:e.count})]},e.key)})]})]})}function yi({variant:e=`ghost`,color:t=`primary`,size:n=`sm`,icon:r=`refresh`,disabled:i=!1,className:a,style:o,children:s}){let{clear:c,hasChanges:l}=mi();return(0,C.jsx)(p,{variant:e,color:t,size:n,icon:r,disabled:i||!l,className:a,style:o,"data-filter-clear":``,onFusionClick:c,children:s??`Clear filters`})}var bi={small:`var(--eds-spacing-horizontal-sm, 0.75rem)`,medium:`var(--eds-spacing-horizontal-md, 1rem)`,large:`var(--eds-spacing-horizontal-lg, 1.5rem)`};function xi({spacing:e=`medium`,className:t,style:n,children:r,...i}){return(0,C.jsx)(`div`,{...i,className:t,style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(190px, 1fr))`,gap:bi[e],alignItems:`start`,...n},children:r})}var Si=d({tagName:ft,elementClass:st,react:S,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}});function Ci(e){return e==null?``:typeof e==`string`||typeof e==`number`||typeof e==`boolean`?String(e):Array.isArray(e)?e.map(Ci).join(` `):typeof e==`object`?Object.values(e).map(Ci).join(` `):``}function wi(e,t){let n=t.trim().toLowerCase();return n?e.filter(e=>Ci(e).toLowerCase().includes(n)):e}function Ti({filterKey:e,title:t,label:n,placeholder:r=`Search...`,initial:i=``,filterFn:a,disabled:o=!1,variant:s=`outlined`,className:c,style:l}){let u=a??wi,d=di(S.useMemo(()=>({key:e,title:t??n??`Search`,initial:i,filterFn:u,hasChanged:e=>!!(e&&e.trim().length>0)}),[e,t,n,i,u])),f=pi(e)??``;return(0,C.jsx)(`div`,{className:c,"data-filter-key":e,style:{display:`flex`,flexDirection:`column`,minWidth:`200px`,...l},children:(0,C.jsx)(Si,{type:`search`,icon:`search`,dense:!0,variant:s,label:n,placeholder:r,disabled:o,value:f,onFusionInput:e=>d(e.detail.value),style:{width:`100%`}})})}function Ei(e){if(e==null)return[];if(typeof e==`string`){let t=e.trim();return t?[t]:[]}return e instanceof Set?Array.from(e,e=>String(e)):Array.isArray(e)?e.map(e=>String(e)):[]}function Di({variant:e,color:t,size:n,chips:r,mode:i=`value`,className:a,style:o,...s}){let{filters:c,selections:l,removeSelection:u}=li(),d=e??r?.variant??`outlined`,f=t??r?.color??`primary`,ee=n??r?.size??`medium`,p=S.useMemo(()=>{let e=[];for(let t of Object.values(c)){let n=Ei(l[t.key]);if(n.length===0)continue;let r=t.title??t.key;if(i===`group`)e.push({id:t.key,filterKey:t.key,filterTitle:r,label:`${r} (${n.length})`});else for(let i of n)e.push({id:`${t.key}:${i}`,filterKey:t.key,filterTitle:r,value:typeof l[t.key]==`string`?void 0:i,label:`${r}: ${i}`})}return e},[c,l,i]);return p.length===0?null:(0,C.jsx)(`div`,{...s,className:a,"data-filter-selection-chips":``,style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`,...o},children:p.map(e=>(0,C.jsx)(h,{value:e.id,removable:!0,variant:d,color:f,size:ee,onFusionRemove:()=>u(e.filterKey,e.value),children:e.label},e.id))})}function Oi({showBar:e=!0,showSelector:t=!1,showFilters:n=!0,showSelection:r=!0,selectedFilters:i,searchKey:a=`search`,searchPlaceholder:o=`Search...`,searchFn:s,className:c,style:l,children:u,...d}){let[f,te]=S.useState(n),[m,ne]=S.useState(!1);S.useEffect(()=>{te(n)},[n]);let h=S.useMemo(()=>{let e=[];return S.Children.forEach(u,t=>{S.isValidElement(t)&&t.props.filterKey&&e.push({key:t.props.filterKey,title:t.props.title??t.props.filterKey,element:t})}),e},[u]),[re,ae]=S.useState(()=>new Set(i??h.map(e=>e.key)));S.useEffect(()=>{ae(i?new Set(i):e=>{let t=new Set(e),n=!1;for(let e of h)t.has(e.key)||(t.add(e.key),n=!0);return n?t:e})},[h,i]);let oe=S.useCallback((e,t)=>{ae(n=>{let r=new Set(n);return t?r.add(e):r.delete(e),r})},[]),se=S.useMemo(()=>h.filter(e=>re.has(e.key)).map(e=>e.element),[h,re]),ce=r===!0||r===`collapsed`&&!f;return(0,C.jsxs)(`div`,{...d,className:c,"data-filter-panel":``,style:{display:`flex`,flexDirection:`column`,gap:`var(--eds-spacing-vertical-sm, 0.75rem)`,padding:`var(--eds-spacing-inset-md-vertical-squared, 1rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.5rem)`,border:`1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)`,backgroundColor:`var(--eds-color-bg-neutral-surface, #ffffff)`,color:`var(--eds-color-text-neutral-strong, #3d3d3d)`,boxSizing:`border-box`,...l},children:[e&&(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-sm, 0.75rem)`},children:[(0,C.jsx)(Ti,{filterKey:a,title:`Search`,placeholder:o,filterFn:s,style:{flex:`1 1 220px`,maxWidth:`340px`}}),(0,C.jsxs)(`div`,{style:{marginLeft:`auto`,display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-xs, 0.5rem)`},children:[(0,C.jsx)(yi,{}),t&&h.length>0&&(0,C.jsxs)(Dt,{placement:`bottom-end`,show:m,onClose:()=>ne(!1),children:[(0,C.jsx)(p,{variant:`outlined`,size:`sm`,icon:`filter_alt`,onFusionClick:()=>ne(e=>!e),children:`Facets`}),(0,C.jsx)(`div`,{slot:`popover`,style:{display:`flex`,flexDirection:`column`,gap:`4px`,minWidth:`170px`},children:h.map(e=>(0,C.jsx)(ee,{label:e.title,nowrap:!0,children:(0,C.jsx)(ie,{checked:re.has(e.key),reducedTouchTarget:!0,onFusionChange:t=>oe(e.key,t.detail.checked)})},e.key))})]}),h.length>0&&(0,C.jsx)(p,{variant:`outlined`,size:`sm`,icon:f?`chevron_up`:`chevron_down`,trailingIcon:!0,"data-filter-toggle":``,onFusionClick:()=>te(e=>!e),children:f?`Hide filters`:`Show filters`})]})]}),ce&&(0,C.jsx)(Di,{}),h.length>0&&(0,C.jsxs)(`div`,{"data-filter-facets":``,"data-open":f?`true`:`false`,style:{display:f?`flex`:`none`,flexDirection:`column`,gap:`0.75rem`},children:[e&&(0,C.jsx)(ri,{color:`subtle`,spacing:`small`}),(0,C.jsx)(`div`,{style:{padding:`var(--eds-spacing-inset-sm-vertical-squared, 0.75rem)`,borderRadius:`var(--eds-spacing-border-radius-rounded, 0.25rem)`,backgroundColor:`var(--eds-color-bg-neutral-canvas, #f7f7f7)`},children:(0,C.jsx)(xi,{children:se})})]})]})}var P=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ki=`fwc-icon-button-toggle`,F=class extends c{constructor(){super(...arguments),this.on=!1,this.size=`medium`,this.rounded=!1,this.disabled=!1,this.ariaLabel=null}static{this.styles=r`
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
        aria-label=${v(n??void 0)}
        @click=${this.handleClick}
      >
        ${this.on?i`<slot name="onIcon">${e?i`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`:i`<slot name="offIcon">${e?i`<fwc-icon name=${e}></fwc-icon>`:t}</slot>`}
      </button>
    `}};P([a({type:Boolean,reflect:!0})],F.prototype,`on`,void 0),P([a({type:String,attribute:`on-icon`})],F.prototype,`onIcon`,void 0),P([a({type:String,attribute:`off-icon`})],F.prototype,`offIcon`,void 0),P([a({type:String,reflect:!0})],F.prototype,`color`,void 0),P([a({type:String,attribute:`on-color`})],F.prototype,`onColor`,void 0),P([a({type:String,attribute:`off-color`})],F.prototype,`offColor`,void 0),P([a({type:String,reflect:!0})],F.prototype,`size`,void 0),P([a({type:Boolean,reflect:!0})],F.prototype,`rounded`,void 0),P([a({type:Boolean,reflect:!0})],F.prototype,`disabled`,void 0),P([a({type:String,attribute:`aria-label`})],F.prototype,`ariaLabel`,void 0),P([a({type:String,attribute:`aria-label-on`})],F.prototype,`ariaLabelOn`,void 0),P([a({type:String,attribute:`aria-label-off`})],F.prototype,`ariaLabelOff`,void 0);function Ai(){l(),typeof customElements<`u`&&!customElements.get(`fwc-icon-button-toggle`)&&customElements.define(ki,F)}Xe(),Ai();var ji=d({tagName:Ye,elementClass:Je,react:S,events:{onFusionClick:`fusion-click`}}),Mi=d({tagName:ki,elementClass:F,react:S,events:{onChange:`change`}}),I=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ni=`fwc-image-compare`;function Pi(e){return Number.isFinite(e)?Math.round(Math.min(100,Math.max(0,e))*10)/10:50}var L=class extends c{constructor(){super(...arguments),this.beforeSrc=``,this.afterSrc=``,this.beforeAlt=`Before`,this.afterAlt=`After`,this.beforeLabel=`Before`,this.afterLabel=`After`,this.position=50,this.disabled=!1,this.checkerboard=!0,this.dragging=!1,this.activePointerId=null}static{this.styles=r`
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
  `}willUpdate(e){if(e.has(`position`)){let e=Pi(this.position);e!==this.position&&(this.position=e)}}setPositionAndEmit(e){let t=Pi(e);if(t===this.position)return;this.position=t;let n={position:t};this.dispatchEvent(new CustomEvent(`change`,{detail:n,bubbles:!0,composed:!0}))}updateFromClientX(e){let t=this.stageEl;if(!t)return;let n=t.getBoundingClientRect();if(n.width<=0)return;let r=(e-n.left)/n.width*100;this.setPositionAndEmit(r)}handlePointerDown(e){this.disabled||e.pointerType===`mouse`&&e.button!==0||(this.dragging=!0,this.activePointerId=e.pointerId,this.stageEl?.setPointerCapture?.(e.pointerId),this.dividerEl?.focus(),this.updateFromClientX(e.clientX))}handlePointerMove(e){this.dragging&&!this.disabled&&(this.activePointerId===null||e.pointerId===this.activePointerId)&&this.updateFromClientX(e.clientX)}handlePointerUp(e){this.dragging&&(this.activePointerId===null||e.pointerId===this.activePointerId)&&(this.dragging=!1,this.activePointerId=null,this.stageEl?.hasPointerCapture?.(e.pointerId)&&this.stageEl.releasePointerCapture(e.pointerId))}handleKeyDown(e){if(this.disabled)return;let t=e.shiftKey?10:2,n=null;switch(e.key){case`ArrowLeft`:case`ArrowDown`:n=this.position-t;break;case`ArrowRight`:case`ArrowUp`:n=this.position+t;break;case`Home`:n=0;break;case`End`:n=100;break;default:return}e.preventDefault(),this.setPositionAndEmit(n)}render(){let e=Pi(this.position);return i`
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
            ${this.afterSrc?i`<img src=${this.afterSrc} alt=${this.afterAlt} draggable="false" />`:t}
          </slot>
        </div>

        <div class="layer layer-before" part="before">
          <slot name="before">
            ${this.beforeSrc?i`<img src=${this.beforeSrc} alt=${this.beforeAlt} draggable="false" />`:t}
          </slot>
        </div>

        ${this.beforeLabel?i`<span class="label label-before" part="before-label">${this.beforeLabel}</span>`:t}
        ${this.afterLabel?i`<span class="label label-after" part="after-label">${this.afterLabel}</span>`:t}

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
    `}};I([a({type:String,attribute:`before-src`})],L.prototype,`beforeSrc`,void 0),I([a({type:String,attribute:`after-src`})],L.prototype,`afterSrc`,void 0),I([a({type:String,attribute:`before-alt`})],L.prototype,`beforeAlt`,void 0),I([a({type:String,attribute:`after-alt`})],L.prototype,`afterAlt`,void 0),I([a({type:String,attribute:`before-label`})],L.prototype,`beforeLabel`,void 0),I([a({type:String,attribute:`after-label`})],L.prototype,`afterLabel`,void 0),I([a({type:Number,reflect:!0})],L.prototype,`position`,void 0),I([a({type:Boolean,reflect:!0})],L.prototype,`disabled`,void 0),I([a({type:Boolean,reflect:!0})],L.prototype,`checkerboard`,void 0),I([n()],L.prototype,`dragging`,void 0),I([y(`.stage`)],L.prototype,`stageEl`,void 0),I([y(`.divider`)],L.prototype,`dividerEl`,void 0);function Fi(){typeof customElements<`u`&&!customElements.get(`fwc-image-compare`)&&customElements.define(Ni,L)}Fi();var Ii=d({tagName:Ni,elementClass:L,react:S,events:{onChange:`change`}}),Li=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ri=`fwc-intersection`,zi=e=>{if(!e)return;let t=e.split(`,`).map(e=>Number.parseFloat(e.trim())).filter(e=>!Number.isNaN(e));if(t.length!==0)return t.length===1?t[0]:t},Bi=class extends c{constructor(){super(...arguments),this.disabled=!1,this.once=!1}get intersected(){return this.hasAttribute(`intersected`)}get options(){return{rootMargin:this.margin,threshold:this.threshold}}createRenderRoot(){return this}connectedCallback(){super.connectedCallback(),this.disabled||this.attachObserver()}disconnectedCallback(){super.disconnectedCallback(),this.detachObserver()}attributeChangedCallback(e,t,n){super.attributeChangedCallback(e,t,n),[`disabled`,`margin`,`threshold`].includes(e)&&t!==n&&(this.disabled?this.detachObserver():this.isConnected&&this.attachObserver())}attachObserver(){this.detachObserver(),typeof IntersectionObserver<`u`&&(this.observer=new IntersectionObserver(e=>{let t=e[0];if(!t)return;t.isIntersecting?(this.setAttribute(`intersected`,``),this.once&&this.detachObserver()):this.removeAttribute(`intersected`);let n={entry:t,intersected:t.isIntersecting};this.dispatchEvent(new CustomEvent(`intersect`,{detail:n,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-intersect`,{detail:n,bubbles:!0,composed:!0}))},this.options),this.observer.observe(this))}detachObserver(){this.observer?.disconnect(),this.observer=void 0}};Li([a({type:Boolean,reflect:!0})],Bi.prototype,`disabled`,void 0),Li([a({type:Boolean,reflect:!0})],Bi.prototype,`once`,void 0),Li([a({type:String})],Bi.prototype,`margin`,void 0),Li([a({converter:{fromAttribute:zi}})],Bi.prototype,`threshold`,void 0);function Vi(){typeof customElements<`u`&&!customElements.get(`fwc-intersection`)&&customElements.define(Ri,Bi)}Vi();var Hi=d({tagName:Ri,elementClass:Bi,react:S,events:{onIntersect:`intersect`}}),Ui=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Wi=`fwc-layout`,Gi=class extends c{constructor(){super(...arguments),this.sidebar=!1}static{this.styles=r`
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
    `}};Ui([a({type:Boolean,reflect:!0})],Gi.prototype,`sidebar`,void 0);function Ki(){typeof customElements<`u`&&!customElements.get(`fwc-layout`)&&customElements.define(Wi,Gi)}Ki();var qi=d({tagName:Wi,elementClass:Gi,react:S}),Ji=d({tagName:_,elementClass:tt,react:S,events:{onAction:`action`,onSelected:`selected`}}),Yi=d({tagName:ht,elementClass:Ze,react:S}),Xi=d({tagName:gt,elementClass:$e,react:S}),Zi=d({tagName:ot,elementClass:rt,react:S});me();var Qi=d({tagName:ye,elementClass:pe,react:S,events:{onAction:`action`,onOpened:`opened`,onClosed:`closed`}}),$i=`fwc-page`,ea=class extends c{static{this.styles=r`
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
    `}};function ta(){typeof customElements<`u`&&!customElements.get(`fwc-page`)&&customElements.define($i,ea)}var na=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},R=`fwc-page-header`,ra=class extends c{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=r`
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
    `}};na([a({type:Boolean,reflect:!0})],ra.prototype,`collapsed`,void 0);function ia(){typeof customElements<`u`&&!customElements.get(`fwc-page-header`)&&customElements.define(R,ra)}ta(),ia();var aa=d({tagName:$i,elementClass:ea,react:S}),oa=d({tagName:R,elementClass:ra,react:S}),sa=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},z=`fwc-picture`,B=class extends c{constructor(){super(...arguments),this.src=``,this.alt=``,this.position=`center`,this.cover=!1,this.lazy=!1,this.hasLoaded=!1,this.hasError=!1}static{this.styles=r`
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
    `}};sa([a({type:String})],B.prototype,`src`,void 0),sa([a({type:String})],B.prototype,`alt`,void 0),sa([a({type:String,reflect:!0})],B.prototype,`position`,void 0),sa([a({type:Boolean,reflect:!0})],B.prototype,`cover`,void 0),sa([a({type:Boolean,reflect:!0})],B.prototype,`lazy`,void 0),sa([n()],B.prototype,`hasLoaded`,void 0),sa([n()],B.prototype,`hasError`,void 0),sa([n()],B.prototype,`width`,void 0),sa([n()],B.prototype,`height`,void 0);function ca(){typeof customElements<`u`&&!customElements.get(`fwc-picture`)&&customElements.define(z,B)}ca();var la=d({tagName:z,elementClass:B,react:S});mt();var ua=d({tagName:nt,elementClass:Qe,react:S,events:{onFusionChange:`fusion-change`}}),da=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},fa=`fwc-ripple`,pa=class extends c{constructor(){super(...arguments),this.primary=!1,this.accent=!1,this.unbounded=!1,this.activated=!1,this.selected=!1,this.disabled=!1}static{this.styles=r`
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
  `}trigger(e,t){if(this.disabled)return;let n=this.shadowRoot?.querySelector(`.surface`);if(!n)return;let r=this.getBoundingClientRect(),i=Math.max(r.width,r.height,24),a=document.createElement(`span`);a.className=`wave`,a.style.width=`${i}px`,a.style.height=`${i}px`;let o=(e??r.width/2)-i/2,s=(t??r.height/2)-i/2;a.style.left=`${o}px`,a.style.top=`${s}px`,n.append(a),a.addEventListener(`animationend`,()=>a.remove(),{once:!0})}render(){return i`<span class="surface" part="surface" aria-hidden="true"></span>`}};da([a({type:Boolean,reflect:!0})],pa.prototype,`primary`,void 0),da([a({type:Boolean,reflect:!0})],pa.prototype,`accent`,void 0),da([a({type:Boolean,reflect:!0})],pa.prototype,`unbounded`,void 0),da([a({type:Boolean,reflect:!0})],pa.prototype,`activated`,void 0),da([a({type:Boolean,reflect:!0})],pa.prototype,`selected`,void 0),da([a({type:Boolean,reflect:!0})],pa.prototype,`disabled`,void 0);function ma(){typeof customElements<`u`&&!customElements.get(`fwc-ripple`)&&customElements.define(fa,pa)}ma();var ha=d({tagName:fa,elementClass:pa,react:S}),ga=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},_a=`fwc-segmented-control-item`,V=class extends c{constructor(){super(...arguments),this.value=``,this.disabled=!1,this.selected=!1,this.size=`md`,this.fullWidth=!1,this.groupDisabled=!1,this.rovingTabIndex=-1}static{this.styles=r`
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
  `}get isDisabled(){return this.disabled||this.groupDisabled}focus(e){this.buttonEl?.focus(e)}requestSelection(){this.isDisabled||this.dispatchEvent(new CustomEvent(`fwc-segmented-control-item-select`,{detail:{item:this},bubbles:!0,composed:!0}))}handleKeyDown(e){(e.key===` `||e.key===`Enter`)&&(e.preventDefault(),this.requestSelection())}render(){let e=this.isDisabled;return i`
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
    `}};ga([a({type:String,reflect:!0})],V.prototype,`value`,void 0),ga([a({type:Boolean,reflect:!0})],V.prototype,`disabled`,void 0),ga([a({type:Boolean,reflect:!0})],V.prototype,`selected`,void 0),ga([a({type:String,reflect:!0})],V.prototype,`size`,void 0),ga([a({type:Boolean,reflect:!0,attribute:`full-width`})],V.prototype,`fullWidth`,void 0),ga([a({attribute:!1})],V.prototype,`groupDisabled`,void 0),ga([a({attribute:!1})],V.prototype,`rovingTabIndex`,void 0),ga([y(`button`)],V.prototype,`buttonEl`,void 0);function va(){typeof customElements<`u`&&!customElements.get(`fwc-segmented-control-item`)&&customElements.define(_a,V)}var ya=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ba=`fwc-segmented-control`,xa=class extends c{constructor(){super(...arguments),this.value=``,this.size=`md`,this.fullWidth=!1,this.disabled=!1,this.label=``,this.handleItemSelect=e=>{e.stopPropagation();let t=e.detail?.item;t&&this.selectItem(t)}}static{this.styles=r`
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
  `}get items(){let e=this.shadowRoot?.querySelector(`slot`);if(e){let t=e.assignedElements({flatten:!0}).filter(e=>e instanceof V);if(t.length>0)return t}return Array.from(this.children).filter(e=>e instanceof V)}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-segmented-control-item-select`,this.handleItemSelect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`fwc-segmented-control-item-select`,this.handleItemSelect)}updated(){this.syncItems()}handleSlotChange(){this.syncItems()}syncItems(){let e=this.items;if(e.length===0)return;if(!this.value){let t=e.find(e=>e.selected&&e.value);t&&(this.value=t.value)}let t=e.filter(e=>!this.disabled&&!e.disabled),n=t.find(e=>e.value===this.value)??t[0]??null;for(let t of e)t.size=this.size,t.fullWidth=this.fullWidth,t.groupDisabled=this.disabled,t.selected=!!this.value&&t.value===this.value,t.rovingTabIndex=t===n?0:-1}selectItem(e,t=!1){if(this.disabled||e.disabled)return;let n=e.value,r=n!==this.value;this.value=n,this.syncItems(),t&&e.focus(),r&&this.dispatchEvent(new CustomEvent(`change`,{detail:{value:n},bubbles:!0,composed:!0}))}handleKeyDown(e){if(this.disabled)return;let t=e.key;if(t!==`ArrowLeft`&&t!==`ArrowRight`&&t!==`ArrowUp`&&t!==`ArrowDown`&&t!==`Home`&&t!==`End`)return;let n=this.items.filter(e=>!e.disabled);if(n.length===0)return;e.preventDefault();let r=e.composedPath(),i=n.findIndex(e=>e===document.activeElement||r.includes(e));i<0&&(i=n.findIndex(e=>e.selected)),i<0&&(i=0);let a=i;t===`ArrowRight`||t===`ArrowDown`?a=(i+1)%n.length:t===`ArrowLeft`||t===`ArrowUp`?a=(i-1+n.length)%n.length:t===`Home`?a=0:t===`End`&&(a=n.length-1);let o=n[a];o&&this.selectItem(o,!0)}render(){return i`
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
    `}};ya([a({type:String})],xa.prototype,`value`,void 0),ya([a({type:String,reflect:!0})],xa.prototype,`size`,void 0),ya([a({type:Boolean,reflect:!0,attribute:`full-width`})],xa.prototype,`fullWidth`,void 0),ya([a({type:Boolean,reflect:!0})],xa.prototype,`disabled`,void 0),ya([a({type:String})],xa.prototype,`label`,void 0);function Sa(){va(),typeof customElements<`u`&&!customElements.get(`fwc-segmented-control`)&&customElements.define(ba,xa)}Sa();var Ca=Object.assign(d({tagName:ba,elementClass:xa,react:S,events:{onChange:`change`}}),{Item:d({tagName:_a,elementClass:V,react:S})}),wa=d({tagName:ge,elementClass:_e,react:S,events:{onSelected:`selected`,onChange:`change`}}),H=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ta=`fwc-side-sheet`,Ea=480,Da=24,Oa={fromAttribute(e){return e!==null&&e.toLowerCase()!==`false`},toAttribute(e){return e?``:null}},U=class extends c{constructor(){super(...arguments),this.open=!1,this.dismissible=!0,this.animated=!0,this.modal=!0,this.minWidth=Ea,this.enableFullscreen=!1,this.panelWidth=Ea,this.resizing=!1,this.fullscreen=!1,this.hasTitleSlot=!1,this.hasSubtitleSlot=!1,this.hasIndicatorSlot=!1,this.dragStartX=0,this.dragStartWidth=Ea,this.handleDocumentKeyDown=e=>{this.open&&this.dismissible&&e.key===`Escape`&&(e.preventDefault(),this.requestClose(`escape`))},this.handleFullscreenChange=()=>{typeof document<`u`&&(!document.fullscreenElement&&this.fullscreen&&this.panelEl?this.fullscreen=!1:document.fullscreenElement===this.panelEl&&(this.fullscreen=!0))},this.handleWindowPointerMove=e=>{if(!this.resizing)return;let t=this.dragStartX-e.clientX;this.panelWidth=this.clampWidth(this.dragStartWidth+t)},this.handleWindowPointerUp=()=>{this.stopPointerResize(!0)}}static{this.styles=r`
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
  `}get isOpen(){return this.open}set isOpen(e){this.open=!!e}get isDismissable(){return this.dismissible}set isDismissable(e){this.dismissible=!!e}get currentWidth(){return this.clampWidth(this.panelWidth)}get isFullscreen(){return this.fullscreen}connectedCallback(){super.connectedCallback(),this.panelWidth=this.resolveInitialWidth(),typeof document<`u`&&document.addEventListener(`fullscreenchange`,this.handleFullscreenChange)}disconnectedCallback(){super.disconnectedCallback(),this.removeDocumentKeyListener(),this.stopPointerResize(!1),typeof document<`u`&&document.removeEventListener(`fullscreenchange`,this.handleFullscreenChange)}willUpdate(e){if(e.has(`width`)||e.has(`minWidth`)||e.has(`maxWidth`)){let t=e.has(`width`)&&this.width!==void 0?this.width:Math.max(this.panelWidth,this.getMinWidth());this.panelWidth=this.clampWidth(t)}}updated(e){e.has(`open`)&&(this.open?(this.syncSlotPresence(),this.addDocumentKeyListener()):(this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen()))}show(){this.open=!0}close(e=`api`){this.requestClose(e)}toggleFullscreen(){this.fullscreen?this.exitFullscreen():this.enterFullscreen()}getMinWidth(){return Number.isFinite(this.minWidth)&&this.minWidth>0?this.minWidth:Ea}getMaxWidth(){let e=typeof window<`u`&&Number.isFinite(window.innerWidth)&&window.innerWidth>0?window.innerWidth:1/0,t=this.maxWidth!==void 0&&Number.isFinite(this.maxWidth)&&this.maxWidth>0?this.maxWidth:1/0;return Math.max(this.getMinWidth(),Math.min(e,t))}clampWidth(e){let t=this.getMinWidth(),n=this.getMaxWidth();return Math.round(Math.min(n,Math.max(t,e)))}resolveInitialWidth(){let e=this.width!==void 0&&Number.isFinite(this.width)?this.width:this.getMinWidth();return this.clampWidth(e)}addDocumentKeyListener(){typeof document<`u`&&document.addEventListener(`keydown`,this.handleDocumentKeyDown)}removeDocumentKeyListener(){typeof document<`u`&&document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}enterFullscreen(){this.fullscreen=!0,this.panelEl&&typeof this.panelEl.requestFullscreen==`function`&&Promise.resolve(this.panelEl.requestFullscreen()).catch(()=>{})}exitFullscreen(){this.fullscreen=!1,typeof document<`u`&&document.fullscreenElement&&typeof document.exitFullscreen==`function`&&Promise.resolve(document.exitFullscreen()).catch(()=>{})}handleScrimClick(){this.modal&&this.dismissible&&this.requestClose(`backdrop`)}handleCloseClick(){this.requestClose(`close-button`)}requestClose(e){if(!this.open)return;this.open=!1,this.removeDocumentKeyListener(),this.stopPointerResize(!1),this.fullscreen&&this.exitFullscreen();let t={reason:e};this.dispatchEvent(new CustomEvent(`close`,{detail:t,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-close`,{detail:t,bubbles:!0,composed:!0}))}handleResizePointerDown(e){if(e.button!==0&&e.pointerType===`mouse`)return;e.preventDefault(),e.stopPropagation(),this.dragStartX=e.clientX,this.dragStartWidth=this.currentWidth,this.resizing=!0,this.activePointerId=e.pointerId;let t=e.currentTarget;if(this.dragHandleEl=t??void 0,t&&typeof t.setPointerCapture==`function`)try{t.setPointerCapture(e.pointerId)}catch{}window.addEventListener(`pointermove`,this.handleWindowPointerMove),window.addEventListener(`pointerup`,this.handleWindowPointerUp),window.addEventListener(`pointercancel`,this.handleWindowPointerUp)}stopPointerResize(e){if(this.resizing){if(window.removeEventListener(`pointermove`,this.handleWindowPointerMove),window.removeEventListener(`pointerup`,this.handleWindowPointerUp),window.removeEventListener(`pointercancel`,this.handleWindowPointerUp),this.dragHandleEl&&this.activePointerId!==void 0&&typeof this.dragHandleEl.releasePointerCapture==`function`)try{this.dragHandleEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragHandleEl=void 0,this.resizing=!1,e&&this.emitResize()}}handleResizeKeyDown(e){if(e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let t=e.key===`ArrowLeft`?Da:-24,n=this.clampWidth(this.currentWidth+t);n!==this.panelWidth&&(this.panelWidth=n,this.emitResize())}emitResize(){let e={width:this.currentWidth};this.dispatchEvent(new CustomEvent(`resize`,{detail:e,bubbles:!1,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-resize`,{detail:e,bubbles:!0,composed:!0}))}slotHasContent(e){return e?e.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||!!e.textContent?.trim()):!1}syncSlotPresence(){this.hasTitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="title"]`)),this.hasSubtitleSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="subtitle"]`)),this.hasIndicatorSlot=this.slotHasContent(this.renderRoot.querySelector(`slot[name="indicator"]`))}handleTitleSlotChange(e){this.hasTitleSlot=this.slotHasContent(e.target)}handleSubtitleSlotChange(e){this.hasSubtitleSlot=this.slotHasContent(e.target)}handleIndicatorSlotChange(e){this.hasIndicatorSlot=this.slotHasContent(e.target)}renderControls(){return i`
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
        style=${Ce(r)}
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
                        style=${Ce({backgroundColor:this.indicatorColor})}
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
    `}};H([a({type:Boolean,reflect:!0})],U.prototype,`open`,void 0),H([a({attribute:`is-open`,converter:Oa})],U.prototype,`isOpen`,null),H([a({converter:Oa,reflect:!0})],U.prototype,`dismissible`,void 0),H([a({attribute:`is-dismissable`,converter:Oa})],U.prototype,`isDismissable`,null),H([a({attribute:`animate`,converter:Oa,reflect:!0})],U.prototype,`animated`,void 0),H([a({converter:Oa,reflect:!0})],U.prototype,`modal`,void 0),H([a({type:Number,attribute:`min-width`})],U.prototype,`minWidth`,void 0),H([a({type:Number})],U.prototype,`width`,void 0),H([a({type:Number,attribute:`max-width`})],U.prototype,`maxWidth`,void 0),H([a({type:Boolean,attribute:`enable-fullscreen`,reflect:!0})],U.prototype,`enableFullscreen`,void 0),H([a({type:String})],U.prototype,`heading`,void 0),H([a({type:String,attribute:`sub-heading`})],U.prototype,`subHeading`,void 0),H([a({type:String,attribute:`indicator-color`})],U.prototype,`indicatorColor`,void 0),H([n()],U.prototype,`panelWidth`,void 0),H([n()],U.prototype,`resizing`,void 0),H([n()],U.prototype,`fullscreen`,void 0),H([n()],U.prototype,`hasTitleSlot`,void 0),H([n()],U.prototype,`hasSubtitleSlot`,void 0),H([n()],U.prototype,`hasIndicatorSlot`,void 0),H([y(`.panel`)],U.prototype,`panelEl`,void 0);function ka(){o({fullscreen:s,fullscreen_exit:u}),Xe(),typeof customElements<`u`&&!customElements.get(`fwc-side-sheet`)&&customElements.define(Ta,U)}ka();var Aa=d({tagName:Ta,elementClass:U,react:S,events:{onClose:`close`,onFusionClose:`fusion-close`,onResize:`resize`,onFusionResize:`fusion-resize`}}),ja=S.forwardRef(function({animate:e,animated:t,...n},r){let i=e??t;return(0,C.jsx)(Aa,{ref:r,...n,animated:i})});function Ma({title:e,children:t,style:n,...r}){return(0,C.jsx)(`h2`,{slot:`title`,style:{margin:0,fontSize:`1.25rem`,fontWeight:500,lineHeight:1.3,...n},...r,children:e??t})}function Na({subTitle:e,children:t,style:n,...r}){return(0,C.jsx)(`p`,{slot:`subtitle`,style:{margin:0,fontSize:`0.75rem`,lineHeight:1.4,color:`var(--eds-color-text-neutral-subtle, #565656)`,...n},...r,children:e??t})}function Pa({children:e,style:t,...n}){return(0,C.jsx)(`div`,{slot:`actions`,style:{display:`inline-flex`,alignItems:`center`,gap:`var(--eds-spacing-horizontal-3xs, 4px)`,...t},...n,children:e})}function Fa({children:e,...t}){return(0,C.jsx)(`div`,{...t,children:e})}function Ia({color:e,style:t,...n}){return(0,C.jsx)(`span`,{slot:`indicator`,style:{display:`block`,width:`8px`,height:`3rem`,marginInlineEnd:`var(--eds-spacing-horizontal-md, 1rem)`,borderRadius:`2px`,backgroundColor:e??`var(--eds-color-bg-accent-fill-emphasis-default, #007079)`,flexShrink:0,...t},...n})}var La=Object.assign(ja,{Title:Ma,SubTitle:Na,Actions:Pa,Content:Fa,Indicator:Ia});bt(),Ct();var Ra=d({tagName:St,elementClass:Et,react:S}),za=d({tagName:ue,elementClass:We,react:S,events:{onInput:`input`,onChange:`change`}}),W=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ba=`fwc-split-panel`,Va=15,Ha=85,Ua=160,Wa=600,Ga=2,Ka=10,qa=16;function G(e,t,n){return Math.min(Math.max(t,n),Math.max(Math.min(t,n),e))}function Ja(e){return Math.round(e*100)/100}var K=class extends c{constructor(){super(...arguments),this.orientation=`horizontal`,this.position=50,this.snapThreshold=12,this.disabled=!1,this.label=`Resize panels`,this.dragging=!1}static{this.styles=r`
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
  `}get isPixelMode(){return typeof this.positionInPixels==`number`&&Number.isFinite(this.positionInPixels)}get effectiveMin(){return typeof this.min==`number`&&Number.isFinite(this.min)?this.min:this.isPixelMode?Ua:Va}get effectiveMax(){return typeof this.max==`number`&&Number.isFinite(this.max)?this.max:this.isPixelMode?Wa:Ha}getContainerSize(){let e=this.getBoundingClientRect();return this.orientation===`vertical`?e.height:e.width}parseSnapPoints(e){if(!this.snap)return[];let t=[];for(let n of this.snap.trim().split(/\s+/))if(n){if(n.endsWith(`%`)){let r=Number.parseFloat(n.slice(0,-1));Number.isFinite(r)&&e>0&&t.push(r/100*e)}else if(n.endsWith(`px`)){let e=Number.parseFloat(n.slice(0,-2));Number.isFinite(e)&&t.push(e)}else{let r=Number.parseFloat(n);Number.isFinite(r)&&t.push(this.isPixelMode?r:r/100*e)}}return t}applySnap(e,t){let n=this.parseSnapPoints(t);if(n.length===0)return e;let r=e,i=this.snapThreshold;for(let t of n){let n=Math.abs(t-e);n<=i&&(i=n,r=t)}return r}commitPosition(e,t){let n=Ja(e),r=Math.round(t),i=this.isPixelMode&&this.positionInPixels!==r||this.position!==n;this.position=n,this.isPixelMode&&(this.positionInPixels=r),i&&this.dispatchEvent(new CustomEvent(`reposition`,{detail:{position:n,positionInPixels:r},bubbles:!0,composed:!0}))}updateFromPointerCoordinate(e,t){let n=this.applySnap(e,t);if(this.isPixelMode){let e=t>0?Math.min(this.effectiveMax,t):this.effectiveMax,r=G(n,this.effectiveMin,e),i=t>0?G(r/t*100,0,100):0;this.commitPosition(i,r);return}if(t<=0)return;let r=G(n/t*100,G(this.effectiveMin,0,100),G(this.effectiveMax,0,100)),i=r/100*t;this.commitPosition(r,i)}handlePointerDown(e){this.disabled||e.button!==0||(e.preventDefault(),this.dragging=!0,this.activePointerId=e.pointerId,this.dividerEl?.focus(),this.dividerEl?.setPointerCapture?.(e.pointerId))}handlePointerMove(e){if(!this.dragging||this.disabled)return;let t=this.getBoundingClientRect(),n=this.orientation===`vertical`?t.height:t.width,r=this.orientation===`vertical`?e.clientY-t.top:e.clientX-t.left;this.updateFromPointerCoordinate(r,n)}handlePointerEnd(e){if(this.dragging){if(this.activePointerId!==void 0)try{this.dividerEl?.hasPointerCapture?.(this.activePointerId)&&this.dividerEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragging=!1,e.type===`pointerup`&&e.preventDefault()}}handleKeyDown(e){if(this.disabled)return;let t=this.orientation===`vertical`,n=t?`ArrowUp`:`ArrowLeft`,r=t?`ArrowDown`:`ArrowRight`;if(e.key!==n&&e.key!==r&&e.key!==`Home`&&e.key!==`End`)return;e.preventDefault();let i=this.getContainerSize();if(this.isPixelMode){let t=this.positionInPixels??Ua,a=this.effectiveMin,o=i>0?Math.min(this.effectiveMax,i):this.effectiveMax,s=i>0?Math.max(qa,Math.round(i*.1)):80,c=e.shiftKey?s:qa,l=t;e.key===n?l=t-c:e.key===r?l=t+c:e.key===`Home`?l=a:e.key===`End`&&(l=o);let u=G(l,a,o),d=i>0?G(u/i*100,0,100):0;this.commitPosition(d,u);return}let a=G(this.effectiveMin,0,100),o=G(this.effectiveMax,0,100),s=G(this.position,a,o),c=e.shiftKey?Ka:Ga,l=s;e.key===n?l=s-c:e.key===r?l=s+c:e.key===`Home`?l=a:e.key===`End`&&(l=o);let u=G(l,a,o),d=i>0?u/100*i:0;this.commitPosition(u,d)}render(){let e=this.isPixelMode,n=e?this.effectiveMin:G(this.effectiveMin,0,100),r=e?this.effectiveMax:G(this.effectiveMax,0,100),a=G(e?this.positionInPixels??n:this.position,n,r),o=`${e?`${a}px`:`max(0px, calc(${a}% - var(--fwc-split-panel-divider-width, 6px) / 2))`} var(--fwc-split-panel-divider-width, 6px) minmax(0, 1fr)`,s=this.orientation===`vertical`?{gridTemplateRows:o,gridTemplateColumns:`minmax(0, 1fr)`}:{gridTemplateColumns:o,gridTemplateRows:`minmax(0, 1fr)`},c=this.orientation===`vertical`?`horizontal`:`vertical`;return i`
      <div class="base" part="base" style=${Ce(s)}>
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
          aria-valuenow=${Math.round(a)}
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
    `}};W([a({type:String,reflect:!0})],K.prototype,`orientation`,void 0),W([a({type:Number})],K.prototype,`position`,void 0),W([a({type:Number,attribute:`position-in-pixels`})],K.prototype,`positionInPixels`,void 0),W([a({type:Number})],K.prototype,`min`,void 0),W([a({type:Number})],K.prototype,`max`,void 0),W([a({type:String})],K.prototype,`snap`,void 0),W([a({type:Number,attribute:`snap-threshold`})],K.prototype,`snapThreshold`,void 0),W([a({type:Boolean,reflect:!0})],K.prototype,`disabled`,void 0),W([a({type:String})],K.prototype,`label`,void 0),W([a({type:Boolean,reflect:!0})],K.prototype,`dragging`,void 0),W([y(`.divider`)],K.prototype,`dividerEl`,void 0);function Ya(){typeof customElements<`u`&&!customElements.get(`fwc-split-panel`)&&customElements.define(Ba,K)}Ya();var Xa=d({tagName:Ba,elementClass:K,react:S,events:{onReposition:`reposition`}}),Za=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Qa=`fwc-step`,q=class extends c{constructor(){super(...arguments),this.stepKey=``,this.title=``,this.disabled=!1,this.done=!1,this.active=!1}static{this.styles=r`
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
    `}};Za([a({type:String,reflect:!0,attribute:`step-key`})],q.prototype,`stepKey`,void 0),Za([a({type:String,reflect:!0})],q.prototype,`title`,void 0),Za([a({type:String,reflect:!0})],q.prototype,`description`,void 0),Za([a({type:Boolean,reflect:!0})],q.prototype,`disabled`,void 0),Za([a({type:Boolean,reflect:!0})],q.prototype,`done`,void 0),Za([a({type:Number,reflect:!0})],q.prototype,`position`,void 0),Za([a({type:String,reflect:!0})],q.prototype,`badge`,void 0),Za([a({type:Boolean,reflect:!0})],q.prototype,`active`,void 0);function $a(){typeof customElements<`u`&&!customElements.get(`fwc-step`)&&customElements.define(Qa,q)}var eo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},J=`fwc-stepper`,Y=class extends c{constructor(){super(...arguments),this.forceOrder=!1,this.hideNavButtons=!1,this.verticalSteps=!1,this.horizontalTitle=!1,this.divider=!1,this.currentStepKey=``,this.stepsVersion=0,this.handleStepUpdated=e=>{e.stopPropagation(),this.stepsVersion+=1}}static{this.styles=r`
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
  `}connectedCallback(){super.connectedCallback(),this.addEventListener(`fwc-step-updated`,this.handleStepUpdated)}disconnectedCallback(){this.removeEventListener(`fwc-step-updated`,this.handleStepUpdated),super.disconnectedCallback()}willUpdate(e){e.has(`stepKey`)&&this.stepKey!==void 0?this.currentStepKey=this.stepKey:e.has(`initialStepKey`)&&this.stepKey===void 0&&!this.currentStepKey&&this.initialStepKey&&(this.currentStepKey=this.initialStepKey)}updated(){this.syncStepElements()}get activeStepKey(){return this.stepKey===void 0?this.currentStepKey?this.currentStepKey:this.initialStepKey?this.initialStepKey:this.getStepElements()[0]?.stepKey??``:this.stepKey}next(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.find(e=>e.position>t.position&&!e.disabled);n&&this.selectStep(n.key)}previous(){let e=this.getResolvedSteps(),t=e.find(e=>e.active);if(!t)return;let n=e.filter(e=>e.position<t.position&&!e.disabled),r=n[n.length-1];r&&this.selectStep(r.key)}goToStep(e){let t=this.getResolvedSteps().find(t=>t.key===e);t&&!t.disabled&&this.selectStep(t.key)}handleSlotChange(){let e=this.getStepElements();if(!this.currentStepKey&&this.stepKey===void 0){let t=this.initialStepKey&&e.some(e=>e.stepKey===this.initialStepKey)?this.initialStepKey:e[0]?.stepKey??``;t&&(this.currentStepKey=t)}this.stepsVersion+=1,this.syncStepElements()}getStepElements(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===Qa)}getResolvedSteps(){let e=this.getStepElements(),t=this.activeStepKey,n=e.findIndex(e=>e.stepKey===t),r=n===-1?0:n,i=r+1;return e.map((e,t)=>{let n=e.position??t+1,a=t===r,o=this.forceOrder?n<i:!!e.done;return{element:e,key:e.stepKey||`step-${n}`,title:e.title,description:e.description,position:n,disabled:!!e.disabled,done:o,active:a,customBadge:e.getCustomBadgeText()}})}syncStepElements(){let e=this.getResolvedSteps();for(let t of e)t.element.active!==t.active&&(t.element.active=t.active)}selectStep(e){let t=this.getResolvedSteps(),n=t.find(t=>t.key===e);if(!n||n.disabled||n.key===this.activeStepKey)return;this.stepKey===void 0&&(this.currentStepKey=e);let r=t.map(e=>({key:e.key,position:e.position,disabled:e.disabled,done:this.forceOrder?e.position<n.position:e.done}));this.dispatchEvent(new CustomEvent(`change`,{detail:{stepKey:e,allSteps:r},bubbles:!0,composed:!0}))}handleStepClick(e){this.forceOrder||e.disabled||this.selectStep(e.key)}renderBadge(e){let t=e.disabled?`disabled`:e.active?`active`:e.done?`done`:`default`,n=e.customBadge?e.customBadge:e.done?i`<fwc-icon name="done"></fwc-icon>`:e.position;return i`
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
    `}};eo([a({type:String,attribute:`step-key`})],Y.prototype,`stepKey`,void 0),eo([a({type:String,attribute:`initial-step-key`})],Y.prototype,`initialStepKey`,void 0),eo([a({type:Boolean,reflect:!0,attribute:`force-order`})],Y.prototype,`forceOrder`,void 0),eo([a({type:Boolean,reflect:!0,attribute:`hide-nav-buttons`})],Y.prototype,`hideNavButtons`,void 0),eo([a({type:Boolean,reflect:!0,attribute:`vertical-steps`})],Y.prototype,`verticalSteps`,void 0),eo([a({type:Boolean,reflect:!0,attribute:`horizontal-title`})],Y.prototype,`horizontalTitle`,void 0),eo([a({type:Boolean,reflect:!0})],Y.prototype,`divider`,void 0),eo([n()],Y.prototype,`currentStepKey`,void 0),eo([n()],Y.prototype,`stepsVersion`,void 0);function to(){l(),$a(),typeof customElements<`u`&&!customElements.get(`fwc-stepper`)&&customElements.define(J,Y)}to(),$a();var no=d({tagName:J,elementClass:Y,react:S,events:{onStepChange:`change`}}),ro=d({tagName:Qa,elementClass:q,react:S});function io({onChange:e,forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,children:c,className:l,style:u}){let d=S.useCallback(t=>{e?.(t.detail.stepKey,t.detail.allSteps)},[e]);return(0,C.jsx)(no,{forceOrder:t,initialStepKey:n,stepKey:r,hideNavButtons:i,verticalSteps:a,horizontalTitle:o,divider:s,onStepChange:d,className:l,style:u,children:c})}function ao({title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,children:s,className:c,style:l}){return(0,C.jsx)(ro,{title:e,stepKey:t,description:n,disabled:r,position:i,done:a,badge:o,className:c,style:l,children:s})}var X=Object.assign(d({tagName:Ge,elementClass:xe,react:S,events:{onSort:`sort`}}),{Head:d({tagName:Ae,elementClass:ke,react:S}),Body:d({tagName:Ke,elementClass:Te,react:S}),Row:d({tagName:De,elementClass:Oe,react:S}),HeaderCell:d({tagName:Re,elementClass:Fe,react:S,events:{onSort:`sort`}}),Cell:d({tagName:g,elementClass:Ue,react:S})}),oo=d({tagName:we,elementClass:Le,react:S,events:{onChange:`change`}}),so=d({tagName:Pe,elementClass:He,react:S}),co=d({tagName:Be,elementClass:Ee,react:S}),lo=S.createContext(void 0);function uo({id:e,tabKey:t,title:n,right:r,align:i,disabled:a,active:o,children:s,className:c,style:l}){return(0,C.jsx)(so,{tabKey:t??e,title:typeof n==`string`?n:void 0,align:i??(r?`right`:`left`),disabled:a,active:o,className:c,style:l,children:n??s})}var fo=co;function po(e){return S.isValidElement(e)&&e.type===uo}function mo(e){return S.isValidElement(e)&&e.type===fo}function ho(e){if(e!==void 0)return typeof e==`number`?`${e}px`:e}function go({activeIndex:e,activeTab:t,variant:n=`default`,scrollable:r=!1,displayLine:i=!0,panelHeight:a,height:o,urlParam:s,onChange:c,children:l,className:u,style:d}){let f=S.useContext(lo),ee=S.Children.toArray(l),p=ee.some(mo),te=ee.filter(po),m=!p&&te.length>0&&te.every(e=>e.props.title!==void 0||e.props.component!==void 0||e.props.children!==void 0),ne=S.useMemo(()=>{if(!m)return[];let e=[],t=[];for(let n of te)n.props.right||n.props.align===`right`?t.push(n):e.push(n);return[...e,...t]},[m,te]),h=S.useMemo(()=>(m?ne:te).map((e,t)=>e.props.tabKey??e.props.id??String(t)).join(`\0`),[m,ne,te]),re=f?.registerTabs;S.useEffect(()=>{if(!re)return;let e=h?h.split(`\0`):[];re(e)},[re,h]);let ie=e??(f?f.activeTab:void 0),ae=t??(f?f.activeTabKey:void 0),oe=s??f?.urlParam,se=ho(a??o),ce=S.useCallback(e=>{f&&(e.detail.tabKey===void 0?f.setActiveTabIndex(e.detail.index):f.setActiveTab(e.detail.tabKey)),c?.(e)},[f,c]),le={...ie===void 0?{}:{activeIndex:ie},...ae===void 0?{}:{activeTab:ae},variant:n,scrollable:r,displayLine:i,panelHeight:se,urlParam:oe,onChange:ce,className:u,style:d};return m?(0,C.jsxs)(oo,{...le,children:[ne.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`,r=e.props.align??(e.props.right?`right`:`left`);return(0,C.jsx)(so,{tabKey:n,align:r,disabled:e.props.disabled,className:e.props.className,style:e.props.style,children:e.props.title??n},`${n}-tab`)}),ne.map((e,t)=>{let n=e.props.tabKey??e.props.id??`tab-${t}`;return(0,C.jsx)(co,{tabKey:n,children:e.props.component??e.props.children},`${n}-panel`)})]}):(0,C.jsx)(oo,{...le,children:l})}var _o=d({tagName:Ve,elementClass:Ie,react:S,events:{onFusionInput:`fusion-input`,onFusionChange:`fusion-change`}}),vo=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},yo=`fwc-tooltip`,bo=0;function xo(e){let t=e.split(`-`)[0];return t===`bottom`||t===`left`||t===`right`?t:`top`}function So(e,t){for(let n of e.children)if(n.getAttribute(`slot`)===t)return!0;return!1}var Co=class extends c{constructor(){super(...arguments),this.tooltipId=`fwc-tooltip-${++bo}`,this.tooltipTitleValue=``,this.content=``,this.placement=`top`,this.enterDelay=250,this.disabled=!1,this.open=!1,this.resolvedPlacement=`top`,this.handleDocumentKeyDown=e=>{e.key===`Escape`&&this.open&&(this.clearEnterTimer(),this.setOpenState(!1))}}static{this.styles=r`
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
  `}get title(){return this.tooltipTitleValue}set title(e){let t=e??``,n=this.tooltipTitleValue;n!==t&&(this.tooltipTitleValue=t,this.requestUpdate(`title`,n)),this.hasAttribute(`title`)&&this.removeAttribute(`title`)}attributeChangedCallback(e,t,n){e===`title`?n!==null&&(this.title=n):super.attributeChangedCallback(e,t,n)}connectedCallback(){super.connectedCallback();let e=this.getAttribute(`title`);e!==null&&(this.title=e)}disconnectedCallback(){super.disconnectedCallback(),this.clearEnterTimer(),this.stopPositioning(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown)}updated(e){e.has(`disabled`)&&this.disabled&&(this.clearEnterTimer(),this.open&&=!1),(e.has(`open`)||e.has(`disabled`)||e.has(`placement`)||e.has(`content`)||e.has(`title`))&&(this.isEffectivelyOpen?(this.startPositioning(),document.addEventListener(`keydown`,this.handleDocumentKeyDown)):(this.stopPositioning(),document.removeEventListener(`keydown`,this.handleDocumentKeyDown)))}get effectiveText(){return this.content||this.tooltipTitleValue}get hasContent(){return this.effectiveText.length>0||So(this,`content`)}get isEffectivelyOpen(){return this.open&&!this.disabled&&this.hasContent}clearEnterTimer(){this.enterTimer!==void 0&&(clearTimeout(this.enterTimer),this.enterTimer=void 0)}setOpenState(e){if(e&&(this.disabled||!this.hasContent)||this.open===e)return;this.open=e;let t={open:this.open};this.dispatchEvent(new CustomEvent(`toggle`,{detail:t,bubbles:!0,composed:!0}))}startPositioning(){if(this.stopPositioning(),!this.triggerEl||!this.tooltipEl)return;let e=this.triggerEl,t=this.tooltipEl,n=this.arrowEl,r=()=>{let r=[at(8),et(),pt({padding:8}),...n?[it({element:n,padding:6})]:[]];dt(e,t,{placement:this.placement,strategy:`fixed`,middleware:r}).then(({x:e,y:r,placement:i,middlewareData:a})=>{t.style.left=`${Math.round(e)}px`,t.style.top=`${Math.round(r)}px`;let o=xo(i);if(this.resolvedPlacement!==o&&(this.resolvedPlacement=o),n&&a.arrow){let{x:e,y:t}=a.arrow,r={top:`bottom`,bottom:`top`,left:`right`,right:`left`}[o];n.style.left=e==null?``:`${Math.round(e)}px`,n.style.top=t==null?``:`${Math.round(t)}px`,n.style.right=``,n.style.bottom=``,n.style[r]=`-4px`}})};this.cleanupAutoUpdate=ct(e,t,r),r()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}handlePointerEnter(){if(this.disabled||!this.hasContent)return;this.clearEnterTimer();let e=Number.isFinite(this.enterDelay)?Math.max(0,this.enterDelay):250;e===0?this.setOpenState(!0):this.enterTimer=setTimeout(()=>{this.enterTimer=void 0,this.setOpenState(!0)},e)}handlePointerLeave(){this.clearEnterTimer(),this.setOpenState(!1)}handleFocusIn(){this.clearEnterTimer(),this.setOpenState(!0)}handleFocusOut(){this.clearEnterTimer(),this.setOpenState(!1)}handleContentSlotChange(){this.requestUpdate()}render(){let e=this.isEffectivelyOpen,n=this.hasContent&&!this.disabled?this.tooltipId:t;return i`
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
    `}};vo([a({type:String})],Co.prototype,`content`,void 0),vo([a({type:String,attribute:`title`,noAccessor:!0})],Co.prototype,`title`,null),vo([a({type:String,reflect:!0})],Co.prototype,`placement`,void 0),vo([a({type:Number,attribute:`enter-delay`})],Co.prototype,`enterDelay`,void 0),vo([a({type:Boolean,reflect:!0})],Co.prototype,`disabled`,void 0),vo([a({type:Boolean,reflect:!0})],Co.prototype,`open`,void 0),vo([n()],Co.prototype,`resolvedPlacement`,void 0),vo([y(`.trigger`)],Co.prototype,`triggerEl`,void 0),vo([y(`.tooltip`)],Co.prototype,`tooltipEl`,void 0),vo([y(`.arrow`)],Co.prototype,`arrowEl`,void 0);function wo(){typeof customElements<`u`&&!customElements.get(`fwc-tooltip`)&&customElements.define(yo,Co)}wo();var To=d({tagName:yo,elementClass:Co,react:S,events:{onToggle:`toggle`}}),Z=d({tagName:ze,elementClass:je,react:S}),Eo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M4 8h4V4H4v4zm6 12h4v-4h-4v4zm-6 0h4v-4H4v4zm0-6h4v-4H4v4zm6 0h4v-4h-4v4zm6-10v4h4V4h-4zm-6 4h4V4h-4v4zm6 6h4v-4h-4v4zm0 6h4v-4h-4v4z"/></svg>`,Do=[{id:`ctx-1`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`ctx-2`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`ctx-3`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`ctx-4`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`ctx-5`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`},{id:`ctx-6`,title:`Rosebank Development`,subTitle:`PDP International · Aberdeen`,graphic:`list`},{id:`ctx-7`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`}],Oo=[{id:`section-context`,title:`Context`,type:`section`,children:[{id:`custom-svg`,title:`custom svg`,subTitle:`foo bar baz`,graphic:Eo,graphicType:`inline-svg`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`custom-content`,title:`custom content`,subTitle:`foo bar baz`,graphic:`<div style="background: #eb0037; color: #fff; padding: .35rem; border-radius: 4px; display: inline-flex;">${Eo}</div>`,graphicType:`inline-html`,meta:`<fwc-chip disabled variant="outlined" value="Custom meta"></fwc-chip>`,metaType:`inline-html`},{id:`context-1`,title:`Context 1`,graphic:`list`,meta:`alarm`},{id:`context-2`,title:`Context 2`,graphic:`list`,isDisabled:!0},{id:`context-3`,title:`Context 3`,subTitle:`sub title 3`,graphic:`list`},{id:`context-4`,title:`Context 4`,subTitle:`sub title 4`,graphic:`list`,isError:!0},{id:`context-5`,title:`Context 5`,graphic:`list`}]},{id:`section-favourites`,title:`Favourites`,type:`section`,children:[{id:`fav-1`,title:`Favourite 1`,meta:`check`},{id:`fav-2`,title:`Favourite 2`,meta:`check`},{id:`fav-3`,title:`Favourite 3`,meta:`check`},{id:`fav-4`,title:`Favourite 4`,meta:`check`}]}];function ko(e={}){let{initialResult:t=Oo,items:n=Do,closeHandler:r}=e;return{initialResult:t,searchQuery:e=>{let r=e.trim().toLowerCase();if(!r)return t;let i=n.filter(e=>e.title?.toLowerCase().includes(r)||e.subTitle?.toLowerCase().includes(r));return i.length>0?i:[{id:`no-results`,title:`No results found`,subTitle:`No matches for "${e}"`,isDisabled:!0}]},...r?{closeHandler:r}:{}}}ko();var Ao=new Map([{slug:`button`,title:`Button & LinkButton`,category:`Form Controls`,description:`Primary, secondary, and danger action triggers plus semantic anchor links styled with EDS v2 step-9 emphasis and outline tokens.`,tags:[`fwc-button`,`fwc-link-button`],webSubpath:`@equinor/fusion-components-web/button`,reactSubpath:`@equinor/fusion-components-react/button`,a2uiComponent:`Button`,api:{props:[{prop:`variant`,attr:`variant`,type:`'contained' | 'outlined' | 'ghost'`,defaultValue:`'contained'`,description:`Visual emphasis variant (also accepts primary/secondary/danger shorthands).`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 semantic palette color.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Control height and horizontal padding.`},{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Compact 24px toolbar density.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional registered EDS icon name.`},{prop:`trailingIcon`,attr:`trailing-icon`,type:`boolean`,defaultValue:`false`,description:`Render icon after label text.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable interaction and apply disabled EDS styling.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, color, originalEvent }`,description:`Dispatched when an enabled button is activated.`}],slots:[{slot:`default`,description:`Button label text (falls back to label property).`},{slot:`icon / trailingIcon`,description:`Custom icon slots on LinkButton.`}]}},{slug:`icon-button`,title:`Icon Button & Toggle`,category:`Form Controls`,description:`Compact icon-only actions and stateful two-icon toggles with full EDS v2 palette colors, 5 sizes, and optional rounded frames.`,tags:[`fwc-icon-button`,`fwc-icon-button-toggle`],webSubpath:`@equinor/fusion-components-web/icon-button`,reactSubpath:`@equinor/fusion-components-react/icon-button`,api:{props:[{prop:`icon`,attr:`icon`,type:`string`,description:`EDS icon name for <fwc-icon-button>.`},{prop:`onIcon / offIcon`,attr:`on-icon / off-icon`,type:`string`,description:`Active and inactive icon names on <fwc-icon-button-toggle>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 step-9 interactive icon color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large'`,defaultValue:`'medium'`,description:`Icon and touch target scale.`},{prop:`rounded`,attr:`rounded`,type:`boolean`,defaultValue:`false`,description:`Render circular surface ring around the icon button.`},{prop:`on`,attr:`on`,type:`boolean`,defaultValue:`false`,description:`Toggle state on <fwc-icon-button-toggle>.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ icon }`,description:`Fired by <fwc-icon-button> on click.`},{event:`change`,reactProp:`onChange`,payload:`{ isOn: boolean }`,description:`Fired by <fwc-icon-button-toggle> when toggled.`}]}},{slug:`selection-controls`,title:`Checkbox, Radio & Switch`,category:`Form Controls`,description:`Accessible EDS v2 binary and mutually exclusive selection primitives with keyboard navigation and indeterminate support.`,tags:[`fwc-checkbox`,`fwc-radio`,`fwc-switch`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/checkbox`,a2uiComponent:`CheckBox`,api:{props:[{prop:`checked`,attr:`checked`,type:`boolean`,defaultValue:`false`,description:`Checked state on Checkbox and Radio.`},{prop:`indeterminate`,attr:`indeterminate`,type:`boolean`,defaultValue:`false`,description:`Mixed state indicator on Checkbox.`},{prop:`selected`,attr:`selected`,type:`boolean`,defaultValue:`false`,description:`Active state on Switch.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disable user interaction.`},{prop:`name`,attr:`name`,type:`string`,description:`Radio group name for automatic mutual exclusion.`}],events:[{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ checked | selected, value }`,description:`Typed change event dispatched on user toggle.`}]}},{slug:`text-inputs`,title:`Text Input, Area & FormField`,category:`Form Controls`,description:`Single-line text fields, multiline text areas, and accessible formfield wrappers with filled/outlined variants, validation errors, and character counters.`,tags:[`fwc-textinput`,`fwc-textarea`,`fwc-formfield`],webSubpath:`@equinor/fusion-components-web/textinput`,reactSubpath:`@equinor/fusion-components-react/textinput`,a2uiComponent:`TextField`,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label displayed above the control.`},{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Current text value.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Use crisp outlined container instead of filled canvas.`},{prop:`errorMessage`,attr:`error-message`,type:`string`,description:`Validation error message rendered in EDS danger-subtle ink.`},{prop:`charCounter`,attr:`char-counter`,type:`boolean`,defaultValue:`false`,description:`Show live length / maxLength counter.`},{prop:`maxLength`,attr:`max-length`,type:`number`,description:`Maximum permitted character count.`},{prop:`rows`,attr:`rows`,type:`number`,defaultValue:`3`,description:`Visible row height on <fwc-textarea>.`}],events:[{event:`fusion-input`,reactProp:`onFusionInput`,payload:`{ value: string }`,description:`Fired continuously as text changes.`},{event:`fusion-change`,reactProp:`onFusionChange`,payload:`{ value: string }`,description:`Fired on commit/blur.`}]}},{slug:`select`,title:`Select & Searchable Dropdown`,category:`Form Controls`,description:`Accessible combobox selection and provider-driven async searchable dropdowns built on @floating-ui/dom.`,tags:[`fwc-select`,`fwc-searchable-dropdown`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/select`,reactSubpath:`@equinor/fusion-components-react/select`,a2uiComponent:`ChoicePicker`,tallStage:!0,api:{props:[{prop:`label`,attr:`label`,type:`string`,description:`Field label above the trigger.`},{prop:`value`,attr:`value`,type:`string`,description:`Selected option value or search input text.`},{prop:`outlined`,attr:`outlined`,type:`boolean`,defaultValue:`false`,description:`Render outlined border variant.`},{prop:`leadingIcon`,attr:`leading-icon`,type:`string`,defaultValue:`'search'`,description:`Leading EDS icon on <fwc-searchable-dropdown>.`},{prop:`multiple`,attr:`multiple`,type:`boolean`,defaultValue:`false`,description:`Enable multi-select in SearchableDropdown.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value, index }`,description:`Fired when a <fwc-select> option is chosen.`},{event:`select`,reactProp:`onSelect`,payload:`{ selected: SearchableDropdownResult }`,description:`Fired when a <fwc-searchable-dropdown> item is chosen.`}]}},{slug:`typography`,title:`Typography`,category:`Display & Feedback`,description:`EDS v2 typography scale covering headings, ingress, body variants, captions, overlines, semantic colors, and line clamping.`,tags:[`fwc-typography`],webSubpath:`@equinor/fusion-components-web/typography`,reactSubpath:`@equinor/fusion-components-react/typography`,a2uiComponent:`Text`,api:{props:[{prop:`variant`,attr:`variant`,type:`'h1'–'h6' | 'ingress' | 'body_short' | 'body_long' | 'caption' | 'overline' | 'meta' | '*_bold' | '*_italic' | '*_link'`,defaultValue:`'body_short'`,description:`EDS v2 typographic preset.`},{prop:`as`,attr:`as`,type:`'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div'`,description:`Optional semantic HTML element override.`},{prop:`tone / color`,attr:`tone / color`,type:`'default' | 'strong' | 'subtle' | 'primary' | 'accent' | 'danger' | 'warning' | 'success' | 'disabled'`,defaultValue:`'default'`,description:`EDS v2 semantic ink color.`},{prop:`bold / italic`,attr:`bold / italic`,type:`boolean`,defaultValue:`false`,description:`Force bold weight or italic style.`},{prop:`lines`,attr:`lines`,type:`number`,description:`Clamp text to a maximum number of lines with ellipsis.`},{prop:`noWrap / nowrap`,attr:`no-wrap / nowrap`,type:`boolean`,defaultValue:`false`,description:`Single-line truncation with ellipsis.`}],slots:[{slot:`default`,description:`Text content rendered inside the semantic element.`}]}},{slug:`banner`,title:`Banner`,category:`Display & Feedback`,description:`Accessible status and alert banners with EDS v2 semantic surfaces, default per-tone icons, actions slot, and optional dismiss control.`,tags:[`fwc-banner`],webSubpath:`@equinor/fusion-components-web/banner`,reactSubpath:`@equinor/fusion-components-react/banner`,stretchStage:!0,api:{props:[{prop:`tone / variant`,attr:`tone / variant`,type:`'info' | 'warning' | 'danger' | 'success' | 'neutral'`,defaultValue:`'info'`,description:`Semantic tone controlling surface, border, icon, and ARIA role.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name override (auto-defaults per tone).`},{prop:`message`,attr:`message`,type:`string`,description:`Fallback message text when no default slot content is supplied.`},{prop:`dismissible`,attr:`dismissible`,type:`boolean`,defaultValue:`false`,description:`Render a dismiss icon button.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ tone }`,description:`Fired when the dismiss button is clicked.`}],slots:[{slot:`icon`,description:`Custom leading icon (Banner.Icon in React).`},{slot:`default`,description:`Banner message content (Banner.Message in React).`},{slot:`actions`,description:`Trailing action buttons (Banner.Actions in React).`}]}},{slug:`card`,title:`Card`,category:`Display & Feedback`,description:`Structured EDS v2 surface container with semantic variants, elevation levels, inset padding, interactive keyboard/hover affordance, and header/media/actions slots.`,tags:[`fwc-card`],webSubpath:`@equinor/fusion-components-web/card`,reactSubpath:`@equinor/fusion-components-react/card`,a2uiComponent:`Card`,stretchStage:!0,api:{props:[{prop:`variant`,attr:`variant`,type:`'default' | 'info' | 'warning' | 'danger' | 'success'`,defaultValue:`'default'`,description:`EDS v2 surface and border palette.`},{prop:`elevation`,attr:`elevation`,type:`'none' | 'raised' | 'overlay'`,defaultValue:`'none'`,description:`Surface shadow elevation level.`},{prop:`padding`,attr:`padding`,type:`'none' | 'sm' | 'md' | 'lg'`,defaultValue:`'md'`,description:`Internal inset padding scale.`},{prop:`interactive / clickable`,attr:`interactive / clickable`,type:`boolean`,defaultValue:`false`,description:`Enable hover border highlight, focus ring, and Enter/Space activation.`},{prop:`heading / subheading`,attr:`heading / subheading`,type:`string`,description:`Built-in header title and subtitle when slot="header" is omitted.`}],events:[{event:`fusion-click`,reactProp:`onFusionClick`,payload:`{ variant, originalEvent }`,description:`Fired when an interactive card is clicked or activated via keyboard.`}],slots:[{slot:`media`,description:`Full-bleed top media region (Card.Media).`},{slot:`header`,description:`Header row (Card.Header / Card.HeaderTitle).`},{slot:`default`,description:`Body content (Card.Content).`},{slot:`actions`,description:`Footer actions row (Card.Actions).`}]}},{slug:`badge-chip`,title:`Badge & Chip`,category:`Display & Feedback`,description:`Semantic status pills, circular corner overlay badges, and removable filter chips using EDS v2 palette tokens.`,tags:[`fwc-badge`,`fwc-chip`],webSubpath:`@equinor/fusion-components-web/badge`,reactSubpath:`@equinor/fusion-components-react/badge`,a2uiComponent:`Badge`,api:{props:[{prop:`tone`,attr:`tone`,type:`'neutral' | 'accent' | 'info' | 'success' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic tone for pill-mode <fwc-badge>.`},{prop:`emphasis`,attr:`emphasis`,type:`'subtle' | 'strong'`,defaultValue:`'subtle'`,description:`Muted surface vs solid emphasis pill.`},{prop:`circular`,attr:`circular`,type:`boolean`,defaultValue:`false`,description:`Enable circular overlay mode for anchoring to avatars/icons.`},{prop:`variant`,attr:`variant`,type:`'filled' | 'outlined'`,defaultValue:`'filled'`,description:`Surface variant on <fwc-chip>.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`EDS v2 color palette on Chip and circular Badge.`},{prop:`removable`,attr:`removable`,type:`boolean`,defaultValue:`false`,description:`Show close button on <fwc-chip>.`}],events:[{event:`fusion-remove`,reactProp:`onFusionRemove`,payload:`{ value: string }`,description:`Fired when a removable chip close button is clicked.`}]}},{slug:`avatar`,title:`Avatar & Picture`,category:`Display & Feedback`,description:`Identity avatars with initials, photos, borders, and corner badge slots alongside responsive picture frames.`,tags:[`fwc-avatar`,`fwc-picture`],webSubpath:`@equinor/fusion-components-web/avatar`,reactSubpath:`@equinor/fusion-components-react/avatar`,api:{props:[{prop:`value`,attr:`value`,type:`string`,description:`Initials or character shown when no image src is provided.`},{prop:`src`,attr:`src`,type:`string`,description:`Image URL for Avatar or Picture.`},{prop:`color`,attr:`color`,type:`'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'disabled'`,defaultValue:`'primary'`,description:`Solid fill or ring border color.`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Avatar diameter scale.`},{prop:`border`,attr:`border`,type:`boolean`,defaultValue:`false`,description:`Render colored ring border around canvas interior.`}],slots:[{slot:`badge`,description:`Anchor a circular <fwc-badge slot="badge"> around the avatar perimeter.`}]}},{slug:`progress`,title:`Progress & Skeleton`,category:`Display & Feedback`,description:`Circular, pulsing dots, and Equinor star progress indicators plus animated skeleton loading placeholders.`,tags:[`fwc-circular-progress`,`fwc-dots-progress`,`fwc-star-progress`,`fwc-skeleton`],webSubpath:`@equinor/fusion-components-web/progress-indicator`,reactSubpath:`@equinor/fusion-components-react/progress-indicator`,api:{props:[{prop:`color`,attr:`color`,type:`'primary' | 'neutral' | 'success' | 'warning' | 'danger'`,defaultValue:`'primary'`,description:`EDS v2 step-9 indicator color (Star defaults to Equinor Energy Red).`},{prop:`size`,attr:`size`,type:`'x-small' | 'small' | 'medium' | 'large' | 'x-large' | number`,defaultValue:`'medium'`,description:`Named scale or pixel size on StarProgress.`},{prop:`variant`,attr:`variant`,type:`'text' | 'circle' | 'rectangle' | 'square'`,description:`Geometry shape on <fwc-skeleton>.`},{prop:`inactive`,attr:`inactive`,type:`boolean`,defaultValue:`false`,description:`Pause shimmer animation on <fwc-skeleton>.`}],tokens:[{token:`--fwc-skeleton-fill-color`,defaultValue:`var(--eds-color-bg-disabled)`,description:`Custom skeleton fill background.`},{token:`--fwc-star-progress-color`,defaultValue:`#ff1243`,description:`Override Equinor Energy Red star fill.`}]}},{slug:`utilities`,title:`Divider, Ripple & Intersection`,category:`Display & Feedback`,description:`Horizontal and vertical dividers, lightweight CSS interaction ripples, and viewport intersection observers.`,tags:[`fwc-divider`,`fwc-ripple`,`fwc-intersection`],webSubpath:`@equinor/fusion-components-web/divider`,reactSubpath:`@equinor/fusion-components-react/divider`,a2uiComponent:`Divider`,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Divider axis.`},{prop:`spacing`,attr:`spacing`,type:`'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Margin around the divider rule.`},{prop:`variant`,attr:`variant`,type:`'full' | 'list' | 'inset'`,defaultValue:`'full'`,description:`Inset rule style.`},{prop:`primary`,attr:`primary`,type:`boolean`,defaultValue:`false`,description:`Accent tint on <fwc-ripple>.`}]}},{slug:`empty-state`,title:`EmptyState`,category:`Display & Feedback`,description:`Structured zero-results, empty workspace, and error state card with EDS v2 Light/Dark surface tokens, semantic icon tints, compact mode, and flexible slots.`,tags:[`fwc-empty-state`],webSubpath:`@equinor/fusion-components-web/empty-state`,reactSubpath:`@equinor/fusion-components-react/empty-state`,stretchStage:!0,api:{props:[{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`''`,description:`Primary empty-state title.`},{prop:`description`,attr:`description`,type:`string`,defaultValue:`''`,description:`Secondary explanatory message.`},{prop:`icon`,attr:`icon`,type:`string`,description:`Optional EDS icon name rendered inside <fwc-icon>.`},{prop:`variant`,attr:`variant`,type:`'neutral' | 'info' | 'warning' | 'danger'`,defaultValue:`'neutral'`,description:`Semantic border and icon medallion tint.`},{prop:`compact`,attr:`compact`,type:`boolean`,defaultValue:`false`,description:`Tighter padding, spacing, and medallion scale for inline panels.`}],slots:[{slot:`icon`,description:`Custom leading icon or illustration.`},{slot:`(default)`,description:`Optional extra body copy below description.`},{slot:`actions`,description:`Buttons or links row rendered below the message.`}]}},{slug:`image-compare`,title:`ImageCompare`,category:`Display & Feedback`,description:`Interactive before/after visual comparison curtain with Pointer Events dragging, keyboard slider navigation, optional transparency checkerboard, and property or slot content.`,tags:[`fwc-image-compare`],webSubpath:`@equinor/fusion-components-web/image-compare`,reactSubpath:`@equinor/fusion-components-react/image-compare`,stretchStage:!0,api:{props:[{prop:`beforeSrc / afterSrc`,attr:`before-src / after-src`,type:`string`,description:`Image URLs for left and right comparison layers (when slots are unused).`},{prop:`beforeAlt / afterAlt`,attr:`before-alt / after-alt`,type:`string`,defaultValue:`'Before' / 'After'`,description:`Accessible image alt text for beforeSrc / afterSrc.`},{prop:`beforeLabel / afterLabel`,attr:`before-label / after-label`,type:`string`,defaultValue:`'Before' / 'After'`,description:`Corner badge labels overlaid on top-left and top-right corners.`},{prop:`position`,attr:`position`,type:`number`,defaultValue:`50`,description:`Curtain split percentage from 0 to 100.`},{prop:`checkerboard`,attr:`checkerboard`,type:`boolean`,defaultValue:`true`,description:`Displays a subtle EDS neutral transparency grid behind images.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables pointer dragging and keyboard stepping.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ position: number }`,description:`Dispatched whenever the user drags or keyboard-steps the divider.`}],slots:[{slot:`before`,description:`Custom visual content for the left layer.`},{slot:`after`,description:`Custom visual content for the right layer.`}]}},{slug:`list`,title:`List & List Items`,category:`Overlays & Lists`,description:`Keyboard-navigable lists supporting standard, two-line, graphic/meta, checkable, and radio rows.`,tags:[`fwc-list`,`fwc-list-item`,`fwc-check-list-item`,`fwc-radio-list-item`],webSubpath:`@equinor/fusion-components-web/list`,reactSubpath:`@equinor/fusion-components-react/list`,stretchStage:!0,api:{props:[{prop:`activatable`,attr:`activatable`,type:`boolean`,defaultValue:`false`,description:`Highlight active selected row.`},{prop:`multi`,attr:`multi`,type:`boolean`,defaultValue:`false`,description:`Allow selecting multiple rows simultaneously.`},{prop:`twoline`,attr:`twoline`,type:`boolean`,defaultValue:`false`,description:`Enable secondary text line slot on list items.`},{prop:`hasMeta`,attr:`has-meta`,type:`boolean`,defaultValue:`false`,description:`Render trailing metadata slot.`}],events:[{event:`selected`,reactProp:`onSelected`,payload:`{ index, diff }`,description:`Fired when list selection updates.`}],slots:[{slot:`graphic`,description:`Leading icon or avatar.`},{slot:`secondary`,description:`Second line text when twoline is enabled.`},{slot:`meta`,description:`Trailing metadata or icon when has-meta is enabled.`}]}},{slug:`overlays`,title:`Popover & Menu`,category:`Overlays & Lists`,description:`Floating UI anchored popovers and dropdown menus with automatic flip/shift collision handling and zero Popper.js.`,tags:[`fwc-popover`,`fwc-menu`],webSubpath:`@equinor/fusion-components-web/popover`,reactSubpath:`@equinor/fusion-components-react/popover`,tallStage:!0,api:{props:[{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right' | 'bottom-start'`,defaultValue:`'bottom'`,description:`Floating UI anchor placement.`},{prop:`show`,attr:`show`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-popover>.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controlled visibility of <fwc-menu>.`},{prop:`fullwidth`,attr:`fullwidth`,type:`boolean`,defaultValue:`false`,description:`Stretch menu surface width to match container.`}],slots:[{slot:`default`,description:`Trigger element on <fwc-popover>; list items on <fwc-menu>.`},{slot:`popover`,description:`Floating popover content (hidden cleanly until opened).`}]}},{slug:`tooltip`,title:`Tooltip`,category:`Overlays & Lists`,description:`Accessible hover and keyboard focus tooltip powered by Floating UI (offset, flip, shift, arrow) with high-contrast EDS v2 Light/Dark tokens and zero native browser title tooltips.`,tags:[`fwc-tooltip`],webSubpath:`@equinor/fusion-components-web/tooltip`,reactSubpath:`@equinor/fusion-components-react/tooltip`,api:{props:[{prop:`content`,attr:`content`,type:`string`,defaultValue:`''`,description:`Primary tooltip text.`},{prop:`title`,attr:`title`,type:`string`,defaultValue:`''`,description:`Fallback tooltip text (strips native title DOM attribute to prevent duplicate OS tooltips).`},{prop:`placement`,attr:`placement`,type:`'top' | 'bottom' | 'left' | 'right'`,defaultValue:`'top'`,description:`Preferred Floating UI side with automatic flip/shift.`},{prop:`enterDelay`,attr:`enter-delay`,type:`number`,defaultValue:`250`,description:`Hover open delay in milliseconds.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables opening on hover or focus.`},{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Reflected open state.`}],events:[{event:`toggle`,reactProp:`onToggle`,payload:`{ open: boolean }`,description:`Dispatched when user interaction opens or dismisses the tooltip.`}],slots:[{slot:`(default)`,description:`Trigger element wrapped by the tooltip.`},{slot:`content`,description:`Optional rich tooltip content.`}]}},{slug:`dialog`,title:`Dialog`,category:`Overlays & Lists`,description:`Native HTML <dialog> modal with comfortable responsive sizing (sm/md/lg/full), Escape & backdrop dismissal, EDS v2 Light/Dark tokens, and compound React helpers.`,tags:[`fwc-dialog`],webSubpath:`@equinor/fusion-components-web/dialog`,reactSubpath:`@equinor/fusion-components-react/dialog`,api:{props:[{prop:`open`,attr:`open`,type:`boolean`,defaultValue:`false`,description:`Controls whether the modal dialog is open.`},{prop:`size`,attr:`size`,type:`'sm' | 'md' | 'lg' | 'full'`,defaultValue:`'md'`,description:`Responsive width preset (sm: 420px, md: 560px, lg: 780px, full: calc(100vw - 3rem)).`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via backdrop click and Escape key.`},{prop:`closable / showClose`,attr:`closable / show-close`,type:`boolean`,defaultValue:`true`,description:`Renders the built-in top-right close icon button.`},{prop:`heading`,attr:`heading`,type:`string`,defaultValue:`undefined`,description:`Heading text shown when slot="header" is not provided.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted whenever the dialog closes.`},{event:`cancel`,reactProp:`onCancel`,payload:`void`,description:`Cancelable event dispatched before Escape dismissal.`}],slots:[{slot:`header`,description:`Custom header content (or Dialog.Header / Dialog.Title).`},{slot:`(default)`,description:`Scrollable main dialog body content.`},{slot:`actions`,description:`Right-aligned footer action buttons (Dialog.Actions).`}],tokens:[{token:`--fwc-dialog-width`,defaultValue:`min(560px, calc(100vw - 2rem))`,description:`Override dialog panel width.`},{token:`--fwc-dialog-max-width`,defaultValue:`calc(100vw - 2rem)`,description:`Maximum dialog panel width.`},{token:`--fwc-dialog-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Native ::backdrop scrim color.`}]}},{slug:`side-sheet`,title:`SideSheet`,category:`Overlays & Lists`,description:`Slide-over right-anchored panel ported from @equinor/fusion-react-side-sheet with native Pointer Events drag resizing, fullscreen toggle, portal header offset, and full EDS v2 Light/Dark support.`,tags:[`fwc-side-sheet`],webSubpath:`@equinor/fusion-components-web/side-sheet`,reactSubpath:`@equinor/fusion-components-react/side-sheet`,api:{props:[{prop:`open / isOpen`,attr:`open / is-open`,type:`boolean`,defaultValue:`false`,description:`Controls visibility of the side sheet.`},{prop:`dismissible / isDismissable`,attr:`dismissible / is-dismissable`,type:`boolean`,defaultValue:`true`,description:`Allows closing via scrim click and Escape key.`},{prop:`modal`,attr:`modal`,type:`boolean`,defaultValue:`true`,description:`Renders backdrop scrim behind the side sheet when true.`},{prop:`minWidth`,attr:`min-width`,type:`number`,defaultValue:`480`,description:`Minimum panel width in pixels.`},{prop:`width / maxWidth`,attr:`width / max-width`,type:`number`,defaultValue:`minWidth / viewport`,description:`Optional initial width and upper resize bound in pixels.`},{prop:`enableFullscreen`,attr:`enable-fullscreen`,type:`boolean`,defaultValue:`false`,description:`Shows the built-in fullscreen toggle button in the header.`},{prop:`animated (React: animate)`,attr:`animate`,type:`boolean`,defaultValue:`true`,description:`Enables slide-in and scrim fade animations.`},{prop:`heading / subHeading / indicatorColor`,attr:`heading / sub-heading / indicator-color`,type:`string`,defaultValue:`undefined`,description:`Convenience header title, subtitle, and indicator accent bar color.`}],events:[{event:`close / fusion-close`,reactProp:`onClose / onFusionClose`,payload:`{ reason: 'escape' | 'backdrop' | 'close-button' | 'api' }`,description:`Emitted when the side sheet closes.`},{event:`resize / fusion-resize`,reactProp:`onResize / onFusionResize`,payload:`{ width: number }`,description:`Emitted when left-edge pointer or keyboard resizing completes.`}],slots:[{slot:`indicator`,description:`Vertical colored accent bar (SideSheet.Indicator).`},{slot:`title`,description:`Header title (SideSheet.Title).`},{slot:`subtitle`,description:`Header subtitle (SideSheet.SubTitle).`},{slot:`actions`,description:`Header actions left of fullscreen/close (SideSheet.Actions).`},{slot:`(default)`,description:`Scrollable content body (SideSheet.Content).`}],tokens:[{token:`--fwc-side-sheet-top`,defaultValue:`var(--header-height, 0px)`,description:`Top offset below a Fusion Portal header.`},{token:`--fwc-side-sheet-backdrop`,defaultValue:`rgba(0, 0, 0, 0.48)`,description:`Backdrop scrim color in modal mode.`}]}},{slug:`tabs`,title:`Tabs`,category:`Overlays & Lists`,description:`Accessible EDS v2 tabs (<fwc-tabs>, <fwc-tab>, <fwc-tab-panel>) supporting left/right alignment, scrollable strips, fullWidth/minWidth variants, WAI-ARIA keyboard navigation, optional URL query-param sync, and React TabProvider / useActiveTab.`,tags:[`fwc-tabs`,`fwc-tab`,`fwc-tab-panel`],webSubpath:`@equinor/fusion-components-web/tabs`,reactSubpath:`@equinor/fusion-components-react/tabs`,stretchStage:!0,api:{props:[{prop:`activeIndex`,attr:`active-index`,type:`number`,defaultValue:`0`,description:`Zero-based index of the currently active tab.`},{prop:`activeTab`,attr:`active-tab`,type:`string | number`,description:`Active tab key or numeric index.`},{prop:`variant`,attr:`variant`,type:`'default' | 'fullWidth' | 'minWidth'`,defaultValue:`'default'`,description:`Tab strip width distribution mode.`},{prop:`scrollable`,attr:`scrollable`,type:`boolean`,defaultValue:`false`,description:`Allow horizontal scrolling when tabs overflow.`},{prop:`displayLine`,attr:`display-line`,type:`boolean`,defaultValue:`true`,description:`Display bottom divider line beneath the tab strip.`},{prop:`panelHeight`,attr:`panel-height`,type:`string`,description:`Optional fixed CSS height enabling vertical scrolling on tab panels.`},{prop:`urlParam`,attr:`url-param`,type:`string`,description:`Optional URL query parameter name to sync active tab state.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ index: number; tabKey?: string }`,description:`Dispatched when the active tab changes.`}],slots:[{slot:`tab`,description:`Left-aligned <fwc-tab> triggers (assigned automatically).`},{slot:`tab-right`,description:`Right-aligned <fwc-tab align="right"> triggers (assigned automatically).`},{slot:`panel`,description:`<fwc-tab-panel> content panels (assigned automatically).`}]}},{slug:`stepper`,title:`Stepper`,category:`Overlays & Lists`,description:`Multi-step workflow stepper (<fwc-stepper>, <fwc-step>) ported from @equinor/fusion-react-stepper with controlled/uncontrolled navigation, forceOrder sequential enforcement, horizontal and vertical layouts, custom step badges, and EDS v2 Light/Dark styling.`,tags:[`fwc-stepper`,`fwc-step`],webSubpath:`@equinor/fusion-components-web/stepper`,reactSubpath:`@equinor/fusion-components-react/stepper`,stretchStage:!0,api:{props:[{prop:`stepKey`,attr:`step-key`,type:`string`,description:`Controlled active step key.`},{prop:`initialStepKey`,attr:`initial-step-key`,type:`string`,description:`Initial active step key for uncontrolled usage.`},{prop:`forceOrder`,attr:`force-order`,type:`boolean`,defaultValue:`false`,description:`Disable direct step clicks and auto-complete prior steps.`},{prop:`hideNavButtons`,attr:`hide-nav-buttons`,type:`boolean`,defaultValue:`false`,description:`Hide built-in Previous and Next navigation buttons.`},{prop:`verticalSteps`,attr:`vertical-steps`,type:`boolean`,defaultValue:`false`,description:`Render step indicators vertically beside the content pane.`},{prop:`horizontalTitle`,attr:`horizontal-title`,type:`boolean`,defaultValue:`false`,description:`Place each step title inline beside its badge in horizontal layout.`},{prop:`divider`,attr:`divider`,type:`boolean`,defaultValue:`false`,description:`Render a border divider between the step bar and step content.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ stepKey: string; allSteps: StepKey[] }`,description:`Dispatched when the active step changes.`}],slots:[{slot:`default`,description:`<fwc-step> elements defining each step and its content.`},{slot:`badge`,description:`Optional custom badge slot on <fwc-step>.`}]}},{slug:`context-selector`,title:`ContextSelector`,category:`Fusion Domain`,description:`Fusion context picker combining a compact selected-context preview trigger, clear action (ctx-selector-clear), and async searchable dropdown styled with EDS v2 Light/Dark tokens.`,tags:[`fwc-context-selector`,`fwc-searchable-dropdown-provider`],webSubpath:`@equinor/fusion-components-web/context-selector`,reactSubpath:`@equinor/fusion-components-react/context-selector`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`previewItem`,attr:`(property)`,type:`ContextResultItem | undefined`,description:`Currently active context item displayed in the preview trigger.`},{prop:`resolver`,attr:`(property)`,type:`ContextResolver | undefined`,description:`Async/sync resolver (alternatively supplied via ancestor ContextProvider / <fwc-searchable-dropdown-provider>).`},{prop:`placeholder`,attr:`placeholder`,type:`string`,defaultValue:`'Search context...'`,description:`Placeholder text displayed in the search input when open.`},{prop:`variant`,attr:`variant`,type:`'header' | 'page' | 'page-outlined' | 'page-dense'`,defaultValue:`'header'`,description:`Visual style forwarded to the inner <fwc-searchable-dropdown>.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables opening and clearing the context selector.`}],events:[{event:`select`,reactProp:`onSelect`,payload:`{ selected: ContextResult }`,description:`Dispatched when a user selects a context item from the dropdown.`},{event:`ctx-selector-clear`,reactProp:`onClearContext`,payload:`{ date?: number }`,description:`Dispatched when the active context is cleared via the clear button or clear().`},{event:`dropdownClosed`,reactProp:`onDropdownClosed`,payload:`{ date: number }`,description:`Dispatched when the inner searchable dropdown closes.`}]}},{slug:`filter`,title:`Filter`,category:`Fusion Domain`,description:`Modernized multi-facet React filter suite (FilterProvider, FilterPanel, CheckboxFilter, SearchFilter, SelectionChips, ClearFilterButton, and hooks) built on Fusion Web Components and EDS v2 tokens.`,tags:[`fwc-textinput`,`fwc-checkbox`,`fwc-chip`,`fwc-button`],webSubpath:`@equinor/fusion-components-web/checkbox`,reactSubpath:`@equinor/fusion-components-react/filter`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`data`,attr:`(FilterProvider)`,type:`TData[]`,description:`Source dataset managed by FilterProvider.`},{prop:`initialSelection`,attr:`(FilterProvider)`,type:`Partial<Record<string, unknown>>`,description:`Optional initial active selections keyed by filterKey.`},{prop:`showBar / showFilters / showSelection / showSelector`,attr:`(FilterPanel)`,type:`boolean`,defaultValue:`true / true / true / false`,description:`Controls visibility of the toolbar, facet panel, active selection chips, and facet visibility popover.`},{prop:`filterKey / title / selector / enableAll`,attr:`(CheckboxFilter)`,type:`string / string / keyof TData | fn / boolean`,description:`Configures a multi-select facet group with cross-filtered counts and optional Select all checkbox.`}],events:[{event:`useFilterData({ exclude })`,reactProp:`Hook`,payload:`TData[]`,description:`Returns the live filtered dataset (optionally excluding specified facets).`},{event:`useClearFilter()`,reactProp:`Hook`,payload:`{ clear, hasChanges, changed }`,description:`Clears all active selections and reports active filter state.`}]}},{slug:`layout-page`,title:`Layout & Page`,category:`Fusion Domain`,description:`Application layout shell pairing an optional collapsible sidebar with structured header, scrollable main, and footer regions.`,tags:[`fwc-layout`,`fwc-page`,`fwc-page-header`],webSubpath:`@equinor/fusion-components-web/layout`,reactSubpath:`@equinor/fusion-components-react/layout`,stretchStage:!0,api:{props:[{prop:`sidebar`,attr:`sidebar`,type:`boolean`,defaultValue:`false`,description:`Show the left sidebar column on <fwc-layout>.`},{prop:`title`,attr:`title`,type:`string`,description:`Primary page title on <fwc-page-header>.`},{prop:`subtitle`,attr:`subtitle`,type:`string`,description:`Secondary description on <fwc-page-header>.`}],slots:[{slot:`sidebar / content`,description:`Named layout regions on <fwc-layout>.`},{slot:`header / main / footer`,description:`Named page regions on <fwc-page>.`}]}},{slug:`dates`,title:`Date & DateRange`,category:`Fusion Domain`,description:`Consistent date, timestamp, relative distance, and date range formatting without heavy date library bloat.`,tags:[`fwc-datetime`,`fwc-daterange`],webSubpath:`@equinor/fusion-components-web/date`,reactSubpath:`@equinor/fusion-components-react/date`,api:{props:[{prop:`date`,attr:`date`,type:`string | Date`,description:`ISO timestamp or Date rendered by <fwc-datetime>.`},{prop:`from / to`,attr:`from / to`,type:`string | Date`,description:`Start and end timestamps for <fwc-daterange>.`},{prop:`variant`,attr:`variant`,type:`'default' | 'distance' | 'relative'`,defaultValue:`'default'`,description:`Range formatting mode.`},{prop:`format`,attr:`format`,type:`string`,description:`Custom display format pattern.`}]}},{slug:`table`,title:`Table`,category:`Display & Feedback`,description:`Lightweight Lit 3 + EDS v2 structured table family with CSS table layout alignment, sticky headers, striping, dense mode, and keyboard-accessible column sorting.`,tags:[`fwc-table`,`fwc-table-head`,`fwc-table-body`,`fwc-table-row`,`fwc-table-header-cell`,`fwc-table-cell`],webSubpath:`@equinor/fusion-components-web/table`,reactSubpath:`@equinor/fusion-components-react/table`,stretchStage:!0,api:{props:[{prop:`dense`,attr:`dense`,type:`boolean`,defaultValue:`false`,description:`Reduces cell padding and typography size for compact tables.`},{prop:`striped`,attr:`striped`,type:`boolean`,defaultValue:`false`,description:`Applies subtle EDS v2 neutral canvas striping to even body rows.`},{prop:`stickyHeader`,attr:`sticky-header`,type:`boolean`,defaultValue:`false`,description:`Pins header cells to the top of the table scroll container.`},{prop:`bordered`,attr:`bordered`,type:`boolean`,defaultValue:`false`,description:`Renders subtle vertical column dividers between cells.`},{prop:`caption`,attr:`caption`,type:`string`,description:`Visible accessible table caption wired via aria-labelledby.`},{prop:`sortable`,attr:`sortable`,type:`boolean`,defaultValue:`false`,description:`Enables interactive sort button and aria-sort on <fwc-table-header-cell>.`},{prop:`sortDirection`,attr:`sort-direction`,type:`'none' | 'ascending' | 'descending'`,defaultValue:`'none'`,description:`Active sort state reflected to aria-sort on <fwc-table-header-cell>.`},{prop:`align`,attr:`align`,type:`'left' | 'center' | 'right'`,defaultValue:`'left'`,description:`Horizontal text alignment on header and body cells.`},{prop:`numeric`,attr:`numeric`,type:`boolean`,defaultValue:`false`,description:`Enables tabular-nums formatting on <fwc-table-cell>.`},{prop:`selected / interactive`,attr:`selected / interactive`,type:`boolean`,defaultValue:`false`,description:`Row highlight (aria-selected) and hover cursor states on <fwc-table-row>.`}],events:[{event:`sort`,reactProp:`onSort`,payload:`{ column: string; direction: 'ascending' | 'descending' }`,description:`Emitted by sortable <fwc-table-header-cell> on click, Enter, or Space (bubbles and composed).`}]}},{slug:`split-panel`,title:`SplitPanel`,category:`Overlays & Lists`,description:`Resizable two-pane layout supporting horizontal and vertical orientations, percentage or pixel sizing, snap points, iframe drag shield, and keyboard navigation.`,tags:[`fwc-split-panel`],webSubpath:`@equinor/fusion-components-web/split-panel`,reactSubpath:`@equinor/fusion-components-react/split-panel`,tallStage:!0,stretchStage:!0,api:{props:[{prop:`orientation`,attr:`orientation`,type:`'horizontal' | 'vertical'`,defaultValue:`'horizontal'`,description:`Layout axis separating start and end panes.`},{prop:`position`,attr:`position`,type:`number`,defaultValue:`50`,description:`Start pane size as a percentage (0–100).`},{prop:`positionInPixels`,attr:`position-in-pixels`,type:`number | undefined`,description:`Optional fixed pixel size for the start pane.`},{prop:`min / max`,attr:`min / max`,type:`number`,defaultValue:`15–85 (%) or 160–600 (px)`,description:`Clamped resize bounds for the start pane.`},{prop:`snap`,attr:`snap`,type:`string`,description:`Space-separated snap positions (e.g. "25% 50% 75%").`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables pointer and keyboard resizing.`}],events:[{event:`reposition`,reactProp:`onReposition`,payload:`{ position: number; positionInPixels: number }`,description:`Dispatched whenever the split divider moves.`}],slots:[{slot:`start`,description:`Primary (left or top) pane content.`},{slot:`end`,description:`Secondary (right or bottom) pane content.`},{slot:`divider`,description:`Optional custom divider handle.`}],tokens:[{token:`--fwc-split-panel-divider-width`,defaultValue:`6px`,description:`Visual thickness of the divider track.`},{token:`--fwc-split-panel-divider-active-color`,defaultValue:`var(--eds-color-bg-accent-fill-emphasis-default)`,description:`Divider accent highlight on hover, focus, and drag.`}]}},{slug:`segmented-control`,title:`Segmented Control`,category:`Form Controls`,description:`Compact, mutually exclusive option group styled with EDS v2 Light & Dark tokens, WAI-ARIA radiogroup semantics, and roving keyboard navigation.`,tags:[`fwc-segmented-control`,`fwc-segmented-control-item`],webSubpath:`@equinor/fusion-components-web/segmented-control`,reactSubpath:`@equinor/fusion-components-react/segmented-control`,api:{props:[{prop:`value`,attr:`value`,type:`string`,defaultValue:`''`,description:`Currently selected item value.`},{prop:`size`,attr:`size`,type:`'sm' | 'md'`,defaultValue:`'md'`,description:`Compact or medium control height.`},{prop:`fullWidth`,attr:`full-width`,type:`boolean`,defaultValue:`false`,description:`Stretches all segments equally across full container width.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables selection across the group or an individual item.`},{prop:`label`,attr:`label`,type:`string`,description:`Accessible aria-label for the radiogroup container.`}],events:[{event:`change`,reactProp:`onChange`,payload:`{ value: string }`,description:`Dispatched when the selected segment changes.`}],slots:[{slot:`(default)`,description:`<fwc-segmented-control-item> children.`},{slot:`icon`,description:`Optional leading icon slot on each item.`}]}},{slug:`slider`,title:`Slider`,category:`Form Controls`,description:`Accessible native range slider input with EDS v2 accent track fill, crisp focus ring, unit formatting, and typed input/change events.`,tags:[`fwc-slider`],webSubpath:`@equinor/fusion-components-web/slider`,reactSubpath:`@equinor/fusion-components-react/slider`,api:{props:[{prop:`min / max / step`,attr:`min / max / step`,type:`number`,defaultValue:`0 / 100 / 1`,description:`Range bounds and increment granularity.`},{prop:`value`,attr:`value`,type:`number`,defaultValue:`50`,description:`Current numeric slider value.`},{prop:`label`,attr:`label`,type:`string`,description:`Visible label and accessible range name.`},{prop:`showValue`,attr:`show-value`,type:`boolean`,defaultValue:`false`,description:`Displays a live <output> value readout.`},{prop:`unit`,attr:`unit`,type:`string`,description:`Optional suffix unit appended to the displayed value (e.g. "%").`},{prop:`outputFormatter`,attr:`(property)`,type:`(value: number) => string`,description:`Optional custom formatter for value readout and aria-valuetext.`},{prop:`disabled`,attr:`disabled`,type:`boolean`,defaultValue:`false`,description:`Disables interaction and applies disabled EDS styling.`}],events:[{event:`input`,reactProp:`onInput`,payload:`{ value: number }`,description:`Fired continuously while adjusting the slider.`},{event:`change`,reactProp:`onChange`,payload:`{ value: number }`,description:`Fired when the slider commits a new value.`}]}}].map(e=>[e.slug,e])),jo=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#206f77"/><stop offset="100%" stop-color="#243746"/></linearGradient></defs><rect width="480" height="240" fill="url(#g)"/><circle cx="380" cy="70" r="32" fill="#ff1243" opacity="0.9"/><path d="M0 190 Q120 135 240 175 T480 155 L480 240 L0 240 Z" fill="#12212c" opacity="0.75"/></svg>`),Mo=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><defs><linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e8eff2"/><stop offset="100%" stop-color="#c5d6de"/></linearGradient></defs><rect x="8" y="8" width="624" height="304" rx="10" fill="url(#skyB)"/><rect x="36" y="48" width="240" height="24" rx="6" fill="#243746" opacity="0.9"/><rect x="36" y="88" width="568" height="176" rx="10" fill="#ffffff" stroke="#c5d6de" stroke-width="2"/><path d="M56 226 L146 186 L236 204 L326 150 L416 172 L506 132 L584 148" fill="none" stroke="#637b8a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="150" r="8" fill="#637b8a"/><circle cx="506" cy="132" r="8" fill="#637b8a"/><text x="56" y="122" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#243746">Baseline Telemetry (EDS v1)</text></svg>`),No=`data:image/svg+xml;base64,`+btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320"><defs><linearGradient id="skyA" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#132634"/><stop offset="100%" stop-color="#0b1720"/></linearGradient></defs><rect x="8" y="8" width="624" height="304" rx="10" fill="url(#skyA)"/><rect x="36" y="48" width="240" height="24" rx="6" fill="#007079"/><rect x="36" y="88" width="568" height="176" rx="10" fill="#1a2c38" stroke="#2d4f60" stroke-width="2"/><path d="M56 226 L146 172 L236 186 L326 124 L416 140 L506 104 L584 118" fill="none" stroke="#3ea8a8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="326" cy="124" r="8" fill="#ff1243"/><circle cx="506" cy="104" r="8" fill="#4bb748"/><text x="56" y="122" font-family="system-ui,sans-serif" font-size="16" font-weight="600" fill="#f5fdff">Updated Telemetry (EDS v2 Dark)</text></svg>`),Po=[{id:`johan-sverdrup`,title:`Johan Sverdrup Phase 2`,subTitle:`PDP Subsea · Stavanger`,graphic:`list`},{id:`troll-elec`,title:`Troll Field Electrification`,subTitle:`EPI Operations · Bergen`,graphic:`list`},{id:`dogger-bank`,title:`Dogger Bank Wind Farm`,subTitle:`REN Offshore · UK`,graphic:`list`},{id:`northern-lights`,title:`Northern Lights CCS`,subTitle:`MMP Low Carbon · Oslo`,graphic:`list`},{id:`snohvit-future`,title:`Snøhvit Future`,subTitle:`EPI North · Hammerfest`,graphic:`list`},{id:`fusion-core`,title:`Fusion Core Platform`,subTitle:`TDI IT FUS · Stavanger`,graphic:`apps`}];function Fo(){return{initialResult:[{id:`sec-recent`,title:`Equinor Assets & Projects`,type:`section`,children:Po}],searchQuery:async e=>{let t=e.trim().toLowerCase();return t?Po.filter(e=>e.title?.toLowerCase().includes(t)||e.subTitle?.toLowerCase().includes(t)):Po}}}var Io=[{id:`js-p2`,name:`Johan Sverdrup Phase 2`,status:`Active`,discipline:`Subsea`,location:`Stavanger`},{id:`troll-a`,name:`Troll A Electrification`,status:`Active`,discipline:`Operations`,location:`Bergen`},{id:`hywind`,name:`Hywind Tampen Floating Wind`,status:`Active`,discipline:`Renewables`,location:`Bergen`},{id:`dogger`,name:`Dogger Bank Wind Farm`,status:`Planned`,discipline:`Renewables`,location:`UK`},{id:`nl-ccs`,name:`Northern Lights CO2 Terminal`,status:`Active`,discipline:`Low Carbon`,location:`Oslo`},{id:`snohvit`,name:`Snøhvit Future Compression`,status:`Maintenance`,discipline:`Operations`,location:`Hammerfest`},{id:`rosebank`,name:`Rosebank Subsea Tieback`,status:`Planned`,discipline:`Subsea`,location:`UK`},{id:`krafla`,name:`Krafla Unmanned Platform`,status:`Maintenance`,discipline:`Subsea`,location:`Stavanger`}],Lo={Active:`success`,Planned:`info`,Maintenance:`warning`};function Ro(){let e=fi();return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,fontSize:`0.8125rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-secondary))`},children:[(0,C.jsxs)(`strong`,{"data-testid":`filter-result-count`,children:[`Showing `,e.length,` of `,Io.length,` assets`]}),(0,C.jsx)(`span`,{children:`Live multi-facet filtering`})]}),(0,C.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(230px, 1fr))`,gap:`8px`},children:[e.map(e=>(0,C.jsxs)(`div`,{"data-testid":`filter-row-${e.id}`,style:{padding:`10px 12px`,borderRadius:`6px`,border:`1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`,display:`flex`,flexDirection:`column`,gap:`4px`},children:[(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`8px`},children:[(0,C.jsx)(`strong`,{style:{fontSize:`0.84375rem`},children:e.name}),(0,C.jsx)(oe,{tone:Lo[e.status],emphasis:`subtle`,size:`sm`,children:e.status})]}),(0,C.jsxs)(`div`,{style:{fontSize:`0.75rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:[e.discipline,` · `,e.location]})]},e.id)),e.length===0&&(0,C.jsx)(`div`,{style:{gridColumn:`1 / -1`,padding:`16px`,textAlign:`center`,fontSize:`0.84375rem`,color:`var(--eds-color-text-neutral-subtle, var(--doc-text-muted))`},children:`No Equinor assets match the current filters.`})]})]})}function Q({label:e,checked:t,onChange:n}){return(0,C.jsxs)(`div`,{className:`doc-knob doc-knob--row`,children:[(0,C.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,C.jsx)(`button`,{type:`button`,role:`switch`,className:`doc-toggle`,"aria-label":e,"aria-checked":t,onClick:()=>n(!t)})]})}function $({label:e,value:t,options:n,onChange:r}){return(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`span`,{className:`doc-knob__label`,children:e}),(0,C.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":e,children:n.map(e=>(0,C.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":t===e,onClick:()=>r(e),children:e},e))})]})}function zo({slug:e}){let t=Ao.get(e),[n,r]=(0,S.useState)(`grid`),[i,a]=(0,S.useState)(`inherit`),[o,s]=(0,S.useState)(`props`),[c,l]=(0,S.useState)(``),[u,d]=(0,S.useState)(!1),[f,se]=(0,S.useState)([]),[ce,le]=(0,S.useState)(``),[ue,de]=(0,S.useState)(``),[fe,pe]=(0,S.useState)(``),[me,he]=(0,S.useState)(``),[ge,_e]=(0,S.useState)(``),[ve,ye]=(0,S.useState)(``),[be,xe]=(0,S.useState)(``),[Se,Ce]=(0,S.useState)(`Deploy release`),[g,we]=(0,S.useState)(`contained`),[Te,Ee]=(0,S.useState)(`primary`),[De,Oe]=(0,S.useState)(`md`),[ke,Ae]=(0,S.useState)(!1),[je,Me]=(0,S.useState)(!1),[Ne,Pe]=(0,S.useState)(!0),[Fe,Ie]=(0,S.useState)(!1),[Le,Re]=(0,S.useState)(`primary`),[ze,Be]=(0,S.useState)(`medium`),[Ve,He]=(0,S.useState)(!1),[Ue,We]=(0,S.useState)(!1),[Ge,Ke]=(0,S.useState)(!0),[qe,Je]=(0,S.useState)(!0),[Ye,Xe]=(0,S.useState)(!1),[Ze,Qe]=(0,S.useState)(!0),[$e,et]=(0,S.useState)(`north`),[_,tt]=(0,S.useState)(!1),[nt,rt]=(0,S.useState)(`Facility name`),[it,v]=(0,S.useState)(`Johan Sverdrup`),[at,ot]=(0,S.useState)(!1),[st,ct]=(0,S.useState)(!1),[lt,ut]=(0,S.useState)(!0),[dt,ft]=(0,S.useState)(`EDS v2 tokenized field with live counter.`),[pt,mt]=(0,S.useState)(3),[ht,gt]=(0,S.useState)(!1),[_t,y]=(0,S.useState)(!1),[vt,yt]=(0,S.useState)(`search`),bt=(0,S.useMemo)(()=>ko(),[]),[xt,St]=(0,S.useState)(`h3`),[Ct,wt]=(0,S.useState)(`default`),[Tt,Et]=(0,S.useState)(!1),[b,Nt]=(0,S.useState)(!1),[x,Pt]=(0,S.useState)(!1),[It,Lt]=(0,S.useState)(`Johan Sverdrup Phase 2 Operations`),[Rt,Bt]=(0,S.useState)(`info`),[Vt,Ht]=(0,S.useState)(!0),[Ut,Wt]=(0,S.useState)(`Telemetry pipeline synced 14 assets with zero warnings.`),[Kt,qt]=(0,S.useState)(`default`),[Jt,Yt]=(0,S.useState)(`raised`),[Xt,Zt]=(0,S.useState)(`md`),[Qt,$t]=(0,S.useState)(!0),[en,w]=(0,S.useState)(`Johan Sverdrup`),[tn,T]=(0,S.useState)(`North Sea · Production Active`),[nn,rn]=(0,S.useState)(`success`),[an,on]=(0,S.useState)(`subtle`),[E,sn]=(0,S.useState)(`md`),[D,cn]=(0,S.useState)(`Operational`),[pn,mn]=(0,S.useState)(`filled`),[hn,gn]=(0,S.useState)(`primary`),[_n,vn]=(0,S.useState)(`medium`),[O,yn]=(0,S.useState)(!0),[bn,xn]=(0,S.useState)(`OR`),[Sn,Cn]=(0,S.useState)(`primary`),[wn,Tn]=(0,S.useState)(`medium`),[En,Dn]=(0,S.useState)(!1),[On,kn]=(0,S.useState)(!0),[An,jn]=(0,S.useState)(`primary`),[Mn,Nn]=(0,S.useState)(`medium`),[Pn,Fn]=(0,S.useState)(!1),[In,Ln]=(0,S.useState)(`horizontal`),[Rn,zn]=(0,S.useState)(`medium`),[Bn,Vn]=(0,S.useState)(`No matching assets`),[Hn,Un]=(0,S.useState)(`Try clearing your active filters or widening the selected facility scope.`),[Wn,Gn]=(0,S.useState)(`search`),[Kn,k]=(0,S.useState)(`neutral`),[qn,A]=(0,S.useState)(!1),[Jn,Yn]=(0,S.useState)(50),[Xn,Zn]=(0,S.useState)(`Before`),[Qn,$n]=(0,S.useState)(`After`),[er,tr]=(0,S.useState)(!0),[nr,rr]=(0,S.useState)(!1),[j,ir]=(0,S.useState)(`Deploy release to Johan Sverdrup cluster`),[ar,or]=(0,S.useState)(`top`),[sr,cr]=(0,S.useState)(250),[M,lr]=(0,S.useState)(!1),[ur,dr]=(0,S.useState)(!1),[fr,pr]=(0,S.useState)(!0),[mr,hr]=(0,S.useState)(!1),[gr,_r]=(0,S.useState)(`bottom-start`),[vr,yr]=(0,S.useState)(!1),[br,xr]=(0,S.useState)(null),[Sr,Cr]=(0,S.useState)(!1),[wr,Tr]=(0,S.useState)(`md`),[Er,Dr]=(0,S.useState)(!0),[Or,kr]=(0,S.useState)(!0),[Ar,jr]=(0,S.useState)(!1),[Mr,Nr]=(0,S.useState)(!0),[Pr,Fr]=(0,S.useState)(!0),[Ir,Lr]=(0,S.useState)(!0),[Rr,zr]=(0,S.useState)(!0),[Br,Vr]=(0,S.useState)(480),[Hr,Ur]=(0,S.useState)(`#007079`),[Wr,Gr]=(0,S.useState)(null),Kr=(0,S.useMemo)(()=>Fo(),[]),[N,qr]=(0,S.useState)(`header`),[Xr,Zr]=(0,S.useState)(`Search Equinor assets & projects...`),[Qr,$r]=(0,S.useState)(!1),[ei,ti]=(0,S.useState)(Po[0]),[ai,oi]=(0,S.useState)(!0),[si,ci]=(0,S.useState)(!0),[li,di]=(0,S.useState)(!0),[fi,pi]=(0,S.useState)(!0),[mi,hi]=(0,S.useState)(!0),[gi,_i]=(0,S.useState)(`default`),[yi,bi]=(0,S.useState)(!0),[xi,Ci]=(0,S.useState)(!1),[wi,Ti]=(0,S.useState)(!0),[Ei,Di]=(0,S.useState)(!1),[P,ki]=(0,S.useState)(!1),[F,Ai]=(0,S.useState)(!1),[I,Ni]=(0,S.useState)(!1),[Pi,L]=(0,S.useState)(!1),[Fi,Li]=(0,S.useState)(!1),[Ri,zi]=(0,S.useState)(!0),[Bi,Vi]=(0,S.useState)(!0),[Ui,Wi]=(0,S.useState)(!1),[Gi,Ki]=(0,S.useState)(!0),[$i,ea]=(0,S.useState)(!0),[ta,na]=(0,S.useState)(!1),[R,ra]=(0,S.useState)(!0),[ia,sa]=(0,S.useState)(!0),[z,B]=(0,S.useState)(`asset`),[ca,da]=(0,S.useState)(`ascending`),[fa,pa]=(0,S.useState)(`Johan Sverdrup`),[ma,ga]=(0,S.useState)(!0),[_a,V]=(0,S.useState)(`datetime`),[va,ya]=(0,S.useState)(`horizontal`),[ba,xa]=(0,S.useState)(40),[Sa,H]=(0,S.useState)(!1),[Ta,Ea]=(0,S.useState)(!1),[Da,Oa]=(0,S.useState)(`list`),[U,ka]=(0,S.useState)(`md`),[Aa,ja]=(0,S.useState)(!1),[Ma,Na]=(0,S.useState)(!1),[Pa,Fa]=(0,S.useState)(65),[Ia,W]=(0,S.useState)(0),[Ba,Va]=(0,S.useState)(100),[Ha,Ua]=(0,S.useState)(1),[Wa,Ga]=(0,S.useState)(!0),[Ka,qa]=(0,S.useState)(`%`),[G,Ja]=(0,S.useState)(!1),K=(0,S.useCallback)((e,t)=>{let n=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),r=t===void 0?void 0:JSON.stringify(t);se(t=>[{id:Date.now()+Math.random(),time:n,name:e,detail:r},...t].slice(0,20))},[]),Ya=()=>{le(``),de(``),pe(``),he(``),_e(``),ye(``),xe(``)},Za=()=>{Ce(`Deploy release`),we(`contained`),Ee(`primary`),Oe(`md`),Ae(!1),Me(!1),Pe(!0),Ie(!1),Re(`primary`),Be(`medium`),He(!1),We(!1),Ke(!0),Je(!0),Xe(!1),Qe(!0),et(`north`),tt(!1),ot(!1),ct(!1),ut(!0),gt(!1),y(!1),St(`h3`),wt(`default`),Et(!1),Nt(!1),Pt(!1),Lt(`Johan Sverdrup Phase 2 Operations`),Bt(`info`),Ht(!0),Wt(`Telemetry pipeline synced 14 assets with zero warnings.`),qt(`default`),Yt(`raised`),Zt(`md`),$t(!0),w(`Johan Sverdrup`),T(`North Sea · Production Active`),rn(`success`),on(`subtle`),sn(`md`),mn(`filled`),gn(`primary`),vn(`medium`),yn(!0),Cn(`primary`),Tn(`medium`),Dn(!1),kn(!0),jn(`primary`),Nn(`medium`),Fn(!1),Ln(`horizontal`),zn(`medium`),Vn(`No matching assets`),Un(`Try clearing your active filters or widening the selected facility scope.`),Gn(`search`),k(`neutral`),A(!1),Yn(50),Zn(`Before`),$n(`After`),tr(!0),rr(!1),ir(`Deploy release to Johan Sverdrup cluster`),or(`top`),cr(250),lr(!1),dr(!1),pr(!0),hr(!1),_r(`bottom-start`),yr(!1),_i(`default`),bi(!0),Ci(!1),Ti(!0),Di(!1),ki(!1),Ai(!1),Ni(!1),L(!1),Li(!1),zi(!0),Vi(!0),ga(!0),V(`datetime`),ya(`horizontal`),xa(40),H(!1),Ea(!1),Oa(`list`),ka(`md`),ja(!1),Na(!1),Fa(65),W(0),Va(100),Ua(1),Ga(!0),qa(`%`),Ja(!1)},Qa=()=>{l(``),r(`grid`),a(`inherit`),Ya(),Za(),typeof window<`u`&&window.location.search&&window.history.replaceState(null,``,window.location.pathname)},[q,$a]=(0,S.useState)(!1);(0,S.useEffect)(()=>{if(typeof window>`u`)return;let t=new URLSearchParams(window.location.search),n=t.get(`theme`);(n===`light`||n===`dark`||n===`inherit`)&&a(n);let i=t.get(`bg`);if((i===`surface`||i===`canvas`||i===`grid`)&&r(i),e===`button`){let e=t.get(`variant`);(e===`contained`||e===`outlined`||e===`ghost`)&&we(e);let n=t.get(`color`);(n===`primary`||n===`secondary`||n===`danger`)&&Ee(n);let r=t.get(`size`);(r===`sm`||r===`md`||r===`lg`)&&Oe(r),t.get(`dense`)===`1`&&Ae(!0),t.get(`disabled`)===`1`&&Me(!0)}else if(e===`icon-button`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&Re(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Be(n),t.get(`rounded`)===`1`&&He(!0),t.get(`disabled`)===`1`&&We(!0),t.get(`toggle`)===`0`&&Ke(!1)}else if(e===`selection-controls`)t.get(`checked`)===`0`&&Je(!1),t.get(`indeterminate`)===`1`&&Xe(!0),t.get(`switch`)===`0`&&Qe(!1),t.get(`disabled`)===`1`&&tt(!0);else if(e===`text-inputs`)t.get(`outlined`)===`1`&&ot(!0),t.get(`error`)===`1`&&ct(!0);else if(e===`select`)t.get(`outlined`)===`1`&&gt(!0),t.get(`disabled`)===`1`&&y(!0);else if(e===`badge-chip`){let e=t.get(`tone`);(e===`neutral`||e===`accent`||e===`info`||e===`success`||e===`warning`||e===`danger`)&&rn(e);let n=t.get(`emphasis`);(n===`subtle`||n===`strong`)&&on(n);let r=t.get(`chipVariant`);(r===`filled`||r===`outlined`)&&mn(r)}else if(e===`avatar`){let e=t.get(`color`);(e===`primary`||e===`secondary`||e===`success`||e===`danger`||e===`warning`||e===`disabled`)&&Cn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`)&&Tn(n),t.get(`border`)===`1`&&Dn(!0),t.get(`badge`)===`0`&&kn(!1)}else if(e===`progress`){let e=t.get(`color`);(e===`primary`||e===`neutral`||e===`success`||e===`warning`||e===`danger`)&&jn(e);let n=t.get(`size`);(n===`x-small`||n===`small`||n===`medium`||n===`large`||n===`x-large`)&&Nn(n),t.get(`inactive`)===`1`&&Fn(!0)}else if(e===`overlays`){let e=t.get(`placement`);(e===`top`||e===`bottom`||e===`left`||e===`right`||e===`bottom-start`||e===`bottom-end`||e===`top-start`||e===`top-end`)&&_r(e),t.get(`popover`)===`1`&&hr(!0),t.get(`menu`)===`1`&&yr(!0)}else if(e===`dates`){let e=t.get(`range`);(e===`datetime`||e===`distance`||e===`relative`)&&V(e)}$a(!0)},[e]),(0,S.useEffect)(()=>{if(!q||typeof window>`u`)return;let t=new URLSearchParams;i!==`inherit`&&t.set(`theme`,i),n!==`grid`&&t.set(`bg`,n),e===`button`?(g!==`contained`&&t.set(`variant`,g),Te!==`primary`&&t.set(`color`,Te),De!==`md`&&t.set(`size`,De),ke&&t.set(`dense`,`1`),je&&t.set(`disabled`,`1`)):e===`icon-button`?(Le!==`primary`&&t.set(`color`,Le),ze!==`medium`&&t.set(`size`,ze),Ve&&t.set(`rounded`,`1`),Ue&&t.set(`disabled`,`1`),Ge||t.set(`toggle`,`0`)):e===`selection-controls`?(qe||t.set(`checked`,`0`),Ye&&t.set(`indeterminate`,`1`),Ze||t.set(`switch`,`0`),_&&t.set(`disabled`,`1`)):e===`text-inputs`?(at&&t.set(`outlined`,`1`),st&&t.set(`error`,`1`)):e===`select`?(ht&&t.set(`outlined`,`1`),_t&&t.set(`disabled`,`1`)):e===`badge-chip`?(nn!==`success`&&t.set(`tone`,nn),an!==`subtle`&&t.set(`emphasis`,an),pn!==`filled`&&t.set(`chipVariant`,pn)):e===`avatar`?(Sn!==`primary`&&t.set(`color`,Sn),wn!==`medium`&&t.set(`size`,wn),En&&t.set(`border`,`1`),On||t.set(`badge`,`0`)):e===`progress`?(An!==`primary`&&t.set(`color`,An),Mn!==`medium`&&t.set(`size`,Mn),Pn&&t.set(`inactive`,`1`)):e===`overlays`?(gr!==`bottom-start`&&t.set(`placement`,gr),mr&&t.set(`popover`,`1`),vr&&t.set(`menu`,`1`)):e===`dates`&&_a!==`datetime`&&t.set(`range`,_a);let r=t.toString(),a=r?`${window.location.pathname}?${r}`:window.location.pathname;a!==`${window.location.pathname}${window.location.search}`&&window.history.replaceState(null,``,a)},[q,e,i,n,g,Te,De,ke,je,Le,ze,Ve,Ue,Ge,qe,Ye,Ze,_,at,st,ht,_t,nn,an,pn,Sn,wn,En,On,An,Mn,Pn,gr,mr,vr,_a]);let eo=(()=>{switch(e){case`button`:return[{id:`primary`,label:`Primary CTA`,apply:()=>{we(`contained`),Ee(`primary`),Oe(`md`),Ae(!1),Me(!1),Pe(!0)}},{id:`danger`,label:`Danger + Icon`,apply:()=>{we(`contained`),Ee(`danger`),Oe(`md`),Ae(!1),Me(!1),Pe(!0)}},{id:`outlined`,label:`Outlined Secondary`,apply:()=>{we(`outlined`),Ee(`secondary`),Ae(!1),Me(!1)}},{id:`dense`,label:`Dense Toolbar`,apply:()=>{we(`ghost`),Ee(`primary`),Oe(`sm`),Ae(!0),Me(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>{we(`contained`),Me(!0)}}];case`icon-button`:return[{id:`primary`,label:`Primary Action`,apply:()=>{Re(`primary`),Be(`medium`),He(!1),We(!1),Ke(!0)}},{id:`danger-round`,label:`Danger Rounded`,apply:()=>{Re(`danger`),He(!0),We(!1)}},{id:`toggle-off`,label:`Toggle Off`,apply:()=>{Ke(!1),We(!1)}},{id:`disabled`,label:`Disabled`,apply:()=>We(!0)}];case`selection-controls`:return[{id:`active`,label:`All Active`,apply:()=>{Je(!0),Xe(!1),Qe(!0),tt(!1)}},{id:`indeterminate`,label:`Indeterminate`,apply:()=>{Xe(!0),tt(!1)}},{id:`disabled`,label:`Disabled Group`,apply:()=>tt(!0)}];case`text-inputs`:return[{id:`filled`,label:`Default Filled`,apply:()=>{ot(!1),ct(!1),ut(!0)}},{id:`outlined`,label:`Outlined + Counter`,apply:()=>{ot(!0),ct(!1),ut(!0)}},{id:`error`,label:`Error State`,apply:()=>{ct(!0)}}];case`select`:return[{id:`std`,label:`Standard`,apply:()=>{gt(!1),y(!1),yt(`search`)}},{id:`outlined`,label:`Outlined + List Icon`,apply:()=>{gt(!0),y(!1),yt(`list`)}},{id:`disabled`,label:`Disabled`,apply:()=>y(!0)}];case`typography`:return[{id:`heading`,label:`Section Heading`,apply:()=>{St(`h3`),wt(`default`),Et(!1),Nt(!1),Pt(!1)}},{id:`accent-overline`,label:`Accent Overline`,apply:()=>{St(`overline`),wt(`accent`),Et(!1),Nt(!1),Pt(!1)}},{id:`danger-caption`,label:`Danger Caption`,apply:()=>{St(`caption`),wt(`danger`),Et(!1),Nt(!1),Pt(!1)}}];case`banner`:return[{id:`info`,label:`Info Notice`,apply:()=>{Bt(`info`),Ht(!0)}},{id:`warning`,label:`Warning Alert`,apply:()=>{Bt(`warning`),Ht(!0)}},{id:`danger`,label:`Danger Alert`,apply:()=>{Bt(`danger`),Ht(!0)}},{id:`success`,label:`Success Confirmation`,apply:()=>{Bt(`success`),Ht(!1)}}];case`card`:return[{id:`raised`,label:`Raised Interactive`,apply:()=>{qt(`default`),Yt(`raised`),Zt(`md`),$t(!0)}},{id:`info`,label:`Info Surface`,apply:()=>{qt(`info`),Yt(`none`),Zt(`md`),$t(!1)}},{id:`overlay`,label:`Overlay Large`,apply:()=>{qt(`default`),Yt(`overlay`),Zt(`lg`),$t(!0)}}];case`badge-chip`:return[{id:`operational`,label:`Operational`,apply:()=>{rn(`success`),on(`subtle`),cn(`Operational`),mn(`filled`),gn(`primary`)}},{id:`warning`,label:`Warning Strong`,apply:()=>{rn(`warning`),on(`strong`),cn(`Degraded`),mn(`filled`),gn(`warning`)}},{id:`danger`,label:`Danger Alert`,apply:()=>{rn(`danger`),on(`strong`),cn(`Incident`),mn(`outlined`),gn(`danger`)}}];case`avatar`:return[{id:`badge`,label:`With Status Badge`,apply:()=>{Cn(`primary`),Tn(`medium`),Dn(!1),kn(!0)}},{id:`bordered`,label:`Bordered Large`,apply:()=>{Cn(`primary`),Tn(`large`),Dn(!0),kn(!0)}},{id:`danger`,label:`Danger Accent`,apply:()=>{Cn(`danger`),Dn(!1)}}];case`progress`:return[{id:`primary`,label:`Primary Loaders`,apply:()=>{jn(`primary`),Nn(`medium`),Fn(!1)}},{id:`large`,label:`Large Scale`,apply:()=>{jn(`primary`),Nn(`large`),Fn(!1)}},{id:`paused`,label:`Paused Skeletons`,apply:()=>Fn(!0)}];case`overlays`:return[{id:`pop-bottom`,label:`Open Popover (Bottom)`,apply:()=>{_r(`bottom-start`),hr(!0),yr(!1)}},{id:`pop-top`,label:`Popover (Top)`,apply:()=>{_r(`top`),hr(!0),yr(!1)}},{id:`menu`,label:`Open Menu`,apply:()=>{hr(!1),yr(!0)}}];case`tooltip`:return[{id:`tt-top`,label:`Top (Default)`,apply:()=>{or(`top`),cr(250),lr(!1)}},{id:`tt-instant`,label:`Bottom Instant (0ms)`,apply:()=>{or(`bottom`),cr(0),lr(!1)}},{id:`tt-disabled`,label:`Disabled`,apply:()=>{lr(!0)}}];case`empty-state`:return[{id:`es-search`,label:`Zero Results`,apply:()=>{k(`neutral`),Gn(`search`),Vn(`No matching assets`),A(!1)}},{id:`es-warning`,label:`Warning Compact`,apply:()=>{k(`warning`),Gn(``),Vn(`Partial telemetry coverage`),A(!0)}},{id:`es-danger`,label:`Error State`,apply:()=>{k(`danger`),Gn(``),Vn(`Unable to load facility metrics`),A(!1)}}];case`image-compare`:return[{id:`ic-half`,label:`50 / 50 Split`,apply:()=>{Yn(50),tr(!0),rr(!1)}},{id:`ic-left`,label:`Focus After (25%)`,apply:()=>{Yn(25),tr(!0),rr(!1)}},{id:`ic-right`,label:`Focus Before (75%)`,apply:()=>{Yn(75),tr(!1),rr(!1)}}];case`dialog`:return[{id:`dlg-md`,label:`Medium (560px)`,apply:()=>{Tr(`md`),Dr(!0),kr(!0),Cr(!0)}},{id:`dlg-lg`,label:`Large Form (780px)`,apply:()=>{Tr(`lg`),Dr(!0),kr(!0),Cr(!0)}},{id:`dlg-blocking`,label:`Non-dismissible`,apply:()=>{Tr(`sm`),Dr(!1),kr(!1),Cr(!0)}}];case`side-sheet`:return[{id:`ss-default`,label:`Default (480px + Fullscreen)`,apply:()=>{Vr(480),Fr(!0),Nr(!0),Lr(!0),Ur(`#007079`),jr(!0)}},{id:`ss-wide`,label:`Wide Inspector (640px)`,apply:()=>{Vr(640),Fr(!0),Lr(!0),Ur(`#243746`),jr(!0)}},{id:`ss-nonblocking`,label:`Non-blocking Docked`,apply:()=>{Vr(420),Fr(!1),Nr(!0),Ur(`#eb0000`),jr(!0)}}];case`dates`:return[{id:`dt`,label:`DateTime`,apply:()=>V(`datetime`)},{id:`dist`,label:`Distance`,apply:()=>V(`distance`)},{id:`rel`,label:`Relative`,apply:()=>V(`relative`)}];case`split-panel`:return[{id:`sidebar-stage`,label:`Sidebar + Stage`,apply:()=>{ya(`horizontal`),xa(32),H(!1),Ea(!1)}},{id:`vertical-split`,label:`Vertical 50/50`,apply:()=>{ya(`vertical`),xa(50),H(!0),Ea(!1)}}];case`segmented-control`:return[{id:`theme-switch`,label:`Compact Full-Width`,apply:()=>{ka(`sm`),ja(!0),Na(!1)}},{id:`default`,label:`Medium Inline`,apply:()=>{ka(`md`),ja(!1),Na(!1)}}];case`slider`:return[{id:`opacity`,label:`Opacity (%)`,apply:()=>{W(0),Va(100),Ua(1),Fa(65),qa(`%`),Ga(!0),Ja(!1)}},{id:`stepped`,label:`Stepped (10)`,apply:()=>{W(0),Va(100),Ua(10),Fa(40),qa(`%`),Ga(!0),Ja(!1)}}];default:return[]}})(),J={};ce&&(J[`--eds-color-bg-accent-fill-emphasis-default`]=ce),ue&&(J[`--eds-spacing-border-radius-rounded`]=ue),fe&&(J[`--fwc-star-progress-color`]=fe),me&&(J[`--fwc-skeleton-fill-color`]=me),ge&&(J[`--fwc-avatar-size`]=ge),ve&&(J[`--fwc-checkbox-size`]=ve),be&&(J[`--fwc-chip-size`]=be);let Y=Object.keys(J).length>0;if(!t)return null;let to=(()=>{switch(e){case`button`:{let e=[`variant="${g}"`,`color="${Te}"`,De===`md`?``:`size="${De}"`,ke?`dense`:``,Ne?`icon="notifications"`:``,Ne&&Fe?`trailing-icon`:``,je?`disabled`:``].filter(Boolean).join(` `);return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/button';\n\n<fwc-button ${e}>${Se}</fwc-button>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Button } from '@equinor/fusion-components-react/button';\n\n<Button\n  variant="${g}"\n  color="${Te}"\n  size="${De}"${ke?`
  dense`:``}${Ne?`
  icon="notifications"`:``}${Ne&&Fe?`
  trailingIcon`:``}${je?`
  disabled`:``}\n  onFusionClick={(e) => console.log(e.detail)}\n>\n  ${Se}\n</Button>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<!-- Option A: One-script autoloader + scoped <fwc-theme> -->\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n<!-- Option B: One-by-one code-split entries (shared Lit chunk) -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script> -->\n<!-- <script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/button.js"><\/script> -->\n\n<fwc-theme color-scheme="light">\n  <fwc-button ${e}>${Se}</fwc-button>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`cta_btn`,component:`Button`,variant:g===`ghost`?`ghost`:Te===`danger`?`danger`:Te===`secondary`?`secondary`:`primary`,size:De,child:`cta_label`,action:{event:{name:`deploy_release`}}},null,2)}]}case`icon-button`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/icon-button';\n\n<fwc-icon-button icon="notifications" color="${Le}" size="${ze}"${Ve?` rounded`:``}${Ue?` disabled`:``}></fwc-icon-button>\n<fwc-icon-button-toggle on-icon="wifi" off-icon="wifi_off" on-color="success" off-color="danger" size="${ze}"${Ve?` rounded`:``}${Ge?` on`:``}></fwc-icon-button-toggle>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { IconButton, IconButtonToggle } from '@equinor/fusion-components-react/icon-button';\n\n<IconButton icon="notifications" color="${Le}" size="${ze}"${Ve?` rounded`:``}${Ue?` disabled`:``} />\n<IconButtonToggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="${ze}"${Ve?` rounded`:``}${Ge?` on`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/icon-button.js"><\/script>\n\n<fwc-theme>\n  <fwc-icon-button icon="notifications" color="${Le}" size="${ze}"></fwc-icon-button>\n</fwc-theme>`}];case`selection-controls`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/checkbox';\nimport '@equinor/fusion-components-web/switch';\nimport '@equinor/fusion-components-web/radio';\n\n<fwc-checkbox${qe?` checked`:``}${Ye?` indeterminate`:``}${_?` disabled`:``}></fwc-checkbox>\n<fwc-switch${Ze?` selected`:``}${_?` disabled`:``}></fwc-switch>\n<fwc-radio name="basin" value="north"${$e===`north`?` checked`:``}></fwc-radio>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Checkbox, Switch, Radio } from '@equinor/fusion-components-react';\n\n<Checkbox checked={${qe}} indeterminate={${Ye}} disabled={${_}} />\n<Switch selected={${Ze}} disabled={${_}} />\n<Radio name="basin" value="north" checked={${$e===`north`}} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-checkbox${qe?` checked`:``}></fwc-checkbox>\n  <fwc-switch${Ze?` selected`:``}></fwc-switch>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`confirm`,component:`CheckBox`,label:`Enable strict EDS v2 tokens`,value:{"@path":`/enabled`}},null,2)}];case`text-inputs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/textinput';\nimport '@equinor/fusion-components-web/textarea';\n\n<fwc-textinput label="${nt}" value="${it}"${at?` outlined`:``}${st?` error-message="Required field"`:``}${lt?` char-counter max-length="40"`:``}></fwc-textinput>\n<fwc-textarea label="Notes" rows="${pt}"${at?` outlined`:``}></fwc-textarea>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { TextInput, TextArea } from '@equinor/fusion-components-react';\n\n<TextInput\n  label="${nt}"\n  value="${it}"${at?`
  outlined`:``}${st?`
  errorMessage="Required field"`:``}${lt?`
  charCounter
  maxLength={40}`:``}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/textinput.js"><\/script>\n\n<fwc-theme>\n  <fwc-textinput label="${nt}" value="${it}"${at?` outlined`:``}></fwc-textinput>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`facility`,component:`TextField`,label:nt,variant:`shortText`,value:{"@path":`/facility`}},null,2)}];case`select`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/select';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-select label="Environment"${ht?` outlined`:``}${_t?` disabled`:``}>\n  <fwc-list-item value="prod" selected>Production</fwc-list-item>\n  <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  <fwc-list-item value="ci">Continuous Integration</fwc-list-item>\n</fwc-select>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Select, ListItem } from '@equinor/fusion-components-react';\n\n<Select label="Environment"${ht?` outlined`:``}${_t?` disabled`:``}>\n  <ListItem value="prod" selected>Production</ListItem>\n  <ListItem value="qa">Quality Assurance</ListItem>\n</Select>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/select.js"><\/script>\n\n<fwc-theme>\n  <fwc-select label="Environment"${ht?` outlined`:``}${_t?` disabled`:``}>\n    <fwc-list-item value="prod" selected>Production</fwc-list-item>\n    <fwc-list-item value="qa">Quality Assurance</fwc-list-item>\n  </fwc-select>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`env_picker`,component:`ChoicePicker`,label:`Environment`,variant:`mutuallyExclusive`,value:{"@path":`/env`},options:[{label:`Production`,value:`prod`},{label:`QA`,value:`qa`}]},null,2)}];case`typography`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/typography';\n\n<fwc-typography variant="${xt}"${Ct==="default"?``:` tone="${Ct}"`}${Tt?` bold`:``}${b?` italic`:``}${x?` no-wrap`:``}>${It}</fwc-typography>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Typography } from '@equinor/fusion-components-react/typography';\n\n<Typography variant="${xt}"${Ct==="default"?``:` tone="${Ct}"`}${Tt?` bold`:``}${b?` italic`:``}${x?` noWrap`:``}>\n  ${It}\n</Typography>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/typography.js"><\/script>\n\n<fwc-theme>\n  <fwc-typography variant="${xt}">${It}</fwc-typography>\n</fwc-theme>`}];case`banner`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/banner';\n\n<fwc-banner tone="${Rt}"${Vt?` dismissible`:``}>\n  ${Ut}\n  <fwc-button slot="actions" variant="outlined" size="sm">Inspect</fwc-button>\n</fwc-banner>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Banner } from '@equinor/fusion-components-react/banner';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Banner tone="${Rt}"${Vt?` dismissible onClose={(e) => console.log(e.detail)}`:``}>\n  <Banner.Message>${Ut}</Banner.Message>\n  <Banner.Actions>\n    <Button variant="outlined" size="sm">Inspect</Button>\n  </Banner.Actions>\n</Banner>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/banner.js"><\/script>\n\n<fwc-theme>\n  <fwc-banner tone="${Rt}"${Vt?` dismissible`:``}>${Ut}</fwc-banner>\n</fwc-theme>`}];case`card`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/card';\n\n<fwc-card variant="${Kt}" elevation="${Jt}" padding="${Xt}"${Qt?` interactive`:``} heading="${en}" subheading="${tn}">\n  <p>Structured EDS v2 card surface with slots for media, header, body, and actions.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined" size="sm">Open</fwc-button>\n  </div>\n</fwc-card>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Card } from '@equinor/fusion-components-react/card';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Card variant="${Kt}" elevation="${Jt}" padding="${Xt}"${Qt?` interactive onFusionClick={(e) => console.log(e.detail)}`:``} heading="${en}" subheading="${tn}">\n  <Card.Content>Structured EDS v2 card surface.</Card.Content>\n  <Card.Actions>\n    <Button variant="outlined" size="sm">Open</Button>\n  </Card.Actions>\n</Card>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/card.js"><\/script>\n\n<fwc-theme>\n  <fwc-card variant="${Kt}" elevation="${Jt}" heading="${en}">Card body</fwc-card>\n</fwc-theme>`}];case`badge-chip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/badge';\nimport '@equinor/fusion-components-web/chip';\n\n<fwc-badge tone="${nn}" emphasis="${an}" size="${E}">${D}</fwc-badge>\n<fwc-chip variant="${pn}" color="${hn}" size="${_n}" value="North Sea"${O?` removable`:``}></fwc-chip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Badge, Chip } from '@equinor/fusion-components-react';\n\n<Badge tone="${nn}" emphasis="${an}" size="${E}">${D}</Badge>\n<Chip variant="${pn}" color="${hn}" size="${_n}" value="North Sea"${O?` removable`:``} />`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/badge.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/chip.js"><\/script>\n\n<fwc-theme>\n  <fwc-badge tone="${nn}" emphasis="${an}">${D}</fwc-badge>\n</fwc-theme>`},{id:`a2ui`,label:`A2UI JSON`,language:`json`,code:JSON.stringify({id:`status`,component:`Badge`,text:D,tone:nn,emphasis:an},null,2)}];case`overlays`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/popover';\nimport '@equinor/fusion-components-web/menu';\n\n<!-- Trigger in default slot, floating content in slot="popover" -->\n<fwc-popover placement="${gr}"${mr?` show`:``}>\n  <fwc-button variant="outlined">Toggle popover</fwc-button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</fwc-popover>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Popover, Button } from '@equinor/fusion-components-react';\n\n<Popover placement="${gr}" show={open}>\n  <Button variant="outlined" onFusionClick={() => setOpen(!open)}>Toggle popover</Button>\n  <div slot="popover">Anchored via @floating-ui/dom</div>\n</Popover>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/popover.js"><\/script>\n\n<fwc-theme>\n  <fwc-popover placement="${gr}">\n    <fwc-button variant="outlined">Toggle popover</fwc-button>\n    <div slot="popover">Anchored via @floating-ui/dom</div>\n  </fwc-popover>\n</fwc-theme>`}];case`dialog`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/dialog';\nimport '@equinor/fusion-components-web/button';\n\n<fwc-dialog\n  size="${wr}"${Sr?`
  open`:``}${Er?``:`
  dismissible="false"`}${Or?``:`
  closable="false"`}\n  heading="Publish delivery plan"\n>\n  <p>Confirm the changes before publishing to GitHub.</p>\n  <div slot="actions">\n    <fwc-button variant="outlined">Cancel</fwc-button>\n    <fwc-button variant="contained">Publish</fwc-button>\n  </div>\n</fwc-dialog>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Dialog } from '@equinor/fusion-components-react/dialog';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Dialog\n  open={open}\n  size="${wr}"\n  isDismissable={${Er}}\n  closable={${Or}}\n  onClose={() => setOpen(false)}\n>\n  <Dialog.Header>\n    <Dialog.Title>Publish delivery plan</Dialog.Title>\n  </Dialog.Header>\n  <Dialog.CustomContent>\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </Dialog.CustomContent>\n  <Dialog.Actions>\n    <Button variant="outlined" onFusionClick={() => setOpen(false)}>Cancel</Button>\n    <Button variant="contained" onFusionClick={() => setOpen(false)}>Publish</Button>\n  </Dialog.Actions>\n</Dialog>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-dialog open size="${wr}" heading="Publish delivery plan">\n    <p>Confirm the changes before publishing to GitHub.</p>\n  </fwc-dialog>\n</fwc-theme>`}];case`side-sheet`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/side-sheet';\n\n<fwc-side-sheet${Ar?`
  open`:``}\n  min-width="${Br}"${Mr?``:`
  dismissible="false"`}${Pr?``:`
  modal="false"`}${Ir?`
  enable-fullscreen`:``}${Rr?``:`
  animate="false"`}\n  indicator-color="${Hr}"\n  heading="Artifact Inspector"\n  sub-heading="Drag the left edge to resize"\n>\n  <p>Inspect details without leaving the main workspace.</p>\n</fwc-side-sheet>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SideSheet } from '@equinor/fusion-components-react/side-sheet';\n\n<SideSheet\n  isOpen={open}\n  isDismissable={${Mr}}\n  modal={${Pr}}\n  minWidth={${Br}}\n  enableFullscreen={${Ir}}\n  animate={${Rr}}\n  onClose={() => setOpen(false)}\n>\n  <SideSheet.Indicator color="${Hr}" />\n  <SideSheet.Title title="Artifact Inspector" />\n  <SideSheet.SubTitle subTitle="Drag the left edge to resize" />\n  <SideSheet.Content>\n    <p>Inspect details without leaving the main workspace.</p>\n  </SideSheet.Content>\n</SideSheet>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-side-sheet open min-width="${Br}" enable-fullscreen heading="Artifact Inspector">\n    <p>Drag the left edge handle to resize.</p>\n  </fwc-side-sheet>\n</fwc-theme>`}];case`context-selector`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/context-selector';\nimport '@equinor/fusion-components-web/searchable-dropdown';\n\n<fwc-searchable-dropdown-provider>\n  <fwc-context-selector\n    variant="${N}"\n    placeholder="${Xr}"${Qr?`
    disabled`:``}\n  ></fwc-context-selector>\n</fwc-searchable-dropdown-provider>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import {\n  ContextProvider,\n  ContextSearch,\n} from '@equinor/fusion-components-react/context-selector';\n\n<ContextProvider resolver={resolver}>\n  <ContextSearch\n    variant="${N}"\n    placeholder="${Xr}"${Qr?`
    disabled`:``}\n    previewItem={selected}\n    onSelect={(e) => setSelected(e.detail.selected[0])}\n    onClearContext={() => setSelected(undefined)}\n  />\n</ContextProvider>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-context-selector variant="${N}" placeholder="${Xr}"></fwc-context-selector>\n</fwc-theme>`}];case`split-panel`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/split-panel';\n\n<fwc-split-panel\n  orientation="${va}"\n  position="${Math.round(ba)}"${Sa?`
  snap="25% 50% 75%"`:``}${Ta?`
  disabled`:``}\n>\n  <div slot="start">Start pane</div>\n  <div slot="end">End pane</div>\n</fwc-split-panel>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SplitPanel } from '@equinor/fusion-components-react/split-panel';\n\n<SplitPanel\n  orientation="${va}"\n  position={${Math.round(ba)}}${Sa?`
  snap="25% 50% 75%"`:``}${Ta?`
  disabled`:``}\n  onReposition={(e) => setPosition(e.detail.position)}\n>\n  <div slot="start">Start pane</div>\n  <div slot="end">End pane</div>\n</SplitPanel>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-split-panel orientation="${va}" position="${Math.round(ba)}">\n    <div slot="start">Start pane</div>\n    <div slot="end">End pane</div>\n  </fwc-split-panel>\n</fwc-theme>`}];case`segmented-control`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/segmented-control';\n\n<fwc-segmented-control\n  label="View mode"\n  value="${Da}"\n  size="${U}"${Aa?`
  full-width`:``}${Ma?`
  disabled`:``}\n>\n  <fwc-segmented-control-item value="list">List</fwc-segmented-control-item>\n  <fwc-segmented-control-item value="grid">Grid</fwc-segmented-control-item>\n  <fwc-segmented-control-item value="table">Table</fwc-segmented-control-item>\n</fwc-segmented-control>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { SegmentedControl } from '@equinor/fusion-components-react/segmented-control';\n\n<SegmentedControl\n  label="View mode"\n  value="${Da}"\n  size="${U}"${Aa?`
  fullWidth`:``}${Ma?`
  disabled`:``}\n  onChange={(e) => setValue(e.detail.value)}\n>\n  <SegmentedControl.Item value="list">List</SegmentedControl.Item>\n  <SegmentedControl.Item value="grid">Grid</SegmentedControl.Item>\n  <SegmentedControl.Item value="table">Table</SegmentedControl.Item>\n</SegmentedControl>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-segmented-control value="${Da}" size="${U}">\n    <fwc-segmented-control-item value="list">List</fwc-segmented-control-item>\n    <fwc-segmented-control-item value="grid">Grid</fwc-segmented-control-item>\n    <fwc-segmented-control-item value="table">Table</fwc-segmented-control-item>\n  </fwc-segmented-control>\n</fwc-theme>`}];case`slider`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/slider';\n\n<fwc-slider\n  label="Opacity"\n  min="${Ia}"\n  max="${Ba}"\n  step="${Ha}"\n  value="${Pa}"${Wa?`
  show-value`:``}${Ka?`\n  unit="${Ka}"`:``}${G?`
  disabled`:``}\n></fwc-slider>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Slider } from '@equinor/fusion-components-react/slider';\n\n<Slider\n  label="Opacity"\n  min={${Ia}}\n  max={${Ba}}\n  step={${Ha}}\n  value={${Pa}}${Wa?`
  showValue`:``}${Ka?`\n  unit="${Ka}"`:``}${G?`
  disabled`:``}\n  onInput={(e) => setValue(e.detail.value)}\n  onChange={(e) => setValue(e.detail.value)}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-slider label="Opacity" value="${Pa}" show-value unit="${Ka}"></fwc-slider>\n</fwc-theme>`}];case`filter`:return[{id:`react`,label:`React Filter Suite`,language:`tsx`,code:`import {\n  FilterProvider,\n  FilterPanel,\n  CheckboxFilter,\n  useFilterData,\n} from '@equinor/fusion-components-react/filter';\n\n<FilterProvider data={assets} initialSelection={{ status: new Set(['Active']) }}>\n  <FilterPanel\n    showBar={${ai}}\n    showFilters={${si}}\n    showSelection={${li}}\n    showSelector={${fi}}\n  >\n    <CheckboxFilter filterKey="status" title="Status" enableAll={${mi}} />\n    <CheckboxFilter filterKey="discipline" title="Discipline" enableAll={${mi}} />\n    <CheckboxFilter filterKey="location" title="Location" />\n  </FilterPanel>\n  <FilteredAssetGrid />\n</FilterProvider>`},{id:`html`,label:`Hooks API`,language:`tsx`,code:`import {
  useFilterData,
  useFilterSelection,
  useClearFilter,
} from '@equinor/fusion-components-react/filter';

function FilteredAssetGrid() {
  const items = useFilterData<Asset>();
  const { clear, hasChanges } = useClearFilter();
  return <div>{items.length} matching assets</div>;
}`}];case`tabs`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/tabs';\n\n<fwc-tabs variant="${gi}"${xi?` scrollable`:``}${yi?``:` display-line="false"`}${Ei?` panel-height="140px"`:``}>\n  <fwc-tab tab-key="overview">Overview</fwc-tab>\n  <fwc-tab tab-key="telemetry">Telemetry</fwc-tab>\n  <fwc-tab tab-key="audit"${P?` disabled`:``}>Audit Log</fwc-tab>\n  <fwc-tab tab-key="settings"${wi?` align="right"`:``}>Settings</fwc-tab>\n  <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="telemetry">Telemetry content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="audit">Audit log content</fwc-tab-panel>\n  <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n</fwc-tabs>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Tabs, Tab } from '@equinor/fusion-components-react/tabs';\n\n<Tabs variant="${gi}"${xi?` scrollable`:``}${yi?``:` displayLine={false}`}${Ei?` panelHeight="140px"`:``} onChange={(e) => console.log(e.detail)}>\n  <Tab tabKey="overview" title="Overview">Overview content</Tab>\n  <Tab tabKey="telemetry" title="Telemetry">Telemetry content</Tab>\n  <Tab tabKey="audit" title="Audit Log"${P?` disabled`:``}>Audit log content</Tab>\n  <Tab tabKey="settings" title="Settings"${wi?` right`:``}>Settings content</Tab>\n</Tabs>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-tabs variant="${gi}">\n    <fwc-tab tab-key="overview">Overview</fwc-tab>\n    <fwc-tab tab-key="settings" align="right">Settings</fwc-tab>\n    <fwc-tab-panel tab-key="overview">Overview content</fwc-tab-panel>\n    <fwc-tab-panel tab-key="settings">Settings content</fwc-tab-panel>\n  </fwc-tabs>\n</fwc-theme>`}];case`stepper`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/stepper';\n\n<fwc-stepper initial-step-key="config"${F?` force-order`:``}${I?` hide-nav-buttons`:``}${Pi?` vertical-steps`:``}${Fi?` horizontal-title`:``}${Ri?` divider`:``}>\n  <fwc-step step-key="config" title="Configure" description="Select target environment"${Bi?` done`:``}>\n    <p>Configure deployment parameters and target cluster.</p>\n  </fwc-step>\n  <fwc-step step-key="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts and telemetry checks.</p>\n  </fwc-step>\n  <fwc-step step-key="release" title="Release" description="Publish to Fusion Portal">\n    <p>Review release notes and publish to production.</p>\n  </fwc-step>\n</fwc-stepper>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Stepper, Step } from '@equinor/fusion-components-react/stepper';\n\n<Stepper\n  initialStepKey="config"${F?`
  forceOrder`:``}${I?`
  hideNavButtons`:``}${Pi?`
  verticalSteps`:``}${Fi?`
  horizontalTitle`:``}${Ri?`
  divider`:``}\n  onChange={(stepKey, allSteps) => console.log(stepKey, allSteps)}\n>\n  <Step stepKey="config" title="Configure" description="Select target environment"${Bi?` done`:``}>\n    <p>Configure deployment parameters.</p>\n  </Step>\n  <Step stepKey="validate" title="Validate" description="Run automated checks">\n    <p>Verify schema contracts.</p>\n  </Step>\n  <Step stepKey="release" title="Release" description="Publish to Fusion Portal">\n    <p>Publish to production.</p>\n  </Step>\n</Stepper>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-stepper initial-step-key="config"${Ri?` divider`:``}>\n    <fwc-step step-key="config" title="Configure">Step 1 content</fwc-step>\n    <fwc-step step-key="validate" title="Validate">Step 2 content</fwc-step>\n  </fwc-stepper>\n</fwc-theme>`}];case`table`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/table';\n\n<fwc-table${Ui?` dense`:``}${Gi?` striped`:``}${$i?` sticky-header`:``}${ta?` bordered`:``}${ia?` caption="North Sea Production Overview"`:``}>\n  <fwc-table-head>\n    <fwc-table-row>\n      <fwc-table-header-cell${R?` sortable column="asset" sort-direction="${z===`asset`?ca:`none`}"`:``}>Asset</fwc-table-header-cell>\n      <fwc-table-header-cell${R?` sortable column="region" sort-direction="${z===`region`?ca:`none`}"`:``}>Region</fwc-table-header-cell>\n      <fwc-table-header-cell>Status</fwc-table-header-cell>\n      <fwc-table-header-cell align="right"${R?` sortable column="output" sort-direction="${z===`output`?ca:`none`}"`:``}>Output (kboe/d)</fwc-table-header-cell>\n    </fwc-table-row>\n  </fwc-table-head>\n  <fwc-table-body>\n    <fwc-table-row interactive selected>\n      <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n      <fwc-table-cell>North Sea</fwc-table-cell>\n      <fwc-table-cell>Operational</fwc-table-cell>\n      <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n    </fwc-table-row>\n  </fwc-table-body>\n</fwc-table>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Table } from '@equinor/fusion-components-react/table';\n\n<Table${Ui?`
  dense`:``}${Gi?`
  striped`:``}${$i?`
  stickyHeader`:``}${ta?`
  bordered`:``}${ia?`
  caption="North Sea Production Overview"`:``}\n  onSort={(e) => console.log(e.detail)}\n>\n  <Table.Head>\n    <Table.Row>\n      <Table.HeaderCell${R?` sortable column="asset" sortDirection="${z===`asset`?ca:`none`}"`:``}>Asset</Table.HeaderCell>\n      <Table.HeaderCell${R?` sortable column="region" sortDirection="${z===`region`?ca:`none`}"`:``}>Region</Table.HeaderCell>\n      <Table.HeaderCell>Status</Table.HeaderCell>\n      <Table.HeaderCell align="right"${R?` sortable column="output" sortDirection="${z===`output`?ca:`none`}"`:``}>Output (kboe/d)</Table.HeaderCell>\n    </Table.Row>\n  </Table.Head>\n  <Table.Body>\n    <Table.Row interactive selected>\n      <Table.Cell>Johan Sverdrup</Table.Cell>\n      <Table.Cell>North Sea</Table.Cell>\n      <Table.Cell>Operational</Table.Cell>\n      <Table.Cell align="right" numeric>755</Table.Cell>\n    </Table.Row>\n  </Table.Body>\n</Table>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-table${Ui?` dense`:``}${Gi?` striped`:``}${ta?` bordered`:``}>\n    <fwc-table-head>\n      <fwc-table-row>\n        <fwc-table-header-cell sortable column="asset">Asset</fwc-table-header-cell>\n        <fwc-table-header-cell align="right">Output (kboe/d)</fwc-table-header-cell>\n      </fwc-table-row>\n    </fwc-table-head>\n    <fwc-table-body>\n      <fwc-table-row>\n        <fwc-table-cell>Johan Sverdrup</fwc-table-cell>\n        <fwc-table-cell align="right" numeric>755</fwc-table-cell>\n      </fwc-table-row>\n    </fwc-table-body>\n  </fwc-table>\n</fwc-theme>`}];case`tooltip`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/tooltip';\n\n<fwc-tooltip content="${j}" placement="${ar}" enter-delay="${sr}"${M?` disabled`:``}>\n  <fwc-button variant="outlined">Hover or focus me</fwc-button>\n</fwc-tooltip>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { Tooltip } from '@equinor/fusion-components-react/tooltip';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<Tooltip\n  content="${j}"\n  placement="${ar}"\n  enterDelay={${sr}}${M?`
  disabled`:``}\n>\n  <Button variant="outlined">Hover or focus me</Button>\n</Tooltip>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-tooltip content="${j}" placement="${ar}">\n    <fwc-button variant="outlined">Hover or focus me</fwc-button>\n  </fwc-tooltip>\n</fwc-theme>`}];case`empty-state`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/empty-state';\n\n<fwc-empty-state\n  heading="${Bn}"\n  description="${Hn}"${Wn?`\n  icon="${Wn}"`:``}\n  variant="${Kn}"${qn?`
  compact`:``}\n>\n  <fwc-button slot="actions" variant="outlined">Reset filters</fwc-button>\n</fwc-empty-state>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { EmptyState } from '@equinor/fusion-components-react/empty-state';\nimport { Button } from '@equinor/fusion-components-react/button';\n\n<EmptyState\n  heading="${Bn}"\n  description="${Hn}"${Wn?`\n  icon="${Wn}"`:``}\n  variant="${Kn}"${qn?`
  compact`:``}\n>\n  <Button slot="actions" variant="outlined">Reset filters</Button>\n</EmptyState>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-empty-state heading="${Bn}" description="${Hn}" variant="${Kn}">\n    <fwc-button slot="actions" variant="outlined">Reset filters</fwc-button>\n  </fwc-empty-state>\n</fwc-theme>`}];case`image-compare`:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/image-compare';\n\n<fwc-image-compare\n  before-src="/baseline.png"\n  after-src="/current.png"\n  before-label="${Xn}"\n  after-label="${Qn}"\n  position="${Jn}"${er?``:`
  checkerboard="false"`}${nr?`
  disabled`:``}\n></fwc-image-compare>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ImageCompare } from '@equinor/fusion-components-react/image-compare';\n\n<ImageCompare\n  beforeSrc="/baseline.png"\n  afterSrc="/current.png"\n  beforeLabel="${Xn}"\n  afterLabel="${Qn}"\n  position={${Jn}}\n  checkerboard={${er}}${nr?`
  disabled`:``}\n  onChange={(e) => console.log(e.detail.position)}\n/>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/autoloader.js"><\/script>\n\n<fwc-theme>\n  <fwc-image-compare before-src="/baseline.png" after-src="/current.png" position="${Jn}"></fwc-image-compare>\n</fwc-theme>`}];default:return[{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '${t.webSubpath}';\n\n<${t.tags[0]}></${t.tags[0]}>`},{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { ... } from '${t.reactSubpath}';`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"><\/script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/${t.webSubpath.split(`/`).pop()}.js"><\/script>\n\n<fwc-theme>\n  <${t.tags[0]}></${t.tags[0]}>\n</fwc-theme>`}]}})(),no=Y?to.map(e=>{let t=Object.entries(J);if(e.id===`html`||e.id===`bundle`){let n=`<style>\n  .demo-host {\n${t.map(([e,t])=>`    ${e}: ${t};`).join(`
`)}\n  }\n</style>\n\n`;return{...e,code:`${n}${e.code}`}}if(e.id===`react`){let n=`const tokenOverrides = {\n${t.map(([e,t])=>`  '${e}': '${t}',`).join(`
`)}\n} as React.CSSProperties;\n\n`;return{...e,code:`${n}${e.code}`}}return e}):to,ro=()=>{switch(e){case`button`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`16px`},children:[(0,C.jsx)(p,{variant:g,color:Te,size:De,dense:ke,disabled:je,icon:Ne?`notifications`:void 0,trailingIcon:Fe,onFusionClick:e=>K(`fusion-click`,{variant:e.detail?.variant,color:Te}),children:Se}),(0,C.jsx)(m,{href:`#api`,variant:g===`contained`||g===`outlined`||g===`ghost`?g:`outlined`,color:Te,dense:ke,disabled:je,icon:Ne?`external_link`:void 0,trailingIcon:Fe,label:`API docs link`})]});case`icon-button`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,C.jsx)(ji,{icon:`notifications`,color:Le,size:ze,rounded:Ve,disabled:Ue,label:`Notifications`,onFusionClick:e=>K(`fusion-click`,e.detail)}),(0,C.jsx)(Mi,{onIcon:`wifi`,offIcon:`wifi_off`,onColor:`success`,offColor:`danger`,size:ze,rounded:Ve,disabled:Ue,on:Ge,onChange:e=>{let t=e.detail;typeof t?.isOn==`boolean`&&(Ke(t.isOn),K(`toggle-change`,t))}})]});case`selection-controls`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,C.jsx)(ee,{label:`Strict tokens`,children:(0,C.jsx)(ie,{checked:qe,indeterminate:Ye,disabled:_,onFusionChange:e=>{Je(!!e.detail?.checked),Xe(!1),K(`checkbox:fusion-change`,e.detail)}})}),(0,C.jsx)(ee,{label:`Auto-deploy`,children:(0,C.jsx)(ae,{selected:Ze,disabled:_,onFusionChange:e=>{Qe(!!e.detail?.selected),K(`switch:fusion-change`,e.detail)}})}),(0,C.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`12px`},children:[(0,C.jsx)(ee,{label:`North Sea`,children:(0,C.jsx)(ua,{name:`basin-demo`,value:`north`,checked:$e===`north`,disabled:_,onFusionChange:()=>{et(`north`),K(`radio:fusion-change`,{value:`north`})}})}),(0,C.jsx)(ee,{label:`Barents`,children:(0,C.jsx)(ua,{name:`basin-demo`,value:`barents`,checked:$e===`barents`,disabled:_,onFusionChange:()=>{et(`barents`),K(`radio:fusion-change`,{value:`barents`})}})})]})]});case`text-inputs`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-start`,gap:`20px`,width:`100%`,maxWidth:`640px`},children:[(0,C.jsx)(Si,{label:nt,value:it,icon:`search`,outlined:at,errorMessage:st?`Field requires a valid facility code`:``,charCounter:lt,maxLength:40,helper:`Equinor asset identifier`,helperPersistent:!0,onFusionInput:e=>{v(e.detail?.value??``),K(`textinput:fusion-input`,e.detail)}}),(0,C.jsx)(_o,{label:`Operational note`,value:dt,rows:pt,outlined:at,errorMessage:st?`Description is required`:``,charCounter:lt,maxLength:140,onFusionInput:e=>{ft(e.detail?.value??``),K(`textarea:fusion-input`,e.detail)}})]});case`select`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`flex-end`,gap:`24px`,width:`100%`,maxWidth:`680px`},children:[(0,C.jsxs)(wa,{label:`Target environment`,outlined:ht,disabled:_t,onChange:e=>K(`select:change`,e.detail),children:[(0,C.jsx)(Yi,{value:`prod`,selected:!0,children:`Production`}),(0,C.jsx)(Yi,{value:`qa`,children:`Quality Assurance`}),(0,C.jsx)(Yi,{value:`ci`,children:`Continuous Integration`})]}),(0,C.jsx)(`div`,{style:{flex:`1 1 260px`,minWidth:`240px`},children:(0,C.jsx)(ln,{resolver:bt,children:(0,C.jsx)(un,{label:`Search Fusion apps`,placeholder:`Type to search (e.g. fusion, portal)…`,leadingIcon:vt,disabled:_t,onSelect:e=>K(`searchable-dropdown:select`,e.detail)})})})]});case`typography`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,width:`100%`,maxWidth:`560px`},children:[(0,C.jsx)(Z,{variant:xt,tone:Ct,bold:Tt,italic:b,noWrap:x,children:It}),(0,C.jsx)(Z,{variant:`body_short`,tone:`subtle`,children:`EDS v2 semantic tokens adapt automatically between Light and Dark color schemes.`})]});case`banner`:return(0,C.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`},children:(0,C.jsxs)(zt,{tone:Rt,dismissible:Vt,onClose:e=>K(`banner:close`,e.detail),children:[(0,C.jsx)(zt.Message,{children:Ut}),(0,C.jsx)(zt.Actions,{children:(0,C.jsx)(p,{variant:`outlined`,size:`sm`,onFusionClick:()=>K(`banner:action`,{tone:Rt}),children:`Inspect`})})]})});case`card`:return(0,C.jsx)(`div`,{style:{width:`100%`,maxWidth:`420px`},children:(0,C.jsxs)(Gt,{variant:Kt,elevation:Jt,padding:Xt,interactive:Qt,heading:en,subheading:tn,onFusionClick:e=>K(`card:fusion-click`,{variant:e.detail?.variant}),children:[(0,C.jsx)(Gt.Content,{children:(0,C.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Structured EDS v2 card container supporting semantic surfaces, elevation tokens, and keyboard-accessible interactions.`})}),(0,C.jsxs)(Gt.Actions,{children:[(0,C.jsx)(p,{variant:`outlined`,size:`sm`,children:`Details`}),(0,C.jsx)(p,{variant:`ghost`,size:`sm`,children:`Share`})]})]})});case`badge-chip`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`20px`},children:[(0,C.jsx)(oe,{tone:nn,emphasis:an,size:E,children:D}),(0,C.jsx)(h,{variant:pn,color:hn,size:_n,value:`North Sea`,removable:O,style:be?{"--fwc-chip-size":be}:void 0,onFusionRemove:e=>K(`chip:fusion-remove`,e.detail)}),(0,C.jsx)(`div`,{style:{position:`relative`,display:`inline-flex`},children:(0,C.jsx)(Ft,{value:`FC`,color:`primary`,size:`medium`,children:(0,C.jsx)(oe,{slot:`badge`,circular:!0,color:`success`,icon:`check`,size:`small`})})})]});case`avatar`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`24px`},children:[(0,C.jsx)(Ft,{value:bn,color:Sn,size:wn,border:En,style:ge?{"--fwc-avatar-size":ge}:void 0,children:On&&(0,C.jsx)(oe,{slot:`badge`,circular:!0,color:`success`,icon:`person`,size:`small`})}),(0,C.jsx)(la,{src:jo,alt:`Equinor offshore illustration`,style:{width:`220px`,height:`110px`,borderRadius:`6px`,overflow:`hidden`}})]});case`progress`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`24px`,width:`100%`},children:[(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`28px`},children:[(0,C.jsx)(ne,{color:An,size:Mn}),(0,C.jsx)(re,{color:An,size:Mn}),(0,C.jsx)(te,{color:An,size:Mn})]}),(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`10px`,width:`100%`,maxWidth:`420px`},children:[(0,C.jsx)(Ra,{fluid:!0,inactive:Pn}),(0,C.jsxs)(`div`,{style:{display:`flex`,gap:`12px`,alignItems:`center`},children:[(0,C.jsx)(Ra,{variant:`circle`,size:`medium`,inactive:Pn}),(0,C.jsx)(Ra,{variant:`rectangle`,size:`small`,fluid:!0,inactive:Pn})]})]})]});case`utilities`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`100%`,maxWidth:`520px`},children:[In===`horizontal`?(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section A`}),(0,C.jsx)(ri,{orientation:`horizontal`,spacing:Rn}),(0,C.jsx)(`div`,{style:{fontSize:`0.875rem`},children:`Section B`})]}):(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,height:`48px`,gap:`12px`},children:[(0,C.jsx)(`span`,{children:`Left`}),(0,C.jsx)(ri,{orientation:`vertical`,spacing:Rn}),(0,C.jsx)(`span`,{children:`Right`})]}),(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`16px`},children:[(0,C.jsxs)(`div`,{style:{position:`relative`,padding:`12px 20px`,borderRadius:`6px`,border:`1px solid var(--doc-border-default)`,cursor:`pointer`,userSelect:`none`},children:[`Click for Ripple`,(0,C.jsx)(ha,{primary:!0})]}),(0,C.jsx)(Hi,{onIntersect:e=>K(`intersection`,e.detail),children:(0,C.jsx)(`span`,{className:`doc-pill doc-pill--accent`,children:`Observed in viewport`})})]})]});case`list`:return(0,C.jsx)(`div`,{style:{maxWidth:`420px`,border:`1px solid var(--doc-border-subtle)`,borderRadius:`6px`},children:(0,C.jsxs)(Ji,{activatable:fr,multi:ur,onSelected:e=>K(`list:selected`,e.detail),children:[(0,C.jsxs)(Yi,{graphic:`icon`,hasMeta:!0,children:[(0,C.jsx)(Ot,{slot:`graphic`,name:`home`}),(0,C.jsx)(`span`,{children:`Overview Dashboard`}),(0,C.jsx)(Ot,{slot:`meta`,name:`chevron_right`})]}),(0,C.jsxs)(Yi,{twoline:!0,graphic:`icon`,children:[(0,C.jsx)(Ot,{slot:`graphic`,name:`settings`}),(0,C.jsx)(`span`,{children:`Workspace Policies`}),(0,C.jsx)(`span`,{slot:`secondary`,children:`EDS v2 tokens & permissions`})]}),(0,C.jsx)(Xi,{children:`Enable automatic telemetry`}),(0,C.jsx)(Zi,{children:`Norway East cluster`})]})});case`overlays`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`32px`},children:[(0,C.jsxs)(Dt,{placement:gr,show:mr,onToggle:e=>{let t=e.detail;typeof t?.show==`boolean`&&(hr(t.show),K(`popover:toggle`,t))},children:[(0,C.jsx)(p,{variant:`outlined`,onFusionClick:()=>{let e=!mr;hr(e),K(`popover:click`,{show:e})},children:mr?`Close popover`:`Open popover`}),(0,C.jsxs)(`div`,{slot:`popover`,style:{maxWidth:`240px`,fontSize:`0.84375rem`},children:[(0,C.jsx)(`strong`,{children:`Floating UI Popover`}),(0,C.jsxs)(`p`,{style:{margin:`6px 0 0`,color:`var(--doc-text-secondary)`},children:[`Properly placed in `,(0,C.jsx)(`code`,{children:`slot="popover"`}),` so it stays completely hidden until opened.`]})]})]}),(0,C.jsxs)(`div`,{ref:xr,style:{position:`relative`,display:`inline-block`},children:[(0,C.jsx)(p,{variant:`contained`,icon:`chevron_down`,trailingIcon:!0,onFusionClick:()=>{let e=!vr;yr(e),K(`menu:toggle`,{open:e})},children:`Actions menu`}),(0,C.jsxs)(Qi,{open:vr,anchor:br,onAction:e=>{K(`menu:action`,e.detail),yr(!1)},onClosed:()=>yr(!1),children:[(0,C.jsx)(Yi,{value:`inspect`,children:`Inspect tokens`}),(0,C.jsx)(Yi,{value:`export`,children:`Export manifest`}),(0,C.jsx)(Yi,{value:`archive`,children:`Archive item`})]})]})]});case`dialog`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,C.jsxs)(p,{variant:`contained`,onFusionClick:()=>{Cr(!0),K(`dialog:open`,{size:wr})},children:[`Open `,wr.toUpperCase(),` dialog`]}),(0,C.jsxs)(ni,{open:Sr,size:wr,isDismissable:Er,closable:Or,onClose:e=>{Cr(!1),K(`dialog:close`,e.detail)},children:[(0,C.jsx)(ni.Header,{children:(0,C.jsx)(ni.Title,{children:`Publish delivery plan`})}),(0,C.jsxs)(ni.CustomContent,{children:[(0,C.jsxs)(`p`,{style:{marginTop:0},children:[(0,C.jsx)(`code`,{children:`<fwc-dialog>`}),` uses the native HTML `,(0,C.jsx)(`code`,{children:`<dialog>`}),` `,`element for top-layer stacking, focus trapping, and EDS v2 Light/Dark styling.`]}),(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[(0,C.jsx)(Si,{label:`Release title`,value:`Fusion Components v0.2`,outlined:!0}),(0,C.jsx)(_o,{label:`Summary notes`,value:`Added responsive Dialog and resizable SideSheet components.`,outlined:!0,rows:3})]})]}),(0,C.jsxs)(ni.Actions,{children:[(0,C.jsx)(p,{variant:`outlined`,onFusionClick:()=>{Cr(!1),K(`dialog:action`,{action:`cancel`})},children:`Cancel`}),(0,C.jsx)(p,{variant:`contained`,onFusionClick:()=>{Cr(!1),K(`dialog:action`,{action:`publish`})},children:`Publish`})]})]})]});case`side-sheet`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,C.jsx)(p,{variant:`contained`,onFusionClick:()=>{jr(!0),K(`side-sheet:open`,{minWidth:Br})},children:`Open SideSheet`}),Wr!==null&&(0,C.jsxs)(oe,{tone:`info`,emphasis:`subtle`,children:[`Resized: `,Wr,`px`]}),(0,C.jsxs)(La,{isOpen:Ar,isDismissable:Mr,modal:Pr,minWidth:Br,enableFullscreen:Ir,animate:Rr,onClose:e=>{jr(!1),K(`side-sheet:close`,e.detail)},onResize:e=>{Gr(e.detail.width),K(`side-sheet:resize`,e.detail)},children:[(0,C.jsx)(La.Indicator,{color:Hr}),(0,C.jsx)(La.Title,{title:`Artifact Inspector`}),(0,C.jsx)(La.SubTitle,{subTitle:`Drag the left edge handle to resize`}),(0,C.jsx)(La.Actions,{children:(0,C.jsx)(ji,{icon:`refresh`,size:`small`,color:`neutral`,label:`Refresh`,onFusionClick:()=>K(`side-sheet:action`,{action:`refresh`})})}),(0,C.jsxs)(La.Content,{children:[(0,C.jsxs)(`p`,{style:{marginTop:0},children:[`Ported from `,(0,C.jsx)(`code`,{children:`@equinor/fusion-react-side-sheet`}),` with native Pointer Events resizing, fullscreen toggle, and EDS v2 Light & Dark surface tokens.`]}),(0,C.jsx)(ri,{}),(0,C.jsx)(`p`,{children:`Try dragging the double-bar handle along the left edge or toggling fullscreen from the header bar.`})]})]})]});case`context-selector`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`,maxWidth:`420px`},children:[(0,C.jsx)(dn,{resolver:Kr,children:(0,C.jsx)(fn,{variant:N,placeholder:Xr,disabled:Qr,previewItem:ei,onSelect:e=>{let t=e.detail?.selected?.[0];ti(t),K(`select`,t?{id:t.id,title:t.title}:{})},onClearContext:e=>{ti(void 0),K(`ctx-selector-clear`,e.detail)}})}),(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,flexWrap:`wrap`},children:[(0,C.jsx)(oe,{tone:ei?`success`:`neutral`,emphasis:`subtle`,size:`sm`,children:ei?`Active: ${ei.title}`:`No context selected`}),!ei&&(0,C.jsx)(p,{variant:`ghost`,size:`sm`,onFusionClick:()=>{ti(Po[0]),K(`preset:restore`,{id:Po[0]?.id})},children:`Restore default`})]})]});case`filter`:return(0,C.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`},children:(0,C.jsxs)(ui,{data:Io,initialSelection:{status:new Set([`Active`])},children:[(0,C.jsxs)(Oi,{showBar:ai,showFilters:si,showSelection:li,showSelector:fi,searchPlaceholder:`Search Equinor assets...`,children:[(0,C.jsx)(vi,{filterKey:`status`,title:`Status`,enableAll:mi}),(0,C.jsx)(vi,{filterKey:`discipline`,title:`Discipline`,enableAll:mi}),(0,C.jsx)(vi,{filterKey:`location`,title:`Location`})]}),(0,C.jsx)(Ro,{})]})});case`tabs`:return(0,C.jsx)(`div`,{style:{width:`100%`},children:(0,C.jsxs)(go,{variant:gi,scrollable:xi,displayLine:yi,panelHeight:Ei?`140px`:void 0,onChange:e=>K(`tabs:change`,e.detail),children:[(0,C.jsx)(uo,{tabKey:`overview`,title:`Overview`,children:(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,C.jsx)(Z,{variant:`h6`,children:`Asset Overview`}),(0,C.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Johan Sverdrup Phase 2 operations summary styled with EDS v2 Light & Dark semantic tokens. Use ArrowLeft, ArrowRight, Home, and End keys to navigate tabs.`})]})}),(0,C.jsx)(uo,{tabKey:`telemetry`,title:`Telemetry`,children:(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,C.jsx)(Z,{variant:`h6`,children:`Live Telemetry`}),(0,C.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`14 active sensors streaming at 99.98% uptime across North Sea clusters.`})]})}),(0,C.jsx)(uo,{tabKey:`audit`,title:`Audit Log`,disabled:P,children:(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,C.jsx)(Z,{variant:`h6`,children:`Audit Trail`}),(0,C.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Latest deployment verified with zero policy warnings.`})]})}),(0,C.jsx)(uo,{tabKey:`settings`,title:`Settings`,right:wi,children:(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[(0,C.jsx)(Z,{variant:`h6`,children:`Workspace Settings`}),(0,C.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Right-aligned tabs separate utility views from primary navigation tabs.`})]})})]})});case`stepper`:return(0,C.jsx)(`div`,{style:{width:`100%`},children:(0,C.jsxs)(io,{initialStepKey:`config`,forceOrder:F,hideNavButtons:I,verticalSteps:Pi,horizontalTitle:Fi,divider:Ri,onChange:(e,t)=>K(`stepper:change`,{stepKey:e,done:t.filter(e=>e.done).map(e=>e.key)}),children:[(0,C.jsx)(ao,{stepKey:`config`,title:`Configure`,description:`Target environment`,done:Bi,children:(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,C.jsx)(Z,{variant:`h6`,children:`Step 1: Configuration`}),(0,C.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Select target environment, region, and EDS v2 token profile before validation.`})]})}),(0,C.jsx)(ao,{stepKey:`validate`,title:`Validate`,description:`Automated checks`,children:(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,C.jsx)(Z,{variant:`h6`,children:`Step 2: Validation`}),(0,C.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Verify contract schemas, accessibility roles, and Light/Dark visual snapshots.`})]})}),(0,C.jsx)(ao,{stepKey:`release`,title:`Release`,description:`Publish package`,children:(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,C.jsx)(Z,{variant:`h6`,children:`Step 3: Release`}),(0,C.jsx)(Z,{variant:`body_long`,tone:`subtle`,children:`Approve the changeset and publish to the Equinor Fusion Portal CDN.`})]})})]})});case`table`:{let e=[{asset:`Johan Sverdrup`,region:`North Sea`,status:`Operational`,tone:`success`,output:755},{asset:`Troll A`,region:`North Sea`,status:`Operational`,tone:`success`,output:420},{asset:`Snorre B`,region:`Tampen`,status:`Maintenance`,tone:`warning`,output:185},{asset:`Dogger Bank A`,region:`UK Offshore`,status:`Commissioning`,tone:`info`,output:310},{asset:`Northern Lights`,region:`Øygarden`,status:`Operational`,tone:`success`,output:95},{asset:`Hywind Tampen`,region:`Tampen`,status:`Operational`,tone:`success`,output:88}].sort((e,t)=>{let n=ca===`ascending`?1:-1;return z===`output`?(e.output-t.output)*n:e[z].localeCompare(t[z])*n}),t=e=>R&&z===e?ca:`none`;return(0,C.jsx)(`div`,{style:{width:`100%`},children:(0,C.jsxs)(X,{dense:Ui,striped:Gi,stickyHeader:$i,bordered:ta,caption:ia?`North Sea & Low-Carbon Operational Assets`:``,style:$i?{maxHeight:`260px`}:void 0,onSort:e=>{let t=e.detail.column;B(t),da(e.detail.direction),K(`table:sort`,e.detail)},children:[(0,C.jsx)(X.Head,{children:(0,C.jsxs)(X.Row,{children:[(0,C.jsx)(X.HeaderCell,{sortable:R,column:`asset`,sortDirection:t(`asset`),children:`Asset`}),(0,C.jsx)(X.HeaderCell,{sortable:R,column:`region`,sortDirection:t(`region`),children:`Region`}),(0,C.jsx)(X.HeaderCell,{sortable:R,column:`status`,sortDirection:t(`status`),children:`Status`}),(0,C.jsx)(X.HeaderCell,{align:`right`,sortable:R,column:`output`,sortDirection:t(`output`),children:`Output (kboe/d)`})]})}),(0,C.jsx)(X.Body,{children:e.map(e=>(0,C.jsxs)(X.Row,{interactive:!0,selected:fa===e.asset,onClick:()=>{pa(e.asset),K(`table:row-select`,{asset:e.asset})},children:[(0,C.jsx)(X.Cell,{children:e.asset}),(0,C.jsx)(X.Cell,{children:e.region}),(0,C.jsx)(X.Cell,{children:(0,C.jsx)(oe,{tone:e.tone,size:`sm`,children:e.status})}),(0,C.jsx)(X.Cell,{align:`right`,numeric:!0,children:e.output.toLocaleString(`en-US`)})]},e.asset))})]})})}case`layout-page`:return(0,C.jsx)(`div`,{style:{height:`280px`,border:`1px solid var(--doc-border-default)`,borderRadius:`6px`,overflow:`hidden`},children:(0,C.jsxs)(qi,{sidebar:ma,children:[(0,C.jsxs)(`div`,{slot:`sidebar`,style:{width:`180px`,padding:`14px`,borderRight:`1px solid var(--doc-border-subtle)`,backgroundColor:`var(--doc-bg-subtle)`,fontSize:`0.84375rem`},children:[(0,C.jsx)(`strong`,{children:`Sidebar`}),(0,C.jsx)(`p`,{style:{margin:`8px 0 0`,color:`var(--doc-text-secondary)`},children:`Collapsible navigation column.`})]}),(0,C.jsx)(`div`,{slot:`content`,style:{height:`100%`},children:(0,C.jsxs)(aa,{children:[(0,C.jsxs)(oa,{slot:`header`,children:[(0,C.jsx)(`span`,{slot:`breadcrumbs`,style:{fontSize:`0.75rem`},children:`Johan Sverdrup / Phase 2`}),(0,C.jsx)(`strong`,{slot:`title`,children:`Asset Telemetry`})]}),(0,C.jsxs)(`div`,{slot:`main`,style:{padding:`16px`,fontSize:`0.875rem`},children:[`Scrollable main region inside `,(0,C.jsx)(`code`,{children:`<fwc-page>`}),`.`]}),(0,C.jsx)(`div`,{slot:`footer`,style:{padding:`8px 16px`,borderTop:`1px solid var(--doc-border-subtle)`,fontSize:`0.78125rem`,color:`var(--doc-text-muted)`},children:`Footer status bar`})]})})]})});case`split-panel`:return(0,C.jsx)(`div`,{style:{width:`100%`,height:`280px`,border:`1px solid var(--eds-color-border-neutral-subtle, var(--doc-border-subtle))`,borderRadius:`8px`,overflow:`hidden`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`},children:(0,C.jsxs)(Xa,{orientation:va,position:ba,snap:Sa?`25% 50% 75%`:void 0,disabled:Ta,onReposition:e=>{xa(e.detail.position),K(`reposition`,e.detail)},children:[(0,C.jsxs)(`div`,{slot:`start`,style:{padding:`16px`,height:`100%`,boxSizing:`border-box`,backgroundColor:`var(--eds-color-bg-neutral-canvas, var(--doc-bg-subtle))`,display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,C.jsxs)(`strong`,{style:{fontSize:`0.875rem`},children:[`Start pane (`,Math.round(ba),`%)`]}),(0,C.jsx)(`span`,{style:{fontSize:`0.8125rem`,color:`var(--doc-text-secondary)`},children:`Drag the divider handle or focus it and press Arrow keys, Shift+Arrow, Home, or End.`})]}),(0,C.jsxs)(`div`,{slot:`end`,style:{padding:`16px`,height:`100%`,boxSizing:`border-box`,backgroundColor:`var(--eds-color-bg-neutral-surface, var(--doc-bg-surface))`,display:`flex`,flexDirection:`column`,gap:`6px`},children:[(0,C.jsxs)(`strong`,{style:{fontSize:`0.875rem`},children:[`End pane (`,Math.round(100-ba),`%)`]}),(0,C.jsx)(`span`,{style:{fontSize:`0.8125rem`,color:`var(--doc-text-secondary)`},children:`Embedded iframes are shielded from stealing pointer events while dragging.`})]})]})});case`segmented-control`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:Aa?`stretch`:`center`,gap:`14px`,width:Aa?`100%`:`auto`,maxWidth:`420px`},children:[(0,C.jsxs)(Ca,{label:`View mode`,value:Da,size:U,fullWidth:Aa,disabled:Ma,onChange:e=>{Oa(e.detail.value),K(`change`,e.detail)},children:[(0,C.jsxs)(Ca.Item,{value:`list`,children:[(0,C.jsx)(Ot,{slot:`icon`,name:`list`}),`List`]}),(0,C.jsxs)(Ca.Item,{value:`grid`,children:[(0,C.jsx)(Ot,{slot:`icon`,name:`apps`}),`Grid`]}),(0,C.jsxs)(Ca.Item,{value:`table`,children:[(0,C.jsx)(Ot,{slot:`icon`,name:`table_chart`}),`Table`]})]}),(0,C.jsxs)(`span`,{style:{fontSize:`0.8125rem`,color:`var(--doc-text-secondary)`,textAlign:`center`},children:[`Active view: `,(0,C.jsx)(`strong`,{children:Da})]})]});case`slider`:return(0,C.jsx)(`div`,{style:{width:`100%`,maxWidth:`360px`},children:(0,C.jsx)(za,{label:`Overlay opacity`,min:Ia,max:Ba,step:Ha,value:Pa,showValue:Wa,unit:Ka,disabled:G,onInput:e=>{Fa(e.detail.value),K(`input`,e.detail)},onChange:e=>{Fa(e.detail.value),K(`change`,e.detail)}})});case`dates`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,fontSize:`0.9375rem`},children:[(0,C.jsxs)(`div`,{children:[(0,C.jsx)(`strong`,{children:`DateTime:`}),` `,(0,C.jsx)(Jr,{date:`2026-12-03T09:30:00Z`})]}),(0,C.jsxs)(`div`,{children:[(0,C.jsxs)(`strong`,{children:[`DateRange (`,_a,`):`]}),` `,(0,C.jsx)(Yr,{from:`2026-01-15`,to:`2026-12-03`,variant:_a})]})]});case`tooltip`:return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`center`,gap:`24px`,padding:`32px 16px`},children:[(0,C.jsx)(To,{content:j,placement:ar,enterDelay:sr,disabled:M,onToggle:e=>K(`tooltip:toggle`,e.detail),children:(0,C.jsx)(p,{variant:`outlined`,icon:`info_circle`,children:`Hover or focus me`})}),(0,C.jsx)(To,{title:`Keyboard shortcut: Cmd+K (uses title fallback without native OS tooltip)`,placement:`bottom`,enterDelay:0,disabled:M,onToggle:e=>K(`tooltip:toggle`,e.detail),children:(0,C.jsx)(ji,{icon:`settings`,label:`Settings`,rounded:!0})})]});case`empty-state`:return(0,C.jsx)(`div`,{style:{width:`100%`,maxWidth:`520px`,margin:`0 auto`},children:(0,C.jsxs)(ii,{heading:Bn,description:Hn,icon:Wn||void 0,variant:Kn,compact:qn,children:[(0,C.jsx)(p,{slot:`actions`,variant:`outlined`,onFusionClick:()=>K(`empty-state:reset`,{variant:Kn}),children:`Reset filters`}),(0,C.jsx)(p,{slot:`actions`,variant:`contained`,onFusionClick:()=>K(`empty-state:create`,{variant:Kn}),children:`Create asset`})]})});case`image-compare`:return(0,C.jsx)(`div`,{style:{width:`100%`,maxWidth:`640px`,margin:`0 auto`},children:(0,C.jsx)(Ii,{beforeSrc:Mo,afterSrc:No,beforeAlt:`Baseline EDS v1 telemetry panel`,afterAlt:`Updated EDS v2 dark telemetry panel`,beforeLabel:Xn,afterLabel:Qn,position:Jn,checkerboard:er,disabled:nr,onChange:e=>{let t=e.detail?.position;typeof t==`number`&&(Yn(t),K(`image-compare:change`,{position:t}))}})})}},oo=()=>{switch(e){case`button`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`btn-label`,children:`Label`}),(0,C.jsx)(`input`,{id:`btn-label`,className:`doc-knob__input`,value:Se,onChange:e=>Ce(e.target.value)})]}),(0,C.jsx)($,{label:`Variant`,value:g,options:[`contained`,`outlined`,`ghost`],onChange:e=>we(e)}),(0,C.jsx)($,{label:`Color`,value:Te,options:[`primary`,`secondary`,`danger`],onChange:Ee}),(0,C.jsx)($,{label:`Size`,value:De,options:[`sm`,`md`,`lg`],onChange:Oe}),(0,C.jsx)(Q,{label:`Dense`,checked:ke,onChange:Ae}),(0,C.jsx)(Q,{label:`Icon`,checked:Ne,onChange:Pe}),(0,C.jsx)(Q,{label:`Trailing icon`,checked:Fe,onChange:Ie}),(0,C.jsx)(Q,{label:`Disabled`,checked:je,onChange:Me})]});case`icon-button`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-color`,children:`Color`}),(0,C.jsx)(`select`,{id:`ib-color`,className:`doc-knob__select`,value:Le,onChange:e=>Re(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ib-size`,children:`Size`}),(0,C.jsx)(`select`,{id:`ib-size`,className:`doc-knob__select`,value:ze,onChange:e=>Be(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)(Q,{label:`Rounded`,checked:Ve,onChange:He}),(0,C.jsx)(Q,{label:`Toggle on`,checked:Ge,onChange:Ke}),(0,C.jsx)(Q,{label:`Disabled`,checked:Ue,onChange:We})]});case`selection-controls`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Checkbox checked`,checked:qe,onChange:Je}),(0,C.jsx)(Q,{label:`Indeterminate`,checked:Ye,onChange:Xe}),(0,C.jsx)(Q,{label:`Switch selected`,checked:Ze,onChange:Qe}),(0,C.jsx)(Q,{label:`Disabled`,checked:_,onChange:tt})]});case`text-inputs`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ti-label`,children:`Label`}),(0,C.jsx)(`input`,{id:`ti-label`,className:`doc-knob__input`,value:nt,onChange:e=>rt(e.target.value)})]}),(0,C.jsx)(Q,{label:`Outlined`,checked:at,onChange:ot}),(0,C.jsx)(Q,{label:`Error state`,checked:st,onChange:ct}),(0,C.jsx)(Q,{label:`Char counter`,checked:lt,onChange:ut}),(0,C.jsx)($,{label:`TextArea rows`,value:String(pt),options:[`2`,`3`,`5`],onChange:e=>mt(Number(e))})]});case`select`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Outlined`,checked:ht,onChange:gt}),(0,C.jsx)(Q,{label:`Disabled`,checked:_t,onChange:y}),(0,C.jsx)($,{label:`Dropdown icon`,value:vt,options:[`search`,`list`],onChange:yt})]});case`typography`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-text`,children:`Text`}),(0,C.jsx)(`input`,{id:`typo-text`,className:`doc-knob__input`,value:It,onChange:e=>Lt(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-variant`,children:`Variant`}),(0,C.jsx)(`select`,{id:`typo-variant`,className:`doc-knob__select`,value:xt,onChange:e=>{St(e.target.value)},children:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`ingress`,`body_short`,`body_long`,`caption`,`overline`,`meta`,`body_short_bold`,`body_short_italic`,`body_short_link`,`body_long_bold`,`body_long_italic`,`body_long_link`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`typo-tone`,children:`Tone / Color`}),(0,C.jsx)(`select`,{id:`typo-tone`,className:`doc-knob__select`,value:Ct,onChange:e=>{wt(e.target.value)},children:[`default`,`strong`,`subtle`,`primary`,`accent`,`danger`,`warning`,`success`,`disabled`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)(Q,{label:`Bold`,checked:Tt,onChange:Et}),(0,C.jsx)(Q,{label:`Italic`,checked:b,onChange:Nt}),(0,C.jsx)(Q,{label:`No wrap`,checked:x,onChange:Pt})]});case`banner`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-msg`,children:`Message`}),(0,C.jsx)(`input`,{id:`banner-msg`,className:`doc-knob__input`,value:Ut,onChange:e=>Wt(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`banner-tone`,children:`Tone`}),(0,C.jsx)(`select`,{id:`banner-tone`,className:`doc-knob__select`,value:Rt,onChange:e=>{Bt(e.target.value)},children:[`info`,`warning`,`danger`,`success`,`neutral`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)(Q,{label:`Dismissible`,checked:Vt,onChange:Ht})]});case`card`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-heading`,children:`Heading`}),(0,C.jsx)(`input`,{id:`card-heading`,className:`doc-knob__input`,value:en,onChange:e=>w(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-sub`,children:`Subheading`}),(0,C.jsx)(`input`,{id:`card-sub`,className:`doc-knob__input`,value:tn,onChange:e=>T(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`card-variant`,children:`Variant`}),(0,C.jsx)(`select`,{id:`card-variant`,className:`doc-knob__select`,value:Kt,onChange:e=>{qt(e.target.value)},children:[`default`,`info`,`warning`,`danger`,`success`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)($,{label:`Elevation`,value:Jt,options:[`none`,`raised`,`overlay`],onChange:Yt}),(0,C.jsx)($,{label:`Padding`,value:Xt,options:[`none`,`sm`,`md`,`lg`],onChange:Zt}),(0,C.jsx)(Q,{label:`Interactive`,checked:Qt,onChange:$t})]});case`badge-chip`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-txt`,children:`Badge text`}),(0,C.jsx)(`input`,{id:`bg-txt`,className:`doc-knob__input`,value:D,onChange:e=>cn(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`bg-tone`,children:`Badge tone`}),(0,C.jsx)(`select`,{id:`bg-tone`,className:`doc-knob__select`,value:nn,onChange:e=>rn(e.target.value),children:[`neutral`,`accent`,`info`,`success`,`warning`,`danger`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)($,{label:`Badge emphasis`,value:an,options:[`subtle`,`strong`],onChange:on}),(0,C.jsx)($,{label:`Chip variant`,value:pn,options:[`filled`,`outlined`],onChange:mn}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ch-col`,children:`Chip color`}),(0,C.jsx)(`select`,{id:`ch-col`,className:`doc-knob__select`,value:hn,onChange:e=>gn(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)($,{label:`Chip size`,value:_n,options:[`small`,`medium`,`large`],onChange:vn}),(0,C.jsx)(Q,{label:`Chip removable`,checked:O,onChange:yn})]});case`avatar`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-val`,children:`Initials`}),(0,C.jsx)(`input`,{id:`av-val`,className:`doc-knob__input`,value:bn,onChange:e=>xn(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`av-col`,children:`Color`}),(0,C.jsx)(`select`,{id:`av-col`,className:`doc-knob__select`,value:Sn,onChange:e=>Cn(e.target.value),children:[`primary`,`secondary`,`success`,`danger`,`warning`,`disabled`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)($,{label:`Size`,value:wn,options:[`x-small`,`small`,`medium`,`large`],onChange:Tn}),(0,C.jsx)(Q,{label:`Border ring`,checked:En,onChange:Dn}),(0,C.jsx)(Q,{label:`Corner badge`,checked:On,onChange:kn})]});case`progress`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-col`,children:`Color`}),(0,C.jsx)(`select`,{id:`pr-col`,className:`doc-knob__select`,value:An,onChange:e=>jn(e.target.value),children:[`primary`,`neutral`,`success`,`warning`,`danger`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pr-sz`,children:`Size`}),(0,C.jsx)(`select`,{id:`pr-sz`,className:`doc-knob__select`,value:Mn,onChange:e=>Nn(e.target.value),children:[`x-small`,`small`,`medium`,`large`,`x-large`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)(Q,{label:`Skeleton inactive`,checked:Pn,onChange:Fn})]});case`utilities`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)($,{label:`Orientation`,value:In,options:[`horizontal`,`vertical`],onChange:Ln}),(0,C.jsx)($,{label:`Spacing`,value:Rn,options:[`small`,`medium`,`large`],onChange:zn})]});case`list`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Activatable`,checked:fr,onChange:pr}),(0,C.jsx)(Q,{label:`Multi-select`,checked:ur,onChange:dr})]});case`overlays`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Popover open`,checked:mr,onChange:hr}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`pop-pl`,children:`Placement`}),(0,C.jsx)(`select`,{id:`pop-pl`,className:`doc-knob__select`,value:gr,onChange:e=>_r(e.target.value),children:[`top`,`bottom`,`bottom-start`,`left`,`right`].map(e=>(0,C.jsx)(`option`,{value:e,children:e},e))})]}),(0,C.jsx)(Q,{label:`Menu open`,checked:vr,onChange:yr})]});case`dialog`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Open`,checked:Sr,onChange:Cr}),(0,C.jsx)($,{label:`Size`,value:wr,options:[`sm`,`md`,`lg`,`full`],onChange:Tr}),(0,C.jsx)(Q,{label:`Dismissible (Escape/backdrop)`,checked:Er,onChange:Dr}),(0,C.jsx)(Q,{label:`Show close button`,checked:Or,onChange:kr})]});case`side-sheet`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Open`,checked:Ar,onChange:jr}),(0,C.jsx)(Q,{label:`Dismissible (Escape/scrim)`,checked:Mr,onChange:Nr}),(0,C.jsx)(Q,{label:`Modal scrim`,checked:Pr,onChange:Fr}),(0,C.jsx)(Q,{label:`Enable fullscreen`,checked:Ir,onChange:Lr}),(0,C.jsx)(Q,{label:`Animate`,checked:Rr,onChange:zr}),(0,C.jsx)($,{label:`Min width`,value:String(Br),options:[`360`,`480`,`640`],onChange:e=>Vr(Number(e))}),(0,C.jsx)($,{label:`Indicator`,value:Hr,options:[`#007079`,`#243746`,`#eb0000`],onChange:Ur})]});case`context-selector`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)($,{label:`Variant`,value:N,options:[`header`,`page`,`page-outlined`],onChange:qr}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ctx-placeholder`,children:`Placeholder`}),(0,C.jsx)(`input`,{id:`ctx-placeholder`,className:`doc-knob__input`,value:Xr,onChange:e=>Zr(e.target.value)})]}),(0,C.jsx)(Q,{label:`Disabled`,checked:Qr,onChange:$r})]});case`filter`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Show toolbar`,checked:ai,onChange:oi}),(0,C.jsx)(Q,{label:`Show facet panel`,checked:si,onChange:ci}),(0,C.jsx)(Q,{label:`Show selection chips`,checked:li,onChange:di}),(0,C.jsx)(Q,{label:`Facet selector popover`,checked:fi,onChange:pi}),(0,C.jsx)(Q,{label:`Enable "Select all"`,checked:mi,onChange:hi})]});case`tabs`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)($,{label:`Variant`,value:gi,options:[`default`,`fullWidth`,`minWidth`],onChange:_i}),(0,C.jsx)(Q,{label:`Display line`,checked:yi,onChange:bi}),(0,C.jsx)(Q,{label:`Scrollable`,checked:xi,onChange:Ci}),(0,C.jsx)(Q,{label:`Right-aligned tab`,checked:wi,onChange:Ti}),(0,C.jsx)(Q,{label:`Fixed panel height`,checked:Ei,onChange:Di}),(0,C.jsx)(Q,{label:`Disable 3rd tab`,checked:P,onChange:ki})]});case`stepper`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Force order`,checked:F,onChange:Ai}),(0,C.jsx)(Q,{label:`Vertical steps`,checked:Pi,onChange:L}),(0,C.jsx)(Q,{label:`Horizontal title`,checked:Fi,onChange:Li}),(0,C.jsx)(Q,{label:`Divider`,checked:Ri,onChange:zi}),(0,C.jsx)(Q,{label:`Hide nav buttons`,checked:I,onChange:Ni}),(0,C.jsx)(Q,{label:`Mark step 1 done`,checked:Bi,onChange:Vi})]});case`table`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Dense`,checked:Ui,onChange:Wi}),(0,C.jsx)(Q,{label:`Striped`,checked:Gi,onChange:Ki}),(0,C.jsx)(Q,{label:`Sticky header`,checked:$i,onChange:ea}),(0,C.jsx)(Q,{label:`Bordered`,checked:ta,onChange:na}),(0,C.jsx)(Q,{label:`Sortable`,checked:R,onChange:ra}),(0,C.jsx)(Q,{label:`Caption`,checked:ia,onChange:sa})]});case`layout-page`:return(0,C.jsx)(Q,{label:`Show sidebar`,checked:ma,onChange:ga});case`split-panel`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)($,{label:`Orientation`,value:va,options:[`horizontal`,`vertical`],onChange:ya}),(0,C.jsx)(Q,{label:`Snap (25/50/75%)`,checked:Sa,onChange:H}),(0,C.jsx)(Q,{label:`Disabled`,checked:Ta,onChange:Ea})]});case`segmented-control`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)($,{label:`Size`,value:U,options:[`sm`,`md`],onChange:ka}),(0,C.jsx)(Q,{label:`Full width`,checked:Aa,onChange:ja}),(0,C.jsx)(Q,{label:`Disabled`,checked:Ma,onChange:Na})]});case`slider`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(Q,{label:`Show value`,checked:Wa,onChange:Ga}),(0,C.jsx)($,{label:`Step`,value:String(Ha),options:[`1`,`5`,`10`],onChange:e=>Ua(Number(e))}),(0,C.jsx)(Q,{label:`Disabled`,checked:G,onChange:Ja})]});case`dates`:return(0,C.jsx)($,{label:`Range variant`,value:_a,options:[`datetime`,`distance`,`relative`],onChange:V});case`tooltip`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tt-content`,children:`Content`}),(0,C.jsx)(`input`,{id:`tt-content`,className:`doc-knob__input`,value:j,onChange:e=>ir(e.target.value)})]}),(0,C.jsx)($,{label:`Placement`,value:ar,options:[`top`,`bottom`,`left`,`right`],onChange:or}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tt-delay`,children:[`Enter delay (`,sr,` ms)`]}),(0,C.jsx)(`input`,{id:`tt-delay`,type:`range`,min:0,max:600,step:50,value:sr,onChange:e=>cr(Number(e.target.value))})]}),(0,C.jsx)(Q,{label:`Disabled`,checked:M,onChange:lr})]});case`empty-state`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-heading`,children:`Heading`}),(0,C.jsx)(`input`,{id:`es-heading`,className:`doc-knob__input`,value:Bn,onChange:e=>Vn(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-desc`,children:`Description`}),(0,C.jsx)(`input`,{id:`es-desc`,className:`doc-knob__input`,value:Hn,onChange:e=>Un(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`es-icon`,children:`Icon`}),(0,C.jsxs)(`select`,{id:`es-icon`,className:`doc-knob__select`,value:Wn,onChange:e=>Gn(e.target.value),children:[(0,C.jsx)(`option`,{value:`search`,children:`search`}),(0,C.jsx)(`option`,{value:`info_circle`,children:`info_circle`}),(0,C.jsx)(`option`,{value:`warning_outlined`,children:`warning_outlined`}),(0,C.jsx)(`option`,{value:`error_outlined`,children:`error_outlined`}),(0,C.jsx)(`option`,{value:``,children:`(variant default / none)`})]})]}),(0,C.jsx)($,{label:`Variant`,value:Kn,options:[`neutral`,`info`,`warning`,`danger`],onChange:k}),(0,C.jsx)(Q,{label:`Compact`,checked:qn,onChange:A})]});case`image-compare`:return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`ic-pos`,children:[`Position (`,Math.round(Jn),`%)`]}),(0,C.jsx)(`input`,{id:`ic-pos`,type:`range`,min:0,max:100,step:1,value:Jn,onChange:e=>Yn(Number(e.target.value))})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ic-before`,children:`Before label`}),(0,C.jsx)(`input`,{id:`ic-before`,className:`doc-knob__input`,value:Xn,onChange:e=>Zn(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`ic-after`,children:`After label`}),(0,C.jsx)(`input`,{id:`ic-after`,className:`doc-knob__input`,value:Qn,onChange:e=>$n(e.target.value)})]}),(0,C.jsx)(Q,{label:`Checkerboard`,checked:er,onChange:tr}),(0,C.jsx)(Q,{label:`Disabled`,checked:nr,onChange:rr})]})}},so=[`doc-stage__canvas`,t.tallStage?`doc-stage__canvas--tall`:``,t.stretchStage?`doc-stage__canvas--stretch`:``,n===`canvas`?`doc-stage__canvas--canvas`:``,n===`grid`?`doc-stage__canvas--grid`:``].filter(Boolean).join(` `);return(0,C.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,C.jsxs)(`div`,{className:`doc-workbench`,children:[(0,C.jsxs)(`div`,{className:`doc-workbench__top`,children:[(0,C.jsxs)(`div`,{className:`doc-stage`,children:[(0,C.jsxs)(`div`,{className:`doc-stage__toolbar`,children:[(0,C.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Stage background`,children:[`surface`,`canvas`,`grid`].map(e=>(0,C.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":n===e,onClick:()=>r(e),children:e},e))}),(0,C.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,C.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Local stage theme`,children:[`inherit`,`light`,`dark`].map(e=>(0,C.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":i===e,onClick:()=>a(e),children:e},e))}),(0,C.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:async()=>{await kt(window.location.href)&&(d(!0),setTimeout(()=>d(!1),1500))},title:`Copy shareable URL with current workbench state`,children:u?`Link copied ✓`:`Share`})]})]}),eo.length>0&&(0,C.jsxs)(`div`,{className:`doc-presets`,children:[(0,C.jsx)(`span`,{className:`doc-presets__label`,children:`Presets`}),eo.map(e=>(0,C.jsx)(`button`,{type:`button`,className:`doc-preset-chip`,"aria-pressed":c===e.id,onClick:()=>{Za(),l(e.id),e.apply()},children:e.label},e.id))]}),(0,C.jsx)(`div`,{className:so,"data-color-scheme":i===`inherit`?void 0:i,style:{...i===`dark`?{backgroundColor:`#12181d`,color:`#f2f7fa`}:i===`light`?{backgroundColor:`#ffffff`,color:`#1d1d1d`}:{},...J},children:ro()})]}),(0,C.jsxs)(`div`,{className:`doc-inspector`,children:[(0,C.jsxs)(`div`,{className:`doc-inspector__head`,children:[(0,C.jsxs)(`div`,{className:`doc-segmented`,role:`tablist`,"aria-label":`Inspector tabs`,children:[(0,C.jsx)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`props`,onClick:()=>s(`props`),children:`Props`}),(0,C.jsxs)(`button`,{type:`button`,role:`tab`,className:`doc-segmented__btn`,"aria-selected":o===`tokens`,onClick:()=>s(`tokens`),children:[`CSS Tokens`,Y?` •`:``]})]}),(0,C.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:o===`tokens`?Ya:Qa,title:`Reset`,children:`Reset`})]}),(0,C.jsx)(`div`,{className:`doc-inspector__body`,children:o===`props`?oo():(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsxs)(`label`,{className:`doc-knob__label`,htmlFor:`tok-accent`,style:{flexDirection:`column`,alignItems:`flex-start`,gap:`3px`},children:[(0,C.jsx)(`span`,{children:`Accent emphasis`}),(0,C.jsx)(`code`,{style:{fontSize:`0.68rem`,color:`var(--doc-text-muted)`},children:`--eds-color-bg-accent-fill-emphasis-default`})]}),(0,C.jsxs)(`select`,{id:`tok-accent`,className:`doc-knob__select`,value:ce,onChange:e=>le(e.target.value),children:[(0,C.jsx)(`option`,{value:``,children:`EDS Default (#206f77)`}),(0,C.jsx)(`option`,{value:`#243746`,children:`Equinor Slate (#243746)`}),(0,C.jsx)(`option`,{value:`#0084c4`,children:`Info Blue (#0084c4)`}),(0,C.jsx)(`option`,{value:`#207720`,children:`Success Green (#207720)`}),(0,C.jsx)(`option`,{value:`#bc002a`,children:`Danger Crimson (#bc002a)`})]})]}),(0,C.jsx)($,{label:`Border radius (--eds-spacing-border-radius-rounded)`,value:ue||`4px`,options:[`0px`,`4px`,`12px`,`9999px`],onChange:e=>de(e===`4px`?``:e)}),e===`progress`&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-star`,children:(0,C.jsx)(`span`,{children:`--fwc-star-progress-color`})}),(0,C.jsx)(`input`,{id:`tok-star`,type:`color`,className:`doc-knob__input`,value:fe||`#ff1243`,onChange:e=>pe(e.target.value)})]}),(0,C.jsxs)(`div`,{className:`doc-knob`,children:[(0,C.jsx)(`label`,{className:`doc-knob__label`,htmlFor:`tok-skel`,children:(0,C.jsx)(`span`,{children:`--fwc-skeleton-fill-color`})}),(0,C.jsx)(`input`,{id:`tok-skel`,type:`color`,className:`doc-knob__input`,value:me||`#eaeaea`,onChange:e=>he(e.target.value)})]})]}),e===`avatar`&&(0,C.jsx)($,{label:`--fwc-avatar-size`,value:ge||`3.5rem`,options:[`2rem`,`3.5rem`,`5rem`],onChange:e=>_e(e===`3.5rem`?``:e)}),e===`selection-controls`&&(0,C.jsx)($,{label:`--fwc-checkbox-size`,value:ve||`18px`,options:[`14px`,`18px`,`26px`],onChange:e=>ye(e===`18px`?``:e)}),e===`badge-chip`&&(0,C.jsx)($,{label:`--fwc-chip-size`,value:be||`1.75rem`,options:[`1.25rem`,`1.75rem`,`2.5rem`],onChange:e=>xe(e===`1.75rem`?``:e)}),(0,C.jsx)(`p`,{style:{margin:0,fontSize:`0.75rem`,color:`var(--doc-text-muted)`},children:`Overrides cascade directly into Shadow DOM via CSS custom properties.`})]})})]})]}),(0,C.jsx)(jt,{tabs:no})]}),(0,C.jsx)(Mt,{events:f,onClear:()=>se([])}),(0,C.jsx)(`div`,{id:`api`,children:(0,C.jsx)(At,{api:t.api})})]})}export{zo as ComponentWorkbench};