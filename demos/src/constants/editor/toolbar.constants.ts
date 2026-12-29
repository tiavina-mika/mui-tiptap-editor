import type { IEditorToolbar } from 'mui-tiptap-editor';

export const ALL_TOOLS: IEditorToolbar[] = [
  'heading', 'fontFamily', 'fontSize', 'lineHeight', 'bold', 'italic', 'strike', 'underline',
  'color', 'backgroundColor', 'highlight', 'align', 'bulletList', 'orderedList', 'taskList',
  'link', 'image', 'mention', 'table', 'blockquote', 'horizontalRule', 'codeBlock', 'code',
  'youtube', 'history',
];

/** the toolbar of the editor when it receives no `toolbar` prop: these tools are left out */
const OPT_IN_TOOLS: IEditorToolbar[] = [
  'fontFamily', 'fontSize', 'lineHeight', 'backgroundColor', 'horizontalRule', 'highlight', 'taskList',
];

export const DEFAULT_TOOLS = ALL_TOOLS.filter((tool) => !OPT_IN_TOOLS.includes(tool));

export const SHORT_TOOLS: IEditorToolbar[] = ['bold', 'italic', 'underline', 'link', 'bulletList'];

export const WRITE_TOOLS: IEditorToolbar[] = [
  'heading', 'bold', 'italic', 'underline', 'highlight', 'bulletList', 'orderedList', 'link',
  'image', 'blockquote', 'history',
];

export const TOOLBAR_PRESETS = {
  short: SHORT_TOOLS,
  default: DEFAULT_TOOLS,
  all: ALL_TOOLS,
};
