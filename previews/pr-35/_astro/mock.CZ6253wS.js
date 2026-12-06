import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Ap as t,Dp as n,Fp as r,Lp as i,Np as a,Op as o,Rp as s,jp as c,kp as l,r as u}from"./fusion-icon.CHFsTmc7.js";import{i as d,n as f,o as p,r as m,s as ee}from"./unsafe-html.mffBDy01.js";import{O as h,a as g,c as te,f as ne,i as re,l as _,o as v,r as ie}from"./fusion-textinput.iyRsgqqf.js";import{a as ae,i as oe,l as se,n as ce,o as le,r as ue,s as de,t as fe}from"./repeat.D0_e53zo.js";import{t as y}from"./create-component.WATJux6N.js";import{t as pe}from"./react.CV8pkG9t.js";import{_ as me,a as he,c as b,d as ge,i as x,o as S,s as C,t as _e}from"./fusion-skeleton-wrapper.BTwThGG0.js";var ve;function ye(e){return(t,n)=>ee(t,n,{get(){return(this.renderRoot??(ve??=document.createDocumentFragment())).querySelectorAll(e)}})}var w=class extends CustomEvent{constructor(e,t,n={bubbles:!0,composed:!0}){super(e,{detail:t,...n})}},be=class e extends w{static{this.eventName=`request-resolve-person-photo`}constructor(t,n){super(e.eventName,t,n)}},xe=class e extends w{static{this.eventName=`request-resolve-person-info`}constructor(t,n){super(e.eventName,t,n)}},Se=class e extends w{static{this.eventName=`request-resolve-person-detail`}constructor(t,n){super(e.eventName,t,n)}},Ce=class e extends w{static{this.eventName=`request-resolve-person-search`}constructor(t,n){super(e.eventName,t,n)}},we=class e extends w{static{this.eventName=`request-resolve-person-suggest`}constructor(t,n){super(e.eventName,t,n)}},Te=class e extends w{static{this.eventName=`request-resolve-person-resolve`}constructor(t,n){super(e.eventName,t,n)}},T=async(e,t)=>{await new Promise(e=>{typeof window<`u`&&typeof window.requestAnimationFrame==`function`?window.requestAnimationFrame(()=>e()):setTimeout(()=>e(),0)});let n=await new Promise((n,r)=>{e.dispatchEvent(t),t.defaultPrevented?r(Error(`Resolve prevented`)):t.detail.result?n(Promise.resolve(t.detail.result)):r(Error(`No resolver resolved the request`))});if(n)return n;throw Error(`Could not resolve request result`)},Ee=class extends C{constructor(e){super(e,([t,n,r],i)=>{let{signal:a}=i??{};if(t)return Promise.resolve(t);if(!(n||r))throw Error(`The host must have either a azureId or a upn property`);return T(e,new Se({azureId:n,upn:r,signal:a}))},()=>[e.dataSource,e.azureId,e.upn]),this.host=e}},De=class extends C{constructor(e){super(e,([t,n,r],i)=>{let{signal:a}=i??{};if(t)return Promise.resolve(t);if(!(n||r))throw Error(`The host must have either a azureId or a upn property`);return T(e,new xe({azureId:n,upn:r,signal:a}))},()=>[e.dataSource,e.azureId,e.upn]),this.host=e}},Oe=class extends C{constructor(e){super(e,([t],n)=>{let{signal:r}=n??{};return!t||t.length===0?Promise.resolve([]):T(e,new Te({resolveIds:t,signal:r}))},()=>[e.resolveIds]),this.host=e}},ke=class extends C{constructor(e){super(e,([t],n)=>{let{signal:r}=n??{};return!t||t.length<3?Promise.resolve([]):T(e,new Ce({search:t,signal:r}))},()=>[e.search]),this.host=e}},Ae={totalCount:0,count:0,value:[]},je=class extends C{constructor(e){super(e,async([t,n],r)=>{let{signal:i}=r??{};if(!t)return Ae;let a=await T(e,new we({search:t,systemAccounts:n,signal:i}));return a.count===0?{...Ae,value:[{azureUniqueId:`no-results-found`,name:`No search results found`,accountLabel:`Try a different search term or activate system accounts`,accountType:`Unknown`,avatarColor:``,avatarUrl:``,isExpired:!1}]}:a},()=>[e.search,e.systemAccounts]),this.host=e}};function Me(e,t,n){return e?t(e):n?.(e)}var Ne=class{constructor(e,{target:t,config:n,callback:r,skipInitial:i}){this.t=new Set,this.o=!1,this.i=!1,this.h=e,t!==null&&this.t.add(t??e),this.o=i??this.o,this.callback=r,window.IntersectionObserver?(this.u=new IntersectionObserver(e=>{let t=this.i;this.i=!1,this.o&&t||(this.handleChanges(e),this.h.requestUpdate())},n),e.addController(this)):console.warn(`IntersectionController error: browser does not support IntersectionObserver.`)}handleChanges(e){this.value=this.callback?.(e,this.u)}hostConnected(){for(let e of this.t)this.observe(e)}hostDisconnected(){this.disconnect()}async hostUpdated(){let e=this.u.takeRecords();e.length&&this.handleChanges(e)}observe(e){this.t.add(e),this.u.observe(e),this.i=!0}unobserve(e){this.t.delete(e),this.u.unobserve(e)}disconnect(){this.u.disconnect()}},E=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Pe=()=>!!(typeof IntersectionObserver>`u`||typeof navigator<`u`&&/HappyDOM|jsdom/i.test(navigator.userAgent)),D=class extends l{static get observedAttributes(){return[...super.observedAttributes,`azure-id`,`resolve-id`]}attributeChangedCallback(e,t,n){e===`azure-id`?this.azureId=n??void 0:e===`resolve-id`&&(this.resolveId=n??void 0),super.attributeChangedCallback(e,t,n)}constructor(){super(),this.resolveIds=[],this.intersected=!1,this.controllers={},Pe()||(this.controllers.observer=new Ne(this,{callback:e=>{!this.intersected&&e.some(e=>e.isIntersecting)&&this.activateResolveTask()}}))}activateResolveTask(){this.intersected||(this.intersected=!0,this.controllers.observer?.unobserve(this),this.tasks={resolve:new Oe(this)})}connectedCallback(){super.connectedCallback(),(Pe()||this.dataSource?.avatarUrl)&&this.activateResolveTask()}updated(e){super.updated(e),(e.has(`dataSource`)||e.has(`resolveId`)||e.has(`azureId`)||e.has(`upn`))&&(this.resolveIds=this.dataSource?.azureId&&!this.dataSource.avatarUrl?[this.dataSource.azureId]:this.resolveId?[this.resolveId]:this.azureId?[this.azureId]:this.upn?[this.upn]:[],this.dataSource?.avatarUrl&&!this.intersected&&this.activateResolveTask())}};E([o({type:String})],D.prototype,`azureId`,void 0),E([o({type:String})],D.prototype,`upn`,void 0),E([o({type:String})],D.prototype,`resolveId`,void 0),E([o({type:Object})],D.prototype,`dataSource`,void 0),E([n()],D.prototype,`resolveIds`,void 0),E([n()],D.prototype,`intersected`,void 0);var Fe=r`<svg height="24" viewBox="0 0 24 24" width="24">
  <path
    d="M22.5 3C22.7031 3 22.8789 3.07422 23.0273 3.22266C23.1758 3.37109 23.25 3.54688 23.25 3.75V20.25C23.25 20.4531 23.1758 20.6289 23.0273 20.7773C22.8789 20.9258 22.7031 21 22.5 21H14.25V23.3438L0.75 20.9883V3.08203L14.25 0.65625V3H22.5ZM7.07812 16.6992C7.52344 16.6992 7.92188 16.6289 8.27344 16.4883C8.625 16.3477 8.9375 16.1602 9.21094 15.9258C9.48438 15.6914 9.71484 15.4102 9.90234 15.082C10.0898 14.7539 10.25 14.4062 10.3828 14.0391C10.5156 13.6719 10.6055 13.293 10.6523 12.9023C10.6992 12.5117 10.7266 12.1289 10.7344 11.7539C10.7344 11.1602 10.6836 10.5859 10.582 10.0312C10.4805 9.47656 10.3008 8.98047 10.043 8.54297C9.78516 8.10547 9.42969 7.75781 8.97656 7.5C8.52344 7.24219 7.95312 7.10938 7.26562 7.10156C6.78906 7.10156 6.3125 7.12891 5.83594 7.18359C5.35938 7.23828 4.88281 7.28906 4.40625 7.33594V16.5117L5.74219 16.6289C6.1875 16.668 6.63281 16.6914 7.07812 16.6992ZM17.25 16.5H14.25V20.25H17.25V16.5ZM17.25 3.75H14.25V15.75H17.25V3.75ZM22.5 9H18V20.25H22.5V9ZM22.5 3.75H18V8.25H22.5V3.75ZM5.89453 8.92969C6.04297 8.91406 6.1875 8.90234 6.32812 8.89453C6.46875 8.88672 6.62109 8.88281 6.78516 8.88281C7.19141 8.88281 7.53125 8.96875 7.80469 9.14062C8.07812 9.3125 8.29688 9.53906 8.46094 9.82031C8.625 10.1016 8.74219 10.4141 8.8125 10.7578C8.88281 11.1016 8.91797 11.4453 8.91797 11.7891C8.91797 12.125 8.88672 12.4766 8.82422 12.8438C8.76172 13.2109 8.64453 13.5508 8.47266 13.8633C8.30078 14.1758 8.08203 14.4297 7.81641 14.625C7.55078 14.8203 7.20312 14.9219 6.77344 14.9297H6.33984C6.19922 14.9297 6.05078 14.9219 5.89453 14.9062V8.92969Z"
    fill="currentColor"
  ></path>
</svg>`,O=r`
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18">
    <path d="m17.679,10.013c-.013-.015-3.337-3.818-3.334-3.806-.54-.751-1.484-1.224-2.511-1.224-.028,0-.055.003-.082.004-.856.022-1.553.463-2.085,1.031l3.701,4.182h0s-6.159,3.855-6.159,3.855c0,0-1.168.856-2.495.541.109.068,3.474,2.169,3.474,2.169.499.313,1.146.313,1.645,0,0,0,7.339-4.596,7.489-4.687.826-.501.838-1.512.357-2.066Z" fill="currentColor"/>
    <path d="m10.113,1.467c-.525-.577-1.598-.683-2.248.043-.189.211-7.325,8.262-7.526,8.489-.568.638-.403,1.615.353,2.081,0,0,1.751,1.097,1.865,1.169.696.436,2.571,1.036,4.454-.096l1.179-.738-3.536-2.213s4.461-5.039,4.467-5.047c1.294-1.416,2.987-1.032,3.613-.735.002.001-2.607-2.937-2.621-2.951Z" fill="currentColor"/>
  </svg>
`,k=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ie=`fwc-person-card-manager`,Le=`fwc-person-card-additional-info`,A=class extends l{static{this.styles=[i`
      .root {
        display: flex;
        flex-flow: row;
        gap: ${s(S.spacing.comfortable.small.getVariable(`padding`))};
        align-items: center;
      }
      section {
        display: flex;
        flex-flow: column;
      }
      .name {
        font-weight: ${s(S.typography.paragraph.body_short_bold.getVariable(`fontWeight`))};
        font-size: ${s(S.typography.input.helper.getVariable(`fontSize`))};
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
      }
      .department {
        font-size: ${s(S.typography.input.helper.getVariable(`fontSize`))};
      }
    `]}render(){let{name:e,department:t,azureUniqueId:n}=this.dataSource??{};return a`<div class="root">
      <fwc-person-avatar resolveid=${n??``} trigger="none" size="small"></fwc-person-avatar>
      <section>
        ${e?a`<header title="${e}" class="name">${e}</header>`:null}
        ${t?a`<span class="department">${t}</span>`:null}
      </section>
    </div>`}};k([o({type:Object})],A.prototype,`dataSource`,void 0);var j=class extends l{constructor(){super(...arguments),this.tasks={details:new Ee(this)}}createRenderRoot(){return this}renderManager(){let{value:e}=this.tasks.details;if(e?.manager)return a`
      <div class="info-item">
        <div class="info-item_heading">Reports to</div>
        <fwc-person-card-manager .dataSource=${e.manager}></fwc-person-card-manager>
      </div>
    `}renderProjects(){let{value:e}=this.tasks.details;if(!e?.positions)return;let t=[...new Set(e.positions.map(e=>e.project.name))];if(t.length!==0)return a`
      <div class="info-item">
        <div class="info-item_heading" title="Tasks the current person is allocated to">Tasks</div>
        <div class="person-card-projects__projects">
          ${t.map(e=>a`<div class="person-card-projects__project">${e}</div>`)}
        </div>
      </div>
    `}renderPositions(){let{value:e}=this.tasks.details;if(!e?.positions)return;let t=[...new Set(e.positions.map(e=>e.name))];if(t.length!==0)return a`
      <div class="info-item">
        <div
          class="info-item_heading"
          title="Unique list of generic task positions the person is allocated to"
        >
          Task positions
        </div>
        <div class="person-card-projects__projects">
          ${t.map(e=>a`<div class="person-card-projects__project">${e}</div>`)}
        </div>
      </div>
    `}render(){return this.tasks.details.status===b.PENDING?a`<fwc-skeleton></fwc-skeleton>`:this.tasks.details.status===b.ERROR?a``:a`<div id="root">${this.renderManager()} ${this.renderProjects()} ${this.renderPositions()}</div>`}};k([o({type:String})],j.prototype,`azureId`,void 0);function Re(){x(),typeof customElements<`u`&&!customElements.get(`fwc-person-card-manager`)&&customElements.define(Ie,A),typeof customElements<`u`&&!customElements.get(`fwc-person-card-additional-info`)&&customElements.define(Le,j)}var M=i`
  :host {
    font-family: ${s(S.typography.paragraph.body_short.getVariable(`fontFamily`))};
    font-size: calc(
      ${s(S.typography.paragraph.body_short.getVariable(`fontSize`))} * var(--content-resize, 1)
    );
    color: ${s(S.typography.paragraph.body_short.getVariable(`color`))};
    line-height: ${s(S.typography.paragraph.body_short.getVariable(`lineHeight`))};
  }
  :host([size='x-small']) {
    --content-resize: 0.6;
  }
  :host([size='small']) {
    --content-resize: 0.8;
  }
  :host([size='medium']) {
    --content-resize: 1;
  }
  :host([size='large']) {
    --content-resize: 1.2;
  }
  a {
    color: ${s(S.colors.interactive.primary__resting.getVariable(`color`))};
  }
  a:hover {
    color: ${s(S.colors.interactive.primary__hover.getVariable(`color`))};
  }
  .fwc-person-avatar-badge {
    z-index: 10;
    border: 1px solid #fff;
    border-radius: 50%;
  }
  .fwc-person-type__employee {
    --fwc-avatar-color: #bebebe;
    --fwc-avatar-ink-color: #fff;
  }
  .fwc-person-type__consultant {
    --fwc-avatar-color: #eb0037;
    --fwc-avatar-ink-color: #fff;
  }
  .fwc-person-type__external {
    --fwc-avatar-color: #ff92a8;
    --fwc-avatar-ink-color: #fff;
  }
  .fwc-person-type__external-hire {
    --fwc-avatar-color: #000;
    --fwc-avatar-ink-color: #fff;
  }
`,ze=(e=`#eb0037`)=>{let t=`
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <style>
        text {
          font-family: "Equinor", system-ui, sans-serif;
          font-size: 36px;
          font-weight: 700;
        }
      </style>
      <circle cx="32" cy="32" r="32" fill="${e}"/>
      <circle cx="32" cy="32" r="29" fill="#fff"/>
      <text x="32" y="33" fill="${e}" text-anchor="middle" dominant-baseline="central">!</text>
    </svg>
  `;return`data:image/svg+xml;base64,${btoa(t)}`},N=(e=`?`,t=`#007079`)=>{let n=e.trim().split(/\s+/).filter(Boolean),r=n[0],i=n[n.length-1],a=`
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <circle cx="32" cy="32" r="32" fill="${t}"/>
      <circle cx="32" cy="32" r="28" fill="#ffffff"/>
      <circle cx="32" cy="32" r="26" fill="${t}" fill-opacity="0.16"/>
      <text x="32" y="33" fill="#243746" font-family="Equinor, system-ui, sans-serif" font-size="22" font-weight="600" text-anchor="middle" dominant-baseline="central">${(n.length>=2&&r&&i?`${r[0]??``}${i[0]??``}`.toUpperCase():e.slice(0,2).toUpperCase()||`?`).replace(/[<>&"']/g,``)}</text>
    </svg>
  `;return`data:image/svg+xml;base64,${btoa(a)}`},Be=e=>({azureId:e.azureUniqueId,name:e.name,jobTitle:e.person?.jobTitle||e.accountLabel,department:e.person?.department,managerAzureUniqueId:e.person?.managerAzureUniqueId,upn:e.person?.upn,mail:e.person?.mail,mobilePhone:e.person?.mobilePhone,accountType:e.application?e.accountType:e.person?.accountType,accountLabel:e.accountLabel,isExpired:e.isExpired,avatarUrl:e.avatarUrl,avatarColor:e.avatarColor,applicationId:e.application?.applicationId,applicationName:e.application?.applicationName,servicePrincipalType:e.application?.servicePrincipalType,employeeNumber:e.person?.employeeNumber}),P=e=>{if(e.success&&e.account)return Be(e.account);let t=e.errorMessage??`Unknown error`;return e.statusCode===404?t=`Person does not exist in Entra ID`:e.statusCode===400&&(t=`Not a valid guid`),{azureId:e.identifier,name:t,jobTitle:e.identifier,accountLabel:e.identifier,isExpired:!1,avatarUrl:ze(),avatarColor:`#ff92a8`}},F=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ve=`fwc-person-card`,He=i`
  :host .person-card__section {
    min-width: 250px;
  }
  :host .person-card__content {
    font-size: 1rem;
    --fwc-avatar-size: 2.5em;
  }
  :host([size='small']) .person-card__section {
    min-width: 200px;
  }
  :host([size='small']) .person-card__content {
    font-size: 0.85rem;
    --fwc-avatar-size: 2rem;
  }
  :host([size='large']) .person-card__content {
    font-size: 1.25rem;
  }
`,Ue=i`
  :host {
    display: inline-flex;
    text-align: left;
    --x-small-size-space: calc(
      ${s(S.spacing.comfortable.x_small.getVariable(`padding`))} * var(--content-resize, 1)
    );
    --small-size-space: calc(
      ${s(S.spacing.comfortable.small.getVariable(`padding`))} * var(--content-resize, 1)
    );
    --medium-size-space: calc(
      ${s(S.spacing.comfortable.medium.getVariable(`padding`))} * var(--content-resize, 1)
    );
  }

  .person-card__section {
    display: flex;
    flex-direction: column;
    border: 1px solid;
    border-color: ${s(S.colors.ui.background__medium.getVariable(`color`))};
    border-radius: ${s(S.spacing.comfortable.small.getVariable(`padding`))};
    min-width: 200px;
    background-color: ${s(S.colors.ui.background__default.getVariable(`color`))};
  }
  .person-card__section.shadow {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.25);
  }

  .person-card__heading {
    display: flex;
    align-items: center;
    column-gap: var(--small-size-space);
    padding: var(--small-size-space);
    padding-bottom: calc(var(--small-size-space) * 0.5);
  }
  .person-card__iconbar {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: var(--medium-size-space);
    padding: calc(var(--small-size-space) * 0.5) var(--small-size-space);
    border-bottom: 1px solid;
    border-color: ${s(S.colors.ui.background__medium.getVariable(`color`))};
    font-size: calc(${s(S.typography.paragraph.meta.getVariable(`fontSize`))} * var(--content-resize, 1));
  }
  .person-card__iconbar a {
    color: ${s(S.colors.interactive.primary__hover.getVariable(`color`))};
    text-decoration: none;
    display: inline-flex;
    align-items: center;
  }
  .person-card__iconbar a:hover {
    color: ${s(S.colors.interactive.primary__resting.getVariable(`color`))};
  }
  .person-card__iconbar a.disabled {
    pointer-events: none;
    opacity: 0.5;
  }
  .person-card__content {
    overflow-y: scroll;
    display: flex;
    flex-direction: column;
  }
  .person-card__header {
    flex: 1;
    overflow: hidden;
  }
  .person-card__name {
    display: -webkit-box;
    font-weight: ${s(S.typography.paragraph.body_short_bold.getVariable(`fontWeight`))};
    font-size: calc(0.9em * var(--content-resize, 1));
  }
  .person-card__department,
  .person-card__expired,
  .person-card__jobtitle {
    font-size: calc(0.66rem * var(--content-resize, 1));
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    line-height: 1.2;
  }
  .person-card__expired {
    color: ${s(S.colors.interactive.danger__text.getVariable(`color`))};
  }
  .info-item {
    display: flex;
    flex-flow: column;
    margin: 0 var(--medium-size-space);
    padding: var(--small-size-space) 0;
    border-top: 1px solid;
    border-color: ${s(S.colors.ui.background__medium.getVariable(`color`))};
  }
  .info-item:first-child {
    border-top: none;
  }
  .info-item_heading {
    font-size: calc(${s(S.typography.input.label.getVariable(`fontSize`))} * var(--content-resize, 1));
    font-weight: ${s(S.typography.input.label.getVariable(`fontWeight`))};
  }
  .info-item_items {
    display: flex;
    flex-direction: column;
    gap: 0.2em;
    margin-top: var(--small-size-space);
  }

  .person-card-info__link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    column-gap: calc(var(--small-size-space) * 0.5);
    font-size: calc(0.66rem * var(--content-resize, 1));
  }
  .person-card-info__link:hover {
    background-color: ${s(S.colors.ui.background__light.getVariable(`color`))};
  }
  .person-card-info__icon {
    font-size: calc(
      ${s(S.typography.input.helper.getVariable(`fontSize`))} * 0.9 * var(--content-resize, 1)
    );
  }
  .person-card-info__text {
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin: 0;
  }
  .person-card-info__show_more {
    font-size: calc(${s(S.typography.input.helper.getVariable(`fontSize`))} * var(--content-resize, 1));
  }
  .person-card-projects__projects {
    display: flex;
    flex-wrap: wrap;
    gap: var(--small-size-space);
  }
  .person-card-projects__project {
    font-size: calc(${s(S.typography.input.helper.getVariable(`fontSize`))} * var(--content-resize, 1));
    padding: 2px 6px;
    border: 1px solid;
    border-color: ${s(S.colors.ui.background__medium.getVariable(`color`))};
    border-radius: 4px;
  }
  .copyable-text {
    position: relative;
  }
  .copyable-text .copyable-text__text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    margin: 0;
    width: 100%;
  }
  .copyable-text .copyable-text__actions {
    display: none;
    position: absolute;
    right: 0;
    top: -0.1em;
    z-index: 1;
  }
  .copyable-text:hover .copyable-text__actions {
    display: flex;
  }
  .copyable-text .copyable-text__button {
    border: none;
    outline: none;
    background: ${s(S.colors.ui.background__light.getVariable(`color`))};
    cursor: pointer;
    font-size: 0.55rem;
    padding: 0.5em;
    border-radius: 100%;
  }
  .copyable-text .copyable-text__button fwc-icon {
    position: relative;
    top: 0.2em;
  }
  .copyable-text .copyable-text__button:hover,
  .copyable-text .copyable-text__button:focus {
    background: ${s(S.colors.ui.background__medium.getVariable(`color`))};
  }
`,I=class extends D{constructor(){super(...arguments),this.shadow=!0,this.size=`medium`,this.maxWidth=250,this.contentHeight=150,this.showExtraContactInfo=!1,this.copyToClipboard=e=>{e&&typeof navigator<`u`&&navigator.clipboard&&navigator.clipboard.writeText(e)}}static{this.styles=[M,He,Ue]}createApplicationEntraLink(e){return`https://portal.azure.com/#view/Microsoft_AAD_RegisteredApps/ApplicationMenuBlade/~/Overview/appId/${e}`}createManagedIdentityEntraLink(e,t){return[`https://portal.azure.com/#view/Microsoft_AAD_IAM/ManagedAppMenuBlade/~/Overview`,`objectId/${e}`,`appId/${t}`].join(`/`)}renderIconBar(e){let t=e=>{let{title:t,href:n,icon:r,hasValue:i,blank:o}=e,s=r===`delveIcon`?a`<fwc-icon>${Fe}</fwc-icon>`:a`<fwc-icon icon=${r}></fwc-icon>`;return i?a`
        <a title=${t} href=${n} target=${o?`_blank`:`_self`}>${s}</a>
      `:a`
          <a
            title=${t}
            href=${n}
            @click=${e=>e.preventDefault()}
            class="disabled"
          >
            ${s}
          </a>
        `};if(e.applicationId){let n=e.servicePrincipalType===`Application`?this.createApplicationEntraLink(e.applicationId):this.createManagedIdentityEntraLink(e.azureId,e.applicationId);return a`
        <slot name="icon-bar">
          ${t({title:`Open application in azure portal`,href:n,icon:`home`,hasValue:!!e.applicationId,blank:!0})}
        </slot>
      `}return a`
      <slot name="icon-bar">
        ${t({title:`Open profile`,href:`/apps/people-search/person?user=${e.azureId}`,icon:`home`,hasValue:!!e.azureId,blank:!0})}
        ${t({title:`Email: ${e.mail??``}`,href:`mailto:${e.mail??``}`,icon:`email`,hasValue:!!e.mail})}
        ${t({title:`Chat in Teams`,href:`https://teams.microsoft.com/l/chat/0/0?users=${e.mail??``}`,icon:`comment_chat`,hasValue:!!e.mail})}
        ${t({title:`Call in Teams`,href:`https://teams.microsoft.com/l/call/0/0?users=${e.mail??``}`,icon:`call`,hasValue:!!e.mail})}
        ${t({title:`Delve`,href:`https://eur.delve.office.com/?v=work&u=${e.azureId}`,icon:`delveIcon`,hasValue:!!e.azureId})}
      </slot>
    `}renderCopyToClipboardIcon(e,t){return a`
      <button
        class="copyable-text__button"
        @click=${()=>this.copyToClipboard(e)}
        title=${t}
      >
        <fwc-icon icon="copy"></fwc-icon>
      </button>
    `}renderCopyableContact(e,t,n,r){return a`
      <div class="person-card-info__link copyable-text" title=${r}>
        ${n===`entraIcon`?a`<fwc-icon class="person-card-info__icon">${O}</fwc-icon>`:a`<fwc-icon class="person-card-info__icon" icon=${n}></fwc-icon>`}
        ${t?a`
                <a class="person-card-info__text" href=${t}>${e}</a>
                <div class="copyable-text__actions">
                  ${this.renderCopyToClipboardIcon(e,`Copy to clipboard`)}
                </div>
              `:a`
                <p class="person-card-info__text">${e}</p>
                <div class="copyable-text__actions">
                  ${this.renderCopyToClipboardIcon(e,`Copy to clipboard`)}
                </div>
              `}
      </div>
    `}renderMobile(e){return e?this.renderCopyableContact(e,`callto:${e}`,`phone`,`Mobile Phone Number`):a``}renderEmail(e){return e.mail?this.renderCopyableContact(e.mail,`mailto:${e.mail}`,`email`,`Email address`):e.applicationId?a``:this.renderCopyableContact(`No user email`,``,`email`,`The user does not have an email address`)}renderAzureId(e){let t=e.applicationId?`This is the unique ID of the service principal object associated with this application.`:`Azure ID`,n=e.applicationId?e.servicePrincipalType===`Application`?this.createApplicationEntraLink(e.applicationId):this.createManagedIdentityEntraLink(e.azureId,e.applicationId):`/apps/people-search/person?user=${e.azureId}`;return a`
      <div class="person-card-info__link copyable-text" title=${t}>
        <fwc-icon class="person-card-info__icon">${O}</fwc-icon>
        <p class="person-card-info__text">${e.azureId}</p>
        <div class="copyable-text__actions">
          ${this.renderCopyToClipboardIcon(e.azureId,`Copy to clipboard`)}
          <button
            class="copyable-text__button"
            @click=${e=>{e.preventDefault(),window.open(n,`_blank`)}}
            title="Open in ${e.applicationId?`Azure Portal`:`People Search`}"
          >
            <fwc-icon icon="external_link"></fwc-icon>
          </button>
        </div>
      </div>
    `}renderApplicationId(e){if(!e.applicationId)return a``;let t=e.servicePrincipalType===`Application`?this.createApplicationEntraLink(e.applicationId):this.createManagedIdentityEntraLink(e.azureId,e.applicationId);return a`
      <div class="person-card-info__link copyable-text" title="Application ID">
        <fwc-icon class="person-card-info__icon" icon="apps"></fwc-icon>
        <p class="person-card-info__text">${e.applicationId}</p>
        <div class="copyable-text__actions">
          ${this.renderCopyToClipboardIcon(e.applicationId,`Copy to clipboard`)}
          <button
            class="copyable-text__button"
            @click=${e=>{e.preventDefault(),window.open(t,`_blank`)}}
            title="Open in Azure Portal"
          >
            <fwc-icon icon="external_link"></fwc-icon>
          </button>
        </div>
      </div>
    `}renderUpn(e){return e?this.renderCopyableContact(e,``,`person`,`User Principal Name - Username that looks like an email (but might not receive emails).`):a``}renderEmployeeNumber(e){return e?this.renderCopyableContact(e,``,`assignment_user`,`Employee Number`):a``}renderContact(e){let{mobilePhone:t,upn:n,employeeNumber:r}=e;return a`
      <div class="info-item">
        <div class="info-item_heading">Contact</div>
        <div class="info-item_items">
          ${this.renderMobile(t)} ${this.renderEmail(e)}
          ${e.applicationId||this.showExtraContactInfo?a`
                  ${this.renderAzureId(e)} ${this.renderApplicationId(e)}
                  ${this.renderUpn(n)} ${this.renderEmployeeNumber(r)}
                `:a``}
          ${e.applicationId?a``:a`
                  <a
                    class="person-card-info__show_more"
                    href="#"
                    @click=${e=>{e.preventDefault(),this.showExtraContactInfo=!this.showExtraContactInfo}}
                  >
                    Show ${this.showExtraContactInfo?`less`:`more`}
                  </a>
                `}
        </div>
      </div>
    `}renderPersonName(e){let t=e.name||e.applicationName||`No name available`;return a`
      <header title="Person name" class="person-card__name copyable-text">
        <p class="copyable-text__text">${t}</p>
        <div class="copyable-text__actions">
          ${this.renderCopyToClipboardIcon(t,`Copy name`)}
        </div>
      </header>
    `}renderPersonDepartments(e){return e.isExpired?a`<div class="person-card__expired">Account Expired</div>`:a`
      ${e.department?a`<div class="person-card__department" title="Department">${e.department}</div>`:null}
      ${e.accountLabel?a`<div class="person-card__jobtitle" title="Job Title">${e.accountLabel}</div>`:e.jobTitle?a`<div class="person-card__jobtitle" title="Job Title">${e.jobTitle}</div>`:null}
      ${e.applicationId?a`<div class="person-card__jobtitle" title="Account type">${e.accountType}</div>`:null}
    `}renderPending(){return a`
      <div class="person-card__heading">
        <fwc-skeleton-wrapper direction="horizontal">
          <fwc-skeleton size=${this.size} variant="circle" icon="image"></fwc-skeleton>
          <fwc-skeleton-wrapper direction="vertical">
            <fwc-skeleton size="small" variant="text"></fwc-skeleton>
            <fwc-skeleton size="small" variant="text"></fwc-skeleton>
          </fwc-skeleton-wrapper>
        </fwc-skeleton-wrapper>
      </div>
      <div class="person-card__content">
        <div class="info-item_heading">
          <fwc-skeleton-wrapper direction="vertical">
            <fwc-skeleton size="small" variant="text"></fwc-skeleton>
            <fwc-skeleton size="small" variant="text"></fwc-skeleton>
            <fwc-skeleton size="small" variant="text"></fwc-skeleton>
            <fwc-skeleton size="small" variant="text"></fwc-skeleton>
          </fwc-skeleton-wrapper>
        </div>
      </div>
    `}render(){if(!this.tasks)return this.renderPending();let e=this.size===`small`?`x-small`:this.size===`large`?`medium`:`small`;return a`
      <div id="root">
        ${this.tasks.resolve.render({complete:t=>{let n=t[0],r=n?P(n):this.dataSource;return r?a`
              <div
                class="person-card__section ${this.shadow?`shadow`:``}"
                style="max-width:${this.maxWidth}px; max-height:${this.maxWidth}px"
              >
                <div class="person-card__heading">
                  <div class="fwc-person-avatar">
                    <slot name="avatar">
                      <fwc-person-avatar
                        size=${e}
                        .dataSource=${r}
                        trigger="none"
                      ></fwc-person-avatar>
                    </slot>
                  </div>
                  <div class="person-card__header">
                    ${this.renderPersonName(r)} ${this.renderPersonDepartments(r)}
                  </div>
                </div>
                <div class="person-card__iconbar">${this.renderIconBar(r)}</div>
                <div class="person-card__content">
                  ${this.renderContact(r)}
                  ${!r.applicationId&&r.azureId?a`
                          <fwc-person-card-additional-info
                            azureid=${r.azureId}
                          ></fwc-person-card-additional-info>
                        `:null}
                </div>
              </div>
            `:this.renderPending()},pending:()=>a`${this.renderPending()}`,error:()=>a`${this.renderPending()}`})}
      </div>
    `}};F([o({type:Boolean})],I.prototype,`shadow`,void 0),F([o({type:String,reflect:!0})],I.prototype,`size`,void 0),F([o({type:Number,reflect:!0})],I.prototype,`maxWidth`,void 0),F([o({type:Number,reflect:!0})],I.prototype,`contentHeight`,void 0),F([n()],I.prototype,`showExtraContactInfo`,void 0);function We(){u(),me(),x(),_e(),Re(),typeof customElements<`u`&&!customElements.get(`fwc-person-card`)&&customElements.define(Ve,I)}var L=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ge=`fwc-person-avatar`,Ke=e=>{for(let t of R.openedPersonAvatars)t&&t!==e.target&&R.hideFloating(t)},qe=i`
  :host {
    --fwc-avatar-size: 3.5rem;
    --fusion-avatar-size: var(--fwc-avatar-size);
    display: inline-flex;
  }
  :host([size='x-small']) {
    --fwc-avatar-size: 1.25rem;
  }
  :host([size='small']) {
    --fwc-avatar-size: 1.9rem;
  }
  :host([size='large']) {
    --fwc-avatar-size: 5rem;
  }

  #root {
    position: relative;
    display: inline-flex;
  }
  #root.disabled {
    opacity: 0.5;
  }

  #avatar-element-container {
    position: relative;
    width: var(--fwc-avatar-size);
    height: var(--fwc-avatar-size);
  }
  #avatar-element-container img {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    display: block;
  }

  #floating {
    position: absolute;
    width: max-content;
    top: 0;
    left: 0;
    z-index: 10000;
  }

  #avatar-badge {
    color: #ffffff;
    position: absolute;
    right: -0.25em;
    bottom: 0;
    font-size: calc(var(--fwc-avatar-size) / 5);
    border-radius: 100%;
    padding: 0.1em;
    display: flex;
    justify-content: center;
  }
`,R=class e extends D{constructor(){super(...arguments),this.trigger=`hover`,this.isFloatingOpen=!1,this.cleanup=()=>{}}static{this.styles=[qe]}static get observedAttributes(){return[...super.observedAttributes,`picture-src`,`show-letter`]}attributeChangedCallback(e,t,n){e===`picture-src`?this.pictureSrc=n??void 0:e===`show-letter`&&(this.showLetter=n!==null),super.attributeChangedCallback(e,t,n)}static{this.openedPersonAvatars=[]}handleFloatingUi(){let e=this.root,t=this.floating;return!e||!t?()=>{}:g(e,t,()=>{v(e,t,{placement:`bottom-start`,middleware:[te(5),re({allowedPlacements:[`bottom-start`,`top-start`]}),_({padding:5})]}).then(({x:e,y:n})=>{Object.assign(t.style,{left:`${e}px`,top:`${n}px`})})})}renderBadge(e){if(e.applicationId||e.accountType===`Admin`){let t=e.applicationId?`apps`:`star_filled`;return a`
        <div
          slot="badge"
          id="avatar-badge"
          style="background-color: ${e.avatarColor??`#007079`};"
        >
          <fwc-icon icon=${t}></fwc-icon>
        </div>
      `}return a``}renderImage(e){let t=this.pictureSrc||e.avatarUrl||N(e.name,e.avatarColor);return a`<img src=${t} alt=${e.name??``} />`}renderAvatarElement(e,t=!0){return t?a`
      <div
        id="avatar-element-container"
        @click=${this.handleOnClick}
        @mouseover=${this.handleMouseOver}
        @mouseout=${this.handleMouseOut}
      >
        ${this.renderImage(e)} ${this.renderBadge(e)}
      </div>
    `:a`
        <div id="avatar-element-container" @click=${this.handleOnClick}>
          ${this.renderImage(e)} ${this.renderBadge(e)}
        </div>
      `}render(){if(!this.tasks)return this.renderImagePlaceholder();let e=ce({disabled:this.disabled??!1});return a`
      <div id="root" class=${e}>
        ${this.tasks.resolve.render({complete:e=>{let t=e[0],n=t?P(t):this.dataSource;return n?a`
              ${this.renderAvatarElement(n)}
              <div
                id="floating"
                @mouseover=${this.handleFloatingMouseOver}
                @mouseout=${this.handleFloatingMouseOut}
              >
                <slot name="floating">
                  ${Me(this.isFloatingOpen,()=>a`
                      <fwc-person-card
                        @click=${e=>e.stopPropagation()}
                        .dataSource=${n}
                      >
                        <div slot="avatar">${this.renderAvatarElement(n,!1)}</div>
                      </fwc-person-card>
                    `)}
                </slot>
              </div>
            `:this.renderImagePlaceholder(!0)},pending:()=>a`${this.renderImagePlaceholder(!0)}`,error:()=>a`${this.renderImagePlaceholder(!1)}`})}
      </div>
    `}renderImagePlaceholder(e){return a`
      <fwc-skeleton
        size=${this.size??`medium`}
        variant="circle"
        icon="image"
        ?inactive=${e}
      ></fwc-skeleton>
    `}getToolbarPlaceholderIconSize(e){return e===`small`?`x-small`:`small`}static hideFloating(t){window.removeEventListener(`click`,Ke),t.isFloatingOpen=!1,t.cleanup(),t.cleanup=()=>{};let n=e.openedPersonAvatars.indexOf(t);n!==-1&&e.openedPersonAvatars.splice(n,1)}static hideAllFloating(){for(let t of[...e.openedPersonAvatars])e.hideFloating(t)}showFloating(){e.openedPersonAvatars.push(this),window.addEventListener(`click`,Ke),this.isFloatingOpen=!0,this.cleanup=this.handleFloatingUi()}handleOnClick(t){this.trigger===`click`&&!this.disabled&&(e.hideAllFloating(),t.target&&t.target.getRootNode()instanceof ShadowRoot&&t.target.getRootNode().host===this&&t.stopPropagation(),this.showFloating())}clearHideFloatingTask(){this.hideFloatingTask&&clearTimeout(this.hideFloatingTask),this.hideFloatingTask=void 0}invokeHideFloatingTask(){this.hideFloatingTask=setTimeout(()=>{e.hideAllFloating(),this.clearHideFloatingTask()},500)}clearShowFloatingTask(){this.showFloatingTask&&clearTimeout(this.showFloatingTask),this.showFloatingTask=void 0}invokeShowFloatingTask(){this.showFloatingTask=setTimeout(()=>{this.showFloating(),this.clearShowFloatingTask()},500)}handleMouseOver(t){this.clearHideFloatingTask(),this.trigger===`hover`&&!this.isFloatingOpen&&!this.disabled&&(e.hideAllFloating(),this.invokeShowFloatingTask())}handleMouseOut(e){this.showFloatingTask?this.clearShowFloatingTask():this.trigger===`hover`&&this.isFloatingOpen&&!this.disabled&&this.invokeHideFloatingTask()}handleFloatingMouseOver(){this.trigger===`hover`&&this.isFloatingOpen&&!this.disabled&&this.clearHideFloatingTask()}handleFloatingMouseOut(){this.trigger===`hover`&&this.isFloatingOpen&&!this.disabled&&this.invokeHideFloatingTask()}};L([o({type:String,reflect:!0})],R.prototype,`size`,void 0),L([o({type:String,reflect:!0})],R.prototype,`pictureSrc`,void 0),L([o({type:Boolean,reflect:!0})],R.prototype,`clickable`,void 0),L([o({type:String,attribute:`trigger`,reflect:!0})],R.prototype,`trigger`,void 0),L([o({type:Boolean})],R.prototype,`disabled`,void 0),L([o({type:Boolean})],R.prototype,`showLetter`,void 0),L([n()],R.prototype,`isFloatingOpen`,void 0),L([p(`#floating`)],R.prototype,`floating`,void 0),L([p(`#root`)],R.prototype,`root`,void 0);function z(){u(),x(),We(),typeof customElements<`u`&&!customElements.get(`fwc-person-avatar`)&&customElements.define(Ge,R)}var Je=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ye=`fwc-person-provider`,Xe=`fusion-person-resolver-connect`,Ze={[Se.eventName]:`getDetails`,[xe.eventName]:`getInfo`,[be.eventName]:`getPhoto`,[Ce.eventName]:`search`,[we.eventName]:`suggest`,[Te.eventName]:`resolve`},Qe=(e,t)=>({azureUniqueId:e.azureId,name:e.name,accountType:e.applicationId?`SystemAccount`:`Person`,accountLabel:e.accountLabel??e.jobTitle??`Employee`,person:{accountType:e.accountType??`Employee`,jobTitle:e.jobTitle,department:e.department,employeeNumber:e.employeeNumber,managerAzureUniqueId:e.managerAzureUniqueId,mail:e.mail,upn:e.upn,mobilePhone:e.mobilePhone},application:e.applicationId?{applicationId:e.applicationId,applicationName:e.applicationName,servicePrincipalType:e.servicePrincipalType}:void 0,avatarColor:e.avatarColor??`#007079`,avatarUrl:t??e.avatarUrl??N(e.name,e.avatarColor),isExpired:!!e.isExpired}),$e=async(e,t,n)=>Promise.all(t.map(async t=>{try{let r=t.includes(`@`)?{upn:t,signal:n}:{azureId:t,signal:n},i=e.getDetails?await e.getDetails(r):e.getInfo?await e.getInfo(r):void 0;return i?{success:!0,statusCode:200,errorMessage:null,identifier:t,account:Qe(i,i.avatarUrl||(e.getPhoto?await e.getPhoto(r):void 0))}:{success:!1,statusCode:404,errorMessage:`Person not found`,identifier:t,account:null}}catch(e){return{success:!1,statusCode:404,errorMessage:e instanceof Error?e.message:`Not found`,identifier:t,account:null}}})),et=class{#e;#t;#n;constructor(e,t){this.#e=e,this.#e.addController(this),this.#n={...Ze,...t?.events}}hostConnected(){this.#t=new AbortController;let{signal:e}=this.#t;for(let[t,n]of Object.entries(this.#n))this.#e.addEventListener(t,e=>{let t=this.#e.resolver;if(!t)return;let r=e,i=t[n];if(i)r.detail.result=i(r.detail),r.stopPropagation();else if(n===`resolve`&&(t.getDetails||t.getInfo)){let e=r.detail;r.detail.result=$e(t,e.resolveIds??[],e.signal),r.stopPropagation()}else if(n===`suggest`&&t.search){let e=r.detail;r.detail.result=Promise.resolve(t.search({search:e.search??``,signal:e.signal})).then(e=>({totalCount:e.length,count:e.length,value:e.map(e=>Qe(e))})),r.stopPropagation()}},{capture:!1,passive:!0,signal:e})}hostDisconnected(){this.#t?.abort()}},B=class extends l{constructor(){super(),this.resolver=void 0,this.handleConnect=e=>{this.resolver&&(e.stopPropagation(),e.detail.callback(this.resolver))},new et(this),this.addEventListener(Xe,this.handleConnect)}createRenderRoot(){return this}render(){this.style.display=`contents`}};Je([o({attribute:!1})],B.prototype,`resolver`,void 0);function tt(){typeof customElements<`u`&&!customElements.get(`fwc-person-provider`)&&customElements.define(Ye,B)}var V=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},nt=`fwc-person-table-cell`,rt=i`
  :host([size='small']) {
    --fwc-avatar-size: 2rem;
    --text-resize: 0.9;
  }
  :host {
    --fwc-avatar-size: 2.5rem;
    --fwc-person-table-cell-background: initial;
    --text-resize: 1;
  }
  :host([size='large']) {
    --fwc-avatar-size: 3rem;
    --text-resize: 1.1;
  }
  .person-cell__item {
    display: flex;
    justify-content: space-between;
    column-gap: ${s(S.spacing.comfortable.medium.getVariable(`padding`))};
    background-color: var(--fwc-person-table-cell-background);
    border-radius: ${s(S.spacing.comfortable.small.getVariable(`padding`))};
    transition: box-shadow 0.2s ease;
  }
  .person-cell__about {
    display: flex;
    column-gap: ${s(S.spacing.comfortable.small.getVariable(`padding`))};
    align-items: center;
  }
  .person-cell__content {
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .person-cell__content-gap {
    row-gap: ${s(S.spacing.comfortable.x_small.getVariable(`padding`))};
  }
  .person-cell__heading {
    font-size: calc(${s(S.typography.heading.h6.getVariable(`fontSize`))} * var(--text-resize, 1));
    line-height: calc(${s(S.typography.heading.h6.getVariable(`lineHeight`))} * var(--text-resize, 1));
  }
  .person-cell__sub-heading {
    font-size: calc(${s(S.typography.paragraph.caption.getVariable(`fontSize`))} * var(--text-resize, 1));
    line-height: calc(
      ${s(S.typography.paragraph.caption.getVariable(`lineHeight`))} * var(--text-resize, 1)
    );
  }
  .person-cell__sub-heading-expired {
    color: ${s(S.colors.interactive.danger__text.getVariable(`color`))};
  }
`,H=class extends D{constructor(){super(...arguments),this.heading=e=>e.applicationName??e.name,this.size=`medium`,this.showAvatar=!1}static{this.styles=[rt,M]}static get observedAttributes(){return[...super.observedAttributes,`show-avatar`]}attributeChangedCallback(e,t,n){e===`show-avatar`&&(this.showAvatar=n!==null&&n.toLowerCase()!==`false`),super.attributeChangedCallback(e,t,n)}renderHeading(e){let t=this.heading(e)??e.name??e.applicationName??e.azureId;return t?a`<div class="person-cell__heading">${f(t)}</div>`:a``}renderSubHeading(e){let t=this.subHeading?this.subHeading(e):void 0;return e.isExpired?a`<div class="person-cell__sub-heading person-cell__sub-heading-expired">Account expired</div>`:a`${t?a`<div class="person-cell__sub-heading">${f(t)}</div>`:null}`}render(){if(!this.tasks)return this.renderPending(!1);let e=this.size===`small`?`x-small`:this.size===`large`?`medium`:`small`;return a`
      <div class="person-cell__item">
        ${this.tasks.resolve.render({complete:t=>{let n=t[0],r=n?P(n):this.dataSource;return r?a`
              <div class="person-cell__about">
                ${this.showAvatar?a`<fwc-person-avatar
                        .dataSource=${r}
                        size=${e}
                        trigger="disabled"
                      ></fwc-person-avatar>`:null}
                <div class="person-cell__content">
                  ${this.renderHeading(r)} ${this.renderSubHeading(r)}
                </div>
              </div>
            `:this.renderPending(!1)},pending:()=>this.renderPending(!1),error:()=>this.renderPending(!0)})}
      </div>
    `}renderPending(e){let t=this.size===`small`?`x-small`:this.size===`large`?`medium`:`small`;return a`
      <div class="person-cell__about">
        ${this.showAvatar?a`<fwc-skeleton
                size=${t}
                variant="circle"
                icon="image"
                ?inactive=${e}
              ></fwc-skeleton>`:null}
        <div class="person-cell__content person-cell__content-gap">
          <fwc-skeleton size="x-small" variant="text" ?inactive=${e}></fwc-skeleton>
          ${this.subHeading?a`<fwc-skeleton size="x-small" variant="text" ?inactive=${e}></fwc-skeleton>`:null}
        </div>
      </div>
    `}};V([o({attribute:!1})],H.prototype,`heading`,void 0),V([o({attribute:!1})],H.prototype,`subHeading`,void 0),V([o({type:String,reflect:!0})],H.prototype,`size`,void 0),V([o({type:Boolean,reflect:!0,converter:{fromAttribute:e=>e!==null&&e.toLowerCase()!==`false`,toAttribute:e=>e?``:null}})],H.prototype,`showAvatar`,void 0);function it(){x(),z(),typeof customElements<`u`&&!customElements.get(`fwc-person-table-cell`)&&customElements.define(nt,H)}var at=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},ot=`fwc-person-list-item`,st=i`
  :host {
    --fwc-avatar-size: 2.5rem;
    --fwc-person-list-item-background: initial;
  }
  :host([size='small']) {
    --fwc-avatar-size: 2rem;
  }
  :host([size='large']) {
    --fwc-avatar-size: 3.5rem;
  }
  .person-list__avatar {
    display: flex;
  }
  .person-list__item {
    display: flex;
    justify-content: space-between;
    column-gap: ${s(S.spacing.comfortable.medium.getVariable(`padding`))};
    background-color: var(--fwc-person-list-item-background);
    border: 1px solid;
    border-color: ${s(S.colors.ui.background__medium.getVariable(`color`))};
    padding: calc(
        ${s(S.spacing.comfortable.medium_small.getVariable(`padding`))} * var(--content-resize, 1)
      )
      calc(${s(S.spacing.comfortable.medium.getVariable(`padding`))} * var(--content-resize, 1));
    border-radius: ${s(S.spacing.comfortable.small.getVariable(`padding`))};
    transition: box-shadow 0.2s ease;
  }
  .person-list__item.person-list__item-clickable:hover {
    box-shadow: ${s(S.elevation.raised.getVariable(`shadow`))};
    background-color: ${s(S.colors.ui.background__light.getVariable(`color`))};
  }
  .person-list__item-clickable {
    cursor: pointer;
  }
  .person-list__about {
    display: flex;
    align-items: center;
    column-gap: ${s(S.spacing.comfortable.medium.getVariable(`padding`))};
  }
  .person-list__content {
    display: flex;
    flex-direction: column;
  }
  .person-list__heading {
    font-size: calc(${s(S.typography.heading.h6.getVariable(`fontSize`))} * var(--content-resize, 1));
    line-height: calc(${s(S.typography.heading.h6.getVariable(`lineHeight`))} * var(--content-resize, 1));
  }
  .person-list__sub-heading {
    font-size: calc(
      ${s(S.typography.paragraph.caption.getVariable(`fontSize`))} * var(--content-resize, 1)
    );
  }
  .person-list__sub-heading-expired {
    color: ${s(S.colors.interactive.danger__text.getVariable(`color`))};
  }
  .person-list__toolbar {
    display: flex;
    align-items: center;
    gap: ${s(S.spacing.comfortable.x_small.getVariable(`padding`))};
  }
`,U=class extends D{constructor(){super(...arguments),this.size=`medium`,this.clickable=!1}static{this.styles=[st,M]}renderTitle(e){return a`${e.name?a`<header class="person-list__heading">${e.name}</header>`:null}`}renderDepartment(e){return e.isExpired?a`<div class="person-list__sub-heading person-list__sub-heading-expired">Account expired</div>`:a`
      <div class="person-list__sub-heading">
        ${e.department??e.applicationId??e.azureId??a`&nbsp;`}
      </div>
    `}render(){return this.tasks?a`
      <div class="person-list__item ${this.clickable?`person-list__item-clickable`:``}">
        ${this.tasks.resolve.render({complete:e=>{let t=e[0],n=t?P(t):this.dataSource;return n?a`
              <div class="person-list__about">
                <div class="person-list__avatar">
                  <fwc-person-avatar .dataSource=${n} size="small"></fwc-person-avatar>
                </div>
                <div class="person-list__content">
                  ${this.renderTitle(n)} ${this.renderDepartment(n)}
                </div>
              </div>
              <slot class="person-list__toolbar"></slot>
            `:this.renderPending()},pending:()=>this.renderPending(),error:()=>a`<fwc-skeleton size="medium" variant="text" inactive></fwc-skeleton>`})}
      </div>
    `:this.renderPending()}renderPending(){let e=this.size===`small`?`x-small`:`small`;return a`
      <div class="person-list__about">
        <div class="person-list__avatar">
          <fwc-skeleton
            class="person-list__avatar"
            size=${e}
            variant="circle"
            icon="image"
          ></fwc-skeleton>
        </div>
        <div class="person-list__content">
          <fwc-skeleton-wrapper direction="vertical">
            <fwc-skeleton size="small" variant="text"></fwc-skeleton>
            <fwc-skeleton size="small" variant="text"></fwc-skeleton>
          </fwc-skeleton-wrapper>
        </div>
      </div>
      <div class="person-list__toolbar">
        <fwc-skeleton size="small" variant="circle"></fwc-skeleton>
      </div>
    `}};at([o({type:String,reflect:!0})],U.prototype,`size`,void 0),at([o({type:Boolean,reflect:!0})],U.prototype,`clickable`,void 0);function ct(){x(),_e(),z(),typeof customElements<`u`&&!customElements.get(`fwc-person-list-item`)&&customElements.define(ot,U)}var lt=e=>oe(e)?e._$litType$.h:e.strings,ut=m(class extends d{constructor(e){super(e),this.et=new WeakMap}render(e){return[e]}update(e,[n]){let r=le(this.it)?lt(this.it):null,i=le(n)?lt(n):null;if(r!==null&&(i===null||r!==i)){let n=ue(e).pop(),i=this.et.get(r);if(i===void 0){let e=document.createDocumentFragment();i=c(t,e),i.setConnected(!1),this.et.set(r,i)}de(i,[n]),se(i,void 0,n)}if(i!==null){if(r===null||r!==i){let t=this.et.get(i);if(t!==void 0){let n=ue(t).pop();ae(e),se(e,void 0,n),de(e,[n])}}this.it=n}else this.it=void 0;return this.render(n)}}),W=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},dt=`fwc-person-select`,ft=class e extends CustomEvent{static{this.eventName=`select`}constructor(t){super(e.eventName,t)}},pt=class{#e;constructor(e){this._isOpen=!1,this.selectedIds=new Set,this.selectedMap=new Map,this._handleGlobalClick=e=>{(e.composedPath?.()??[]).includes(this.#e)||(this.isOpen&&=!1)},this._handleGlobalKeyUp=e=>{e.key===`Escape`?this.#e.textInputElement&&(this.isOpen=!1):e.key===`Tab`&&document.activeElement?.id!==this.#e.id&&(this.isOpen=!1)},this.closeClick=e=>{if(e.type===`keydown`){let t=e;if(t.key!==`Enter`&&t.key!==`Space`&&t.key!==` `)return;this.#e.renderRoot.querySelector(`.trailing`)?.blur()}this.#e.textInputElement?.blur(),this.isOpen&&=!1,this.selectedIds.size?this.clear():this.clearInput(),this.#e.dispatchEvent(new CustomEvent(`dropdownClosed`,{detail:{date:Date.now()},bubbles:!0,composed:!0}))},this.#e=e,this.#e.addController(this),this.handleSelect=this.handleSelect.bind(this),this.handleKeyup=this.handleKeyup.bind(this)}hostConnected(){this.resolveSelectedPerson(),requestAnimationFrame(()=>{this.#e.textInputElement&&this.#e.autofocus&&this.#e.textInputElement.focus()}),document.body.addEventListener(`click`,this._handleGlobalClick)}resolveSelectedPerson(){let{selectedPerson:e}=this.#e,t=e===null?null:typeof e==`object`?e.azureId??e.upn:e;t!==void 0&&(t?t.includes(`@`)?(this.#e.upn=t,this.#e.azureId=void 0):/^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(t)&&(this.#e.azureId=t,this.#e.upn=void 0):this.clear())}async selectPersonInfo(e){await this.#e.updateComplete,this.selectedIds.clear(),this.selectedMap.clear(),this.selectedIds.add(e.azureId),this.selectedMap.set(e.azureId,e),this.#t(e),this.#e.requestUpdate()}hostDisconnected(){this.timer&&clearTimeout(this.timer),document.body.removeEventListener(`click`,this._handleGlobalClick),document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp)}handleSelect(e){e.stopPropagation(),e.explicitOriginalTarget&&e.explicitOriginalTarget.type===`checkbox`||(this.#n(e.detail.index),this.#e.requestUpdate())}#t(e){this.#e.dispatchEvent(new ft({detail:{selected:e},bubbles:!0,composed:!0}))}#n(e){let t=this.#e.listItems[e];if(!t)return;let n=t.dataSource,r=n?.azureId;if(!r)return;let i=n??null;this.#e.multiple?this.selectedIds.has(r)?(this.selectedIds.delete(r),this.selectedMap.delete(r)):(this.selectedIds.add(r),this.selectedMap.set(r,n)):(this.isOpen=!1,this.selectedIds.has(r)?(this.selectedIds.clear(),this.selectedMap.clear(),i=null):(this.selectedIds.clear(),this.selectedMap.clear(),this.selectedIds.add(r),this.selectedMap.set(r,n))),this.#t(i),(i===null||this.#e.selectedPerson===null)&&(this.clearInput(),this.selectedIds.clear(),this.selectedMap.clear())}deSelectPerson(e){return!e?.azureId||!this.selectedIds.has(e.azureId)?!1:(this.clear(),this.#e.requestUpdate(),!0)}clearInput(){this.#e.value=``,this.#e.search=``,this.#e.textInputElement&&(this.#e.textInputElement.value=``),this.#e.azureId=``,this.#e.upn=``}clear(){this.clearInput(),this.selectedIds.size&&(this.selectedIds.clear(),this.selectedMap.clear()),this.#t(null)}set isOpen(e){this._isOpen=e,this._isOpen?(document.body.addEventListener(`keyup`,this._handleGlobalKeyUp),this.#e.textInputElement?.focus()):(document.body.removeEventListener(`keyup`,this._handleGlobalKeyUp),this.#e.textInputElement?.blur()),this.#e.requestUpdate()}get isOpen(){return this._isOpen}handleKeyup(e){let t=e.target;e.key===`ArrowDown`?this._isOpen&&this.#e.listItems.length&&this.#e.listElement?.focusItemAtIndex(0):(this.timer&&clearTimeout(this.timer),this.timer=setTimeout(()=>{let e=(t?.value??``).trim().toLowerCase();this.#e.search=e,this.#e.requestUpdate()},350))}},mt=[he,i`
    fwc-list {
      --fwc-list-side-padding: 0.5rem;
    }
    fwc-list-item {
      --fwc-list-item-vertical-padding: 0;
    }
    fwc-person-list-item {
      --fwc-person-list-item-background: var(--eds-color-bg-neutral-surface, #ffffff);
    }
    .selected-persons fwc-textinput {
      opacity: 0;
    }
    #selected-persons {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: row;
      position: absolute;
      top: 1px;
      left: 0;
      width: 100%;
    }
    #selected-persons li {
      flex: 1 0 auto;
    }
    .trailing {
      color: ${s(S.colors.interactive.primary__resting.getVariable(`color`))};
    }
    .selected-clear-btn {
      position: absolute;
      top: 50%;
      right: 8px;
      transform: translateY(-50%);
      z-index: 2;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 28px;
      border: 0;
      padding: 0;
      border-radius: 50%;
      background: transparent;
      color: var(--eds-color-bg-accent-fill-emphasis-default, #206f77);
      cursor: pointer;
    }
    .selected-clear-btn:hover {
      background-color: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
    }
  `],G=class extends l{constructor(){super(...arguments),this.label=``,this.placeholder=``,this.variant=`page`,this.leadingIcon=`search`,this.trailingIcon=`close`,this.meta=``,this.value=``,this.graphic=``,this.initialText=`Start typing to search`,this.multiple=!1,this.dropdownHeight=`250px`,this.disabled=!1,this.search=``,this.selectedPerson=void 0,this.autofocus=!1,this.tasks={info:new De(this),search:new ke(this)},this.controllers={element:new pt(this)}}static{this.styles=mt}static get observedAttributes(){return[...super.observedAttributes,`selectedperson`,`leadingicon`,`initialtext`,`dropdownheight`]}attributeChangedCallback(e,t,n){if(e===`selectedperson`){if(n?.length)try{this.selectedPerson=JSON.parse(n)}catch{this.selectedPerson=n.includes(`@`)?{upn:n.toLowerCase()}:{azureId:n.toLowerCase()}}else this.selectedPerson=null}else e===`leadingicon`&&n!==null?this.leadingIcon=n:e===`initialtext`&&n!==null?this.initialText=n:e===`dropdownheight`&&n!==null&&(this.dropdownHeight=n);super.attributeChangedCallback(e,t,n)}focusTextInput(){requestAnimationFrame(()=>{this.textInputElement?.focus()})}updated(e){super.updated(e),e.has(`selectedPerson`)&&this.controllers.element.resolveSelectedPerson()}selectedPersonTask(){this.search||this.selectedPerson&&this.tasks.info.status===b.COMPLETE&&!this.controllers.element.selectedIds.size&&this.tasks.info.value&&this.controllers.element.selectPersonInfo(this.tasks.info.value)}renderList(){return this.controllers.element.isOpen?a`
      <fwc-list
        activatable
        ?multi=${this.multiple}
        @action=${this.controllers.element.handleSelect}
      >
        ${this.tasks.search.render({complete:e=>!e.length&&this.search.length<3?a`
          <fwc-list-item disabled aria-disabled="true">
            ${this.initialText||`Start typing to search.`}
          </fwc-list-item>
        `:!e.length&&this.search.length?a`
          <fwc-list-item disabled aria-disabled="true">
            No matching person found
          </fwc-list-item>
        `:a`
        ${fe(e,e=>e.azureId,e=>a`
            <fwc-list-item
              graphic="avatar"
              ?activated=${this.controllers.element.selectedIds.has(e.azureId)}
              .dataSource=${e}
            >
              <fwc-person-avatar
                .azureId=${e.azureId}
                .dataSource=${e}
                size="small"
                slot="graphic"
                trigger="none"
              ></fwc-person-avatar>
              <span class="item-text">
                ${e.name?a`<span class="item-title">${e.name}</span>`:null}
                ${e.mail?a`<span class="item-subtitle" slot="secondary">${e.mail}</span>`:null}
              </span>
            </fwc-list-item>
          `)}
      `,pending:()=>a`
      <fwc-list-item disabled>
        <fwc-dots-progress size="small" color="primary"></fwc-dots-progress>
      </fwc-list-item>
    `,error:e=>a`
      <fwc-list-item disabled class="item-error">
        <span class="item-text"><span class="item-title">${String(e)}</span></span>
      </fwc-list-item>
    `})}
      </fwc-list>
    `:a``}selectedPersonsTemplate(){let{selectedIds:e,selectedMap:t}=this.controllers.element;if(e.size<1||this.controllers.element.isOpen)return a``;let n=Array.from(e).map(e=>({azureId:e,dataSource:t.get(e)}));return a`${ut(a`<ul id="selected-persons">
        ${fe(n,e=>e.azureId,e=>a`
            <li>
              <fwc-person-list-item
                size="small"
                azureid=${e.azureId}
                .dataSource=${e.dataSource}
                @click=${()=>{this.controllers.element.isOpen=!0}}
              ></fwc-person-list-item>
            </li>
          `)}
      </ul>`)}`}render(){let e=[`page-dense`,`header`,`header-filled`].includes(this.variant),t=[`header`,`page-outlined`].includes(this.variant)?`outlined`:`filled`,n={"fwc-sdd":!0,"list-open":this.controllers.element.isOpen,dense:e,"variant-filled":t===`filled`,"variant-outlined":t===`outlined`,"selected-persons":this.controllers.element.selectedIds.size>0&&!this.controllers.element.isOpen};return this.selectedPersonTask(),a`
      <div id=${this.id} class=${ce(n)}>
        <div class="input">
          <slot name="leading"></slot>
          ${this.selectedPersonsTemplate()}
          <fwc-textinput
            label=${h(this.label||void 0)}
            type="text"
            .value=${this.value}
            name="searchabledropdown"
            variant=${t}
            ?disabled=${this.disabled}
            icon=${this.leadingIcon}
            ?dense=${e}
            placeholder=${this.placeholder}
            @focus=${()=>{this.controllers.element.isOpen=!0}}
            @keyup=${this.controllers.element.handleKeyup}
            @input=${e=>{let t=e.target;this.value=t.value}}
          >
          </fwc-textinput>
          ${this.controllers.element.selectedIds.size||this.controllers.element.isOpen?a`
                  <button
                    type="button"
                    class="selected-clear-btn trailing interactive"
                    aria-label="Clear selection"
                    tabindex=${this.controllers.element.isOpen?`0`:`-1`}
                    @click=${this.controllers.element.closeClick}
                    @keydown=${this.controllers.element.closeClick}
                  >
                    <fwc-icon name=${this.trailingIcon}></fwc-icon>
                  </button>
                `:null}
        </div>
        ${this.controllers.element.isOpen?a`
                <div class="list">
                  <div class="list-scroll" style="max-height: ${this.dropdownHeight};">
                    ${this.renderList()}
                  </div>
                </div>
              `:null}
      </div>
    `}};W([o({type:String})],G.prototype,`label`,void 0),W([o({type:String})],G.prototype,`placeholder`,void 0),W([o({type:String})],G.prototype,`variant`,void 0),W([o({type:String})],G.prototype,`leadingIcon`,void 0),W([n()],G.prototype,`trailingIcon`,void 0),W([o({type:String})],G.prototype,`meta`,void 0),W([o({type:String})],G.prototype,`value`,void 0),W([o({type:String})],G.prototype,`graphic`,void 0),W([o({type:String})],G.prototype,`initialText`,void 0),W([o({type:Boolean})],G.prototype,`multiple`,void 0),W([o({type:String})],G.prototype,`dropdownHeight`,void 0),W([o({type:Boolean})],G.prototype,`disabled`,void 0),W([n()],G.prototype,`azureId`,void 0),W([n()],G.prototype,`upn`,void 0),W([n()],G.prototype,`search`,void 0),W([o({attribute:`selected-person`,converter(e){if(e?.length)try{return JSON.parse(e)}catch{return e.includes(`@`)?{upn:e.toLowerCase()}:{azureId:e.toLowerCase()}}return null}})],G.prototype,`selectedPerson`,void 0),W([o({type:Boolean})],G.prototype,`autofocus`,void 0),W([p(`fwc-textinput`)],G.prototype,`textInputElement`,void 0),W([p(`fwc-list`)],G.prototype,`listElement`,void 0),W([ye(`fwc-list-item:not([disabled])`)],G.prototype,`listItems`,void 0);function ht(){u(),ne(),ge(),ie(),z(),ct(),typeof customElements<`u`&&!customElements.get(`fwc-person-select`)&&customElements.define(dt,G)}tt(),We(),z(),ct(),it(),ht();var K=e(pe(),1),gt=y({tagName:Ye,elementClass:B,react:K}),_t=y({tagName:Ge,elementClass:R,react:K}),vt=y({tagName:Ve,elementClass:I,react:K}),yt=y({tagName:ot,elementClass:U,react:K}),bt=y({tagName:nt,elementClass:H,react:K}),xt=y({tagName:dt,elementClass:G,react:K,events:{onSelect:`select`}});function q(e){let t=0x811c9dc5;for(let n=0;n<e.length;n+=1)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function J(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Y(e,t){return t[Math.floor(e()*t.length)]}function X(e){let t=`0123456789abcdef`;return[8,4,4,4,12].map((n,r)=>{let i=``;for(let a=0;a<n;a+=1)i+=r===2&&a===0?`4`:r===3&&a===0?t[8+Math.floor(e()*4)]:t[Math.floor(e()*16)];return i}).join(`-`)}var St=[`Ada`,`Odin`,`Ingrid`,`Henrik`,`Maja`,`Sindre`,`Astrid`,`Lars`,`Kari`,`Torstein`,`Nora`,`Bjorn`,`Silje`,`Eirik`,`Hanna`,`Magnus`],Ct=[`Lovelace`,`Solberg`,`Lindqvist`,`Bakken`,`Nordmann`,`Haugen`,`Kvalvik`,`Strand`,`Nygard`,`Eide`,`Holm`,`Vik`,`Aasen`,`Berg`,`Dahl`,`Moen`],wt=[`Lead Software Engineer`,`Principal UX Designer`,`Cloud Platform Architect`,`Subsea Systems Specialist`,`Staff Frontend Developer`,`Data Platform Engineer`,`Product Manager`,`Drilling Operations Lead`,`Security Architect`,`DevOps Engineer`],Tt=[`TDI IT FUS`,`TDI IT DESIGN`,`TDI IT CLOUD`,`PDP SUBSEA`,`TDI DATA`,`EPI OPS`,`MMP TRADING`,`REN OFFSHORE`],Et=[`Stavanger`,`Oslo`,`Bergen`,`Trondheim`,`Fornebu`,`Harstad`],Dt=[`#bebebe`,`#eb0037`,`#ff92a8`,`#000000`],Ot=[`Employee`,`Consultant`,`Enterprise`,`External`,`ExternalHire`],kt=[`Fusion Portal Sync Bot`,`Subsea Telemetry Pipeline`,`Equinor CI Release Identity`,`Data Lake Ingest Service`],At=[`Application`,`ManagedIdentity`,`ServicePrincipal`,`Unknown`],jt=[`Johan Sverdrup Phase 2`,`Fusion Core Platform`,`Dogger Bank Wind Farm`,`Troll Field Electrification`,`Northern Lights CCS`,`Rosebank Subsea`],Mt=[`#e5eff1`,`#ece8f6`,`#eef2e6`,`#f5ece4`,`#e4eef5`],Nt=[`#f3cfb3`,`#e8b896`,`#d99e77`,`#c5855c`,`#8d5524`],Pt=[`#2c222b`,`#4a3728`,`#7b4b2a`,`#b58143`,`#5c5c5c`],Ft=[`#007079`,`#243746`,`#3d5a80`,`#5a4a78`,`#2f6f4e`];function Z(e,t,n){if(n?.isSystemAccount||n?.forceInitials)return N(t,e);let r=J(q(`portrait:${t}`)),i=Y(r,Mt),a=Y(r,Nt),o=Y(r,Pt),s=Y(r,Ft),c=`c${q(t).toString(36)}`,l=`
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <defs>
        <clipPath id="${c}">
          <circle cx="32" cy="32" r="28" />
        </clipPath>
      </defs>
      <circle cx="32" cy="32" r="32" fill="${e}" />
      <g clip-path="url(#${c})">
        <rect width="64" height="64" fill="${i}" />
        <path d="M10 64 C10 47 20 42 32 42 C44 42 54 47 54 64 Z" fill="${s}" />
        <rect x="27" y="36" width="10" height="9" rx="4" fill="${a}" />
        <circle cx="32" cy="27" r="12" fill="${a}" />
        <path d="M19 26 C19 16 25 12 32 12 C39 12 45 16 45 26 C42 21 38 19 32 19 C26 19 22 21 19 26 Z" fill="${o}" />
        <circle cx="27.5" cy="27" r="1.4" fill="#1f2933" />
        <circle cx="36.5" cy="27" r="1.4" fill="#1f2933" />
        <path d="M28 32 Q32 35 36 32" stroke="#7a4b3a" stroke-width="1.5" fill="none" stroke-linecap="round" />
      </g>
    </svg>
  `;return`data:image/svg+xml;base64,${btoa(l)}`}function Q(e){let t=J(q(e.azureId??e.upn??`default-person`)),n=e.azureId??X(t),r=Y(t,St),i=Y(t,Ct),a=`${r} ${i}`,o=`${r.toLowerCase()}.${i.toLowerCase()}`,s=e.upn??`${o}@equinor.com`,c=Y(t,Dt),l=e.accountType===`SystemAccount`,u=l?X(t):void 0,d=l?Y(t,kt):void 0,f=l?Y(t,At):void 0,p=Z(c,l?d??a:a,{isSystemAccount:l}),m=Y(t,St),ee=Y(t,Ct),h=X(t),g=Y(t,Tt),te=1+Math.floor(t()*4),ne=Array.from({length:te},()=>({id:X(t),name:Y(t,wt),project:{id:X(t),name:Y(t,jt)}})),re=String(1e5+Math.floor(t()*899999)),_=String(4e7+Math.floor(t()*59999999)),v=Y(t,Ot);return{azureId:n,upn:s,name:l?d??a:a,accountType:v,accountClassification:v===`Employee`?`Internal`:`External`,jobTitle:l?f??`Application`:Y(t,wt),department:Y(t,Tt),mail:s,mobilePhone:`+47 ${_.slice(0,3)} ${_.slice(3,5)} ${_.slice(5)}`,isExpired:t()<.08,officeLocation:Y(t,Et),employeeNumber:re,avatarColor:c,avatarUrl:p,managerAzureUniqueId:h,manager:{azureUniqueId:h,name:`${m} ${ee}`,department:g},positions:ne,...l?{applicationId:u,applicationName:d,servicePrincipalType:f}:{}}}function It(e){let t=J(q(e.azureId??e.upn??`suggest`)),n=e.accountType??(t()<.8?`Person`:`SystemAccount`),r=Q({azureId:e.azureId,upn:e.upn,accountType:n});return n===`SystemAccount`?{azureUniqueId:r.azureId,name:r.name??r.applicationName??`System Account`,accountType:`SystemAccount`,accountLabel:r.servicePrincipalType??`Application`,application:{applicationId:r.applicationId,applicationName:r.applicationName,servicePrincipalType:r.servicePrincipalType},isExpired:!!r.isExpired,avatarColor:r.avatarColor??`#bebebe`,avatarUrl:r.avatarUrl??``}:{azureUniqueId:r.azureId,name:r.name??`Unknown`,accountType:`Person`,accountLabel:r.jobTitle??``,person:{accountType:r.accountType,jobTitle:r.jobTitle,department:r.department,upn:r.upn,mail:r.mail,mobilePhone:r.mobilePhone,managerAzureUniqueId:r.managerAzureUniqueId,employeeNumber:r.employeeNumber},isExpired:!!r.isExpired,avatarColor:r.avatarColor??`#eb0037`,avatarUrl:r.avatarUrl??``}}var Lt=[{...Q({azureId:`49132c24-6ea4-41fe-8221-112f314573f0`,upn:`ada.lovelace@equinor.com`,accountType:`Person`}),name:`Ada Lovelace`,jobTitle:`Lead Software Engineer`,department:`TDI IT FUS`,mail:`ada.lovelace@equinor.com`,upn:`ada.lovelace@equinor.com`,accountType:`Employee`,accountClassification:`Internal`,isExpired:!1,avatarColor:`#eb0037`,avatarUrl:Z(`#eb0037`,`Ada Lovelace`)},{...Q({azureId:`a1b2c3d4-1111-4222-8333-444455556666`,upn:`odin.solberg@equinor.com`,accountType:`Person`}),name:`Odin Solberg`,jobTitle:`Principal UX Designer`,department:`TDI IT DESIGN`,mail:`odin.solberg@equinor.com`,upn:`odin.solberg@equinor.com`,accountType:`Employee`,accountClassification:`Internal`,isExpired:!1,avatarColor:`#eb0037`,avatarUrl:Z(`#eb0037`,`Odin Solberg`)},{...Q({azureId:`b2c3d4e5-2222-4333-8444-555566667777`,upn:`ingrid.lindqvist@equinor.com`,accountType:`Person`}),name:`Ingrid Lindqvist`,jobTitle:`Cloud Platform Architect`,department:`TDI IT CLOUD`,mail:`ingrid.lindqvist@equinor.com`,upn:`ingrid.lindqvist@equinor.com`,accountType:`Consultant`,accountClassification:`External`,isExpired:!1,avatarColor:`#ff92a8`,avatarUrl:Z(`#ff92a8`,`Ingrid Lindqvist`)},{...Q({azureId:`c3d4e5f6-3333-4444-8555-666677778888`,upn:`henrik.bakken@equinor.com`,accountType:`Person`}),name:`Henrik Bakken`,jobTitle:`Subsea Systems Specialist`,department:`PDP SUBSEA`,mail:`henrik.bakken@equinor.com`,upn:`henrik.bakken@equinor.com`,accountType:`ExternalHire`,accountClassification:`External`,isExpired:!1,avatarColor:`#bebebe`,avatarUrl:Z(`#bebebe`,`Henrik Bakken`)},{...Q({azureId:`d4e5f6a7-4444-4555-8666-777788889999`,upn:`maja.haugen@equinor.com`,accountType:`Person`}),name:`Maja Haugen`,jobTitle:`Product Manager`,department:`TDI IT FUS`,mail:`maja.haugen@equinor.com`,upn:`maja.haugen@equinor.com`,accountType:`Employee`,accountClassification:`Internal`,isExpired:!0,avatarColor:`#000000`,avatarUrl:Z(`#000000`,`Maja Haugen`)},{...Q({azureId:`e5f6a7b8-5555-4666-8777-888899990000`,upn:`fusion-sync-bot@equinor.com`,accountType:`SystemAccount`}),name:`Fusion Portal Sync Bot`,applicationId:`app-9012-fusion-sync`,applicationName:`Fusion Portal Sync Bot`,servicePrincipalType:`Application`,jobTitle:`Application`,department:`TDI IT FUS`,mail:`fusion-sync-bot@equinor.com`,upn:`fusion-sync-bot@equinor.com`,isExpired:!1,avatarColor:`#bebebe`,avatarUrl:Z(`#bebebe`,`Fusion Portal Sync Bot`)}];function $(e){return e>0?new Promise(t=>setTimeout(t,e)):Promise.resolve()}function Rt(e){let t=!!(e.applicationId||e.applicationName);return{azureUniqueId:e.azureId,name:e.name??e.applicationName??`Unknown`,accountType:t?`SystemAccount`:`Person`,accountLabel:t?e.servicePrincipalType??`Application`:e.jobTitle??``,...t?{application:{applicationId:e.applicationId,applicationName:e.applicationName,servicePrincipalType:e.servicePrincipalType}}:{person:{accountType:e.accountType,jobTitle:e.jobTitle,department:e.department,upn:e.upn,mail:e.mail,mobilePhone:e.mobilePhone,managerAzureUniqueId:e.managerAzureUniqueId,employeeNumber:e.employeeNumber}},isExpired:!!e.isExpired,avatarColor:e.avatarColor??`#bebebe`,avatarUrl:e.avatarUrl??Z(`#bebebe`,e.name??`User`)}}function zt(e={}){let{delayMs:t=0,failingPhotoAzureId:n=`30dd35ef-7196-4c58-974f-3c1abd732ce1`,emptyQueries:r=[`nonexistent`,`zzzzz`,`no-match`,`nobody`,`noresult`],people:i=Lt}=e,a=e=>i.find(t=>e.azureId&&t.azureId===e.azureId||e.upn&&(t.upn===e.upn||t.mail===e.upn));return{getDetails:async e=>(await $(t),a(e)??Q(e)),getInfo:async e=>(await $(t),a(e)??Q(e)),getPhoto:async e=>{if(await $(t),e.azureId===n)throw Error(`person does not exist`);let r=a(e)??Q(e);return r.avatarUrl??Z(r.avatarColor??`#eb0037`,r.name??`U`)},search:async({search:e})=>{await $(t);let n=e.trim().toLowerCase();if(r.some(e=>n===e||n.includes(e)))return[];let a=i.filter(e=>!n||e.name?.toLowerCase().includes(n)||e.mail?.toLowerCase().includes(n)||e.department?.toLowerCase().includes(n)||e.jobTitle?.toLowerCase().includes(n));return a.length>0?a:Array.from({length:4},(e,t)=>Q({azureId:`${n}-search-${t}`,accountType:`Person`}))},suggest:async({search:e,systemAccounts:n})=>{await $(t);let a=e.trim().toLowerCase();if(r.some(e=>a===e||a.includes(e)))return{totalCount:0,count:0,value:[]};let o=i.filter(e=>n?!0:!e.applicationId).filter(e=>!a||e.name?.toLowerCase().includes(a)||e.mail?.toLowerCase().includes(a)||e.department?.toLowerCase().includes(a)||e.jobTitle?.toLowerCase().includes(a)||e.applicationName?.toLowerCase().includes(a));if(o.length>0){let e=o.map(Rt);return{totalCount:e.length,count:e.length,value:e}}return{totalCount:12,count:4,value:Array.from({length:4},(e,t)=>It({azureId:`${a}-suggest-${t}`,accountType:n&&t===3?`SystemAccount`:`Person`}))}},resolve:async({resolveIds:e})=>(await $(t),e.map(e=>{let t=e.includes(`@`),n=a(t?{upn:e}:{azureId:e});return n?{success:!0,statusCode:200,errorMessage:null,identifier:e,account:Rt(n)}:e===`invalid-id`||e.startsWith(`fail-`)?{success:!1,statusCode:404,errorMessage:`Could not resolve profile with identifier: ${e}`,identifier:e,account:null}:{success:!0,statusCode:200,errorMessage:null,identifier:e,account:It(t?{upn:e,accountType:`Person`}:{azureId:e,accountType:`Person`})}}))}}zt();export{ye as _,yt as a,bt as c,z as d,P as f,je as g,Oe as h,vt as i,it as l,Me as m,zt as n,gt as o,Be as p,_t as r,xt as s,Lt as t,et as u};