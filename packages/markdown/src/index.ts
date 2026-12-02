import { defineFusionMarkdownEditor } from './editor/fusion-markdown-editor.js';
import { defineFusionMarkdownViewer } from './viewer/fusion-markdown-viewer.js';

export {
  defineFusionMarkdownEditor,
  FUSION_MARKDOWN_EDITOR_TAG,
  FusionMarkdownEditor,
  type FusionMarkdownMenuItem,
  type FusionMarkdownMenuSize,
} from './editor/fusion-markdown-editor.js';
export {
  defineFusionMarkdownViewer,
  FUSION_MARKDOWN_VIEWER_TAG,
  FusionMarkdownViewer,
} from './viewer/fusion-markdown-viewer.js';

export function defineAllMarkdownComponents(): void {
  defineFusionMarkdownViewer();
  defineFusionMarkdownEditor();
}

defineAllMarkdownComponents();
