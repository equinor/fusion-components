import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{Dp as t,Lp as n,Np as r,Op as i,Rp as a,kp as o,r as s}from"./fusion-icon.CHFsTmc7.js";import{o as c}from"./unsafe-html.mffBDy01.js";import{n as l,t as u}from"./repeat.D0_e53zo.js";import{a as d,d as f,i as p,l as m}from"./element.css.DqO072zh.js";import{a as ee,c as h,d as te,f as g,g as ne,h as re,i as ie,l as _,m as v,n as y,o as ae,p as oe,r as se,s as ce,t as le}from"./person.BRIl-zJI.js";import{n as ue,r as de,t as b}from"./context-consumer.DPL2WTXq.js";import{r as fe}from"./fusion-chip.CH-D38lC.js";import{w as pe}from"./fusion-textinput.jqmlLrZi.js";import{r as me}from"./fusion-formfield.CRLPF1Ru.js";import{t as x}from"./create-component.WATJux6N.js";import{t as he}from"./react.CV8pkG9t.js";import{n as ge,t as S}from"./mock.DYvJ6zya.js";import{t as _e}from"./ApiReference.BVOUGT1g.js";import{CodeTabs as ve}from"./CodeTabs.Brny4HHg.js";import{t as ye}from"./EventLogStrip.B4x8EyIk.js";import{t as be}from"./jsx-runtime.DeJmsdMv.js";var xe=class{get value(){return this.o}set value(e){this.setValue(e)}setValue(e,t=!1){let n=t||!Object.is(e,this.o);this.o=e,n&&this.updateObservers()}constructor(e){this.subscriptions=new Map,this.updateObservers=()=>{for(let[e,{disposer:t}]of this.subscriptions)e(this.o,t)},e!==void 0&&(this.value=e)}addCallback(e,t,n){if(!n)return void e(this.value);this.subscriptions.has(e)||this.subscriptions.set(e,{disposer:()=>{this.subscriptions.delete(e)},consumerHost:t});let{disposer:r}=this.subscriptions.get(e);e(this.value,r)}clearCallbacks(){this.subscriptions.clear()}},Se=class extends Event{constructor(e,t){super(`context-provider`,{bubbles:!0,composed:!0}),this.context=e,this.contextTarget=t}},Ce=class extends xe{constructor(e,t,n){super(t.context===void 0?n:t.initialValue),this.onContextRequest=e=>{if(e.context!==this.context)return;let t=e.contextTarget??e.composedPath()[0];t!==this.host&&(e.stopPropagation(),this.addCallback(e.callback,t,e.subscribe))},this.onProviderRequest=e=>{if(e.context!==this.context||(e.contextTarget??e.composedPath()[0])===this.host)return;let t=new Set;for(let[e,{consumerHost:n}]of this.subscriptions)t.has(e)||(t.add(e),n.dispatchEvent(new de(this.context,n,e,!0)));e.stopPropagation()},this.host=e,this.context=t.context===void 0?t:t.context,this.attachListeners(),this.host.addController?.(this)}attachListeners(){this.host.addEventListener(`context-request`,this.onContextRequest),this.host.addEventListener(`context-provider`,this.onProviderRequest)}hostConnected(){this.host.dispatchEvent(new Se(this.context,this.host))}},C=class{#e;constructor(e){this.#e=e,this.#e.addController(this),this.handleClickOutside=this.handleClickOutside.bind(this),this.handleKeyup=this.handleKeyup.bind(this)}hostDisconnected(){this.removeClickOutsideListener(),this.#e.removeController(this)}addClickOutsideListener(){window.addEventListener(`click`,this.handleClickOutside),window.addEventListener(`keyup`,this.handleKeyup)}removeClickOutsideListener(){window.removeEventListener(`click`,this.handleClickOutside),window.removeEventListener(`keyup`,this.handleKeyup)}handleClickOutside(e){e.composedPath().includes(this.#e)||(`close`in this.#e&&this.#e.close(),this.removeClickOutsideListener())}handleKeyup(e){if(e.key===`Escape`){if(e.composedPath().includes(this.#e)||e.composedPath().some(e=>e.tagName===`FWC-PEOPLE-PICKER-LIST-ITEM`))return;`close`in this.#e&&this.#e.close(),this.removeClickOutsideListener()}}},w=ue(`people-picker`),T=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},E=`fwc-people-view-mode`,D=class e extends CustomEvent{static{this.eventName=`view-mode-change`}constructor(t){super(e.eventName,{detail:t,bubbles:!0,composed:!0})}},O=n`
  :host {
    display: block;
    --fwc-view-mode-position: 30px;
  }
  #view-mode {
    display: flex;
    justify-content: flex-end;
    align-items: center;
    gap: ${a(d.spacing.comfortable.small.getVariable(`padding`))};
    margin-bottom: ${a(d.spacing.comfortable.small.getVariable(`padding`))};
  }
  #view-mode p {
    margin: 0;
    font-size: ${a(d.typography.paragraph.meta.getVariable(`fontSize`))};
  }
  #view-settings {
    position: absolute;
    top: var(--fwc-view-mode-position);
    right: 0;
    background: ${a(d.colors.ui.background__default.getVariable(`color`))};
    border: 1px solid ${a(d.colors.ui.background__medium.getVariable(`color`))};
    padding: ${a(d.spacing.comfortable.small.getVariable(`padding`))};
    border-radius: ${a(d.spacing.comfortable.small.getVariable(`padding`))};
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
    z-index: 10000;
    display: none;
  }
  #view-settings.open {
    display: block;
  }
  .view-settings-options > label {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 0.25rem;
    margin: 0.5rem 0;
  }
  .view-settings-options > label input {
    margin: 0;
  }
  .view-settings-options > label p {
    margin: 0;
  }
`,k=class extends o{constructor(){super(...arguments),this._context=new b(this,{context:w,subscribe:!0}),this._clickOutside=new C(this),this.viewSettingsOpen=!1,this.columnSet=`default`}static{this.styles=[O]}close(){this.viewSettingsOpen=!1}updated(e){e.has(`viewSettingsOpen`)&&this.viewSettingsOpen&&this._clickOutside.addClickOutsideListener(),e.has(`columnSet`)&&e.get(`columnSet`)!==void 0&&this.dispatchViewModeChange({tableColumns:this.columnSet})}dispatchViewModeChange(e){this.dispatchEvent(new D(e))}renderSettings(){return this._context.value?.display===`list`?r`
        <p>Select Subtitle field</p>
        <div class="view-settings-options">
          <label>
            <input
              type="radio"
              name="subtitle"
              value="jobTitle"
              ?checked=${this._context.value?.subtitle===`jobTitle`}
              @change=${()=>this.dispatchViewModeChange({subtitle:`jobTitle`})}
            />
            <p>JobTitle</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="department"
              ?checked=${this._context.value?.subtitle===`department`}
              @change=${()=>this.dispatchViewModeChange({subtitle:`department`})}
            />
            <p>Department</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="email"
              ?checked=${this._context.value?.subtitle===`mail`}
              @change=${()=>this.dispatchViewModeChange({subtitle:`mail`})}
            />
            <p>Email</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="mobilePhone"
              ?checked=${this._context.value?.subtitle===`mobilePhone`}
              @change=${()=>this.dispatchViewModeChange({subtitle:`mobilePhone`})}
            />
            <p>MobilePhone</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="accountType"
              ?checked=${this._context.value?.subtitle===`accountType`}
              @change=${()=>this.dispatchViewModeChange({subtitle:`accountType`})}
            />
            <p>AccountType</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="employeeNumber"
              ?checked=${this._context.value?.subtitle===`employeeNumber`}
              @change=${()=>this.dispatchViewModeChange({subtitle:`employeeNumber`})}
            />
            <p>EmployeeNumber</p>
          </label>
          <label>
            <input
              type="radio"
              name="subtitle"
              value="azureId"
              ?checked=${this._context.value?.subtitle===`azureId`}
              @change=${()=>this.dispatchViewModeChange({subtitle:`azureId`})}
            />
            <p>AzureId</p>
          </label>
        </div>
      `:r`
      <p>Select Table view mode</p>
      <div class="view-settings-options">
        <label>
          <input
            type="radio"
            name="tableviewmode"
            value="default"
            ?checked=${this.columnSet==="default"}
            @change=${()=>{this.columnSet=`default`}}
          />
          <p>Default table</p>
        </label>
        <label>
          <input
            type="radio"
            name="tableviewmode"
            value="full"
            ?checked=${this.columnSet===`full`}
            @change=${()=>{this.columnSet=`full`}}
          />
          <p>Full table</p>
        </label>
      </div>
    `}render(){let e=this._context.value?.selected?.selectedPeople.size??0;return r`
      <div id="view-mode">
        <p>Viewing ${e} ${e===1?`person`:`people`}</p>
        <fwc-icon-button
          color=${this._context.value?.display===`list`?`success`:`primary`}
          icon="list"
          size="x-small"
          title="List view"
          label="List view"
          @click=${()=>this.dispatchViewModeChange({display:`list`})}
        ></fwc-icon-button>
        <fwc-icon-button
          @click=${()=>this.dispatchViewModeChange({display:`table`})}
          color=${this._context.value?.display===`table`?`success`:`primary`}
          icon="view_week"
          size="x-small"
          title="Table view"
          label="Table view"
        ></fwc-icon-button>
        <fwc-icon-button
          @click=${()=>{this.viewSettingsOpen=!this.viewSettingsOpen}}
          color=${this.viewSettingsOpen?`success`:`primary`}
          icon="settings"
          size="x-small"
          title="Setting view options"
          label="Setting view options"
        ></fwc-icon-button>
        <div id="view-settings" class=${this.viewSettingsOpen?`open`:`closed`}>
          ${this.renderSettings()}
        </div>
      </div>
    `}};T([t()],k.prototype,`viewSettingsOpen`,void 0),T([t()],k.prototype,`columnSet`,void 0);function A(){m(),typeof customElements<`u`&&!customElements.get(`fwc-people-view-mode`)&&customElements.define(E,k)}var we=e=>e.charAt(0).toUpperCase()+e.slice(1),j=e=>e!==null&&e!==`false`,Te=class{#e;constructor(e){this.#e=e,this.#e.addController(this)}hostDisconnected(){this.#e.removeController(this)}hostUpdated(){if(this.#e.tasks.resolve.error){let e=`Failed to resolve from people api, see console for more information`;this.#e.errors.includes(e)||(this.#e.errors=[...this.#e.errors,e])}let{resolveIds:e,tasks:{resolve:t},controllers:{selected:n}}=this.#e;if(t.status!==f.COMPLETE||t.value===void 0||e===void 0||this.#e.parsedResolved)return;let r=t.value.map(e=>te(e)),i=r.map(e=>e.azureId);(i.some(e=>!n.selectedIds.includes(e))||n.selectedIds.some(e=>!i.includes(e)))&&(n.addPeople(r),this.#e.parsedResolved=!0)}},M=class e extends CustomEvent{static{this.eventName=`selection-changed`}constructor(t){super(e.eventName,{detail:t,bubbles:!0,composed:!0})}},Ee=class e extends CustomEvent{static{this.eventName=`person-added`}constructor(t){super(e.eventName,{detail:t,bubbles:!0,composed:!0})}},De=class e extends CustomEvent{static{this.eventName=`person-removed`}constructor(t){super(e.eventName,{detail:t,bubbles:!0,composed:!0})}},Oe=class{#e;#t=new Map;constructor(e){this.#e=e,this.#e.addController(this)}hostDisconnected(){this.#e.removeController(this)}hostUpdated(){this.#e.value=this.selectedIds.join()}get selectedIds(){return Array.from(this.#t.keys())}get selectedPeople(){return this.#t}getPerson(e){return this.#t.get(e)}addPerson(e,t=!0){this.#e.multiple||this.#t.clear(),this.#t.has(e.azureId)||(this.#t.set(e.azureId,e),this.#e.dispatchEvent(new Ee(e))),t&&this.#e.dispatchEvent(new M(Array.from(this.#t.values()))),this.#e.requestUpdate()}addPeople(e){for(let t of e)this.addPerson(t,!1);this.#e.dispatchEvent(new M(Array.from(this.#t.values())))}removePerson(e,t=!0){let n=this.#t.get(e);n&&(this.#t.delete(e),this.#e.dispatchEvent(new De(n)),t&&this.#e.dispatchEvent(new M(Array.from(this.#t.values()))),this.#e.requestUpdate())}removePeople(e){for(let t of e)this.removePerson(t.azureId,!1);this.#e.dispatchEvent(new M(Array.from(this.#t.values())))}setSelectedPeople(e){this.#t=new Map(e.map(e=>[e.azureId,e])),this.#e.requestUpdate()}sortColumn(e,t){let n=[...this.#t.entries()].sort((n,r)=>{let i=e;e===`email`&&(i=`mail`),e===`type`&&(i=`accountType`),e===`manager`&&(i=`managerAzureUniqueId`);let a=n[1][i],o=r[1][i];return a===o?0:a&&o===void 0?t===`asc`?1:-1:o&&a===void 0?t===`asc`?-1:1:typeof a==`string`&&typeof o==`string`?t===`asc`?a.localeCompare(o):o.localeCompare(a):t===`asc`?1:-1});this.#t=new Map(n),this.#e.requestUpdate()}},N=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},P=n`
  :host {
    display: block;
    --fwc-view-mode-position: 30px;
  }

  #root {
    position: relative;
  }

  table {
    font-size: 0.75rem;
    table-layout: fixed;
    width: 100%;
    border-collapse: collapse;
    border-spacing: 0;
    border-radius: ${a(d.spacing.comfortable.small.getVariable(`padding`))};
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  table th {
    font-weight: 600;
    font-size: 0.75rem;
    color: ${a(d.colors.text.static_icons__secondary.getVariable(`color`))};
    background-color: ${a(d.colors.ui.background__light.getVariable(`color`))};
    padding: ${a(d.spacing.comfortable.medium.getVariable(`padding`))}
      ${a(d.spacing.comfortable.small.getVariable(`padding`))};
    text-align: left;
    border-bottom: 2px solid ${a(d.colors.ui.background__medium.getVariable(`color`))};
    position: relative;
    top: 0;
    z-index: 1;
  }

  table th:hover .column-actions {
    opacity: 1;
  }

  .column-actions {
    position: absolute;
    top: 0;
    right: 0;
    opacity: 0;
    transition: opacity 0.25s ease;
    display: flex;
    flex-flow: row nowrap;
  }

  .table-column-sort {
    position: relative;
    top: 6px;
    display: flex;
    flex-direction: column;
    gap: 0;
  }

  .table-column-delete {
    position: relative;
    top: 14px;
  }

  .column-actions fwc-icon {
    cursor: pointer;
  }

  table td {
    padding: ${a(d.spacing.comfortable.medium.getVariable(`padding`))}
      ${a(d.spacing.comfortable.small.getVariable(`padding`))};
    border-bottom: 1px solid ${a(d.colors.ui.background__light.getVariable(`color`))};
    vertical-align: middle;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  table tbody tr {
    transition: background-color 0.15s ease;
  }

  table tbody tr:hover {
    background-color: ${a(d.colors.ui.background__light.getVariable(`color`))};
  }

  table tbody tr:nth-child(even) {
    background-color: rgba(248, 249, 250, 0.5);
  }

  table tbody tr:nth-child(even):hover {
    background-color: ${a(d.colors.ui.background__light.getVariable(`color`))};
  }

  table tbody tr .name {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  table tbody tr .name p {
    margin: 0;
  }

  table tbody tr .name p.expired {
    color: ${a(d.colors.interactive.danger__text.getVariable(`color`))};
  }

  table tr .avatar,
  table tr .remove {
    width: 66px;
    text-align: center;
    padding: ${a(d.spacing.comfortable.small.getVariable(`padding`))};
  }

  @media (max-width: 768px) {
    table th,
    table td {
      padding: ${a(d.spacing.comfortable.small.getVariable(`padding`))}
        ${a(d.spacing.comfortable.x_small.getVariable(`padding`))};
    }

    table tr .avatar,
    table tr .remove {
      width: 50px;
    }
  }

  #errors {
    display: flex;
    flex-flow: row wrap;
    gap: 0.25rem;
    margin-top: ${a(d.spacing.comfortable.small.getVariable(`padding`))};
  }
`,F=class extends o{constructor(){super(...arguments),this.tasks={resolve:new oe(this)},this.controllers={selected:new Oe(this),resolved:new Te(this)},this._provider=new Ce(this,{context:w}),this.columnSet={full:[`avatar`,`name`,`azureId`,`type`,`email`,`mobilePhone`,`jobTitle`,`department`,`manager`,`remove`],default:[`avatar`,`name`,`email`,`jobTitle`,`department`,`remove`]},this.value=``,this.multiple=!0,this.parsedResolved=!1,this.subtitle=`jobTitle`,this.secondarySubtitle=`department`,this.errors=[],this.display=`list`,this.tableColumns=this.columnSet.default,this.displayToggle=!0,this.editable=!0,this.systemAccounts=!0,this.viewSettingsOpen=!1}#e;set resolver(e){let t=this.#t;this.#t=e,this.#e&&=(this.#e.hostDisconnected(),this.removeController(this.#e),void 0),e&&(this.#e=new h(this)),this.requestUpdate(`resolver`,t)}get resolver(){return this.#t}#t;static get observedAttributes(){return[...super.observedAttributes,`resolve-ids`,`table-columns`,`display-toggle`,`system-accounts`,`secondary-subtitle`]}attributeChangedCallback(e,t,n){e===`resolve-ids`?this.resolveIds=n?n.split(`,`).map(e=>e.trim()).filter(Boolean):[]:e===`table-columns`?this.tableColumns=n?n.split(`,`).map(e=>e.trim()):[]:e===`display-toggle`?this.displayToggle=j(n):e===`system-accounts`?this.systemAccounts=j(n):e===`secondary-subtitle`&&n&&(this.secondarySubtitle=n),super.attributeChangedCallback(e,t,n)}connectedCallback(){super.connectedCallback(),fe(),m(),s(),A(),_(),ce(),this.people&&this.resolveIds&&console.warn(`Both people and resolveIds properties are set. This may lead to unexpected behavior as both properties will try to set the selected people. It is recommended to use only one of the properties.`)}updated(e){e.has(`people`)&&this.people!==void 0&&this.controllers.selected.setSelectedPeople(this.people),e.has(`resolveIds`)&&this.resolveIds!==void 0&&(this.parsedResolved=!1),e.has(`editable`)&&this.editable===!1&&(this.hideEditColumn(),this.hideColumn(`remove`)),e.has(`tableColumns`)&&this.editable===!1&&this.tableColumns.includes(`remove`)&&this.hideColumn(`remove`),this._provider.setValue({subtitle:this.subtitle,secondarySubtitle:this.secondarySubtitle,editable:this.editable,selected:this.controllers.selected,display:this.display,systemAccounts:this.systemAccounts})}hideEditColumn(){this.columnSet={default:this.columnSet.default.filter(e=>e!==`remove`),full:this.columnSet.full.filter(e=>e!==`remove`)}}hideColumn(e){this.tableColumns=this.tableColumns?.filter(t=>t!==e)}renderTableColumns(){let e=[`avatar`,`remove`];return this.tableColumns?.map(t=>r`
        <th class=${t}>
          ${we(t)}
          <div class="column-actions">
            ${e.includes(t)?r``:r`
                  <div class="table-column-sort">
                    <fwc-icon
                      title="Sort Asc"
                      name="arrow_drop_up"
                      style="--fusion-icon-size: 14px;"
                      @click=${()=>this.controllers.selected.sortColumn(t,`asc`)}
                    ></fwc-icon>
                    <fwc-icon
                      title="Sort Desc"
                      name="arrow_drop_down"
                      style="--fusion-icon-size: 14px;"
                      @click=${()=>this.controllers.selected.sortColumn(t,`desc`)}
                    ></fwc-icon>
                  </div>
                `}
            <div class="table-column-delete">
              <fwc-icon
                title=${`Hide ${t} column from view`}
                name="blocked"
                style="--fusion-icon-size: 14px;"
                @click=${()=>this.hideColumn(t)}
              ></fwc-icon>
            </div>
          </div>
        </th>
      `)}renderTableRows(){return u([...this.controllers.selected.selectedPeople.values()],e=>e.azureId,e=>r`
        <tr>
          ${this.tableColumns?.map(t=>{switch(t){case`avatar`:return r`<td class="avatar">
                  <fwc-person-avatar
                    .dataSource=${e}
                    size="small"
                    trigger="none"
                  ></fwc-person-avatar>
                </td>`;case`name`:return r`
                  <td class="name">
                    <p>${e.name??e.applicationName??`Unknown`}</p>
                    ${e.isExpired?r`<p class="expired">Account expired</p>`:null}
                  </td>
                `;case`type`:return r`<td class="type">${e.accountType}</td>`;case`email`:return r`<td class="email">${e.mail}</td>`;case`jobTitle`:return r`<td class="jobTitle">
                  ${e.jobTitle===e.azureId?``:e.jobTitle}
                </td>`;case`manager`:return r`<td class="manager">
                  ${e.managerAzureUniqueId?r`
                          <fwc-person-table-cell
                            size="small"
                            .azureId=${e.managerAzureUniqueId}
                            .subHeading=${e=>e.mail??``}
                          ></fwc-person-table-cell>
                        `:null}
                </td>`;case`remove`:return r`<td class="remove">
                  <fwc-icon-button
                    @click=${()=>this.controllers.selected.removePerson(e.azureId)}
                    icon="close"
                    size="x-small"
                    rounded
                    title="Remove person"
                  ></fwc-icon-button>
                </td>`;default:return r`<td class=${t}>${e[t]}</td>`}})}
        </tr>
      `)}renderViewMode(){return this.displayToggle?r`<fwc-people-view-mode @view-mode-change=${e=>{let{detail:t}=e;t.display&&(this.display=t.display),t.tableColumns&&(this.tableColumns=this.columnSet[t.tableColumns]),t.subtitle&&(this.subtitle=t.subtitle)}}></fwc-people-view-mode>`:r``}renderErrors(){if(this.errors.length===0)return r``;let e=e=>{this.errors=this.errors.filter(t=>t!==e)};return r`<div id="errors">
      ${u(this.errors,e=>e,t=>r`
          <fwc-chip
            value=${t}
            size="small"
            variant="outlined"
            color="danger"
            removable
            @remove=${()=>e(t)}
          ></fwc-chip>
        `)}
    </div>`}};N([i({attribute:!1})],F.prototype,`resolver`,null),N([i({type:String,reflect:!0})],F.prototype,`value`,void 0),N([i({type:Boolean,converter:j})],F.prototype,`multiple`,void 0),N([i({type:Array,converter:e=>{if(!e)return[];try{return JSON.parse(e)}catch{return[]}}})],F.prototype,`people`,void 0),N([i({type:Array,converter:e=>e?e.split(`,`).map(e=>e.trim()).filter(Boolean):[]})],F.prototype,`resolveIds`,void 0),N([t()],F.prototype,`parsedResolved`,void 0),N([i({type:String})],F.prototype,`subtitle`,void 0),N([i({type:String})],F.prototype,`secondarySubtitle`,void 0),N([t()],F.prototype,`errors`,void 0),N([i({type:String,reflect:!0})],F.prototype,`display`,void 0),N([i({type:Array,converter:e=>e?e.split(`,`).map(e=>e.trim()):[]})],F.prototype,`tableColumns`,void 0),N([i({type:Boolean,converter:j})],F.prototype,`displayToggle`,void 0),N([i({type:Boolean,converter:j})],F.prototype,`editable`,void 0),N([i({type:Boolean,converter:j})],F.prototype,`systemAccounts`,void 0),N([t()],F.prototype,`viewSettingsOpen`,void 0);var ke=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ae=`fwc-people-picker-list-item`,je=class extends CustomEvent{constructor(e,t){super(`navigate-list-item`,{detail:{direction:e,sourceElement:t},bubbles:!0,composed:!0})}},Me=class{#e;constructor(e){this.#e=e,this.#e.addController(this)}hostDisconnected(){this.#e.removeController(this)}navigateToAdjacentItem(e){this.#e.dispatchEvent(new je(e,this.#e))}},Ne=n`
  :host {
    display: block;
  }

  #item {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    gap: 1rem;
    margin: 0;
    padding: 0.5rem;
    cursor: pointer;
  }

  #item:hover,
  #item:focus {
    background: ${a(d.colors.interactive.primary__selected_hover.getVariable(`color`))};
  }

  #item:focus {
    outline: 2px inset ${a(d.colors.interactive.focus.getVariable(`color`))};
  }

  #item.selected {
    background: ${a(d.colors.interactive.secondary__highlight.getVariable(`color`))};
  }

  #item.selected:hover,
  #item.selected:focus {
    background: ${a(d.colors.interactive.danger__highlight.getVariable(`color`))};
  }

  #item-name {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  #item-name p {
    margin: 0.1rem 0 0 0;
    font-size: 0.8rem;
  }

  #item-name p:first-child {
    font-size: 0.875rem;
    margin-top: 0;
    font-weight: ${a(d.typography.paragraph.body_short_bold.getVariable(`fontWeight`))};
  }

  #item-name p:last-child {
    font-size: 0.625rem;
  }

  #expired {
    color: ${a(d.colors.interactive.danger__text.getVariable(`color`))};
  }
`,I=class extends o{constructor(){super(...arguments),this._context=new b(this,{context:w,subscribe:!0}),this.controllers={navigate:new Me(this)},this.dataSource={}}static{this.styles=[Ne]}static{this.shadowRootOptions={...o.shadowRootOptions,delegatesFocus:!0}}selectAction(){this.dataSource.azureId!==`no-results-found`&&(this._context.value?.selected?.selectedPeople.has(this.dataSource.azureId)?this._context.value?.selected?.removePerson(this.dataSource.azureId):this._context.value?.selected?.addPerson(this.dataSource))}handleSelectClick(){this.selectAction()}handleSelectKeyDown(e){if(e.key===`Enter`||e.key===` `)e.preventDefault(),this.selectAction();else if(e.key===`ArrowDown`||e.key===`ArrowUp`){e.preventDefault();let t=e.key===`ArrowDown`?1:-1;this.controllers.navigate.navigateToAdjacentItem(t)}else e.key===`Escape`&&(e.preventDefault(),this.dispatchEvent(new CustomEvent(`navigate-to-search`,{bubbles:!0,composed:!0})))}renderSubtitle(e){let t=this._context.value?.subtitle??``;return!t||e.isExpired?r``:t in e&&e[t]?r`<p>${e[t]}</p>`:r``}renderSecondarySubtitle(e){if(e.isExpired)return r`<p id="expired">Account expired</p>`;let t=this._context.value?.secondarySubtitle??``;return t&&t in e&&e[t]?r`<p>${e[t]}</p>`:r``}render(){let e={selected:this._context.value?.selected?.selectedPeople.has(this.dataSource.azureId)??!1};return r`
      <div
        id="item"
        tabindex="0"
        class=${l(e)}
        @click=${this.handleSelectClick}
        @keydown=${this.handleSelectKeyDown}
      >
        <div id="item-avatar">
          ${re(this.dataSource.azureId!==`no-results-found`,()=>r`<fwc-person-avatar .dataSource=${this.dataSource} size="small"></fwc-person-avatar>`)}
        </div>
        <div id="item-name">
          <p>${this.dataSource.name||this.dataSource.applicationName||`No name available`}</p>
          ${this.renderSubtitle(this.dataSource)} ${this.renderSecondarySubtitle(this.dataSource)}
        </div>
      </div>
    `}};ke([i({type:Object,converter(e){try{return JSON.parse(e??`{}`)}catch{return e}}})],I.prototype,`dataSource`,void 0);function L(){_(),s(),typeof customElements<`u`&&!customElements.get(`fwc-people-picker-list-item`)&&customElements.define(Ae,I)}var R=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Pe=`fwc-people-picker-list`,Fe=class{#e;constructor(e){this.handleNavigateListItem=e=>{e.stopPropagation();let t=Array.from(this.#e.listItems),n=e.detail.sourceElement;if(!n||n.tagName!==`FWC-PEOPLE-PICKER-LIST-ITEM`&&n.tagName!==`FWC-PEOPLE-PICKER-LIST-ITEM`)return;let r=t.indexOf(n);r===0&&e.detail.direction===-1?this.#e.dispatchEvent(new CustomEvent(`navigate-to-search`,{bubbles:!0,composed:!0})):r!==-1&&this.focusItemAtIndex(r+e.detail.direction)},this.#e=e,this.#e.addController(this)}hostConnected(){this.#e.addEventListener(`navigate-list-item`,this.handleNavigateListItem)}hostDisconnected(){this.#e.removeEventListener(`navigate-list-item`,this.handleNavigateListItem),this.#e.removeController(this)}focusItemAtIndex(e){let t=this.#e.listItems;e>=0&&e<t.length&&t[e]?.focus()}},Ie=n`
  :host {
    display: block;
  }
  #root {
    position: relative;
  }
  #list {
    background-color: ${a(d.colors.ui.background__default.getVariable(`color`))};
    border: 1px solid ${a(d.colors.ui.background__medium.getVariable(`color`))};
    border-radius: 2px;
    opacity: 0;
    filter: drop-shadow(0 3px 3px rgba(55, 55, 55, 0.1));
    overflow-y: auto;
  }
  #list.active {
    opacity: 1;
  }
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  #search-meta {
    position: absolute;
    bottom: 0.4rem;
    right: 1.4rem;
    background-color: ${a(d.colors.ui.background__default.getVariable(`color`))};
    color: ${a(d.colors.text.static_icons__tertiary.getVariable(`color`))};
    font-size: 0.75em;
    padding: 0.2em 1em;
    line-height: 1;
    border-radius: 6px;
    box-shadow: 0px 0px 6px rgba(0, 0, 0, 0.1);
    display: flex;
    align-items: center;
    gap: 0.5em;
  }
  #search-meta p {
    margin: 0;
  }
  #search-meta label {
    display: flex;
    align-items: center;
    gap: 0.25em;
    font-size: 0.95em;
    cursor: pointer;
  }
`,z=class extends o{constructor(){super(...arguments),this._context=new b(this,{context:w,subscribe:!0}),this.controllers={navigate:new Fe(this)},this.dataSources=[],this.maxHeight=250,this.totalCount=`0/0`}static{this.styles=[Ie]}static{this.shadowRootOptions={...o.shadowRootOptions,delegatesFocus:!0}}renderListItems(){return this.dataSources.map(e=>r`
        <li>
          <fwc-people-picker-list-item .dataSource=${e} tabindex="0">
          </fwc-people-picker-list-item>
        </li>
      `)}renderTotalCount(){return this.dataSources.length===0?r``:r`
      <div id="search-meta">
        <p>Displaying ${this.totalCount} results</p>
        |
        <label title="Include system accounts in search results">
          <fwc-checkbox
            style="--fusion-checkbox-size: 12px; --fusion-checkbox-spacing: 2px;"
            .checked=${this._context.value?.systemAccounts??!1}
            @change=${e=>{this.dispatchEvent(new CustomEvent(`toggle-system-accounts`,{detail:{systemAccounts:e.target.checked},bubbles:!0,composed:!0}))}}
          ></fwc-checkbox>
          System accounts
        </label>
      </div>
    `}render(){let e=l({active:this.dataSources.length>0});return r`
      <div id="root">
        <div id="list" class=${e} style="max-height: ${this.maxHeight}px;">
          <ul>
            ${this.renderListItems()}
          </ul>
        </div>

        ${this.renderTotalCount()}
      </div>
    `}};R([i({type:Array,converter:e=>{if(!e)return[];try{return JSON.parse(e)}catch{return[]}}})],z.prototype,`dataSources`,void 0),R([i({type:Number})],z.prototype,`maxHeight`,void 0),R([i({type:String})],z.prototype,`totalCount`,void 0),R([ne(`fwc-people-picker-list-item`)],z.prototype,`listItems`,void 0);function B(){L(),me(),pe(),typeof customElements<`u`&&!customElements.get(`fwc-people-picker-list`)&&customElements.define(Pe,z)}var V=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Le=`fwc-people-picker-search`,Re=class e extends CustomEvent{static{this.eventName=`clearinput`}constructor(t){super(e.eventName,t)}},ze=n`
  :host {
    display: block;
    width: 225px;
    --search-input-height: 30px;
  }
  #input {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
    outline: none;
    display: flex;
    width: 100%;
    height: var(--search-input-height);
    background: ${a(d.colors.ui.background__light.getVariable(`color`))};
    border: 1px solid transparent;
    border-radius: calc(var(--fwc-avatar-size, 3.5rem) * 0.5);
  }
  #input:hover,
  #input:focus-within {
    border-color: ${a(d.colors.interactive.disabled__border.getVariable(`color`))};
  }

  input {
    flex: 1;
    min-width: 0;
    font-family: ${a(d.typography.paragraph.body_short.getVariable(`fontFamily`))};
    font-size: 1rem;
    line-height: 1.5;
    letter-spacing: 0.025em;
    padding: 0 5px 0 12px;
    background: transparent;
    border: none;
    outline: none;
  }

  #clear-button-container {
    position: relative;
    height: var(--search-input-height);
    width: var(--search-input-height);
    flex-shrink: 0;
  }

  #clear-button {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    background: none;
    outline: none;
    color: ${a(d.colors.text.static_icons__secondary.getVariable(`color`))};
    border: none;
    border-radius: 100%;
    line-height: 0;
    font-size: 0.75rem;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  #clear-button:hover,
  #clear-button:focus {
    background: ${a(d.colors.interactive.primary__hover_alt.value.hex)};
  }

  #clear-button:active {
    background: ${a(d.colors.interactive.primary__selected_highlight.getVariable(`color`))};
  }
`,H=class extends o{constructor(){super(...arguments),this.value=``,this.placeholder=`Start typing name`,this.handleFocus=()=>{if(this.inputElement){let e=this.inputElement.value.length;this.inputElement.setSelectionRange(e,e)}}}static{this.styles=[ze]}static{this.shadowRootOptions={...o.shadowRootOptions,delegatesFocus:!0}}updated(e){e.has(`value`)&&this.inputElement&&(this.inputElement.value=this.value)}connectedCallback(){super.connectedCallback(),this.addEventListener(`focus`,this.handleFocus)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener(`focus`,this.handleFocus)}handleInput(e){this.value=e.target.value}clear(){this.value=``,this.inputElement&&(this.inputElement.value=``,this.inputElement.focus())}clearInput(){this.clear(),this.dispatchEvent(new Re)}render(){return r`
      <div id="input">
        <input
          type="text"
          id="people-search"
          .value=${this.value}
          placeholder=${this.placeholder}
          @input=${this.handleInput}
        />
        <div id="clear-button-container">
          ${this.value?r`<button
                  id="clear-button"
                  type="button"
                  aria-label="Clear search"
                  @click=${this.clearInput}
                >
                  <fwc-icon name="close"></fwc-icon>
                </button>`:r``}
        </div>
      </div>
    `}};V([i({type:String,reflect:!0})],H.prototype,`value`,void 0),V([i({type:String})],H.prototype,`placeholder`,void 0),V([c(`input#people-search`)],H.prototype,`inputElement`,void 0);function U(){s(),typeof customElements<`u`&&!customElements.get(`fwc-people-picker-search`)&&customElements.define(Le,H)}var Be=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},Ve=`fwc-people-pill`,He=n`
  :host {
    display: inline-block;
  }

  #people-pill {
    display: flex;
    flex-flow: row nowrap;
    align-items: center;
    gap: 0.5rem;
    height: 30px;
    border-radius: calc(var(--fwc-avatar-size, 3.5rem) * 0.5);
    background-color: ${a(d.colors.ui.background__light.getVariable(`color`))};
    border: 1px solid transparent;
  }

  #people-pill:hover,
  #people-pill:focus-within {
    border-color: ${a(d.colors.interactive.disabled__border.getVariable(`color`))};
  }

  #people-pill-avatar {
    position: relative;
    top: 1.7px;
  }

  #people-pill-name {
    max-width: 140px;
  }

  #people-pill-name p {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    margin: 0;
    font-size: 0.75rem;
  }

  #people-pill-name p:first-child {
    font-weight: ${a(d.typography.paragraph.body_short_bold.getVariable(`fontWeight`))};
  }

  #subtitle-expired {
    color: ${a(d.colors.interactive.danger__text.getVariable(`color`))};
  }

  #people-pill-delete button {
    --fusion-close-btn-padding: calc(${a(d.typography.paragraph.body_short.getVariable(`fontSize`))} * 0.4);
    background: none;
    outline: none;
    padding: var(--fusion-close-btn-padding);
    margin: var(--fusion-close-btn-margin, 0);
    color: ${a(d.colors.text.static_icons__secondary.getVariable(`color`))};
    border: none;
    border-radius: 100%;
    line-height: 0;
    font-size: 0.75rem;
    cursor: pointer;
  }

  #people-pill-delete button:hover,
  #people-pill-delete button:focus {
    background: ${a(d.colors.interactive.primary__hover_alt.value.hex)};
  }

  #people-pill-delete button:active {
    background: ${a(d.colors.interactive.primary__selected_highlight.getVariable(`color`))};
  }
`,W=class extends o{constructor(){super(...arguments),this._context=new b(this,{context:w,subscribe:!0}),this.dataSource={}}static{this.styles=[He]}personSubtitle(e){if(e.isExpired)return r`<p id="subtitle-expired">Account expired</p>`;let t=this._context.value?.subtitle;if(t&&t in e&&e[t])return r`<p>${e[t]}</p>`}deleteButton(e){return this._context.value?.editable?r`
      <button
        type="button"
        aria-label=${`Remove ${this.dataSource.name||`person`}`}
        @click=${()=>this._context.value?.selected?.removePerson(e)}
      >
        <fwc-icon name="close"></fwc-icon>
      </button>
    `:r`<span>&nbsp;</span>`}render(){return r`
      <div id="people-pill">
        <div id="people-pill-avatar">
          <fwc-person-avatar .dataSource=${this.dataSource} size="small"></fwc-person-avatar>
        </div>
        <div id="people-pill-name">
          <p>${this.dataSource.name||this.dataSource.applicationName||`No name available`}</p>
          ${this.personSubtitle(this.dataSource)}
        </div>
        <div id="people-pill-delete">${this.deleteButton(this.dataSource.azureId)}</div>
      </div>
    `}};Be([i({type:Object,converter(e){try{return JSON.parse(e??`{}`)}catch{return{}}}})],W.prototype,`dataSource`,void 0);function G(){_(),s(),typeof customElements<`u`&&!customElements.get(`fwc-people-pill`)&&customElements.define(Ve,W)}var K=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},q=`fwc-people-picker`,Ue=class{#e;constructor(e){this.#e=e,this.#e.addController(this),this.handleKeyDownSearchInput=this.handleKeyDownSearchInput.bind(this),this.handleNavigateToSearch=this.handleNavigateToSearch.bind(this)}hostConnected(){this.#e.addEventListener(`navigate-to-search`,this.handleNavigateToSearch)}hostDisconnected(){this.#e.removeEventListener(`navigate-to-search`,this.handleNavigateToSearch),this.#e.removeController(this)}handleNavigateToSearch(e){e.stopPropagation(),this.#e.searchElement?.focus()}handleKeyDownSearchInput(e){let{controllers:t,tasks:n,listElement:r,display:i,search:a}=this.#e;if(e.key===`Enter`){let{value:e}=n.suggest?.value??{};if(!e?.length)return;let r=e[0];if(!r||r.azureUniqueId===`no-results-found`)return;t.selected.selectedPeople.has(r.azureUniqueId)?t.selected.removePerson(r.azureUniqueId):t.selected.addPerson(g(r))}if(e.key===`ArrowDown`&&(e.preventDefault(),r?.controllers.navigate.focusItemAtIndex(0)),e.key===`Backspace`&&i===`list`&&!a){let{selectedPeople:e}=t.selected;if(e.size>0){let n=[...e.keys()][e.size-1];n&&t.selected.removePerson(n)}}e.key===`Escape`&&this.#e.clearSearch()}},We=n`
  #person-picker {
    position: relative;
    background: var(--eds-color-bg-input, var(--eds-color-bg-neutral-canvas, #f7f7f7));
    width: 100%;
    padding: 2px;
    border: none;
    box-sizing: border-box;
    box-shadow: inset 0px -1px 0px 0px var(--eds-color-border-neutral-medium, #6f6f6f);
    outline: none;
  }

  #person-picker.list {
    display: flex;
    flex-direction: column;
    gap: var(--fwc-spacing-medium, 0.5rem);
  }

  #person-picker:focus-within {
    box-shadow: none;
    outline: 2px solid ${a(d.colors.interactive.primary__resting.getVariable(`color`))};
  }

  #picker {
    display: flex;
    width: 100%;
    flex-flow: row wrap;
    gap: 0.5rem;
  }

  #search-results {
    width: 100%;
  }

  #person-picker.list #search-results {
    position: absolute;
    top: 105%;
    left: 0;
    z-index: 1000;
  }

  #search-results > p {
    margin: 0.25rem 0;
    font-size: ${a(d.typography.paragraph.meta.getVariable(`fontSize`))};
    font-style: italic;
  }

  #search-results > p.error {
    color: ${a(d.colors.interactive.danger__text.getVariable(`color`))};
  }
`,J=class extends F{static{this.styles=[P,We]}constructor(){super(),this._timeoutId=null,this.placeholder=`Search for...`,this.showSelectedPeople=!0,this.systemAccounts=!1,this.noResultTitle=``,this.noResultSubtitle=``,this.search=``,this.tasks.suggest=new v(this),this.controllers.navigate=new Ue(this),this.controllers.clickOutside=new C(this)}static get observedAttributes(){return[...super.observedAttributes,`show-selected-people`,`no-result-title`,`no-result-subtitle`]}attributeChangedCallback(e,t,n){e===`show-selected-people`?this.showSelectedPeople=j(n):e===`no-result-title`?this.noResultTitle=n??``:e===`no-result-subtitle`&&(this.noResultSubtitle=n??``),super.attributeChangedCallback(e,t,n)}connectedCallback(){super.connectedCallback(),p(),B(),G(),U()}disconnectedCallback(){super.disconnectedCallback(),this._timeoutId&&=(clearTimeout(this._timeoutId),null)}handleInput(e){this._timeoutId&&clearTimeout(this._timeoutId);let t=e.target.value;this._timeoutId=setTimeout(()=>{this.search=t},300)}handleClearInput(){this.search=``}clearSearch(){this.handleClearInput(),this.searchElement?.clear()}close(){this.clearSearch(),this.searchElement?.blur()}renderPills(){if(this.showSelectedPeople||this.multiple)return u([...this.controllers.selected.selectedPeople.values()],e=>e.azureId,e=>r`<fwc-people-pill .dataSource=${e}></fwc-people-pill>`)}renderPickerList(){return this.tasks.suggest?.render({complete:e=>{let t=e.value.map(t=>e.value.length===1&&t.azureUniqueId===`no-results-found`?{...t,name:this.noResultTitle||t.name,accountLabel:this.noResultSubtitle||t.accountLabel}:t);return r`
          <fwc-people-picker-list
            .dataSources=${t.map(e=>g(e))}
            totalCount=${`${e.count}/${e.totalCount}`}
            @toggle-system-accounts=${e=>{this.systemAccounts=e.detail.systemAccounts}}
          ></fwc-people-picker-list>
        `},pending:()=>r`<p><fwc-dots-progress size="small" color="primary"></fwc-dots-progress></p>`,error:()=>{let e=`Failed to suggest people from people api`;return this.errors.includes(e)||(this.errors=[...this.errors,e]),r``}})}renderContent(){let e=({pills:e=!0}={})=>r`
      <div id="person-picker" tabindex="0" class=${this.display}>
        <div id="picker">
          ${e?this.renderPills():``}
          <fwc-people-picker-search
            placeholder=${this.placeholder}
            @focusin=${()=>this.controllers.clickOutside?.addClickOutsideListener()}
            @input=${this.handleInput}
            @clearinput=${this.handleClearInput}
            @keydown=${this.controllers.navigate?.handleKeyDownSearchInput}
          >
          </fwc-people-picker-search>
        </div>
        <div id="search-results">${this.renderPickerList()}</div>
      </div>
    `;return this.display===`list`?e():r`
      <div id="table">
        <table>
          <thead>
            <tr>
              ${this.renderTableColumns()}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colspan=${this.tableColumns.length}>${e({pills:!1})}</td>
            </tr>
            ${this.renderTableRows()}
          </tbody>
        </table>
      </div>
    `}render(){return r`
      <div id="root">${this.renderViewMode()} ${this.renderContent()} ${this.renderErrors()}</div>
    `}};K([i({type:String})],J.prototype,`placeholder`,void 0),K([i({type:Boolean,converter:j})],J.prototype,`showSelectedPeople`,void 0),K([i({type:Boolean,converter:j})],J.prototype,`systemAccounts`,void 0),K([i({type:String})],J.prototype,`noResultTitle`,void 0),K([i({type:String})],J.prototype,`noResultSubtitle`,void 0),K([t()],J.prototype,`search`,void 0),K([c(`fwc-people-picker-search`)],J.prototype,`searchElement`,void 0),K([c(`fwc-people-picker-list`)],J.prototype,`listElement`,void 0);function Ge(){p(),B(),G(),U(),typeof customElements<`u`&&!customElements.get(`fwc-people-picker`)&&customElements.define(q,J)}var Y=function(e,t,n,r){var i=arguments.length,a=i<3?t:r===null?r=Object.getOwnPropertyDescriptor(t,n):r,o;if(typeof Reflect==`object`&&typeof Reflect.decorate==`function`)a=Reflect.decorate(e,t,n,r);else for(var s=e.length-1;s>=0;s--)(o=e[s])&&(a=(i<3?o(a):i>3?o(t,n,a):o(t,n))||a);return i>3&&a&&Object.defineProperty(t,n,a),a},X=`fwc-people-viewer`,Ke=n`
  #pills {
    display: flex;
    flex-flow: row wrap;
    gap: ${a(d.spacing.comfortable.small.getVariable(`padding`))};
  }
`,Z=class extends F{constructor(){super(...arguments),this.editable=!1}static{this.styles=[P,Ke]}connectedCallback(){super.connectedCallback(),G()}removePerson(e){this.controllers.selected.removePerson(e)}renderPills(){return this.controllers.selected.selectedPeople.size>0?u(this.controllers.selected.selectedPeople.values(),e=>e.azureId,e=>r`<fwc-people-pill .dataSource=${e}></fwc-people-pill>`):r`<p>No people provided</p>`}renderContentMode(){return this.display===`list`?r`<div id="pills">${this.renderPills()}</div>`:r`
      <div id="table">
        <table>
          <thead>
            <tr>
              ${this.renderTableColumns()}
            </tr>
          </thead>
          <tbody>
            ${this.renderTableRows()}
          </tbody>
        </table>
      </div>
    `}render(){return r`
      <div id="root">${this.renderViewMode()} ${this.renderContentMode()} ${this.renderErrors()}</div>
    `}};Y([i({type:Boolean,converter:j})],Z.prototype,`editable`,void 0);function qe(){G(),typeof customElements<`u`&&!customElements.get(`fwc-people-viewer`)&&customElements.define(X,Z)}A(),G(),U(),L(),B(),qe(),Ge();var Q=e(he(),1),Je=x({tagName:X,elementClass:Z,react:Q,events:{onSelectionChanged:`selection-changed`,onPersonAdded:`person-added`,onPersonRemoved:`person-removed`}}),Ye=x({tagName:q,elementClass:J,react:Q,events:{onSelectionChanged:`selection-changed`,onPersonAdded:`person-added`,onPersonRemoved:`person-removed`}}),$=be(),Xe={props:[{prop:`resolver`,type:`PersonResolver`,description:`Supplied by <fwc-person-provider> or directly on people components.`},{prop:`multiple`,attr:`multiple`,type:`boolean`,defaultValue:`true`,description:`Allow selecting multiple people in <fwc-people-picker>.`},{prop:`display`,attr:`display`,type:`'list' | 'table'`,defaultValue:`'list'`,description:`Switch selected people view between pill list and sortable table.`},{prop:`resolveIds`,attr:`resolve-ids`,type:`string[] | string`,description:`Comma-separated Azure IDs or UPNs resolved on initial render.`},{prop:`people`,attr:`people`,type:`PersonInfo[]`,description:`Controlled array of selected or displayed PersonInfo records.`},{prop:`size`,attr:`size`,type:`'small' | 'medium' | 'large'`,defaultValue:`'medium'`,description:`Sizing scale for avatar, card, list item, and table cell.`}],events:[{event:`selection-changed`,reactProp:`onSelectionChanged`,payload:`PersonInfo[]`,description:`Fired whenever the selected people set changes.`},{event:`person-added`,reactProp:`onPersonAdded`,payload:`PersonInfo`,description:`Fired when a person is added via picker search.`},{event:`person-removed`,reactProp:`onPersonRemoved`,payload:`PersonInfo`,description:`Fired when a person pill or row is removed.`},{event:`select`,reactProp:`onSelect`,payload:`{ selected: PersonInfo | null }`,description:`Fired by <fwc-person-select> on selection or clear.`}]};function Ze(){let[e,t]=(0,Q.useState)(0),[n,r]=(0,Q.useState)(`medium`),[i,a]=(0,Q.useState)(0),[o,s]=(0,Q.useState)(()=>S.slice(0,3)),[c,l]=(0,Q.useState)([]),u=(0,Q.useMemo)(()=>ge({delayMs:e}),[e]),d=S[i]??S[0],f=(0,Q.useCallback)((e,t)=>{let n=new Date().toLocaleTimeString(`en-GB`,{hour12:!1}),r=t===void 0?void 0:JSON.stringify(t);l(t=>[{id:Date.now()+Math.random(),time:n,name:e,detail:r},...t].slice(0,20))},[]);return(0,$.jsx)(ie,{resolver:u,children:(0,$.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[(0,$.jsxs)(`div`,{className:`doc-card`,style:{flexDirection:`row`,flexWrap:`wrap`,alignItems:`center`,justifyContent:`space-between`,gap:`16px`},children:[(0,$.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`12px`},children:[(0,$.jsx)(`span`,{style:{fontSize:`0.8125rem`,fontWeight:600,color:`var(--doc-text-secondary)`},children:`Active person:`}),(0,$.jsx)(`select`,{"aria-label":`Active mock person`,className:`doc-knob__select`,style:{width:`auto`,minWidth:`210px`},value:i,onChange:e=>a(Number(e.target.value)),children:S.map((e,t)=>(0,$.jsxs)(`option`,{value:t,children:[e.name,` (`,e.accountType,`)`]},e.azureId))}),(0,$.jsx)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Item size`,children:[`small`,`medium`,`large`].map(e=>(0,$.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":n===e,onClick:()=>r(e),children:e},e))})]}),(0,$.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,$.jsx)(`span`,{style:{fontSize:`0.8125rem`,color:`var(--doc-text-muted)`},children:`Mock latency:`}),(0,$.jsxs)(`fieldset`,{className:`doc-segmented`,style:{margin:0},"aria-label":`Mock latency`,children:[(0,$.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":e===0,onClick:()=>t(0),children:`0ms (Instant)`}),(0,$.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,"aria-pressed":e===600,onClick:()=>t(600),children:`600ms (Skeletons)`})]})]})]}),(0,$.jsxs)(`section`,{className:`doc-grid-2`,children:[(0,$.jsxs)(`div`,{className:`doc-card`,style:{overflow:`visible`},children:[(0,$.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,$.jsx)(`h3`,{children:`People Picker`}),(0,$.jsx)(`code`,{children:`<fwc-people-picker>`})]}),(0,$.jsxs)(`p`,{children:[`Search by name, department, or email (try `,(0,$.jsx)(`code`,{children:`ada`}),`, `,(0,$.jsx)(`code`,{children:`ingrid`}),`, or`,` `,(0,$.jsx)(`code`,{children:`henrik`}),`). Press Enter to add or click pills to remove.`]}),(0,$.jsx)(Ye,{multiple:!0,people:o,onSelectionChanged:e=>{let t=Array.isArray(e.detail)?e.detail:[];s(t),f(`selection-changed`,{count:t.length,names:t.map(e=>e.name)})},onPersonAdded:e=>f(`person-added`,{name:e.detail?.name}),onPersonRemoved:e=>f(`person-removed`,{name:e.detail?.name})})]}),(0,$.jsxs)(`div`,{className:`doc-card`,children:[(0,$.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,$.jsx)(`h3`,{children:`People Viewer (Connected)`}),(0,$.jsx)(`code`,{children:`<fwc-people-viewer>`})]}),(0,$.jsxs)(`p`,{children:[`Displays the `,o.length,` people selected in the picker with list/table view switching and column controls.`]}),(0,$.jsx)(Je,{people:o,editable:!0,onPersonRemoved:e=>{let t=e.detail;s(e=>e.filter(e=>e.azureId!==t?.azureId)),f(`viewer:person-removed`,{name:t?.name})}})]})]}),(0,$.jsxs)(`section`,{className:`doc-grid-2`,children:[(0,$.jsxs)(`div`,{className:`doc-card`,children:[(0,$.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,$.jsx)(`h3`,{children:`Person Avatar & List Item`}),(0,$.jsx)(`code`,{children:`<fwc-person-avatar>`})]}),(0,$.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,alignItems:`center`,gap:`16px`},children:[(0,$.jsx)(le,{azureId:d.azureId,dataSource:e===0?d:void 0,size:n,trigger:`click`},`av-${d.azureId}-${e}`),(0,$.jsx)(se,{azureId:d.azureId,dataSource:e===0?d:void 0,size:n},`li-${d.azureId}-${e}`)]}),(0,$.jsxs)(`div`,{style:{paddingTop:`12px`,borderTop:`1px solid var(--doc-border-subtle)`},children:[(0,$.jsx)(`div`,{style:{fontSize:`0.78125rem`,fontWeight:600,marginBottom:`8px`,color:`var(--doc-text-muted)`},children:`Person Table Cell`}),(0,$.jsx)(ae,{azureId:d.azureId,dataSource:e===0?d:void 0,size:n,showAvatar:!0,heading:e=>e.name,subHeading:e=>e.jobTitle},`tc-${d.azureId}-${e}`)]})]}),(0,$.jsxs)(`div`,{className:`doc-card`,style:{overflow:`visible`},children:[(0,$.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`},children:[(0,$.jsx)(`h3`,{children:`Person Card & Person Select`}),(0,$.jsx)(`code`,{children:`<fwc-person-card>`})]}),(0,$.jsx)(y,{azureId:d.azureId,dataSource:e===0?d:void 0,size:n},`card-${d.azureId}-${e}`),(0,$.jsxs)(`div`,{style:{paddingTop:`12px`,borderTop:`1px solid var(--doc-border-subtle)`},children:[(0,$.jsx)(`div`,{style:{fontSize:`0.78125rem`,fontWeight:600,marginBottom:`8px`,color:`var(--doc-text-muted)`},children:`Single Person Select`}),(0,$.jsx)(ee,{placeholder:`Search person by name or UPN…`,selectedPerson:d,onSelect:e=>{let t=e.detail?.selected;f(`person-select`,t?{name:t.name,upn:t.upn,accountType:t.accountType}:{selected:null})}})]})]})]}),(0,$.jsxs)(`div`,{className:`doc-events`,children:[(0,$.jsxs)(`div`,{className:`doc-events__head`,children:[(0,$.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[(0,$.jsx)(`span`,{children:`Selected People State JSON (Sanitized)`}),(0,$.jsxs)(`span`,{className:`doc-pill doc-pill--accent`,children:[o.length,` selected`]})]}),(0,$.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`},children:[(0,$.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:()=>s(S.slice(0,3)),children:`Reset to 3 demo people`}),(0,$.jsx)(`button`,{type:`button`,className:`doc-segmented__btn`,onClick:()=>s([]),children:`Clear all`})]})]}),(0,$.jsx)(`pre`,{className:`doc-code-panel__pre`,style:{backgroundColor:`var(--doc-bg-code)`,maxHeight:`170px`,fontSize:`0.78125rem`},children:(0,$.jsx)(`code`,{children:JSON.stringify(o.map(e=>({azureId:e.azureId,name:e.name,upn:e.upn,jobTitle:e.jobTitle,accountType:e.accountType,avatarUrl:e.avatarUrl?`[svg-data-uri]`:void 0})),null,2)})})]}),(0,$.jsx)(ye,{events:c,onClear:()=>l([])}),(0,$.jsx)(ve,{standalone:!0,tabs:[{id:`react`,label:`React (@lit/react)`,language:`tsx`,code:`import { PeoplePicker, PersonAvatar, PersonProvider } from '@equinor/fusion-components-react';\nimport { createMockPersonResolver } from '@equinor/fusion-components-web/person/mock';\n\nconst resolver = createMockPersonResolver({ delayMs: ${e} });\n\nexport function TeamSelector() {\n  return (\n    <PersonProvider resolver={resolver}>\n      <PersonAvatar azureId="${d.azureId}" size="${n}" />\n      <PeoplePicker\n        multiple\n        resolveIds={[${o.map(e=>`'${e.azureId}'`).join(`, `)}]}\n        onSelectionChanged={(e) => console.log(e.detail)}\n      />\n    </PersonProvider>\n  );\n}`},{id:`html`,label:`HTML / Lit`,language:`html`,code:`import '@equinor/fusion-components-web/person';\nimport '@equinor/fusion-components-web/people';\nimport { createMockPersonResolver } from '@equinor/fusion-components-web/person/mock';\n\n<fwc-person-provider>\n  <fwc-person-avatar azure-id="${d.azureId}" size="${n}"></fwc-person-avatar>\n  <fwc-people-picker multiple resolve-ids="${o.map(e=>e.azureId).join(`,`)}"></fwc-people-picker>\n</fwc-person-provider>\n\n<script type="module">\n  document.querySelector('fwc-person-provider').resolver = createMockPersonResolver({ delayMs: ${e} });\n<\/script>`},{id:`bundle`,label:`Zero-Compile HTML`,language:`html`,code:`<script type="module">\n  import 'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js';\n  import 'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/people.js';\n  import { createMockPersonResolver } from 'https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/person-mock.js';\n  document.querySelector('fwc-person-provider').resolver = createMockPersonResolver({ delayMs: ${e} });\n<\/script>\n\n<fwc-theme>\n  <fwc-person-provider>\n    <fwc-people-picker multiple></fwc-people-picker>\n  </fwc-person-provider>\n</fwc-theme>`}]}),(0,$.jsx)(_e,{api:Xe})]})})}export{Ze as PeopleShowcase};