import { css, html, LitElement, type PropertyValues } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { marked } from 'marked';
import Prism from 'prismjs';
import 'prismjs/components/prism-bash.js';
import 'prismjs/components/prism-clike.js';
import 'prismjs/components/prism-csharp.js';
import 'prismjs/components/prism-css.js';
import 'prismjs/components/prism-json.js';
import 'prismjs/components/prism-typescript.js';
import 'prismjs/components/prism-yaml.js';

export const FUSION_MARKDOWN_VIEWER_TAG = 'fwc-markdown-viewer' as const;

const DISALLOWED_TAGS = new Set(['script', 'iframe', 'object', 'embed']);

function sanitizeHtml(raw: string): string {
  if (typeof document !== 'undefined') {
    const template = document.createElement('template');
    template.innerHTML = raw;
    const walk = (node: ParentNode): void => {
      for (const el of Array.from(node.children)) {
        const tag = el.tagName.toLowerCase();
        if (DISALLOWED_TAGS.has(tag)) {
          el.remove();
          continue;
        }
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          if (name.startsWith('on')) {
            el.removeAttribute(attr.name);
          } else if (
            (name === 'href' || name === 'src' || name === 'xlink:href') &&
            /^\s*javascript:/i.test(attr.value)
          ) {
            el.setAttribute(attr.name, '#');
          }
        }
        walk(el);
      }
    };
    walk(template.content);
    return template.innerHTML;
  }

  return raw
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/(<[a-z][^>]*?)\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '$1');
}

/**
 * Sanitized Markdown viewer powered by Marked and Prism syntax highlighting.
 *
 * @element fwc-markdown-viewer
 * @slot - Fallback Markdown text used when `value` is not set.
 * @csspart content - Rendered HTML container.
 */
export class FusionMarkdownViewer extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      color: var(--eds-color-text-neutral-strong, #333);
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
      margin: 1.5rem 0 1rem 0;
      font-weight: 600;
      line-height: 1.25;
      color: var(--eds-color-text-neutral-strong, #333);
    }

    h1 {
      font-size: 2rem;
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #eaecef);
      padding-bottom: 0.3rem;
    }

    h2 {
      font-size: 1.5rem;
      border-bottom: 1px solid var(--eds-color-border-neutral-subtle, #eaecef);
      padding-bottom: 0.3rem;
    }

    h3 {
      font-size: 1.25rem;
    }

    h4 {
      font-size: 1rem;
    }

    h5 {
      font-size: 0.875rem;
    }

    h6 {
      font-size: 0.85rem;
      color: var(--eds-color-text-neutral-subtle, #6a737d);
    }

    p {
      margin: 1rem 0;
    }

    a {
      color: var(--eds-color-text-link, #0070a9);
      text-decoration: none;
    }

    a:hover {
      text-decoration: underline;
    }

    blockquote {
      margin: 1rem 0;
      padding: 0 1rem;
      color: var(--eds-color-text-neutral-subtle, #6a737d);
      border-left: 0.25rem solid var(--eds-color-border-neutral-medium, #dfe2e5);
    }

    hr {
      height: 0.25rem;
      margin: 2rem 0;
      background-color: var(--eds-color-border-neutral-subtle, #e1e4e8);
      border: 0;
    }

    ul,
    ol {
      margin: 1rem 0;
      padding-left: 2rem;
    }

    li {
      margin: 0.25rem 0;
    }

    code {
      font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
      font-size: 0.875rem;
      line-height: 1.4;
    }

    :not(pre) > code {
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--eds-color-text-neutral-strong, #333);
      border: 1px solid var(--eds-color-border-neutral-subtle, transparent);
      padding: 0.125rem 0.3rem;
      border-radius: 0.2rem;
      font-size: 0.9em;
    }

    pre {
      margin: 1rem 0;
      padding: 1rem;
      border-radius: 0.25rem;
      background-color: var(--eds-color-bg-neutral-canvas, #f5f5f5);
      color: var(--eds-color-text-neutral-strong, #333);
      border: 1px solid var(--eds-color-border-neutral-subtle, transparent);
      overflow-x: auto;
    }

    pre code {
      background: none;
      border: 0;
      padding: 0;
      color: inherit;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      border-spacing: 0;
      margin: 1rem 0;
      font-size: 0.875rem;
      line-height: 1.4;
    }

    th,
    td {
      border: 1px solid var(--eds-color-border-neutral-subtle, #e1e5e9);
      padding: 0.5rem 0.75rem;
      text-align: left;
      vertical-align: top;
    }

    th {
      background-color: var(--eds-color-bg-neutral-canvas, #f8f9fa);
      font-weight: 600;
      color: var(--eds-color-text-neutral-strong, #495057);
    }

    tr:nth-child(even) {
      background-color: var(--eds-color-bg-neutral-canvas, #f8f9fa);
    }

    tr:hover {
      background-color: var(--eds-color-bg-neutral-fill-muted-hover, #e9ecef);
    }

    .token.comment,
    .token.prolog,
    .token.doctype,
    .token.cdata {
      color: var(--eds-color-text-neutral-subtle, #708090);
    }

    .token.punctuation {
      color: var(--eds-color-text-neutral-subtle, #708090);
    }

    .token.property,
    .token.tag,
    .token.boolean,
    .token.number,
    .token.constant,
    .token.symbol,
    .token.deleted {
      color: var(--eds-color-text-danger-subtle, #a50827);
    }

    .token.selector,
    .token.attr-name,
    .token.string,
    .token.char,
    .token.builtin,
    .token.inserted {
      color: var(--eds-color-text-success-subtle, #20691f);
    }

    .token.operator,
    .token.entity,
    .token.url {
      color: var(--eds-color-text-warning-subtle, #7c4d00);
    }

    .token.atrule,
    .token.attr-value,
    .token.keyword {
      color: var(--eds-color-text-info-subtle, #0070a9);
    }

    .token.function,
    .token.class-name {
      color: var(--eds-color-text-accent-subtle, #006670);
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
      if (!langClass) {
        continue;
      }
      const lang = langClass.replace('language-', '');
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
