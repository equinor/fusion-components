import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Fp as n,Lp as r,Np as i,Op as a,kp as o}from"./fusion-icon.CHFsTmc7.js";import{o as s}from"./unsafe-html.mffBDy01.js";import{n as c,t as l}from"./fusion-formfield.CRLPF1Ru.js";import{C as u,S as d}from"./fusion-textinput.jqmlLrZi.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./formfield.DHnKUsYV.js";import{t as v}from"./create-component.WATJux6N.js";import{t as y}from"./react.CV8pkG9t.js";import{i as b,n as x,r as S}from"./element.css.DqO072zh.js";import{n as C,r as w,t as T}from"./fusion-chip.CH-D38lC.js";var E=e(y(),1),D=v({tagName:f,elementClass:h,react:E}),O=v({tagName:g,elementClass:p,react:E,events:{onFusionClick:`fusion-click`}}),k=v({tagName:_,elementClass:m,react:E}),A=v({tagName:d,elementClass:u,react:E,events:{onFusionChange:`fusion-change`}});w();var j=v({tagName:T,elementClass:C,react:E,events:{onRemove:`remove`,onFusionRemove:`fusion-remove`}}),M=v({tagName:l,elementClass:c,react:E}),N=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},P=`fwc-circular-progress`,F=2*Math.PI*18,I=class extends o{constructor(){super(...arguments),this.size=`medium`,this.color=`primary`,this.label=`Loading`}static{this.styles=r`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
    }

    svg {
      display: block;
    }

    svg[data-size='x-small'] {
      width: 16px;
      height: 16px;
    }

    svg[data-size='small'] {
      width: 24px;
      height: 24px;
    }

    svg[data-size='medium'] {
      width: 36px;
      height: 36px;
    }

    svg[data-size='large'] {
      width: 48px;
      height: 48px;
    }

    svg[data-size='x-large'] {
      width: 64px;
      height: 64px;
    }

    svg[data-color='primary'] {
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
    }

    svg[data-color='neutral'] {
      color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    svg[data-color='success'] {
      color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    svg[data-color='warning'] {
      color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    svg[data-color='danger'] {
      color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    .track {
      stroke: var(--eds-color-border-neutral-subtle);
      fill: none;
    }

    .indicator {
      stroke: currentColor;
      fill: none;
      stroke-linecap: round;
      transform-origin: center;
      transform: rotate(-90deg);
      transition: stroke-dashoffset 150ms ease;
    }

    svg[data-indeterminate='true'] {
      animation: fusion-circular-spin 1.1s linear infinite;
    }

    svg[data-indeterminate='true'] .indicator {
      stroke-dasharray: 80 113;
      stroke-dashoffset: 0;
    }

    @keyframes fusion-circular-spin {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      svg[data-indeterminate='true'] {
        animation-duration: 2.5s;
      }
    }
  `}render(){let e=typeof this.value==`number`&&!Number.isNaN(this.value),r=e?Math.min(100,Math.max(0,this.value)):void 0,a=r===void 0?void 0:F*(1-r/100);return i`
      <svg
        part="svg"
        role="progressbar"
        aria-label=${this.label}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${r??t}
        data-size=${this.size}
        data-color=${this.color}
        data-indeterminate=${String(!e)}
        viewBox="0 0 44 44"
      >
        <circle class="track" cx="22" cy="22" r="18" stroke-width="4" />
        ${e?n`<circle
                class="indicator"
                cx="22"
                cy="22"
                r="18"
                stroke-width="4"
                stroke-dasharray=${String(F)}
                stroke-dashoffset=${String(a)}
              />`:n`<circle class="indicator" cx="22" cy="22" r="18" stroke-width="4" />`}
      </svg>
    `}};N([a({type:String,reflect:!0})],I.prototype,`size`,void 0),N([a({type:String,reflect:!0})],I.prototype,`color`,void 0),N([a({type:Number})],I.prototype,`value`,void 0),N([a({type:String})],I.prototype,`label`,void 0);function L(){typeof customElements<`u`&&!customElements.get(`fwc-circular-progress`)&&customElements.define(P,I)}var R=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},z=`fwc-star-progress`,B={"x-small":20,small:28,medium:40,large:56,"x-large":72},V=class extends o{constructor(){super(...arguments),this.size=`200`,this.label=`Loading`}static{this.styles=r`
    :host {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-vertical-xs);
      font-family: inherit;
      color: var(--fwc-star-progress-color, #ff1243);
      --_star-size: var(--fwc-star-progress-size, 200);
    }

    :host([color='primary']) {
      color: var(--fwc-star-progress-color, #ff1243);
    }

    :host([color='neutral']) {
      color: var(--eds-color-bg-neutral-fill-emphasis-default, #636363);
    }

    :host([color='success']) {
      color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    :host([color='warning']) {
      color: var(--eds-color-bg-warning-fill-emphasis-default, #9b4900);
    }

    :host([color='danger']) {
      color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    svg {
      display: block;
      height: calc(var(--_star-size) * 1px);
      width: calc(var(--_star-size) / 1.2 * 1px);
      fill: currentColor;
    }

    .graphics path {
      fill: currentColor;
      animation: fusion-star-fade 1.3s linear infinite;
    }

    .graphics path:nth-child(2) {
      animation-delay: 0.3s;
    }

    .graphics path:nth-child(3) {
      animation-delay: 0.4s;
    }

    .graphics path:nth-child(4) {
      animation-delay: 0.6s;
    }

    .graphics path:nth-child(5) {
      animation-delay: 0.8s;
    }

    .graphics path:nth-child(6) {
      animation-delay: 1s;
    }

    .text {
      font-size: 0.875rem;
      color: var(--eds-color-text-neutral-subtle);
    }

    @keyframes fusion-star-fade {
      0% {
        opacity: 1;
      }
      20% {
        opacity: 0.8;
      }
      40% {
        opacity: 0.6;
      }
      60% {
        opacity: 0.4;
      }
      80% {
        opacity: 0.2;
      }
      100% {
        opacity: 0.05;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .graphics path {
        animation: none;
        opacity: 0.85;
      }
    }
  `}resolvePixelSize(){if(typeof this.size==`number`&&Number.isFinite(this.size)&&this.size>0)return this.size;let e=String(this.size??``).trim();if(e in B)return B[e];let t=Number.parseFloat(e);return Number.isFinite(t)&&t>0?t:200}render(){let e=this.resolvePixelSize();return i`
      <svg
        part="svg"
        role="progressbar"
        aria-label=${this.text||this.label}
        data-size=${String(this.size)}
        data-color=${this.color??`primary`}
        style="--_star-size: ${e};"
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        <g class="graphics">
          <path
            d="M32.756 34.6798L29.482 36.5817C29.4139 36.6219 29.3295 36.6227 29.2606 36.5829L25.9476 34.7151C25.7975 34.6306 25.7967 34.4149 25.9456 34.3284L29.2397 32.4256C29.3077 32.3858 29.3914 32.3858 29.4603 32.4248L32.754 34.2931C32.9033 34.3784 32.9041 34.5929 32.756 34.6798Z"
          />
          <path
            d="M25.9596 45.4706L22.6655 43.5867C22.5966 43.5469 22.554 43.4744 22.554 43.396V41.4289V39.5922C22.5519 39.4204 22.7381 39.3109 22.8878 39.397L26.1819 41.2981C26.25 41.3379 26.2926 41.4104 26.2934 41.4896V43.4268V45.2762C26.2947 45.4472 26.1085 45.5559 25.9596 45.4706Z"
          />
          <path
            d="M12.3022 47.7037V44.9795V42.6544C12.3022 42.5495 12.3576 42.4515 12.4482 42.3986L14.1262 41.4062L16.8143 39.8188C17.0119 39.7019 17.2617 39.8442 17.2625 40.0739L17.2633 42.7627V45.1456C17.2633 45.251 17.2079 45.3486 17.1165 45.4015L12.7496 47.9587C12.552 48.0748 12.3031 47.9325 12.3022 47.7037Z"
          />
          <path
            d="M0.221343 34.2106L6.76939 30.4056C6.90636 30.326 7.07449 30.3256 7.21227 30.4023L13.8378 34.1401C14.138 34.3095 14.14 34.7413 13.8415 34.9131L7.25492 38.7182C7.11795 38.7977 6.94941 38.7985 6.81204 38.7206L0.225854 34.9836C-0.0734986 34.8139 -0.075549 34.3833 0.221343 34.2106Z"
          />
          <path
            d="M6.03876 9.125L16.9237 15.5151C17.1513 15.6484 17.2903 15.8912 17.2903 16.1549V28.8331C17.2903 29.4076 16.665 29.7647 16.1704 29.4728L5.28546 23.0264C5.05869 22.8919 4.92008 22.6479 4.9209 22.3855V9.76307C4.92254 9.1902 5.54503 8.83467 6.03876 9.125Z"
          />
          <path
            d="M39.6262 1.07261V11.7603V19.3368C39.627 19.7178 39.4265 20.0709 39.0988 20.2644L31.4145 24.8195L23.3545 29.5964C22.6385 30.0192 21.7339 29.5029 21.7339 28.6717V10.3259C21.7339 9.94495 21.9356 9.5927 22.2641 9.39955L38.008 0.149533C38.7232 -0.270381 39.6241 0.24385 39.6262 1.07261Z"
          />
        </g>
      </svg>
      ${this.text?i`<span class="text" part="text">${this.text}</span>`:t}
      <slot></slot>
    `}};R([a({type:String,reflect:!0})],V.prototype,`size`,void 0),R([a({type:String,reflect:!0})],V.prototype,`color`,void 0),R([a({type:String})],V.prototype,`text`,void 0),R([a({type:String})],V.prototype,`label`,void 0);function H(){typeof customElements<`u`&&!customElements.get(`fwc-star-progress`)&&customElements.define(z,V)}L(),b(),H();var U=v({tagName:P,elementClass:I,react:E}),W=v({tagName:x,elementClass:S,react:E}),G=v({tagName:z,elementClass:V,react:E}),K=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},q=`fwc-switch`,J=class extends o{constructor(){super(...arguments),this.selected=!1,this.disabled=!1,this.name=``,this.value=`on`}static{this.styles=r`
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
  `}get checked(){return this.selected}set checked(e){this.selected=!!e}focus(e){this.buttonEl?.focus(e)}handleToggle(){this.disabled||(this.selected=!this.selected,this.dispatchEvent(new Event(`change`,{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent(`fusion-change`,{detail:{selected:this.selected,value:this.value},bubbles:!0,composed:!0})))}render(){return i`
      <button
        part="track"
        type="button"
        role="switch"
        aria-checked=${String(this.selected)}
        aria-label=${this.label??t}
        ?disabled=${this.disabled}
        @click=${this.handleToggle}
      >
        <span class="thumb" part="thumb" aria-hidden="true">
          ${this.selected?i`<svg viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>`:i`<svg viewBox="0 0 24 24"><path d="M19 13H5v-2h14v2z" /></svg>`}
        </span>
      </button>
    `}};K([a({type:Boolean,reflect:!0})],J.prototype,`selected`,void 0),K([a({type:Boolean,reflect:!0})],J.prototype,`disabled`,void 0),K([a({type:String,reflect:!0})],J.prototype,`name`,void 0),K([a({type:String})],J.prototype,`value`,void 0),K([a({type:String})],J.prototype,`label`,void 0),K([s(`button`)],J.prototype,`buttonEl`,void 0);function Y(){typeof customElements<`u`&&!customElements.get(`fwc-switch`)&&customElements.define(q,J)}Y();var X=v({tagName:q,elementClass:J,react:E,events:{onFusionChange:`fusion-change`}});export{M as a,O as c,G as i,k as l,U as n,j as o,W as r,A as s,X as t,D as u};