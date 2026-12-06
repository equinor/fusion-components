import{Ap as e,Lp as t,Np as n,Op as r,kp as i,r as a}from"./fusion-icon.CHFsTmc7.js";import{o}from"./unsafe-html.mffBDy01.js";import{r as s}from"./fusion-formfield.CRLPF1Ru.js";import{T as c,k as l}from"./fusion-textinput.qtQ9L33P.js";var u=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},d=`fwc-badge`,f=new Set([`x-small`,`small`,`medium`,`large`]),p=class extends i{constructor(){super(...arguments),this.tone=`neutral`,this.emphasis=`subtle`,this.size=`md`,this.circular=!1,this.clickable=!1,this.disabled=!1}static{this.styles=t`
    /* ── Semantic pill mode (default when using tone/emphasis/sm/md) ── */
    :host {
      display: inline-flex;
      vertical-align: middle;
    }

    span[data-mode='pill'] {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-3xs, 4px);
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      border: 1px solid transparent;
      font-family: inherit;
      font-weight: 500;
      line-height: 1.2;
      white-space: nowrap;
    }

    span[data-mode='pill'][data-size='sm'] {
      padding-block: var(--eds-spacing-vertical-4xs, 2px);
      padding-inline: var(--eds-spacing-horizontal-xs, 8px);
      font-size: 0.75rem;
    }

    span[data-mode='pill'][data-size='md'] {
      padding-block: var(--eds-spacing-vertical-3xs, 4px);
      padding-inline: var(--eds-spacing-horizontal-sm, 10px);
      font-size: 0.8125rem;
    }

    span[data-mode='pill'][data-tone='neutral'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-neutral-medium, #bebebe);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    span[data-mode='pill'][data-tone='accent'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-accent-fill-muted-default, #deedee);
      border-color: var(--eds-color-border-accent-medium, #7cbac1);
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    span[data-mode='pill'][data-tone='info'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-info-fill-muted-default, #d5eaf4);
      border-color: var(--eds-color-border-info-medium, #0084c4);
      color: var(--eds-color-text-info-subtle, #004f75);
    }

    span[data-mode='pill'][data-tone='success'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-success-fill-muted-default, #e6faec);
      border-color: var(--eds-color-border-success-medium, #4bb748);
      color: var(--eds-color-text-success-subtle, #206b2e);
    }

    span[data-mode='pill'][data-tone='warning'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-warning-fill-muted-default, #ffe7d6);
      border-color: var(--eds-color-border-warning-medium, #ff9200);
      color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    span[data-mode='pill'][data-tone='danger'][data-emphasis='subtle'] {
      background-color: var(--eds-color-bg-danger-fill-muted-default, #ffc1c1);
      border-color: var(--eds-color-border-danger-medium, #eb0000);
      color: var(--eds-color-text-danger-subtle, #a50827);
    }

    span[data-mode='pill'][data-tone='neutral'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
      color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='accent'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='info'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
      color: var(--eds-color-text-info-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='success'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
      color: var(--eds-color-text-success-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='warning'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-warning-fill-emphasis-default, #ff9200);
      color: var(--eds-color-text-warning-strong-on-emphasis, #ffffff);
    }

    span[data-mode='pill'][data-tone='danger'][data-emphasis='strong'] {
      background-color: var(--eds-color-bg-danger-fill-emphasis-default, #eb0000);
      color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
    }

    /* ── Upstream circular badge mode (fwc-badge) ── */
    :host([data-mode='circular']) {
      --fwc-badge-background: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      --fwc-badge-ink-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
      --fwc-badge-color: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
      --fwc-badge-size: 1.5rem;
      --fwc-badge-font-size: 0.75rem;
      --fwc-badge-icon-size: 0.685rem;
      position: absolute;
      display: contents;
      z-index: 1;
      font-size: 1.5rem;
    }

    :host([data-mode='circular'][color='primary']) {
      --fwc-badge-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }
    :host([data-mode='circular'][color='secondary']) {
      --fwc-badge-color: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
    }
    :host([data-mode='circular'][color='success']) {
      --fwc-badge-color: var(--eds-color-bg-success-fill-emphasis-default, #4bb748);
    }
    :host([data-mode='circular'][color='danger']) {
      --fwc-badge-color: var(--eds-color-bg-danger-fill-emphasis-default, #eb0000);
    }
    :host([data-mode='circular'][color='warning']) {
      --fwc-badge-color: var(--eds-color-bg-warning-fill-emphasis-default, #ff9200);
    }
    :host([data-mode='circular'][color='disabled']),
    :host([data-mode='circular'][disabled]) {
      --fwc-badge-color: var(--eds-color-text-disabled, #bebebe);
    }

    :host([data-mode='circular'][size='x-small']) {
      font-size: 0.375rem;
    }
    :host([data-mode='circular'][size='small']) {
      font-size: 1rem;
    }
    :host([data-mode='circular'][size='medium']),
    :host([data-mode='circular'][size='md']) {
      font-size: 1.5rem;
    }
    :host([data-mode='circular'][size='large']) {
      font-size: 2rem;
    }

    #container[data-mode='circular'] {
      border-radius: 50%;
      box-sizing: border-box;
      width: 1em;
      height: 1em;
      background-color: var(--fwc-badge-color);
      display: inline-flex;
      align-items: center;
      align-content: center;
      justify-content: center;
      overflow: hidden;
      color: var(--fwc-badge-ink-color);
      font-family: inherit;
      font-weight: 500;
      line-height: 1;
      offset-path: border-box;
      offset-anchor: center;
      offset-distance: 25%;
    }

    :host([data-mode='circular'][position='top-left']) #container {
      offset-distance: 0%;
      transform: none;
    }
    :host([data-mode='circular'][position='top-right']) #container {
      offset-distance: 25%;
      transform: none;
    }
    :host([data-mode='circular'][position='bottom-left']) #container {
      offset-distance: 75%;
      transform: rotate(180deg);
    }
    :host([data-mode='circular'][position='bottom-right']) #container {
      offset-distance: 50%;
      transform: rotate(-90deg);
    }

    :host([data-mode='circular'][circular]) #container,
    :host([data-mode='circular'][position='top-right'][circular]) #container {
      offset-distance: 12.5%;
      transform: rotate(-45deg);
    }
    :host([data-mode='circular'][position='top-left'][circular]) #container {
      offset-distance: 87.5%;
      transform: rotate(45deg);
    }
    :host([data-mode='circular'][position='bottom-left'][circular]) #container {
      offset-distance: 62.5%;
      transform: rotate(135deg);
    }
    :host([data-mode='circular'][position='bottom-right'][circular]) #container {
      offset-distance: 37.5%;
      transform: rotate(-135deg);
    }

    :host([data-mode='circular']) ::slotted(*) {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 0.7em;
      color: inherit;
    }

    :host([data-mode='circular']) ::slotted(fwc-icon),
    :host([data-mode='circular']) ::slotted(svg) {
      font-size: 0.45em;
      --fusion-icon-size: 1.5em;
    }

    :host([data-mode='circular']) slot[name='icon'] {
      font-size: 0.5em;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    :host([data-mode='circular']) slot[name='icon'] fwc-icon {
      --fusion-icon-size: 1.35em;
    }

    :host([data-mode='circular']) slot[name='value'] {
      display: inline-flex;
      font-size: 0.7em;
    }

    :host([clickable]:not([disabled]):hover) {
      cursor: pointer;
    }
  `}get isCircularMode(){return this.circular||this.color!==void 0||this.position!==void 0||this.value!==void 0||this.icon!==void 0||this.disabled||f.has(this.size)||this.getAttribute(`slot`)===`badge`}willUpdate(e){super.willUpdate(e),e.has(`disabled`)&&this.disabled&&(this.clickable=!1,this.color=`disabled`),this.icon&&a();let t=this.isCircularMode?`circular`:`pill`;this.getAttribute(`data-mode`)!==t&&this.setAttribute(`data-mode`,t)}renderCircularContent(){return this.size===`x-small`?n``:this.value?n`<slot name="value">${this.value}</slot>`:this.icon?n`<slot name="icon"><fwc-icon name=${l(this.icon)}></fwc-icon></slot>`:n`<slot></slot>`}render(){return(this.isCircularMode?`circular`:`pill`)==`circular`?n`
        <span
          id="container"
          part="badge"
          data-mode="circular"
          data-tone=${this.tone}
          data-emphasis=${this.emphasis}
          data-size=${this.size}
        >
          ${this.renderCircularContent()}
        </span>
      `:n`
      <span
        id="container"
        part="badge"
        data-mode="pill"
        data-tone=${this.tone}
        data-emphasis=${this.emphasis}
        data-size=${this.size}
      >
        <slot></slot>
      </span>
    `}};u([r({type:String,reflect:!0})],p.prototype,`tone`,void 0),u([r({type:String,reflect:!0})],p.prototype,`emphasis`,void 0),u([r({type:String,reflect:!0})],p.prototype,`size`,void 0),u([r({type:String,reflect:!0})],p.prototype,`color`,void 0),u([r({type:String,reflect:!0})],p.prototype,`position`,void 0),u([r({type:String})],p.prototype,`value`,void 0),u([r({type:String,reflect:!0})],p.prototype,`icon`,void 0),u([r({type:Boolean,reflect:!0})],p.prototype,`circular`,void 0),u([r({type:Boolean,reflect:!0})],p.prototype,`clickable`,void 0),u([r({type:Boolean,reflect:!0})],p.prototype,`disabled`,void 0);function m(){typeof customElements<`u`&&!customElements.get(`fwc-badge`)&&customElements.define(d,p)}m();var h=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},g=`fwc-button`,_=class extends i{constructor(){super(...arguments),this.variant=`contained`,this.size=`md`,this.dense=!1,this.disabled=!1,this.fullwidth=!1,this.expandContent=!1,this.trailingIcon=!1,this.type=`button`}static{this.styles=t`
    :host {
      display: inline-flex;
      vertical-align: middle;
      --_btn-bg: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-emphasis-active, #003b40);
      --_btn-color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      --_btn-border: transparent;
      --_btn-height: 2.25rem;
      --_btn-padding-x: var(--eds-spacing-horizontal-md, 1rem);
      --_btn-font-size: 0.875rem;
      --_btn-icon-size: 1.125rem;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    :host([fullwidth]),
    :host([expand-content]),
    :host([expandcontent]) {
      display: flex;
      width: 100%;
    }

    /* Color tokens for contained buttons */
    :host([data-effective-color='secondary']) {
      --_btn-bg: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-emphasis-hover, #182530);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-emphasis-active, #0f1820);
      --_btn-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    :host([data-effective-color='danger']) {
      --_btn-bg: var(--eds-color-bg-danger-fill-emphasis-default, #eb0000);
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-emphasis-hover, #b30d2f);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-emphasis-active, #8c0a24);
      --_btn-color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
    }

    /* Outlined variant (EDS v2 step-9 emphasis ink + step-8 strong border) */
    :host([data-effective-variant='outlined']) {
      --_btn-bg: transparent;
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
      --_btn-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_btn-border: var(--eds-color-border-accent-strong, #21767e);
    }

    :host([data-effective-variant='outlined'][data-effective-color='secondary']) {
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #dcdcdc);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-muted-active, #bebebe);
      --_btn-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --_btn-border: var(--eds-color-border-neutral-strong, #696969);
    }

    :host([data-effective-variant='outlined'][data-effective-color='danger']) {
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffc1c1);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffa3a3);
      --_btn-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --_btn-border: var(--eds-color-border-danger-strong, #c6002d);
    }

    /* Ghost variant (EDS v2 step-9 emphasis ink, transparent bg/border) */
    :host([data-effective-variant='ghost']) {
      --_btn-bg: transparent;
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
      --_btn-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_btn-border: transparent;
    }

    :host([data-effective-variant='ghost'][data-effective-color='secondary']) {
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #dcdcdc);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-muted-active, #bebebe);
      --_btn-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    :host([data-effective-variant='ghost'][data-effective-color='danger']) {
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffc1c1);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffa3a3);
      --_btn-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    /* Sizes & dense */
    :host([size='sm']) {
      --_btn-height: 1.875rem;
      --_btn-padding-x: var(--eds-spacing-horizontal-sm, 0.75rem);
      --_btn-font-size: 0.8125rem;
    }

    :host([size='lg']) {
      --_btn-height: 2.75rem;
      --_btn-padding-x: var(--eds-spacing-horizontal-lg, 1.25rem);
      --_btn-font-size: 1rem;
    }

    :host([dense]) {
      --_btn-height: 1.5rem;
      --_btn-padding-x: 0.5rem;
      --_btn-font-size: 0.75rem;
      --_btn-icon-size: 1rem;
    }

    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      width: 100%;
      min-height: var(--_btn-height);
      height: var(--_btn-height);
      padding: 0 var(--_btn-padding-x);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      border: 1px solid var(--_btn-border);
      background-color: var(--_btn-bg);
      color: var(--_btn-color);
      font-family: inherit;
      font-size: var(--_btn-font-size);
      font-weight: 500;
      line-height: 1.2;
      box-sizing: border-box;
      cursor: pointer;
      transition:
        background-color 120ms ease,
        border-color 120ms ease,
        color 120ms ease;
    }

    :host([expand-content]) button,
    :host([expandcontent]) button {
      justify-content: space-between;
    }

    button:hover:not(:disabled) {
      background-color: var(--_btn-bg-hover);
    }

    button:active:not(:disabled) {
      background-color: var(--_btn-bg-active);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    button:disabled {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      border-color: transparent;
      color: var(--eds-color-text-disabled, #6f6f6f);
      cursor: not-allowed;
    }

    :host([data-effective-variant='outlined']) button:disabled {
      background-color: transparent;
      border-color: var(--eds-color-border-disabled, #dcdcdc);
    }

    :host([data-effective-variant='ghost']) button:disabled {
      background-color: transparent;
      border-color: transparent;
    }

    fwc-icon {
      width: var(--_btn-icon-size);
      height: var(--_btn-icon-size);
      flex-shrink: 0;
    }
  `}static get observedAttributes(){return[...super.observedAttributes,`expandcontent`,`trailingicon`]}attributeChangedCallback(e,t,n){e===`expandcontent`?this.expandContent=n!==null:e===`trailingicon`&&(this.trailingIcon=n!==null),super.attributeChangedCallback(e,t,n)}getEffectiveVariant(){return this.variant===`outlined`||this.variant===`ghost`||this.variant===`contained`?this.variant:`contained`}getEffectiveColor(){return this.color?this.color:this.variant===`secondary`||this.variant===`danger`||this.variant===`primary`?this.variant:`primary`}willUpdate(){this.dataset.effectiveVariant=this.getEffectiveVariant(),this.dataset.effectiveColor=this.getEffectiveColor()}handleClick(e){this.disabled?(e.preventDefault(),e.stopPropagation()):this.dispatchEvent(new CustomEvent(`fusion-click`,{detail:{variant:this.variant,color:this.getEffectiveColor(),originalEvent:e},bubbles:!0,composed:!0}))}render(){let t=this.getEffectiveVariant(),r=this.getEffectiveColor(),i=this.icon?n`<fwc-icon name=${this.icon}></fwc-icon>`:e;return n`
      <button
        part="button"
        type=${this.type}
        data-variant=${t}
        data-color=${r}
        data-size=${this.size}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        ${this.trailingIcon?e:i}
        <slot>${this.label??``}</slot>
        ${this.trailingIcon?i:e}
      </button>
    `}};h([r({type:String,reflect:!0})],_.prototype,`variant`,void 0),h([r({type:String,reflect:!0})],_.prototype,`color`,void 0),h([r({type:String,reflect:!0})],_.prototype,`size`,void 0),h([r({type:Boolean,reflect:!0})],_.prototype,`dense`,void 0),h([r({type:Boolean,reflect:!0})],_.prototype,`disabled`,void 0),h([r({type:Boolean,reflect:!0})],_.prototype,`fullwidth`,void 0),h([r({type:Boolean,reflect:!0,attribute:`expand-content`})],_.prototype,`expandContent`,void 0),h([r({type:String})],_.prototype,`icon`,void 0),h([r({type:Boolean,reflect:!0,attribute:`trailing-icon`})],_.prototype,`trailingIcon`,void 0),h([r({type:String})],_.prototype,`type`,void 0),h([r({type:String})],_.prototype,`label`,void 0);function v(){a(),typeof customElements<`u`&&!customElements.get(`fwc-button`)&&customElements.define(g,_)}var y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},b=`fwc-link-button`,x=class extends i{constructor(){super(...arguments),this.href=``,this.variant=`contained`,this.color=`primary`,this.dense=!1,this.disabled=!1,this.fullwidth=!1,this.expandContent=!1,this.trailingIcon=!1}static{this.styles=t`
    :host {
      display: inline-flex;
      --_btn-bg: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-emphasis-active, #003b40);
      --_btn-color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      --_btn-border: transparent;
      --_btn-height: 2.25rem;
      --_btn-padding-x: var(--eds-spacing-horizontal-md, 1rem);
      --_btn-font-size: 0.875rem;
    }

    :host([fullwidth]) {
      display: flex;
      width: 100%;
    }

    :host([color='secondary']) {
      --_btn-bg: var(--eds-color-bg-neutral-fill-emphasis-default, #243746);
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-emphasis-hover, #182530);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-emphasis-active, #0f1820);
      --_btn-color: var(--eds-color-text-neutral-strong-on-emphasis, #ffffff);
    }

    :host([color='danger']) {
      --_btn-bg: var(--eds-color-bg-danger-fill-emphasis-default, #eb0000);
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-emphasis-hover, #b30d2f);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-emphasis-active, #8c0a24);
      --_btn-color: var(--eds-color-text-danger-strong-on-emphasis, #ffffff);
    }

    :host([variant='outlined']) {
      --_btn-bg: transparent;
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
      --_btn-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_btn-border: var(--eds-color-border-accent-strong, #21767e);
    }

    :host([variant='outlined'][color='secondary']) {
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #e6eaed);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-muted-active, #d5dce0);
      --_btn-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
      --_btn-border: var(--eds-color-border-neutral-strong, #696969);
    }

    :host([variant='outlined'][color='danger']) {
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffebee);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffcdd2);
      --_btn-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
      --_btn-border: var(--eds-color-border-danger-strong, #c6002d);
    }

    :host([variant='ghost']) {
      --_btn-bg: transparent;
      --_btn-bg-hover: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --_btn-bg-active: var(--eds-color-bg-accent-fill-muted-active, #c3e0e2);
      --_btn-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      --_btn-border: transparent;
    }

    :host([variant='ghost'][color='secondary']) {
      --_btn-bg-hover: var(--eds-color-bg-neutral-fill-muted-hover, #e6eaed);
      --_btn-bg-active: var(--eds-color-bg-neutral-fill-muted-active, #d5dce0);
      --_btn-color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    :host([variant='ghost'][color='danger']) {
      --_btn-bg-hover: var(--eds-color-bg-danger-fill-muted-hover, #ffebee);
      --_btn-bg-active: var(--eds-color-bg-danger-fill-muted-active, #ffcdd2);
      --_btn-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    :host([dense]) {
      --_btn-height: 1.5rem;
      --_btn-padding-x: 0.5rem;
      --_btn-font-size: 0.75rem;
    }

    a {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      width: 100%;
      min-height: var(--_btn-height);
      height: var(--_btn-height);
      padding: 0 var(--_btn-padding-x);
      border: 1px solid var(--_btn-border);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      background-color: var(--_btn-bg);
      color: var(--_btn-color);
      font-family: inherit;
      font-size: var(--_btn-font-size);
      font-weight: 500;
      line-height: 1.2;
      text-decoration: none;
      cursor: pointer;
      box-sizing: border-box;
      transition: background-color 120ms ease, border-color 120ms ease;
    }

    :host([expand-content]) a,
    :host([expandcontent]) a {
      justify-content: space-between;
    }

    a:hover:not([aria-disabled='true']) {
      background-color: var(--_btn-bg-hover);
    }

    a:active:not([aria-disabled='true']) {
      background-color: var(--_btn-bg-active);
    }

    a:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: 2px;
    }

    a[aria-disabled='true'] {
      pointer-events: none;
      background-color: var(--eds-color-bg-disabled, #eaeaea);
      color: var(--eds-color-text-disabled, #6f6f6f);
      border-color: var(--eds-color-border-disabled, #bebebe);
    }

    :host([variant='outlined']) a[aria-disabled='true'] {
      background-color: transparent;
      border-color: var(--eds-color-border-disabled, #bebebe);
    }

    :host([variant='ghost']) a[aria-disabled='true'] {
      background-color: transparent;
      border-color: transparent;
    }

    fwc-icon {
      width: 1.125rem;
      height: 1.125rem;
      flex-shrink: 0;
    }
  `}static get observedAttributes(){return[...super.observedAttributes,`expandcontent`,`trailingicon`]}attributeChangedCallback(e,t,n){e===`expandcontent`?this.expandContent=n!==null:e===`trailingicon`&&(this.trailingIcon=n!==null),super.attributeChangedCallback(e,t,n)}render(){let t=this.icon?n`<fwc-icon name=${this.icon}></fwc-icon>`:e,r=this.rel??(this.target===`_blank`?`noopener noreferrer`:void 0);return n`
      <a
        part="link"
        href=${l(this.disabled?void 0:this.href||void 0)}
        target=${l(this.target)}
        rel=${l(r)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?-1:0}
      >
        ${this.trailingIcon?n`<slot name="icon"></slot>`:n`<slot name="icon">${t}</slot>`}
        <slot>${this.label??``}</slot>
        ${this.trailingIcon?n`<slot name="trailingIcon">${t}</slot>`:n`<slot name="trailingIcon"></slot>`}
      </a>
    `}};y([r({type:String})],x.prototype,`href`,void 0),y([r({type:String})],x.prototype,`target`,void 0),y([r({type:String})],x.prototype,`rel`,void 0),y([r({type:String})],x.prototype,`label`,void 0),y([r({type:String,reflect:!0})],x.prototype,`variant`,void 0),y([r({type:String,reflect:!0})],x.prototype,`color`,void 0),y([r({type:Boolean,reflect:!0})],x.prototype,`dense`,void 0),y([r({type:Boolean,reflect:!0})],x.prototype,`disabled`,void 0),y([r({type:Boolean,reflect:!0})],x.prototype,`fullwidth`,void 0),y([r({type:Boolean,reflect:!0,attribute:`expand-content`})],x.prototype,`expandContent`,void 0),y([r({type:String})],x.prototype,`icon`,void 0),y([r({type:Boolean,attribute:`trailing-icon`})],x.prototype,`trailingIcon`,void 0);function S(){a(),typeof customElements<`u`&&!customElements.get(`fwc-link-button`)&&customElements.define(b,x)}v(),S(),c(),s();var C=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},w=`fwc-switch`,T=class extends i{constructor(){super(...arguments),this.selected=!1,this.disabled=!1,this.name=``,this.value=`on`}static{this.styles=t`
    :host {
      display: inline-flex;
      align-items: center;
      vertical-align: middle;
    }

    :host([disabled]) {
      pointer-events: none;
    }

    button {
      position: relative;
      display: inline-flex;
      align-items: center;
      width: 38px;
      height: 14px;
      padding: 0;
      margin: 5px 4px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      border: 0;
      background-color: var(--eds-color-bg-neutral-fill-muted-default, #c8c8c8);
      cursor: pointer;
      box-sizing: border-box;
      transition: background-color 140ms ease;
    }

    button:hover:not(:disabled) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #b5b5b5);
    }

    button[aria-checked='true'] {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #a8d2d5);
    }

    button[aria-checked='true']:hover:not(:disabled) {
      background-color: var(--eds-color-bg-accent-fill-muted-active, #8fc4c8);
    }

    button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #206f77);
      outline-offset: 4px;
    }

    button:disabled {
      cursor: not-allowed;
      background-color: var(--eds-color-bg-disabled, #e1e1e1);
    }

    .thumb {
      position: absolute;
      left: -2px;
      top: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-subtle, #6f6f6f);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
      transform: translate(0, -50%);
      transition:
        transform 140ms ease,
        background-color 140ms ease,
        color 140ms ease;
    }

    button[aria-checked='true'] .thumb {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      color: var(--eds-color-text-accent-strong-on-emphasis, #ffffff);
      transform: translate(22px, -50%);
    }

    button:disabled .thumb {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--eds-color-text-disabled, #aeaeae);
    }

    .thumb svg {
      width: 12px;
      height: 12px;
      fill: currentColor;
      display: block;
    }
  `}get checked(){return this.selected}set checked(e){this.selected=!!e}focus(e){this.buttonEl?.focus(e)}handleToggle(){this.disabled||(this.selected=!this.selected,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-change`,{detail:{selected:this.selected,value:this.value},bubbles:!0,composed:!0})))}render(){return n`
      <button
        part="track"
        type="button"
        role="switch"
        aria-checked=${String(this.selected)}
        aria-label=${this.label??e}
        ?disabled=${this.disabled}
        @click=${this.handleToggle}
      >
        <span class="thumb" part="thumb" aria-hidden="true">
          ${this.selected?n`<svg viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>`:n`<svg viewBox="0 0 24 24"><path d="M19 13H5v-2h14v2z" /></svg>`}
        </span>
      </button>
    `}};C([r({type:Boolean,reflect:!0})],T.prototype,`selected`,void 0),C([r({type:Boolean,reflect:!0})],T.prototype,`disabled`,void 0),C([r({type:String,reflect:!0})],T.prototype,`name`,void 0),C([r({type:String})],T.prototype,`value`,void 0),C([r({type:String})],T.prototype,`label`,void 0),C([o(`button`)],T.prototype,`buttonEl`,void 0);function E(){typeof customElements<`u`&&!customElements.get(`fwc-switch`)&&customElements.define(w,T)}E();export{g as a,p as c,x as i,T as n,_ as o,b as r,d as s,w as t};