import { defineFusionIcon, type FusionIconName } from '@equinor/fusion-components-web/icon';
import { css, html, LitElement, nothing, type PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { baseKeymap, setBlockType, toggleMark, wrapIn } from 'prosemirror-commands';
import { history, redo, undo } from 'prosemirror-history';
import { keymap } from 'prosemirror-keymap';
import { defaultMarkdownParser, defaultMarkdownSerializer, schema } from 'prosemirror-markdown';
import { liftListItem, splitListItem, wrapInList } from 'prosemirror-schema-list';
import { type Command, EditorState, TextSelection, type Transaction } from 'prosemirror-state';
import { EditorView } from 'prosemirror-view';

export const FUSION_MARKDOWN_EDITOR_TAG = 'fwc-markdown-editor' as const;

export type FusionMarkdownMenuItem =
  | 'strong'
  | 'em'
  | 'bullet_list'
  | 'ordered_list'
  | 'blockquote'
  | 'code_block'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'paragraph'
  | 'tx'
  | 'undo'
  | 'redo';

export type FusionMarkdownMenuSize = 'small' | 'medium' | 'large';

const DEFAULT_MENU_ITEMS: FusionMarkdownMenuItem[] = [
  'strong',
  'em',
  'bullet_list',
  'ordered_list',
];

interface MenuButtonMeta {
  label: string;
  icon?: FusionIconName;
  text?: string;
}

const MENU_META: Record<FusionMarkdownMenuItem, MenuButtonMeta> = {
  strong: { label: 'Bold', icon: 'format_bold' },
  em: { label: 'Italic', icon: 'format_italics' },
  bullet_list: { label: 'Bulleted list', icon: 'format_list_bulleted' },
  ordered_list: { label: 'Numbered list', icon: 'format_list_numbered' },
  blockquote: { label: 'Quote', icon: 'format_quote' },
  code_block: { label: 'Code block', icon: 'code' },
  h1: { label: 'Heading 1', text: 'H1' },
  h2: { label: 'Heading 2', text: 'H2' },
  h3: { label: 'Heading 3', text: 'H3' },
  paragraph: { label: 'Paragraph', text: 'p' },
  tx: { label: 'Clear formatting', icon: 'format_clear' },
  undo: { label: 'Undo', icon: 'undo' },
  redo: { label: 'Redo', icon: 'redo' },
};

const clearAllFormatting: Command = (state, dispatch) => {
  const { from, to } = state.selection;
  if (dispatch) {
    const tr = state.tr.removeMark(from, to);
    if (schema.nodes.paragraph) {
      tr.setBlockType(from, to, schema.nodes.paragraph);
    }
    dispatch(tr);
  }
  return true;
};

function commandForItem(item: FusionMarkdownMenuItem): Command | null {
  switch (item) {
    case 'strong':
      return schema.marks.strong ? toggleMark(schema.marks.strong) : null;
    case 'em':
      return schema.marks.em ? toggleMark(schema.marks.em) : null;
    case 'bullet_list':
      return schema.nodes.bullet_list ? wrapInList(schema.nodes.bullet_list) : null;
    case 'ordered_list':
      return schema.nodes.ordered_list ? wrapInList(schema.nodes.ordered_list) : null;
    case 'blockquote':
      return schema.nodes.blockquote ? wrapIn(schema.nodes.blockquote) : null;
    case 'code_block':
      return schema.nodes.code_block ? setBlockType(schema.nodes.code_block) : null;
    case 'h1':
      return schema.nodes.heading ? setBlockType(schema.nodes.heading, { level: 1 }) : null;
    case 'h2':
      return schema.nodes.heading ? setBlockType(schema.nodes.heading, { level: 2 }) : null;
    case 'h3':
      return schema.nodes.heading ? setBlockType(schema.nodes.heading, { level: 3 }) : null;
    case 'paragraph':
      return schema.nodes.paragraph ? setBlockType(schema.nodes.paragraph) : null;
    case 'tx':
      return clearAllFormatting;
    case 'undo':
      return undo;
    case 'redo':
      return redo;
  }
}

/**
 * Rich Markdown editor powered by ProseMirror with an EDS-styled formatting toolbar.
 *
 * @element fwc-markdown-editor
 * @fires markdownEvent - Fired on document updates with the editor instance as detail.
 * @fires change - Fired on document updates with `{ value }` serialized Markdown.
 * @csspart container - Outer editor frame.
 * @csspart toolbar - Formatting toolbar container.
 * @csspart editor - ProseMirror editable surface host.
 */
export class FusionMarkdownEditor extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--fusion-font-family, 'Equinor', sans-serif);
      --editor-color-text: var(--eds-color-text-neutral-strong, #1d1d1d);
      --editor-color-muted: var(--eds-color-text-neutral-subtle, #6f6f6f);
      --editor-border-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      --editor-border-color-active: var(--eds-color-bg-accent-fill-emphasis-default, #007079);
      --editor-divider-color: var(--eds-color-border-neutral-subtle, #dcdcdc);
      --editor-button-disabled-color: var(--eds-color-text-disabled, #bebebe);
      --editor-button-hover-color: var(--eds-color-text-accent-subtle, #004f55);
      --editor-button-hover-background: var(--eds-color-bg-accent-fill-muted-hover, #deedee);
      --editor-button-active-color: var(--eds-color-text-neutral-strong, #3d3d3d);
      --editor-button-active-background: var(--eds-color-bg-accent-fill-muted-default, #e6faec);
      color: var(--editor-color-text);
      cursor: auto;
    }

    :host([menu-size='small']),
    :host([menusize='small']) {
      --content-resize: 0.75;
    }
    :host([menu-size='medium']),
    :host([menusize='medium']) {
      --content-resize: 1;
    }
    :host([menu-size='large']),
    :host([menusize='large']) {
      --content-resize: 1.35;
    }

    .container {
      height: 100%;
      border: 1px solid var(--editor-border-color);
      border-radius: 4px;
      padding: 8px;
      background: var(--eds-color-bg-neutral-surface, #ffffff);
      box-sizing: border-box;
    }

    .container.focused {
      border-color: var(--editor-border-color-active);
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      background: none;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--editor-divider-color);
      color: var(--editor-color-muted);
    }

    .toolbar-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 5px;
      margin-right: 5px;
      width: calc(34px * var(--content-resize, 1));
      background: none;
      border: none;
      border-radius: 4px;
      color: inherit;
      cursor: pointer;
      font-family: Equinor, sans-serif;
      font-size: calc(18px * var(--content-resize, 1));
      font-weight: 600;
      --fusion-icon-size: calc(18px * var(--content-resize, 1));
    }

    .toolbar-btn:hover:not(:disabled) {
      color: var(--editor-button-hover-color);
      background: var(--editor-button-hover-background);
    }

    .toolbar-btn:disabled {
      color: var(--editor-button-disabled-color);
      cursor: not-allowed;
    }

    .editor-host {
      padding: 0.5rem;
      min-height: var(--fusion-markdown-editor-min-height, 64px);
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      min-width: 0;
      cursor: text;
    }

    .editor-host .ProseMirror {
      color: var(--editor-color-text);
      caret-color: var(--editor-border-color-active);
      padding: 0.5rem;
      white-space: pre-wrap;
      overflow-wrap: break-word;
      min-width: 0;
      max-width: 100%;
      outline: none;
      min-height: inherit;
      line-height: 1.5;
      font-size: 16px;
    }

    .editor-host .ProseMirror p {
      font-size: 16px;
      margin: 0.5rem 0;
    }

    .editor-host .ProseMirror > :first-child {
      margin-top: 0;
    }

    .editor-host .ProseMirror p:last-child {
      margin-bottom: 0;
    }

    .editor-host .ProseMirror a {
      color: var(--eds-color-text-link, #0070a9);
    }

    .editor-host .ProseMirror hr {
      border: 0;
      border-top: 1px solid var(--editor-divider-color);
      margin: 1rem 0;
    }

    .editor-host .ProseMirror blockquote {
      margin: 0.5em 0;
      padding-left: 0.875rem;
      border-left: 3px solid var(--editor-border-color-active);
      color: var(--editor-color-muted);
    }

    .editor-host .ProseMirror :not(pre) > code {
      background: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--editor-color-text);
      border: 1px solid var(--editor-border-color);
      padding: 0.1rem 0.3rem;
      border-radius: 3px;
      font-family: ui-monospace, 'SFMono-Regular', Menlo, Monaco, monospace;
      font-size: 0.875em;
    }

    .editor-host .ProseMirror pre {
      max-width: 100%;
      white-space: pre;
      background: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--editor-color-text);
      border: 1px solid var(--editor-border-color);
      padding: 0.625rem 0.75rem;
      border-radius: 4px;
      overflow-x: auto;
    }

    .editor-host .ProseMirror pre code {
      background: none;
      border: 0;
      padding: 0;
      color: inherit;
    }

    .toolbar-btn fwc-icon {
      width: calc(18px * var(--content-resize, 1));
      height: calc(18px * var(--content-resize, 1));
    }
  `;

  static override get observedAttributes(): string[] {
    return [...super.observedAttributes, 'menusize', 'minheight', 'menuitems'];
  }

  override attributeChangedCallback(
    name: string,
    oldVal: string | null,
    newVal: string | null,
  ): void {
    if (name === 'menusize' && newVal) {
      this.menuSize = newVal as FusionMarkdownMenuSize;
    } else if (name === 'minheight') {
      this.minHeight = newVal ?? undefined;
    } else if (name === 'menuitems') {
      this.menuItems = newVal
        ? (newVal
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean) as FusionMarkdownMenuItem[])
        : DEFAULT_MENU_ITEMS;
    }
    super.attributeChangedCallback(name, oldVal, newVal);
  }

  @property({
    type: Array,
    attribute: 'menu-items',
    converter: {
      fromAttribute: (attr) =>
        attr
          ? (attr
              .split(',')
              .map((s) => s.trim())
              .filter(Boolean) as FusionMarkdownMenuItem[])
          : DEFAULT_MENU_ITEMS,
    },
  })
  menuItems: FusionMarkdownMenuItem[] = DEFAULT_MENU_ITEMS;

  @property({ type: String, reflect: true, attribute: 'menu-size' })
  menuSize: FusionMarkdownMenuSize = 'medium';

  @property({ type: String, reflect: true, attribute: 'min-height' })
  minHeight?: string;

  @property({ type: String })
  value = '';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @state()
  private focused = false;

  @query('.editor-host')
  private editorHost?: HTMLDivElement;

  private view?: EditorView;
  private internalValue = '';

  get markdown(): string {
    if (!this.view) {
      return this.value;
    }
    return defaultMarkdownSerializer.serialize(this.view.state.doc);
  }

  set markdown(next: string) {
    this.value = next;
    this.applyExternalMarkdown(next);
  }

  get state(): EditorState | undefined {
    return this.view?.state;
  }

  protected override firstUpdated(): void {
    if (!this.value && this.textContent?.trim()) {
      this.value = this.textContent.trim();
      this.textContent = '';
    }
    this.mountEditor();
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('value') && this.value !== this.internalValue && this.view) {
      this.applyExternalMarkdown(this.value);
    }
    if (changed.has('disabled') && this.view) {
      this.view.setProps({ editable: () => !this.disabled });
    }
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this.view?.destroy();
    this.view = undefined;
  }

  private mountEditor(): void {
    if (!this.editorHost || this.view) {
      return;
    }
    const keyBindings: Record<string, Command> = {
      'Mod-z': undo,
      'Shift-Mod-z': redo,
      'Mod-y': redo,
    };
    if (schema.marks.strong) {
      keyBindings['Mod-b'] = toggleMark(schema.marks.strong);
    }
    if (schema.marks.em) {
      keyBindings['Mod-i'] = toggleMark(schema.marks.em);
    }
    if (schema.nodes.list_item) {
      keyBindings.Enter = splitListItem(schema.nodes.list_item);
      keyBindings['Shift-Tab'] = liftListItem(schema.nodes.list_item);
    }

    const doc = defaultMarkdownParser.parse(this.value || '');
    const editorState = EditorState.create({
      schema,
      doc,
      plugins: [history(), keymap(keyBindings), keymap(baseKeymap)],
    });

    this.internalValue = this.value;
    this.view = new EditorView(this.editorHost, {
      state: editorState,
      editable: () => !this.disabled,
      dispatchTransaction: (tr: Transaction) => this.handleTransaction(tr),
      handleDOMEvents: {
        focus: () => {
          this.focused = true;
          return false;
        },
        blur: () => {
          this.focused = false;
          return false;
        },
      },
    });
  }

  private applyExternalMarkdown(next: string): void {
    if (!this.view) {
      return;
    }
    const parsed = defaultMarkdownParser.parse(next || '');
    const tr = this.view.state.tr;
    tr.setSelection(TextSelection.create(tr.doc, 0, tr.doc.content.size));
    tr.replaceSelectionWith(parsed);
    this.internalValue = next;
    this.view.updateState(this.view.state.apply(tr));
  }

  private handleTransaction(tr: Transaction): void {
    if (!this.view) {
      return;
    }
    const nextState = this.view.state.apply(tr);
    this.view.updateState(nextState);
    if (tr.docChanged) {
      const serialized = defaultMarkdownSerializer.serialize(nextState.doc);
      this.internalValue = serialized;
      this.value = serialized;
      this.dispatchEvent(
        new CustomEvent('markdownEvent', { detail: this, bubbles: true, composed: true }),
      );
      this.dispatchEvent(
        new CustomEvent('change', {
          detail: { value: serialized },
          bubbles: true,
          composed: true,
        }),
      );
    }
  }

  private runMenuItem(item: FusionMarkdownMenuItem): void {
    if (!this.view || this.disabled) {
      return;
    }
    const cmd = commandForItem(item);
    if (cmd) {
      cmd(this.view.state, this.view.dispatch, this.view);
      this.view.focus();
    }
  }

  override render() {
    const styleAttr = this.minHeight
      ? `--fusion-markdown-editor-min-height: ${this.minHeight}`
      : undefined;

    return html`
      <div class="container ${this.focused ? 'focused' : ''}" part="container" style=${styleAttr ?? nothing}>
        <div class="toolbar" part="toolbar" role="toolbar" aria-label="Markdown formatting">
          ${this.menuItems.map((item) => {
            const meta = MENU_META[item];
            if (!meta) {
              return nothing;
            }
            return html`
              <button
                type="button"
                class="toolbar-btn"
                title=${meta.label}
                aria-label=${meta.label}
                ?disabled=${this.disabled}
                @mousedown=${(event: MouseEvent) => event.preventDefault()}
                @click=${() => this.runMenuItem(item)}
              >
                ${
                  meta.icon
                    ? html`<fwc-icon name=${meta.icon}></fwc-icon>`
                    : html`<span>${meta.text}</span>`
                }
              </button>
            `;
          })}
        </div>
        <div class="editor-host" part="editor"></div>
      </div>
    `;
  }
}

export function defineFusionMarkdownEditor(): void {
  defineFusionIcon();
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_MARKDOWN_EDITOR_TAG)) {
    customElements.define(FUSION_MARKDOWN_EDITOR_TAG, FusionMarkdownEditor);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_MARKDOWN_EDITOR_TAG]: FusionMarkdownEditor;
  }
}
