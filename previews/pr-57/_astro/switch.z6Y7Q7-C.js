import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Fp as n,Lp as r,Np as i,Op as a,kp as o}from"./fusion-icon.CHFsTmc7.js";import{n as s,t as c}from"./fusion-formfield.CRLPF1Ru.js";import{C as l,w as u}from"./fusion-textinput.qtQ9L33P.js";import{a as d,c as f,i as p,n as m,o as h,r as g,s as _,t as v}from"./switch.C6oQhab8.js";import{t as y}from"./create-component.WATJux6N.js";import{t as b}from"./react.CV8pkG9t.js";import{i as x,n as S,r as C}from"./element.css.BJsVnC7Z.js";import{n as w,r as T,t as E}from"./fusion-chip.CH-D38lC.js";var D=e(b(),1),O=y({tagName:_,elementClass:f,react:D}),k=y({tagName:d,elementClass:h,react:D,events:{onFusionClick:`fusion-click`}}),A=y({tagName:g,elementClass:p,react:D}),j=y({tagName:l,elementClass:u,react:D,events:{onFusionChange:`fusion-change`}});T();var M=y({tagName:E,elementClass:w,react:D,events:{onRemove:`remove`,onFusionRemove:`fusion-remove`}}),N=y({tagName:c,elementClass:s,react:D}),P=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},F=`fwc-circular-progress`,I=2*Math.PI*18,L=class extends o{constructor(){super(...arguments),this.size=`medium`,this.color=`primary`,this.label=`Loading`}static{this.styles=r`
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
  `}render(){let e=typeof this.value==`number`&&!Number.isNaN(this.value),r=e?Math.min(100,Math.max(0,this.value)):void 0,a=r===void 0?void 0:I*(1-r/100);return i`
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
                stroke-dasharray=${String(I)}
                stroke-dashoffset=${String(a)}
              />`:n`<circle class="indicator" cx="22" cy="22" r="18" stroke-width="4" />`}
      </svg>
    `}};P([a({type:String,reflect:!0})],L.prototype,`size`,void 0),P([a({type:String,reflect:!0})],L.prototype,`color`,void 0),P([a({type:Number})],L.prototype,`value`,void 0),P([a({type:String})],L.prototype,`label`,void 0);function R(){typeof customElements<`u`&&!customElements.get(`fwc-circular-progress`)&&customElements.define(F,L)}var z=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},B=`fwc-star-progress`,V={"x-small":20,small:28,medium:40,large:56,"x-large":72},H=class extends o{constructor(){super(...arguments),this.size=`200`,this.label=`Loading`}static{this.styles=r`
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
  `}resolvePixelSize(){if(typeof this.size==`number`&&Number.isFinite(this.size)&&this.size>0)return this.size;let e=String(this.size??``).trim();if(e in V)return V[e];let t=Number.parseFloat(e);return Number.isFinite(t)&&t>0?t:200}render(){let e=this.resolvePixelSize();return i`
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
    `}};z([a({type:String,reflect:!0})],H.prototype,`size`,void 0),z([a({type:String,reflect:!0})],H.prototype,`color`,void 0),z([a({type:String})],H.prototype,`text`,void 0),z([a({type:String})],H.prototype,`label`,void 0);function U(){typeof customElements<`u`&&!customElements.get(`fwc-star-progress`)&&customElements.define(B,H)}R(),x(),U();var W=y({tagName:F,elementClass:L,react:D}),G=y({tagName:S,elementClass:C,react:D}),K=y({tagName:B,elementClass:H,react:D}),q=y({tagName:v,elementClass:m,react:D,events:{onFusionChange:`fusion-change`}});export{N as a,k as c,K as i,A as l,W as n,M as o,G as r,j as s,q as t,O as u};