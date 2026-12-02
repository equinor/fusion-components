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

export const FUSION_MARKDOWN_EDITOR_TAG = 'fusion-markdown-editor' as const;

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
  | 'undo'
  | 'redo';

export type FusionMarkdownMenuSize = 'small' | 'medium' | 'large';

const DEFAULT_MENU_ITEMS: FusionMarkdownMenuItem[] = [
  'strong',
  'em',
  'bullet_list',
  'ordered_list',
  'blockquote',
  'code_block',
  'undo',
  'redo',
];

interface MenuButtonMeta {
  label: string;
  icon?: FusionIconName;
  text?: string;
}

const MENU_META: Record<FusionMarkdownMenuItem, MenuButtonMeta> = {
  strong: { label: 'Bold', icon: 'format_bold' },
  em: { label: 'Italic', text: 'I' },
  bullet_list: { label: 'Bulleted list', icon: 'format_list_bulleted' },
  ordered_list: { label: 'Numbered list', icon: 'format_list_numbered' },
  blockquote: { label: 'Quote', icon: 'format_quote' },
  code_block: { label: 'Code block', icon: 'code' },
  h1: { label: 'Heading 1', text: 'H1' },
  h2: { label: 'Heading 2', text: 'H2' },
  h3: { label: 'Heading 3', text: 'H3' },
  paragraph: { label: 'Paragraph', icon: 'title' },
  undo: { label: 'Undo', icon: 'undo' },
  redo: { label: 'Redo', icon: 'redo' },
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
    case 'undo':
      return undo;
    case 'redo':
      return redo;
  }
}

export class FusionMarkdownEditor extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--fusion-font-family, 'Equinor', sans-serif);
      color: var(--fusion-text-color, #3d3d3d);
    }

    .container {
      border: 1px solid var(--fusion-border-color, #dcdcdc);
      border-radius: var(--fusion-radius-sm, 4px);
      background: var(--fusion-surface-bg, #ffffff);
      overflow: hidden;
      transition: border-color 120ms ease, box-shadow 120ms ease;
    }

    .container.focused {
      border-color: var(--fusion-primary-color, #007079);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--fusion-primary-color, #007079) 18%, transparent);
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem;
      padding: 0.375rem 0.5rem;
      background: var(--fusion-surface-subtle, #f7f7f7);
      border-bottom: 1px solid var(--fusion-border-color, #dcdcdc);
    }

    .toolbar-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 1.75rem;
      height: 1.75rem;
      padding: 0 0.375rem;
      border: 1px solid transparent;
      border-radius: var(--fusion-radius-sm, 4px);
      background: transparent;
      color: var(--fusion-text-color, #3d3d3d);
      font: inherit;
      font-size: 0.8125rem;
      font-weight: 600;
      cursor: pointer;
    }

    :host([menu-size='small']) .toolbar-btn {
      min-width: 1.5rem;
      height: 1.5rem;
      font-size: 0.75rem;
    }

    :host([menu-size='large']) .toolbar-btn {
      min-width: 2.125rem;
      height: 2.125rem;
      font-size: 0.875rem;
    }

    .toolbar-btn:hover:not(:disabled) {
      background: var(--eds_interactive_primary__hover_alt, #deedee);
      color: var(--fusion-primary-color, #007079);
    }

    .toolbar-btn:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    .editor-host {
      padding: 0.75rem 0.875rem;
      min-height: var(--fusion-markdown-editor-min-height, 140px);
      cursor: text;
    }

    .editor-host .ProseMirror {
      outline: none;
      min-height: inherit;
      line-height: 1.55;
      font-size: 0.9375rem;
    }

    .editor-host .ProseMirror p {
      margin: 0.4em 0;
    }

    .editor-host .ProseMirror > :first-child {
      margin-top: 0;
    }

    .editor-host .ProseMirror blockquote {
      margin: 0.5em 0;
      padding-left: 0.875rem;
      border-left: 3px solid var(--fusion-primary-color, #007079);
      color: var(--fusion-text-subtle, #565656);
    }

    .editor-host .ProseMirror pre {
      background: #1e2429;
      color: #f4f6f8;
      padding: 0.625rem 0.75rem;
      border-radius: 4px;
      overflow-x: auto;
    }
  `;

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
                    ? html`<fusion-icon name=${meta.icon} size="16"></fusion-icon>`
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
