import '@equinor/fusion-components-markdown';
import type { FusionMarkdownEditor } from '@equinor/fusion-components-markdown/editor';
import type { FusionMarkdownViewer } from '@equinor/fusion-components-markdown/viewer';
import type { DetailedHTMLProps, HTMLAttributes } from 'react';
import { useEffect, useRef, useState } from 'react';
import { ApiReference, type ApiSpec } from './ApiReference.tsx';
import { CodeTabs } from './CodeTabs.tsx';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'fwc-markdown-editor': DetailedHTMLProps<
        HTMLAttributes<FusionMarkdownEditor> & {
          'menu-size'?: 'small' | 'medium' | 'large';
          'min-height'?: string;
          'menu-items'?: string;
        },
        FusionMarkdownEditor
      >;
      'fwc-markdown-viewer': DetailedHTMLProps<
        HTMLAttributes<FusionMarkdownViewer>,
        FusionMarkdownViewer
      >;
    }
  }
}

const INITIAL_MARKDOWN = `# Fusion Markdown Package

Dedicated, isolated package for rich Markdown authoring and safe syntax-highlighted rendering.

- **ProseMirror editor** with configurable toolbar (\`menuItems\`, \`menuSize\`, \`minHeight\`)
- **Marked + Prism viewer** with DOM-based HTML sanitization (never corrupts code blocks!)

\`\`\`tsx
import '@equinor/fusion-components-markdown/viewer';

export function ReleaseNotes({ body }: { body: string }) {
  return <button onClick={() => console.log(body)}>Publish</button>;
}
\`\`\`

> Core packages (\`web\`, \`react\`, \`a2ui\`) never bundle ProseMirror or Prism unless you explicitly opt in.
`;

const MARKDOWN_API: ApiSpec = {
  props: [
    {
      prop: 'value',
      attr: 'value',
      type: 'string',
      defaultValue: "''",
      description: 'Markdown string rendered in viewer or loaded into editor.',
    },
    {
      prop: 'menuItems',
      attr: 'menu-items',
      type: 'FusionMarkdownMenuItem[] | string',
      defaultValue: 'strong,em,bullet_list,ordered_list',
      description: 'Toolbar commands enabled on <fwc-markdown-editor>.',
    },
    {
      prop: 'menuSize',
      attr: 'menu-size',
      type: "'small' | 'medium' | 'large'",
      defaultValue: "'medium'",
      description: 'Toolbar button scale on <fwc-markdown-editor>.',
    },
    {
      prop: 'minHeight',
      attr: 'min-height',
      type: 'string',
      defaultValue: "'200px'",
      description: 'Minimum ProseMirror content height.',
    },
  ],
  events: [
    {
      event: 'change',
      payload: '{ value: string }',
      description: 'Dispatched by <fwc-markdown-editor> when document content changes.',
    },
  ],
};

export function MarkdownPlayground() {
  const [markdown, setMarkdown] = useState(INITIAL_MARKDOWN);
  const [menuSize, setMenuSize] = useState<'small' | 'medium' | 'large'>('medium');
  const editorRef = useRef<FusionMarkdownEditor | null>(null);
  const viewerRef = useRef<FusionMarkdownViewer | null>(null);

  useEffect(() => {
    const editor = editorRef.current;
    if (!editor) {
      return;
    }
    if (!editor.value) {
      editor.value = INITIAL_MARKDOWN;
    }
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<string | { value?: string }>).detail;
      const next = typeof detail === 'string' ? detail : detail?.value;
      if (typeof next === 'string') {
        setMarkdown(next);
      }
    };
    editor.addEventListener('change', onChange);
    return () => editor.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (viewerRef.current) {
      viewerRef.current.value = markdown;
    }
  }, [markdown]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="doc-studio-grid">
        <div className="doc-studio-pane">
          <div className="doc-studio-pane__head">
            <span>
              Editor — <code>&lt;fwc-markdown-editor&gt;</code>
            </span>
            <fieldset className="doc-segmented" style={{ margin: 0 }} aria-label="Toolbar size">
              {(['small', 'medium', 'large'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className="doc-segmented__btn"
                  aria-pressed={menuSize === sz}
                  onClick={() => setMenuSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </fieldset>
          </div>
          <div className="doc-studio-pane__body">
            <fwc-markdown-editor
              ref={(node: FusionMarkdownEditor | null) => {
                editorRef.current = node;
                if (node && !node.value) {
                  node.value = markdown;
                }
              }}
              menu-size={menuSize}
              min-height="320px"
              menu-items="strong,em,bullet_list,ordered_list,blockquote,code_block,h1,h2,h3,tx"
            />
          </div>
        </div>

        <div className="doc-studio-pane doc-studio-pane--accent">
          <div className="doc-studio-pane__head">
            <span>
              Viewer — <code>&lt;fwc-markdown-viewer&gt;</code>
            </span>
            <span className="doc-pill doc-pill--accent">
              {markdown.trim().split(/\s+/).filter(Boolean).length} words · {markdown.length} chars
            </span>
          </div>
          <div className="doc-studio-pane__body">
            <fwc-markdown-viewer
              ref={(node: FusionMarkdownViewer | null) => {
                viewerRef.current = node;
                if (node) {
                  node.value = markdown;
                }
              }}
            />
          </div>
        </div>
      </div>

      <CodeTabs
        standalone
        tabs={[
          {
            id: 'html',
            label: 'HTML / Lit',
            language: 'html',
            code: `import '@equinor/fusion-components-markdown/editor';\nimport '@equinor/fusion-components-markdown/viewer';\n\n<fwc-markdown-editor\n  menu-size="${menuSize}"\n  min-height="320px"\n  menu-items="strong,em,bullet_list,ordered_list,blockquote,h1,h2,tx"\n></fwc-markdown-editor>\n\n<fwc-markdown-viewer></fwc-markdown-viewer>`,
          },
          {
            id: 'react',
            label: 'React (@equinor/fusion-components-markdown/react)',
            language: 'tsx',
            code: `import { MarkdownEditor, MarkdownViewer } from '@equinor/fusion-components-markdown/react';\n\nexport function NotesStudio({ value, onChange }) {\n  return (\n    <>\n      <MarkdownEditor value={value} menuSize="${menuSize}" minHeight="320px" onChange={(e) => onChange(e.detail.value)} />\n      <MarkdownViewer value={value} />\n    </>\n  );\n}`,
          },
          {
            id: 'bundle',
            label: 'Zero-Compile HTML',
            language: 'html',
            code: `<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/theme.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/markdown/editor.js"></script>\n<script type="module" src="https://cdn.jsdelivr.net/npm/@equinor/fusion-components@1/dist/markdown/viewer.js"></script>\n\n<fwc-theme>\n  <fwc-markdown-editor menu-size="${menuSize}" min-height="320px"></fwc-markdown-editor>\n  <fwc-markdown-viewer></fwc-markdown-viewer>\n</fwc-theme>`,
          },
        ]}
      />

      <ApiReference api={MARKDOWN_API} />
    </div>
  );
}
