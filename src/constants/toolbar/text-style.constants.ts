import type { ITextEditorOption } from '@/types/text-editor';

export const FONT_FAMILY_OPTIONS: ITextEditorOption[] = [
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Verdana', value: 'Verdana, sans-serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Times New Roman', value: 'Times New Roman, serif' },
  { label: 'Courier New', value: 'Courier New, monospace' },
];

export const FONT_SIZE_OPTIONS: ITextEditorOption[] = [
  { label: '12', value: '12px' },
  { label: '14', value: '14px' },
  { label: '16', value: '16px' },
  { label: '18', value: '18px' },
  { label: '20', value: '20px' },
  { label: '24', value: '24px' },
  { label: '32', value: '32px' },
  { label: '48', value: '48px' },
];

/*
 * The line height is set on an inline span, which can only make a line taller than its paragraph,
 * never shorter — so values below the usual 1.5 are left out, they would have no visible effect.
 */
export const LINE_HEIGHT_OPTIONS: ITextEditorOption[] = [
  { label: '1.5', value: '1.5' },
  { label: '2', value: '2' },
  { label: '2.5', value: '2.5' },
  { label: '3', value: '3' },
];

export const BACKGROUND_COLORS = [
  '#fff59d',
  '#ffcc80',
  '#ef9a9a',
  '#f48fb1',
  '#ce93d8',
  '#90caf9',
  '#80deea',
  '#a5d6a7',
  '#e0e0e0',
] as const;
