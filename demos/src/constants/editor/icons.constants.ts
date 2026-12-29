import { toLineIcon } from '../../utils/svg.utils';

import type { ToolbarIcons } from 'mui-tiptap-editor';

export const CUSTOM_ICONS: ToolbarIcons = {
  bold: toLineIcon('M7 4h6a4 4 0 0 1 0 8H7zM7 12h7a4 4 0 0 1 0 8H7z'),
  italic: toLineIcon('M10 4h8M6 20h8M15 4L9 20'),
  underline: toLineIcon('M7 4v7a5 5 0 0 0 10 0V4M5 21h14'),
  link: toLineIcon('M9 15l6-6M10 6l2-2a5 5 0 0 1 7 7l-2 2M14 18l-2 2a5 5 0 0 1-7-7l2-2'),
  bulletList: toLineIcon('M9 6h11M9 12h11M9 18h11M4 6h.1M4 12h.1M4 18h.1'),
  undo: toLineIcon('M8 5L4 9l4 4M4 9h10a6 6 0 0 1 0 12h-3'),
  redo: toLineIcon('M16 5l4 4-4 4M20 9H10a6 6 0 0 0 0 12h3'),
};
