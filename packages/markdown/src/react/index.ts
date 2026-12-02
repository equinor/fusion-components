import { createComponent, type EventName } from '@lit/react';
import React from 'react';
import {
  defineFusionMarkdownEditor,
  FUSION_MARKDOWN_EDITOR_TAG,
  FusionMarkdownEditor,
} from '../editor/fusion-markdown-editor.js';
import {
  defineFusionMarkdownViewer,
  FUSION_MARKDOWN_VIEWER_TAG,
  FusionMarkdownViewer,
} from '../viewer/fusion-markdown-viewer.js';

export const MarkdownViewer = /* @__PURE__ */ (() => {
  defineFusionMarkdownViewer();
  return createComponent({
    tagName: FUSION_MARKDOWN_VIEWER_TAG,
    elementClass: FusionMarkdownViewer,
    react: React,
  });
})();

export const MarkdownEditor = /* @__PURE__ */ (() => {
  defineFusionMarkdownEditor();
  return createComponent({
    tagName: FUSION_MARKDOWN_EDITOR_TAG,
    elementClass: FusionMarkdownEditor,
    react: React,
    events: {
      onChange: 'change' as EventName<CustomEvent<{ value: string }>>,
      onMarkdownEvent: 'markdownEvent' as EventName<CustomEvent<FusionMarkdownEditor>>,
    },
  });
})();

export type {
  FusionMarkdownEditor,
  FusionMarkdownMenuItem,
  FusionMarkdownMenuSize,
} from '../editor/fusion-markdown-editor.js';
export type { FusionMarkdownViewer } from '../viewer/fusion-markdown-viewer.js';
