import{Ap as e,Lp as t,Np as n,Op as r,kp as i}from"./fusion-icon.CHFsTmc7.js";import{s as a}from"./unsafe-html.mffBDy01.js";function o(e){return(t,n)=>{let{slot:r,selector:i}=e??{},o=`slot`+(r?`[name=${r}]`:`:not([name])`);return a(t,n,{get(){let t=(this.renderRoot?.querySelector(o))?.assignedElements(e)??[];return i===void 0?t:t.filter(e=>e.matches(i))}})}}var s=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},c=`fwc-formfield`,l=class extends i{constructor(){super(...arguments),this.label=``,this.alignEnd=!1,this.spaceBetween=!1,this.nowrap=!1}static{this.styles=t`
    :host {
      display: inline-flex;
      align-items: center;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong);
    }

    .root {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs);
      width: 100%;
      min-width: 0;
    }

    :host([align-end]),
    :host([alignend]) {
      display: flex;
      width: 100%;
    }

    :host([align-end]) .root,
    :host([alignend]) .root {
      flex-direction: row-reverse;
      justify-content: flex-start;
    }

    :host([space-between]),
    :host([spacebetween]) {
      display: flex;
      width: 100%;
    }

    :host([space-between]) .root,
    :host([spacebetween]) .root {
      justify-content: space-between;
    }

    .label {
      font-size: 0.875rem;
      line-height: 1.4;
      cursor: pointer;
      user-select: none;
    }

    :host([nowrap]) {
      max-width: 100%;
      overflow: hidden;
    }

    :host([nowrap]) .label {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      min-width: 0;
    }
  `}static get observedAttributes(){return[...super.observedAttributes,`alignend`,`spacebetween`]}attributeChangedCallback(e,t,n){e===`alignend`?this.alignEnd=n!==null:e===`spacebetween`&&(this.spaceBetween=n!==null),super.attributeChangedCallback(e,t,n)}handleLabelClick(){let e=this.slottedControls[0];if(!e)return;let t=e.shadowRoot?.querySelector(`input, button, textarea, select`)??e;t.focus(),t.click()}render(){return n`
      <div class="root" part="root">
        <slot></slot>
        ${this.label?n`
                <span class="label" part="label" @click=${this.handleLabelClick}>
                  ${this.label}
                </span>
              `:e}
      </div>
    `}};s([r({type:String})],l.prototype,`label`,void 0),s([r({type:Boolean,attribute:`align-end`,reflect:!0})],l.prototype,`alignEnd`,void 0),s([r({type:Boolean,attribute:`space-between`,reflect:!0})],l.prototype,`spaceBetween`,void 0),s([r({type:Boolean,reflect:!0})],l.prototype,`nowrap`,void 0),s([o({flatten:!0})],l.prototype,`slottedControls`,void 0);function u(){typeof customElements<`u`&&!customElements.get(`fwc-formfield`)&&customElements.define(c,l)}export{l as n,u as r,c as t};