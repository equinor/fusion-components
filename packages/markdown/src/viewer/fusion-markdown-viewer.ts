import { css, html, LitElement, type PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { marked } from 'marked';
import Prism from 'prismjs';

export const FUSION_MARKDOWN_VIEWER_TAG = 'fusion-markdown-viewer' as const;

function sanitizeHtml(raw: string): string {
  return raw
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(href|src)\s*=\s*(['"])\s*javascript:[^'"]*\2/gi, '$1=$2#$2');
}

export class FusionMarkdownViewer extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--fusion-font-family, 'Equinor', sans-serif);
      color: var(--fusion-text-color, #3d3d3d);
      font-size: 0.9375rem;
      line-height: 1.6;
    }

    slot {
      display: none;
    }

    .content > :first-child {
      margin-top: 0;
    }

    .content > :last-child {
      margin-bottom: 0;
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
      margin: 1.25em 0 0.5em;
      font-weight: 600;
      line-height: 1.3;
      color: var(--eds_text__static_icons__default, #3d3d3d);
    }

    h1 {
      font-size: 1.75rem;
    }

    h2 {
      font-size: 1.375rem;
      border-bottom: 1px solid var(--fusion-border-color, #dcdcdc);
      padding-bottom: 0.25rem;
    }

    h3 {
      font-size: 1.125rem;
    }

    p {
      margin: 0.625em 0;
    }

    a {
      color: var(--fusion-primary-color, #007079);
      text-decoration: underline;
    }

    blockquote {
      margin: 0.75em 0;
      padding: 0.5rem 1rem;
      border-left: 3px solid var(--fusion-primary-color, #007079);
      background: var(--fusion-surface-subtle, #f7f7f7);
      color: var(--fusion-text-subtle, #565656);
    }

    ul,
    ol {
      margin: 0.625em 0;
      padding-left: 1.5rem;
    }

    code {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 0.875em;
      background: var(--fusion-surface-subtle, #f7f7f7);
      border-radius: 3px;
      padding: 0.125em 0.35em;
    }

    pre {
      margin: 0.75em 0;
      padding: 0.875rem 1rem;
      border-radius: var(--fusion-radius-sm, 4px);
      background: #1e2429;
      color: #f4f6f8;
      overflow-x: auto;
    }

    pre code {
      background: transparent;
      padding: 0;
      color: inherit;
      font-size: 0.85rem;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin: 0.75em 0;
      font-size: 0.875rem;
    }

    th,
    td {
      border: 1px solid var(--fusion-border-color, #dcdcdc);
      padding: 0.5rem 0.75rem;
      text-align: left;
    }

    th {
      background: var(--fusion-surface-subtle, #f7f7f7);
      font-weight: 600;
    }

    .token.comment,
    .token.prolog,
    .token.doctype,
    .token.cdata {
      color: #8b949e;
    }

    .token.keyword,
    .token.operator {
      color: #79c0ff;
    }

    .token.string,
    .token.attr-value {
      color: #a5d6ff;
    }

    .token.function,
    .token.class-name {
      color: #d2a8ff;
    }

    .token.number,
    .token.boolean {
      color: #ffa657;
    }
  `;

  @property({ type: String })
  value = '';

  @state()
  private renderedHtml = '';

  @query('slot')
  private mainSlot?: HTMLSlotElement;

  protected override willUpdate(changed: PropertyValues<this>): void {
    if (changed.has('value')) {
      const parsed = marked.parse(this.value || '', { async: false });
      this.renderedHtml = sanitizeHtml(typeof parsed === 'string' ? parsed : '');
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    if (changed.has('value')) {
      this.highlightCodeBlocks();
    }
  }

  private highlightCodeBlocks(): void {
    const root = this.shadowRoot?.querySelector('.content');
    if (!root) {
      return;
    }
    const blocks = root.querySelectorAll('pre code');
    for (const block of blocks) {
      const langClass = Array.from(block.classList).find((c) => c.startsWith('language-'));
      const lang = langClass ? langClass.replace('language-', '') : 'javascript';
      const grammar = Prism.languages[lang] ?? Prism.languages.javascript;
      if (grammar && block.textContent) {
        block.innerHTML = Prism.highlight(block.textContent, grammar, lang);
      }
    }
  }

  private handleSlotChange(): void {
    const nodes = this.mainSlot?.assignedNodes({ flatten: true }) ?? [];
    const text = nodes
      .map((node) => node.textContent ?? '')
      .join('')
      .trim();
    if (text && !this.value) {
      this.value = text;
    }
  }

  override render() {
    return html`
      <slot @slotchange=${this.handleSlotChange}></slot>
      <div class="content" part="content">${unsafeHTML(this.renderedHtml)}</div>
    `;
  }
}

export function defineFusionMarkdownViewer(): void {
  if (typeof customElements !== 'undefined' && !customElements.get(FUSION_MARKDOWN_VIEWER_TAG)) {
    customElements.define(FUSION_MARKDOWN_VIEWER_TAG, FusionMarkdownViewer);
  }
}

declare global {
  interface HTMLElementTagNameMap {
    [FUSION_MARKDOWN_VIEWER_TAG]: FusionMarkdownViewer;
  }
}
