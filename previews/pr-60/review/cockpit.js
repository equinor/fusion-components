var ti=new Set(["live","side-by-side","diff","checks"]),oi=new Set(["side-by-side","curtain","pixel-diff"]),ai=new Set(["needs-review","all","failed","changed"]);function Xt(a){return!!(a&&ti.has(a))}function ya(a){return!!(a&&oi.has(a))}function xa(a){return!!(a&&ai.has(a))}function x1(a){return a==="light"||a==="dark"}function Ge(a,e){let t=String(a??"..").replace(/\/+$/,""),o=String(e??"").replace(/^\/+/,"");return`${t}/${o}`}function _t(a){return(a.interactions??[]).some(e=>e.status==="failed")}function Ke(a){return Object.values(a.snapshots??{}).some(e=>e&&e.status!=="unchanged")}function w1(a){return _t(a)||Ke(a)}function ba(a){if(_t(a))return 0;let e=Object.values(a.snapshots??{}).map(t=>t?.status);return e.includes("changed")?1:e.includes("added")?2:e.includes("removed")?3:4}function Mt(a){return[...a].sort((e,t)=>{let o=ba(e)-ba(t);return o!==0?o:e.title.localeCompare(t.title)})}function wa(a,e,t){let o=t.trim().toLowerCase();return Mt(a).filter(s=>!(e==="needs-review"&&!w1(s)||e==="failed"&&!_t(s)||e==="changed"&&!Ke(s)||o&&!`${s.title} ${s.slug} ${s.group} ${s.route}`.toLowerCase().includes(o)))}function z1(a){let e=a.replace(/^#/,"");if(!e)return{component:null,tab:null,theme:null};let t=new URLSearchParams(e),o=t.get("tab"),s=t.get("theme");return{component:t.get("component"),tab:Xt(o)?o:null,theme:x1(s)?s:null}}function za(a,e,t){let o=new URLSearchParams;return a&&o.set("component",a),o.set("tab",e),o.set("theme",t),`#${o.toString()}`}function _a(a){let e=a?.repo||"local",t=a?.prNumber??"local",o=a?.headSha||"local";return`fusion-visual-reviewed:${e}#${t}@${o}`}function Ma(a){let e=new Set;try{let t=localStorage.getItem(_a(a));if(!t)return e;let o=JSON.parse(t);if(Array.isArray(o))for(let s of o)typeof s=="string"&&e.add(s)}catch{}return e}function Ha(a,e){try{localStorage.setItem(_a(a),JSON.stringify([...e]))}catch{}}function Pa(a,e){let t=Mt(a).filter(Ke),o=t.filter(r=>e.has(r.slug)).length,s=t.length;return{reviewedCount:o,totalReviewable:s,allReviewed:s>0&&o===s}}function Va(a,e,t){let o=Mt(a).filter(Ke),s=o.filter(i=>!e.has(i.slug));if(s.length===0)return null;if(!t)return s[0]?.slug??null;let r=o.findIndex(i=>i.slug===t);if(r>=0)for(let i=r+1;i<o.length;i++){let n=o[i];if(n&&!e.has(n.slug))return n.slug}return s.find(i=>i.slug!==t)?.slug??null}function Da(a){if(!a?.repo||!a.prNumber)return{hasPrLink:!1,prUrl:"",approveUrl:""};let e=`https://github.com/${a.repo}/pull/${a.prNumber}`;return{hasPrLink:!0,prUrl:e,approveUrl:`${e}/files#submit-review`}}var Qt=globalThis,Yt=Qt.ShadowRoot&&(Qt.ShadyCSS===void 0||Qt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,_1=Symbol(),ka=new WeakMap,Ht=class{constructor(e,t,o){if(this._$cssResult$=!0,o!==_1)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Yt&&e===void 0){let o=t!==void 0&&t.length===1;o&&(e=ka.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),o&&ka.set(t,e))}return e}toString(){return this.cssText}},Zt=a=>new Ht(typeof a=="string"?a:a+"",void 0,_1),u=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((o,s,r)=>o+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+a[r+1],a[0]);return new Ht(t,a,_1)},Aa=(a,e)=>{if(Yt)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let o=document.createElement("style"),s=Qt.litNonce;s!==void 0&&o.setAttribute("nonce",s),o.textContent=t.cssText,a.appendChild(o)}},M1=Yt?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let o of e.cssRules)t+=o.cssText;return Zt(t)})(a):a;var{is:ri,defineProperty:si,getOwnPropertyDescriptor:ii,getOwnPropertyNames:ni,getOwnPropertySymbols:ci,getPrototypeOf:li}=Object,Jt=globalThis,La=Jt.trustedTypes,di=La?La.emptyScript:"",hi=Jt.reactiveElementPolyfillSupport,Pt=(a,e)=>a,Vt={toAttribute(a,e){switch(e){case Boolean:a=a?di:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},e1=(a,e)=>!ri(a,e),$a={attribute:!0,type:String,converter:Vt,reflect:!1,useDefault:!1,hasChanged:e1};Symbol.metadata??=Symbol("metadata"),Jt.litPropertyMetadata??=new WeakMap;var we=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=$a){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let o=Symbol(),s=this.getPropertyDescriptor(e,o,t);s!==void 0&&si(this.prototype,e,s)}}static getPropertyDescriptor(e,t,o){let{get:s,set:r}=ii(this.prototype,e)??{get(){return this[t]},set(i){this[t]=i}};return{get:s,set(i){let n=s?.call(this);r?.call(this,i),this.requestUpdate(e,n,o)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??$a}static _$Ei(){if(this.hasOwnProperty(Pt("elementProperties")))return;let e=li(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Pt("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Pt("properties"))){let t=this.properties,o=[...ni(t),...ci(t)];for(let s of o)this.createProperty(s,t[s])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[o,s]of t)this.elementProperties.set(o,s)}this._$Eh=new Map;for(let[t,o]of this.elementProperties){let s=this._$Eu(t,o);s!==void 0&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let o=new Set(e.flat(1/0).reverse());for(let s of o)t.unshift(M1(s))}else e!==void 0&&t.push(M1(e));return t}static _$Eu(e,t){let o=t.attribute;return o===!1?void 0:typeof o=="string"?o:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let o of t.keys())this.hasOwnProperty(o)&&(e.set(o,this[o]),delete this[o]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Aa(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,o){this._$AK(e,o)}_$ET(e,t){let o=this.constructor.elementProperties.get(e),s=this.constructor._$Eu(e,o);if(s!==void 0&&o.reflect===!0){let r=(o.converter?.toAttribute!==void 0?o.converter:Vt).toAttribute(t,o.type);this._$Em=e,r==null?this.removeAttribute(s):this.setAttribute(s,r),this._$Em=null}}_$AK(e,t){let o=this.constructor,s=o._$Eh.get(e);if(s!==void 0&&this._$Em!==s){let r=o.getPropertyOptions(s),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:Vt;this._$Em=s;let n=i.fromAttribute(t,r.type);this[s]=n??this._$Ej?.get(s)??n,this._$Em=null}}requestUpdate(e,t,o,s=!1,r){if(e!==void 0){let i=this.constructor;if(s===!1&&(r=this[e]),o??=i.getPropertyOptions(e),!((o.hasChanged??e1)(r,t)||o.useDefault&&o.reflect&&r===this._$Ej?.get(e)&&!this.hasAttribute(i._$Eu(e,o))))return;this.C(e,t,o)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:o,reflect:s,wrapped:r},i){o&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,i??t??this[e]),r!==!0||i!==void 0)||(this._$AL.has(e)||(this.hasUpdated||o||(t=void 0),this._$AL.set(e,t)),s===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[s,r]of this._$Ep)this[s]=r;this._$Ep=void 0}let o=this.constructor.elementProperties;if(o.size>0)for(let[s,r]of o){let{wrapped:i}=r,n=this[s];i!==!0||this._$AL.has(s)||n===void 0||this.C(s,void 0,r,n)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(o=>o.hostUpdate?.()),this.update(t)):this._$EM()}catch(o){throw e=!1,this._$EM(),o}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};we.elementStyles=[],we.shadowRootOptions={mode:"open"},we[Pt("elementProperties")]=new Map,we[Pt("finalized")]=new Map,hi?.({ReactiveElement:we}),(Jt.reactiveElementVersions??=[]).push("2.1.2");var L1=globalThis,Sa=a=>a,t1=L1.trustedTypes,Ca=t1?t1.createPolicy("lit-html",{createHTML:a=>a}):void 0,qa="$lit$",Se=`lit$${Math.random().toFixed(9).slice(2)}$`,Fa="?"+Se,pi=`<${Fa}>`,Qe=document,kt=()=>Qe.createComment(""),At=a=>a===null||typeof a!="object"&&typeof a!="function",$1=Array.isArray,gi=a=>$1(a)||typeof a?.[Symbol.iterator]=="function",H1=`[ 	
\f\r]`,Dt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ea=/-->/g,Ta=/>/g,We=RegExp(`>|${H1}(?:([^\\s"'>=/]+)(${H1}*=${H1}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ra=/'/g,Oa=/"/g,Na=/^(?:script|style|textarea|title)$/i,S1=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),l=S1(1),Ye=S1(2),z2=S1(3),ze=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Ia=new WeakMap,Xe=Qe.createTreeWalker(Qe,129);function Ba(a,e){if(!$1(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return Ca!==void 0?Ca.createHTML(e):e}var fi=(a,e)=>{let t=a.length-1,o=[],s,r=e===2?"<svg>":e===3?"<math>":"",i=Dt;for(let n=0;n<t;n++){let d=a[n],p,g,f=-1,b=0;for(;b<d.length&&(i.lastIndex=b,g=i.exec(d),g!==null);)b=i.lastIndex,i===Dt?g[1]==="!--"?i=Ea:g[1]!==void 0?i=Ta:g[2]!==void 0?(Na.test(g[2])&&(s=RegExp("</"+g[2],"g")),i=We):g[3]!==void 0&&(i=We):i===We?g[0]===">"?(i=s??Dt,f=-1):g[1]===void 0?f=-2:(f=i.lastIndex-g[2].length,p=g[1],i=g[3]===void 0?We:g[3]==='"'?Oa:Ra):i===Oa||i===Ra?i=We:i===Ea||i===Ta?i=Dt:(i=We,s=void 0);let v=i===We&&a[n+1].startsWith("/>")?" ":"";r+=i===Dt?d+pi:f>=0?(o.push(p),d.slice(0,f)+qa+d.slice(f)+Se+v):d+Se+(f===-2?n:v)}return[Ba(a,r+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),o]},Lt=class a{constructor({strings:e,_$litType$:t},o){let s;this.parts=[];let r=0,i=0,n=e.length-1,d=this.parts,[p,g]=fi(e,t);if(this.el=a.createElement(p,o),Xe.currentNode=this.el.content,t===2||t===3){let f=this.el.content.firstChild;f.replaceWith(...f.childNodes)}for(;(s=Xe.nextNode())!==null&&d.length<n;){if(s.nodeType===1){if(s.hasAttributes())for(let f of s.getAttributeNames())if(f.endsWith(qa)){let b=g[i++],v=s.getAttribute(f).split(Se),y=/([.?@])?(.*)/.exec(b);d.push({type:1,index:r,name:y[2],strings:v,ctor:y[1]==="."?V1:y[1]==="?"?D1:y[1]==="@"?k1:ht}),s.removeAttribute(f)}else f.startsWith(Se)&&(d.push({type:6,index:r}),s.removeAttribute(f));if(Na.test(s.tagName)){let f=s.textContent.split(Se),b=f.length-1;if(b>0){s.textContent=t1?t1.emptyScript:"";for(let v=0;v<b;v++)s.append(f[v],kt()),Xe.nextNode(),d.push({type:2,index:++r});s.append(f[b],kt())}}}else if(s.nodeType===8)if(s.data===Fa)d.push({type:2,index:r});else{let f=-1;for(;(f=s.data.indexOf(Se,f+1))!==-1;)d.push({type:7,index:r}),f+=Se.length-1}r++}}static createElement(e,t){let o=Qe.createElement("template");return o.innerHTML=e,o}};function dt(a,e,t=a,o){if(e===ze)return e;let s=o!==void 0?t._$Co?.[o]:t._$Cl,r=At(e)?void 0:e._$litDirective$;return s?.constructor!==r&&(s?._$AO?.(!1),r===void 0?s=void 0:(s=new r(a),s._$AT(a,t,o)),o!==void 0?(t._$Co??=[])[o]=s:t._$Cl=s),s!==void 0&&(e=dt(a,s._$AS(a,e.values),s,o)),e}var P1=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:o}=this._$AD,s=(e?.creationScope??Qe).importNode(t,!0);Xe.currentNode=s;let r=Xe.nextNode(),i=0,n=0,d=o[0];for(;d!==void 0;){if(i===d.index){let p;d.type===2?p=new $t(r,r.nextSibling,this,e):d.type===1?p=new d.ctor(r,d.name,d.strings,this,e):d.type===6&&(p=new A1(r,this,e)),this._$AV.push(p),d=o[++n]}i!==d?.index&&(r=Xe.nextNode(),i++)}return Xe.currentNode=Qe,s}p(e){let t=0;for(let o of this._$AV)o!==void 0&&(o.strings!==void 0?(o._$AI(e,o,t),t+=o.strings.length-2):o._$AI(e[t])),t++}},$t=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,o,s){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=o,this.options=s,this._$Cv=s?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=dt(this,e,t),At(e)?e===h||e==null||e===""?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==ze&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):gi(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&At(this._$AH)?this._$AA.nextSibling.data=e:this.T(Qe.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:o}=e,s=typeof o=="number"?this._$AC(e):(o.el===void 0&&(o.el=Lt.createElement(Ba(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===s)this._$AH.p(t);else{let r=new P1(s,this),i=r.u(this.options);r.p(t),this.T(i),this._$AH=r}}_$AC(e){let t=Ia.get(e.strings);return t===void 0&&Ia.set(e.strings,t=new Lt(e)),t}k(e){$1(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,o,s=0;for(let r of e)s===t.length?t.push(o=new a(this.O(kt()),this.O(kt()),this,this.options)):o=t[s],o._$AI(r),s++;s<t.length&&(this._$AR(o&&o._$AB.nextSibling,s),t.length=s)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let o=Sa(e).nextSibling;Sa(e).remove(),e=o}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},ht=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,o,s,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=s,this.options=r,o.length>2||o[0]!==""||o[1]!==""?(this._$AH=Array(o.length-1).fill(new String),this.strings=o):this._$AH=h}_$AI(e,t=this,o,s){let r=this.strings,i=!1;if(r===void 0)e=dt(this,e,t,0),i=!At(e)||e!==this._$AH&&e!==ze,i&&(this._$AH=e);else{let n=e,d,p;for(e=r[0],d=0;d<r.length-1;d++)p=dt(this,n[o+d],t,d),p===ze&&(p=this._$AH[d]),i||=!At(p)||p!==this._$AH[d],p===h?e=h:e!==h&&(e+=(p??"")+r[d+1]),this._$AH[d]=p}i&&!s&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},V1=class extends ht{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},D1=class extends ht{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},k1=class extends ht{constructor(e,t,o,s,r){super(e,t,o,s,r),this.type=5}_$AI(e,t=this){if((e=dt(this,e,t,0)??h)===ze)return;let o=this._$AH,s=e===h&&o!==h||e.capture!==o.capture||e.once!==o.once||e.passive!==o.passive,r=e!==h&&(o===h||s);s&&this.element.removeEventListener(this.name,this,o),r&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},A1=class{constructor(e,t,o){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=o}get _$AU(){return this._$AM._$AU}_$AI(e){dt(this,e)}};var mi=L1.litHtmlPolyfillSupport;mi?.(Lt,$t),(L1.litHtmlVersions??=[]).push("3.3.3");var Ua=(a,e,t)=>{let o=t?.renderBefore??e,s=o._$litPart$;if(s===void 0){let r=t?.renderBefore??null;o._$litPart$=s=new $t(e.insertBefore(kt(),r),r,void 0,t??{})}return s._$AI(a),s};var C1=globalThis,m=class extends we{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ua(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ze}};m._$litElement$=!0,m.finalized=!0,C1.litElementHydrateSupport?.({LitElement:m});var vi=C1.litElementPolyfillSupport;vi?.({LitElement:m});(C1.litElementVersions??=[]).push("4.2.2");var Ce=a=>(e,t)=>{t!==void 0?t.addInitializer(()=>{customElements.define(a,e)}):customElements.define(a,e)};var ui={attribute:!0,type:String,converter:Vt,reflect:!1,hasChanged:e1},bi=(a=ui,e,t)=>{let{kind:o,metadata:s}=t,r=globalThis.litPropertyMetadata.get(s);if(r===void 0&&globalThis.litPropertyMetadata.set(s,r=new Map),o==="setter"&&((a=Object.create(a)).wrapped=!0),r.set(t.name,a),o==="accessor"){let{name:i}=t;return{set(n){let d=e.get.call(this);e.set.call(this,n),this.requestUpdate(i,d,a,!0,n)},init(n){return n!==void 0&&this.C(i,void 0,a,n),n}}}if(o==="setter"){let{name:i}=t;return function(n){let d=this[i];e.call(this,n),this.requestUpdate(i,d,a,!0,n)}}throw Error("Unsupported decorator location: "+o)};function c(a){return(e,t)=>typeof t=="object"?bi(a,e,t):((o,s,r)=>{let i=s.hasOwnProperty(r);return s.constructor.createProperty(r,o),i?Object.getOwnPropertyDescriptor(s,r):void 0})(a,e,t)}function V(a){return c({...a,state:!0,attribute:!1})}var Ze=(a,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(a,e,t),t);function A(a,e){return(t,o,s)=>{let r=i=>i.renderRoot?.querySelector(a)??null;if(e){let{get:i,set:n}=typeof o=="object"?t:s??(()=>{let d=Symbol();return{get(){return this[d]},set(p){this[d]=p}}})();return Ze(t,o,{get(){let d=i.call(this);return d===void 0&&(d=r(this),(d!==null||this.hasUpdated)&&n.call(this,d)),d}})}return Ze(t,o,{get(){return r(this)}})}}var _e=a=>a??h;var E1={name:"more_vertical",prefix:"eds",height:"24",width:"24",svgPathData:"M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2m0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2m-2 8c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2"};var T1={name:"view_week",prefix:"eds",height:"24",width:"24",svgPathData:"M3 4h18c.55 0 1 .45 1 1v14c0 .55-.45 1-1 1H3c-.55 0-1-.45-1-1V5c0-.55.45-1 1-1m1 14h4V6H4zm10 0h-4V6h4zm2 0h4V6h-4z"};var R1={name:"list",prefix:"eds",height:"24",width:"24",svgPathData:"M3 7h2v2H3zm2 4H3v2h2zm16 0H7v2h14zM3 15h2v2H3zm18 0H7v2h14zm0-8H7v2h14z"};var O1={name:"filter_alt",prefix:"eds",height:"24",width:"24",svgPathData:"M7 6h10l-5.01 6.3zm-2.75-.39C6.27 8.2 10 13 10 13v6c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-6s3.72-4.8 5.74-7.39A.998.998 0 0 0 18.95 4H5.04c-.83 0-1.3.95-.79 1.61"};var I1={name:"edit",prefix:"eds",height:"24",width:"24",svgPathData:"m18.368 3.29 2.34 2.34c.39.39.39 1.02 0 1.41l-1.83 1.83-3.75-3.75 1.83-1.83c.19-.19.44-.29.7-.29s.51.09.71.29M2.998 17.25V21h3.75l11.06-11.06-3.75-3.75zM5.918 19h-.92v-.92l9.06-9.06.92.92z"},q1={name:"copy",prefix:"eds",height:"24",width:"24",svgPathData:"M16.5 1h-12c-1.1 0-2 .9-2 2v14h2V3h12zm3 4h-11c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m-11 16h11V7h-11z"};var F1={name:"add",prefix:"eds",height:"24",width:"24",svgPathData:"M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"};var N1={name:"undo",prefix:"eds",height:"24",width:"24",svgPathData:"M12.266 8.5c-2.65 0-5.05.99-6.9 2.6l-3.6-3.6v9h9l-3.62-3.62c1.39-1.16 3.16-1.88 5.12-1.88 3.54 0 6.55 2.31 7.6 5.5l2.37-.78c-1.39-4.19-5.32-7.22-9.97-7.22"},B1={name:"redo",prefix:"eds",height:"24",width:"24",svgPathData:"M18.63 11.1c-1.85-1.61-4.25-2.6-6.9-2.6-4.65 0-8.58 3.03-9.96 7.22l2.36.78a8 8 0 0 1 7.6-5.5c1.95 0 3.73.72 5.12 1.88l-3.62 3.62h9v-9z"},U1={name:"refresh",prefix:"eds",height:"24",width:"24",svgPathData:"M17.646 6.35A7.96 7.96 0 0 0 11.996 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08a5.99 5.99 0 0 1-5.65 4c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L12.996 11h7V4z"};var j1={name:"favorite_filled",prefix:"eds",height:"24",width:"24",svgPathData:"m12 21.175-1.45-1.32C5.4 15.185 2 12.105 2 8.325c0-3.08 2.42-5.5 5.5-5.5 1.74 0 3.41.81 4.5 2.09 1.09-1.28 2.76-2.09 4.5-2.09 3.08 0 5.5 2.42 5.5 5.5 0 3.78-3.4 6.86-8.55 11.54z"},G1={name:"favorite_outlined",prefix:"eds",height:"24",width:"24",svgPathData:"M12 4.915c1.09-1.28 2.76-2.09 4.5-2.09 3.08 0 5.5 2.42 5.5 5.5 0 3.777-3.394 6.855-8.537 11.519l-.013.011-1.45 1.32-1.45-1.31-.04-.036C5.384 15.17 2 12.095 2 8.325c0-3.08 2.42-5.5 5.5-5.5 1.74 0 3.41.81 4.5 2.09m0 13.56.1-.1c4.76-4.31 7.9-7.16 7.9-10.05 0-2-1.5-3.5-3.5-3.5-1.54 0-3.04.99-3.56 2.36h-1.87c-.53-1.37-2.03-2.36-3.57-2.36-2 0-3.5 1.5-3.5 3.5 0 2.89 3.14 5.74 7.9 10.05z"},K1={name:"star_filled",prefix:"eds",height:"24",width:"24",svgPathData:"m12 16.067 4.947 3.6-1.894-5.814L20 10.334h-6.067l-1.933-6-1.933 6H4l4.947 3.52-1.894 5.814z"};var W1={name:"star_outlined",prefix:"eds",height:"24",width:"24",svgPathData:"m22 9.24-7.19-.62L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21 12 17.27 18.18 21l-1.63-7.03zM12 15.4l-3.76 2.27 1-4.28-3.32-2.88 4.38-.38L12 6.1l1.71 4.04 4.38.38-3.32 2.88 1 4.28z"};var X1={name:"delete_to_trash",prefix:"eds",height:"24",width:"24",svgPathData:"M14.5 3h-5l-1 1H5v2h14V4h-3.5zM16 9v10H8V9zM6 7h12v12c0 1.1-.9 2-2 2H8c-1.1 0-2-.9-2-2z"};var Q1={name:"done",prefix:"eds",height:"24",width:"24",svgPathData:"m8.8 15.9-4.2-4.2-1.4 1.4 5.6 5.6 12-12-1.4-1.4z"};var Y1={name:"check",prefix:"eds",height:"24",width:"24",svgPathData:"m8.795 15.875-4.17-4.17-1.42 1.41 5.59 5.59 12-12-1.41-1.41z"};var Z1={name:"check_circle_outlined",prefix:"eds",height:"24",width:"24",svgPathData:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m-2-5.83 6.59-6.59L18 9l-8 8-4-4 1.41-1.41z"},J1={name:"close",prefix:"eds",height:"24",width:"24",svgPathData:"M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"},eo={name:"search",prefix:"eds",height:"24",width:"24",svgPathData:"M14.966 14.255h.79l4.99 5-1.49 1.49-5-4.99v-.79l-.27-.28a6.47 6.47 0 0 1-4.23 1.57 6.5 6.5 0 1 1 6.5-6.5c0 1.61-.59 3.09-1.57 4.23zm-9.71-4.5c0 2.49 2.01 4.5 4.5 4.5s4.5-2.01 4.5-4.5-2.01-4.5-4.5-4.5-4.5 2.01-4.5 4.5"};var to={name:"alarm",prefix:"eds",height:"24",width:"24",svgPathData:"M7.945 3.441 6.664 1.905 2.057 5.75l1.28 1.536zm9.392-1.535 4.608 3.843-1.282 1.536-4.607-3.843zm-4.836 6.189H11v6l4.75 2.85.75-1.23-4-2.37zm-.5-4a9 9 0 1 0 .001 18.001 9 9 0 0 0-.001-18.001m-7 9c0 3.86 3.14 7 7 7s7-3.14 7-7-3.14-7-7-7-7 3.14-7 7"};var oo={name:"calendar",prefix:"eds",height:"24",width:"24",svgPathData:"M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 16H5V10h14zM5 6v2h14V6z"};var ao={name:"share",prefix:"eds",height:"24",width:"24",svgPathData:"M16.04 16.89c.52-.47 1.2-.77 1.96-.77 1.61 0 2.92 1.31 2.92 2.92s-1.31 2.92-2.92 2.92-2.92-1.31-2.92-2.92c0-.22.03-.44.08-.65l-7.12-4.16c-.54.5-1.25.81-2.04.81-1.66 0-3-1.34-3-3s1.34-3 3-3c.79 0 1.5.31 2.04.81l7.05-4.11c-.05-.23-.09-.46-.09-.7 0-1.66 1.34-3 3-3s3 1.34 3 3-1.34 3-3 3c-.79 0-1.5-.31-2.04-.81l-7.05 4.11c.05.23.09.46.09.7s-.04.47-.09.7zM19 5.04c0-.55-.45-1-1-1s-1 .45-1 1 .45 1 1 1 1-.45 1-1m-13 8c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1m11 6.02c0 .55.45 1 1 1s1-.45 1-1-.45-1-1-1-1 .45-1 1"};var ro={name:"blocked",prefix:"eds",height:"24",width:"24",svgPathData:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m5-9H7v2h10z"};var so={name:"lock",prefix:"eds",height:"24",width:"24",svgPathData:"M17 8.5h1c1.1 0 2 .9 2 2v10c0 1.1-.9 2-2 2H6c-1.1 0-2-.9-2-2v-10c0-1.1.9-2 2-2h1v-2c0-2.76 2.24-5 5-5s5 2.24 5 5zm-5-5c-1.66 0-3 1.34-3 3v2h6v-2c0-1.66-1.34-3-3-3m-6 17v-10h12v10zm8-5c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2"};var io={name:"visibility",prefix:"eds",height:"24",width:"24",svgPathData:"M12 6a9.77 9.77 0 0 1 8.82 5.5A9.77 9.77 0 0 1 12 17a9.77 9.77 0 0 1-8.82-5.5A9.77 9.77 0 0 1 12 6m0-2C7 4 2.73 7.11 1 11.5 2.73 15.89 7 19 12 19s9.27-3.11 11-7.5C21.27 7.11 17 4 12 4m0 5a2.5 2.5 0 0 1 0 5 2.5 2.5 0 0 1 0-5m0-2c-2.48 0-4.5 2.02-4.5 4.5S9.52 16 12 16s4.5-2.02 4.5-4.5S14.48 7 12 7"};var no={name:"visibility_off",prefix:"eds",height:"24",width:"24",svgPathData:"M12 6a9.77 9.77 0 0 1 8.82 5.5 9.65 9.65 0 0 1-2.41 3.12l1.41 1.41c1.39-1.23 2.49-2.77 3.18-4.53C21.27 7.11 17 4 12 4c-1.27 0-2.49.2-3.64.57l1.65 1.65C10.66 6.09 11.32 6 12 6m-1.07 1.14L13 9.21c.57.25 1.03.71 1.28 1.28l2.07 2.07c.08-.34.14-.7.14-1.07C16.5 9.01 14.48 7 12 7c-.37 0-.72.05-1.07.14M2.01 3.87l2.68 2.68A11.74 11.74 0 0 0 1 11.5C2.73 15.89 7 19 12 19c1.52 0 2.98-.29 4.32-.82l3.42 3.42 1.41-1.41L3.42 2.45zm7.5 7.5 2.61 2.61c-.04.01-.08.02-.12.02a2.5 2.5 0 0 1-2.5-2.5c0-.05.01-.08.01-.13m-3.4-3.4 1.75 1.75a4.6 4.6 0 0 0-.36 1.78 4.507 4.507 0 0 0 6.27 4.14l.98.98c-.88.24-1.8.38-2.75.38a9.77 9.77 0 0 1-8.82-5.5c.7-1.43 1.72-2.61 2.93-3.53"};var co={name:"world",prefix:"eds",height:"24",width:"24",svgPathData:"M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2M4 12c0-.61.08-1.21.21-1.78L8.99 15v1c0 1.1.9 2 2 2v1.93C7.06 19.43 4 16.07 4 12m11.99 4c.9 0 1.64.59 1.9 1.4A8 8 0 0 0 20 12c0-3.35-2.08-6.23-5.01-7.41V5c0 1.1-.9 2-2 2h-2v2c0 .55-.45 1-1 1h-2v2h6c.55 0 1 .45 1 1v3z"};var lo={name:"face",prefix:"eds",height:"24",width:"24",svgPathData:"M22 12c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2s10 4.48 10 10M9 14.25a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5M13.75 13a1.25 1.25 0 1 1 2.5 0 1.25 1.25 0 0 1-2.5 0m3.75-5c-2.9 0-5.44-1.56-6.84-3.88.43-.07.88-.12 1.34-.12 2.9 0 5.44 1.56 6.84 3.88-.43.07-.88.12-1.34.12M4.42 9.47a8.05 8.05 0 0 0 3.66-4.44 8.05 8.05 0 0 0-3.66 4.44m15.25.29c.21.71.33 1.46.33 2.24 0 4.41-3.59 8-8 8s-8-3.59-8-8l.002-.05c.002-.033.005-.064-.002-.09 2.6-.98 4.69-2.99 5.74-5.55A10 10 0 0 0 17.5 10c.75 0 1.47-.09 2.17-.24"};var ho={name:"person",prefix:"eds",height:"24",width:"24",svgPathData:"M12 4C9.79 4 8 5.79 8 8s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m2 4c0-1.1-.9-2-2-2s-2 .9-2 2 .9 2 2 2 2-.9 2-2m4 10c-.2-.71-3.3-2-6-2-2.69 0-5.77 1.28-6 2zM4 18c0-2.66 5.33-4 8-4s8 1.34 8 4v2H4z"};var po={name:"warning_outlined",prefix:"eds",height:"24",width:"24",svgPathData:"m1 21.5 11-19 11 19zm18.53-2L12 6.49 4.47 19.5zm-8.53-3v2h2v-2zm0-6h2v4h-2z"},go={name:"error_outlined",prefix:"eds",height:"24",width:"24",svgPathData:"M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2M13 13V7h-2v6zm0 4v-2h-2v2zm-9-5c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8-8 3.58-8 8"};var fo={name:"notifications",prefix:"eds",height:"24",width:"24",svgPathData:"M18 15.75v-5c0-3.07-1.63-5.64-4.5-6.32v-.68c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.11 6 7.67 6 10.75v5l-2 2v1h16v-1zm-6 6c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2m-4-5h8v-6c0-2.48-1.51-4.5-4-4.5s-4 2.02-4 4.5z"};var mo={name:"menu",prefix:"eds",height:"24",width:"24",svgPathData:"M3 8V6h18v2zm0 5h18v-2H3zm0 5h18v-2H3z"},vo={name:"apps",prefix:"eds",height:"24",width:"24",svgPathData:"M4 8h4V4H4zm6 12h4v-4h-4zm-2 0H4v-4h4zm-4-6h4v-4H4zm10 0h-4v-4h4zm2-10v4h4V4zm-2 4h-4V4h4zm2 6h4v-4h-4zm4 6h-4v-4h4z"},uo={name:"home",prefix:"eds",height:"24",width:"24",svgPathData:"M5 12.5H2l10-9 10 9h-3v8h-6v-6h-2v6H5zm12-1.81-5-4.5-5 4.5v7.81h2v-6h6v6h2z"};var bo={name:"external_link",prefix:"eds",height:"24",width:"24",svgPathData:"M5 3c-1.093 0-2 .907-2 2v14c0 1.093.907 2 2 2h14c1.093 0 2-.907 2-2v-7h-2v7H5V5h7V3zm9 0v2h3.586l-9.293 9.293 1.414 1.414L19 6.414V10h2V3z"};var yo={name:"settings",prefix:"eds",height:"24",width:"24",svgPathData:"M19.502 12c0 .34-.03.66-.07.98l2.11 1.65c.19.15.24.42.12.64l-2 3.46c-.09.16-.26.25-.43.25q-.09 0-.18-.03l-2.49-1c-.52.39-1.08.73-1.69.98l-.38 2.65c-.03.24-.24.42-.49.42h-4c-.25 0-.46-.18-.49-.42l-.38-2.65c-.61-.25-1.17-.58-1.69-.98l-2.49 1a.5.5 0 0 1-.61-.22l-2-3.46a.505.505 0 0 1 .12-.64l2.11-1.65a8 8 0 0 1-.07-.98c0-.33.03-.66.07-.98l-2.11-1.65a.493.493 0 0 1-.12-.64l2-3.46c.09-.16.26-.25.43-.25q.09 0 .18.03l2.49 1c.52-.39 1.08-.73 1.69-.98l.38-2.65c.03-.24.24-.42.49-.42h4c.25 0 .46.18.49.42l.38 2.65c.61.25 1.17.58 1.69.98l2.49-1a.5.5 0 0 1 .61.22l2 3.46c.12.22.07.49-.12.64l-2.11 1.65c.04.32.07.64.07.98m-2 0c0-.21-.01-.42-.05-.73l-.14-1.13.89-.7 1.07-.85-.7-1.21-1.27.51-1.06.43-.91-.7c-.4-.3-.8-.53-1.23-.71l-1.06-.43-.16-1.13-.19-1.35h-1.39l-.2 1.35-.16 1.13-1.06.43c-.41.17-.82.41-1.25.73l-.9.68-1.04-.42-1.27-.51-.7 1.21 1.08.84.89.7-.14 1.13c-.03.3-.05.53-.05.73s.02.43.05.74l.14 1.13-.89.7-1.08.84.7 1.21 1.27-.51 1.06-.43.91.7c.4.3.8.53 1.23.71l1.06.43.16 1.13.19 1.35h1.4l.2-1.35.16-1.13 1.06-.43c.41-.17.82-.41 1.25-.73l.9-.68 1.04.42 1.27.51.7-1.21-1.08-.84-.89-.7.14-1.13c.03-.3.05-.52.05-.73m-5.5-4c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4m-2 4c0 1.1.9 2 2 2s2-.9 2-2-.9-2-2-2-2 .9-2 2"},xo={name:"launch",prefix:"eds",height:"24",width:"24",svgPathData:"M6 15c-.83 0-1.58.34-2.12.88C2.7 17.06 2 22 2 22s4.94-.7 6.12-1.88A2.996 2.996 0 0 0 6 15m.71 3.71c-.28.28-2.17.76-2.17.76s.47-1.88.76-2.17c.17-.19.42-.3.7-.3a1.003 1.003 0 0 1 .71 1.71m10.71-5.06c6.36-6.36 4.24-11.31 4.24-11.31S16.71.22 10.35 6.58l-2.49-.5a2.03 2.03 0 0 0-1.81.55L2 10.69l5 2.14L11.17 17l2.14 5 4.05-4.05c.47-.47.68-1.15.55-1.81zM7.41 10.83l-1.91-.82 1.97-1.97 1.44.29c-.57.83-1.08 1.7-1.5 2.5m6.58 7.67-.82-1.91c.8-.42 1.67-.93 2.49-1.5l.29 1.44zM16 12.24c-1.32 1.32-3.38 2.4-4.04 2.73l-2.93-2.93c.32-.65 1.4-2.71 2.73-4.04 4.68-4.68 8.23-3.99 8.23-3.99s.69 3.55-3.99 8.23M15 11c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2"};var wo={name:"car",prefix:"eds",height:"24",width:"24",svgPathData:"M18.92 5.01C18.72 4.42 18.16 4 17.5 4h-11c-.66 0-1.21.42-1.42 1.01L3 11v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8zM6.85 6h10.29l1.08 3.11H5.77zM5 16h14v-5H5zm2.5-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m7.5 1.5a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0"};var o1={name:"place",prefix:"eds",height:"24",width:"24",svgPathData:"M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7M7 9c0-2.76 2.24-5 5-5s5 2.24 5 5c0 2.88-2.88 7.19-5 9.88C9.92 16.21 7 11.85 7 9m2.5 0a2.5 2.5 0 1 1 5 0 2.5 2.5 0 0 1-5 0"};var zo={name:"camera",prefix:"eds",height:"24",width:"24",svgPathData:"M16.83 5H20c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V7c0-1.1.9-2 2-2h3.17L9 3h6zM4 19h16V7h-4.05l-.59-.65L14.12 5H9.88L8.64 6.35 8.05 7H4zm8-11c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5m-3.2 5c0 1.77 1.43 3.2 3.2 3.2s3.2-1.43 3.2-3.2-1.43-3.2-3.2-3.2-3.2 1.43-3.2 3.2"},_o={name:"phone",prefix:"eds",height:"24",width:"24",svgPathData:"M4 3h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.2-.19.45-.29.71-.29.1 0 .21.01.31.05 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1m2.54 2c.06.89.21 1.76.45 2.59l-1.2 1.2c-.41-1.2-.67-2.47-.76-3.79zm9.86 12.02c.85.24 1.72.39 2.6.45v1.49c-1.32-.09-2.59-.35-3.8-.75z"},Mo={name:"wifi",prefix:"eds",height:"24",width:"24",svgPathData:"m1 8.776 2 2c4.97-4.97 13.03-4.97 18 0l2-2c-6.07-6.07-15.92-6.07-22 0m8 8 3 3 3-3a4.237 4.237 0 0 0-6 0m-2-2-2-2c3.87-3.86 10.14-3.86 14 0l-2 2a7.074 7.074 0 0 0-10 0"},Ho={name:"wifi_off",prefix:"eds",height:"24",width:"24",svgPathData:"m2 4.22 1.41-1.41 16.97 16.97-1.41 1.41-7.08-7.08c-1.78.02-3.54.71-4.89 2.06l-2-2a9.8 9.8 0 0 1 4.41-2.54L7.17 9.39A12.65 12.65 0 0 0 3 12.17l-2-2C2.22 8.96 3.59 8 5.05 7.27zm21 5.95-2 2a12.75 12.75 0 0 0-9.12-3.73L9.3 5.86c4.83-.84 9.97.58 13.7 4.31m-7.72 1.67c1.36.48 2.64 1.25 3.72 2.33l-.7.69zM9 18.17l3 3 3-3a4.237 4.237 0 0 0-6 0"};var Po={name:"computer",prefix:"eds",height:"24",width:"24",svgPathData:"M21.99 16c0 1.1-.89 2-1.99 2h4v2H0v-2h4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2h16c1.1 0 2 .9 2 2zM20 6H4v10h16z"};var Vo={name:"download",prefix:"eds",height:"24",width:"24",svgPathData:"M19 9.5h-4v-6H9v6H5l7 7zm-8 2v-6h2v6h1.17L12 13.67 9.83 11.5zm8 9v-2H5v2z"},Do={name:"upload",prefix:"eds",height:"24",width:"24",svgPathData:"M15 16.5v-6h4l-7-7-7 7h4v6zM12 6.33l2.17 2.17H13v6h-2v-6H9.83zm7 14.17v-2H5v2z"};var ko={name:"image",prefix:"eds",height:"24",width:"24",svgPathData:"M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 2v14H5V5zm-7.86 10.73 3-3.87L18 17H6l3-3.86z"};var Ao={name:"link",prefix:"eds",height:"24",width:"24",svgPathData:"M11 15H7c-1.65 0-3-1.35-3-3s1.35-3 3-3h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4zm6-8h-4v2h4c1.65 0 3 1.35 3 3s-1.35 3-3 3h-4v2h4c2.76 0 5-2.24 5-5s-2.24-5-5-5m-1 4H8v2h8z"};var Lo={name:"code",prefix:"eds",height:"24",width:"24",svgPathData:"m4.8 12 4.6 4.6L8 18l-6-6 6-6 1.4 1.4zm14.4 0-4.6 4.6L16 18l6-6-6-6-1.4 1.4z"};var $o={name:"format_strikethrough",prefix:"eds",height:"24",width:"24",svgPathData:"M6.85 8.575c0 .64.13 1.19.39 1.67.032.063.076.133.117.198l.033.052H12c-.64-.22-1.03-.45-1.41-.7-.49-.33-.74-.73-.74-1.21q0-.345.15-.66c.1-.21.25-.39.44-.55q.285-.225.72-.36c.29-.09.64-.13 1.03-.13.4 0 .76.06 1.06.16.3.11.55.25.75.44s.35.41.44.68c.1.26.15.54.15.85h3.01c0-.66-.13-1.26-.38-1.81s-.61-1.03-1.08-1.43a4.9 4.9 0 0 0-1.69-.94c-.67-.23-1.4-.34-2.21-.34-.79 0-1.52.1-2.18.29-.65.2-1.22.48-1.7.83q-.72.54-1.11 1.29c-.27.51-.4 1.06-.4 1.67M21 11.495v2.02h-3.87c.06.1.12.22.17.33.21.47.31 1.01.31 1.61 0 .64-.13 1.21-.38 1.71s-.61.93-1.07 1.27-1.02.6-1.67.79-1.38.28-2.18.28c-.48 0-.96-.05-1.44-.13q-.72-.135-1.38-.39a5.7 5.7 0 0 1-1.22-.65c-.38-.26-.7-.57-.98-.92-.28-.36-.49-.76-.65-1.21s-.24-1.03-.24-1.58h2.97c0 .45.11.9.25 1.21s.34.56.59.75.56.33.91.42.75.13 1.18.13c.38 0 .72-.05 1.01-.13.29-.09.52-.2.71-.35s.33-.33.42-.53c.09-.21.14-.43.14-.66 0-.26-.04-.49-.11-.69-.08-.21-.22-.4-.43-.57q-.315-.255-.87-.51a7 7 0 0 0-.269-.098c-.095-.033-.193-.067-.281-.102H3v-2z"};var So={name:"title",prefix:"eds",height:"24",width:"24",svgPathData:"M5 4.5v3h5.5v12h3v-12H19v-3z"};var Co={name:"format_quote",prefix:"eds",height:"24",width:"24",svgPathData:"M8.62 18H3.38l2-4H3V6h8v7.24zm4.76 0h5.24L21 13.24V6h-8v8h2.38zm4-2h-.76l2-4H15V8h4v4.76zm-10 0h-.76l2-4H5V8h4v4.76z"},Eo={name:"format_list_numbered",prefix:"eds",height:"24",width:"24",svgPathData:"M4.5 8h-1V5h-1V4h2zm0 9.5V17h-2v-1h3v4h-3v-1h2v-.5h-1v-1zm-2-6.5h1.8l-1.8 2.1v.9h3v-1H3.7l1.8-2.1V10h-3zm5-4V5h14v2zm0 12h14v-2h-14zm14-6h-14v-2h14z"},To={name:"format_list_bulleted",prefix:"eds",height:"24",width:"24",svgPathData:"M2.75 6c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5m0 6c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5m1.5 4.5c-.83 0-1.5.68-1.5 1.5s.68 1.5 1.5 1.5 1.5-.68 1.5-1.5-.67-1.5-1.5-1.5m17 2.5h-14v-2h14zm-14-6h14v-2h-14zm0-6V5h14v2z"};var Ro={name:"format_italics",prefix:"eds",height:"24",width:"24",svgPathData:"M10 5v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V5z"};var Oo={name:"format_clear",prefix:"eds",height:"24",width:"24",svgPathData:"m3 5.34 1.41-1.41 14.73 14.73-1.41 1.41-5.66-5.66-1.57 3.66h-3l2.47-5.76zm18-1.27v3h-5.79l-1.45 3.38-2.09-2.1.55-1.28h-1.83l-3-3z"},Io={name:"format_bold",prefix:"eds",height:"24",width:"24",svgPathData:"M15.225 11.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4h-6.25v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42m-5.6-4.29h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm0 9h3.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5h-3.5z"};var qo={name:"comment_more",prefix:"eds",height:"24",width:"24",svgPathData:"M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2m0 14H5.17L4 17.17V4h16zM9 9H7v2h2zm6 0h2v2h-2zm-2 0h-2v2h2z"};var Fo={name:"email",prefix:"eds",height:"24",width:"24",svgPathData:"M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zm-2 0-8 5-8-5zm-8 7L4 8v10h16V8z"};var No={name:"call",prefix:"eds",height:"24",width:"24",svgPathData:"M4 3h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.2-.19.45-.29.71-.29.1 0 .21.01.31.05 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1m2.54 2c.06.89.21 1.76.45 2.59l-1.2 1.2c-.41-1.2-.67-2.47-.76-3.79zm9.86 12.02c.85.24 1.72.39 2.6.45v1.49c-1.32-.09-2.59-.35-3.8-.75z"};var Bo={name:"comment_chat",prefix:"eds",height:"24",width:"24",svgPathData:"M4 2c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 2h16v12H5.17L4 17.17zm10 8H6v2h8zM6 9h12v2H6zm12-3H6v2h12z"};var Uo={name:"help_outline",prefix:"eds",height:"24",width:"24",svgPathData:"M2 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10S2 17.52 2 12m11 4v2h-2v-2zm-1 4c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8M8 10c0-2.21 1.79-4 4-4s4 1.79 4 4c0 1.283-.79 1.973-1.56 2.646C13.712 13.283 13 13.905 13 15h-2c0-1.821.942-2.543 1.77-3.178.65-.498 1.23-.943 1.23-1.822 0-1.1-.9-2-2-2s-2 .9-2 2z"},jo={name:"info_circle",prefix:"eds",height:"24",width:"24",svgPathData:"M12.01 22C17.53 22 22 17.52 22 12S17.53 2 12.01 2C6.48 2 2 6.48 2 12s4.48 10 10.01 10M13 9V7h-2v2zm0 8v-6h-2v6zm7-5c0-4.42-3.58-8-8-8s-8 3.58-8 8 3.58 8 8 8 8-3.58 8-8"};var Go={name:"table_chart",prefix:"eds",height:"24",width:"24",svgPathData:"M19.5 3h-15c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h15c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 2v3h-15V5zm-10 14h5v-9h-5zm-5-9h3v9h-3zm12 0v9h3v-9z"};var Ko={name:"play",prefix:"eds",height:"24",width:"24",svgPathData:"M19 12 8 19V5zm-3.73 0L10 8.64v6.72z"};var Wo={name:"pause",prefix:"eds",height:"24",width:"24",svgPathData:"M10 19H6V5h4zm4 0V5h4v14z"},Xo={name:"stop",prefix:"eds",height:"24",width:"24",svgPathData:"M6 6h12v12H6zm10 10V8H8v8z"};var Qo={name:"chevron_down",prefix:"eds",height:"24",width:"24",svgPathData:"m7.41 8.295 4.59 4.58 4.59-4.58L18 9.705l-6 6-6-6z"},Yo={name:"chevron_left",prefix:"eds",height:"24",width:"24",svgPathData:"M15.705 16.59 11.125 12l4.58-4.59L14.295 6l-6 6 6 6z"},Zo={name:"chevron_right",prefix:"eds",height:"24",width:"24",svgPathData:"m8.295 16.59 4.58-4.59-4.58-4.59L9.705 6l6 6-6 6z"},Jo={name:"chevron_up",prefix:"eds",height:"24",width:"24",svgPathData:"m7.41 15.705 4.59-4.58 4.59 4.58 1.41-1.41-6-6-6 6z"},ea={name:"arrow_back",prefix:"eds",height:"24",width:"24",svgPathData:"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"};var ta={name:"arrow_forward",prefix:"eds",height:"24",width:"24",svgPathData:"m12 4-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"};var oa={name:"arrow_drop_down",prefix:"eds",height:"24",width:"24",svgPathData:"m7 9.5 5 5 5-5z"},aa={name:"arrow_drop_up",prefix:"eds",height:"24",width:"24",svgPathData:"m7 14.5 5-5 5 5z"};var ra={name:"accessible",prefix:"eds",height:"24",width:"24",svgPathData:"M14 4c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2m-2 3c2.83 0 5.89-.3 8.5-1l.5 2c-1.86.5-4 .83-6 1v13h-2v-6h-2v6H9V9c-2-.17-4.14-.5-6-1l.5-2c2.61.7 5.67 1 8.5 1"};var Je=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},ja="fwc-icon",Ka=new Map,yi={accessible:ra,add:F1,alarm:to,apps:vo,arrow_back:ea,arrow_drop_down:oa,arrow_drop_up:aa,arrow_forward:ta,blocked:ro,calendar:oo,call:No,camera:zo,car:wo,check:Y1,check_circle_outlined:Z1,chevron_down:Qo,chevron_left:Yo,chevron_right:Zo,chevron_up:Jo,close:J1,code:Lo,comment_chat:Bo,comment_more:qo,computer:Po,copy:q1,delete_to_trash:X1,done:Q1,download:Vo,edit:I1,email:Fo,error_outlined:go,external_link:bo,face:lo,favorite_filled:j1,favorite_outlined:G1,filter_alt:O1,format_bold:Io,format_clear:Oo,format_italics:Ro,format_list_bulleted:To,format_list_numbered:Eo,format_quote:Co,format_strikethrough:$o,help_outline:Uo,home:uo,image:ko,info_circle:jo,launch:xo,link:Ao,list:R1,location:o1,lock:so,menu:mo,more_vertical:E1,notifications:fo,pause:Wo,person:ho,phone:_o,place:o1,play:Ko,redo:B1,refresh:U1,search:eo,settings:yo,share:ao,star_filled:K1,star_outlined:W1,stop:Xo,table_chart:Go,title:So,undo:N1,upload:Do,view_week:T1,visibility:io,visibility_off:no,warning_outlined:po,wifi:Mo,wifi_off:Ho,world:co};for(let[a,e]of Object.entries(yi))Ka.set(a,e);var Ga={xs:"16px",sm:"18px",md:"24px",lg:"32px",xl:"48px","x-small":"16px",small:"18px",medium:"24px",large:"32px","x-large":"48px"},le=class extends m{static{this.styles=u`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      line-height: 0;
      width: var(--fusion-icon-size, var(--fwc-icon-size, var(--_icon-size, 1.5em)));
      height: var(--fusion-icon-size, var(--fwc-icon-size, var(--_icon-size, 1.5em)));
      color: currentColor;
      flex-shrink: 0;
    }

    ::slotted(svg),
    svg {
      width: 100%;
      height: 100%;
      fill: currentColor;
      display: block;
    }
  `}resolveIconData(){if(this.data)return this.data;if(this.svgPathData)return{width:24,height:24,svgPathData:this.svgPathData};let e=this.name??this.icon;if(e)return Ka.get(e)}resolveDimension(){if(this.size===void 0||this.size===null||String(this.size)==="")return;if(typeof this.size=="number"&&Number.isFinite(this.size))return`${this.size}px`;let e=String(this.size),t=Number(e);return e!==""&&Number.isFinite(t)&&t>0?`${t}px`:Ga[this.size]??Ga.md}updated(e){if(e.has("size")){let t=this.resolveDimension();t?this.style.setProperty("--_icon-size",t):this.style.removeProperty("--_icon-size")}}render(){let e=this.resolveIconData(),t=!this.label;if(!e)return l`<slot></slot>`;let o=Array.isArray(e.svgPathData)?e.svgPathData:[e.svgPathData];return Ye`
      <svg
        part="svg"
        viewBox="0 0 ${e.width} ${e.height}"
        role=${this.label?"img":h}
        aria-label=${this.label??h}
        aria-hidden=${t?"true":h}
      >
        ${o.map(s=>Ye`<path fill-rule="evenodd" clip-rule="evenodd" d=${s}></path>`)}
      </svg>
    `}};Je([c({type:String,reflect:!0})],le.prototype,"name",void 0);Je([c({type:String,reflect:!0})],le.prototype,"icon",void 0);Je([c({attribute:!1})],le.prototype,"data",void 0);Je([c({type:String,attribute:"svg-path-data"})],le.prototype,"svgPathData",void 0);Je([c({reflect:!0})],le.prototype,"size",void 0);Je([c({type:String})],le.prototype,"type",void 0);Je([c({type:String})],le.prototype,"label",void 0);function L(){typeof customElements<"u"&&!customElements.get(ja)&&customElements.define(ja,le)}var de=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Wa="fwc-badge",xi=new Set(["x-small","small","medium","large"]),N=class extends m{constructor(){super(...arguments),this.tone="neutral",this.emphasis="subtle",this.size="md",this.circular=!1,this.clickable=!1,this.disabled=!1}static{this.styles=u`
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
  `}get isCircularMode(){return this.circular||this.color!==void 0||this.position!==void 0||this.value!==void 0||this.icon!==void 0||this.disabled||xi.has(this.size)||this.getAttribute("slot")==="badge"}willUpdate(e){super.willUpdate(e),e.has("disabled")&&this.disabled&&(this.clickable=!1,this.color="disabled"),this.icon&&L();let t=this.isCircularMode?"circular":"pill";this.getAttribute("data-mode")!==t&&this.setAttribute("data-mode",t)}renderCircularContent(){return this.size==="x-small"?l``:this.value?l`<slot name="value">${this.value}</slot>`:this.icon?l`<slot name="icon"><fwc-icon name=${_e(this.icon)}></fwc-icon></slot>`:l`<slot></slot>`}render(){return(this.isCircularMode?"circular":"pill")==="circular"?l`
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
      `:l`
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
    `}};de([c({type:String,reflect:!0})],N.prototype,"tone",void 0);de([c({type:String,reflect:!0})],N.prototype,"emphasis",void 0);de([c({type:String,reflect:!0})],N.prototype,"size",void 0);de([c({type:String,reflect:!0})],N.prototype,"color",void 0);de([c({type:String,reflect:!0})],N.prototype,"position",void 0);de([c({type:String})],N.prototype,"value",void 0);de([c({type:String,reflect:!0})],N.prototype,"icon",void 0);de([c({type:Boolean,reflect:!0})],N.prototype,"circular",void 0);de([c({type:Boolean,reflect:!0})],N.prototype,"clickable",void 0);de([c({type:Boolean,reflect:!0})],N.prototype,"disabled",void 0);function Xa(){typeof customElements<"u"&&!customElements.get(Wa)&&customElements.define(Wa,N)}Xa();var et=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Qa="fwc-card";function sa(a,e){for(let t of a.children)if(t.getAttribute("slot")===e)return!0;return!1}function wi(a){for(let e of a.childNodes)if(e instanceof Element){if(!e.hasAttribute("slot"))return!0}else if(e.nodeType===Node.TEXT_NODE&&(e.textContent?.trim().length??0)>0)return!0;return!1}var he=class extends m{constructor(){super(...arguments),this.variant="default",this.elevation="none",this.padding="md",this.interactive=!1,this.clickable=!1}static{this.styles=u`
    :host {
      display: block;
      font-family: inherit;
      --_card-pad-y: var(--eds-spacing-inset-md-vertical-squared, 1rem);
      --_card-pad-x: var(--eds-spacing-inset-md-horizontal, 1rem);
    }

    :host([padding='none']) {
      --_card-pad-y: 0;
      --_card-pad-x: 0;
    }

    :host([padding='sm']) {
      --_card-pad-y: var(--eds-spacing-inset-sm-vertical-squared, 0.75rem);
      --_card-pad-x: var(--eds-spacing-inset-sm-horizontal, 0.75rem);
    }

    :host([padding='lg']) {
      --_card-pad-y: var(--eds-spacing-inset-lg-vertical-squared, 1.25rem);
      --_card-pad-x: var(--eds-spacing-inset-lg-horizontal, 1.25rem);
    }

    .card {
      display: flex;
      flex-direction: column;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      overflow: hidden;
      box-sizing: border-box;
      transition:
        border-color 140ms ease,
        box-shadow 140ms ease,
        background-color 140ms ease;
    }

    /* ── Semantic variants ── */
    .card[data-variant='info'] {
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      border-color: var(--eds-color-border-info-subtle, #8cc3df);
    }

    .card[data-variant='warning'] {
      background-color: var(--eds-color-bg-warning-surface, #ffe7d6);
      border-color: var(--eds-color-border-warning-subtle, #f7b87a);
    }

    .card[data-variant='danger'] {
      background-color: var(--eds-color-bg-danger-surface, #ffc1c1);
      border-color: var(--eds-color-border-danger-subtle, #f29a9a);
    }

    .card[data-variant='success'] {
      background-color: var(--eds-color-bg-success-surface, #e6faec);
      border-color: var(--eds-color-border-success-subtle, #8ed89a);
    }

    /* ── Elevation ── */
    .card[data-elevation='raised'] {
      box-shadow: var(
        --eds-elevation-low,
        0px 1px 8px 0px rgba(0, 0, 0, 0.2),
        0px 4px 8px 3px rgba(0, 0, 0, 0.12)
      );
    }

    .card[data-elevation='overlay'] {
      box-shadow: var(
        --eds-elevation-high,
        0px 4px 12px 0px rgba(0, 0, 0, 0.2),
        0px 12px 16px 6px rgba(0, 0, 0, 0.12)
      );
    }

    /* ── Interactive affordance ── */
    .card[data-interactive] {
      cursor: pointer;
    }

    .card[data-interactive]:hover {
      border-color: var(--eds-color-border-accent-strong, #21767e);
    }

    .card[data-interactive]:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #6fb6e9);
      outline-offset: 2px;
    }

    /* ── Sections ── */
    .media[hidden],
    .header[hidden],
    .body[hidden],
    .actions[hidden] {
      display: none;
    }

    .media ::slotted(*) {
      display: block;
      width: 100%;
    }

    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 0.75rem);
      padding-block-start: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }

    .header-titles {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-4xs, 0.125rem);
      min-width: 0;
    }

    .heading {
      margin: 0;
      font-size: var(--eds-typography-header-md-font-size, 1rem);
      line-height: var(--eds-typography-header-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-header-md-font-weight-bolder, 500);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .subheading {
      margin: 0;
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      line-height: var(--eds-typography-ui-body-sm-line-height-default, 1rem);
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .body {
      flex: 1 1 auto;
      padding-block: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }

    .actions {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      padding-block-end: var(--_card-pad-y);
      padding-inline: var(--_card-pad-x);
    }
  `}get isInteractive(){return this.interactive||this.clickable}handleSlotChange(){this.requestUpdate()}emitClick(e){if(!this.isInteractive)return;let t={variant:this.variant,originalEvent:e};this.dispatchEvent(new CustomEvent("fusion-click",{detail:t,bubbles:!0,composed:!0}))}handleClick(e){this.emitClick(e)}handleKeyDown(e){!this.isInteractive||e.target!==e.currentTarget||(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.emitClick(e))}render(){let e=sa(this,"media"),t=sa(this,"header"),o=wi(this),s=sa(this,"actions"),r=t||!!this.heading||!!this.subheading,i=this.isInteractive;return l`
      <div
        class="card"
        part="card"
        data-variant=${this.variant}
        data-elevation=${this.elevation}
        ?data-interactive=${i}
        role=${i?"button":h}
        tabindex=${i?"0":h}
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <div class="media" part="media" ?hidden=${!e}>
          <slot name="media" @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="header" part="header" ?hidden=${!r}>
          <slot name="header" @slotchange=${this.handleSlotChange}>
            <div class="header-titles">
              ${this.heading?l`<h3 class="heading" part="heading">${this.heading}</h3>`:h}
              ${this.subheading?l`<p class="subheading" part="subheading">${this.subheading}</p>`:h}
            </div>
          </slot>
        </div>

        <div class="body" part="body" ?hidden=${!o&&(r||e||s)}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!s}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};et([c({type:String,reflect:!0})],he.prototype,"variant",void 0);et([c({type:String,reflect:!0})],he.prototype,"elevation",void 0);et([c({type:String,reflect:!0})],he.prototype,"padding",void 0);et([c({type:Boolean,reflect:!0})],he.prototype,"interactive",void 0);et([c({type:Boolean,reflect:!0})],he.prototype,"clickable",void 0);et([c({type:String})],he.prototype,"heading",void 0);et([c({type:String})],he.prototype,"subheading",void 0);function Ya(){typeof customElements<"u"&&!customElements.get(Qa)&&customElements.define(Qa,he)}Ya();var St=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Za="fwc-empty-state",zi={info:"info_circle",warning:"warning_outlined",danger:"error_outlined"};function Ja(a,e){for(let t of a.children)if(t.getAttribute("slot")===e)return!0;return!1}function _i(a){for(let e of a.childNodes)if(e instanceof Element){if(!e.hasAttribute("slot"))return!0}else if(e.nodeType===Node.TEXT_NODE&&(e.textContent?.trim().length??0)>0)return!0;return!1}var Ee=class extends m{constructor(){super(...arguments),this.heading="",this.description="",this.variant="neutral",this.compact=!1}static{this.styles=u`
    :host {
      display: block;
      font-family: inherit;
    }

    [hidden] {
      display: none;
    }

    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: var(--eds-spacing-vertical-sm, 0.75rem);
      padding-block: var(--fusion-empty-state-pad-y, 2.5rem);
      padding-inline: var(--fusion-empty-state-pad-x, 1.5rem);
      border-radius: var(
        --fusion-empty-state-radius,
        var(--eds-spacing-border-radius-rounded, 0.5rem)
      );
      border: 1px dashed var(--eds-color-border-neutral-subtle, #d4d4d4);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      box-sizing: border-box;
      --_es-icon-bg: var(--eds-color-bg-neutral-fill-muted-default, #e1e1e1);
      --_es-icon-color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .container[data-compact] {
      gap: var(--eds-spacing-vertical-xs, 0.5rem);
      padding-block: var(--fusion-empty-state-compact-pad-y, 1.25rem);
      padding-inline: var(--fusion-empty-state-compact-pad-x, 1rem);
    }

    .container[data-variant='info'] {
      border-color: var(--eds-color-border-info-subtle, #8cc3df);
      --_es-icon-bg: var(--eds-color-bg-info-surface, #d5eaf4);
      --_es-icon-color: var(--eds-color-text-info-subtle, #004f75);
    }

    .container[data-variant='warning'] {
      border-color: var(--eds-color-border-warning-subtle, #f7b87a);
      --_es-icon-bg: var(--eds-color-bg-warning-surface, #ffe7d6);
      --_es-icon-color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .container[data-variant='danger'] {
      border-color: var(--eds-color-border-danger-subtle, #f29a9a);
      --_es-icon-bg: var(--eds-color-bg-danger-surface, #ffc1c1);
      --_es-icon-color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .icon-wrap {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: 9999px;
      background-color: var(--_es-icon-bg);
      color: var(--_es-icon-color);
      flex-shrink: 0;
      --fusion-icon-size: 24px;
    }

    .container[data-compact] .icon-wrap {
      width: 36px;
      height: 36px;
      --fusion-icon-size: 18px;
    }

    .heading {
      margin: 0;
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      font-size: var(--eds-typography-header-lg-font-size, 1.125rem);
      line-height: var(--eds-typography-header-lg-line-height-default, 1.5rem);
      font-weight: 600;
    }

    .container[data-compact] .heading {
      font-size: var(--eds-typography-ui-body-lg-font-size, 0.95rem);
      line-height: 1.35rem;
    }

    .description {
      margin: 0;
      max-width: 46ch;
      color: var(--eds-color-text-neutral-subtle, #565656);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.35rem);
    }

    .container[data-compact] .description {
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.8125rem);
    }

    .body {
      max-width: 48ch;
      color: var(--eds-color-text-neutral-subtle, #565656);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.35rem);
    }

    .actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      margin-top: var(--eds-spacing-vertical-2xs, 0.25rem);
    }
  `}handleSlotChange(){this.requestUpdate()}render(){let e=this.icon||zi[this.variant],o=Ja(this,"icon")||!!e,s=_i(this),r=Ja(this,"actions"),i=this.variant==="danger"?"alert":"status";return l`
      <div
        class="container"
        part="container"
        role=${i}
        data-variant=${this.variant}
        ?data-compact=${this.compact}
      >
        <div class="icon-wrap" part="icon" ?hidden=${!o}>
          <slot name="icon" @slotchange=${this.handleSlotChange}>
            ${e?l`<fwc-icon name=${e}></fwc-icon>`:h}
          </slot>
        </div>

        ${this.heading?l`<h3 class="heading" part="heading">${this.heading}</h3>`:h}

        ${this.description?l`<p class="description" part="description">${this.description}</p>`:h}

        <div class="body" part="body" ?hidden=${!s}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!r}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}};St([c({type:String})],Ee.prototype,"heading",void 0);St([c({type:String})],Ee.prototype,"description",void 0);St([c({type:String,reflect:!0})],Ee.prototype,"icon",void 0);St([c({type:String,reflect:!0})],Ee.prototype,"variant",void 0);St([c({type:Boolean,reflect:!0})],Ee.prototype,"compact",void 0);function er(){L(),typeof customElements<"u"&&!customElements.get(Za)&&customElements.define(Za,Ee)}er();var Ct=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},tr="fwc-table",Te=class extends m{constructor(){super(...arguments),this.dense=!1,this.striped=!1,this.stickyHeader=!1,this.bordered=!1,this.caption=""}static{this.styles=u`
    :host {
      display: flex;
      flex-direction: column;
      width: 100%;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      --_fwc-table-cell-padding-y: var(--fwc-table-cell-padding-y, 0.75rem);
      --_fwc-table-cell-padding-x: var(--fwc-table-cell-padding-x, 1rem);
      --_fwc-table-header-padding-y: var(--fwc-table-header-padding-y, 0.75rem);
      --_fwc-table-font-size: var(--fwc-table-font-size, 0.875rem);
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-surface, #ffffff);
      --_fwc-table-header-position: static;
      --_fwc-table-header-z-index: auto;
      --_fwc-table-header-shadow: none;
      --_fwc-table-cell-border-inline: none;
    }

    :host([dense]) {
      --_fwc-table-cell-padding-y: var(--fwc-table-dense-cell-padding-y, 0.375rem);
      --_fwc-table-cell-padding-x: var(--fwc-table-dense-cell-padding-x, 0.75rem);
      --_fwc-table-header-padding-y: var(--fwc-table-dense-header-padding-y, 0.5rem);
      --_fwc-table-font-size: var(--fwc-table-dense-font-size, 0.8125rem);
    }

    :host([striped]) {
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    :host([sticky-header]) {
      --_fwc-table-header-position: sticky;
      --_fwc-table-header-z-index: 2;
      --_fwc-table-header-shadow: inset 0 -1px 0 var(--eds-color-border-neutral-medium, #bebebe);
    }

    :host([bordered]) {
      --_fwc-table-cell-border-inline: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .caption {
      flex: 0 0 auto;
      padding: 0 0 var(--eds-spacing-vertical-xs, 0.5rem) 0;
      font-size: 0.875rem;
      font-weight: 600;
      line-height: 1.4;
      color: var(--eds-color-text-neutral-subtle, #565656);
      text-align: left;
    }

    .scroll-container {
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      max-height: var(--fwc-table-max-height, none);
      overflow: auto;
      box-sizing: border-box;
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
    }

    .table {
      display: table;
      width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: var(--_fwc-table-font-size);
      line-height: 1.43;
    }

    slot {
      display: contents;
    }
  `}render(){let e=this.caption.trim().length>0;return l`
      ${e?l`<div id="caption" class="caption" part="caption">${this.caption}</div>`:h}
      <div class="scroll-container" part="scroll-container">
        <div
          class="table"
          part="table"
          role="table"
          aria-labelledby=${e?"caption":h}
        >
          <slot></slot>
        </div>
      </div>
    `}};Ct([c({type:Boolean,reflect:!0})],Te.prototype,"dense",void 0);Ct([c({type:Boolean,reflect:!0})],Te.prototype,"striped",void 0);Ct([c({type:Boolean,reflect:!0,attribute:"sticky-header"})],Te.prototype,"stickyHeader",void 0);Ct([c({type:Boolean,reflect:!0})],Te.prototype,"bordered",void 0);Ct([c({type:String,reflect:!0})],Te.prototype,"caption",void 0);function or(){typeof customElements<"u"&&!customElements.get(tr)&&customElements.define(tr,Te)}var ar="fwc-table-body",ia=class extends m{static{this.styles=u`
    :host {
      display: table-row-group;
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","rowgroup")}render(){return l`<slot></slot>`}};function rr(){typeof customElements<"u"&&!customElements.get(ar)&&customElements.define(ar,ia)}var ir=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},sr="fwc-table-cell",Et=class extends m{constructor(){super(...arguments),this.align="left",this.numeric=!1}static{this.styles=u`
    :host {
      display: table-cell;
      vertical-align: middle;
      box-sizing: border-box;
      padding: var(--_fwc-table-cell-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      font-size: var(--_fwc-table-font-size, 0.875rem);
      line-height: 1.43;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      background-color: var(--_fwc-table-row-bg, var(--eds-color-bg-neutral-surface, #ffffff));
      border-bottom: var(
        --_fwc-table-cell-border-bottom,
        1px solid var(--eds-color-border-neutral-subtle, #dcdcdc)
      );
      border-inline-end: var(--_fwc-table-cell-border-inline, none);
      text-align: left;
    }

    :host(:last-child) {
      border-inline-end: none;
    }

    :host([align='center']) {
      text-align: center;
    }

    :host([align='right']) {
      text-align: right;
    }

    :host([numeric]) {
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","cell")}render(){return l`<slot></slot>`}};ir([c({type:String,reflect:!0})],Et.prototype,"align",void 0);ir([c({type:Boolean,reflect:!0})],Et.prototype,"numeric",void 0);function nr(){typeof customElements<"u"&&!customElements.get(sr)&&customElements.define(sr,Et)}var cr="fwc-table-head",na=class extends m{static{this.styles=u`
    :host {
      display: table-header-group;
      --_fwc-table-stripe-bg: var(--eds-color-bg-neutral-canvas, #f7f7f7);
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","rowgroup")}render(){return l`<slot></slot>`}};function lr(){typeof customElements<"u"&&!customElements.get(cr)&&customElements.define(cr,na)}var a1=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},dr="fwc-table-header-cell",tt=class extends m{constructor(){super(...arguments),this.sortable=!1,this.sortDirection="none",this.align="left",this.column="",this.handleClick=()=>{this.triggerSort()},this.handleKeyDown=e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.triggerSort())}}static{this.styles=u`
    :host {
      display: table-cell;
      vertical-align: middle;
      box-sizing: border-box;
      position: var(--_fwc-table-header-position, static);
      top: 0;
      z-index: var(--_fwc-table-header-z-index, auto);
      box-shadow: var(--_fwc-table-header-shadow, none);
      background-color: var(--eds-color-bg-neutral-canvas, #f7f7f7);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: var(--_fwc-table-font-size, 0.875rem);
      font-weight: 600;
      line-height: 1.35;
      text-align: left;
      white-space: nowrap;
      border-bottom: 1px solid var(--eds-color-border-neutral-medium, #bebebe);
      border-inline-end: var(--_fwc-table-cell-border-inline, none);
      padding: var(--_fwc-table-header-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host(:last-child) {
      border-inline-end: none;
    }

    :host([sortable]) {
      padding: 0;
    }

    :host([align='center']) {
      text-align: center;
    }

    :host([align='right']) {
      text-align: right;
    }

    .content {
      display: inline-flex;
      align-items: center;
      gap: 0.375rem;
    }

    .sort-button {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 0.375rem;
      width: 100%;
      height: 100%;
      margin: 0;
      padding: var(--_fwc-table-header-padding-y, 0.75rem) var(--_fwc-table-cell-padding-x, 1rem);
      border: 0;
      background: transparent;
      color: inherit;
      font: inherit;
      letter-spacing: inherit;
      text-align: inherit;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      box-sizing: border-box;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host([align='center']) .sort-button {
      justify-content: center;
    }

    :host([align='right']) .sort-button {
      /* row-reverse flips the main axis so flex-start aligns flush right */
      justify-content: flex-start;
      flex-direction: row-reverse;
    }

    .sort-button:hover {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #e8e8e8);
    }

    .sort-button:focus-visible {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -2px;
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
    }

    :host([sort-direction='ascending']) .sort-button,
    :host([sort-direction='descending']) .sort-button {
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    .sort-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1rem;
      height: 1rem;
      flex: 0 0 auto;
      opacity: 0.45;
      transition: opacity 120ms ease;
    }

    .sort-button:hover .sort-icon {
      opacity: 0.85;
    }

    :host([sort-direction='ascending']) .sort-icon,
    :host([sort-direction='descending']) .sort-icon {
      opacity: 1;
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    .sort-icon svg {
      width: 1rem;
      height: 1rem;
      display: block;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","columnheader"),this.syncAria()}willUpdate(){this.syncAria()}syncAria(){this.sortable?this.setAttribute("aria-sort",this.sortDirection):this.removeAttribute("aria-sort")}resolveColumnName(){let e=this.column.trim();return e.length>0?e:this.textContent?.trim()??""}triggerSort(){if(!this.sortable)return;let e=this.sortDirection==="ascending"?"descending":"ascending";this.sortDirection=e,this.dispatchEvent(new CustomEvent("sort",{detail:{column:this.resolveColumnName(),direction:e},bubbles:!0,composed:!0}))}renderSortIcon(){return this.sortDirection==="ascending"?Ye`
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3.25L12.25 7.75H3.75L8 3.25Z" fill="currentColor" />
          <path d="M8 12.75L4.5 9.25H11.5L8 12.75Z" fill="currentColor" opacity="0.25" />
        </svg>
      `:this.sortDirection==="descending"?Ye`
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M8 3.25L11.5 6.75H4.5L8 3.25Z" fill="currentColor" opacity="0.25" />
          <path d="M8 12.75L3.75 8.25H12.25L8 12.75Z" fill="currentColor" />
        </svg>
      `:Ye`
      <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 3.25L11.5 6.75H4.5L8 3.25Z" fill="currentColor" />
        <path d="M8 12.75L4.5 9.25H11.5L8 12.75Z" fill="currentColor" />
      </svg>
    `}render(){return this.sortable?l`
      <button
        type="button"
        class="sort-button"
        part="sort-button"
        @click=${this.handleClick}
        @keydown=${this.handleKeyDown}
      >
        <span class="label" part="label">
          <slot></slot>
        </span>
        <span class="sort-icon" part="sort-icon" aria-hidden="true">
          ${this.renderSortIcon()}
        </span>
      </button>
    `:l`
        <span class="content" part="label">
          <slot></slot>
        </span>
      `}};a1([c({type:Boolean,reflect:!0})],tt.prototype,"sortable",void 0);a1([c({type:String,reflect:!0,attribute:"sort-direction"})],tt.prototype,"sortDirection",void 0);a1([c({type:String,reflect:!0})],tt.prototype,"align",void 0);a1([c({type:String,reflect:!0})],tt.prototype,"column",void 0);function hr(){typeof customElements<"u"&&!customElements.get(dr)&&customElements.define(dr,tt)}var gr=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},pr="fwc-table-row",Tt=class extends m{constructor(){super(...arguments),this.selected=!1,this.interactive=!1}static{this.styles=u`
    :host {
      display: table-row;
      --_fwc-table-row-bg: var(--eds-color-bg-neutral-surface, #ffffff);
      background-color: var(--_fwc-table-row-bg);
      transition: background-color 120ms ease;
    }

    :host(:nth-child(even)) {
      --_fwc-table-row-bg: var(
        --_fwc-table-stripe-bg,
        var(--eds-color-bg-neutral-surface, #ffffff)
      );
    }

    :host(:last-child) {
      --_fwc-table-cell-border-bottom: none;
    }

    :host([interactive]) {
      cursor: pointer;
    }

    :host([interactive]:hover) {
      --_fwc-table-row-bg: var(--eds-color-bg-neutral-fill-muted-hover, #e8e8e8);
    }

    :host([selected]) {
      --_fwc-table-row-bg: var(--eds-color-bg-accent-fill-muted-default, #deedee);
    }

    :host([selected][interactive]:hover) {
      --_fwc-table-row-bg: var(--eds-color-bg-accent-fill-muted-hover, #c9e1e2);
    }

    slot {
      display: contents;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","row"),this.syncAria()}willUpdate(){this.syncAria()}syncAria(){this.selected?this.setAttribute("aria-selected","true"):this.removeAttribute("aria-selected")}render(){return l`<slot></slot>`}};gr([c({type:Boolean,reflect:!0})],Tt.prototype,"selected",void 0);gr([c({type:Boolean,reflect:!0})],Tt.prototype,"interactive",void 0);function fr(){typeof customElements<"u"&&!customElements.get(pr)&&customElements.define(pr,Tt)}or();lr();rr();fr();hr();nr();var Me=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},mr="fwc-typography",Mi={h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",h6:"h6",ingress:"p",body_short:"p",body_long:"p",body_short_bold:"p",body_short_italic:"p",body_short_link:"p",body_long_bold:"p",body_long_italic:"p",body_long_link:"p",caption:"span",overline:"span",meta:"span"},K=class extends m{constructor(){super(...arguments),this.variant="body_short",this.bold=!1,this.italic=!1,this.noWrap=!1,this.nowrap=!1}static{this.styles=u`
    :host {
      display: block;
      margin: 0;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host([data-inline]) {
      display: inline;
    }

    :host([no-wrap]),
    :host([nowrap]),
    :host([lines]) {
      display: block;
    }

    .text {
      margin: 0;
      padding: 0;
      font-family: inherit;
      color: inherit;
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-ui-body-md-font-weight-normal, 400);
      letter-spacing: var(--eds-typography-ui-body-md-tracking-normal, 0);
    }

    /* ── Variants ── */
    .text[data-variant='h1'] {
      font-size: var(--eds-typography-header-4xl-font-size, 2rem);
      line-height: var(--eds-typography-header-5xl-line-height-default, 2.25rem);
      font-weight: var(--eds-typography-header-4xl-font-weight-normal, 400);
    }

    .text[data-variant='h2'] {
      font-size: var(--eds-typography-header-3xl-font-size, 1.75rem);
      line-height: var(--eds-typography-header-3xl-line-height-default, 2rem);
      font-weight: var(--eds-typography-header-3xl-font-weight-normal, 400);
    }

    .text[data-variant='h3'] {
      font-size: var(--eds-typography-header-2xl-font-size, 1.5rem);
      line-height: var(--eds-typography-header-2xl-line-height-default, 1.75rem);
      font-weight: var(--eds-typography-header-2xl-font-weight-normal, 400);
    }

    .text[data-variant='h4'] {
      font-size: var(--eds-typography-header-xl-font-size, 1.3125rem);
      line-height: var(--eds-typography-header-xl-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-header-xl-font-weight-normal, 400);
    }

    .text[data-variant='h5'] {
      font-size: var(--eds-typography-header-lg-font-size, 1.125rem);
      line-height: var(--eds-typography-header-lg-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-header-lg-font-weight-bolder, 500);
    }

    .text[data-variant='h6'] {
      font-size: var(--eds-typography-header-md-font-size, 1rem);
      line-height: var(--eds-typography-header-md-line-height-default, 1.25rem);
      font-weight: var(--eds-typography-header-md-font-weight-bolder, 500);
    }

    .text[data-variant='ingress'] {
      font-size: var(--eds-typography-ui-body-xl-font-size, 1.125rem);
      line-height: var(--eds-typography-ui-body-xl-line-height-default, 1.5rem);
      font-weight: var(--eds-typography-ui-body-xl-font-weight-normal, 400);
    }

    .text[data-variant='body_short'],
    .text[data-variant='body_short_bold'],
    .text[data-variant='body_short_italic'],
    .text[data-variant='body_short_link'] {
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
    }

    .text[data-variant='body_long'],
    .text[data-variant='body_long_bold'],
    .text[data-variant='body_long_italic'],
    .text[data-variant='body_long_link'] {
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-lg-line-height-default, 1.5rem);
    }

    .text[data-variant='body_short_bold'],
    .text[data-variant='body_long_bold'] {
      font-weight: 700;
    }

    .text[data-variant='body_short_italic'],
    .text[data-variant='body_long_italic'] {
      font-style: italic;
    }

    .text[data-variant='body_short_link'],
    .text[data-variant='body_long_link'] {
      color: var(--eds-color-text-link, #0070a9);
      text-decoration: underline;
    }

    .text[data-variant='caption'] {
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      line-height: var(--eds-typography-ui-body-sm-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-sm-font-weight-bolder, 500);
    }

    .text[data-variant='overline'] {
      font-size: var(--eds-typography-ui-body-xs-font-size, 0.656rem);
      line-height: var(--eds-typography-ui-body-xs-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-xs-font-weight-bolder, 500);
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .text[data-variant='meta'] {
      font-size: var(--eds-typography-ui-body-xs-font-size, 0.656rem);
      line-height: var(--eds-typography-ui-body-xs-line-height-default, 1rem);
      font-weight: var(--eds-typography-ui-body-xs-font-weight-normal, 400);
    }

    /* ── Semantic colors (step-12 colored text for Light & Dark WCAG contrast) ── */
    .text[data-tone='default'],
    .text[data-tone='strong'] {
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .text[data-tone='subtle'] {
      color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .text[data-tone='primary'],
    .text[data-tone='accent'] {
      color: var(--eds-color-text-accent-subtle, #1f6369);
    }

    .text[data-tone='danger'] {
      color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .text[data-tone='warning'] {
      color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .text[data-tone='success'] {
      color: var(--eds-color-text-success-subtle, #206b2e);
    }

    .text[data-tone='disabled'] {
      color: var(--eds-color-text-disabled, #aeaeae);
    }

    /* ── Modifiers ── */
    :host([bold]) .text {
      font-weight: 700;
    }

    :host([italic]) .text {
      font-style: italic;
    }

    :host([no-wrap]) .text,
    :host([nowrap]) .text {
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .text[data-clamped] {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: var(--_fwc-lines);
      overflow: hidden;
    }
  `}resolveTag(){return this.as?this.as:Mi[this.variant]??"p"}resolveTone(){let e=this.tone??this.color;if(e)return e;if(!(this.variant==="body_short_link"||this.variant==="body_long_link"))return"default"}willUpdate(){let e=this.resolveTag(),t=this.lines,o=typeof t=="number"&&Number.isFinite(t)&&t>0,s=e==="span"&&!this.noWrap&&!this.nowrap&&!o;this.toggleAttribute("data-inline",s)}render(){let e=this.resolveTag(),t=this.resolveTone(),o=this.lines,s=typeof o=="number"&&Number.isFinite(o)&&o>0,r=s?`--_fwc-lines: ${Math.floor(o)};`:"",i=l`<slot></slot>`;switch(e){case"h1":return l`<h1 class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</h1>`;case"h2":return l`<h2 class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</h2>`;case"h3":return l`<h3 class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</h3>`;case"h4":return l`<h4 class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</h4>`;case"h5":return l`<h5 class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</h5>`;case"h6":return l`<h6 class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</h6>`;case"span":return l`<span class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</span>`;case"div":return l`<div class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</div>`;default:return l`<p class="text" part="text" data-variant=${this.variant} data-tone=${t??""} ?data-clamped=${s} style=${r}>${i}</p>`}}};Me([c({type:String,reflect:!0})],K.prototype,"variant",void 0);Me([c({type:String,reflect:!0})],K.prototype,"as",void 0);Me([c({type:String,reflect:!0})],K.prototype,"color",void 0);Me([c({type:String,reflect:!0})],K.prototype,"tone",void 0);Me([c({type:Boolean,reflect:!0})],K.prototype,"bold",void 0);Me([c({type:Boolean,reflect:!0})],K.prototype,"italic",void 0);Me([c({type:Number,reflect:!0})],K.prototype,"lines",void 0);Me([c({type:Boolean,reflect:!0,attribute:"no-wrap"})],K.prototype,"noWrap",void 0);Me([c({type:Boolean,reflect:!0})],K.prototype,"nowrap",void 0);function vr(){typeof customElements<"u"&&!customElements.get(mr)&&customElements.define(mr,K)}vr();var r1=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},ur="visual-review-checks-table",pt=class extends m{constructor(){super(...arguments),this.checks=[],this.sortColumn=null,this.sortDirection="ascending"}static{this.styles=u`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-sm, 12px);
      min-width: 0;
      font-family: inherit;
    }

    .summary-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      flex-wrap: wrap;
    }

    .summary-badges {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      flex-wrap: wrap;
    }

    code {
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.78rem;
      padding: 1px 6px;
      border-radius: 4px;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }
  `}handleSort(e){let t=e.detail.column;(t==="name"||t==="status"||t==="duration")&&(this.sortColumn=t,this.sortDirection=e.detail.direction)}getSortedChecks(){if(!this.sortColumn)return this.checks;let e=this.sortDirection==="ascending"?1:-1;return[...this.checks].sort((t,o)=>{switch(this.sortColumn){case"status":return t.status.localeCompare(o.status)*e;case"duration":return((t.durationMs??0)-(o.durationMs??0))*e;default:return t.name.localeCompare(o.name)*e}})}render(){if(this.checks.length===0)return l`
        <fwc-empty-state
          icon="info_circle"
          heading="No interaction checks recorded"
          description="This entry has no automated Playwright interaction records."
        ></fwc-empty-state>
      `;let e=this.checks.filter(r=>r.status==="passed").length,t=this.checks.length-e,o=this.checks.reduce((r,i)=>r+(i.durationMs??0),0),s=this.getSortedChecks();return l`
      <fwc-card padding="sm">
        <div class="summary-row">
          <div class="summary-badges">
            <fwc-badge tone="success" size="sm">${e} Passed</fwc-badge>
            ${t>0?l`<fwc-badge tone="danger" size="sm">${t} Failed</fwc-badge>`:h}
            <fwc-typography variant="caption" tone="subtle">
              Total duration: ${o} ms
            </fwc-typography>
          </div>
          <fwc-typography variant="caption" tone="subtle">
            Functional assertions run in headless Chromium
          </fwc-typography>
        </div>
      </fwc-card>

      <fwc-table striped dense sticky-header @sort=${this.handleSort}>
        <fwc-table-head>
          <fwc-table-row>
            <fwc-table-header-cell
              sortable
              column="name"
              sort-direction=${this.sortColumn==="name"?this.sortDirection:"none"}
            >
              Check
            </fwc-table-header-cell>
            <fwc-table-header-cell
              sortable
              column="status"
              sort-direction=${this.sortColumn==="status"?this.sortDirection:"none"}
            >
              Status
            </fwc-table-header-cell>
            <fwc-table-header-cell
              sortable
              align="right"
              column="duration"
              sort-direction=${this.sortColumn==="duration"?this.sortDirection:"none"}
            >
              Duration
            </fwc-table-header-cell>
            <fwc-table-header-cell>Details</fwc-table-header-cell>
          </fwc-table-row>
        </fwc-table-head>
        <fwc-table-body>
          ${s.map(r=>l`
              <fwc-table-row>
                <fwc-table-cell>
                  <fwc-typography variant="body_short" as="span" bold>
                    ${r.name}
                  </fwc-typography>
                </fwc-table-cell>
                <fwc-table-cell>
                  <fwc-badge tone=${r.status==="passed"?"success":"danger"} size="sm">
                    ${r.status==="passed"?"\u2713 Passed":"\u2715 Failed"}
                  </fwc-badge>
                </fwc-table-cell>
                <fwc-table-cell align="right">
                  <code>${r.durationMs??0} ms</code>
                </fwc-table-cell>
                <fwc-table-cell>
                  <fwc-typography variant="body_short" as="span" tone="subtle">
                    ${r.detail??"\u2014"}
                  </fwc-typography>
                </fwc-table-cell>
              </fwc-table-row>
            `)}
        </fwc-table-body>
      </fwc-table>
    `}};r1([c({attribute:!1})],pt.prototype,"checks",void 0);r1([V()],pt.prototype,"sortColumn",void 0);r1([V()],pt.prototype,"sortDirection",void 0);pt=r1([Ce(ur)],pt);var He=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},br="fwc-icon-button",W=class extends m{constructor(){super(...arguments),this.color="primary",this.size="medium",this.rounded=!1,this.disabled=!1,this.type="button"}static{this.styles=u`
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
  `}handleClick(){this.disabled||this.dispatchEvent(new CustomEvent("fusion-click",{detail:{icon:this.icon},bubbles:!0,composed:!0}))}renderInner(){return this.icon?l`<fwc-icon name=${this.icon}></fwc-icon>`:l`<slot></slot>`}render(){let e=this.label??(this.icon?`${this.icon} button`:void 0);return this.href&&!this.disabled?l`
        <a
          class="control"
          part="button"
          href=${this.href}
          target=${this.target??h}
          rel=${this.target==="_blank"?"noopener noreferrer":h}
          data-color=${this.color}
          data-size=${this.size}
          aria-label=${e??h}
          @click=${this.handleClick}
        >
          ${this.renderInner()}
        </a>
      `:l`
      <button
        class="control"
        part="button"
        type=${this.type}
        data-color=${this.color}
        data-size=${this.size}
        ?disabled=${this.disabled}
        aria-label=${e??h}
        @click=${this.handleClick}
      >
        ${this.renderInner()}
      </button>
    `}};He([c({type:String})],W.prototype,"icon",void 0);He([c({type:String})],W.prototype,"href",void 0);He([c({type:String})],W.prototype,"target",void 0);He([c({type:String,reflect:!0})],W.prototype,"color",void 0);He([c({type:String,reflect:!0})],W.prototype,"size",void 0);He([c({type:Boolean,reflect:!0})],W.prototype,"rounded",void 0);He([c({type:Boolean,reflect:!0})],W.prototype,"disabled",void 0);He([c({type:String})],W.prototype,"label",void 0);He([c({type:String})],W.prototype,"type",void 0);function yr(){L(),typeof customElements<"u"&&!customElements.get(br)&&customElements.define(br,W)}var gt=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},xr="fwc-banner",Hi={info:"info_circle",warning:"warning_outlined",danger:"error_outlined",success:"check_circle_outlined",neutral:"info_circle"};function Pi(a,e){for(let t of a.children)if(t.getAttribute("slot")===e)return!0;return!1}var Pe=class extends m{constructor(){super(...arguments),this.dismissible=!1,this.closeLabel="Dismiss"}static{this.styles=u`
    :host {
      display: block;
      font-family: inherit;
    }

    .banner {
      display: flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-sm, 0.75rem);
      padding-block: var(--eds-spacing-inset-sm-vertical-squared, 0.75rem);
      padding-inline: var(--eds-spacing-inset-md-horizontal, 1rem);
      border-radius: var(--eds-spacing-border-radius-rounded, 0.25rem);
      border: 1px solid var(--eds-color-border-info-medium, #0084c4);
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      font-size: var(--eds-typography-ui-body-md-font-size, 0.875rem);
      line-height: var(--eds-typography-ui-body-md-line-height-default, 1.25rem);
      box-sizing: border-box;
    }

    .banner[data-tone='info'] {
      background-color: var(--eds-color-bg-info-surface, #d5eaf4);
      border-color: var(--eds-color-border-info-medium, #0084c4);
      --_banner-icon-color: var(--eds-color-text-info-subtle, #004f75);
    }

    .banner[data-tone='warning'] {
      background-color: var(--eds-color-bg-warning-surface, #ffe7d6);
      border-color: var(--eds-color-border-warning-medium, #ff9200);
      --_banner-icon-color: var(--eds-color-text-warning-subtle, #9b4900);
    }

    .banner[data-tone='danger'] {
      background-color: var(--eds-color-bg-danger-surface, #ffc1c1);
      border-color: var(--eds-color-border-danger-medium, #eb0000);
      --_banner-icon-color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .banner[data-tone='success'] {
      background-color: var(--eds-color-bg-success-surface, #e6faec);
      border-color: var(--eds-color-border-success-medium, #4bb748);
      --_banner-icon-color: var(--eds-color-text-success-subtle, #206b2e);
    }

    .banner[data-tone='neutral'] {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-neutral-medium, #bebebe);
      --_banner-icon-color: var(--eds-color-text-neutral-subtle, #565656);
    }

    .icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      color: var(--_banner-icon-color, var(--eds-color-text-info-subtle, #004f75));
      --fusion-icon-size: 20px;
    }

    .message {
      flex: 1 1 auto;
      min-width: 0;
    }

    .actions {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 0.5rem);
      flex-shrink: 0;
    }

    .actions[hidden] {
      display: none;
    }
  `}get effectiveTone(){return this.tone??this.variant??"info"}handleActionsSlotChange(){this.requestUpdate()}handleDismiss(){let e={tone:this.effectiveTone};this.dispatchEvent(new CustomEvent("close",{detail:e,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("fusion-close",{detail:e,bubbles:!0,composed:!0}))}render(){let e=this.effectiveTone,t=this.icon??Hi[e],o=e==="danger"||e==="warning",s=e==="danger"?"assertive":"polite",r=Pi(this,"actions");return l`
      <div
        class="banner"
        part="banner"
        role=${o?"alert":"status"}
        aria-live=${s}
        data-tone=${e}
      >
        <span class="icon" part="icon">
          <slot name="icon">
            ${t?l`<fwc-icon name=${t}></fwc-icon>`:h}
          </slot>
        </span>

        <div class="message" part="message">
          <slot>${this.message??h}</slot>
        </div>

        <div class="actions" part="actions" ?hidden=${!r&&!this.dismissible}>
          <slot name="actions" @slotchange=${this.handleActionsSlotChange}></slot>
          ${this.dismissible?l`
                  <fwc-icon-button
                    part="dismiss"
                    icon="close"
                    size="x-small"
                    color="neutral"
                    label=${this.closeLabel}
                    @fusion-click=${this.handleDismiss}
                  ></fwc-icon-button>
                `:h}
        </div>
      </div>
    `}};gt([c({type:String,reflect:!0})],Pe.prototype,"tone",void 0);gt([c({type:String,reflect:!0})],Pe.prototype,"variant",void 0);gt([c({type:String,reflect:!0})],Pe.prototype,"icon",void 0);gt([c({type:String})],Pe.prototype,"message",void 0);gt([c({type:Boolean,reflect:!0})],Pe.prototype,"dismissible",void 0);gt([c({type:String,attribute:"close-label"})],Pe.prototype,"closeLabel",void 0);function wr(){L(),yr(),typeof customElements<"u"&&!customElements.get(xr)&&customElements.define(xr,Pe)}wr();var te=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},zr="fwc-button",O=class extends m{constructor(){super(...arguments),this.variant="contained",this.size="md",this.dense=!1,this.disabled=!1,this.fullwidth=!1,this.expandContent=!1,this.trailingIcon=!1,this.type="button"}static{this.styles=u`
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
  `}static get observedAttributes(){return[...super.observedAttributes,"expandcontent","trailingicon"]}attributeChangedCallback(e,t,o){e==="expandcontent"?this.expandContent=o!==null:e==="trailingicon"&&(this.trailingIcon=o!==null),super.attributeChangedCallback(e,t,o)}getEffectiveVariant(){return this.variant==="outlined"||this.variant==="ghost"||this.variant==="contained"?this.variant:"contained"}getEffectiveColor(){return this.color?this.color:this.variant==="secondary"||this.variant==="danger"||this.variant==="primary"?this.variant:"primary"}willUpdate(){this.dataset.effectiveVariant=this.getEffectiveVariant(),this.dataset.effectiveColor=this.getEffectiveColor()}handleClick(e){if(this.disabled){e.preventDefault(),e.stopPropagation();return}this.dispatchEvent(new CustomEvent("fusion-click",{detail:{variant:this.variant,color:this.getEffectiveColor(),originalEvent:e},bubbles:!0,composed:!0}))}render(){let e=this.getEffectiveVariant(),t=this.getEffectiveColor(),o=this.icon?l`<fwc-icon name=${this.icon}></fwc-icon>`:h;return l`
      <button
        part="button"
        type=${this.type}
        data-variant=${e}
        data-color=${t}
        data-size=${this.size}
        ?disabled=${this.disabled}
        @click=${this.handleClick}
      >
        ${this.trailingIcon?h:o}
        <slot>${this.label??""}</slot>
        ${this.trailingIcon?o:h}
      </button>
    `}};te([c({type:String,reflect:!0})],O.prototype,"variant",void 0);te([c({type:String,reflect:!0})],O.prototype,"color",void 0);te([c({type:String,reflect:!0})],O.prototype,"size",void 0);te([c({type:Boolean,reflect:!0})],O.prototype,"dense",void 0);te([c({type:Boolean,reflect:!0})],O.prototype,"disabled",void 0);te([c({type:Boolean,reflect:!0})],O.prototype,"fullwidth",void 0);te([c({type:Boolean,reflect:!0,attribute:"expand-content"})],O.prototype,"expandContent",void 0);te([c({type:String})],O.prototype,"icon",void 0);te([c({type:Boolean,reflect:!0,attribute:"trailing-icon"})],O.prototype,"trailingIcon",void 0);te([c({type:String})],O.prototype,"type",void 0);te([c({type:String})],O.prototype,"label",void 0);function _r(){L(),typeof customElements<"u"&&!customElements.get(zr)&&customElements.define(zr,O)}var X=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Mr="fwc-link-button",C=class extends m{constructor(){super(...arguments),this.href="",this.variant="contained",this.color="primary",this.dense=!1,this.disabled=!1,this.fullwidth=!1,this.expandContent=!1,this.trailingIcon=!1}static{this.styles=u`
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
  `}static get observedAttributes(){return[...super.observedAttributes,"expandcontent","trailingicon"]}attributeChangedCallback(e,t,o){e==="expandcontent"?this.expandContent=o!==null:e==="trailingicon"&&(this.trailingIcon=o!==null),super.attributeChangedCallback(e,t,o)}render(){let e=this.icon?l`<fwc-icon name=${this.icon}></fwc-icon>`:h,t=this.rel??(this.target==="_blank"?"noopener noreferrer":void 0);return l`
      <a
        part="link"
        href=${_e(this.disabled?void 0:this.href||void 0)}
        target=${_e(this.target)}
        rel=${_e(t)}
        aria-disabled=${this.disabled?"true":"false"}
        tabindex=${this.disabled?-1:0}
      >
        ${this.trailingIcon?l`<slot name="icon"></slot>`:l`<slot name="icon">${e}</slot>`}
        <slot>${this.label??""}</slot>
        ${this.trailingIcon?l`<slot name="trailingIcon">${e}</slot>`:l`<slot name="trailingIcon"></slot>`}
      </a>
    `}};X([c({type:String})],C.prototype,"href",void 0);X([c({type:String})],C.prototype,"target",void 0);X([c({type:String})],C.prototype,"rel",void 0);X([c({type:String})],C.prototype,"label",void 0);X([c({type:String,reflect:!0})],C.prototype,"variant",void 0);X([c({type:String,reflect:!0})],C.prototype,"color",void 0);X([c({type:Boolean,reflect:!0})],C.prototype,"dense",void 0);X([c({type:Boolean,reflect:!0})],C.prototype,"disabled",void 0);X([c({type:Boolean,reflect:!0})],C.prototype,"fullwidth",void 0);X([c({type:Boolean,reflect:!0,attribute:"expand-content"})],C.prototype,"expandContent",void 0);X([c({type:String})],C.prototype,"icon",void 0);X([c({type:Boolean,attribute:"trailing-icon"})],C.prototype,"trailingIcon",void 0);function Hr(){L(),typeof customElements<"u"&&!customElements.get(Mr)&&customElements.define(Mr,C)}_r();Hr();var Ve=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Pr="fwc-chip",Q=class extends m{constructor(){super(...arguments),this.value="",this.variant="filled",this.size="medium",this.color="primary",this.clickable=!1,this.removable=!1,this.disabled=!1,this.removeLabel="Remove"}static{this.styles=u`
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
  `}handleRemove(e){if(e.stopPropagation(),this.disabled)return;let t={value:this.value};this.dispatchEvent(new CustomEvent("remove",{detail:t,bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("fusion-remove",{detail:t,bubbles:!0,composed:!0}))}render(){return(this.icon||this.removable)&&L(),l`
      <span
        class="chip"
        part="chip"
        data-variant=${this.variant}
        data-size=${this.size}
        data-color=${this.color}
      >
        <slot name="graphic">
          ${this.icon?l`<fwc-icon name=${this.icon}></fwc-icon>`:h}
        </slot>
        <span class="label" part="label"><slot>${this.value}</slot></span>
        ${this.removable?l`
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
              `:h}
      </span>
    `}};Ve([c({type:String})],Q.prototype,"value",void 0);Ve([c({type:String})],Q.prototype,"icon",void 0);Ve([c({type:String,reflect:!0})],Q.prototype,"variant",void 0);Ve([c({type:String,reflect:!0})],Q.prototype,"size",void 0);Ve([c({type:String,reflect:!0})],Q.prototype,"color",void 0);Ve([c({type:Boolean,reflect:!0})],Q.prototype,"clickable",void 0);Ve([c({type:Boolean,reflect:!0})],Q.prototype,"removable",void 0);Ve([c({type:Boolean,reflect:!0})],Q.prototype,"disabled",void 0);Ve([c({type:String,attribute:"remove-label"})],Q.prototype,"removeLabel",void 0);function Vr(){L(),typeof customElements<"u"&&!customElements.get(Pr)&&customElements.define(Pr,Q)}Vr();L();var Dr="fwc-page",ca=class extends m{static{this.styles=u`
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
  `}render(){return l`
      <section class="page" part="page">
        <slot name="header"></slot>
        <main part="main">
          <slot name="main"></slot>
          <slot></slot>
        </main>
        <slot name="footer"></slot>
      </section>
    `}};function kr(){typeof customElements<"u"&&!customElements.get(Dr)&&customElements.define(Dr,ca)}var Vi=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Ar="fwc-page-header",s1=class extends m{constructor(){super(...arguments),this.collapsed=!1}static{this.styles=u`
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
  `}render(){return l`
      <header class=${this.collapsed?"collapsed":"expanded"} part="header">
        <div class="breadcrumbs"><slot name="breadcrumbs"></slot></div>
        <div class="title"><slot name="title"></slot></div>
        <div class="actions"><slot name="actions"></slot></div>
        <div class="toolbar"><slot name="toolbar"></slot></div>
      </header>
    `}};Vi([c({type:Boolean,reflect:!0})],s1.prototype,"collapsed",void 0);function Lr(){typeof customElements<"u"&&!customElements.get(Ar)&&customElements.define(Ar,s1)}kr();Lr();var $r={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Sr=a=>(...e)=>({_$litDirective$:a,values:e}),i1=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,o){this._$Ct=e,this._$AM=t,this._$Ci=o}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var Cr="important",Di=" !"+Cr,n1=Sr(class extends i1{constructor(a){if(super(a),a.type!==$r.ATTRIBUTE||a.name!=="style"||a.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(a){return Object.keys(a).reduce((e,t)=>{let o=a[t];return o==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(a,[e]){let{style:t}=a.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let o of this.ft)e[o]==null&&(this.ft.delete(o),o.includes("-")?t.removeProperty(o):t[o]=null);for(let o in e){let s=e[o];if(s!=null){this.ft.add(o);let r=typeof s=="string"&&s.endsWith(Di);o.includes("-")||r?t.setProperty(o,r?s.slice(0,-11):s,r?Cr:""):t[o]=s}}return ze}});var oe=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Er="fwc-split-panel",ki=15,Ai=85,Tr=160,Li=600,$i=2,Si=10,Rr=16;function E(a,e,t){let o=Math.min(e,t),s=Math.max(e,t);return Math.min(s,Math.max(o,a))}function Ci(a){return Math.round(a*100)/100}var I=class extends m{constructor(){super(...arguments),this.orientation="horizontal",this.position=50,this.snapThreshold=12,this.disabled=!1,this.label="Resize panels",this.dragging=!1}static{this.styles=u`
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
  `}get isPixelMode(){return typeof this.positionInPixels=="number"&&Number.isFinite(this.positionInPixels)}get effectiveMin(){return typeof this.min=="number"&&Number.isFinite(this.min)?this.min:this.isPixelMode?Tr:ki}get effectiveMax(){return typeof this.max=="number"&&Number.isFinite(this.max)?this.max:this.isPixelMode?Li:Ai}getContainerSize(){let e=this.getBoundingClientRect();return this.orientation==="vertical"?e.height:e.width}parseSnapPoints(e){if(!this.snap)return[];let t=[];for(let o of this.snap.trim().split(/\s+/))if(o)if(o.endsWith("%")){let s=Number.parseFloat(o.slice(0,-1));Number.isFinite(s)&&e>0&&t.push(s/100*e)}else if(o.endsWith("px")){let s=Number.parseFloat(o.slice(0,-2));Number.isFinite(s)&&t.push(s)}else{let s=Number.parseFloat(o);Number.isFinite(s)&&t.push(this.isPixelMode?s:s/100*e)}return t}applySnap(e,t){let o=this.parseSnapPoints(t);if(o.length===0)return e;let s=e,r=this.snapThreshold;for(let i of o){let n=Math.abs(i-e);n<=r&&(r=n,s=i)}return s}commitPosition(e,t){let o=Ci(e),s=Math.round(t),r=this.isPixelMode?this.positionInPixels!==s||this.position!==o:this.position!==o;this.position=o,this.isPixelMode&&(this.positionInPixels=s),r&&this.dispatchEvent(new CustomEvent("reposition",{detail:{position:o,positionInPixels:s},bubbles:!0,composed:!0}))}updateFromPointerCoordinate(e,t){let o=this.applySnap(e,t);if(this.isPixelMode){let n=t>0?Math.min(this.effectiveMax,t):this.effectiveMax,d=E(o,this.effectiveMin,n),p=t>0?E(d/t*100,0,100):0;this.commitPosition(p,d);return}if(t<=0)return;let s=o/t*100,r=E(s,E(this.effectiveMin,0,100),E(this.effectiveMax,0,100)),i=r/100*t;this.commitPosition(r,i)}handlePointerDown(e){this.disabled||e.button!==0||(e.preventDefault(),this.dragging=!0,this.activePointerId=e.pointerId,this.dividerEl?.focus(),this.dividerEl?.setPointerCapture?.(e.pointerId))}handlePointerMove(e){if(!this.dragging||this.disabled)return;let t=this.getBoundingClientRect(),o=this.orientation==="vertical"?t.height:t.width,s=this.orientation==="vertical"?e.clientY-t.top:e.clientX-t.left;this.updateFromPointerCoordinate(s,o)}handlePointerEnd(e){if(this.dragging){if(this.activePointerId!==void 0)try{this.dividerEl?.hasPointerCapture?.(this.activePointerId)&&this.dividerEl.releasePointerCapture(this.activePointerId)}catch{}this.activePointerId=void 0,this.dragging=!1,e.type==="pointerup"&&e.preventDefault()}}handleKeyDown(e){if(this.disabled)return;let t=this.orientation==="vertical",o=t?"ArrowUp":"ArrowLeft",s=t?"ArrowDown":"ArrowRight";if(e.key!==o&&e.key!==s&&e.key!=="Home"&&e.key!=="End")return;e.preventDefault();let r=this.getContainerSize();if(this.isPixelMode){let v=this.positionInPixels??Tr,y=this.effectiveMin,x=r>0?Math.min(this.effectiveMax,r):this.effectiveMax,z=r>0?Math.max(Rr,Math.round(r*.1)):80,w=e.shiftKey?z:Rr,_=v;e.key===o?_=v-w:e.key===s?_=v+w:e.key==="Home"?_=y:e.key==="End"&&(_=x);let P=E(_,y,x),D=r>0?E(P/r*100,0,100):0;this.commitPosition(D,P);return}let i=E(this.effectiveMin,0,100),n=E(this.effectiveMax,0,100),d=E(this.position,i,n),p=e.shiftKey?Si:$i,g=d;e.key===o?g=d-p:e.key===s?g=d+p:e.key==="Home"?g=i:e.key==="End"&&(g=n);let f=E(g,i,n),b=r>0?f/100*r:0;this.commitPosition(f,b)}render(){let e=this.isPixelMode,t=e?this.effectiveMin:E(this.effectiveMin,0,100),o=e?this.effectiveMax:E(this.effectiveMax,0,100),s=E(e?this.positionInPixels??t:this.position,t,o),i=`${e?`${s}px`:`max(0px, calc(${s}% - var(--fwc-split-panel-divider-width, 6px) / 2))`} var(--fwc-split-panel-divider-width, 6px) minmax(0, 1fr)`,n=this.orientation==="vertical"?{gridTemplateRows:i,gridTemplateColumns:"minmax(0, 1fr)"}:{gridTemplateColumns:i,gridTemplateRows:"minmax(0, 1fr)"},d=this.orientation==="vertical"?"horizontal":"vertical";return l`
      <div class="base" part="base" style=${n1(n)}>
        <div class="panel start" part="start">
          <slot name="start"></slot>
        </div>
        <div
          class="divider"
          part="divider"
          role="separator"
          tabindex=${this.disabled?-1:0}
          aria-label=${this.label||h}
          aria-orientation=${d}
          aria-valuenow=${Math.round(s)}
          aria-valuemin=${Math.round(t)}
          aria-valuemax=${Math.round(o)}
          aria-disabled=${this.disabled?"true":"false"}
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
    `}};oe([c({type:String,reflect:!0})],I.prototype,"orientation",void 0);oe([c({type:Number})],I.prototype,"position",void 0);oe([c({type:Number,attribute:"position-in-pixels"})],I.prototype,"positionInPixels",void 0);oe([c({type:Number})],I.prototype,"min",void 0);oe([c({type:Number})],I.prototype,"max",void 0);oe([c({type:String})],I.prototype,"snap",void 0);oe([c({type:Number,attribute:"snap-threshold"})],I.prototype,"snapThreshold",void 0);oe([c({type:Boolean,reflect:!0})],I.prototype,"disabled",void 0);oe([c({type:String})],I.prototype,"label",void 0);oe([c({type:Boolean,reflect:!0})],I.prototype,"dragging",void 0);oe([A(".divider")],I.prototype,"dividerEl",void 0);function Or(){typeof customElements<"u"&&!customElements.get(Er)&&customElements.define(Er,I)}Or();var Rt=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},c1="fwc-tab",Ir=0,Re=class extends m{constructor(){super(...arguments),this.title="",this.align="left",this.disabled=!1,this.active=!1,this.handleHostClick=e=>{if(this.disabled){e.preventDefault(),e.stopPropagation();return}this.dispatchEvent(new CustomEvent("fwc-tab-select",{detail:{tab:this},bubbles:!0,composed:!0}))}}static{this.styles=u`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: relative;
      min-height: 2.75rem;
      padding: 0 var(--eds-spacing-horizontal-md, 16px);
      box-sizing: border-box;
      font-family: inherit;
      font-size: 0.9375rem;
      font-weight: 500;
      line-height: 1.25;
      color: var(--eds-color-text-neutral-subtle, #565656);
      background-color: transparent;
      cursor: pointer;
      user-select: none;
      outline: none;
      white-space: nowrap;
      transition:
        background-color 120ms ease,
        color 120ms ease;
    }

    :host::after {
      content: '';
      position: absolute;
      inset-inline: 0;
      bottom: 0;
      height: 2px;
      background-color: transparent;
      transition: background-color 120ms ease;
    }

    :host(:hover:not([disabled])) {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, rgba(0, 112, 121, 0.08));
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    :host([active]) {
      color: var(--eds-color-text-accent-subtle, #007079);
    }

    :host([active])::after {
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }

    :host([active]:hover:not([disabled])) {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }

    :host(:focus-visible) {
      outline: 2px solid var(--eds-color-border-focus, #007079);
      outline-offset: -2px;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
    }

    :host([disabled]) {
      color: var(--eds-color-text-disabled, #6f6f6f);
      cursor: not-allowed;
      pointer-events: none;
      opacity: 0.65;
    }

    .label {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      overflow: hidden;
      text-overflow: ellipsis;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","tab"),this.id||(Ir+=1,this.id=`fwc-tab-${Ir}`),this.syncSlot(),this.syncAria(),this.addEventListener("click",this.handleHostClick)}disconnectedCallback(){this.removeEventListener("click",this.handleHostClick),super.disconnectedCallback()}willUpdate(){this.syncSlot(),this.syncAria()}syncSlot(){let e=this.align==="right"?"tab-right":"tab";this.getAttribute("slot")!==e&&this.setAttribute("slot",e)}syncAria(){this.setAttribute("aria-selected",this.active?"true":"false"),this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.setAttribute("tabindex",!this.disabled&&this.active?"0":"-1")}render(){return l`
      <span class="label" part="label">
        <slot>${this.title}</slot>
      </span>
    `}};Rt([c({type:String,reflect:!0,attribute:"tab-key"})],Re.prototype,"tabKey",void 0);Rt([c({type:String,reflect:!0})],Re.prototype,"title",void 0);Rt([c({type:String,reflect:!0})],Re.prototype,"align",void 0);Rt([c({type:Boolean,reflect:!0})],Re.prototype,"disabled",void 0);Rt([c({type:Boolean,reflect:!0})],Re.prototype,"active",void 0);function l1(){typeof customElements<"u"&&!customElements.get(c1)&&customElements.define(c1,Re)}var Fr=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},d1="fwc-tab-panel",qr=0,Ot=class extends m{constructor(){super(...arguments),this.active=!1}static{this.styles=u`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      padding-top: var(--fwc-tab-panel-padding-top, var(--eds-spacing-vertical-md, 16px));
    }

    :host(:not([active])) {
      display: none;
    }
  `}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","tabpanel"),this.id||(qr+=1,this.id=`fwc-tab-panel-${qr}`),this.hasAttribute("slot")||this.setAttribute("slot","panel"),this.syncVisibility()}willUpdate(){this.syncVisibility()}syncVisibility(){this.hidden=!this.active}render(){return l`<slot></slot>`}};Fr([c({type:String,reflect:!0,attribute:"tab-key"})],Ot.prototype,"tabKey",void 0);Fr([c({type:Boolean,reflect:!0})],Ot.prototype,"active",void 0);function h1(){typeof customElements<"u"&&!customElements.get(d1)&&customElements.define(d1,Ot)}var ot=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Nr="fwc-tabs",Ei={fromAttribute:a=>a!==null&&a!=="false",toAttribute:a=>a?"":null},pe=class extends m{constructor(){super(...arguments),this.activeIndex=0,this.variant="default",this.scrollable=!1,this.displayLine=!0,this.initializedUrlSync=!1,this.handlePopState=()=>{let e=this.readUrlParamValue();if(e===null)return;let t=this.resolveTabIndex(e);t!==-1&&t!==this.activeIndex&&this.activateIndex(t,{emit:!0,focus:!1,syncUrl:!1})},this.handleTabSelectEvent=e=>{e.stopPropagation();let o=this.getOrderedTabs().indexOf(e.detail.tab);o!==-1&&this.activateIndex(o,{emit:!0,focus:!1})},this.handleKeyDown=e=>{if(e.defaultPrevented)return;let t=this.getOrderedTabs();if(t.length===0)return;let o=e.composedPath(),s=this.shadowRoot?.querySelector('[role="tablist"]'),r=t.findIndex(g=>o.includes(g));if(!(r!==-1||!!(s&&o.includes(s))))return;let n=typeof this.activeIndex=="number"&&Number.isInteger(this.activeIndex)?this.activeIndex:0,d=r!==-1?r:n,p;switch(e.key){case"ArrowRight":p=this.findNextEnabledIndex(t,d,1);break;case"ArrowLeft":p=this.findNextEnabledIndex(t,d,-1);break;case"Home":p=t.findIndex(g=>!g.disabled);break;case"End":for(let g=t.length-1;g>=0;g-=1)if(!t[g]?.disabled){p=g;break}break;case"Enter":case" ":r!==-1&&!t[r]?.disabled&&(e.preventDefault(),this.activateIndex(r,{emit:!0,focus:!0}));return;default:return}p!==void 0&&p!==-1&&(e.preventDefault(),this.activateIndex(p,{emit:!0,focus:!0}))}}static{this.styles=u`
    :host {
      display: block;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
      font-family: inherit;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
    }

    .tablist {
      display: flex;
      align-items: stretch;
      position: relative;
      box-sizing: border-box;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: thin;
    }

    :host([display-line]) .tablist {
      border-bottom: 2px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    :host([display-line]) ::slotted(fwc-tab) {
      margin-bottom: -2px;
    }

    ::slotted(fwc-tab) {
      flex-shrink: 0;
    }

    :host([variant='fullWidth']) ::slotted(fwc-tab) {
      flex: 1 1 0;
    }

    :host([variant='fullWidth']) .spacer {
      display: none;
    }

    :host([variant='minWidth']) ::slotted(fwc-tab) {
      flex: 0 1 auto;
      min-width: 0;
      padding-inline: var(--eds-spacing-horizontal-sm, 12px);
    }

    .spacer {
      flex: 1 1 auto;
      min-width: 0;
      pointer-events: none;
    }

    .panels {
      display: block;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }
  `}connectedCallback(){super.connectedCallback(),this.addEventListener("fwc-tab-select",this.handleTabSelectEvent),this.addEventListener("keydown",this.handleKeyDown),typeof window<"u"&&window.addEventListener("popstate",this.handlePopState)}disconnectedCallback(){this.removeEventListener("fwc-tab-select",this.handleTabSelectEvent),this.removeEventListener("keydown",this.handleKeyDown),typeof window<"u"&&window.removeEventListener("popstate",this.handlePopState),super.disconnectedCallback()}firstUpdated(){this.initializeFromUrlOrProps(),this.syncChildren()}updated(e){if(super.updated(e),e.has("activeTab")||e.has("activeIndex")||e.has("urlParam")){if(e.has("urlParam")&&this.urlParam&&!this.initializedUrlSync)this.initializeFromUrlOrProps();else if(e.has("activeTab")&&this.activeTab!==void 0){let t=this.resolveTabIndex(this.activeTab);t!==-1&&t!==this.activeIndex&&(this.activeIndex=t)}else if(e.has("activeIndex")){let t=this.getOrderedTabs()[this.activeIndex];t&&(this.activeTab=t.tabKey??this.activeIndex)}this.syncChildren()}}selectTab(e){let t=this.resolveTabIndex(e);t!==-1&&this.activateIndex(t,{emit:!0,focus:!1})}getOrderedTabs(){let e=Array.from(this.children).filter(s=>s.tagName.toLowerCase()===c1),t=[],o=[];for(let s of e)s.align==="right"?o.push(s):t.push(s);return[...t,...o]}getPanels(){return Array.from(this.children).filter(e=>e.tagName.toLowerCase()===d1)}resolveTabIndex(e){let t=this.getOrderedTabs();if(t.length===0)return-1;if(typeof e=="string"){let o=t.findIndex(s=>s.tabKey===e);if(o!==-1)return o;if(/^\d+$/.test(e)){let s=Number.parseInt(e,10);if(s>=0&&s<t.length)return s}return-1}return typeof e=="number"&&Number.isInteger(e)&&e>=0&&e<t.length?e:-1}readUrlParamValue(){if(!this.urlParam||typeof window>"u")return null;try{return new URLSearchParams(window.location.search).get(this.urlParam)}catch{return null}}writeUrlParamValue(e){if(!(!this.urlParam||typeof window>"u"||!window.history?.replaceState))try{let t=new URL(window.location.href);t.searchParams.set(this.urlParam,e),window.history.replaceState(window.history.state,"",t.toString())}catch{}}initializeFromUrlOrProps(){let e=this.getOrderedTabs();if(e.length!==0){if(!this.initializedUrlSync&&this.urlParam){this.initializedUrlSync=!0;let t=this.readUrlParamValue();if(t!==null){let o=this.resolveTabIndex(t);if(o!==-1){this.activeIndex=o,this.activeTab=e[o]?.tabKey??o;return}}}if(this.activeTab!==void 0){let t=this.resolveTabIndex(this.activeTab);t!==-1&&(this.activeIndex=t)}else(typeof this.activeIndex!="number"||!Number.isInteger(this.activeIndex))&&(this.activeIndex=0)}}handleSlotChange(){this.getOrderedTabs().length!==0&&(this.initializeFromUrlOrProps(),this.syncChildren())}activateIndex(e,t){let s=this.getOrderedTabs()[e];if(!s||s.disabled)return;let r=e!==this.activeIndex;this.activeIndex=e,this.activeTab=s.tabKey??e,this.syncChildren(),t.focus&&(s.focus(),s.scrollIntoView?.({block:"nearest",inline:"nearest"})),t.syncUrl!==!1&&this.urlParam&&this.writeUrlParamValue(s.tabKey??String(e)),t.emit&&r&&this.dispatchEvent(new CustomEvent("change",{detail:{index:e,...s.tabKey!==void 0?{tabKey:s.tabKey}:{}},bubbles:!0,composed:!0}))}syncChildren(){let e=this.getOrderedTabs(),t=this.getPanels();if(e.length===0)return;let o=typeof this.activeIndex=="number"&&Number.isInteger(this.activeIndex)?this.activeIndex:0;(o<0||o>=e.length)&&(o=0);let r=e[o]?.tabKey;e.forEach((i,n)=>{let d=n===o;i.active=d;let p=i.tabKey!==void 0?t.find(g=>g.tabKey===i.tabKey)??t[n]:t[n];p&&(p.id&&i.setAttribute("aria-controls",p.id),i.id&&p.setAttribute("aria-labelledby",i.id))}),t.forEach((i,n)=>{let d=r!==void 0&&i.tabKey!==void 0?i.tabKey===r:n===o;i.active=d})}findNextEnabledIndex(e,t,o){let s=e.length;for(let r=1;r<=s;r+=1){let i=(t+o*r+s)%s;if(!e[i]?.disabled)return i}return t}render(){let e=this.panelHeight?`height: ${this.panelHeight}; overflow-y: auto; overflow-x: hidden;`:"";return l`
      <div class="tablist" role="tablist" part="tablist" @keydown=${this.handleKeyDown}>
        <slot name="tab" @slotchange=${this.handleSlotChange}></slot>
        <span class="spacer" aria-hidden="true"></span>
        <slot name="tab-right" @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div class="panels" part="panels" style=${e}>
        <slot name="panel" @slotchange=${this.handleSlotChange}></slot>
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};ot([c({type:Number,reflect:!0,attribute:"active-index"})],pe.prototype,"activeIndex",void 0);ot([c({attribute:"active-tab"})],pe.prototype,"activeTab",void 0);ot([c({type:String,reflect:!0})],pe.prototype,"variant",void 0);ot([c({type:Boolean,reflect:!0})],pe.prototype,"scrollable",void 0);ot([c({reflect:!0,attribute:"display-line",converter:Ei})],pe.prototype,"displayLine",void 0);ot([c({type:String,attribute:"panel-height"})],pe.prototype,"panelHeight",void 0);ot([c({type:String,attribute:"url-param"})],pe.prototype,"urlParam",void 0);function Br(){l1(),h1(),typeof customElements<"u"&&!customElements.get(Nr)&&customElements.define(Nr,pe)}Br();l1();h1();var Ur=Zt(`:host{display:block;color-scheme:light;color:var(--eds-color-text-neutral-strong);font-family:"Equinor",system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;--eds-color-bg-floating:#fff;--eds-color-bg-backdrop:#aeaeae;--eds-color-bg-input:#f5f5f5;--eds-color-border-focus:#6fb6e9;--eds-color-text-link:#0070a9;--eds-color-bg-disabled:#e1e1e1;--eds-color-border-disabled:#aeaeae;--eds-color-text-disabled:#aeaeae;--eds-color-accent-1:#eaf8fa;--eds-color-accent-2:#f6ffff;--eds-color-accent-3:#cfe7e9;--eds-color-accent-4:#bbdbdf;--eds-color-accent-5:#a2cdd2;--eds-color-accent-6:#bbdbdf;--eds-color-accent-7:#7cbac1;--eds-color-accent-8:#21767e;--eds-color-accent-9:#206f77;--eds-color-accent-10:#205c62;--eds-color-accent-11:#20565c;--eds-color-accent-12:#1f6369;--eds-color-accent-13:#141f20;--eds-color-accent-14:#cae4e7;--eds-color-accent-15:#fff;--eds-color-neutral-1:#f5f5f5;--eds-color-neutral-2:#fff;--eds-color-neutral-3:#e1e1e1;--eds-color-neutral-4:#d4d4d4;--eds-color-neutral-5:#c4c4c4;--eds-color-neutral-6:#d4d4d4;--eds-color-neutral-7:#aeaeae;--eds-color-neutral-8:#696969;--eds-color-neutral-9:#636363;--eds-color-neutral-10:#525252;--eds-color-neutral-11:#4d4d4d;--eds-color-neutral-12:#585858;--eds-color-neutral-13:#1d1d1d;--eds-color-neutral-14:#dedede;--eds-color-neutral-15:#fff;--eds-color-info-1:#e7f8ff;--eds-color-info-2:#f4ffff;--eds-color-info-3:#cae6fa;--eds-color-info-4:#b5daf5;--eds-color-info-5:#99cbf0;--eds-color-info-6:#b5daf5;--eds-color-info-7:#6fb6e9;--eds-color-info-8:#0070a9;--eds-color-info-9:#006aa0;--eds-color-info-10:#085883;--eds-color-info-11:#0e5279;--eds-color-info-12:#015e8d;--eds-color-info-13:#121e27;--eds-color-info-14:#c5e3f9;--eds-color-info-15:#fff;--eds-color-success-1:#eafbe8;--eds-color-success-2:#f6fff5;--eds-color-success-3:#cfeacc;--eds-color-success-4:#bbe0b8;--eds-color-success-5:#a2d49e;--eds-color-success-6:#bbe0b8;--eds-color-success-7:#7cc278;--eds-color-success-8:#227e22;--eds-color-success-9:#207720;--eds-color-success-10:#20621f;--eds-color-success-11:#215c1f;--eds-color-success-12:#20691f;--eds-color-success-13:#142114;--eds-color-success-14:#cae8c7;--eds-color-success-15:#fff;--eds-color-warning-1:#fff1e2;--eds-color-warning-2:#fffcf0;--eds-color-warning-3:#fbdac1;--eds-color-warning-4:#f6caaa;--eds-color-warning-5:#f0b689;--eds-color-warning-6:#f6caaa;--eds-color-warning-7:#e89959;--eds-color-warning-8:#a34e00;--eds-color-warning-9:#9b4900;--eds-color-warning-10:#813e00;--eds-color-warning-11:#773a00;--eds-color-warning-12:#8a4100;--eds-color-warning-13:#27190e;--eds-color-warning-14:#fad6bc;--eds-color-warning-15:#fff;--eds-color-danger-1:#ffecea;--eds-color-danger-2:#fff9f8;--eds-color-danger-3:#ffd0ce;--eds-color-danger-4:#ffbcba;--eds-color-danger-5:#ffa3a1;--eds-color-danger-6:#ffbcba;--eds-color-danger-7:#ff7a7d;--eds-color-danger-8:#c6002d;--eds-color-danger-9:#bc002a;--eds-color-danger-10:#9a1026;--eds-color-danger-11:#8e1525;--eds-color-danger-12:#a50827;--eds-color-danger-13:#2e1414;--eds-color-danger-14:#ffcbc9;--eds-color-danger-15:#fff;--eds-color-bg-neutral-canvas:var(--eds-color-neutral-1);--eds-color-bg-neutral-surface:var(--eds-color-neutral-2);--eds-color-bg-neutral-fill-muted-default:var(--eds-color-neutral-3);--eds-color-bg-neutral-fill-muted-hover:var(--eds-color-neutral-4);--eds-color-bg-neutral-fill-muted-active:var(--eds-color-neutral-5);--eds-color-bg-neutral-fill-emphasis-default:var(--eds-color-neutral-9);--eds-color-bg-neutral-fill-emphasis-hover:var(--eds-color-neutral-10);--eds-color-bg-neutral-fill-emphasis-active:var(--eds-color-neutral-11);--eds-color-bg-accent-canvas:var(--eds-color-accent-1);--eds-color-bg-accent-surface:var(--eds-color-accent-2);--eds-color-bg-accent-fill-muted-default:var(--eds-color-accent-3);--eds-color-bg-accent-fill-muted-hover:var(--eds-color-accent-4);--eds-color-bg-accent-fill-muted-active:var(--eds-color-accent-5);--eds-color-bg-accent-fill-emphasis-default:var(--eds-color-accent-9);--eds-color-bg-accent-fill-emphasis-hover:var(--eds-color-accent-10);--eds-color-bg-accent-fill-emphasis-active:var(--eds-color-accent-11);--eds-color-bg-success-canvas:var(--eds-color-success-1);--eds-color-bg-success-surface:var(--eds-color-success-2);--eds-color-bg-success-fill-muted-default:var(--eds-color-success-3);--eds-color-bg-success-fill-muted-hover:var(--eds-color-success-4);--eds-color-bg-success-fill-muted-active:var(--eds-color-success-5);--eds-color-bg-success-fill-emphasis-default:var(--eds-color-success-9);--eds-color-bg-success-fill-emphasis-hover:var(--eds-color-success-10);--eds-color-bg-success-fill-emphasis-active:var(--eds-color-success-11);--eds-color-bg-info-canvas:var(--eds-color-info-1);--eds-color-bg-info-surface:var(--eds-color-info-2);--eds-color-bg-info-fill-muted-default:var(--eds-color-info-3);--eds-color-bg-info-fill-muted-hover:var(--eds-color-info-4);--eds-color-bg-info-fill-muted-active:var(--eds-color-info-5);--eds-color-bg-info-fill-emphasis-default:var(--eds-color-info-9);--eds-color-bg-info-fill-emphasis-hover:var(--eds-color-info-10);--eds-color-bg-info-fill-emphasis-active:var(--eds-color-info-11);--eds-color-bg-warning-canvas:var(--eds-color-warning-1);--eds-color-bg-warning-surface:var(--eds-color-warning-2);--eds-color-bg-warning-fill-muted-default:var(--eds-color-warning-3);--eds-color-bg-warning-fill-muted-hover:var(--eds-color-warning-4);--eds-color-bg-warning-fill-muted-active:var(--eds-color-warning-5);--eds-color-bg-warning-fill-emphasis-default:var(--eds-color-warning-9);--eds-color-bg-warning-fill-emphasis-hover:var(--eds-color-warning-10);--eds-color-bg-warning-fill-emphasis-active:var(--eds-color-warning-11);--eds-color-bg-danger-canvas:var(--eds-color-danger-1);--eds-color-bg-danger-surface:var(--eds-color-danger-2);--eds-color-bg-danger-fill-muted-default:var(--eds-color-danger-3);--eds-color-bg-danger-fill-muted-hover:var(--eds-color-danger-4);--eds-color-bg-danger-fill-muted-active:var(--eds-color-danger-5);--eds-color-bg-danger-fill-emphasis-default:var(--eds-color-danger-9);--eds-color-bg-danger-fill-emphasis-hover:var(--eds-color-danger-10);--eds-color-bg-danger-fill-emphasis-active:var(--eds-color-danger-11);--eds-color-border-neutral-subtle:var(--eds-color-neutral-6);--eds-color-border-neutral-medium:var(--eds-color-neutral-7);--eds-color-border-neutral-strong:var(--eds-color-neutral-8);--eds-color-border-accent-subtle:var(--eds-color-accent-6);--eds-color-border-accent-medium:var(--eds-color-accent-7);--eds-color-border-accent-strong:var(--eds-color-accent-8);--eds-color-border-success-subtle:var(--eds-color-success-6);--eds-color-border-success-medium:var(--eds-color-success-7);--eds-color-border-success-strong:var(--eds-color-success-8);--eds-color-border-info-subtle:var(--eds-color-info-6);--eds-color-border-info-medium:var(--eds-color-info-7);--eds-color-border-info-strong:var(--eds-color-info-8);--eds-color-border-warning-subtle:var(--eds-color-warning-6);--eds-color-border-warning-medium:var(--eds-color-warning-7);--eds-color-border-warning-strong:var(--eds-color-warning-8);--eds-color-border-danger-subtle:var(--eds-color-danger-6);--eds-color-border-danger-medium:var(--eds-color-danger-7);--eds-color-border-danger-strong:var(--eds-color-danger-8);--eds-color-text-neutral-subtle:var(--eds-color-neutral-12);--eds-color-text-neutral-strong:var(--eds-color-neutral-13);--eds-color-text-neutral-subtle-on-emphasis:var(--eds-color-neutral-14);--eds-color-text-neutral-strong-on-emphasis:var(--eds-color-neutral-15);--eds-color-text-accent-subtle:var(--eds-color-accent-12);--eds-color-text-accent-strong:var(--eds-color-accent-13);--eds-color-text-accent-subtle-on-emphasis:var(--eds-color-accent-14);--eds-color-text-accent-strong-on-emphasis:var(--eds-color-accent-15);--eds-color-text-success-subtle:var(--eds-color-success-12);--eds-color-text-success-strong:var(--eds-color-success-13);--eds-color-text-success-subtle-on-emphasis:var(--eds-color-success-14);--eds-color-text-success-strong-on-emphasis:var(--eds-color-success-15);--eds-color-text-info-subtle:var(--eds-color-info-12);--eds-color-text-info-strong:var(--eds-color-info-13);--eds-color-text-info-subtle-on-emphasis:var(--eds-color-info-14);--eds-color-text-info-strong-on-emphasis:var(--eds-color-info-15);--eds-color-text-warning-subtle:var(--eds-color-warning-12);--eds-color-text-warning-strong:var(--eds-color-warning-13);--eds-color-text-warning-subtle-on-emphasis:var(--eds-color-warning-14);--eds-color-text-warning-strong-on-emphasis:var(--eds-color-warning-15);--eds-color-text-danger-subtle:var(--eds-color-danger-12);--eds-color-text-danger-strong:var(--eds-color-danger-13);--eds-color-text-danger-subtle-on-emphasis:var(--eds-color-danger-14);--eds-color-text-danger-strong-on-emphasis:var(--eds-color-danger-15);--eds-elevation-low:0px 1px 8px 0px #0003, 0px 4px 8px 3px #0000001f;--eds-elevation-high:0px 4px 12px 0px #0003, 0px 12px 16px 6px #0000001f;--eds-color-bg-fill-muted-default:var(--eds-color-neutral-3);--eds-color-bg-fill-muted-hover:var(--eds-color-neutral-4);--eds-color-bg-fill-muted-active:var(--eds-color-neutral-5);--eds-color-bg-fill-muted-disabled:var(--eds-color-neutral-3);--eds-color-bg-fill-emphasis-default:var(--eds-color-neutral-9);--eds-color-bg-fill-emphasis-hover:var(--eds-color-neutral-10);--eds-color-bg-fill-emphasis-active:var(--eds-color-neutral-11);--eds-color-bg-fill-emphasis-disabled:var(--eds-color-neutral-3);--eds-color-bg-canvas:var(--eds-color-neutral-1);--eds-color-bg-surface:var(--eds-color-neutral-2);--eds-color-border-subtle:var(--eds-color-neutral-6);--eds-color-border-medium:var(--eds-color-neutral-7);--eds-color-border-strong:var(--eds-color-neutral-8);--eds-color-border-disabled:var(--eds-color-neutral-7);--eds-color-text-subtle:var(--eds-color-neutral-12);--eds-color-text-strong:var(--eds-color-neutral-13);--eds-color-text-disabled:var(--eds-color-neutral-7);--eds-color-text-subtle-on-emphasis:var(--eds-color-neutral-14);--eds-color-text-strong-on-emphasis:var(--eds-color-neutral-15);--eds-sizing-icon-xs:1rem;--eds-sizing-icon-sm:1.125rem;--eds-sizing-icon-md:1.25rem;--eds-sizing-icon-lg:1.5rem;--eds-sizing-icon-xl:1.75rem;--eds-sizing-icon-2xl:2rem;--eds-sizing-icon-3xl:2.313rem;--eds-sizing-icon-4xl:2.625rem;--eds-sizing-icon-5xl:3rem;--eds-sizing-icon-6xl:3.5rem;--eds-sizing-selectable-xs:1.25rem;--eds-sizing-selectable-sm:1.5rem;--eds-sizing-selectable-md:2.25rem;--eds-sizing-selectable-lg:2.75rem;--eds-sizing-selectable-xl:3.25rem;--eds-sizing-selectable-2xl:3.75rem;--eds-sizing-stroke-thin:.063rem;--eds-sizing-stroke-thick:.125rem;--eds-sizing-stroke-none:0rem;--eds-spacing-icon-xs-gap-horizontal:.406rem;--eds-spacing-icon-xs-gap-vertical:.406rem;--eds-spacing-icon-sm-gap-horizontal:.469rem;--eds-spacing-icon-sm-gap-vertical:.469rem;--eds-spacing-icon-md-gap-horizontal:.531rem;--eds-spacing-icon-md-gap-vertical:.531rem;--eds-spacing-icon-lg-gap-horizontal:.625rem;--eds-spacing-icon-lg-gap-vertical:.625rem;--eds-spacing-icon-xl-gap-horizontal:.719rem;--eds-spacing-icon-xl-gap-vertical:.719rem;--eds-spacing-icon-2xl-gap-horizontal:.813rem;--eds-spacing-icon-2xl-gap-vertical:.813rem;--eds-spacing-icon-3xl-gap-horizontal:.938rem;--eds-spacing-icon-3xl-gap-vertical:.938rem;--eds-spacing-icon-4xl-gap-horizontal:1.094rem;--eds-spacing-icon-4xl-gap-vertical:1.094rem;--eds-spacing-icon-5xl-gap-horizontal:1.25rem;--eds-spacing-icon-5xl-gap-vertical:1.25rem;--eds-spacing-icon-6xl-gap-horizontal:1.438rem;--eds-spacing-icon-6xl-gap-vertical:1.438rem;--eds-spacing-border-radius-rounded:.25rem;--eds-spacing-border-radius-pill:62.5rem;--eds-spacing-border-radius-none:0rem;--eds-spacing-inset-xs-horizontal:.5rem;--eds-spacing-inset-xs-vertical-squished:.375rem;--eds-spacing-inset-xs-vertical-squared:.5rem;--eds-spacing-inset-xs-vertical-stretched:.75rem;--eds-spacing-inset-sm-horizontal:.75rem;--eds-spacing-inset-sm-vertical-squished:.5rem;--eds-spacing-inset-sm-vertical-squared:.75rem;--eds-spacing-inset-sm-vertical-stretched:1rem;--eds-spacing-inset-md-horizontal:1rem;--eds-spacing-inset-md-vertical-squished:.75rem;--eds-spacing-inset-md-vertical-squared:1rem;--eds-spacing-inset-md-vertical-stretched:1.25rem;--eds-spacing-inset-lg-horizontal:1.25rem;--eds-spacing-inset-lg-vertical-squished:1rem;--eds-spacing-inset-lg-vertical-squared:1.25rem;--eds-spacing-inset-lg-vertical-stretched:1.5rem;--eds-spacing-inset-xl-horizontal:1.5rem;--eds-spacing-inset-xl-vertical-squished:1.25rem;--eds-spacing-inset-xl-vertical-squared:1.5rem;--eds-spacing-inset-xl-vertical-stretched:1.75rem;--eds-spacing-horizontal-4xs:.125rem;--eds-spacing-horizontal-3xs:.25rem;--eds-spacing-horizontal-2xs:.375rem;--eds-spacing-horizontal-xs:.5rem;--eds-spacing-horizontal-sm:.75rem;--eds-spacing-horizontal-md:1rem;--eds-spacing-horizontal-lg:1.25rem;--eds-spacing-horizontal-xl:1.5rem;--eds-spacing-horizontal-2xl:1.75rem;--eds-spacing-horizontal-3xl:2rem;--eds-spacing-vertical-4xs:.125rem;--eds-spacing-vertical-3xs:.25rem;--eds-spacing-vertical-2xs:.375rem;--eds-spacing-vertical-xs:.5rem;--eds-spacing-vertical-sm:.75rem;--eds-spacing-vertical-md:1rem;--eds-spacing-vertical-lg:1.25rem;--eds-spacing-vertical-xl:1.5rem;--eds-spacing-vertical-2xl:1.75rem;--eds-spacing-vertical-3xl:2rem;--eds-typography-ui-body-xs-font-size:.656rem;--eds-typography-ui-body-xs-tracking-tight:-1.15px;--eds-typography-ui-body-xs-tracking-normal:0px;--eds-typography-ui-body-xs-tracking-wide:1.15px;--eds-typography-ui-body-xs-font-weight-lighter:300;--eds-typography-ui-body-xs-font-weight-normal:400;--eds-typography-ui-body-xs-font-weight-bolder:500;--eds-typography-ui-body-xs-line-height-default:1rem;--eds-typography-ui-body-xs-line-height-squished:.75rem;--eds-typography-ui-body-sm-font-size:.75rem;--eds-typography-ui-body-sm-tracking-tight:-1.32px;--eds-typography-ui-body-sm-tracking-normal:0px;--eds-typography-ui-body-sm-tracking-wide:1.32px;--eds-typography-ui-body-sm-font-weight-lighter:300;--eds-typography-ui-body-sm-font-weight-normal:400;--eds-typography-ui-body-sm-font-weight-bolder:500;--eds-typography-ui-body-sm-line-height-default:1rem;--eds-typography-ui-body-sm-line-height-squished:.75rem;--eds-typography-ui-body-font-family:"Inter";--eds-typography-ui-body-md-font-size:.875rem;--eds-typography-ui-body-md-tracking-tight:-1.54px;--eds-typography-ui-body-md-tracking-normal:0px;--eds-typography-ui-body-md-tracking-wide:1.54px;--eds-typography-ui-body-md-font-weight-lighter:300;--eds-typography-ui-body-md-font-weight-normal:400;--eds-typography-ui-body-md-font-weight-bolder:500;--eds-typography-ui-body-md-line-height-default:1.25rem;--eds-typography-ui-body-md-line-height-squished:1rem;--eds-typography-ui-body-lg-font-size:1rem;--eds-typography-ui-body-lg-tracking-tight:-1.76px;--eds-typography-ui-body-lg-tracking-normal:0px;--eds-typography-ui-body-lg-tracking-wide:1.76px;--eds-typography-ui-body-lg-font-weight-lighter:300;--eds-typography-ui-body-lg-font-weight-normal:400;--eds-typography-ui-body-lg-font-weight-bolder:500;--eds-typography-ui-body-lg-line-height-default:1.5rem;--eds-typography-ui-body-lg-line-height-squished:1.25rem;--eds-typography-ui-body-xl-font-size:1.156rem;--eds-typography-ui-body-xl-tracking-tight:-1.76px;--eds-typography-ui-body-xl-tracking-normal:0px;--eds-typography-ui-body-xl-tracking-wide:2.035px;--eds-typography-ui-body-xl-font-weight-lighter:300;--eds-typography-ui-body-xl-font-weight-normal:400;--eds-typography-ui-body-xl-font-weight-bolder:500;--eds-typography-ui-body-xl-line-height-default:1.5rem;--eds-typography-ui-body-xl-line-height-squished:1.25rem;--eds-typography-ui-body-2xl-font-size:1.313rem;--eds-typography-ui-body-2xl-tracking-tight:-2.31px;--eds-typography-ui-body-2xl-tracking-normal:0px;--eds-typography-ui-body-2xl-tracking-wide:2.31px;--eds-typography-ui-body-2xl-font-weight-lighter:300;--eds-typography-ui-body-2xl-font-weight-normal:400;--eds-typography-ui-body-2xl-font-weight-bolder:500;--eds-typography-ui-body-2xl-line-height-default:1.75rem;--eds-typography-ui-body-2xl-line-height-squished:1.5rem;--eds-typography-ui-body-3xl-font-size:1.531rem;--eds-typography-ui-body-3xl-tracking-tight:-2.695px;--eds-typography-ui-body-3xl-tracking-normal:0px;--eds-typography-ui-body-3xl-tracking-wide:2.695px;--eds-typography-ui-body-3xl-font-weight-lighter:300;--eds-typography-ui-body-3xl-font-weight-normal:400;--eds-typography-ui-body-3xl-font-weight-bolder:500;--eds-typography-ui-body-3xl-line-height-default:2rem;--eds-typography-ui-body-3xl-line-height-squished:1.75rem;--eds-typography-ui-body-4xl-font-size:1.75rem;--eds-typography-ui-body-4xl-tracking-tight:-3.08px;--eds-typography-ui-body-4xl-tracking-normal:0px;--eds-typography-ui-body-4xl-tracking-wide:3.08px;--eds-typography-ui-body-4xl-font-weight-lighter:300;--eds-typography-ui-body-4xl-font-weight-normal:400;--eds-typography-ui-body-4xl-font-weight-bolder:500;--eds-typography-ui-body-4xl-line-height-default:2rem;--eds-typography-ui-body-4xl-line-height-squished:1.75rem;--eds-typography-ui-body-5xl-font-size:2rem;--eds-typography-ui-body-5xl-tracking-tight:-3.52px;--eds-typography-ui-body-5xl-tracking-normal:0px;--eds-typography-ui-body-5xl-tracking-wide:3.52px;--eds-typography-ui-body-5xl-font-weight-lighter:300;--eds-typography-ui-body-5xl-font-weight-normal:400;--eds-typography-ui-body-5xl-font-weight-bolder:500;--eds-typography-ui-body-5xl-line-height-default:2.25rem;--eds-typography-ui-body-5xl-line-height-squished:2rem;--eds-typography-ui-body-6xl-font-size:2.313rem;--eds-typography-ui-body-6xl-tracking-tight:-4.07px;--eds-typography-ui-body-6xl-tracking-normal:0px;--eds-typography-ui-body-6xl-tracking-wide:4.07px;--eds-typography-ui-body-6xl-font-weight-lighter:300;--eds-typography-ui-body-6xl-font-weight-normal:400;--eds-typography-ui-body-6xl-font-weight-bolder:500;--eds-typography-ui-body-6xl-line-height-default:2.5rem;--eds-typography-ui-body-6xl-line-height-squished:2.25rem;--eds-typography-header-font-family:"Equinor";--eds-typography-header-xs-font-size:.75rem;--eds-typography-header-xs-tracking-tight:-1.15px;--eds-typography-header-xs-tracking-normal:0px;--eds-typography-header-xs-tracking-wide:1.15px;--eds-typography-header-xs-font-weight-lighter:300;--eds-typography-header-xs-font-weight-normal:400;--eds-typography-header-xs-font-weight-bolder:500;--eds-typography-header-xs-line-height-default:1rem;--eds-typography-header-xs-line-height-squished:.75rem;--eds-typography-header-sm-font-size:.875rem;--eds-typography-header-sm-tracking-tight:-1.32px;--eds-typography-header-sm-tracking-normal:0px;--eds-typography-header-sm-tracking-wide:1.32px;--eds-typography-header-sm-font-weight-lighter:300;--eds-typography-header-sm-font-weight-normal:400;--eds-typography-header-sm-font-weight-bolder:500;--eds-typography-header-sm-line-height-default:1rem;--eds-typography-header-sm-line-height-squished:.75rem;--eds-typography-header-md-font-size:1rem;--eds-typography-header-md-tracking-tight:-1.54px;--eds-typography-header-md-tracking-normal:0px;--eds-typography-header-md-tracking-wide:1.54px;--eds-typography-header-md-font-weight-lighter:300;--eds-typography-header-md-font-weight-normal:400;--eds-typography-header-md-font-weight-bolder:500;--eds-typography-header-md-line-height-default:1.25rem;--eds-typography-header-md-line-height-squished:1rem;--eds-typography-header-lg-font-size:1.125rem;--eds-typography-header-lg-tracking-tight:-1.76px;--eds-typography-header-lg-tracking-normal:0px;--eds-typography-header-lg-tracking-wide:1.76px;--eds-typography-header-lg-font-weight-lighter:300;--eds-typography-header-lg-font-weight-normal:400;--eds-typography-header-lg-font-weight-bolder:500;--eds-typography-header-lg-line-height-default:1.5rem;--eds-typography-header-lg-line-height-squished:1.25rem;--eds-typography-header-xl-font-size:1.313rem;--eds-typography-header-xl-tracking-tight:-1.76px;--eds-typography-header-xl-tracking-normal:0px;--eds-typography-header-xl-tracking-wide:2.035px;--eds-typography-header-xl-font-weight-lighter:300;--eds-typography-header-xl-font-weight-normal:400;--eds-typography-header-xl-font-weight-bolder:500;--eds-typography-header-xl-line-height-default:1.5rem;--eds-typography-header-xl-line-height-squished:1.25rem;--eds-typography-header-2xl-font-size:1.5rem;--eds-typography-header-2xl-tracking-tight:-2.31px;--eds-typography-header-2xl-tracking-normal:0px;--eds-typography-header-2xl-tracking-wide:2.31px;--eds-typography-header-2xl-font-weight-lighter:300;--eds-typography-header-2xl-font-weight-normal:400;--eds-typography-header-2xl-font-weight-bolder:500;--eds-typography-header-2xl-line-height-default:1.75rem;--eds-typography-header-2xl-line-height-squished:1.5rem;--eds-typography-header-3xl-font-size:1.719rem;--eds-typography-header-3xl-tracking-tight:-2.695px;--eds-typography-header-3xl-tracking-normal:0px;--eds-typography-header-3xl-tracking-wide:2.695px;--eds-typography-header-3xl-font-weight-lighter:300;--eds-typography-header-3xl-font-weight-normal:400;--eds-typography-header-3xl-font-weight-bolder:500;--eds-typography-header-3xl-line-height-default:2rem;--eds-typography-header-3xl-line-height-squished:1.75rem;--eds-typography-header-4xl-font-size:1.969rem;--eds-typography-header-4xl-tracking-tight:-3.08px;--eds-typography-header-4xl-tracking-normal:0px;--eds-typography-header-4xl-tracking-wide:3.08px;--eds-typography-header-4xl-font-weight-lighter:300;--eds-typography-header-4xl-font-weight-normal:400;--eds-typography-header-4xl-font-weight-bolder:500;--eds-typography-header-4xl-line-height-default:2rem;--eds-typography-header-4xl-line-height-squished:1.75rem;--eds-typography-header-5xl-font-size:2.281rem;--eds-typography-header-5xl-tracking-tight:-3.52px;--eds-typography-header-5xl-tracking-normal:0px;--eds-typography-header-5xl-tracking-wide:3.52px;--eds-typography-header-5xl-font-weight-lighter:300;--eds-typography-header-5xl-font-weight-normal:400;--eds-typography-header-5xl-font-weight-bolder:500;--eds-typography-header-5xl-line-height-default:2.25rem;--eds-typography-header-5xl-line-height-squished:2rem;--eds-typography-header-6xl-font-size:2.625rem;--eds-typography-header-6xl-tracking-tight:-4.07px;--eds-typography-header-6xl-tracking-normal:0px;--eds-typography-header-6xl-tracking-wide:4.07px;--eds-typography-header-6xl-font-weight-lighter:300;--eds-typography-header-6xl-font-weight-normal:400;--eds-typography-header-6xl-font-weight-bolder:500;--eds-typography-header-6xl-line-height-default:2.5rem;--eds-typography-header-6xl-line-height-squished:2.25rem;--eds-container-space-horizontal:1rem;--eds-container-space-vertical:1rem;--eds-page-space-horizontal:1.5rem;--eds-page-space-vertical:1.5rem;--eds-generic-gap-horizontal:.5rem;--eds-generic-gap-vertical:.5rem;--eds-generic-space-horizontal:.5rem;--eds-generic-space-vertical:.5rem;--eds-selectable-space-horizontal:.5rem;--eds-selectable-space-vertical:.5rem;--eds-spacing-proportions-xs-horizontal:.5rem;--eds-spacing-proportions-xs-vertical:.5rem;--eds-spacing-proportions-sm-horizontal:.75rem;--eds-spacing-proportions-sm-vertical:.75rem;--eds-spacing-proportions-md-horizontal:1rem;--eds-spacing-proportions-md-vertical:1rem;--eds-spacing-proportions-lg-horizontal:1.25rem;--eds-spacing-proportions-lg-vertical:1.25rem;--eds-spacing-proportions-xl-horizontal:1.5rem;--eds-spacing-proportions-xl-vertical:1.5rem;--eds-selectable-gap-horizontal:.5rem;--eds-selectable-gap-vertical:.5rem;--eds-container-gap-horizontal:1rem;--eds-container-gap-vertical:1rem;--eds-page-gap-horizontal:1.5rem;--eds-page-gap-vertical:1.5rem;--eds-spacing-proportions-xs-horizontal:var(--eds-spacing-inset-xs-horizontal);--eds-spacing-proportions-xs-vertical:var(--eds-spacing-inset-xs-vertical-squared);--eds-spacing-proportions-sm-horizontal:var(--eds-spacing-inset-sm-horizontal);--eds-spacing-proportions-sm-vertical:var(--eds-spacing-inset-sm-vertical-squared);--eds-spacing-proportions-md-horizontal:var(--eds-spacing-inset-md-horizontal);--eds-spacing-proportions-md-vertical:var(--eds-spacing-inset-md-vertical-squared);--eds-spacing-proportions-lg-horizontal:var(--eds-spacing-inset-lg-horizontal);--eds-spacing-proportions-lg-vertical:var(--eds-spacing-inset-lg-vertical-squared);--eds-spacing-proportions-xl-horizontal:var(--eds-spacing-inset-xl-horizontal);--eds-spacing-proportions-xl-vertical:var(--eds-spacing-inset-xl-vertical-squared);--eds-selectable-space-horizontal:var(--eds-spacing-proportions-xs-horizontal);--eds-selectable-space-vertical:var(--eds-spacing-proportions-xs-vertical);--eds-generic-gap-horizontal:var(--eds-spacing-horizontal-xs);--eds-generic-gap-vertical:var(--eds-spacing-vertical-xs);--eds-generic-space-horizontal:var(--eds-spacing-horizontal-xs);--eds-generic-space-vertical:var(--eds-spacing-vertical-xs);--eds-container-space-horizontal:var(--eds-spacing-proportions-md-horizontal);--eds-container-space-vertical:var(--eds-spacing-proportions-md-vertical);--eds-page-space-horizontal:var(--eds-spacing-proportions-xl-horizontal);--eds-page-space-vertical:var(--eds-spacing-proportions-xl-vertical);--eds-selectable-gap-horizontal:var(--eds-spacing-horizontal-xs);--eds-selectable-gap-vertical:var(--eds-spacing-vertical-xs);--eds-container-gap-horizontal:var(--eds-spacing-horizontal-md);--eds-container-gap-vertical:var(--eds-spacing-vertical-md);--eds-page-gap-horizontal:var(--eds-spacing-horizontal-xl);--eds-page-gap-vertical:var(--eds-spacing-vertical-xl);}
:host([color-scheme="light"]),:host([data-color-scheme="light"]){color-scheme:light;--eds-color-bg-floating:#fff;--eds-color-bg-backdrop:#aeaeae;--eds-color-bg-input:#f5f5f5;--eds-color-border-focus:#6fb6e9;--eds-color-text-link:#0070a9;--eds-color-bg-disabled:#e1e1e1;--eds-color-border-disabled:#aeaeae;--eds-color-text-disabled:#aeaeae;--eds-color-accent-1:#eaf8fa;--eds-color-accent-2:#f6ffff;--eds-color-accent-3:#cfe7e9;--eds-color-accent-4:#bbdbdf;--eds-color-accent-5:#a2cdd2;--eds-color-accent-6:#bbdbdf;--eds-color-accent-7:#7cbac1;--eds-color-accent-8:#21767e;--eds-color-accent-9:#206f77;--eds-color-accent-10:#205c62;--eds-color-accent-11:#20565c;--eds-color-accent-12:#1f6369;--eds-color-accent-13:#141f20;--eds-color-accent-14:#cae4e7;--eds-color-accent-15:#fff;--eds-color-neutral-1:#f5f5f5;--eds-color-neutral-2:#fff;--eds-color-neutral-3:#e1e1e1;--eds-color-neutral-4:#d4d4d4;--eds-color-neutral-5:#c4c4c4;--eds-color-neutral-6:#d4d4d4;--eds-color-neutral-7:#aeaeae;--eds-color-neutral-8:#696969;--eds-color-neutral-9:#636363;--eds-color-neutral-10:#525252;--eds-color-neutral-11:#4d4d4d;--eds-color-neutral-12:#585858;--eds-color-neutral-13:#1d1d1d;--eds-color-neutral-14:#dedede;--eds-color-neutral-15:#fff;--eds-color-info-1:#e7f8ff;--eds-color-info-2:#f4ffff;--eds-color-info-3:#cae6fa;--eds-color-info-4:#b5daf5;--eds-color-info-5:#99cbf0;--eds-color-info-6:#b5daf5;--eds-color-info-7:#6fb6e9;--eds-color-info-8:#0070a9;--eds-color-info-9:#006aa0;--eds-color-info-10:#085883;--eds-color-info-11:#0e5279;--eds-color-info-12:#015e8d;--eds-color-info-13:#121e27;--eds-color-info-14:#c5e3f9;--eds-color-info-15:#fff;--eds-color-success-1:#eafbe8;--eds-color-success-2:#f6fff5;--eds-color-success-3:#cfeacc;--eds-color-success-4:#bbe0b8;--eds-color-success-5:#a2d49e;--eds-color-success-6:#bbe0b8;--eds-color-success-7:#7cc278;--eds-color-success-8:#227e22;--eds-color-success-9:#207720;--eds-color-success-10:#20621f;--eds-color-success-11:#215c1f;--eds-color-success-12:#20691f;--eds-color-success-13:#142114;--eds-color-success-14:#cae8c7;--eds-color-success-15:#fff;--eds-color-warning-1:#fff1e2;--eds-color-warning-2:#fffcf0;--eds-color-warning-3:#fbdac1;--eds-color-warning-4:#f6caaa;--eds-color-warning-5:#f0b689;--eds-color-warning-6:#f6caaa;--eds-color-warning-7:#e89959;--eds-color-warning-8:#a34e00;--eds-color-warning-9:#9b4900;--eds-color-warning-10:#813e00;--eds-color-warning-11:#773a00;--eds-color-warning-12:#8a4100;--eds-color-warning-13:#27190e;--eds-color-warning-14:#fad6bc;--eds-color-warning-15:#fff;--eds-color-danger-1:#ffecea;--eds-color-danger-2:#fff9f8;--eds-color-danger-3:#ffd0ce;--eds-color-danger-4:#ffbcba;--eds-color-danger-5:#ffa3a1;--eds-color-danger-6:#ffbcba;--eds-color-danger-7:#ff7a7d;--eds-color-danger-8:#c6002d;--eds-color-danger-9:#bc002a;--eds-color-danger-10:#9a1026;--eds-color-danger-11:#8e1525;--eds-color-danger-12:#a50827;--eds-color-danger-13:#2e1414;--eds-color-danger-14:#ffcbc9;--eds-color-danger-15:#fff;--eds-color-bg-neutral-canvas:var(--eds-color-neutral-1);--eds-color-bg-neutral-surface:var(--eds-color-neutral-2);--eds-color-bg-neutral-fill-muted-default:var(--eds-color-neutral-3);--eds-color-bg-neutral-fill-muted-hover:var(--eds-color-neutral-4);--eds-color-bg-neutral-fill-muted-active:var(--eds-color-neutral-5);--eds-color-bg-neutral-fill-emphasis-default:var(--eds-color-neutral-9);--eds-color-bg-neutral-fill-emphasis-hover:var(--eds-color-neutral-10);--eds-color-bg-neutral-fill-emphasis-active:var(--eds-color-neutral-11);--eds-color-bg-accent-canvas:var(--eds-color-accent-1);--eds-color-bg-accent-surface:var(--eds-color-accent-2);--eds-color-bg-accent-fill-muted-default:var(--eds-color-accent-3);--eds-color-bg-accent-fill-muted-hover:var(--eds-color-accent-4);--eds-color-bg-accent-fill-muted-active:var(--eds-color-accent-5);--eds-color-bg-accent-fill-emphasis-default:var(--eds-color-accent-9);--eds-color-bg-accent-fill-emphasis-hover:var(--eds-color-accent-10);--eds-color-bg-accent-fill-emphasis-active:var(--eds-color-accent-11);--eds-color-bg-success-canvas:var(--eds-color-success-1);--eds-color-bg-success-surface:var(--eds-color-success-2);--eds-color-bg-success-fill-muted-default:var(--eds-color-success-3);--eds-color-bg-success-fill-muted-hover:var(--eds-color-success-4);--eds-color-bg-success-fill-muted-active:var(--eds-color-success-5);--eds-color-bg-success-fill-emphasis-default:var(--eds-color-success-9);--eds-color-bg-success-fill-emphasis-hover:var(--eds-color-success-10);--eds-color-bg-success-fill-emphasis-active:var(--eds-color-success-11);--eds-color-bg-info-canvas:var(--eds-color-info-1);--eds-color-bg-info-surface:var(--eds-color-info-2);--eds-color-bg-info-fill-muted-default:var(--eds-color-info-3);--eds-color-bg-info-fill-muted-hover:var(--eds-color-info-4);--eds-color-bg-info-fill-muted-active:var(--eds-color-info-5);--eds-color-bg-info-fill-emphasis-default:var(--eds-color-info-9);--eds-color-bg-info-fill-emphasis-hover:var(--eds-color-info-10);--eds-color-bg-info-fill-emphasis-active:var(--eds-color-info-11);--eds-color-bg-warning-canvas:var(--eds-color-warning-1);--eds-color-bg-warning-surface:var(--eds-color-warning-2);--eds-color-bg-warning-fill-muted-default:var(--eds-color-warning-3);--eds-color-bg-warning-fill-muted-hover:var(--eds-color-warning-4);--eds-color-bg-warning-fill-muted-active:var(--eds-color-warning-5);--eds-color-bg-warning-fill-emphasis-default:var(--eds-color-warning-9);--eds-color-bg-warning-fill-emphasis-hover:var(--eds-color-warning-10);--eds-color-bg-warning-fill-emphasis-active:var(--eds-color-warning-11);--eds-color-bg-danger-canvas:var(--eds-color-danger-1);--eds-color-bg-danger-surface:var(--eds-color-danger-2);--eds-color-bg-danger-fill-muted-default:var(--eds-color-danger-3);--eds-color-bg-danger-fill-muted-hover:var(--eds-color-danger-4);--eds-color-bg-danger-fill-muted-active:var(--eds-color-danger-5);--eds-color-bg-danger-fill-emphasis-default:var(--eds-color-danger-9);--eds-color-bg-danger-fill-emphasis-hover:var(--eds-color-danger-10);--eds-color-bg-danger-fill-emphasis-active:var(--eds-color-danger-11);--eds-color-border-neutral-subtle:var(--eds-color-neutral-6);--eds-color-border-neutral-medium:var(--eds-color-neutral-7);--eds-color-border-neutral-strong:var(--eds-color-neutral-8);--eds-color-border-accent-subtle:var(--eds-color-accent-6);--eds-color-border-accent-medium:var(--eds-color-accent-7);--eds-color-border-accent-strong:var(--eds-color-accent-8);--eds-color-border-success-subtle:var(--eds-color-success-6);--eds-color-border-success-medium:var(--eds-color-success-7);--eds-color-border-success-strong:var(--eds-color-success-8);--eds-color-border-info-subtle:var(--eds-color-info-6);--eds-color-border-info-medium:var(--eds-color-info-7);--eds-color-border-info-strong:var(--eds-color-info-8);--eds-color-border-warning-subtle:var(--eds-color-warning-6);--eds-color-border-warning-medium:var(--eds-color-warning-7);--eds-color-border-warning-strong:var(--eds-color-warning-8);--eds-color-border-danger-subtle:var(--eds-color-danger-6);--eds-color-border-danger-medium:var(--eds-color-danger-7);--eds-color-border-danger-strong:var(--eds-color-danger-8);--eds-color-text-neutral-subtle:var(--eds-color-neutral-12);--eds-color-text-neutral-strong:var(--eds-color-neutral-13);--eds-color-text-neutral-subtle-on-emphasis:var(--eds-color-neutral-14);--eds-color-text-neutral-strong-on-emphasis:var(--eds-color-neutral-15);--eds-color-text-accent-subtle:var(--eds-color-accent-12);--eds-color-text-accent-strong:var(--eds-color-accent-13);--eds-color-text-accent-subtle-on-emphasis:var(--eds-color-accent-14);--eds-color-text-accent-strong-on-emphasis:var(--eds-color-accent-15);--eds-color-text-success-subtle:var(--eds-color-success-12);--eds-color-text-success-strong:var(--eds-color-success-13);--eds-color-text-success-subtle-on-emphasis:var(--eds-color-success-14);--eds-color-text-success-strong-on-emphasis:var(--eds-color-success-15);--eds-color-text-info-subtle:var(--eds-color-info-12);--eds-color-text-info-strong:var(--eds-color-info-13);--eds-color-text-info-subtle-on-emphasis:var(--eds-color-info-14);--eds-color-text-info-strong-on-emphasis:var(--eds-color-info-15);--eds-color-text-warning-subtle:var(--eds-color-warning-12);--eds-color-text-warning-strong:var(--eds-color-warning-13);--eds-color-text-warning-subtle-on-emphasis:var(--eds-color-warning-14);--eds-color-text-warning-strong-on-emphasis:var(--eds-color-warning-15);--eds-color-text-danger-subtle:var(--eds-color-danger-12);--eds-color-text-danger-strong:var(--eds-color-danger-13);--eds-color-text-danger-subtle-on-emphasis:var(--eds-color-danger-14);--eds-color-text-danger-strong-on-emphasis:var(--eds-color-danger-15);--eds-elevation-low:0px 1px 8px 0px #0003, 0px 4px 8px 3px #0000001f;--eds-elevation-high:0px 4px 12px 0px #0003, 0px 12px 16px 6px #0000001f;--eds-color-bg-fill-muted-default:var(--eds-color-neutral-3);--eds-color-bg-fill-muted-hover:var(--eds-color-neutral-4);--eds-color-bg-fill-muted-active:var(--eds-color-neutral-5);--eds-color-bg-fill-muted-disabled:var(--eds-color-neutral-3);--eds-color-bg-fill-emphasis-default:var(--eds-color-neutral-9);--eds-color-bg-fill-emphasis-hover:var(--eds-color-neutral-10);--eds-color-bg-fill-emphasis-active:var(--eds-color-neutral-11);--eds-color-bg-fill-emphasis-disabled:var(--eds-color-neutral-3);--eds-color-bg-canvas:var(--eds-color-neutral-1);--eds-color-bg-surface:var(--eds-color-neutral-2);--eds-color-border-subtle:var(--eds-color-neutral-6);--eds-color-border-medium:var(--eds-color-neutral-7);--eds-color-border-strong:var(--eds-color-neutral-8);--eds-color-border-disabled:var(--eds-color-neutral-7);--eds-color-text-subtle:var(--eds-color-neutral-12);--eds-color-text-strong:var(--eds-color-neutral-13);--eds-color-text-disabled:var(--eds-color-neutral-7);--eds-color-text-subtle-on-emphasis:var(--eds-color-neutral-14);--eds-color-text-strong-on-emphasis:var(--eds-color-neutral-15);--eds-sizing-icon-xs:1rem;--eds-sizing-icon-sm:1.125rem;--eds-sizing-icon-md:1.25rem;--eds-sizing-icon-lg:1.5rem;--eds-sizing-icon-xl:1.75rem;--eds-sizing-icon-2xl:2rem;--eds-sizing-icon-3xl:2.313rem;--eds-sizing-icon-4xl:2.625rem;--eds-sizing-icon-5xl:3rem;--eds-sizing-icon-6xl:3.5rem;--eds-sizing-selectable-xs:1.25rem;--eds-sizing-selectable-sm:1.5rem;--eds-sizing-selectable-md:2.25rem;--eds-sizing-selectable-lg:2.75rem;--eds-sizing-selectable-xl:3.25rem;--eds-sizing-selectable-2xl:3.75rem;--eds-sizing-stroke-thin:.063rem;--eds-sizing-stroke-thick:.125rem;--eds-sizing-stroke-none:0rem;--eds-spacing-icon-xs-gap-horizontal:.406rem;--eds-spacing-icon-xs-gap-vertical:.406rem;--eds-spacing-icon-sm-gap-horizontal:.469rem;--eds-spacing-icon-sm-gap-vertical:.469rem;--eds-spacing-icon-md-gap-horizontal:.531rem;--eds-spacing-icon-md-gap-vertical:.531rem;--eds-spacing-icon-lg-gap-horizontal:.625rem;--eds-spacing-icon-lg-gap-vertical:.625rem;--eds-spacing-icon-xl-gap-horizontal:.719rem;--eds-spacing-icon-xl-gap-vertical:.719rem;--eds-spacing-icon-2xl-gap-horizontal:.813rem;--eds-spacing-icon-2xl-gap-vertical:.813rem;--eds-spacing-icon-3xl-gap-horizontal:.938rem;--eds-spacing-icon-3xl-gap-vertical:.938rem;--eds-spacing-icon-4xl-gap-horizontal:1.094rem;--eds-spacing-icon-4xl-gap-vertical:1.094rem;--eds-spacing-icon-5xl-gap-horizontal:1.25rem;--eds-spacing-icon-5xl-gap-vertical:1.25rem;--eds-spacing-icon-6xl-gap-horizontal:1.438rem;--eds-spacing-icon-6xl-gap-vertical:1.438rem;--eds-spacing-border-radius-rounded:.25rem;--eds-spacing-border-radius-pill:62.5rem;--eds-spacing-border-radius-none:0rem;--eds-spacing-inset-xs-horizontal:.5rem;--eds-spacing-inset-xs-vertical-squished:.375rem;--eds-spacing-inset-xs-vertical-squared:.5rem;--eds-spacing-inset-xs-vertical-stretched:.75rem;--eds-spacing-inset-sm-horizontal:.75rem;--eds-spacing-inset-sm-vertical-squished:.5rem;--eds-spacing-inset-sm-vertical-squared:.75rem;--eds-spacing-inset-sm-vertical-stretched:1rem;--eds-spacing-inset-md-horizontal:1rem;--eds-spacing-inset-md-vertical-squished:.75rem;--eds-spacing-inset-md-vertical-squared:1rem;--eds-spacing-inset-md-vertical-stretched:1.25rem;--eds-spacing-inset-lg-horizontal:1.25rem;--eds-spacing-inset-lg-vertical-squished:1rem;--eds-spacing-inset-lg-vertical-squared:1.25rem;--eds-spacing-inset-lg-vertical-stretched:1.5rem;--eds-spacing-inset-xl-horizontal:1.5rem;--eds-spacing-inset-xl-vertical-squished:1.25rem;--eds-spacing-inset-xl-vertical-squared:1.5rem;--eds-spacing-inset-xl-vertical-stretched:1.75rem;--eds-spacing-horizontal-4xs:.125rem;--eds-spacing-horizontal-3xs:.25rem;--eds-spacing-horizontal-2xs:.375rem;--eds-spacing-horizontal-xs:.5rem;--eds-spacing-horizontal-sm:.75rem;--eds-spacing-horizontal-md:1rem;--eds-spacing-horizontal-lg:1.25rem;--eds-spacing-horizontal-xl:1.5rem;--eds-spacing-horizontal-2xl:1.75rem;--eds-spacing-horizontal-3xl:2rem;--eds-spacing-vertical-4xs:.125rem;--eds-spacing-vertical-3xs:.25rem;--eds-spacing-vertical-2xs:.375rem;--eds-spacing-vertical-xs:.5rem;--eds-spacing-vertical-sm:.75rem;--eds-spacing-vertical-md:1rem;--eds-spacing-vertical-lg:1.25rem;--eds-spacing-vertical-xl:1.5rem;--eds-spacing-vertical-2xl:1.75rem;--eds-spacing-vertical-3xl:2rem;--eds-typography-ui-body-xs-font-size:.656rem;--eds-typography-ui-body-xs-tracking-tight:-1.15px;--eds-typography-ui-body-xs-tracking-normal:0px;--eds-typography-ui-body-xs-tracking-wide:1.15px;--eds-typography-ui-body-xs-font-weight-lighter:300;--eds-typography-ui-body-xs-font-weight-normal:400;--eds-typography-ui-body-xs-font-weight-bolder:500;--eds-typography-ui-body-xs-line-height-default:1rem;--eds-typography-ui-body-xs-line-height-squished:.75rem;--eds-typography-ui-body-sm-font-size:.75rem;--eds-typography-ui-body-sm-tracking-tight:-1.32px;--eds-typography-ui-body-sm-tracking-normal:0px;--eds-typography-ui-body-sm-tracking-wide:1.32px;--eds-typography-ui-body-sm-font-weight-lighter:300;--eds-typography-ui-body-sm-font-weight-normal:400;--eds-typography-ui-body-sm-font-weight-bolder:500;--eds-typography-ui-body-sm-line-height-default:1rem;--eds-typography-ui-body-sm-line-height-squished:.75rem;--eds-typography-ui-body-font-family:"Inter";--eds-typography-ui-body-md-font-size:.875rem;--eds-typography-ui-body-md-tracking-tight:-1.54px;--eds-typography-ui-body-md-tracking-normal:0px;--eds-typography-ui-body-md-tracking-wide:1.54px;--eds-typography-ui-body-md-font-weight-lighter:300;--eds-typography-ui-body-md-font-weight-normal:400;--eds-typography-ui-body-md-font-weight-bolder:500;--eds-typography-ui-body-md-line-height-default:1.25rem;--eds-typography-ui-body-md-line-height-squished:1rem;--eds-typography-ui-body-lg-font-size:1rem;--eds-typography-ui-body-lg-tracking-tight:-1.76px;--eds-typography-ui-body-lg-tracking-normal:0px;--eds-typography-ui-body-lg-tracking-wide:1.76px;--eds-typography-ui-body-lg-font-weight-lighter:300;--eds-typography-ui-body-lg-font-weight-normal:400;--eds-typography-ui-body-lg-font-weight-bolder:500;--eds-typography-ui-body-lg-line-height-default:1.5rem;--eds-typography-ui-body-lg-line-height-squished:1.25rem;--eds-typography-ui-body-xl-font-size:1.156rem;--eds-typography-ui-body-xl-tracking-tight:-1.76px;--eds-typography-ui-body-xl-tracking-normal:0px;--eds-typography-ui-body-xl-tracking-wide:2.035px;--eds-typography-ui-body-xl-font-weight-lighter:300;--eds-typography-ui-body-xl-font-weight-normal:400;--eds-typography-ui-body-xl-font-weight-bolder:500;--eds-typography-ui-body-xl-line-height-default:1.5rem;--eds-typography-ui-body-xl-line-height-squished:1.25rem;--eds-typography-ui-body-2xl-font-size:1.313rem;--eds-typography-ui-body-2xl-tracking-tight:-2.31px;--eds-typography-ui-body-2xl-tracking-normal:0px;--eds-typography-ui-body-2xl-tracking-wide:2.31px;--eds-typography-ui-body-2xl-font-weight-lighter:300;--eds-typography-ui-body-2xl-font-weight-normal:400;--eds-typography-ui-body-2xl-font-weight-bolder:500;--eds-typography-ui-body-2xl-line-height-default:1.75rem;--eds-typography-ui-body-2xl-line-height-squished:1.5rem;--eds-typography-ui-body-3xl-font-size:1.531rem;--eds-typography-ui-body-3xl-tracking-tight:-2.695px;--eds-typography-ui-body-3xl-tracking-normal:0px;--eds-typography-ui-body-3xl-tracking-wide:2.695px;--eds-typography-ui-body-3xl-font-weight-lighter:300;--eds-typography-ui-body-3xl-font-weight-normal:400;--eds-typography-ui-body-3xl-font-weight-bolder:500;--eds-typography-ui-body-3xl-line-height-default:2rem;--eds-typography-ui-body-3xl-line-height-squished:1.75rem;--eds-typography-ui-body-4xl-font-size:1.75rem;--eds-typography-ui-body-4xl-tracking-tight:-3.08px;--eds-typography-ui-body-4xl-tracking-normal:0px;--eds-typography-ui-body-4xl-tracking-wide:3.08px;--eds-typography-ui-body-4xl-font-weight-lighter:300;--eds-typography-ui-body-4xl-font-weight-normal:400;--eds-typography-ui-body-4xl-font-weight-bolder:500;--eds-typography-ui-body-4xl-line-height-default:2rem;--eds-typography-ui-body-4xl-line-height-squished:1.75rem;--eds-typography-ui-body-5xl-font-size:2rem;--eds-typography-ui-body-5xl-tracking-tight:-3.52px;--eds-typography-ui-body-5xl-tracking-normal:0px;--eds-typography-ui-body-5xl-tracking-wide:3.52px;--eds-typography-ui-body-5xl-font-weight-lighter:300;--eds-typography-ui-body-5xl-font-weight-normal:400;--eds-typography-ui-body-5xl-font-weight-bolder:500;--eds-typography-ui-body-5xl-line-height-default:2.25rem;--eds-typography-ui-body-5xl-line-height-squished:2rem;--eds-typography-ui-body-6xl-font-size:2.313rem;--eds-typography-ui-body-6xl-tracking-tight:-4.07px;--eds-typography-ui-body-6xl-tracking-normal:0px;--eds-typography-ui-body-6xl-tracking-wide:4.07px;--eds-typography-ui-body-6xl-font-weight-lighter:300;--eds-typography-ui-body-6xl-font-weight-normal:400;--eds-typography-ui-body-6xl-font-weight-bolder:500;--eds-typography-ui-body-6xl-line-height-default:2.5rem;--eds-typography-ui-body-6xl-line-height-squished:2.25rem;--eds-typography-header-font-family:"Equinor";--eds-typography-header-xs-font-size:.75rem;--eds-typography-header-xs-tracking-tight:-1.15px;--eds-typography-header-xs-tracking-normal:0px;--eds-typography-header-xs-tracking-wide:1.15px;--eds-typography-header-xs-font-weight-lighter:300;--eds-typography-header-xs-font-weight-normal:400;--eds-typography-header-xs-font-weight-bolder:500;--eds-typography-header-xs-line-height-default:1rem;--eds-typography-header-xs-line-height-squished:.75rem;--eds-typography-header-sm-font-size:.875rem;--eds-typography-header-sm-tracking-tight:-1.32px;--eds-typography-header-sm-tracking-normal:0px;--eds-typography-header-sm-tracking-wide:1.32px;--eds-typography-header-sm-font-weight-lighter:300;--eds-typography-header-sm-font-weight-normal:400;--eds-typography-header-sm-font-weight-bolder:500;--eds-typography-header-sm-line-height-default:1rem;--eds-typography-header-sm-line-height-squished:.75rem;--eds-typography-header-md-font-size:1rem;--eds-typography-header-md-tracking-tight:-1.54px;--eds-typography-header-md-tracking-normal:0px;--eds-typography-header-md-tracking-wide:1.54px;--eds-typography-header-md-font-weight-lighter:300;--eds-typography-header-md-font-weight-normal:400;--eds-typography-header-md-font-weight-bolder:500;--eds-typography-header-md-line-height-default:1.25rem;--eds-typography-header-md-line-height-squished:1rem;--eds-typography-header-lg-font-size:1.125rem;--eds-typography-header-lg-tracking-tight:-1.76px;--eds-typography-header-lg-tracking-normal:0px;--eds-typography-header-lg-tracking-wide:1.76px;--eds-typography-header-lg-font-weight-lighter:300;--eds-typography-header-lg-font-weight-normal:400;--eds-typography-header-lg-font-weight-bolder:500;--eds-typography-header-lg-line-height-default:1.5rem;--eds-typography-header-lg-line-height-squished:1.25rem;--eds-typography-header-xl-font-size:1.313rem;--eds-typography-header-xl-tracking-tight:-1.76px;--eds-typography-header-xl-tracking-normal:0px;--eds-typography-header-xl-tracking-wide:2.035px;--eds-typography-header-xl-font-weight-lighter:300;--eds-typography-header-xl-font-weight-normal:400;--eds-typography-header-xl-font-weight-bolder:500;--eds-typography-header-xl-line-height-default:1.5rem;--eds-typography-header-xl-line-height-squished:1.25rem;--eds-typography-header-2xl-font-size:1.5rem;--eds-typography-header-2xl-tracking-tight:-2.31px;--eds-typography-header-2xl-tracking-normal:0px;--eds-typography-header-2xl-tracking-wide:2.31px;--eds-typography-header-2xl-font-weight-lighter:300;--eds-typography-header-2xl-font-weight-normal:400;--eds-typography-header-2xl-font-weight-bolder:500;--eds-typography-header-2xl-line-height-default:1.75rem;--eds-typography-header-2xl-line-height-squished:1.5rem;--eds-typography-header-3xl-font-size:1.719rem;--eds-typography-header-3xl-tracking-tight:-2.695px;--eds-typography-header-3xl-tracking-normal:0px;--eds-typography-header-3xl-tracking-wide:2.695px;--eds-typography-header-3xl-font-weight-lighter:300;--eds-typography-header-3xl-font-weight-normal:400;--eds-typography-header-3xl-font-weight-bolder:500;--eds-typography-header-3xl-line-height-default:2rem;--eds-typography-header-3xl-line-height-squished:1.75rem;--eds-typography-header-4xl-font-size:1.969rem;--eds-typography-header-4xl-tracking-tight:-3.08px;--eds-typography-header-4xl-tracking-normal:0px;--eds-typography-header-4xl-tracking-wide:3.08px;--eds-typography-header-4xl-font-weight-lighter:300;--eds-typography-header-4xl-font-weight-normal:400;--eds-typography-header-4xl-font-weight-bolder:500;--eds-typography-header-4xl-line-height-default:2rem;--eds-typography-header-4xl-line-height-squished:1.75rem;--eds-typography-header-5xl-font-size:2.281rem;--eds-typography-header-5xl-tracking-tight:-3.52px;--eds-typography-header-5xl-tracking-normal:0px;--eds-typography-header-5xl-tracking-wide:3.52px;--eds-typography-header-5xl-font-weight-lighter:300;--eds-typography-header-5xl-font-weight-normal:400;--eds-typography-header-5xl-font-weight-bolder:500;--eds-typography-header-5xl-line-height-default:2.25rem;--eds-typography-header-5xl-line-height-squished:2rem;--eds-typography-header-6xl-font-size:2.625rem;--eds-typography-header-6xl-tracking-tight:-4.07px;--eds-typography-header-6xl-tracking-normal:0px;--eds-typography-header-6xl-tracking-wide:4.07px;--eds-typography-header-6xl-font-weight-lighter:300;--eds-typography-header-6xl-font-weight-normal:400;--eds-typography-header-6xl-font-weight-bolder:500;--eds-typography-header-6xl-line-height-default:2.5rem;--eds-typography-header-6xl-line-height-squished:2.25rem;--eds-container-space-horizontal:1rem;--eds-container-space-vertical:1rem;--eds-page-space-horizontal:1.5rem;--eds-page-space-vertical:1.5rem;--eds-generic-gap-horizontal:.5rem;--eds-generic-gap-vertical:.5rem;--eds-generic-space-horizontal:.5rem;--eds-generic-space-vertical:.5rem;--eds-selectable-space-horizontal:.5rem;--eds-selectable-space-vertical:.5rem;--eds-spacing-proportions-xs-horizontal:.5rem;--eds-spacing-proportions-xs-vertical:.5rem;--eds-spacing-proportions-sm-horizontal:.75rem;--eds-spacing-proportions-sm-vertical:.75rem;--eds-spacing-proportions-md-horizontal:1rem;--eds-spacing-proportions-md-vertical:1rem;--eds-spacing-proportions-lg-horizontal:1.25rem;--eds-spacing-proportions-lg-vertical:1.25rem;--eds-spacing-proportions-xl-horizontal:1.5rem;--eds-spacing-proportions-xl-vertical:1.5rem;--eds-selectable-gap-horizontal:.5rem;--eds-selectable-gap-vertical:.5rem;--eds-container-gap-horizontal:1rem;--eds-container-gap-vertical:1rem;--eds-page-gap-horizontal:1.5rem;--eds-page-gap-vertical:1.5rem;--eds-spacing-proportions-xs-horizontal:var(--eds-spacing-inset-xs-horizontal);--eds-spacing-proportions-xs-vertical:var(--eds-spacing-inset-xs-vertical-squared);--eds-spacing-proportions-sm-horizontal:var(--eds-spacing-inset-sm-horizontal);--eds-spacing-proportions-sm-vertical:var(--eds-spacing-inset-sm-vertical-squared);--eds-spacing-proportions-md-horizontal:var(--eds-spacing-inset-md-horizontal);--eds-spacing-proportions-md-vertical:var(--eds-spacing-inset-md-vertical-squared);--eds-spacing-proportions-lg-horizontal:var(--eds-spacing-inset-lg-horizontal);--eds-spacing-proportions-lg-vertical:var(--eds-spacing-inset-lg-vertical-squared);--eds-spacing-proportions-xl-horizontal:var(--eds-spacing-inset-xl-horizontal);--eds-spacing-proportions-xl-vertical:var(--eds-spacing-inset-xl-vertical-squared);--eds-selectable-space-horizontal:var(--eds-spacing-proportions-xs-horizontal);--eds-selectable-space-vertical:var(--eds-spacing-proportions-xs-vertical);--eds-generic-gap-horizontal:var(--eds-spacing-horizontal-xs);--eds-generic-gap-vertical:var(--eds-spacing-vertical-xs);--eds-generic-space-horizontal:var(--eds-spacing-horizontal-xs);--eds-generic-space-vertical:var(--eds-spacing-vertical-xs);--eds-container-space-horizontal:var(--eds-spacing-proportions-md-horizontal);--eds-container-space-vertical:var(--eds-spacing-proportions-md-vertical);--eds-page-space-horizontal:var(--eds-spacing-proportions-xl-horizontal);--eds-page-space-vertical:var(--eds-spacing-proportions-xl-vertical);--eds-selectable-gap-horizontal:var(--eds-spacing-horizontal-xs);--eds-selectable-gap-vertical:var(--eds-spacing-vertical-xs);--eds-container-gap-horizontal:var(--eds-spacing-horizontal-md);--eds-container-gap-vertical:var(--eds-spacing-vertical-md);--eds-page-gap-horizontal:var(--eds-spacing-horizontal-xl);--eds-page-gap-vertical:var(--eds-spacing-vertical-xl);}
:host([density="comfortable"]),:host([data-density="comfortable"]){--eds-sizing-icon-xs:.875rem;--eds-sizing-icon-sm:1rem;--eds-sizing-icon-md:1.125rem;--eds-sizing-icon-lg:1.25rem;--eds-sizing-icon-xl:1.5rem;--eds-sizing-icon-2xl:1.75rem;--eds-sizing-icon-3xl:2rem;--eds-sizing-icon-4xl:2.313rem;--eds-sizing-icon-5xl:2.625rem;--eds-sizing-icon-6xl:3rem;--eds-sizing-selectable-xs:1rem;--eds-sizing-selectable-sm:1.25rem;--eds-sizing-selectable-md:1.5rem;--eds-sizing-selectable-lg:2.25rem;--eds-sizing-selectable-xl:2.75rem;--eds-sizing-selectable-2xl:3.25rem;--eds-sizing-stroke-thin:.063rem;--eds-sizing-stroke-thick:.125rem;--eds-sizing-stroke-none:0rem;--eds-spacing-icon-xs-gap-horizontal:.344rem;--eds-spacing-icon-xs-gap-vertical:.344rem;--eds-spacing-icon-sm-gap-horizontal:.406rem;--eds-spacing-icon-sm-gap-vertical:.406rem;--eds-spacing-icon-md-gap-horizontal:.469rem;--eds-spacing-icon-md-gap-vertical:.469rem;--eds-spacing-icon-lg-gap-horizontal:.531rem;--eds-spacing-icon-lg-gap-vertical:.531rem;--eds-spacing-icon-xl-gap-horizontal:.625rem;--eds-spacing-icon-xl-gap-vertical:.625rem;--eds-spacing-icon-2xl-gap-horizontal:.719rem;--eds-spacing-icon-2xl-gap-vertical:.719rem;--eds-spacing-icon-3xl-gap-horizontal:.813rem;--eds-spacing-icon-3xl-gap-vertical:.813rem;--eds-spacing-icon-4xl-gap-horizontal:.938rem;--eds-spacing-icon-4xl-gap-vertical:.938rem;--eds-spacing-icon-5xl-gap-horizontal:1.094rem;--eds-spacing-icon-5xl-gap-vertical:1.094rem;--eds-spacing-icon-6xl-gap-horizontal:1.25rem;--eds-spacing-icon-6xl-gap-vertical:1.25rem;--eds-spacing-border-radius-rounded:.188rem;--eds-spacing-border-radius-pill:62.5rem;--eds-spacing-border-radius-none:0rem;--eds-spacing-inset-xs-horizontal:.375rem;--eds-spacing-inset-xs-vertical-squished:.25rem;--eds-spacing-inset-xs-vertical-squared:.375rem;--eds-spacing-inset-xs-vertical-stretched:.5rem;--eds-spacing-inset-sm-horizontal:.5rem;--eds-spacing-inset-sm-vertical-squished:.375rem;--eds-spacing-inset-sm-vertical-squared:.5rem;--eds-spacing-inset-sm-vertical-stretched:.75rem;--eds-spacing-inset-md-horizontal:.75rem;--eds-spacing-inset-md-vertical-squished:.5rem;--eds-spacing-inset-md-vertical-squared:.75rem;--eds-spacing-inset-md-vertical-stretched:1rem;--eds-spacing-inset-lg-horizontal:1rem;--eds-spacing-inset-lg-vertical-squished:.75rem;--eds-spacing-inset-lg-vertical-squared:1rem;--eds-spacing-inset-lg-vertical-stretched:1.25rem;--eds-spacing-inset-xl-horizontal:1.25rem;--eds-spacing-inset-xl-vertical-squished:1rem;--eds-spacing-inset-xl-vertical-squared:1.25rem;--eds-spacing-inset-xl-vertical-stretched:1.5rem;--eds-spacing-horizontal-4xs:.063rem;--eds-spacing-horizontal-3xs:.125rem;--eds-spacing-horizontal-2xs:.25rem;--eds-spacing-horizontal-xs:.375rem;--eds-spacing-horizontal-sm:.5rem;--eds-spacing-horizontal-md:.75rem;--eds-spacing-horizontal-lg:1rem;--eds-spacing-horizontal-xl:1.25rem;--eds-spacing-horizontal-2xl:1.5rem;--eds-spacing-horizontal-3xl:1.75rem;--eds-spacing-vertical-4xs:.063rem;--eds-spacing-vertical-3xs:.125rem;--eds-spacing-vertical-2xs:.25rem;--eds-spacing-vertical-xs:.375rem;--eds-spacing-vertical-sm:.5rem;--eds-spacing-vertical-md:.75rem;--eds-spacing-vertical-lg:1rem;--eds-spacing-vertical-xl:1.25rem;--eds-spacing-vertical-2xl:1.5rem;--eds-spacing-vertical-3xl:1.75rem;--eds-typography-ui-body-xs-font-size:.563rem;--eds-typography-ui-body-xs-tracking-tight:-.99px;--eds-typography-ui-body-xs-tracking-normal:0px;--eds-typography-ui-body-xs-tracking-wide:.99px;--eds-typography-ui-body-xs-font-weight-lighter:300;--eds-typography-ui-body-xs-font-weight-normal:400;--eds-typography-ui-body-xs-font-weight-bolder:500;--eds-typography-ui-body-xs-line-height-default:.75rem;--eds-typography-ui-body-xs-line-height-squished:.75rem;--eds-typography-ui-body-sm-font-size:.656rem;--eds-typography-ui-body-sm-tracking-tight:-1.15px;--eds-typography-ui-body-sm-tracking-normal:0px;--eds-typography-ui-body-sm-tracking-wide:1.15px;--eds-typography-ui-body-sm-font-weight-lighter:300;--eds-typography-ui-body-sm-font-weight-normal:400;--eds-typography-ui-body-sm-font-weight-bolder:500;--eds-typography-ui-body-sm-line-height-default:1rem;--eds-typography-ui-body-sm-line-height-squished:.75rem;--eds-typography-ui-body-font-family:"Inter";--eds-typography-ui-body-md-font-size:.75rem;--eds-typography-ui-body-md-tracking-tight:-1.32px;--eds-typography-ui-body-md-tracking-normal:0px;--eds-typography-ui-body-md-tracking-wide:1.32px;--eds-typography-ui-body-md-font-weight-lighter:300;--eds-typography-ui-body-md-font-weight-normal:400;--eds-typography-ui-body-md-font-weight-bolder:500;--eds-typography-ui-body-md-line-height-default:1rem;--eds-typography-ui-body-md-line-height-squished:.75rem;--eds-typography-ui-body-lg-font-size:.875rem;--eds-typography-ui-body-lg-tracking-tight:-1.54px;--eds-typography-ui-body-lg-tracking-normal:0px;--eds-typography-ui-body-lg-tracking-wide:1.54px;--eds-typography-ui-body-lg-font-weight-lighter:300;--eds-typography-ui-body-lg-font-weight-normal:400;--eds-typography-ui-body-lg-font-weight-bolder:500;--eds-typography-ui-body-lg-line-height-default:1.25rem;--eds-typography-ui-body-lg-line-height-squished:1rem;--eds-typography-ui-body-xl-font-size:1rem;--eds-typography-ui-body-xl-tracking-tight:-1.76px;--eds-typography-ui-body-xl-tracking-normal:0px;--eds-typography-ui-body-xl-tracking-wide:1.76px;--eds-typography-ui-body-xl-font-weight-lighter:300;--eds-typography-ui-body-xl-font-weight-normal:400;--eds-typography-ui-body-xl-font-weight-bolder:500;--eds-typography-ui-body-xl-line-height-default:1.5rem;--eds-typography-ui-body-xl-line-height-squished:1.25rem;--eds-typography-ui-body-2xl-font-size:1.156rem;--eds-typography-ui-body-2xl-tracking-tight:-1.76px;--eds-typography-ui-body-2xl-tracking-normal:0px;--eds-typography-ui-body-2xl-tracking-wide:2.035px;--eds-typography-ui-body-2xl-font-weight-lighter:300;--eds-typography-ui-body-2xl-font-weight-normal:400;--eds-typography-ui-body-2xl-font-weight-bolder:500;--eds-typography-ui-body-2xl-line-height-default:1.5rem;--eds-typography-ui-body-2xl-line-height-squished:1.25rem;--eds-typography-ui-body-3xl-font-size:1.313rem;--eds-typography-ui-body-3xl-tracking-tight:-2.31px;--eds-typography-ui-body-3xl-tracking-normal:0px;--eds-typography-ui-body-3xl-tracking-wide:2.31px;--eds-typography-ui-body-3xl-font-weight-lighter:300;--eds-typography-ui-body-3xl-font-weight-normal:400;--eds-typography-ui-body-3xl-font-weight-bolder:500;--eds-typography-ui-body-3xl-line-height-default:1.75rem;--eds-typography-ui-body-3xl-line-height-squished:1.5rem;--eds-typography-ui-body-4xl-font-size:1.531rem;--eds-typography-ui-body-4xl-tracking-tight:-2.695px;--eds-typography-ui-body-4xl-tracking-normal:0px;--eds-typography-ui-body-4xl-tracking-wide:2.695px;--eds-typography-ui-body-4xl-font-weight-lighter:300;--eds-typography-ui-body-4xl-font-weight-normal:400;--eds-typography-ui-body-4xl-font-weight-bolder:500;--eds-typography-ui-body-4xl-line-height-default:2rem;--eds-typography-ui-body-4xl-line-height-squished:1.75rem;--eds-typography-ui-body-5xl-font-size:1.75rem;--eds-typography-ui-body-5xl-tracking-tight:-3.08px;--eds-typography-ui-body-5xl-tracking-normal:0px;--eds-typography-ui-body-5xl-tracking-wide:3.08px;--eds-typography-ui-body-5xl-font-weight-lighter:300;--eds-typography-ui-body-5xl-font-weight-normal:400;--eds-typography-ui-body-5xl-font-weight-bolder:500;--eds-typography-ui-body-5xl-line-height-default:2rem;--eds-typography-ui-body-5xl-line-height-squished:1.75rem;--eds-typography-ui-body-6xl-font-size:2rem;--eds-typography-ui-body-6xl-tracking-tight:-3.52px;--eds-typography-ui-body-6xl-tracking-normal:0px;--eds-typography-ui-body-6xl-tracking-wide:3.52px;--eds-typography-ui-body-6xl-font-weight-lighter:300;--eds-typography-ui-body-6xl-font-weight-normal:0px;--eds-typography-ui-body-6xl-font-weight-bolder:500;--eds-typography-ui-body-6xl-line-height-default:2.25rem;--eds-typography-ui-body-6xl-line-height-squished:2rem;--eds-typography-header-font-family:"Equinor";--eds-typography-header-xs-font-size:.656rem;--eds-typography-header-xs-tracking-tight:-.99px;--eds-typography-header-xs-tracking-normal:0px;--eds-typography-header-xs-tracking-wide:.99px;--eds-typography-header-xs-font-weight-lighter:300;--eds-typography-header-xs-font-weight-normal:400;--eds-typography-header-xs-font-weight-bolder:500;--eds-typography-header-xs-line-height-default:.75rem;--eds-typography-header-xs-line-height-squished:.75rem;--eds-typography-header-sm-font-size:.75rem;--eds-typography-header-sm-tracking-tight:-1.15px;--eds-typography-header-sm-tracking-normal:0px;--eds-typography-header-sm-tracking-wide:1.15px;--eds-typography-header-sm-font-weight-lighter:300;--eds-typography-header-sm-font-weight-normal:400;--eds-typography-header-sm-font-weight-bolder:500;--eds-typography-header-sm-line-height-default:1rem;--eds-typography-header-sm-line-height-squished:.75rem;--eds-typography-header-md-font-size:.875rem;--eds-typography-header-md-tracking-tight:-1.32px;--eds-typography-header-md-tracking-normal:0px;--eds-typography-header-md-tracking-wide:1.32px;--eds-typography-header-md-font-weight-lighter:300;--eds-typography-header-md-font-weight-normal:400;--eds-typography-header-md-font-weight-bolder:500;--eds-typography-header-md-line-height-default:1rem;--eds-typography-header-md-line-height-squished:.75rem;--eds-typography-header-lg-font-size:1rem;--eds-typography-header-lg-tracking-tight:-1.54px;--eds-typography-header-lg-tracking-normal:0px;--eds-typography-header-lg-tracking-wide:1.54px;--eds-typography-header-lg-font-weight-lighter:300;--eds-typography-header-lg-font-weight-normal:400;--eds-typography-header-lg-font-weight-bolder:500;--eds-typography-header-lg-line-height-default:1.25rem;--eds-typography-header-lg-line-height-squished:1rem;--eds-typography-header-xl-font-size:1.125rem;--eds-typography-header-xl-tracking-tight:-1.76px;--eds-typography-header-xl-tracking-normal:0px;--eds-typography-header-xl-tracking-wide:1.76px;--eds-typography-header-xl-font-weight-lighter:300;--eds-typography-header-xl-font-weight-normal:400;--eds-typography-header-xl-font-weight-bolder:500;--eds-typography-header-xl-line-height-default:1.5rem;--eds-typography-header-xl-line-height-squished:1.25rem;--eds-typography-header-2xl-font-size:1.313rem;--eds-typography-header-2xl-tracking-tight:-1.76px;--eds-typography-header-2xl-tracking-normal:0px;--eds-typography-header-2xl-tracking-wide:2.035px;--eds-typography-header-2xl-font-weight-lighter:300;--eds-typography-header-2xl-font-weight-normal:400;--eds-typography-header-2xl-font-weight-bolder:500;--eds-typography-header-2xl-line-height-default:1.5rem;--eds-typography-header-2xl-line-height-squished:1.25rem;--eds-typography-header-3xl-font-size:1.5rem;--eds-typography-header-3xl-tracking-tight:-2.31px;--eds-typography-header-3xl-tracking-normal:0px;--eds-typography-header-3xl-tracking-wide:2.31px;--eds-typography-header-3xl-font-weight-lighter:300;--eds-typography-header-3xl-font-weight-normal:400;--eds-typography-header-3xl-font-weight-bolder:500;--eds-typography-header-3xl-line-height-default:1.75rem;--eds-typography-header-3xl-line-height-squished:1.5rem;--eds-typography-header-4xl-font-size:1.719rem;--eds-typography-header-4xl-tracking-tight:-2.695px;--eds-typography-header-4xl-tracking-normal:0px;--eds-typography-header-4xl-tracking-wide:2.695px;--eds-typography-header-4xl-font-weight-lighter:300;--eds-typography-header-4xl-font-weight-normal:400;--eds-typography-header-4xl-font-weight-bolder:500;--eds-typography-header-4xl-line-height-default:2rem;--eds-typography-header-4xl-line-height-squished:1.75rem;--eds-typography-header-5xl-font-size:1.969rem;--eds-typography-header-5xl-tracking-tight:-3.08px;--eds-typography-header-5xl-tracking-normal:0px;--eds-typography-header-5xl-tracking-wide:3.08px;--eds-typography-header-5xl-font-weight-lighter:300;--eds-typography-header-5xl-font-weight-normal:400;--eds-typography-header-5xl-font-weight-bolder:500;--eds-typography-header-5xl-line-height-default:2rem;--eds-typography-header-5xl-line-height-squished:1.75rem;--eds-typography-header-6xl-font-size:2.281rem;--eds-typography-header-6xl-tracking-tight:-3.52px;--eds-typography-header-6xl-tracking-normal:0px;--eds-typography-header-6xl-tracking-wide:3.52px;--eds-typography-header-6xl-font-weight-lighter:300;--eds-typography-header-6xl-font-weight-normal:400;--eds-typography-header-6xl-font-weight-bolder:500;--eds-typography-header-6xl-line-height-default:2.25rem;--eds-typography-header-6xl-line-height-squished:2rem;--eds-container-space-horizontal:.75rem;--eds-container-space-vertical:.75rem;--eds-page-space-horizontal:1.25rem;--eds-page-space-vertical:1.25rem;--eds-generic-gap-horizontal:.375rem;--eds-generic-gap-vertical:.375rem;--eds-generic-space-horizontal:.375rem;--eds-generic-space-vertical:.375rem;--eds-selectable-space-horizontal:.375rem;--eds-selectable-space-vertical:.375rem;--eds-spacing-proportions-xs-horizontal:.375rem;--eds-spacing-proportions-xs-vertical:.375rem;--eds-spacing-proportions-sm-horizontal:.5rem;--eds-spacing-proportions-sm-vertical:.5rem;--eds-spacing-proportions-md-horizontal:.75rem;--eds-spacing-proportions-md-vertical:.75rem;--eds-spacing-proportions-lg-horizontal:1rem;--eds-spacing-proportions-lg-vertical:1rem;--eds-spacing-proportions-xl-horizontal:1.25rem;--eds-spacing-proportions-xl-vertical:1.25rem;--eds-selectable-gap-horizontal:.375rem;--eds-selectable-gap-vertical:.375rem;--eds-container-gap-horizontal:.75rem;--eds-container-gap-vertical:.75rem;--eds-page-gap-horizontal:1.25rem;--eds-page-gap-vertical:1.25rem;}
:host([color-scheme="dark"]),:host([data-color-scheme="dark"]){color-scheme:dark;--eds-color-bg-floating:#202223;--eds-color-bg-backdrop:#738696;--eds-color-bg-input:#0b0b0b;--eds-color-border-focus:#2d8bc5;--eds-color-text-link:#5abbfb;--eds-color-bg-disabled:#525c65;--eds-color-border-disabled:#738696;--eds-color-text-disabled:#738696;--eds-color-accent-1:#0a0b0b;--eds-color-accent-2:#1e2323;--eds-color-accent-3:#3c6266;--eds-color-accent-4:#3e7378;--eds-color-accent-5:#41878e;--eds-color-accent-6:#3c6266;--eds-color-accent-7:#439199;--eds-color-accent-8:#6ec0c9;--eds-color-accent-9:#8cd2da;--eds-color-accent-10:#ace3e9;--eds-color-accent-11:#c7f1f6;--eds-color-accent-12:#bcebf1;--eds-color-accent-13:#e6ffff;--eds-color-accent-14:#2c3839;--eds-color-accent-15:#030303;--eds-color-neutral-1:#0b0b0b;--eds-color-neutral-2:#202223;--eds-color-neutral-3:#525c65;--eds-color-neutral-4:#5d6b76;--eds-color-neutral-5:#6b7d8b;--eds-color-neutral-6:#525c65;--eds-color-neutral-7:#738696;--eds-color-neutral-8:#9fb4c6;--eds-color-neutral-9:#b4c7d7;--eds-color-neutral-10:#cadae7;--eds-color-neutral-11:#deeaf4;--eds-color-neutral-12:#d6e3ee;--eds-color-neutral-13:#f5fdff;--eds-color-neutral-14:#333639;--eds-color-neutral-15:#030303;--eds-color-info-1:#0a0b0c;--eds-color-info-2:#1d2226;--eds-color-info-3:#33607e;--eds-color-info-4:#316f98;--eds-color-info-5:#2e82b7;--eds-color-info-6:#33607e;--eds-color-info-7:#2d8bc5;--eds-color-info-8:#5abbfb;--eds-color-info-9:#7dceff;--eds-color-info-10:#a2e0ff;--eds-color-info-11:#c4eeff;--eds-color-info-12:#b7e8ff;--eds-color-info-13:#ecffff;--eds-color-info-14:#2a3741;--eds-color-info-15:#030304;--eds-color-success-1:#0a0c0a;--eds-color-success-2:#1e231e;--eds-color-success-3:#3c673a;--eds-color-success-4:#3e793c;--eds-color-success-5:#418e3e;--eds-color-success-6:#3c673a;--eds-color-success-7:#439941;--eds-color-success-8:#6eca6a;--eds-color-success-9:#8cdb87;--eds-color-success-10:#aceba8;--eds-color-success-11:#c7f7c3;--eds-color-success-12:#bcf2b8;--eds-color-success-13:#e6ffe3;--eds-color-success-14:#2c392b;--eds-color-success-15:#030303;--eds-color-warning-1:#0c0b0a;--eds-color-warning-2:#27201b;--eds-color-warning-3:#7e4e25;--eds-color-warning-4:#97571b;--eds-color-warning-5:#b46201;--eds-color-warning-6:#7e4e25;--eds-color-warning-7:#c36800;--eds-color-warning-8:#f99539;--eds-color-warning-9:#ffad63;--eds-color-warning-10:#ffc791;--eds-color-warning-11:#ffddb9;--eds-color-warning-12:#ffd4aa;--eds-color-warning-13:#fff7e6;--eds-color-warning-14:#413226;--eds-color-warning-15:#040303;--eds-color-danger-1:#0d0a0a;--eds-color-danger-2:#2a1e1e;--eds-color-danger-3:#923a3c;--eds-color-danger-4:#b03940;--eds-color-danger-5:#d43745;--eds-color-danger-6:#923a3c;--eds-color-danger-7:#e53748;--eds-color-danger-8:#ff8082;--eds-color-danger-9:#ffa3a1;--eds-color-danger-10:#ffc1bf;--eds-color-danger-11:#ffd9d7;--eds-color-danger-12:#ffd0ce;--eds-color-danger-13:#fff5f4;--eds-color-danger-14:#492d2c;--eds-color-danger-15:#040303;--eds-color-bg-neutral-canvas: var(--eds-color-neutral-1);--eds-color-bg-neutral-surface: var(--eds-color-neutral-2);--eds-color-bg-neutral-fill-muted-default: var(--eds-color-neutral-3);--eds-color-bg-neutral-fill-muted-hover: var(--eds-color-neutral-4);--eds-color-bg-neutral-fill-muted-active: var(--eds-color-neutral-5);--eds-color-bg-neutral-fill-emphasis-default: var(--eds-color-neutral-9);--eds-color-bg-neutral-fill-emphasis-hover: var(--eds-color-neutral-10);--eds-color-bg-neutral-fill-emphasis-active: var(--eds-color-neutral-11);--eds-color-bg-accent-canvas: var(--eds-color-accent-1);--eds-color-bg-accent-surface: var(--eds-color-accent-2);--eds-color-bg-accent-fill-muted-default: var(--eds-color-accent-3);--eds-color-bg-accent-fill-muted-hover: var(--eds-color-accent-4);--eds-color-bg-accent-fill-muted-active: var(--eds-color-accent-5);--eds-color-bg-accent-fill-emphasis-default: var(--eds-color-accent-9);--eds-color-bg-accent-fill-emphasis-hover: var(--eds-color-accent-10);--eds-color-bg-accent-fill-emphasis-active: var(--eds-color-accent-11);--eds-color-bg-success-canvas: var(--eds-color-success-1);--eds-color-bg-success-surface: var(--eds-color-success-2);--eds-color-bg-success-fill-muted-default: var(--eds-color-success-3);--eds-color-bg-success-fill-muted-hover: var(--eds-color-success-4);--eds-color-bg-success-fill-muted-active: var(--eds-color-success-5);--eds-color-bg-success-fill-emphasis-default: var(--eds-color-success-9);--eds-color-bg-success-fill-emphasis-hover: var(--eds-color-success-10);--eds-color-bg-success-fill-emphasis-active: var(--eds-color-success-11);--eds-color-bg-info-canvas: var(--eds-color-info-1);--eds-color-bg-info-surface: var(--eds-color-info-2);--eds-color-bg-info-fill-muted-default: var(--eds-color-info-3);--eds-color-bg-info-fill-muted-hover: var(--eds-color-info-4);--eds-color-bg-info-fill-muted-active: var(--eds-color-info-5);--eds-color-bg-info-fill-emphasis-default: var(--eds-color-info-9);--eds-color-bg-info-fill-emphasis-hover: var(--eds-color-info-10);--eds-color-bg-info-fill-emphasis-active: var(--eds-color-info-11);--eds-color-bg-warning-canvas: var(--eds-color-warning-1);--eds-color-bg-warning-surface: var(--eds-color-warning-2);--eds-color-bg-warning-fill-muted-default: var(--eds-color-warning-3);--eds-color-bg-warning-fill-muted-hover: var(--eds-color-warning-4);--eds-color-bg-warning-fill-muted-active: var(--eds-color-warning-5);--eds-color-bg-warning-fill-emphasis-default: var(--eds-color-warning-9);--eds-color-bg-warning-fill-emphasis-hover: var(--eds-color-warning-10);--eds-color-bg-warning-fill-emphasis-active: var(--eds-color-warning-11);--eds-color-bg-danger-canvas: var(--eds-color-danger-1);--eds-color-bg-danger-surface: var(--eds-color-danger-2);--eds-color-bg-danger-fill-muted-default: var(--eds-color-danger-3);--eds-color-bg-danger-fill-muted-hover: var(--eds-color-danger-4);--eds-color-bg-danger-fill-muted-active: var(--eds-color-danger-5);--eds-color-bg-danger-fill-emphasis-default: var(--eds-color-danger-9);--eds-color-bg-danger-fill-emphasis-hover: var(--eds-color-danger-10);--eds-color-bg-danger-fill-emphasis-active: var(--eds-color-danger-11);--eds-color-border-neutral-subtle: var(--eds-color-neutral-6);--eds-color-border-neutral-medium: var(--eds-color-neutral-7);--eds-color-border-neutral-strong: var(--eds-color-neutral-8);--eds-color-border-accent-subtle: var(--eds-color-accent-6);--eds-color-border-accent-medium: var(--eds-color-accent-7);--eds-color-border-accent-strong: var(--eds-color-accent-8);--eds-color-border-success-subtle: var(--eds-color-success-6);--eds-color-border-success-medium: var(--eds-color-success-7);--eds-color-border-success-strong: var(--eds-color-success-8);--eds-color-border-info-subtle: var(--eds-color-info-6);--eds-color-border-info-medium: var(--eds-color-info-7);--eds-color-border-info-strong: var(--eds-color-info-8);--eds-color-border-warning-subtle: var(--eds-color-warning-6);--eds-color-border-warning-medium: var(--eds-color-warning-7);--eds-color-border-warning-strong: var(--eds-color-warning-8);--eds-color-border-danger-subtle: var(--eds-color-danger-6);--eds-color-border-danger-medium: var(--eds-color-danger-7);--eds-color-border-danger-strong: var(--eds-color-danger-8);--eds-color-text-neutral-subtle: var(--eds-color-neutral-12);--eds-color-text-neutral-strong: var(--eds-color-neutral-13);--eds-color-text-neutral-subtle-on-emphasis: var(--eds-color-neutral-14);--eds-color-text-neutral-strong-on-emphasis: var(--eds-color-neutral-15);--eds-color-text-accent-subtle: var(--eds-color-accent-12);--eds-color-text-accent-strong: var(--eds-color-accent-13);--eds-color-text-accent-subtle-on-emphasis: var(--eds-color-accent-14);--eds-color-text-accent-strong-on-emphasis: var(--eds-color-accent-15);--eds-color-text-success-subtle: var(--eds-color-success-12);--eds-color-text-success-strong: var(--eds-color-success-13);--eds-color-text-success-subtle-on-emphasis: var(--eds-color-success-14);--eds-color-text-success-strong-on-emphasis: var(--eds-color-success-15);--eds-color-text-info-subtle: var(--eds-color-info-12);--eds-color-text-info-strong: var(--eds-color-info-13);--eds-color-text-info-subtle-on-emphasis: var(--eds-color-info-14);--eds-color-text-info-strong-on-emphasis: var(--eds-color-info-15);--eds-color-text-warning-subtle: var(--eds-color-warning-12);--eds-color-text-warning-strong: var(--eds-color-warning-13);--eds-color-text-warning-subtle-on-emphasis: var(--eds-color-warning-14);--eds-color-text-warning-strong-on-emphasis: var(--eds-color-warning-15);--eds-color-text-danger-subtle: var(--eds-color-danger-12);--eds-color-text-danger-strong: var(--eds-color-danger-13);--eds-color-text-danger-subtle-on-emphasis: var(--eds-color-danger-14);--eds-color-text-danger-strong-on-emphasis: var(--eds-color-danger-15);}
@media (prefers-color-scheme: dark){:host([color-scheme="auto"]){color-scheme:dark;--eds-color-bg-floating:#202223;--eds-color-bg-backdrop:#738696;--eds-color-bg-input:#0b0b0b;--eds-color-border-focus:#2d8bc5;--eds-color-text-link:#5abbfb;--eds-color-bg-disabled:#525c65;--eds-color-border-disabled:#738696;--eds-color-text-disabled:#738696;--eds-color-accent-1:#0a0b0b;--eds-color-accent-2:#1e2323;--eds-color-accent-3:#3c6266;--eds-color-accent-4:#3e7378;--eds-color-accent-5:#41878e;--eds-color-accent-6:#3c6266;--eds-color-accent-7:#439199;--eds-color-accent-8:#6ec0c9;--eds-color-accent-9:#8cd2da;--eds-color-accent-10:#ace3e9;--eds-color-accent-11:#c7f1f6;--eds-color-accent-12:#bcebf1;--eds-color-accent-13:#e6ffff;--eds-color-accent-14:#2c3839;--eds-color-accent-15:#030303;--eds-color-neutral-1:#0b0b0b;--eds-color-neutral-2:#202223;--eds-color-neutral-3:#525c65;--eds-color-neutral-4:#5d6b76;--eds-color-neutral-5:#6b7d8b;--eds-color-neutral-6:#525c65;--eds-color-neutral-7:#738696;--eds-color-neutral-8:#9fb4c6;--eds-color-neutral-9:#b4c7d7;--eds-color-neutral-10:#cadae7;--eds-color-neutral-11:#deeaf4;--eds-color-neutral-12:#d6e3ee;--eds-color-neutral-13:#f5fdff;--eds-color-neutral-14:#333639;--eds-color-neutral-15:#030303;--eds-color-info-1:#0a0b0c;--eds-color-info-2:#1d2226;--eds-color-info-3:#33607e;--eds-color-info-4:#316f98;--eds-color-info-5:#2e82b7;--eds-color-info-6:#33607e;--eds-color-info-7:#2d8bc5;--eds-color-info-8:#5abbfb;--eds-color-info-9:#7dceff;--eds-color-info-10:#a2e0ff;--eds-color-info-11:#c4eeff;--eds-color-info-12:#b7e8ff;--eds-color-info-13:#ecffff;--eds-color-info-14:#2a3741;--eds-color-info-15:#030304;--eds-color-success-1:#0a0c0a;--eds-color-success-2:#1e231e;--eds-color-success-3:#3c673a;--eds-color-success-4:#3e793c;--eds-color-success-5:#418e3e;--eds-color-success-6:#3c673a;--eds-color-success-7:#439941;--eds-color-success-8:#6eca6a;--eds-color-success-9:#8cdb87;--eds-color-success-10:#aceba8;--eds-color-success-11:#c7f7c3;--eds-color-success-12:#bcf2b8;--eds-color-success-13:#e6ffe3;--eds-color-success-14:#2c392b;--eds-color-success-15:#030303;--eds-color-warning-1:#0c0b0a;--eds-color-warning-2:#27201b;--eds-color-warning-3:#7e4e25;--eds-color-warning-4:#97571b;--eds-color-warning-5:#b46201;--eds-color-warning-6:#7e4e25;--eds-color-warning-7:#c36800;--eds-color-warning-8:#f99539;--eds-color-warning-9:#ffad63;--eds-color-warning-10:#ffc791;--eds-color-warning-11:#ffddb9;--eds-color-warning-12:#ffd4aa;--eds-color-warning-13:#fff7e6;--eds-color-warning-14:#413226;--eds-color-warning-15:#040303;--eds-color-danger-1:#0d0a0a;--eds-color-danger-2:#2a1e1e;--eds-color-danger-3:#923a3c;--eds-color-danger-4:#b03940;--eds-color-danger-5:#d43745;--eds-color-danger-6:#923a3c;--eds-color-danger-7:#e53748;--eds-color-danger-8:#ff8082;--eds-color-danger-9:#ffa3a1;--eds-color-danger-10:#ffc1bf;--eds-color-danger-11:#ffd9d7;--eds-color-danger-12:#ffd0ce;--eds-color-danger-13:#fff5f4;--eds-color-danger-14:#492d2c;--eds-color-danger-15:#040303;--eds-color-bg-neutral-canvas: var(--eds-color-neutral-1);--eds-color-bg-neutral-surface: var(--eds-color-neutral-2);--eds-color-bg-neutral-fill-muted-default: var(--eds-color-neutral-3);--eds-color-bg-neutral-fill-muted-hover: var(--eds-color-neutral-4);--eds-color-bg-neutral-fill-muted-active: var(--eds-color-neutral-5);--eds-color-bg-neutral-fill-emphasis-default: var(--eds-color-neutral-9);--eds-color-bg-neutral-fill-emphasis-hover: var(--eds-color-neutral-10);--eds-color-bg-neutral-fill-emphasis-active: var(--eds-color-neutral-11);--eds-color-bg-accent-canvas: var(--eds-color-accent-1);--eds-color-bg-accent-surface: var(--eds-color-accent-2);--eds-color-bg-accent-fill-muted-default: var(--eds-color-accent-3);--eds-color-bg-accent-fill-muted-hover: var(--eds-color-accent-4);--eds-color-bg-accent-fill-muted-active: var(--eds-color-accent-5);--eds-color-bg-accent-fill-emphasis-default: var(--eds-color-accent-9);--eds-color-bg-accent-fill-emphasis-hover: var(--eds-color-accent-10);--eds-color-bg-accent-fill-emphasis-active: var(--eds-color-accent-11);--eds-color-bg-success-canvas: var(--eds-color-success-1);--eds-color-bg-success-surface: var(--eds-color-success-2);--eds-color-bg-success-fill-muted-default: var(--eds-color-success-3);--eds-color-bg-success-fill-muted-hover: var(--eds-color-success-4);--eds-color-bg-success-fill-muted-active: var(--eds-color-success-5);--eds-color-bg-success-fill-emphasis-default: var(--eds-color-success-9);--eds-color-bg-success-fill-emphasis-hover: var(--eds-color-success-10);--eds-color-bg-success-fill-emphasis-active: var(--eds-color-success-11);--eds-color-bg-info-canvas: var(--eds-color-info-1);--eds-color-bg-info-surface: var(--eds-color-info-2);--eds-color-bg-info-fill-muted-default: var(--eds-color-info-3);--eds-color-bg-info-fill-muted-hover: var(--eds-color-info-4);--eds-color-bg-info-fill-muted-active: var(--eds-color-info-5);--eds-color-bg-info-fill-emphasis-default: var(--eds-color-info-9);--eds-color-bg-info-fill-emphasis-hover: var(--eds-color-info-10);--eds-color-bg-info-fill-emphasis-active: var(--eds-color-info-11);--eds-color-bg-warning-canvas: var(--eds-color-warning-1);--eds-color-bg-warning-surface: var(--eds-color-warning-2);--eds-color-bg-warning-fill-muted-default: var(--eds-color-warning-3);--eds-color-bg-warning-fill-muted-hover: var(--eds-color-warning-4);--eds-color-bg-warning-fill-muted-active: var(--eds-color-warning-5);--eds-color-bg-warning-fill-emphasis-default: var(--eds-color-warning-9);--eds-color-bg-warning-fill-emphasis-hover: var(--eds-color-warning-10);--eds-color-bg-warning-fill-emphasis-active: var(--eds-color-warning-11);--eds-color-bg-danger-canvas: var(--eds-color-danger-1);--eds-color-bg-danger-surface: var(--eds-color-danger-2);--eds-color-bg-danger-fill-muted-default: var(--eds-color-danger-3);--eds-color-bg-danger-fill-muted-hover: var(--eds-color-danger-4);--eds-color-bg-danger-fill-muted-active: var(--eds-color-danger-5);--eds-color-bg-danger-fill-emphasis-default: var(--eds-color-danger-9);--eds-color-bg-danger-fill-emphasis-hover: var(--eds-color-danger-10);--eds-color-bg-danger-fill-emphasis-active: var(--eds-color-danger-11);--eds-color-border-neutral-subtle: var(--eds-color-neutral-6);--eds-color-border-neutral-medium: var(--eds-color-neutral-7);--eds-color-border-neutral-strong: var(--eds-color-neutral-8);--eds-color-border-accent-subtle: var(--eds-color-accent-6);--eds-color-border-accent-medium: var(--eds-color-accent-7);--eds-color-border-accent-strong: var(--eds-color-accent-8);--eds-color-border-success-subtle: var(--eds-color-success-6);--eds-color-border-success-medium: var(--eds-color-success-7);--eds-color-border-success-strong: var(--eds-color-success-8);--eds-color-border-info-subtle: var(--eds-color-info-6);--eds-color-border-info-medium: var(--eds-color-info-7);--eds-color-border-info-strong: var(--eds-color-info-8);--eds-color-border-warning-subtle: var(--eds-color-warning-6);--eds-color-border-warning-medium: var(--eds-color-warning-7);--eds-color-border-warning-strong: var(--eds-color-warning-8);--eds-color-border-danger-subtle: var(--eds-color-danger-6);--eds-color-border-danger-medium: var(--eds-color-danger-7);--eds-color-border-danger-strong: var(--eds-color-danger-8);--eds-color-text-neutral-subtle: var(--eds-color-neutral-12);--eds-color-text-neutral-strong: var(--eds-color-neutral-13);--eds-color-text-neutral-subtle-on-emphasis: var(--eds-color-neutral-14);--eds-color-text-neutral-strong-on-emphasis: var(--eds-color-neutral-15);--eds-color-text-accent-subtle: var(--eds-color-accent-12);--eds-color-text-accent-strong: var(--eds-color-accent-13);--eds-color-text-accent-subtle-on-emphasis: var(--eds-color-accent-14);--eds-color-text-accent-strong-on-emphasis: var(--eds-color-accent-15);--eds-color-text-success-subtle: var(--eds-color-success-12);--eds-color-text-success-strong: var(--eds-color-success-13);--eds-color-text-success-subtle-on-emphasis: var(--eds-color-success-14);--eds-color-text-success-strong-on-emphasis: var(--eds-color-success-15);--eds-color-text-info-subtle: var(--eds-color-info-12);--eds-color-text-info-strong: var(--eds-color-info-13);--eds-color-text-info-subtle-on-emphasis: var(--eds-color-info-14);--eds-color-text-info-strong-on-emphasis: var(--eds-color-info-15);--eds-color-text-warning-subtle: var(--eds-color-warning-12);--eds-color-text-warning-strong: var(--eds-color-warning-13);--eds-color-text-warning-subtle-on-emphasis: var(--eds-color-warning-14);--eds-color-text-warning-strong-on-emphasis: var(--eds-color-warning-15);--eds-color-text-danger-subtle: var(--eds-color-danger-12);--eds-color-text-danger-strong: var(--eds-color-danger-13);--eds-color-text-danger-subtle-on-emphasis: var(--eds-color-danger-14);--eds-color-text-danger-strong-on-emphasis: var(--eds-color-danger-15);}}`);var la=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},jr="fwc-theme",Gr="fwc-equinor-font-css",Ti="https://cdn.eds.equinor.com/font/equinor-font.css",ft=class extends m{constructor(){super(...arguments),this.colorScheme="light",this.density="spacious",this.loadFont=!1,this.#t=()=>{this.#o()}}static{this.styles=[Ur]}#e;#t;connectedCallback(){super.connectedCallback(),typeof window<"u"&&typeof window.matchMedia=="function"&&(this.#e=window.matchMedia("(prefers-color-scheme: dark)"),this.#e.addEventListener?.("change",this.#t)),this.#o(),this.loadFont&&this.#a()}disconnectedCallback(){super.disconnectedCallback(),this.#e?.removeEventListener?.("change",this.#t),this.#e=void 0}updated(e){(e.has("colorScheme")||e.has("density"))&&this.#o(),e.has("loadFont")&&this.loadFont&&this.#a()}#o(){let e=this.colorScheme==="auto"?this.#e?.matches?"dark":"light":this.colorScheme;this.getAttribute("data-color-scheme")!==e&&this.setAttribute("data-color-scheme",e),this.getAttribute("data-density")!==this.density&&this.setAttribute("data-density",this.density)}#a(){if(typeof document>"u"||document.getElementById(Gr))return;let e=document.createElement("link");e.id=Gr,e.rel="stylesheet",e.href=Ti,document.head.appendChild(e)}render(){return l`<slot></slot>`}};la([c({type:String,attribute:"color-scheme",reflect:!0})],ft.prototype,"colorScheme",void 0);la([c({type:String,reflect:!0})],ft.prototype,"density",void 0);la([c({type:Boolean,attribute:"load-font",reflect:!0})],ft.prototype,"loadFont",void 0);function Kr(){typeof customElements<"u"&&!customElements.get(jr)&&customElements.define(jr,ft)}Kr();var Oe=Math.min,De=Math.max,qt=Math.round,Ft=Math.floor,ge=a=>({x:a,y:a}),Ri={left:"right",right:"left",bottom:"top",top:"bottom"};function da(a,e,t){return De(a,Oe(e,t))}function mt(a,e){return typeof a=="function"?a(e):a}function at(a){return a.split("-")[0]}function vt(a){return a.split("-")[1]}function ha(a){return a==="x"?"y":"x"}function g1(a){return a==="y"?"height":"width"}function ke(a){let e=a[0];return e==="t"||e==="b"?"y":"x"}function f1(a){return ha(ke(a))}function Qr(a,e,t){t===void 0&&(t=!1);let o=vt(a),s=f1(a),r=g1(s),i=s==="x"?o===(t?"end":"start")?"right":"left":o==="start"?"bottom":"top";return e.reference[r]>e.floating[r]&&(i=It(i)),[i,It(i)]}function Yr(a){let e=It(a);return[p1(a),e,p1(e)]}function p1(a){return a.includes("start")?a.replace("start","end"):a.replace("end","start")}var Wr=["left","right"],Xr=["right","left"],Oi=["top","bottom"],Ii=["bottom","top"];function qi(a,e,t){switch(a){case"top":case"bottom":return t?e?Xr:Wr:e?Wr:Xr;case"left":case"right":return e?Oi:Ii;default:return[]}}function Zr(a,e,t,o){let s=vt(a),r=qi(at(a),t==="start",o);return s&&(r=r.map(i=>i+"-"+s),e&&(r=r.concat(r.map(p1)))),r}function It(a){let e=at(a);return Ri[e]+a.slice(e.length)}function Fi(a){var e,t,o,s;return{top:(e=a.top)!=null?e:0,right:(t=a.right)!=null?t:0,bottom:(o=a.bottom)!=null?o:0,left:(s=a.left)!=null?s:0}}function pa(a){return typeof a!="number"?Fi(a):{top:a,right:a,bottom:a,left:a}}function rt(a){let{x:e,y:t,width:o,height:s}=a;return{width:o,height:s,top:t,left:e,right:e+o,bottom:t+s,x:e,y:t}}function Jr(a,e,t){let{reference:o,floating:s}=a,r=ke(e),i=f1(e),n=g1(i),d=at(e),p=r==="y",g=o.x+o.width/2-s.width/2,f=o.y+o.height/2-s.height/2,b=o[n]/2-s[n]/2,v;switch(d){case"top":v={x:g,y:o.y-s.height};break;case"bottom":v={x:g,y:o.y+o.height};break;case"right":v={x:o.x+o.width,y:f};break;case"left":v={x:o.x-s.width,y:f};break;default:v={x:o.x,y:o.y}}let y=vt(e);return y&&(v[i]+=b*(y==="end"?1:-1)*(t&&p?-1:1)),v}async function es(a,e){var t;e===void 0&&(e={});let{x:o,y:s,platform:r,rects:i,elements:n,strategy:d}=a,{boundary:p="clippingAncestors",rootBoundary:g="viewport",elementContext:f="floating",altBoundary:b=!1,padding:v=0}=mt(e,a),y=pa(v),z=n[b?f==="floating"?"reference":"floating":f],w=rt(await r.getClippingRect({element:(t=await(r.isElement==null?void 0:r.isElement(z)))==null||t?z:z.contextElement||await(r.getDocumentElement==null?void 0:r.getDocumentElement(n.floating)),boundary:p,rootBoundary:g,strategy:d})),_=f==="floating"?{x:o,y:s,width:i.floating.width,height:i.floating.height}:i.reference,P=await(r.getOffsetParent==null?void 0:r.getOffsetParent(n.floating)),D=await(r.isElement==null?void 0:r.isElement(P))&&await(r.getScale==null?void 0:r.getScale(P))||{x:1,y:1},G=rt(r.convertOffsetParentRelativeRectToViewportRelativeRect?await r.convertOffsetParentRelativeRectToViewportRelativeRect({elements:n,rect:_,offsetParent:P,strategy:d}):_);return{top:(w.top-G.top+y.top)/D.y,bottom:(G.bottom-w.bottom+y.bottom)/D.y,left:(w.left-G.left+y.left)/D.x,right:(G.right-w.right+y.right)/D.x}}var Ni=50,ts=async(a,e,t)=>{let{placement:o="bottom",strategy:s="absolute",middleware:r=[],platform:i}=t,n=i.detectOverflow?i:{...i,detectOverflow:es},d=await(i.isRTL==null?void 0:i.isRTL(e)),p=await i.getElementRects({reference:a,floating:e,strategy:s}),{x:g,y:f}=Jr(p,o,d),b=o,v=0,y={};for(let x=0;x<r.length;x++){let z=r[x];if(!z)continue;let{name:w,fn:_}=z,{x:P,y:D,data:G,reset:$}=await _({x:g,y:f,initialPlacement:o,placement:b,strategy:s,middlewareData:y,rects:p,platform:n,elements:{reference:a,floating:e}});g=P??g,f=D??f,y[w]={...y[w],...G},$&&v<Ni&&(v++,typeof $=="object"&&($.placement&&(b=$.placement),$.rects&&(p=$.rects===!0?await i.getElementRects({reference:a,floating:e,strategy:s}):$.rects),{x:g,y:f}=Jr(p,b,d)),x=-1)}return{x:g,y:f,placement:b,strategy:s,middlewareData:y}},os=a=>({name:"arrow",options:a,async fn(e){let{x:t,y:o,placement:s,rects:r,platform:i,elements:n,middlewareData:d}=e,{element:p,padding:g=0}=mt(a,e)||{};if(p==null)return{};let f=pa(g),b={x:t,y:o},v=f1(s),y=g1(v),x=await i.getDimensions(p),z=v==="y",w=z?"top":"left",_=z?"bottom":"right",P=z?"clientHeight":"clientWidth",D=r.reference[y]+r.reference[v]-b[v]-r.floating[y],G=b[v]-r.reference[v],$=await(i.getOffsetParent==null?void 0:i.getOffsetParent(p)),ie=$?$[P]:0;(!ie||!await(i.isElement==null?void 0:i.isElement($)))&&(ie=n.floating[P]||r.floating[y]);let Le=D/2-G/2,ne=ie/2-x[y]/2-1,S=Oe(f[w],ne),wt=Oe(f[_],ne),zt=ie-x[y]-wt,ce=ie/2-x[y]/2+Le,J=da(S,ce,zt),Ue=!d.arrow&&vt(s)!=null&&ce!==J&&r.reference[y]/2-(ce<S?S:wt)-x[y]/2<0,xe=Ue?ce<S?ce-S:ce-zt:0;return{[v]:b[v]+xe,data:{[v]:J,centerOffset:ce-J-xe,...Ue&&{alignmentOffset:xe}},reset:Ue}}});var as=function(a){return a===void 0&&(a={}),{name:"flip",options:a,async fn(e){var t,o;let{placement:s,middlewareData:r,rects:i,initialPlacement:n,platform:d,elements:p}=e,{mainAxis:g=!0,crossAxis:f=!0,fallbackPlacements:b,fallbackStrategy:v="bestFit",fallbackAxisSideDirection:y="none",flipAlignment:x=!0,...z}=mt(a,e);if((t=r.arrow)!=null&&t.alignmentOffset)return{};let w=at(s),_=ke(n),P=at(n)===n,D=await(d.isRTL==null?void 0:d.isRTL(p.floating)),G=b||(P||!x?[It(n)]:Yr(n)),$=y!=="none";!b&&$&&G.push(...Zr(n,x,y,D));let ie=[n,...G],Le=await d.detectOverflow(e,z),ne=[],S=((o=r.flip)==null?void 0:o.overflows)||[];if(g&&ne.push(Le[w]),f){let J=Qr(s,i,D);ne.push(Le[J[0]],Le[J[1]])}if(S=[...S,{placement:s,overflows:ne}],!ne.every(J=>J<=0)){var wt,zt;let J=(((wt=r.flip)==null?void 0:wt.index)||0)+1,Ue=ie[J];if(Ue&&(!(f==="alignment"?_!==ke(Ue):!1)||S.every(ee=>ke(ee.placement)===_?ee.overflows[0]>0:!0)))return{data:{index:J,overflows:S},reset:{placement:Ue}};let xe=(zt=S.filter(je=>je.overflows[0]<=0).sort((je,ee)=>je.overflows[1]-ee.overflows[1])[0])==null?void 0:zt.placement;if(!xe)switch(v){case"bestFit":{var ce;let je=(ce=S.filter(ee=>{if($){let $e=ke(ee.placement);return $e===_||$e==="y"}return!0}).map(ee=>[ee.placement,ee.overflows.filter($e=>$e>0).reduce(($e,ei)=>$e+ei,0)]).sort((ee,$e)=>ee[1]-$e[1])[0])==null?void 0:ce[0];je&&(xe=je);break}case"initialPlacement":xe=n;break}if(s!==xe)return{reset:{placement:xe}}}return{}}}};var Bi=new Set(["left","top"]);async function Ui(a,e){let{placement:t,platform:o,elements:s}=a,r=await(o.isRTL==null?void 0:o.isRTL(s.floating)),i=at(t),n=vt(t),d=ke(t)==="y",p=Bi.has(i)?-1:1,g=r&&d?-1:1,f=mt(e,a),{mainAxis:b,crossAxis:v,alignmentAxis:y}=typeof f=="number"?{mainAxis:f,crossAxis:0,alignmentAxis:null}:{mainAxis:f.mainAxis||0,crossAxis:f.crossAxis||0,alignmentAxis:f.alignmentAxis};return n&&typeof y=="number"&&(v=n==="end"?y*-1:y),d?{x:v*g,y:b*p}:{x:b*p,y:v*g}}var rs=function(a){return a===void 0&&(a=0),{name:"offset",options:a,async fn(e){var t,o;let{x:s,y:r,placement:i,middlewareData:n}=e,d=await Ui(e,a);return i===((t=n.offset)==null?void 0:t.placement)&&(o=n.arrow)!=null&&o.alignmentOffset?{}:{x:s+d.x,y:r+d.y,data:{...d,placement:i}}}}},ss=function(a){return a===void 0&&(a={}),{name:"shift",options:a,async fn(e){let{x:t,y:o,placement:s,platform:r}=e,{mainAxis:i=!0,crossAxis:n=!1,limiter:d={fn:_=>{let{x:P,y:D}=_;return{x:P,y:D}}},...p}=mt(a,e),g={x:t,y:o},f=await r.detectOverflow(e,p),b=ke(s),v=ha(b),y=g[v],x=g[b],z=(_,P)=>da(P+f[_==="y"?"top":"left"],P,P-f[_==="y"?"bottom":"right"]);i&&(y=z(v,y)),n&&(x=z(b,x));let w=d.fn({...e,[v]:y,[b]:x});return{...w,data:{x:w.x-t,y:w.y-o,enabled:{[v]:i,[b]:n}}}}}};function m1(){return typeof window<"u"}function it(a){return ns(a)?(a.nodeName||"").toLowerCase():"#document"}function T(a){var e;return(a==null||(e=a.ownerDocument)==null?void 0:e.defaultView)||window}function fe(a){var e;return(e=(ns(a)?a.ownerDocument:a.document)||window.document)==null?void 0:e.documentElement}function ns(a){return m1()?a instanceof Node||a instanceof T(a).Node:!1}function ae(a){return m1()?a instanceof Element||a instanceof T(a).Element:!1}function Ae(a){return m1()?a instanceof HTMLElement||a instanceof T(a).HTMLElement:!1}function is(a){return!m1()||typeof ShadowRoot>"u"?!1:a instanceof ShadowRoot||a instanceof T(a).ShadowRoot}function Nt(a){let{overflow:e,overflowX:t,overflowY:o,display:s}=re(a);return/auto|scroll|overlay|hidden|clip/.test(e+o+t)&&s!=="inline"&&s!=="contents"}function cs(a){return/^(table|td|th)$/.test(it(a))}function Bt(a){try{if(a.matches(":popover-open"))return!0}catch{}try{return a.matches(":modal")}catch{return!1}}var ji=/transform|translate|scale|rotate|perspective|filter/,Gi=/paint|layout|strict|content/,st=a=>!!a&&a!=="none",ga;function v1(a){let e=ae(a)?re(a):a;return st(e.transform)||st(e.translate)||st(e.scale)||st(e.rotate)||st(e.perspective)||!u1()&&(st(e.backdropFilter)||st(e.filter))||ji.test(e.willChange||"")||Gi.test(e.contain||"")}function ls(a){let e=Ie(a);for(;Ae(e)&&!bt(e);){if(v1(e))return e;if(Bt(e))return null;e=Ie(e)}return null}function u1(){return ga==null&&(ga=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),ga}function bt(a){return/^(html|body|#document)$/.test(it(a))}function re(a){return T(a).getComputedStyle(a)}function Ut(a){return ae(a)?{scrollLeft:a.scrollLeft,scrollTop:a.scrollTop}:{scrollLeft:a.scrollX,scrollTop:a.scrollY}}function Ie(a){if(it(a)==="html")return a;let e=a.assignedSlot||a.parentNode||is(a)&&a.host||fe(a);return is(e)?e.host:e}function ds(a){let e=Ie(a);return bt(e)?(a.ownerDocument||a).body:Ae(e)&&Nt(e)?e:ds(e)}function ut(a,e,t){var o;e===void 0&&(e=[]),t===void 0&&(t=!0);let s=ds(a),r=s===((o=a.ownerDocument)==null?void 0:o.body),i=T(s);if(r){let n=b1(i);return e.concat(i,i.visualViewport||[],Nt(s)?s:[],n&&t?ut(n):[])}else return e.concat(s,ut(s,[],t))}function b1(a){return a.parent&&Object.getPrototypeOf(a.parent)?a.frameElement:null}function gs(a){let e=re(a),t=parseFloat(e.width)||0,o=parseFloat(e.height)||0,s=Ae(a),r=s?a.offsetWidth:t,i=s?a.offsetHeight:o,n=qt(t)!==r||qt(o)!==i;return n&&(t=r,o=i),{width:t,height:o,$:n}}function ma(a){return ae(a)?a:a.contextElement}function yt(a){let e=ma(a);if(!Ae(e))return ge(1);let t=e.getBoundingClientRect(),{width:o,height:s,$:r}=gs(e),i=(r?qt(t.width):t.width)/o,n=(r?qt(t.height):t.height)/s;return(!i||!Number.isFinite(i))&&(i=1),(!n||!Number.isFinite(n))&&(n=1),{x:i,y:n}}var Ki=ge(0);function fs(a){let e=T(a);return!u1()||!e.visualViewport?Ki:{x:e.visualViewport.offsetLeft,y:e.visualViewport.offsetTop}}function Wi(a,e,t){return e===void 0&&(e=!1),!!t&&e&&t===T(a)}function nt(a,e,t,o){e===void 0&&(e=!1),t===void 0&&(t=!1);let s=a.getBoundingClientRect(),r=ma(a),i=ge(1);e&&(o?ae(o)&&(i=yt(o)):i=yt(a));let n=Wi(r,t,o)?fs(r):ge(0),d=(s.left+n.x)/i.x,p=(s.top+n.y)/i.y,g=s.width/i.x,f=s.height/i.y;if(r&&o){let b=T(r),v=ae(o)?T(o):o,y=b,x=b1(y);for(;x&&v!==y;){let z=yt(x),w=x.getBoundingClientRect(),_=re(x),P=w.left+(x.clientLeft+parseFloat(_.paddingLeft))*z.x,D=w.top+(x.clientTop+parseFloat(_.paddingTop))*z.y;d*=z.x,p*=z.y,g*=z.x,f*=z.y,d+=P,p+=D,y=T(x),x=b1(y)}}return rt({width:g,height:f,x:d,y:p})}function y1(a,e){let t=Ut(a).scrollLeft;return e?e.left+t:nt(fe(a)).left+t}function ms(a,e){let t=a.getBoundingClientRect(),o=t.left+e.scrollLeft-y1(a,t),s=t.top+e.scrollTop;return{x:o,y:s}}function Xi(a){let{elements:e,rect:t,offsetParent:o,strategy:s}=a,r=s==="fixed",i=fe(o),n=e?Bt(e.floating):!1;if(o===i||n&&r)return t;let d={scrollLeft:0,scrollTop:0},p=ge(1),g=ge(0),f=Ae(o);if((f||!r)&&((it(o)!=="body"||Nt(i))&&(d=Ut(o)),f)){let v=nt(o);p=yt(o),g.x=v.x+o.clientLeft,g.y=v.y+o.clientTop}let b=i&&!f&&!r?ms(i,d):ge(0);return{width:t.width*p.x,height:t.height*p.y,x:t.x*p.x-d.scrollLeft*p.x+g.x+b.x,y:t.y*p.y-d.scrollTop*p.y+g.y+b.y}}function Qi(a){return a.getClientRects?Array.from(a.getClientRects()):[]}function Yi(a){let e=Ut(a),t=a.ownerDocument.body,o=De(a.scrollWidth,a.clientWidth,t.scrollWidth,t.clientWidth),s=De(a.scrollHeight,a.clientHeight,t.scrollHeight,t.clientHeight),r=-e.scrollLeft+y1(a),i=-e.scrollTop;return re(t).direction==="rtl"&&(r+=De(a.clientWidth,t.clientWidth)-o),{width:o,height:s,x:r,y:i}}var Zi=25;function Ji(a,e,t){t===void 0&&(t="viewport");let o=t==="layoutViewport",s=T(a),r=fe(a),i=s.visualViewport,n=r.clientWidth,d=r.clientHeight,p=0,g=0;if(i){let b=!u1()||e==="fixed";o?b||(p=-i.offsetLeft,g=-i.offsetTop):(n=i.width,d=i.height,b&&(p=i.offsetLeft,g=i.offsetTop))}if(y1(r)<=0){let b=r.ownerDocument,v=b.body,y=getComputedStyle(v),x=b.compatMode==="CSS1Compat"&&parseFloat(y.marginLeft)+parseFloat(y.marginRight)||0,z=Math.abs(r.clientWidth-v.clientWidth-x),w=getComputedStyle(r).scrollbarGutter==="stable both-edges"?z/2:z;w<=Zi&&(n-=w)}return{width:n,height:d,x:p,y:g}}function e2(a,e){let t=nt(a,!0,e==="fixed"),o=t.top+a.clientTop,s=t.left+a.clientLeft,r=yt(a),i=a.clientWidth*r.x,n=a.clientHeight*r.y,d=s*r.x,p=o*r.y;return{width:i,height:n,x:d,y:p}}function hs(a,e,t){let o;if(e==="viewport"||e==="layoutViewport")o=Ji(a,t,e);else if(e==="document")o=Yi(fe(a));else if(ae(e))o=e2(e,t);else{let s=fs(a);o={x:e.x-s.x,y:e.y-s.y,width:e.width,height:e.height}}return rt(o)}function t2(a,e){let t=e.get(a);if(t)return t;let o=ut(a,[],!1).filter(n=>ae(n)&&it(n)!=="body"),s=null,r=re(a).position==="fixed",i=r?Ie(a):a;for(;ae(i)&&!bt(i);){let n=re(i),d=v1(i),p=s?s.position:r?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&n.position==="static")?o=o.filter(f=>f!==i):s=n,i=Ie(i)}return e.set(a,o),o}function o2(a){let{element:e,boundary:t,rootBoundary:o,strategy:s}=a,i=[...t==="clippingAncestors"?Bt(e)?[]:t2(e,this._c):[].concat(t),o],n=hs(e,i[0],s),d=n.top,p=n.right,g=n.bottom,f=n.left;for(let b=1;b<i.length;b++){let v=hs(e,i[b],s);d=De(v.top,d),p=Oe(v.right,p),g=Oe(v.bottom,g),f=De(v.left,f)}return{width:p-f,height:g-d,x:f,y:d}}function a2(a){let{width:e,height:t}=gs(a);return{width:e,height:t}}function r2(a,e,t){let o=Ae(e),s=fe(e),r=t==="fixed",i=nt(a,!0,r,e),n={scrollLeft:0,scrollTop:0},d=ge(0);if((o||!r)&&((it(e)!=="body"||Nt(s))&&(n=Ut(e)),o)){let b=nt(e,!0,r,e);d.x=b.x+e.clientLeft,d.y=b.y+e.clientTop}!o&&s&&(d.x=y1(s));let p=s&&!o&&!r?ms(s,n):ge(0),g=i.left+n.scrollLeft-d.x-p.x,f=i.top+n.scrollTop-d.y-p.y;return{x:g,y:f,width:i.width,height:i.height}}function fa(a){return re(a).position==="static"}function ps(a,e){if(!Ae(a)||re(a).position==="fixed")return null;if(e)return e(a);let t=a.offsetParent;return fe(a)===t&&(t=t.ownerDocument.body),t}function vs(a,e){let t=T(a);if(Bt(a))return t;if(!Ae(a)){let s=Ie(a);for(;s&&!bt(s);){if(ae(s)&&!fa(s))return s;s=Ie(s)}return t}let o=ps(a,e);for(;o&&cs(o)&&fa(o);)o=ps(o,e);return o&&bt(o)&&fa(o)&&!v1(o)?t:o||ls(a)||t}var s2=async function(a){let e=this.getOffsetParent||vs,t=this.getDimensions,o=await t(a.floating);return{reference:r2(a.reference,await e(a.floating),a.strategy),floating:{x:0,y:0,width:o.width,height:o.height}}};function i2(a){return re(a).direction==="rtl"}var n2={convertOffsetParentRelativeRectToViewportRelativeRect:Xi,getDocumentElement:fe,getClippingRect:o2,getOffsetParent:vs,getElementRects:s2,getClientRects:Qi,getDimensions:a2,getScale:yt,isElement:ae,isRTL:i2};function us(a,e){return a.x===e.x&&a.y===e.y&&a.width===e.width&&a.height===e.height}function c2(a,e,t){let o=null,s,r=fe(a);function i(){var g;clearTimeout(s),(g=o)==null||g.disconnect(),o=null}function n(g,f){g===void 0&&(g=!1),f===void 0&&(f=1),i();let b=a.getBoundingClientRect(),{left:v,top:y,width:x,height:z}=b;if(g||e(),!x||!z)return;let w=Ft(y),_=Ft(r.clientWidth-(v+x)),P=Ft(r.clientHeight-(y+z)),D=Ft(v),$={rootMargin:-w+"px "+-_+"px "+-P+"px "+-D+"px",threshold:De(0,Oe(1,f))||1},ie=!0;function Le(ne){let S=ne[0].intersectionRatio;if(!us(b,a.getBoundingClientRect()))return n();if(S!==f){if(!ie)return n();S?n(!1,S):s=setTimeout(()=>{n(!1,1e-7)},1e3)}ie=!1}try{o=new IntersectionObserver(Le,{...$,root:r.ownerDocument})}catch{o=new IntersectionObserver(Le,$)}o.observe(a)}let d=T(a),p=()=>n(t);return d.addEventListener("resize",p),n(!0),()=>{d.removeEventListener("resize",p),i()}}function bs(a,e,t,o){o===void 0&&(o={});let{ancestorScroll:s=!0,ancestorResize:r=!0,elementResize:i=typeof ResizeObserver=="function",layoutShift:n=typeof IntersectionObserver=="function",animationFrame:d=!1}=o,p=ma(a),g=s||r?[...p?ut(p):[],...e?ut(e):[]]:[];g.forEach(w=>{s&&w.addEventListener("scroll",t),r&&w.addEventListener("resize",t)});let f=p&&n?c2(p,t,r):null,b=-1,v=null;i&&(v=new ResizeObserver(w=>{let[_]=w;_&&_.target===p&&v&&e&&(v.unobserve(e),cancelAnimationFrame(b),b=requestAnimationFrame(()=>{var P;(P=v)==null||P.observe(e)})),t()}),p&&!d&&v.observe(p),e&&v.observe(e));let y,x=d?nt(a):null;d&&z();function z(){let w=nt(a);x&&!us(x,w)&&t(),x=w,y=requestAnimationFrame(z)}return t(),()=>{var w;g.forEach(_=>{s&&_.removeEventListener("scroll",t),r&&_.removeEventListener("resize",t)}),f?.(),(w=v)==null||w.disconnect(),v=null,d&&cancelAnimationFrame(y)}}var ys=rs;var xs=ss,ws=as;var zs=os;var _s=(a,e,t)=>{let o=new Map,s=t??{},r={...n2,...s.platform,_c:o};return ts(a,e,{...s,platform:r})};var me=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Ms="fwc-tooltip",l2=0;function d2(a){let e=a.split("-")[0];return e==="bottom"||e==="left"||e==="right"?e:"top"}function h2(a,e){for(let t of a.children)if(t.getAttribute("slot")===e)return!0;return!1}var Hs='button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function p2(a){return a.matches(Hs)||a.tagName.includes("-")?a:a.querySelector(Hs)??a}var B=class extends m{constructor(){super(...arguments),this.tooltipId=`fwc-tooltip-${++l2}`,this.tooltipTitleValue="",this.content="",this.placement="top",this.enterDelay=250,this.disabled=!1,this.open=!1,this.resolvedPlacement="top",this.handleDocumentKeyDown=e=>{e.key==="Escape"&&this.open&&(this.clearEnterTimer(),this.setOpenState(!1))}}static{this.styles=u`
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
  `}get title(){return this.tooltipTitleValue}set title(e){let t=e??"",o=this.tooltipTitleValue;o!==t&&(this.tooltipTitleValue=t,this.requestUpdate("title",o)),this.hasAttribute("title")&&this.removeAttribute("title")}attributeChangedCallback(e,t,o){if(e==="title"){o!==null&&(this.title=o);return}super.attributeChangedCallback(e,t,o)}connectedCallback(){super.connectedCallback();let e=this.getAttribute("title");e!==null&&(this.title=e),this.hasUpdated&&this.syncTriggerAriaDescription()}disconnectedCallback(){super.disconnectedCallback(),this.clearEnterTimer(),this.stopPositioning(),this.clearManagedAriaDescription(),document.removeEventListener("keydown",this.handleDocumentKeyDown)}updated(e){e.has("disabled")&&this.disabled&&(this.clearEnterTimer(),this.open&&(this.open=!1)),this.syncTriggerAriaDescription(),(e.has("open")||e.has("disabled")||e.has("placement")||e.has("content")||e.has("title"))&&(this.isEffectivelyOpen?(this.startPositioning(),document.addEventListener("keydown",this.handleDocumentKeyDown)):(this.stopPositioning(),document.removeEventListener("keydown",this.handleDocumentKeyDown)))}get effectiveText(){return this.content||this.tooltipTitleValue}get accessibleDescriptionText(){let e=this.effectiveText.trim();if(e.length>0)return e;let t=this.shadowRoot?.querySelector('slot[name="content"]');return(t?t.assignedNodes({flatten:!0}):Array.from(this.children).filter(r=>r.getAttribute("slot")==="content")).map(r=>r.textContent??"").join(" ").replace(/\s+/g," ").trim()}getSlottedTriggerTarget(){let e=this.shadowRoot?.querySelector("slot:not([name])"),t=e?e.assignedElements({flatten:!0}):Array.from(this.children).filter(o=>!o.hasAttribute("slot"));for(let o of t)if(o instanceof HTMLElement)return p2(o)}clearManagedAriaDescription(){this.managedAriaTarget&&this.managedAriaTarget.getAttribute("aria-description")===this.managedAriaValue&&this.managedAriaTarget.removeAttribute("aria-description"),this.managedAriaTarget=void 0,this.managedAriaValue=void 0}syncTriggerAriaDescription(){let e=this.getSlottedTriggerTarget(),t=this.disabled?"":this.accessibleDescriptionText;if(this.managedAriaTarget&&this.managedAriaTarget!==e&&this.clearManagedAriaDescription(),!e||!t){this.clearManagedAriaDescription();return}let o=e.getAttribute("aria-description"),s=e===this.managedAriaTarget&&o===this.managedAriaValue;o!==null&&!s||(o!==t&&e.setAttribute("aria-description",t),this.managedAriaTarget=e,this.managedAriaValue=t)}get hasContent(){return this.effectiveText.length>0||h2(this,"content")}get isEffectivelyOpen(){return this.open&&!this.disabled&&this.hasContent}clearEnterTimer(){this.enterTimer!==void 0&&(clearTimeout(this.enterTimer),this.enterTimer=void 0)}setOpenState(e){if(e&&(this.disabled||!this.hasContent)||this.open===e)return;this.open=e;let t={open:this.open};this.dispatchEvent(new CustomEvent("toggle",{detail:t,bubbles:!0,composed:!0}))}startPositioning(){if(this.stopPositioning(),!this.triggerEl||!this.tooltipEl)return;let e=this.triggerEl,t=this.tooltipEl,o=this.arrowEl,s=()=>{let r=[ys(8),ws(),xs({padding:8}),...o?[zs({element:o,padding:6})]:[]];_s(e,t,{placement:this.placement,strategy:"fixed",middleware:r}).then(({x:i,y:n,placement:d,middlewareData:p})=>{t.style.left=`${Math.round(i)}px`,t.style.top=`${Math.round(n)}px`;let g=d2(d);if(this.resolvedPlacement!==g&&(this.resolvedPlacement=g),o&&p.arrow){let{x:f,y:b}=p.arrow,y={top:"bottom",bottom:"top",left:"right",right:"left"}[g];o.style.left=f!=null?`${Math.round(f)}px`:"",o.style.top=b!=null?`${Math.round(b)}px`:"",o.style.right="",o.style.bottom="",o.style[y]="-4px"}})};this.cleanupAutoUpdate=bs(e,t,s),s()}stopPositioning(){this.cleanupAutoUpdate?.(),this.cleanupAutoUpdate=void 0}handlePointerEnter(){if(this.disabled||!this.hasContent)return;this.clearEnterTimer();let e=Number.isFinite(this.enterDelay)?Math.max(0,this.enterDelay):250;if(e===0){this.setOpenState(!0);return}this.enterTimer=setTimeout(()=>{this.enterTimer=void 0,this.setOpenState(!0)},e)}handlePointerLeave(){this.clearEnterTimer(),this.setOpenState(!1)}handleFocusIn(){this.clearEnterTimer(),this.setOpenState(!0)}handleFocusOut(){this.clearEnterTimer(),this.setOpenState(!1)}handleTriggerSlotChange(){this.syncTriggerAriaDescription()}handleContentSlotChange(){this.requestUpdate(),this.syncTriggerAriaDescription()}render(){let e=this.isEffectivelyOpen,t=this.hasContent&&!this.disabled?this.tooltipId:h;return l`
      <span
        class="trigger"
        part="trigger"
        aria-describedby=${t}
        @pointerenter=${this.handlePointerEnter}
        @pointerleave=${this.handlePointerLeave}
        @focusin=${this.handleFocusIn}
        @focusout=${this.handleFocusOut}
      >
        <slot @slotchange=${this.handleTriggerSlotChange}></slot>
      </span>
      <div
        id=${this.tooltipId}
        class="tooltip ${e?"open":""}"
        part="tooltip"
        role="tooltip"
        data-placement=${this.resolvedPlacement}
        aria-hidden=${e?"false":"true"}
      >
        <slot name="content" @slotchange=${this.handleContentSlotChange}>${this.effectiveText}</slot>
        <span class="arrow" part="arrow"></span>
      </div>
    `}};me([c({type:String})],B.prototype,"content",void 0);me([c({type:String,attribute:"title",noAccessor:!0})],B.prototype,"title",null);me([c({type:String,reflect:!0})],B.prototype,"placement",void 0);me([c({type:Number,attribute:"enter-delay"})],B.prototype,"enterDelay",void 0);me([c({type:Boolean,reflect:!0})],B.prototype,"disabled",void 0);me([c({type:Boolean,reflect:!0})],B.prototype,"open",void 0);me([V()],B.prototype,"resolvedPlacement",void 0);me([A(".trigger")],B.prototype,"triggerEl",void 0);me([A(".tooltip")],B.prototype,"tooltipEl",void 0);me([A(".arrow")],B.prototype,"arrowEl",void 0);function Ps(){typeof customElements<"u"&&!customElements.get(Ms)&&customElements.define(Ms,B)}Ps();var Y=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Vs="fwc-image-compare";function va(a){if(!Number.isFinite(a))return 50;let e=Math.min(100,Math.max(0,a));return Math.round(e*10)/10}var R=class extends m{constructor(){super(...arguments),this.beforeSrc="",this.afterSrc="",this.beforeAlt="Before",this.afterAlt="After",this.beforeLabel="Before",this.afterLabel="After",this.position=50,this.disabled=!1,this.checkerboard=!0,this.dragging=!1,this.activePointerId=null}static{this.styles=u`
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
      background-color: var(--fwc-image-compare-label-bg, rgba(20, 25, 30, 0.82));
      color: var(--fwc-image-compare-label-color, #ffffff);
      font-size: var(--eds-typography-ui-body-sm-font-size, 0.75rem);
      font-weight: 600;
      line-height: 1.15;
      letter-spacing: 0.01em;
      pointer-events: none;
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
      color: var(--eds-color-text-accent-subtle, #1f6369);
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
  `}willUpdate(e){if(e.has("position")){let t=va(this.position);t!==this.position&&(this.position=t)}}setPositionAndEmit(e){let t=va(e);if(t===this.position)return;this.position=t;let o={position:t};this.dispatchEvent(new CustomEvent("change",{detail:o,bubbles:!0,composed:!0}))}updateFromClientX(e){let t=this.stageEl;if(!t)return;let o=t.getBoundingClientRect();if(o.width<=0)return;let s=(e-o.left)/o.width*100;this.setPositionAndEmit(s)}handlePointerDown(e){this.disabled||e.pointerType==="mouse"&&e.button!==0||(this.dragging=!0,this.activePointerId=e.pointerId,this.stageEl?.setPointerCapture?.(e.pointerId),this.dividerEl?.focus(),this.updateFromClientX(e.clientX))}handlePointerMove(e){!this.dragging||this.disabled||this.activePointerId!==null&&e.pointerId!==this.activePointerId||this.updateFromClientX(e.clientX)}handlePointerUp(e){this.dragging&&(this.activePointerId!==null&&e.pointerId!==this.activePointerId||(this.dragging=!1,this.activePointerId=null,this.stageEl?.hasPointerCapture?.(e.pointerId)&&this.stageEl.releasePointerCapture(e.pointerId)))}handleKeyDown(e){if(this.disabled)return;let t=e.shiftKey?10:2,o=null;switch(e.key){case"ArrowLeft":case"ArrowDown":o=this.position-t;break;case"ArrowRight":case"ArrowUp":o=this.position+t;break;case"Home":o=0;break;case"End":o=100;break;default:return}e.preventDefault(),this.setPositionAndEmit(o)}render(){let e=va(this.position);return l`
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
            ${this.afterSrc?l`<img src=${this.afterSrc} alt=${this.afterAlt} draggable="false" />`:h}
          </slot>
        </div>

        <div class="layer layer-before" part="before">
          <slot name="before">
            ${this.beforeSrc?l`<img src=${this.beforeSrc} alt=${this.beforeAlt} draggable="false" />`:h}
          </slot>
        </div>

        ${this.beforeLabel?l`<span class="label label-before" part="before-label">${this.beforeLabel}</span>`:h}
        ${this.afterLabel?l`<span class="label label-after" part="after-label">${this.afterLabel}</span>`:h}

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
          aria-disabled=${this.disabled?"true":"false"}
          @keydown=${this.handleKeyDown}
        >
          <span class="handle" part="handle" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="M9.5 7L4.5 12l5 5V7zm5 0v10l5-5-5-5z"></path>
            </svg>
          </span>
        </div>
      </div>
    `}};Y([c({type:String,attribute:"before-src"})],R.prototype,"beforeSrc",void 0);Y([c({type:String,attribute:"after-src"})],R.prototype,"afterSrc",void 0);Y([c({type:String,attribute:"before-alt"})],R.prototype,"beforeAlt",void 0);Y([c({type:String,attribute:"after-alt"})],R.prototype,"afterAlt",void 0);Y([c({type:String,attribute:"before-label"})],R.prototype,"beforeLabel",void 0);Y([c({type:String,attribute:"after-label"})],R.prototype,"afterLabel",void 0);Y([c({type:Number,reflect:!0})],R.prototype,"position",void 0);Y([c({type:Boolean,reflect:!0})],R.prototype,"disabled",void 0);Y([c({type:Boolean,reflect:!0})],R.prototype,"checkerboard",void 0);Y([V()],R.prototype,"dragging",void 0);Y([A(".stage")],R.prototype,"stageEl",void 0);Y([A(".divider")],R.prototype,"dividerEl",void 0);function Ds(){typeof customElements<"u"&&!customElements.get(Vs)&&customElements.define(Vs,R)}Ds();var qe=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},ks="fwc-segmented-control-item",q=class extends m{constructor(){super(...arguments),this.value="",this.disabled=!1,this.selected=!1,this.size="md",this.fullWidth=!1,this.groupDisabled=!1,this.rovingTabIndex=-1}static{this.styles=u`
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
      color: var(--eds-color-text-accent-subtle, #1f6369);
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
  `}get isDisabled(){return this.disabled||this.groupDisabled}focus(e){this.buttonEl?.focus(e)}requestSelection(){this.isDisabled||this.dispatchEvent(new CustomEvent("fwc-segmented-control-item-select",{detail:{item:this},bubbles:!0,composed:!0}))}handleKeyDown(e){(e.key===" "||e.key==="Enter")&&(e.preventDefault(),this.requestSelection())}render(){let e=this.isDisabled;return l`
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
    `}};qe([c({type:String,reflect:!0})],q.prototype,"value",void 0);qe([c({type:Boolean,reflect:!0})],q.prototype,"disabled",void 0);qe([c({type:Boolean,reflect:!0})],q.prototype,"selected",void 0);qe([c({type:String,reflect:!0})],q.prototype,"size",void 0);qe([c({type:Boolean,reflect:!0,attribute:"full-width"})],q.prototype,"fullWidth",void 0);qe([c({attribute:!1})],q.prototype,"groupDisabled",void 0);qe([c({attribute:!1})],q.prototype,"rovingTabIndex",void 0);qe([A("button")],q.prototype,"buttonEl",void 0);function As(){typeof customElements<"u"&&!customElements.get(ks)&&customElements.define(ks,q)}var jt=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Ls="fwc-segmented-control",Fe=class extends m{constructor(){super(...arguments),this.value="",this.size="md",this.fullWidth=!1,this.disabled=!1,this.label="",this.handleItemSelect=e=>{e.stopPropagation();let t=e.detail?.item;t&&this.selectItem(t)}}static{this.styles=u`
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
  `}get items(){let e=this.shadowRoot?.querySelector("slot");if(e){let t=e.assignedElements({flatten:!0}).filter(o=>o instanceof q);if(t.length>0)return t}return Array.from(this.children).filter(t=>t instanceof q)}connectedCallback(){super.connectedCallback(),this.addEventListener("fwc-segmented-control-item-select",this.handleItemSelect)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("fwc-segmented-control-item-select",this.handleItemSelect)}updated(){this.syncItems()}handleSlotChange(){this.syncItems()}syncItems(){let e=this.items;if(e.length===0)return;if(!this.value){let s=e.find(r=>r.selected&&r.value);s&&(this.value=s.value)}let t=e.filter(s=>!this.disabled&&!s.disabled),o=t.find(s=>s.value===this.value)??t[0]??null;for(let s of e)s.size=this.size,s.fullWidth=this.fullWidth,s.groupDisabled=this.disabled,s.selected=!!this.value&&s.value===this.value,s.rovingTabIndex=s===o?0:-1}selectItem(e,t=!1){if(this.disabled||e.disabled)return;let o=e.value,s=o!==this.value;this.value=o,this.syncItems(),t&&e.focus(),s&&this.dispatchEvent(new CustomEvent("change",{detail:{value:o},bubbles:!0,composed:!0}))}handleKeyDown(e){if(this.disabled)return;let t=e.key;if(t!=="ArrowLeft"&&t!=="ArrowRight"&&t!=="ArrowUp"&&t!=="ArrowDown"&&t!=="Home"&&t!=="End")return;let o=this.items.filter(d=>!d.disabled);if(o.length===0)return;e.preventDefault();let s=e.composedPath(),r=o.findIndex(d=>d===document.activeElement||s.includes(d));r<0&&(r=o.findIndex(d=>d.selected)),r<0&&(r=0);let i=r;t==="ArrowRight"||t==="ArrowDown"?i=(r+1)%o.length:t==="ArrowLeft"||t==="ArrowUp"?i=(r-1+o.length)%o.length:t==="Home"?i=0:t==="End"&&(i=o.length-1);let n=o[i];n&&this.selectItem(n,!0)}render(){return l`
      <div
        class="track"
        part="base"
        role="radiogroup"
        aria-label=${this.label||h}
        aria-disabled=${this.disabled?"true":"false"}
        @keydown=${this.handleKeyDown}
      >
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};jt([c({type:String})],Fe.prototype,"value",void 0);jt([c({type:String,reflect:!0})],Fe.prototype,"size",void 0);jt([c({type:Boolean,reflect:!0,attribute:"full-width"})],Fe.prototype,"fullWidth",void 0);jt([c({type:Boolean,reflect:!0})],Fe.prototype,"disabled",void 0);jt([c({type:String})],Fe.prototype,"label",void 0);function $s(){As(),typeof customElements<"u"&&!customElements.get(Ls)&&customElements.define(Ls,Fe)}$s();var ve=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Ss="fwc-slider",g2=0;function f2(a,e,t){return t<=e?e:Math.min(t,Math.max(e,a))}var U=class extends m{constructor(){super(...arguments),this.inputId=`fwc-slider-${++g2}`,this.min=0,this.max=100,this.step=1,this.value=50,this.label="",this.showValue=!1,this.unit="",this.disabled=!1}static{this.styles=u`
    :host {
      display: block;
      width: 100%;
      min-width: 160px;
      font-family: Equinor, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      box-sizing: border-box;
    }

    :host([disabled]) {
      color: var(--eds-color-text-disabled, #bebebe);
    }

    .base {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-3xs, 6px);
      width: 100%;
    }

    .header {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-xs, 8px);
      min-height: 1.125rem;
    }

    .label {
      font-size: 0.75rem;
      font-weight: 500;
      line-height: 1.333;
      color: var(--eds-color-text-neutral-subtle, #565656);
      cursor: pointer;
    }

    :host([disabled]) .label {
      color: var(--eds-color-text-disabled, #bebebe);
      cursor: not-allowed;
    }

    .value {
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.333;
      font-variant-numeric: tabular-nums;
      color: var(--eds-color-text-neutral-strong, #3d3d3d);
      margin-inline-start: auto;
    }

    :host([disabled]) .value {
      color: var(--eds-color-text-disabled, #bebebe);
    }

    .control {
      position: relative;
      display: flex;
      align-items: center;
      width: 100%;
      height: 24px;
    }

    .track {
      position: absolute;
      left: 0;
      right: 0;
      height: 4px;
      border-radius: var(--eds-spacing-border-radius-pill, 9999px);
      background-color: var(--eds-color-bg-neutral-fill-muted-default, #dcdcdc);
      overflow: hidden;
      pointer-events: none;
    }

    :host([disabled]) .track {
      background-color: var(--eds-color-bg-disabled, #eaeaea);
    }

    .fill {
      height: 100%;
      border-radius: inherit;
      background-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      transition: background-color 120ms ease;
    }

    :host([disabled]) .fill {
      background-color: var(--eds-color-border-disabled, #bebebe);
    }

    input[type='range'] {
      position: relative;
      z-index: 1;
      width: 100%;
      height: 24px;
      margin: 0;
      padding: 0;
      background: transparent;
      appearance: none;
      -webkit-appearance: none;
      cursor: pointer;
      outline: none;
    }

    input[type='range']:disabled {
      cursor: not-allowed;
    }

    input[type='range']::-webkit-slider-runnable-track {
      height: 4px;
      background: transparent;
      border: 0;
    }

    input[type='range']::-moz-range-track {
      height: 4px;
      background: transparent;
      border: 0;
    }

    input[type='range']::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 18px;
      height: 18px;
      margin-top: -7px;
      border-radius: 50%;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 2px solid var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    input[type='range']::-moz-range-thumb {
      width: 18px;
      height: 18px;
      box-sizing: border-box;
      border-radius: 50%;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border: 2px solid var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.22);
      transition:
        border-color 120ms ease,
        box-shadow 120ms ease,
        transform 120ms ease;
    }

    input[type='range']:hover:not(:disabled)::-webkit-slider-thumb {
      border-color: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      box-shadow: 0 0 0 4px var(--eds-color-bg-accent-fill-muted-default, rgba(0, 112, 121, 0.16));
    }

    input[type='range']:hover:not(:disabled)::-moz-range-thumb {
      border-color: var(--eds-color-bg-accent-fill-emphasis-hover, #004f55);
      box-shadow: 0 0 0 4px var(--eds-color-bg-accent-fill-muted-default, rgba(0, 112, 121, 0.16));
    }

    input[type='range']:active:not(:disabled)::-webkit-slider-thumb {
      transform: scale(1.06);
      border-color: var(--eds-color-bg-accent-fill-emphasis-active, #004f55);
      box-shadow: 0 0 0 5px var(--eds-color-bg-accent-fill-muted-hover, rgba(0, 112, 121, 0.24));
    }

    input[type='range']:active:not(:disabled)::-moz-range-thumb {
      transform: scale(1.06);
      border-color: var(--eds-color-bg-accent-fill-emphasis-active, #004f55);
      box-shadow: 0 0 0 5px var(--eds-color-bg-accent-fill-muted-hover, rgba(0, 112, 121, 0.24));
    }

    input[type='range']:focus-visible::-webkit-slider-thumb {
      box-shadow:
        0 0 0 2px var(--eds-color-bg-neutral-surface, #ffffff),
        0 0 0 4px var(--eds-color-border-focus, #007079);
    }

    input[type='range']:focus-visible::-moz-range-thumb {
      box-shadow:
        0 0 0 2px var(--eds-color-bg-neutral-surface, #ffffff),
        0 0 0 4px var(--eds-color-border-focus, #007079);
    }

    input[type='range']:disabled::-webkit-slider-thumb {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-disabled, #bebebe);
      box-shadow: none;
    }

    input[type='range']:disabled::-moz-range-thumb {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-color: var(--eds-color-border-disabled, #bebebe);
      box-shadow: none;
    }
  `}focus(e){this.inputEl?.focus(e)}formatDisplayValue(e){return typeof this.outputFormatter=="function"?this.outputFormatter(e):this.unit?`${e}${this.unit}`:String(e)}handleInput(e){if(e.stopPropagation(),this.disabled)return;let t=e.target,o=Number(t.value);Number.isFinite(o)&&(this.value=o),this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0}))}handleChange(e){if(e.stopPropagation(),this.disabled)return;let t=e.target,o=Number(t.value);Number.isFinite(o)&&(this.value=o),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){let e=f2(this.value,this.min,this.max),t=this.max-this.min,o=t>0?(e-this.min)/t*100:0,s=this.formatDisplayValue(e),r=!!this.label||this.showValue,i=this.outputFormatter||this.unit?s:void 0;return l`
      <div class="base" part="base">
        ${r?l`
                <div class="header" part="header">
                  ${this.label?l`<label class="label" part="label" for=${this.inputId}>${this.label}</label>`:h}
                  ${this.showValue?l`<output class="value" part="value" for=${this.inputId}>${s}</output>`:h}
                </div>
              `:h}
        <div class="control">
          <div class="track" part="track" aria-hidden="true">
            <div class="fill" part="fill" style=${n1({width:`${o}%`})}></div>
          </div>
          <input
            id=${this.inputId}
            part="input"
            type="range"
            min=${String(this.min)}
            max=${String(this.max)}
            step=${String(this.step)}
            .value=${String(e)}
            ?disabled=${this.disabled}
            aria-label=${this.label||h}
            aria-valuemin=${String(this.min)}
            aria-valuemax=${String(this.max)}
            aria-valuenow=${String(e)}
            aria-valuetext=${i??h}
            @input=${this.handleInput}
            @change=${this.handleChange}
          />
        </div>
      </div>
    `}};ve([c({type:Number})],U.prototype,"min",void 0);ve([c({type:Number})],U.prototype,"max",void 0);ve([c({type:Number})],U.prototype,"step",void 0);ve([c({type:Number})],U.prototype,"value",void 0);ve([c({type:String})],U.prototype,"label",void 0);ve([c({type:Boolean,reflect:!0,attribute:"show-value"})],U.prototype,"showValue",void 0);ve([c({type:String})],U.prototype,"unit",void 0);ve([c({type:Boolean,reflect:!0})],U.prototype,"disabled",void 0);ve([c({attribute:!1})],U.prototype,"outputFormatter",void 0);ve([A("input")],U.prototype,"inputEl",void 0);function Cs(){typeof customElements<"u"&&!customElements.get(Ss)&&customElements.define(Ss,U)}Cs();var Gt=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Es="visual-review-diff-view";function m2(a){switch(a){case"changed":return"warning";case"added":return"info";case"removed":return"danger";default:return"success"}}var ct=class extends m{constructor(){super(...arguments),this.entry=null,this.theme="light",this.diffMode="side-by-side",this.curtainPos=50}static{this.styles=u`
    :host {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-sm, 12px);
      min-width: 0;
      font-family: inherit;
    }

    .toolbar-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--eds-spacing-horizontal-sm, 12px);
      flex-wrap: wrap;
    }

    .toolbar-group {
      display: inline-flex;
      align-items: center;
      gap: var(--eds-spacing-horizontal-xs, 10px);
      flex-wrap: wrap;
    }

    .side-by-side-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--eds-spacing-horizontal-sm, 14px);
    }

    @media (max-width: 960px) {
      .side-by-side-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
    }

    .checkerboard {
      padding: var(--eds-spacing-inset-md-horizontal, 16px);
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      background-image:
        linear-gradient(
          45deg,
          var(--eds-color-bg-neutral-fill-muted-default, #e6eaed) 25%,
          transparent 25%
        ),
        linear-gradient(
          -45deg,
          var(--eds-color-bg-neutral-fill-muted-default, #e6eaed) 25%,
          transparent 25%
        ),
        linear-gradient(
          45deg,
          transparent 75%,
          var(--eds-color-bg-neutral-fill-muted-default, #e6eaed) 75%
        ),
        linear-gradient(
          -45deg,
          transparent 75%,
          var(--eds-color-bg-neutral-fill-muted-default, #e6eaed) 75%
        );
      background-size: 16px 16px;
      background-position:
        0 0,
        0 8px,
        8px -8px,
        -8px 0;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      overflow: auto;
    }

    .snap-img {
      max-width: 100%;
      height: auto;
      display: block;
      border-radius: var(--eds-spacing-border-radius-rounded, 4px);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .curtain-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--eds-spacing-vertical-sm, 12px);
    }

    fwc-image-compare {
      width: 100%;
      max-width: 1120px;
    }

    .curtain-slider {
      width: 100%;
      max-width: 520px;
    }
  `}handleThemeChange(e){let t=e.detail.value;x1(t)&&this.dispatchEvent(new CustomEvent("theme-change",{detail:{theme:t},bubbles:!0,composed:!0}))}handleDiffModeChange(e){let t=e.detail.value;ya(t)&&this.dispatchEvent(new CustomEvent("diff-mode-change",{detail:{diffMode:t},bubbles:!0,composed:!0}))}emitCurtainPosition(e){let t=Math.max(0,Math.min(100,Math.round(e)));this.dispatchEvent(new CustomEvent("curtain-change",{detail:{position:t},bubbles:!0,composed:!0}))}handleImageCompareChange(e){this.emitCurtainPosition(e.detail.position)}handleSliderInput(e){this.emitCurtainPosition(e.detail.value)}renderSnapshotBody(e,t,o){let s=!!e.baseline,r=!!e.current,i=!!e.diff;if(e.status==="added"&&e.current)return l`
        <fwc-card padding="sm">
          <div slot="header" class="card-head">
            <fwc-typography variant="h6" as="h3">
              New snapshot (no baseline on main)
            </fwc-typography>
            <fwc-badge tone="info" size="sm">New</fwc-badge>
          </div>
          <div class="checkerboard">
            <img class="snap-img" src="./${e.current}" alt="New PR snapshot" />
          </div>
        </fwc-card>
      `;if(e.status==="removed"&&e.baseline)return l`
        <fwc-card padding="sm">
          <div slot="header" class="card-head">
            <fwc-typography variant="h6" as="h3">
              Baseline snapshot (removed in PR)
            </fwc-typography>
            <fwc-badge tone="danger" size="sm">Removed</fwc-badge>
          </div>
          <div class="checkerboard">
            <img class="snap-img" src="./${e.baseline}" alt="Removed baseline snapshot" />
          </div>
        </fwc-card>
      `;if(this.diffMode==="curtain"&&e.baseline&&e.current){let n=Math.round(this.curtainPos);return l`
        <fwc-card padding="sm">
          <div slot="header" class="card-head">
            <fwc-typography variant="h6" as="h3">
              Curtain Slider — drag handle or slide to compare Baseline vs PR
            </fwc-typography>
            <fwc-badge tone="accent" size="sm">${n}%</fwc-badge>
          </div>
          <div class="curtain-container">
            <fwc-image-compare
              before-src="./${e.baseline}"
              after-src="./${e.current}"
              before-alt="Main baseline snapshot"
              after-alt="PR current snapshot"
              before-label="Baseline (main)"
              after-label="Current (PR)"
              .position=${this.curtainPos}
              checkerboard
              @change=${this.handleImageCompareChange}
            ></fwc-image-compare>
            <fwc-slider
              class="curtain-slider"
              label="Curtain comparison position"
              .min=${0}
              .max=${100}
              .step=${1}
              .value=${n}
              show-value
              unit="%"
              @input=${this.handleSliderInput}
              @change=${this.handleSliderInput}
            ></fwc-slider>
          </div>
        </fwc-card>
      `}return this.diffMode==="pixel-diff"?i&&e.diff?l`
          <fwc-card padding="sm">
            <div slot="header" class="card-head">
              <fwc-typography variant="h6" as="h3">
                Pixel Diff Highlight (${t})
              </fwc-typography>
              <fwc-badge tone="warning" size="sm">${o}% changed</fwc-badge>
            </div>
            <div class="checkerboard">
              <img class="snap-img" src="./${e.diff}" alt="Pixel diff highlight" />
            </div>
          </fwc-card>
        `:l`
        <fwc-card padding="sm">
          <div slot="header" class="card-head">
            <fwc-typography variant="h6" as="h3">
              Pixel Diff — Identical to baseline
            </fwc-typography>
            <fwc-badge tone="success" size="sm">0% diff</fwc-badge>
          </div>
          ${e.current?l`
                  <div class="checkerboard">
                    <img
                      class="snap-img"
                      src="./${e.current}"
                      alt="Current unchanged snapshot"
                    />
                  </div>
                `:l`
                  <fwc-empty-state
                    compact
                    icon="image"
                    heading="No snapshot image available"
                    description="Capture a baseline and review run to inspect pixel diffs."
                  ></fwc-empty-state>
                `}
        </fwc-card>
      `:l`
      <div class="side-by-side-grid">
        <fwc-card padding="sm" heading="Baseline (main)">
          ${s&&e.baseline?l`
                  <div class="checkerboard">
                    <img class="snap-img" src="./${e.baseline}" alt="Baseline snapshot" />
                  </div>
                `:l`
                  <fwc-empty-state
                    compact
                    variant="info"
                    icon="image"
                    heading="No baseline image"
                    description="No baseline snapshot was recorded for this target."
                  ></fwc-empty-state>
                `}
        </fwc-card>

        <fwc-card padding="sm" heading="Current (PR)">
          ${r&&e.current?l`
                  <div class="checkerboard">
                    <img class="snap-img" src="./${e.current}" alt="Current snapshot" />
                  </div>
                `:l`
                  <fwc-empty-state
                    compact
                    variant="warning"
                    icon="image"
                    heading="No current image"
                    description="No PR snapshot was recorded for this target."
                  ></fwc-empty-state>
                `}
        </fwc-card>
      </div>
    `}render(){let e=this.entry?.snapshots?.[this.theme];if(!e)return l`
        <fwc-empty-state
          icon="image"
          heading="No snapshot available for ${this.theme} theme"
          description="Select another theme or run the visual capture suite."
        ></fwc-empty-state>
      `;let t=(Number(e.diffRatio??0)*100).toFixed(2),o=e.totalPixels>0?`${e.diffPixels.toLocaleString()} / ${e.totalPixels.toLocaleString()} px (${t}%)`:e.status;return l`
      <fwc-card padding="sm">
        <div class="toolbar-row">
          <div class="toolbar-group">
            <fwc-segmented-control
              size="sm"
              label="Snapshot color scheme"
              .value=${this.theme}
              @change=${this.handleThemeChange}
            >
              <fwc-segmented-control-item value="light">Light</fwc-segmented-control-item>
              <fwc-segmented-control-item value="dark">Dark</fwc-segmented-control-item>
            </fwc-segmented-control>

            <fwc-segmented-control
              size="sm"
              label="Diff display mode"
              .value=${this.diffMode}
              @change=${this.handleDiffModeChange}
            >
              <fwc-segmented-control-item value="side-by-side">
                Side-by-Side
              </fwc-segmented-control-item>
              <fwc-segmented-control-item value="curtain">
                Curtain Slider
              </fwc-segmented-control-item>
              <fwc-segmented-control-item value="pixel-diff">
                Pixel Diff
              </fwc-segmented-control-item>
            </fwc-segmented-control>
          </div>

          <div class="toolbar-group">
            <fwc-badge tone=${m2(e.status)} size="sm">${e.status}</fwc-badge>
            <fwc-typography variant="caption" tone="subtle">${o}</fwc-typography>
          </div>
        </div>
      </fwc-card>

      ${this.renderSnapshotBody(e,o,t)}
    `}};Gt([c({attribute:!1})],ct.prototype,"entry",void 0);Gt([c({type:String})],ct.prototype,"theme",void 0);Gt([c({type:String})],ct.prototype,"diffMode",void 0);Gt([c({type:Number})],ct.prototype,"curtainPos",void 0);ct=Gt([Ce(Es)],ct);var ue=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Ts="fwc-checkbox",j=class extends m{constructor(){super(...arguments),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this.required=!1,this.name="",this.value="on",this.reducedTouchTarget=!1}static{this.styles=u`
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
  `}focus(e){this.inputEl?.focus(e)}handleChange(e){if(this.disabled)return;let t=e.target;this.checked=t.checked,this.indeterminate=!1,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("fusion-change",{detail:{checked:this.checked,indeterminate:this.indeterminate,value:this.value},bubbles:!0,composed:!0}))}render(){return l`
      <span class="wrapper" part="wrapper">
        <input
          type="checkbox"
          name=${this.name||h}
          value=${this.value}
          .checked=${this.checked}
          .indeterminate=${this.indeterminate}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label??h}
          aria-checked=${this.indeterminate?"mixed":String(this.checked)}
          @change=${this.handleChange}
        />
        <span class="box" part="box" aria-hidden="true">
          ${this.indeterminate?l`<svg viewBox="0 0 24 24"><path d="M5 11h14v2H5z"></path></svg>`:this.checked?l`<svg viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg>`:h}
        </span>
      </span>
    `}};ue([c({type:String,reflect:!0})],j.prototype,"size",void 0);ue([c({type:Boolean,reflect:!0})],j.prototype,"checked",void 0);ue([c({type:Boolean,reflect:!0})],j.prototype,"indeterminate",void 0);ue([c({type:Boolean,reflect:!0})],j.prototype,"disabled",void 0);ue([c({type:Boolean,reflect:!0})],j.prototype,"required",void 0);ue([c({type:String,reflect:!0})],j.prototype,"name",void 0);ue([c({type:String})],j.prototype,"value",void 0);ue([c({type:Boolean,attribute:"reduced-touch-target",reflect:!0})],j.prototype,"reducedTouchTarget",void 0);ue([c({type:String})],j.prototype,"label",void 0);ue([A("input")],j.prototype,"inputEl",void 0);function Rs(){typeof customElements<"u"&&!customElements.get(Ts)&&customElements.define(Ts,j)}var be=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Os="fwc-list-item",k=class extends m{constructor(){super(...arguments),this.value="",this.group=null,this.disabled=!1,this.twoline=!1,this.activated=!1,this.selected=!1,this.noninteractive=!1,this.graphic=null,this.hasMeta=!1,this.handleActivate=()=>{this.requestSelect("interaction")},this.handleKeydown=e=>{(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),this.requestSelect("interaction"))}}static{this.styles=u`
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
  `}static get observedAttributes(){return[...super.observedAttributes,"hasmeta"]}attributeChangedCallback(e,t,o){e==="hasmeta"&&(this.hasMeta=o!==null&&o!=="false"),super.attributeChangedCallback(e,t,o)}get text(){return(this.textContent??"").trim()}connectedCallback(){super.connectedCallback(),this.hasAttribute("role")||this.setAttribute("role","listitem"),!this.noninteractive&&!this.disabled&&!this.hasAttribute("tabindex")&&this.setAttribute("tabindex","0"),this.addEventListener("click",this.handleActivate),this.addEventListener("keydown",this.handleKeydown)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",this.handleActivate),this.removeEventListener("keydown",this.handleKeydown)}updated(e){(e.has("selected")||e.has("activated"))&&this.setAttribute("aria-selected",String(this.selected||this.activated)),e.has("disabled")&&this.setAttribute("aria-disabled",String(this.disabled))}requestSelect(e="interaction"){this.disabled||this.noninteractive||this.dispatchEvent(new CustomEvent("request-selected",{detail:{source:e,selected:!this.selected,item:this},bubbles:!0,composed:!0}))}renderGraphic(){return this.graphic?l`<span class="graphic graphic--${this.graphic}" part="graphic"><slot name="graphic"></slot></span>`:h}renderText(){return l`
      <span class="text" part="text">
        <span class="primary"><slot></slot></span>
        ${this.twoline?l`<span class="secondary"><slot name="secondary"></slot></span>`:h}
      </span>
    `}renderMeta(){return l`<span class="meta" part="meta"><slot name="meta"></slot></span>`}render(){return l`${this.renderGraphic()}${this.renderText()}${this.renderMeta()}`}};be([c({type:String,reflect:!0})],k.prototype,"value",void 0);be([c({type:String,reflect:!0})],k.prototype,"group",void 0);be([c({type:Boolean,reflect:!0})],k.prototype,"disabled",void 0);be([c({type:Boolean,reflect:!0})],k.prototype,"twoline",void 0);be([c({type:Boolean,reflect:!0})],k.prototype,"activated",void 0);be([c({type:Boolean,reflect:!0})],k.prototype,"selected",void 0);be([c({type:Boolean,reflect:!0})],k.prototype,"noninteractive",void 0);be([c({type:String,reflect:!0})],k.prototype,"graphic",void 0);be([c({type:Boolean,reflect:!0,attribute:"has-meta"})],k.prototype,"hasMeta",void 0);be([c({attribute:!1})],k.prototype,"dataSource",void 0);function Is(){typeof customElements<"u"&&!customElements.get(Os)&&customElements.define(Os,k)}var Fs=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},qs="fwc-check-list-item",Kt=class extends k{constructor(){super(...arguments),this.left=!1,this.graphic="control"}handleCheckboxChange(e){e.stopPropagation();let t=e.target;this.selected!==t.checked&&(this.selected=t.checked,this.dispatchEvent(new CustomEvent("request-selected",{detail:{source:"interaction",selected:this.selected,item:this},bubbles:!0,composed:!0})))}render(){let e=l`
      <fwc-checkbox
        .checked=${this.selected}
        ?disabled=${this.disabled}
        @click=${t=>t.stopPropagation()}
        @change=${this.handleCheckboxChange}
      ></fwc-checkbox>
    `;return l`
      ${this.left?e:this.renderGraphic()}
      ${this.renderText()}
      ${this.left?this.renderMeta():e}
    `}};Fs([c({type:Boolean,reflect:!0})],Kt.prototype,"left",void 0);Fs([c({type:String,reflect:!0})],Kt.prototype,"graphic",void 0);function Ns(){Rs(),typeof customElements<"u"&&!customElements.get(qs)&&customElements.define(qs,Kt)}var Ne=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},ua="fwc-radio",se=class extends m{constructor(){super(...arguments),this.checked=!1,this.disabled=!1,this.required=!1,this.name="",this.value="",this.reducedTouchTarget=!1}static{this.styles=u`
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
  `}focus(e){this.inputEl?.focus(e)}syncRadioGroup(){if(!this.name)return;let e=this.getRootNode();if(!e||typeof e.querySelectorAll!="function")return;let t=e.querySelectorAll(ua);for(let o of t)o!==this&&o.name===this.name&&o.checked&&(o.checked=!1)}handleChange(e){if(this.disabled)return;let t=e.target;this.checked=t.checked,this.checked&&this.syncRadioGroup(),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("fusion-change",{detail:{checked:this.checked,value:this.value,name:this.name},bubbles:!0,composed:!0}))}render(){return l`
      <span class="wrapper" part="wrapper">
        <input
          type="radio"
          name=${this.name||h}
          value=${this.value}
          .checked=${this.checked}
          ?disabled=${this.disabled}
          ?required=${this.required}
          aria-label=${this.label??h}
          @change=${this.handleChange}
        />
        <span class="circle" part="circle" aria-hidden="true">
          <span class="dot" part="dot"></span>
        </span>
      </span>
    `}};Ne([c({type:Boolean,reflect:!0})],se.prototype,"checked",void 0);Ne([c({type:Boolean,reflect:!0})],se.prototype,"disabled",void 0);Ne([c({type:Boolean,reflect:!0})],se.prototype,"required",void 0);Ne([c({type:String,reflect:!0})],se.prototype,"name",void 0);Ne([c({type:String,reflect:!0})],se.prototype,"value",void 0);Ne([c({type:Boolean,attribute:"reduced-touch-target",reflect:!0})],se.prototype,"reducedTouchTarget",void 0);Ne([c({type:String})],se.prototype,"label",void 0);Ne([A("input")],se.prototype,"inputEl",void 0);function Bs(){typeof customElements<"u"&&!customElements.get(ua)&&customElements.define(ua,se)}var js=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Us="fwc-radio-list-item",Wt=class extends k{constructor(){super(...arguments),this.left=!1,this.graphic="control"}handleRadioChange(e){e.stopPropagation();let t=e.target;this.selected!==t.checked&&(this.selected=t.checked,this.dispatchEvent(new CustomEvent("request-selected",{detail:{source:"interaction",selected:this.selected,item:this},bubbles:!0,composed:!0})))}render(){let e=l`
      <fwc-radio
        .checked=${this.selected}
        .name=${this.group??"fusion-radio-list"}
        .value=${this.value}
        ?disabled=${this.disabled}
        @click=${t=>t.stopPropagation()}
        @change=${this.handleRadioChange}
      ></fwc-radio>
    `;return l`
      ${this.left?e:this.renderGraphic()}
      ${this.renderText()}
      ${this.left?this.renderMeta():e}
    `}};js([c({type:Boolean,reflect:!0})],Wt.prototype,"left",void 0);js([c({type:String,reflect:!0})],Wt.prototype,"graphic",void 0);function Gs(){Bs(),typeof customElements<"u"&&!customElements.get(Us)&&customElements.define(Us,Wt)}var lt=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Ks="fwc-list",ye=class extends m{constructor(){super(...arguments),this.activatable=!1,this.multi=!1,this.wrapFocus=!1,this.noninteractive=!1,this.innerRole="list",this.innerAriaLabel=null,this.handleRequestSelected=e=>{if(e.stopPropagation(),this.noninteractive)return;let t=this.items,o=e.detail?.item,s=t.indexOf(o);if(!(s<0||o.disabled)){if(this.multi){let r=new Set;t.forEach((i,n)=>{i.selected&&r.add(n)}),r.has(s)?r.delete(s):r.add(s),this.select(r)}else this.select(s);this.dispatchEvent(new CustomEvent("action",{detail:{index:s},bubbles:!0,composed:!0}))}}}static{this.styles=u`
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
  `}get items(){let e=this.shadowRoot?.querySelector("slot");if(e){let o=e.assignedElements({flatten:!0}).filter(s=>s instanceof k);if(o.length>0)return o}return Array.from(this.children).filter(t=>t instanceof k)}get selected(){let e=this.items.filter(t=>t.selected);return this.multi?e:e[0]??null}get index(){let e=this.items;if(this.multi){let t=new Set;return e.forEach((o,s)=>{o.selected&&t.add(s)}),t}return e.findIndex(t=>t.selected)}select(e){let t=this.items,o=e instanceof Set?e:e>=0?new Set([e]):new Set,s=[],r=[];t.forEach((i,n)=>{let d=o.has(n);i.selected!==d&&(d?s.push(n):r.push(n),i.selected=d),i.activated=this.activatable&&d}),(s.length>0||r.length>0)&&this.dispatchEvent(new CustomEvent("selected",{detail:{index:this.index,diff:{added:s,removed:r}},bubbles:!0,composed:!0}))}updated(e){if(e.has("noninteractive"))for(let t of this.items)t.noninteractive=this.noninteractive;if(e.has("activatable"))for(let t of this.items)t.activated=this.activatable&&t.selected}connectedCallback(){super.connectedCallback(),this.addEventListener("request-selected",this.handleRequestSelected)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("request-selected",this.handleRequestSelected)}focusItemAtIndex(e){let t=this.items[e];t&&!t.disabled&&!t.noninteractive&&t.focus()}handleKeydown(e){if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;let t=this.items.filter(i=>!i.disabled&&!i.noninteractive);if(t.length===0)return;let o=-1;for(let i=0;i<t.length;i+=1)if(t[i]===document.activeElement){o=i;break}e.preventDefault();let s=e.key==="ArrowDown"?1:-1,r=o+s;this.wrapFocus?r=(r+t.length)%t.length:r=Math.max(0,Math.min(t.length-1,r)),t[r]?.focus()}render(){return l`
      <div
        class="list"
        part="list"
        role=${_e(this.innerRole??void 0)}
        aria-label=${_e(this.innerAriaLabel??void 0)}
        @keydown=${this.handleKeydown}
      >
        <slot></slot>
      </div>
    `}};lt([c({type:Boolean,reflect:!0})],ye.prototype,"activatable",void 0);lt([c({type:Boolean,reflect:!0})],ye.prototype,"multi",void 0);lt([c({type:Boolean,reflect:!0,attribute:"wrap-focus"})],ye.prototype,"wrapFocus",void 0);lt([c({type:Boolean,reflect:!0})],ye.prototype,"noninteractive",void 0);lt([c({type:String,attribute:"inner-role"})],ye.prototype,"innerRole",void 0);lt([c({type:String,attribute:"inner-aria-label"})],ye.prototype,"innerAriaLabel",void 0);lt([c({type:String,attribute:"empty-message"})],ye.prototype,"emptyMessage",void 0);function Ws(){Is(),Ns(),Gs(),typeof customElements<"u"&&!customElements.get(Ks)&&customElements.define(Ks,ye)}Ws();var H=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Xs="fwc-textinput",M=class extends m{constructor(){super(...arguments),this.outlined=!1,this.invalid=!1,this.name="",this.value="",this.type="text",this.variant="filled",this.helperPersistent=!1,this.errorMessage="",this.disabled=!1,this.readonly=!1,this.required=!1,this.dense=!1,this.autocomplete="",this.charCounter=!1,this.isFocused=!1,this.validationError="",this.inputId=`fusion-textinput-${Math.random().toString(36).slice(2,9)}`}static{this.styles=u`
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
  `}static get observedAttributes(){return[...super.observedAttributes,"errormessage","validationmessage","validation-message","charcounter","maxlength","icontrailing","helperpersistent","prefixtext","suffixtext"]}attributeChangedCallback(e,t,o){if(e==="errormessage"||e==="validationmessage"||e==="validation-message")this.errorMessage=o??"";else if(e==="charcounter")this.charCounter=o!==null&&o!=="false";else if(e==="maxlength"){let s=o!==null?Number(o):Number.NaN;this.maxLength=Number.isFinite(s)?s:void 0}else e==="icontrailing"?this.iconTrailing=o??void 0:e==="helperpersistent"?this.helperPersistent=o!==null&&o!=="false":e==="prefixtext"?this.prefixText=o??void 0:e==="suffixtext"&&(this.suffixText=o??void 0);super.attributeChangedCallback(e,t,o)}focus(e){this.inputEl?.focus(e)}blur(){this.inputEl?.blur()}select(){this.inputEl?.select()}setCustomValidity(e){this.inputEl?.setCustomValidity(e),this.validationError=e}clearValidity(){this.inputEl?.setCustomValidity(""),this.validationError=""}checkValidity(){if(!this.inputEl)return!this.errorMessage&&!this.validationError;let e=this.inputEl.checkValidity();return this.validationError=e?"":this.inputEl.validationMessage,e}reportValidity(){let e=this.checkValidity();return e||this.dispatchEvent(new Event("invalid",{bubbles:!1,composed:!0})),e}updated(e){e.has("errorMessage")&&this.setCustomValidity(this.errorMessage)}handleInput(e){let t=e.target;this.value=t.value,this.validationError&&!this.errorMessage&&this.checkValidity(),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("fusion-input",{detail:{value:this.value},bubbles:!0,composed:!0}))}handleChange(e){let t=e.target;this.value=t.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("fusion-change",{detail:{value:this.value},bubbles:!0,composed:!0}))}handleBlur(){this.isFocused=!1,this.reportValidity()}render(){let e=this.errorMessage||this.validationError,t=!!(this.invalid||e),o=t||this.helperPersistent||this.isFocused,s=t?e:o?this.helper??"":"",r=this.charCounter&&typeof this.maxLength=="number",i=!!s||r;return l`
      ${this.label?l`<label class="label" part="label" for=${this.inputId}>${this.label}</label>`:h}
      <div class="field" part="field" data-invalid=${String(t)}>
        <slot name="leading"></slot>
        ${this.icon?l`<fwc-icon name=${this.icon}></fwc-icon>`:h}
        ${this.prefixText?l`<span class="affix">${this.prefixText}</span>`:h}
        <input
          id=${this.inputId}
          part="input"
          name=${this.name||h}
          type=${this.type}
          .value=${this.value}
          placeholder=${this.placeholder??h}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          maxlength=${this.maxLength??h}
          min=${this.min??h}
          max=${this.max??h}
          step=${this.step??h}
          pattern=${this.pattern??h}
          autocomplete=${this.autocomplete||h}
          aria-invalid=${t?"true":h}
          @focus=${()=>{this.isFocused=!0}}
          @blur=${this.handleBlur}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
        ${this.suffixText?l`<span class="affix">${this.suffixText}</span>`:h}
        ${this.iconTrailing?l`<fwc-icon name=${this.iconTrailing}></fwc-icon>`:h}
        <slot name="trailing"></slot>
      </div>
      ${i?l`
              <div class="meta" part="meta" data-invalid=${String(t)}>
                <span>${s}</span>
                ${r?l`<span>${this.value.length} / ${this.maxLength}</span>`:h}
              </div>
            `:h}
    `}};H([c({type:Boolean,reflect:!0})],M.prototype,"outlined",void 0);H([c({type:Boolean,reflect:!0})],M.prototype,"invalid",void 0);H([c({type:String,reflect:!0})],M.prototype,"name",void 0);H([c({type:String})],M.prototype,"value",void 0);H([c({type:String,reflect:!0})],M.prototype,"type",void 0);H([c({type:String,reflect:!0})],M.prototype,"variant",void 0);H([c({type:String})],M.prototype,"label",void 0);H([c({type:String})],M.prototype,"placeholder",void 0);H([c({type:String})],M.prototype,"helper",void 0);H([c({type:Boolean,attribute:"helper-persistent",reflect:!0})],M.prototype,"helperPersistent",void 0);H([c({type:String,attribute:"error-message"})],M.prototype,"errorMessage",void 0);H([c({type:Boolean,reflect:!0})],M.prototype,"disabled",void 0);H([c({type:Boolean,reflect:!0})],M.prototype,"readonly",void 0);H([c({type:Boolean,reflect:!0})],M.prototype,"required",void 0);H([c({type:Boolean,reflect:!0})],M.prototype,"dense",void 0);H([c({type:Number,attribute:"max-length"})],M.prototype,"maxLength",void 0);H([c({type:String})],M.prototype,"min",void 0);H([c({type:String})],M.prototype,"max",void 0);H([c({type:String})],M.prototype,"step",void 0);H([c({type:String})],M.prototype,"pattern",void 0);H([c({type:String})],M.prototype,"autocomplete",void 0);H([c({type:Boolean,attribute:"char-counter"})],M.prototype,"charCounter",void 0);H([c({type:String,attribute:"prefix-text"})],M.prototype,"prefixText",void 0);H([c({type:String,attribute:"suffix-text"})],M.prototype,"suffixText",void 0);H([c({type:String})],M.prototype,"icon",void 0);H([c({type:String,attribute:"icon-trailing"})],M.prototype,"iconTrailing",void 0);H([V()],M.prototype,"isFocused",void 0);H([V()],M.prototype,"validationError",void 0);H([A("input")],M.prototype,"inputEl",void 0);function Qs(){L(),typeof customElements<"u"&&!customElements.get(Xs)&&customElements.define(Xs,M)}Qs();var xt=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Ys="visual-review-sidebar",Be=class extends m{constructor(){super(...arguments),this.entries=[],this.selectedSlug=null,this.filter="all",this.search="",this.reviewed=new Set}static{this.styles=u`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
      font-family: inherit;
    }

    .controls {
      display: flex;
      flex-direction: column;
      gap: var(--eds-spacing-vertical-xs, 8px);
      padding: var(--eds-spacing-inset-sm-horizontal, 12px);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
    }

    fwc-textinput {
      width: 100%;
      min-width: 0;
    }

    .list-scroll {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: var(--eds-spacing-vertical-3xs, 4px) 0;
    }

    fwc-list {
      background: transparent;
    }

    fwc-list-item {
      --fusion-list-side-padding: 12px;
      border-left: 3px solid transparent;
    }

    fwc-list-item[selected] {
      border-left-color: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
    }

    fwc-list-item[data-reviewed='true'] .item-title {
      opacity: 0.78;
    }

    .indicators {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }

    .dot-pair {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 4px;
      border-radius: 9999px;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      display: inline-block;
    }

    .dot[data-status='unchanged'] {
      background-color: var(--eds-color-bg-success-fill-emphasis-default, #207720);
    }

    .dot[data-status='changed'] {
      background-color: var(--eds-color-bg-warning-fill-emphasis-default, #eb7a00);
    }

    .dot[data-status='added'] {
      background-color: var(--eds-color-bg-info-fill-emphasis-default, #0084c4);
    }

    .dot[data-status='removed'] {
      background-color: var(--eds-color-bg-danger-fill-emphasis-default, #bc002a);
    }

    .empty-wrap {
      padding: 12px;
    }
  `}handleSearchInput(e){this.dispatchEvent(new CustomEvent("search-change",{detail:{value:e.detail.value},bubbles:!0,composed:!0}))}handleFilterChange(e){let t=e.detail.value;xa(t)&&this.dispatchEvent(new CustomEvent("filter-change",{detail:{filter:t},bubbles:!0,composed:!0}))}handleListAction(e){let t=this.entries[e.detail.index];t&&this.dispatchEvent(new CustomEvent("select-component",{detail:{slug:t.slug},bubbles:!0,composed:!0}))}renderStatusDots(e,t){let o=`Light: ${e} | Dark: ${t}`;return l`
      <fwc-tooltip content=${o} placement="top">
        <span class="dot-pair" aria-label=${o}>
          <span class="dot" data-status=${e} aria-hidden="true"></span>
          <span class="dot" data-status=${t} aria-hidden="true"></span>
        </span>
      </fwc-tooltip>
    `}render(){return l`
      <div class="controls">
        <fwc-textinput
          type="search"
          variant="outlined"
          dense
          icon="search"
          placeholder="Search components…"
          aria-label="Search components"
          .value=${this.search}
          @fusion-input=${this.handleSearchInput}
        ></fwc-textinput>

        <fwc-segmented-control
          size="sm"
          full-width
          label="Filter components"
          .value=${this.filter}
          @change=${this.handleFilterChange}
        >
          <fwc-segmented-control-item value="needs-review">Review</fwc-segmented-control-item>
          <fwc-segmented-control-item value="all">All</fwc-segmented-control-item>
          <fwc-segmented-control-item value="failed">Failed</fwc-segmented-control-item>
          <fwc-segmented-control-item value="changed">Changed</fwc-segmented-control-item>
        </fwc-segmented-control>
      </div>

      <div class="list-scroll">
        ${this.entries.length===0?l`
                <div class="empty-wrap">
                  <fwc-empty-state
                    compact
                    icon="search"
                    heading="No matching components"
                    description="Try switching filter to All or clearing search."
                  ></fwc-empty-state>
                </div>
              `:l`
                <fwc-list
                  activatable
                  inner-aria-label="Component list"
                  @action=${this.handleListAction}
                >
                  ${this.entries.map(e=>{let t=e.slug===this.selectedSlug,o=this.reviewed.has(e.slug),s=e.snapshots?.light?.status??"unchanged",r=e.snapshots?.dark?.status??"unchanged",i=(e.interactions??[]).filter(d=>d.status==="failed").length,n=(e.interactions??[]).length;return l`
                      <fwc-list-item
                        twoline
                        has-meta
                        value=${e.slug}
                        data-slug=${e.slug}
                        data-reviewed=${String(o)}
                        ?selected=${t}
                        ?activated=${t}
                      >
                        <fwc-typography
                          class="item-title"
                          variant="body_short"
                          as="span"
                          ?bold=${t}
                          no-wrap
                        >
                          ${e.title}
                        </fwc-typography>
                        <span slot="secondary">${e.group}</span>
                        <span slot="meta" class="indicators">
                          ${o?l`
                                  <fwc-tooltip content="Marked reviewed" placement="top">
                                    <fwc-badge tone="success" size="sm" aria-label="Reviewed">
                                      ✓
                                    </fwc-badge>
                                  </fwc-tooltip>
                                `:h}
                          ${this.renderStatusDots(s,r)}
                          <fwc-badge tone=${i>0?"danger":"success"} size="sm">
                            ${i>0?`\u2715 ${i}`:`\u2713 ${n}`}
                          </fwc-badge>
                        </span>
                      </fwc-list-item>
                    `})}
                </fwc-list>
              `}
      </div>
    `}};xt([c({attribute:!1})],Be.prototype,"entries",void 0);xt([c({type:String})],Be.prototype,"selectedSlug",void 0);xt([c({type:String})],Be.prototype,"filter",void 0);xt([c({type:String})],Be.prototype,"search",void 0);xt([c({attribute:!1})],Be.prototype,"reviewed",void 0);Be=xt([Ce(Ys)],Be);var Z=function(a,e,t,o){var s=arguments.length,r=s<3?e:o===null?o=Object.getOwnPropertyDescriptor(e,t):o,i;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(a,e,t,o);else for(var n=a.length-1;n>=0;n--)(i=a[n])&&(r=(s<3?i(r):s>3?i(e,t,r):i(e,t))||r);return s>3&&r&&Object.defineProperty(e,t,r),r},Js="visual-review-cockpit",Zs="fusion-review-cockpit-theme";function v2(a){for(let e of a.composedPath())if(e instanceof HTMLElement&&(e.isContentEditable||e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.tagName==="SELECT"))return!0;return!1}var F=class extends m{constructor(){super(...arguments),this.manifest=null,this.loadError=null,this.selectedSlug=null,this.tab="live",this.theme="light",this.diffMode="side-by-side",this.curtainPos=50,this.filter="all",this.search="",this.reviewed=new Set,this.reloadNonce=0,this.handleHashChange=()=>{let e=z1(window.location.hash);e.theme&&this.applyTheme(e.theme,!0),e.tab&&(this.tab=e.tab),e.component&&this.manifest?.entries.some(t=>t.slug===e.component)&&(this.selectedSlug=e.component)},this.handleKeyDown=e=>{if(!(e.metaKey||e.ctrlKey||e.altKey)&&!v2(e)&&e.key.toLowerCase()==="r"&&this.selectedSlug){let t=this.getSelectedEntry();t&&Ke(t)&&(e.preventDefault(),this.toggleReviewed(this.selectedSlug))}}}static{this.styles=u`
    :host {
      display: block;
      width: 100%;
      height: 100vh;
      overflow: hidden;
      font-family:
        'Equinor', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    fwc-theme {
      display: block;
      width: 100%;
      height: 100%;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--eds-color-text-neutral-strong, #1d1d1d);
    }

    fwc-page {
      height: 100%;
    }

    .header-stack {
      display: flex;
      flex-direction: column;
      width: 100%;
    }

    .brand-row {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .brand-mark {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
    }

    .summary-chips {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .header-meta {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .header-meta a {
      color: var(--eds-color-text-link, #007079);
      text-decoration: none;
      font-weight: 600;
    }

    .header-meta a:hover {
      text-decoration: underline;
    }

    code {
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.78em;
      padding: 1px 6px;
      border-radius: 4px;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .approval-banner {
      --eds-spacing-border-radius-rounded: 0px;
    }

    .approval-banner::part(banner) {
      border-left: 0;
      border-right: 0;
      border-top: 0;
      padding-block: 8px;
      padding-inline: 16px;
      border-radius: 0;
    }

    .banner-message {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }

    .workspace-shell {
      height: 100%;
      width: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
    }

    .workspace-split {
      flex: 1 1 auto;
      min-height: 0;
      height: 100%;
    }

    .workspace-split::part(start),
    .workspace-split::part(end) {
      overflow: hidden;
    }

    .stage {
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
      min-width: 0;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
    }

    .stage-header {
      display: flex;
      flex-direction: column;
      gap: 4px;
      padding: 10px 18px 0;
      background-color: var(--eds-color-bg-neutral-surface, #ffffff);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
      flex-shrink: 0;
    }

    .stage-title-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .stage-title-left,
    .stage-title-actions {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    .stage-tabs {
      --eds-color-border-neutral-subtle: transparent;
    }

    .panel {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      overflow: auto;
      padding: 14px 18px 20px;
      gap: 12px;
    }

    .iframe-card {
      flex: 1 1 auto;
      min-height: 560px;
      height: 100%;
    }

    .iframe-card::part(card) {
      height: 100%;
    }

    .iframe-card::part(header) {
      padding: 8px 12px;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #dcdcdc);
    }

    .iframe-card::part(body) {
      display: flex;
      flex-direction: column;
      min-height: 0;
      padding: 0;
    }

    .iframe-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      flex-wrap: wrap;
    }

    .iframe-head-actions {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }

    .preview-iframe {
      width: 100%;
      flex: 1 1 auto;
      min-height: 520px;
      border: 0;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
    }

    .live-compare-split {
      flex: 1 1 auto;
      min-height: 580px;
      height: 100%;
    }

    .live-compare-split::part(start),
    .live-compare-split::part(end) {
      overflow: hidden;
      padding: 2px;
    }

    .pane-empty {
      padding: 24px;
    }
  `}connectedCallback(){super.connectedCallback(),window.addEventListener("hashchange",this.handleHashChange),document.addEventListener("keydown",this.handleKeyDown),this.init()}disconnectedCallback(){window.removeEventListener("hashchange",this.handleHashChange),document.removeEventListener("keydown",this.handleKeyDown),super.disconnectedCallback()}async init(){let e=z1(window.location.hash),t=null;try{t=localStorage.getItem(Zs)}catch{}let o=e.theme??(t==="light"||t==="dark"?t:window.matchMedia?.("(prefers-color-scheme: dark)").matches?"dark":"light");this.applyTheme(o,!1);try{let i=await fetch("./manifest.json",{cache:"no-store"});if(!i.ok)throw new Error(`HTTP ${i.status} fetching ./manifest.json`);this.manifest=await i.json()}catch(i){this.loadError=i instanceof Error?i.message:String(i);return}this.reviewed=Ma(this.manifest);let s=Mt(this.manifest.entries),r=s.some(w1);if(this.filter=r?"needs-review":"all",e.component&&s.some(i=>i.slug===e.component)?this.selectedSlug=e.component:this.selectedSlug=s[0]?.slug??null,e.tab)this.tab=e.tab;else{let i=this.getSelectedEntry();this.tab=i&&_t(i)?"checks":"live"}this.syncHash()}getSelectedEntry(){return!this.manifest||!this.selectedSlug?null:this.manifest.entries.find(e=>e.slug===this.selectedSlug)??null}syncHash(){let e=za(this.selectedSlug,this.tab,this.theme);window.location.hash!==e&&history.replaceState(null,"",e)}applyTheme(e,t){this.theme=e;try{localStorage.setItem(Zs,e)}catch{}if(t){let o=this.renderRoot.querySelectorAll("iframe");for(let s of o)try{s.contentWindow?.postMessage({type:"fusion-docs-set-theme",theme:e},window.location.origin)}catch{}}this.syncHash()}selectComponent(e,t){this.selectedSlug=e,t&&Xt(t)&&(this.tab=t),this.syncHash()}toggleReviewed(e){if(!e)return;let t=new Set(this.reviewed);t.has(e)?t.delete(e):t.add(e),this.reviewed=t,Ha(this.manifest,t)}handleTabChange(e){let t=e.detail.tabKey;Xt(t)&&(this.tab=t,this.syncHash())}renderBrandMark(){return l`
      <span class="brand-mark" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="7" fill="#243746" />
          <path
            d="M9 9.5C9 8.67157 9.67157 8 10.5 8H22.5C23.3284 8 24 8.67157 24 9.5V11C24 11.8284 23.3284 12.5 22.5 12.5H13.5V15H20C20.8284 15 21.5 15.6716 21.5 16.5V17.5C21.5 18.3284 20.8284 19 20 19H13.5V23C13.5 23.8284 12.8284 24.5 12 24.5H10.5C9.67157 24.5 9 23.8284 9 23V9.5Z"
            fill="#8CD2DA"
          />
          <circle cx="21.5" cy="22.5" r="2.75" fill="#FF1243" />
        </svg>
      </span>
    `}renderHeader(){let e=this.manifest,t=e?.summary,o=e?.headSha?e.headSha.slice(0,7):"local",{hasPrLink:s,prUrl:r,approveUrl:i}=Da(e),n=`${String(e?.prPreviewBaseUrl??"..").replace(/\/+$/,"")}/`,d=t?t.changed+t.added+t.removed:0,p=e?Pa(e.entries,this.reviewed):{reviewedCount:0,totalReviewable:0,allReviewed:!1},g="neutral",f="Loading";this.loadError?(g="danger",f="Manifest error"):t&&(t.interactionsFailed>0?(g="danger",f="Interaction checks failed"):d>0?(g=p.allReviewed?"success":"warning",f=p.allReviewed?"Ready to approve":"Visual review needed"):(g="success",f="All checks clean"));let b=!!(t&&(t.interactionsFailed>0||d>0)),v="warning",y="Visual changes ready for review",x="Inspect diffs and mark components reviewed, then approve the PR on GitHub to pass the visual check (or add label visual:approved on self-authored PRs).";return t&&t.interactionsFailed>0?(v="danger",y="Functional failure detected",x="One or more automated Playwright interaction checks failed. Fix the regression before approving."):p.allReviewed&&(v="success",y="All visual changes reviewed",x="Approving the PR on GitHub automatically passes the visual check (for self-authored PRs, add label visual:approved)."),l`
      <div slot="header" class="header-stack">
        <fwc-page-header collapsed>
          <span slot="breadcrumbs" class="header-meta">
            ${e?s?l`
                      <a
                        data-testid="header-pr-link"
                        href=${r}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        PR #${e.prNumber}
                      </a>
                      <span>·</span>
                      <code>${o}</code>
                    `:l`<span>Local review</span><span>·</span><code>${o}</code>`:this.loadError?"Failed to load manifest.json":"Loading manifest\u2026"}
          </span>

          <div slot="title" class="brand-row">
            ${this.renderBrandMark()}
            <fwc-typography variant="h5" as="span" bold>Review Cockpit</fwc-typography>
            ${t?l`
                    <div class="summary-chips" role="status" aria-label="Review summary">
                      ${t.changed>0?l`<fwc-chip size="small" color="warning">${t.changed} Changed</fwc-chip>`:h}
                      ${t.added>0?l`<fwc-chip size="small" color="info">${t.added} New</fwc-chip>`:h}
                      ${t.removed>0?l`<fwc-chip size="small" color="danger">${t.removed} Removed</fwc-chip>`:h}
                      ${t.interactionsFailed>0?l`
                              <fwc-chip size="small" color="danger">
                                ${t.interactionsFailed} Failed Checks
                              </fwc-chip>
                            `:h}
                      <fwc-chip size="small" color="success">
                        ${t.unchanged} Unchanged
                      </fwc-chip>
                    </div>
                  `:h}
          </div>

          <div slot="actions" class="header-meta">
            <fwc-badge data-testid="overall-status" tone=${g} size="md">
              ${f}
            </fwc-badge>
            <fwc-link-button
              data-testid="open-pr-docs"
              variant="outlined"
              color="secondary"
              dense
              href=${n}
              target="_blank"
              icon="external_link"
              trailing-icon
            >
              Open PR Docs
            </fwc-link-button>
            <fwc-tooltip
              content="Switch to ${this.theme==="dark"?"light":"dark"} theme"
              placement="bottom"
            >
              <fwc-button
                data-testid="theme-toggle"
                variant="outlined"
                color="secondary"
                dense
                aria-label="Toggle color scheme"
                @fusion-click=${()=>this.applyTheme(this.theme==="dark"?"light":"dark",!0)}
              >
                ${this.theme==="dark"?"\u2600 Light":"\u263E Dark"}
              </fwc-button>
            </fwc-tooltip>
          </div>
        </fwc-page-header>

        ${b?l`
                <fwc-banner
                  class="approval-banner"
                  data-testid="approval-banner"
                  tone=${v}
                >
                  <div class="banner-message">
                    ${t&&t.interactionsFailed===0&&p.totalReviewable>0?l`
                            <fwc-badge
                              data-testid="review-progress-pill"
                              tone=${p.allReviewed?"success":"warning"}
                              size="sm"
                            >
                              ${p.allReviewed?`\u2713 ${p.reviewedCount} / ${p.totalReviewable} reviewed`:`${p.reviewedCount} / ${p.totalReviewable} reviewed`}
                            </fwc-badge>
                          `:h}
                    <fwc-typography variant="body_short_bold" as="span">
                      ${y}
                    </fwc-typography>
                    <fwc-typography variant="body_short" as="span">
                      ${x}
                    </fwc-typography>
                  </div>

                  ${s?l`
                          <fwc-link-button
                            slot="actions"
                            data-testid="pr-conversation-link"
                            variant="outlined"
                            color="secondary"
                            dense
                            href=${r}
                            target="_blank"
                            icon="external_link"
                            trailing-icon
                          >
                            PR Conversation
                          </fwc-link-button>
                        `:h}
                  ${s&&t&&t.interactionsFailed===0?l`
                          <fwc-link-button
                            slot="actions"
                            data-testid="approve-pr-link"
                            variant="contained"
                            color="primary"
                            dense
                            href=${i}
                            target="_blank"
                            icon="check"
                            trailing-icon
                          >
                            Approve PR on GitHub
                          </fwc-link-button>
                        `:h}
                </fwc-banner>
              `:h}
      </div>
    `}renderLiveTab(e){if(e.snapshots?.[this.theme]?.status==="removed")return l`
        <fwc-empty-state
          variant="warning"
          heading="Removed in this PR"
          description="/${e.route} no longer exists in this PR build. Inspect the baseline in Visual Diff."
        ></fwc-empty-state>
      `;let o=this.manifest?.prPreviewBaseUrl??"..",s=`${Ge(o,e.route)}?embed=1&theme=${this.theme}${this.reloadNonce>0?`&r=${this.reloadNonce}`:""}`,r=`${Ge(o,e.route)}?theme=${this.theme}`;return l`
      <fwc-card class="iframe-card" padding="none">
        <div slot="header" class="iframe-head">
          <fwc-typography variant="body_short_bold" as="span">
            PR Live Interactive Workbench (${this.theme} mode)
          </fwc-typography>
          <div class="iframe-head-actions">
            <fwc-button
              variant="outlined"
              color="secondary"
              dense
              icon="refresh"
              @fusion-click=${()=>{this.reloadNonce+=1}}
            >
              Reload
            </fwc-button>
            <fwc-link-button
              variant="outlined"
              color="secondary"
              dense
              href=${r}
              target="_blank"
              icon="external_link"
              trailing-icon
            >
              Open in new tab
            </fwc-link-button>
          </div>
        </div>
        <iframe
          class="preview-iframe"
          title="Live PR preview for ${e.title}"
          src=${s}
        ></iframe>
      </fwc-card>
    `}renderSideBySideLiveTab(e){let t=e.snapshots?.[this.theme]?.status,o=t==="added",s=t==="removed",r=this.manifest?.mainPreviewBaseUrl??"../../..",i=this.manifest?.prPreviewBaseUrl??"..",n=`${Ge(r,e.route)}?embed=1&theme=${this.theme}`,d=`${Ge(r,e.route)}?theme=${this.theme}`,p=`${Ge(i,e.route)}?embed=1&theme=${this.theme}`,g=`${Ge(i,e.route)}?theme=${this.theme}`;return l`
      <fwc-split-panel
        class="live-compare-split"
        orientation="horizontal"
        .position=${50}
        .min=${20}
        .max=${80}
        label="Resize Main vs PR live previews"
      >
        <fwc-card slot="start" class="iframe-card" padding="none">
          <div slot="header" class="iframe-head">
            <fwc-typography variant="body_short_bold" as="span">Main (baseline)</fwc-typography>
            ${o?h:l`
                    <fwc-link-button
                      variant="outlined"
                      color="secondary"
                      dense
                      href=${d}
                      target="_blank"
                      icon="external_link"
                      trailing-icon
                    >
                      Open in new tab
                    </fwc-link-button>
                  `}
          </div>
          ${o?l`
                  <div class="pane-empty">
                    <fwc-empty-state
                      variant="info"
                      heading="New route in this PR"
                      description="/${e.route} does not have a baseline on main yet."
                    ></fwc-empty-state>
                  </div>
                `:l`
                  <iframe
                    class="preview-iframe"
                    title="Main baseline preview for ${e.title}"
                    src=${n}
                  ></iframe>
                `}
        </fwc-card>

        <fwc-card slot="end" class="iframe-card" padding="none">
          <div slot="header" class="iframe-head">
            <fwc-typography variant="body_short_bold" as="span">PR (current)</fwc-typography>
            ${s?h:l`
                    <fwc-link-button
                      variant="outlined"
                      color="secondary"
                      dense
                      href=${g}
                      target="_blank"
                      icon="external_link"
                      trailing-icon
                    >
                      Open in new tab
                    </fwc-link-button>
                  `}
          </div>
          ${s?l`
                  <div class="pane-empty">
                    <fwc-empty-state
                      variant="warning"
                      heading="Removed in this PR"
                      description="This route was removed from the docs build."
                    ></fwc-empty-state>
                  </div>
                `:l`
                  <iframe
                    class="preview-iframe"
                    title="PR current preview for ${e.title}"
                    src=${p}
                  ></iframe>
                `}
        </fwc-card>
      </fwc-split-panel>
    `}renderActivePanel(e){if(this.loadError)return l`
        <fwc-empty-state
          variant="danger"
          heading="Unable to load review manifest"
          description=${this.loadError}
        ></fwc-empty-state>
      `;if(!e)return l`
        <fwc-empty-state
          icon="visibility"
          heading="Select a component to inspect"
          description="Choose a component from the sidebar to inspect live previews, visual diffs, and interaction checks."
        ></fwc-empty-state>
      `;switch(this.tab){case"side-by-side":return this.renderSideBySideLiveTab(e);case"diff":return l`
          <visual-review-diff-view
            .entry=${e}
            .theme=${this.theme}
            .diffMode=${this.diffMode}
            .curtainPos=${this.curtainPos}
            @theme-change=${t=>this.applyTheme(t.detail.theme,!1)}
            @diff-mode-change=${t=>{this.diffMode=t.detail.diffMode}}
            @curtain-change=${t=>{this.curtainPos=t.detail.position}}
          ></visual-review-diff-view>
        `;case"checks":return l`
          <visual-review-checks-table .checks=${e.interactions??[]}></visual-review-checks-table>
        `;default:return this.renderLiveTab(e)}}renderStageHeader(e){let t=!!(e&&Ke(e)),o=!!(t&&e&&this.reviewed.has(e.slug)),s=this.manifest&&e?Va(this.manifest.entries,this.reviewed,e.slug):null,r=(e?.interactions??[]).filter(n=>n.status==="failed").length,i=(e?.interactions??[]).length;return l`
      <div class="stage-header">
        <div class="stage-title-row">
          <div class="stage-title-left">
            <fwc-typography variant="h5" as="h1" bold>
              ${e?e.title:"Select a component"}
            </fwc-typography>
            ${e?l`
                    <fwc-chip size="small" color="primary">${e.group}</fwc-chip>
                    <code>/${e.route}</code>
                  `:h}
          </div>

          ${t||s?l`
                  <div class="stage-title-actions">
                    ${t?l`
                            <fwc-tooltip
                              content="Toggle reviewed (keyboard shortcut: R)"
                              placement="bottom"
                            >
                              <fwc-button
                                data-testid="mark-reviewed-btn"
                                variant=${o?"contained":"outlined"}
                                color="primary"
                                dense
                                icon=${o?"check":"done"}
                                aria-pressed=${String(o)}
                                @fusion-click=${()=>this.toggleReviewed(this.selectedSlug)}
                              >
                                ${o?"Reviewed":"Mark reviewed"}
                              </fwc-button>
                            </fwc-tooltip>
                          `:h}
                    ${s?l`
                            <fwc-tooltip content="Jump to next unreviewed component" placement="bottom">
                              <fwc-button
                                data-testid="next-unreviewed-btn"
                                variant="outlined"
                                color="secondary"
                                dense
                                icon="arrow_forward"
                                trailing-icon
                                @fusion-click=${()=>this.selectComponent(s)}
                              >
                                Next unreviewed
                              </fwc-button>
                            </fwc-tooltip>
                          `:h}
                  </div>
                `:h}
        </div>

        <fwc-tabs
          class="stage-tabs"
          .activeTab=${this.tab}
          @change=${this.handleTabChange}
        >
          <fwc-tab tab-key="live">Live Interactive (PR)</fwc-tab>
          <fwc-tab tab-key="side-by-side">Live Main vs PR</fwc-tab>
          <fwc-tab tab-key="diff">Visual Diff</fwc-tab>
          <fwc-tab tab-key="checks">
            <span>Interaction Checks</span>
            ${e?l`
                    <fwc-badge tone=${r>0?"danger":"neutral"} size="sm">
                      ${r>0?`${r} failed`:`${i}/${i}`}
                    </fwc-badge>
                  `:h}
          </fwc-tab>
        </fwc-tabs>
      </div>
    `}render(){let e=this.manifest?wa(this.manifest.entries,this.filter,this.search):[],t=this.getSelectedEntry();return l`
      <fwc-theme color-scheme=${this.theme}>
        <fwc-page>
          ${this.renderHeader()}

          <div slot="main" class="workspace-shell">
            <fwc-split-panel
              class="workspace-split"
              orientation="horizontal"
              .positionInPixels=${312}
              .min=${240}
              .max=${480}
              label="Resize component sidebar"
            >
              <visual-review-sidebar
                slot="start"
                .entries=${e}
                .selectedSlug=${this.selectedSlug}
                .filter=${this.filter}
                .search=${this.search}
                .reviewed=${this.reviewed}
                @select-component=${o=>this.selectComponent(o.detail.slug)}
                @search-change=${o=>{this.search=o.detail.value}}
                @filter-change=${o=>{this.filter=o.detail.filter}}
              ></visual-review-sidebar>

              <section slot="end" class="stage" aria-label="Component inspection stage">
                ${this.renderStageHeader(t)}
                <div class="panel" aria-live="polite">
                  ${this.renderActivePanel(t)}
                </div>
              </section>
            </fwc-split-panel>
          </div>
        </fwc-page>
      </fwc-theme>
    `}};Z([V()],F.prototype,"manifest",void 0);Z([V()],F.prototype,"loadError",void 0);Z([V()],F.prototype,"selectedSlug",void 0);Z([V()],F.prototype,"tab",void 0);Z([V()],F.prototype,"theme",void 0);Z([V()],F.prototype,"diffMode",void 0);Z([V()],F.prototype,"curtainPos",void 0);Z([V()],F.prototype,"filter",void 0);Z([V()],F.prototype,"search",void 0);Z([V()],F.prototype,"reviewed",void 0);Z([V()],F.prototype,"reloadNonce",void 0);F=Z([Ce(Js)],F);export{oi as VALID_DIFF_MODES,ai as VALID_FILTERS,ti as VALID_TABS,ur as VISUAL_REVIEW_CHECKS_TABLE_TAG,Js as VISUAL_REVIEW_COCKPIT_TAG,Es as VISUAL_REVIEW_DIFF_VIEW_TAG,Ys as VISUAL_REVIEW_SIDEBAR_TAG,pt as VisualReviewChecksTable,F as VisualReviewCockpit,ct as VisualReviewDiffView,Be as VisualReviewSidebar,za as buildLocationHash,_t as entryHasFailure,Ke as entryHasVisualChange,w1 as entryNeedsReview,ba as entryPriority,wa as filterEntries,Va as findNextUnreviewedSlug,Da as getPrUrls,Pa as getReviewProgress,_a as getReviewedStorageKey,Mt as getSortedEntries,x1 as isThemeScheme,ya as isValidDiffMode,xa as isValidFilter,Xt as isValidTab,Ge as joinUrl,Ma as loadReviewedSlugs,z1 as parseLocationHash,Ha as saveReviewedSlugs};
//# sourceMappingURL=cockpit.js.map
