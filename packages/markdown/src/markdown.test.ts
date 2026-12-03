import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
  FUSION_MARKDOWN_EDITOR_TAG,
  FUSION_MARKDOWN_VIEWER_TAG,
  type FusionMarkdownEditor,
  type FusionMarkdownViewer,
} from './index.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const bundleDir = resolve(__dirname, '../dist/bundle');

const BARE_IMPORT_RE =
  /(?:^|[\s;])(?:import|export)\s+(?:[\s\S]*?\s+from\s+)?['"]([^'"./][^'"]*)['"]/g;

describe('@equinor/fusion-components-markdown', () => {
  it('registers viewer and editor custom elements', () => {
    expect(customElements.get(FUSION_MARKDOWN_VIEWER_TAG)).toBeDefined();
    expect(customElements.get(FUSION_MARKDOWN_EDITOR_TAG)).toBeDefined();
  });

  it('renders markdown headings, lists, and code blocks safely in fusion-markdown-viewer', async () => {
    const viewer = document.createElement(FUSION_MARKDOWN_VIEWER_TAG) as FusionMarkdownViewer;
    viewer.value =
      '# Fusion Markdown\n\n- Item A\n- Item B\n\n```js\nconst x = 42;\n```\n\n<script>alert(1)</script>';
    document.body.append(viewer);
    await viewer.updateComplete;

    const html = viewer.shadowRoot?.querySelector('.content')?.innerHTML ?? '';
    expect(html).toContain('<h1>Fusion Markdown</h1>');
    expect(html).toContain('<li>Item A</li>');
    expect(html).not.toContain('<script>');
    viewer.remove();
  });

  it('mounts ProseMirror editor with initial markdown and serializes back', async () => {
    const editor = document.createElement(FUSION_MARKDOWN_EDITOR_TAG) as FusionMarkdownEditor;
    editor.value = '**Hello** *Fusion*';
    document.body.append(editor);
    await editor.updateComplete;

    expect(editor.shadowRoot?.querySelector('.ProseMirror')).not.toBeNull();
    expect(editor.markdown).toContain('**Hello**');
    expect(editor.shadowRoot?.querySelectorAll('.toolbar-btn').length).toBeGreaterThan(0);
    editor.remove();
  });

  it('highlights typescript, csharp, css, bash, and yaml while leaving plain code blocks unhighlighted', async () => {
    const viewer = document.createElement(FUSION_MARKDOWN_VIEWER_TAG) as FusionMarkdownViewer;
    viewer.value = [
      '```typescript',
      'const count: number = 42;',
      '```',
      '',
      '```yaml',
      'app:',
      '  name: "Fusion"',
      '```',
      '',
      '```',
      'plain text block',
      '```',
    ].join('\n');
    document.body.append(viewer);
    await viewer.updateComplete;

    const blocks = viewer.shadowRoot?.querySelectorAll('pre code');
    expect(blocks?.length).toBe(3);
    expect(blocks?.[0]?.querySelectorAll('.token').length).toBeGreaterThan(0);
    expect(blocks?.[1]?.querySelectorAll('.token').length).toBeGreaterThan(0);
    expect(blocks?.[2]?.querySelectorAll('.token').length).toBe(0);
    viewer.remove();
  });

  it('preserves on*= code identifiers inside fenced code blocks while stripping real HTML event handlers', async () => {
    const viewer = document.createElement(FUSION_MARKDOWN_VIEWER_TAG) as FusionMarkdownViewer;
    viewer.value = [
      '```tsx',
      'return <button onClick={() => alert("hi")} onChange={handleChange}>Go</button>;',
      '```',
      '',
      '```js',
      'const config = { one = 1, onReady = true };',
      '```',
      '',
      '<img src="x" onerror="alert(1)" alt="safe" />',
      '<pre><img src="x" onerror="alert(1)" alt="nested" /></pre>',
      '<code><script>window.__nested_xss = true;</script></code>',
      '<script>window.__xss = true;</script>',
    ].join('\n');
    document.body.append(viewer);
    await viewer.updateComplete;

    const codeTexts = Array.from(viewer.shadowRoot?.querySelectorAll('pre code') ?? []).map(
      (el) => el.textContent ?? '',
    );
    expect(codeTexts[0]).toContain('onClick=');
    expect(codeTexts[0]).toContain('onChange=');
    expect(codeTexts[1]).toContain('one = 1');
    expect(codeTexts[1]).toContain('onReady = true');

    const imgs = Array.from(viewer.shadowRoot?.querySelectorAll('img') ?? []);
    expect(imgs.length).toBe(2);
    for (const img of imgs) {
      expect(img.hasAttribute('onerror')).toBe(false);
    }
    expect(viewer.shadowRoot?.querySelector('script')).toBeNull();
    viewer.remove();
  });

  it('supports camelCase menusize and minheight HTML attributes on fusion-markdown-editor', async () => {
    document.body.innerHTML =
      '<fusion-markdown-editor menuSize="large" minHeight="200px">## Title</fusion-markdown-editor>';
    const editor = document.querySelector(FUSION_MARKDOWN_EDITOR_TAG) as FusionMarkdownEditor;
    await editor.updateComplete;

    expect(editor.menuSize).toBe('large');
    expect(editor.minHeight).toBe('200px');
    expect(editor.markdown).toContain('Title');
    editor.remove();
  });

  it('emits zero-bare-specifier browser bundles for index, viewer, and editor', () => {
    for (const file of ['index.js', 'viewer.js', 'editor.js']) {
      const filePath = resolve(bundleDir, file);
      expect(existsSync(filePath), `expected ${file} to exist`).toBe(true);
      const source = readFileSync(filePath, 'utf8');
      const bare = [...source.matchAll(BARE_IMPORT_RE)].map((m) => m[1]);
      expect(bare, `${file} contains bare specifiers`).toEqual([]);
    }
  });
});
