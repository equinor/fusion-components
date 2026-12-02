import { afterEach, describe, expect, it } from 'vitest';
import { FUSION_CHECKBOX_TAG, type FusionCheckbox } from './lib/checkbox/index.js';
import { FUSION_FORMFIELD_TAG, type FusionFormField } from './lib/formfield/index.js';
import { FUSION_ICON_BUTTON_TAG, type FusionIconButton } from './lib/icon-button/index.js';
import { FUSION_RADIO_TAG, type FusionRadio } from './lib/radio/index.js';
import { FUSION_SWITCH_TAG, type FusionSwitch } from './lib/switch/index.js';
import { FUSION_TEXTAREA_TAG, type FusionTextArea } from './lib/textarea/index.js';
import { FUSION_TEXTINPUT_TAG, type FusionTextInput } from './lib/textinput/index.js';

describe('Wave 1 form controls', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('toggles fusion-checkbox and dispatches fusion-change', async () => {
    const el = document.createElement(FUSION_CHECKBOX_TAG) as FusionCheckbox;
    document.body.append(el);
    await el.updateComplete;

    let detail: { checked: boolean; indeterminate: boolean } | undefined;
    el.addEventListener('fusion-change', (event) => {
      detail = (event as CustomEvent<{ checked: boolean; indeterminate: boolean }>).detail;
    });

    const input = el.shadowRoot?.querySelector('input');
    input?.click();
    await el.updateComplete;

    expect(el.checked).toBe(true);
    expect(detail).toEqual({ checked: true, indeterminate: false, value: 'on' });
  });

  it('coordinates mutually exclusive fusion-radio buttons by name', async () => {
    const a = document.createElement(FUSION_RADIO_TAG) as FusionRadio;
    a.name = 'tier';
    a.value = 'a';
    a.checked = true;

    const b = document.createElement(FUSION_RADIO_TAG) as FusionRadio;
    b.name = 'tier';
    b.value = 'b';

    document.body.append(a, b);
    await Promise.all([a.updateComplete, b.updateComplete]);

    b.shadowRoot?.querySelector('input')?.click();
    await Promise.all([a.updateComplete, b.updateComplete]);

    expect(b.checked).toBe(true);
    expect(a.checked).toBe(false);
  });

  it('toggles fusion-switch with selected and checked alias', async () => {
    const el = document.createElement(FUSION_SWITCH_TAG) as FusionSwitch;
    document.body.append(el);
    await el.updateComplete;

    let selected: boolean | undefined;
    el.addEventListener('fusion-change', (event) => {
      selected = (event as CustomEvent<{ selected: boolean }>).detail.selected;
    });

    el.shadowRoot?.querySelector('button')?.click();
    await el.updateComplete;

    expect(el.selected).toBe(true);
    expect(el.checked).toBe(true);
    expect(selected).toBe(true);
  });

  it('updates value and validates fusion-textinput', async () => {
    const el = document.createElement(FUSION_TEXTINPUT_TAG) as FusionTextInput;
    el.label = 'Email';
    el.required = true;
    document.body.append(el);
    await el.updateComplete;

    expect(el.reportValidity()).toBe(false);

    let lastValue = '';
    el.addEventListener('fusion-input', (event) => {
      lastValue = (event as CustomEvent<{ value: string }>).detail.value;
    });

    const input = el.shadowRoot?.querySelector('input') as HTMLInputElement;
    input.value = 'odin@equinor.com';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    expect(el.value).toBe('odin@equinor.com');
    expect(lastValue).toBe('odin@equinor.com');
    expect(el.checkValidity()).toBe(true);
  });

  it('updates value and shows char counter on fusion-textarea', async () => {
    const el = document.createElement(FUSION_TEXTAREA_TAG) as FusionTextArea;
    el.label = 'Notes';
    el.maxLength = 100;
    el.charCounter = true;
    document.body.append(el);
    await el.updateComplete;

    const textarea = el.shadowRoot?.querySelector('textarea') as HTMLTextAreaElement;
    textarea.value = 'Hello Fusion';
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    expect(el.value).toBe('Hello Fusion');
    expect(el.shadowRoot?.textContent).toContain('12 / 100');
  });

  it('forwards label clicks from fusion-formfield to slotted control', async () => {
    const field = document.createElement(FUSION_FORMFIELD_TAG) as FusionFormField;
    field.label = 'Enable notifications';
    const checkbox = document.createElement(FUSION_CHECKBOX_TAG) as FusionCheckbox;
    field.append(checkbox);
    document.body.append(field);
    await Promise.all([field.updateComplete, checkbox.updateComplete]);

    field.shadowRoot?.querySelector<HTMLElement>('.label')?.click();
    await checkbox.updateComplete;

    expect(checkbox.checked).toBe(true);
  });

  it('renders fusion-icon-button as button or anchor when href is set', async () => {
    const el = document.createElement(FUSION_ICON_BUTTON_TAG) as FusionIconButton;
    el.icon = 'settings';
    el.label = 'Settings';
    document.body.append(el);
    await el.updateComplete;

    let clicked = false;
    el.addEventListener('fusion-click', () => {
      clicked = true;
    });

    el.shadowRoot?.querySelector('button')?.click();
    expect(clicked).toBe(true);

    el.href = 'https://equinor.com';
    el.target = '_blank';
    await el.updateComplete;
    const anchor = el.shadowRoot?.querySelector('a');
    expect(anchor?.getAttribute('href')).toBe('https://equinor.com');
    expect(anchor?.getAttribute('rel')).toBe('noopener noreferrer');
  });
});
