import { EN_TOOLTIPS, FR_LABELS, SHORTCUTS } from '../constants/editor/labels.constants';

import type { Lang, SkinId } from '../types/demo.type';
import type { ILabels } from 'mui-tiptap-editor';

type ShortcutName = keyof typeof SHORTCUTS;

const addShortcuts = (labels?: ILabels): ILabels => {
  const names = Object.keys(SHORTCUTS) as ShortcutName[];
  const tooltips = names.map((name) => [
    name,
    `${labels?.toolbar?.[name] || EN_TOOLTIPS[name]} (${SHORTCUTS[name]})`,
  ]);

  return { ...labels, toolbar: { ...labels?.toolbar, ...Object.fromEntries(tooltips) } };
};

const DOC_LABELS: Record<Lang, ILabels> = { fr: addShortcuts(FR_LABELS), en: addShortcuts() };

/** The labels of the editor. Only the "Documents" skin shows the shortcuts in its tooltips. */
export const getLabels = (lang: Lang, skin: SkinId) => {
  if (skin === 'doc') return DOC_LABELS[lang];

  return lang === 'fr' ? FR_LABELS : undefined;
};
