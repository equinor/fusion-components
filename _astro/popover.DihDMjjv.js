import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{a as t,c as n,l as r,o as i,s as a}from"./fusion-textinput.jqmlLrZi.js";import{o}from"./unsafe-html.mffBDy01.js";import{Lp as s,Np as c,Op as l,kp as u}from"./fusion-icon.CHFsTmc7.js";import{t as d}from"./create-component.WATJux6N.js";import{t as f}from"./react.CV8pkG9t.js";var p=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},m=`fwc-popover`,h=class extends u{constructor(){super(...arguments),this.placement=`bottom`,this.disabled=!1,this.show=!1,this.flip=!0,this.offset=[0,8],this.triggers=[`click`],this.handleDocumentPointerDown=e=>{this.show&&(e.composedPath().includes(this)||this.setVisible(!1))}}static{this.styles=s`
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
  `}disconnectedCallback(){super.disconnectedCallback(),this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown)}updated(e){(e.has(`show`)||e.has(`disabled`)||e.has(`placement`)||e.has(`flip`)||e.has(`offset`))&&(this.show&&!this.disabled?(this.startPositioning(),document.addEventListener(`pointerdown`,this.handleDocumentPointerDown)):(this.stopPositioning(),document.removeEventListener(`pointerdown`,this.handleDocumentPointerDown)))}startPositioning(){if(this.stopPositioning(),!this.anchorEl||!this.popoverEl)return;let e=this.anchorEl,o=this.popoverEl,s=()=>{let[t,s]=this.offset??[0,8],c=[n({mainAxis:s,crossAxis:t}),...this.flip?[a()]:[],r({padding:8})];i(e,o,{placement:this.placement,strategy:`fixed`,middleware:c}).then(({x:e,y:t})=>{o.style.left=`${e}px`,o.style.top=`${t}px`})};this.cleanupAutoUpdate=t(e,o,s),s()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}setVisible(e){this.disabled||this.show===e||(this.show=e,this.dispatchEvent(new CustomEvent(`toggle`,{detail:{show:this.show},bubbles:!0,composed:!0})))}handleClick(){this.triggers.includes(`click`)&&this.setVisible(!this.show)}handleMouseEnter(){this.triggers.includes(`hover`)&&this.setVisible(!0)}handleMouseLeave(){this.triggers.includes(`hover`)&&this.setVisible(!1)}render(){let e=this.show&&!this.disabled;return c`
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
    `}};p([l({type:String,reflect:!0})],h.prototype,`placement`,void 0),p([l({type:Boolean,reflect:!0})],h.prototype,`disabled`,void 0),p([l({type:Boolean,reflect:!0})],h.prototype,`show`,void 0),p([l({type:Boolean,reflect:!0})],h.prototype,`flip`,void 0),p([l({attribute:!1})],h.prototype,`offset`,void 0),p([l({attribute:!1})],h.prototype,`triggers`,void 0),p([o(`.anchor`)],h.prototype,`anchorEl`,void 0),p([o(`.popover`)],h.prototype,`popoverEl`,void 0);function g(){typeof customElements<`u`&&!customElements.get(`fwc-popover`)&&customElements.define(m,h)}g();var _=e(f(),1),v=d({tagName:m,elementClass:h,react:_,events:{onOpen:`open`,onClose:`close`}});export{v as t};