import { describe, expect, it, vi } from 'vitest';
import './lib/button/index.js';
import './lib/checkbox/index.js';
import './lib/chip/index.js';
import './lib/formfield/index.js';
import './lib/icon-button/index.js';
import './lib/progress-indicator/index.js';
import './lib/textarea/index.js';
import './lib/textinput/index.js';
import './custom/date/index.js';
import './custom/intersection/index.js';
import './custom/layout/index.js';
import './lib/list/index.js';
import './lib/menu/index.js';
import './custom/page/index.js';
import './custom/people/index.js';
import './custom/person/index.js';
import './custom/picture/index.js';
import './lib/popover/index.js';
import './lib/ripple/index.js';
import './custom/searchable-dropdown/index.js';
import './lib/select/index.js';
import type { FusionPeoplePicker } from './custom/people/fusion-people-picker.js';
import type { FusionPeopleViewer } from './custom/people/fusion-people-viewer.js';
import type { FusionPersonCard } from './custom/person/fusion-person-card.js';
import type { FusionPersonProvider } from './custom/person/fusion-person-provider.js';
import { createMockPersonResolver, MOCK_PEOPLE } from './custom/person/mock.js';
import type { PersonInfo } from './custom/person/types.js';
import type { FusionSearchableDropdown } from './custom/searchable-dropdown/fusion-searchable-dropdown.js';
import type { FusionSearchableDropdownProvider } from './custom/searchable-dropdown/fusion-searchable-dropdown-provider.js';
import { createMockSearchableDropdownResolver } from './custom/searchable-dropdown/mock.js';
import type { FusionIconButtonToggle } from './lib/icon-button/fusion-icon-button-toggle.js';
import type { FusionList } from './lib/list/fusion-list.js';
import type { FusionSelect } from './lib/select/fusion-select.js';

const ADA = MOCK_PEOPLE[0] as PersonInfo;
const GRACE = MOCK_PEOPLE[1] as PersonInfo;
const mockPersonResolver = createMockPersonResolver({ delayMs: 0 });
const mockDropdownResolver = createMockSearchableDropdownResolver();

describe('Wave 2 components', () => {
  it('toggles fusion-icon-button-toggle and emits change event', async () => {
    const el = document.createElement('fusion-icon-button-toggle') as FusionIconButtonToggle;
    el.onIcon = 'star_filled';
    el.offIcon = 'star_outlined';
    const listener = vi.fn();
    el.addEventListener('icon-button-toggle-change', listener);
    document.body.append(el);
    await el.updateComplete;

    el.shadowRoot?.querySelector('button')?.click();
    await el.updateComplete;
    expect(el.on).toBe(true);
    expect(listener).toHaveBeenCalledTimes(1);
    el.remove();
  });

  it('formats fusion-datetime and fusion-daterange', async () => {
    const dt = document.createElement('fusion-datetime');
    dt.date = '2026-01-15T12:00:00Z';
    dt.format = 'yyyy-MM-dd';
    document.body.append(dt);
    await dt.updateComplete;
    expect(dt.querySelector('time')?.textContent?.trim()).toBe('2026-01-15');
    dt.remove();

    const range = document.createElement('fusion-daterange');
    range.from = '2026-01-01T00:00:00Z';
    range.to = '2026-01-04T00:00:00Z';
    range.variant = 'distance';
    range.capitalize = true;
    document.body.append(range);
    await range.updateComplete;
    expect(range.textContent?.trim()).toBe('3 days');
    range.remove();
  });

  it('handles single and multi selection in fusion-list', async () => {
    const list = document.createElement('fusion-list') as FusionList;
    list.multi = true;
    list.innerHTML = `
      <fusion-list-item value="a">Alpha</fusion-list-item>
      <fusion-list-item value="b">Beta</fusion-list-item>
    `;
    document.body.append(list);
    await list.updateComplete;

    list.items[0]?.click();
    list.items[1]?.click();
    await list.updateComplete;
    expect(list.items[0]?.selected).toBe(true);
    expect(list.items[1]?.selected).toBe(true);
    list.remove();
  });

  it('selects an option in fusion-select and emits change', async () => {
    const select = document.createElement('fusion-select') as FusionSelect;
    select.label = 'Environment';
    select.innerHTML = `
      <fusion-list-item value="ci">CI</fusion-list-item>
      <fusion-list-item value="prod">Production</fusion-list-item>
    `;
    const onChange = vi.fn();
    select.addEventListener('change', onChange);
    document.body.append(select);
    await select.updateComplete;

    select.shadowRoot?.querySelector<HTMLButtonElement>('.trigger')?.click();
    await select.updateComplete;
    select.items[1]?.click();
    await select.updateComplete;

    expect(select.value).toBe('prod');
    expect(onChange).toHaveBeenCalledTimes(1);
    select.remove();
  });

  it('connects fusion-searchable-dropdown to an ancestor provider and filters items', async () => {
    const provider = document.createElement(
      'fusion-searchable-dropdown-provider',
    ) as FusionSearchableDropdownProvider;
    provider.resolver = mockDropdownResolver;
    const dropdown = document.createElement(
      'fusion-searchable-dropdown',
    ) as FusionSearchableDropdown;
    provider.append(dropdown);
    document.body.append(provider);
    await dropdown.updateComplete;

    const textInput = dropdown.shadowRoot?.querySelector('fusion-textinput');
    textInput?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await new Promise((r) => setTimeout(r, 20));
    await dropdown.updateComplete;

    const listItems = dropdown.shadowRoot?.querySelectorAll('fusion-list-item');
    expect(listItems?.length).toBeGreaterThan(0);
    provider.remove();
  });

  it('resolves person details through fusion-person-provider and supports interactive people picker/viewer', async () => {
    const provider = document.createElement('fusion-person-provider') as FusionPersonProvider;
    provider.resolver = mockPersonResolver;

    const card = document.createElement('fusion-person-card') as FusionPersonCard;
    card.azureId = ADA.azureId;
    provider.append(card);

    const viewer = document.createElement('fusion-people-viewer') as FusionPeopleViewer;
    viewer.resolveIds = [ADA.azureId, GRACE.azureId];
    viewer.display = 'table';
    provider.append(viewer);

    const picker = document.createElement('fusion-people-picker') as FusionPeoplePicker;
    picker.people = [ADA];
    picker.noResultTitle = 'Custom empty title';
    picker.noResultSubtitle = 'Custom empty subtitle';
    const onSelectionChanged = vi.fn();
    const onPersonAdded = vi.fn();
    const onPersonRemoved = vi.fn();
    picker.addEventListener('selection-changed', onSelectionChanged);
    picker.addEventListener('person-added', onPersonAdded);
    picker.addEventListener('person-removed', onPersonRemoved);
    provider.append(picker);

    document.body.append(provider);
    await new Promise((r) => setTimeout(r, 30));
    await card.updateComplete;
    await viewer.updateComplete;
    await picker.updateComplete;

    expect(card.shadowRoot?.textContent).toContain(ADA.name ?? '');
    expect(viewer.shadowRoot?.querySelectorAll('tbody tr').length).toBe(2);
    expect(picker.shadowRoot?.querySelectorAll('fusion-people-pill').length).toBe(1);

    // Search for a deterministic empty query to verify custom empty state
    picker.search = 'noresult';
    await new Promise((r) => setTimeout(r, 30));
    await picker.updateComplete;
    const listEl = picker.shadowRoot?.querySelector('fusion-people-picker-list');
    await listEl?.updateComplete;
    const listItems = listEl?.shadowRoot?.querySelectorAll('fusion-people-picker-list-item');
    expect(listItems?.length).toBe(1);
    const emptyItem = listItems?.[0];
    await emptyItem?.updateComplete;
    expect(emptyItem?.shadowRoot?.textContent).toContain('Custom empty title');
    expect(emptyItem?.shadowRoot?.textContent).toContain('Custom empty subtitle');

    // Search for a matching person to verify suggest results populate
    picker.search = 'Odin';
    await new Promise((r) => setTimeout(r, 30));
    await picker.updateComplete;
    const matchList = picker.shadowRoot?.querySelector('fusion-people-picker-list');
    await matchList?.updateComplete;
    expect(
      matchList?.shadowRoot?.querySelectorAll('fusion-people-picker-list-item').length,
    ).toBeGreaterThan(0);

    // Add a second person via controller and verify events
    picker.controllers.selected.addPerson(GRACE);
    await picker.updateComplete;
    expect(picker.controllers.selected.selectedPeople.size).toBe(2);
    expect(onPersonAdded).toHaveBeenCalledTimes(1);
    expect(onSelectionChanged).toHaveBeenCalled();

    // Remove the first person and verify event
    picker.controllers.selected.removePerson(ADA.azureId);
    await picker.updateComplete;
    expect(picker.controllers.selected.selectedPeople.size).toBe(1);
    expect(onPersonRemoved).toHaveBeenCalledTimes(1);

    provider.remove();
  });

  it('supports upstream camelCase attributes across star-progress, formfield, icon-button-toggle, link-button, and person-avatar', async () => {
    document.body.innerHTML = `
      <fusion-star-progress size="100"></fusion-star-progress>
      <fusion-formfield label="Align end" alignEnd><fusion-checkbox></fusion-checkbox></fusion-formfield>
      <fusion-icon-button-toggle onIcon="wifi" offIcon="wifi_off" onColor="success" offColor="danger" size="x-large" on></fusion-icon-button-toggle>
      <fusion-link-button href="#demo" icon="notifications" trailingIcon variant="outlined" color="danger" disabled label="Alert"></fusion-link-button>
    `;

    const star = document.querySelector('fusion-star-progress') as HTMLElement & {
      updateComplete: Promise<boolean>;
    };
    const field = document.querySelector('fusion-formfield') as HTMLElement & {
      alignEnd: boolean;
      updateComplete: Promise<boolean>;
    };
    const toggle = document.querySelector('fusion-icon-button-toggle') as HTMLElement & {
      onIcon?: string;
      offIcon?: string;
      onColor?: string;
      offColor?: string;
      updateComplete: Promise<boolean>;
    };
    const linkBtn = document.querySelector('fusion-link-button') as HTMLElement & {
      trailingIcon: boolean;
      updateComplete: Promise<boolean>;
    };

    await Promise.all([
      star.updateComplete,
      field.updateComplete,
      toggle.updateComplete,
      linkBtn.updateComplete,
    ]);

    expect(star.shadowRoot?.querySelector('svg')?.getAttribute('style')).toContain(
      '--_star-size: 100',
    );
    expect(field.alignEnd).toBe(true);
    expect(toggle.onIcon).toBe('wifi');
    expect(toggle.offIcon).toBe('wifi_off');
    expect(toggle.onColor).toBe('success');
    expect(toggle.offColor).toBe('danger');
    expect(toggle.shadowRoot?.querySelector('fusion-icon')?.getAttribute('name')).toBe('wifi');
    expect(linkBtn.trailingIcon).toBe(true);

    document.body.innerHTML = '';
  });

  it('resolves resolveIds and resolve-ids on fusion-people-picker into selected pills', async () => {
    const provider = document.createElement('fusion-person-provider') as FusionPersonProvider;
    provider.resolver = mockPersonResolver;
    const ids = `${ADA.azureId},${GRACE.azureId}`;
    provider.innerHTML = `
      <fusion-people-picker id="p1" resolveids="${ids}"></fusion-people-picker>
      <fusion-people-picker id="p2" resolve-ids="${ids}"></fusion-people-picker>
    `;
    document.body.append(provider);

    const p1 = provider.querySelector('#p1') as FusionPeoplePicker;
    const p2 = provider.querySelector('#p2') as FusionPeoplePicker;

    await new Promise((r) => setTimeout(r, 80));
    await Promise.all([p1.updateComplete, p2.updateComplete]);
    await new Promise((r) => setTimeout(r, 40));
    await Promise.all([p1.updateComplete, p2.updateComplete]);

    expect(p1.controllers.selected.selectedPeople.size).toBe(2);
    expect(p2.controllers.selected.selectedPeople.size).toBe(2);
    expect(p1.shadowRoot?.querySelectorAll('fusion-people-pill').length).toBe(2);
    expect(p2.shadowRoot?.querySelectorAll('fusion-people-pill').length).toBe(2);

    provider.remove();
  });

  it('resolves selectedPerson UPN and Azure ID attributes on fusion-person-select', async () => {
    const provider = document.createElement('fusion-person-provider') as FusionPersonProvider;
    provider.resolver = mockPersonResolver;
    provider.innerHTML = `
      <fusion-person-select id="ps-upn" selectedPerson="${ADA.upn}"></fusion-person-select>
      <fusion-person-select id="ps-id" selectedPerson="${GRACE.azureId}"></fusion-person-select>
    `;
    document.body.append(provider);

    const psUpn = provider.querySelector('#ps-upn') as HTMLElement & {
      controllers: { element: { selectedIds: Set<string> } };
      updateComplete: Promise<boolean>;
    };
    const psId = provider.querySelector('#ps-id') as HTMLElement & {
      controllers: { element: { selectedIds: Set<string> } };
      updateComplete: Promise<boolean>;
    };

    await new Promise((r) => setTimeout(r, 80));
    await Promise.all([psUpn.updateComplete, psId.updateComplete]);
    await new Promise((r) => setTimeout(r, 40));
    await Promise.all([psUpn.updateComplete, psId.updateComplete]);

    expect(psUpn.controllers.element.selectedIds.has(ADA.azureId)).toBe(true);
    expect(psId.controllers.element.selectedIds.has(GRACE.azureId)).toBe(true);

    provider.remove();
  });

  it('syncs initial selected option and updates value/text/change on option click in fusion-select', async () => {
    document.body.innerHTML = `
      <fusion-select label="Fruit">
        <fusion-list-item value="apple" selected>Apple</fusion-list-item>
        <fusion-list-item value="banana">Banana</fusion-list-item>
      </fusion-select>
    `;
    const select = document.querySelector('fusion-select') as FusionSelect;
    const changeSpy = vi.fn();
    select.addEventListener('change', changeSpy);
    await select.updateComplete;
    await new Promise((r) => setTimeout(r, 10));
    await select.updateComplete;

    expect(select.value).toBe('apple');
    expect(select.shadowRoot?.querySelector('.value')?.textContent?.trim()).toBe('Apple');

    const trigger = select.shadowRoot?.querySelector('.trigger') as HTMLButtonElement;
    trigger.click();
    await select.updateComplete;

    const banana = select.querySelectorAll('fusion-list-item')[1] as HTMLElement;
    banana.click();
    await select.updateComplete;

    expect(select.value).toBe('banana');
    expect(select.shadowRoot?.querySelector('.value')?.textContent?.trim()).toBe('Banana');
    expect(changeSpy).toHaveBeenCalledTimes(1);
    document.body.innerHTML = '';
  });

  it('supports upstream camelCase/lowercase attributes on fusion-textinput, fusion-textarea, and fusion-person-table-cell', async () => {
    document.body.innerHTML = `
      <fusion-textinput outlined errorMessage="Boom" charCounter maxLength="20" iconTrailing="wifi_off" value="hi"></fusion-textinput>
      <fusion-textarea outlined errorMessage="Bad" charCounter maxLength="50" value="hello"></fusion-textarea>
      <fusion-person-table-cell id="tc-default"></fusion-person-table-cell>
      <fusion-person-table-cell id="tc-false" show-avatar="false"></fusion-person-table-cell>
      <fusion-person-table-cell id="tc-true" show-avatar></fusion-person-table-cell>
    `;
    const input = document.querySelector('fusion-textinput') as HTMLElement & {
      outlined: boolean;
      errorMessage: string;
      charCounter: boolean;
      maxLength?: number;
      iconTrailing?: string;
      updateComplete: Promise<boolean>;
    };
    const area = document.querySelector('fusion-textarea') as HTMLElement & {
      outlined: boolean;
      errorMessage: string;
      charCounter: boolean;
      maxLength?: number;
      updateComplete: Promise<boolean>;
    };
    const tcDefault = document.querySelector('#tc-default') as HTMLElement & {
      showAvatar: boolean;
      updateComplete: Promise<boolean>;
    };
    const tcFalse = document.querySelector('#tc-false') as HTMLElement & {
      showAvatar: boolean;
      updateComplete: Promise<boolean>;
    };
    const tcTrue = document.querySelector('#tc-true') as HTMLElement & {
      showAvatar: boolean;
      updateComplete: Promise<boolean>;
    };

    await Promise.all([
      input.updateComplete,
      area.updateComplete,
      tcDefault.updateComplete,
      tcFalse.updateComplete,
      tcTrue.updateComplete,
    ]);

    expect(input.outlined).toBe(true);
    expect(input.errorMessage).toBe('Boom');
    expect(input.charCounter).toBe(true);
    expect(input.maxLength).toBe(20);
    expect(input.iconTrailing).toBe('wifi_off');
    expect(input.shadowRoot?.querySelector('.meta')?.textContent).toContain('Boom');
    expect(input.shadowRoot?.querySelector('.meta')?.textContent).toContain('2 / 20');

    expect(area.outlined).toBe(true);
    expect(area.errorMessage).toBe('Bad');
    expect(area.shadowRoot?.querySelector('.meta')?.textContent).toContain('Bad');
    expect(area.shadowRoot?.querySelector('.meta')?.textContent).toContain('5 / 50');

    expect(tcDefault.showAvatar).toBe(false);
    expect(tcFalse.showAvatar).toBe(false);
    expect(tcTrue.showAvatar).toBe(true);

    document.body.innerHTML = '';
  });

  it('sizes fullwidth fusion-menu to its anchor width instead of viewport 100%', async () => {
    const anchor = document.createElement('button');
    anchor.getBoundingClientRect = () =>
      ({
        width: 220,
        height: 40,
        top: 10,
        left: 10,
        right: 230,
        bottom: 50,
        x: 10,
        y: 10,
        toJSON: () => ({}),
      }) as DOMRect;
    const menu = document.createElement('fusion-menu') as HTMLElement & {
      anchor: HTMLElement | null;
      fullwidth: boolean;
      open: boolean;
      updateComplete: Promise<boolean>;
    };
    menu.innerHTML = '<fusion-list-item value="a">Alpha</fusion-list-item>';
    document.body.append(anchor, menu);

    menu.anchor = anchor;
    menu.fullwidth = true;
    menu.open = true;
    await menu.updateComplete;

    const surface = menu.shadowRoot?.querySelector('.surface') as HTMLElement;
    expect(surface.style.width).toBe('220px');

    menu.fullwidth = false;
    await menu.updateComplete;
    expect(surface.style.width).toBe('');

    anchor.remove();
    menu.remove();
  });
});
