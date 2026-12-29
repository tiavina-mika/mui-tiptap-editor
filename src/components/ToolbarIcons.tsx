import type { ReactNode } from 'react';

/*
 * All the icons follow the same rules, so that they look like a single set:
 * - a 24px grid, drawn between 3 and 21 so that none looks bigger than the others
 * - a stroke of 2 with round ends, small details being plain instead of outlined
 * - a line below a letter or a tool is at y = 21, level with the bar of the color buttons
 * They are inline, so they take the color of their button in light and dark mode. Their size follows
 * the font size set by `Icon`.
 */
const draw = (children: ReactNode) => (
  <svg
    aria-hidden
    fill="none"
    height="1em"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth={2}
    viewBox="0 0 24 24"
    width="1em"
  >
    {children}
  </svg>
);

const path = (d: string) => draw(<path d={d} />);

const frame = (
  <rect
    height="18"
    rx="2"
    width="18"
    x="3"
    y="3"
  />
);

// text
export const BoldIcon = path('M7 4h6a4 4 0 0 1 0 8H7zM7 12h7a4 4 0 0 1 0 8H7z');
export const ItalicIcon = path('M10 4h8M6 20h8M14 4l-4 16');
export const StrikeIcon = path(
  'M17 7c-.7-1.9-2.6-3-5-3-2.8 0-5 1.5-5 4 0 1.9 1.2 3.1 3 4M7 17c.7 1.9 2.6 3 5 3 2.8 0 5-1.5 5-4' +
  ' 0-1.9-1.2-3.1-3-4M4 12h16'
);
export const UnderlineIcon = path('M7 3v7a5 5 0 0 0 10 0V3M5 21h14');
// the chosen color is displayed by the button as a bar below the icon
export const TextColorIcon = path('M6.5 16 12 3l5.5 13M8.5 11.5h7');
export const BackgroundColorIcon = draw(
  <>
    <path d="M7.5 3 16 11.5 10.5 17 5 11.5 10.5 6" />
    <path
      d="M5 11.5h11L10.5 17zM20 14c.7 1 1 1.5 1 2a1 1 0 0 1-2 0c0-.5.3-1 1-2z"
      fill="currentColor"
    />
  </>
);
export const HighlightIcon = draw(
  <>
    <path d="M15 3l5 5-7.5 7.5-5-5zM5 21h14" />
    <path d="M7.5 11.5V14l-2 2h4.5l1.5-1z" fill="currentColor" />
  </>
);
export const LineHeightIcon = path('M6 5v14M3 8l3-3 3 3M3 16l3 3 3-3M13 6h8M13 12h8M13 18h8');

// alignment
export const AlignLeftIcon = path('M3 6h18M3 12h12M3 18h14');
export const AlignCenterIcon = path('M3 6h18M6 12h12M5 18h14');
export const AlignRightIcon = path('M3 6h18M9 12h12M7 18h14');
export const AlignJustifyIcon = path('M3 6h18M3 12h18M3 18h18');

// lists
export const BulletListIcon = draw(
  <>
    <path d="M10 6h11M10 12h11M10 18h11" />
    <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01" strokeWidth={3} />
  </>
);
export const OrderedListIcon = draw(
  <>
    <path d="M10 6h11M10 12h11M10 18h11" />
    <path d="M3.5 4.5 5 3.5V9M3.2 15.8c.2-1.8 3.2-1.6 3.2.2 0 1.4-3.2 2.5-3.2 4.5h3.3" strokeWidth={1.5} />
  </>
);
export const TaskListIcon = path('M3 7l2 2 4-4M3 17l2 2 4-4M13 7h8M13 17h8');

// insertion
export const LinkIcon = path(
  'M10 14a4.5 4.5 0 0 0 6.4 0l3.3-3.3a4.5 4.5 0 0 0-6.4-6.4L12 5.6' +
  'M14 10a4.5 4.5 0 0 0-6.4 0l-3.3 3.3a4.5 4.5 0 0 0 6.4 6.4L12 18.4'
);
export const PictureIcon = draw(
  <>
    {frame}
    <path d="M8.5 8.5h.01" strokeWidth={3.5} />
    <path d="M21 15l-3.6-3.6a2 2 0 0 0-2.8 0L5 21" />
  </>
);
export const MentionIcon = draw(
  <>
    <circle cx="12" cy="12" r="3.5" />
    <path d="M15.5 8.5V13a2.75 2.75 0 0 0 5.5 0v-1a9 9 0 1 0-3.6 7.2" />
  </>
);
export const TableIcon = draw(
  <>
    {frame}
    <path d="M3 9h18M3 15h18M12 9v12" />
  </>
);
export const QuoteIcon = path(
  'M10 6H5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h5zM10 13c0 3-1.5 4.5-4.5 5' +
  'M21 6h-5a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h5zM21 13c0 3-1.5 4.5-4.5 5'
);
// a page cut in two, since a line alone looks like a minus sign
export const HorizontalRuleIcon = path(
  'M3 12h18M6 3v3a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V3M6 21v-3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v3'
);
export const CodeBlockIcon = draw(
  <>
    {frame}
    <path d="M10 9l-3 3 3 3M14 9l3 3-3 3" />
  </>
);
export const CodeIcon = path('M8 7l-5 5 5 5M16 7l5 5-5 5');
export const YoutubeIcon = draw(
  <>
    <rect
      height="14"
      rx="4"
      width="18"
      x="3"
      y="5"
    />
    <path d="M10.5 10v4l3.5-2z" fill="currentColor" />
  </>
);

// history
export const UndoIcon = path('M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11');
export const RedoIcon = path('M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13');

// menus, dialogs and blocks
export const ChevronDownIcon = path('M7 10l5 5 5-5');
export const CloseIcon = path('M6 6l12 12M18 6 6 18');
export const AddIcon = path('M12 5v14M5 12h14');
export const CheckIcon = path('M4 12.5l5 5L20 6.5');
export const CopyIcon = draw(
  <>
    <rect
      height="12"
      rx="2"
      width="12"
      x="9"
      y="9"
    />
    <path d="M5 15a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2" />
  </>
);
export const EditIcon = path('M16.5 3.5a2.83 2.83 0 0 1 4 4L8 20l-5 1 1-5z');
