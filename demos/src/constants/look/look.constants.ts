import docCss from '../../styles/skins/doc.css?raw';
import pressCss from '../../styles/skins/press.css?raw';
import softCss from '../../styles/skins/soft.css?raw';

import type { FontId, Localized, SkinId } from '../../types/demo.type';

/** Looks: only the class props of the editor and the MUI theme, nothing changes in the library. */
export const SKINS: Record<SkinId, { title: Localized; css: string }> = {
  doc: { title: { fr: 'Documents', en: 'Documents' }, css: docCss },
  origin: { title: { fr: 'Origine', en: 'Original' }, css: '' },
  soft: { title: { fr: 'Doux', en: 'Soft' }, css: softCss },
  press: { title: { fr: 'Éditorial', en: 'Editorial' }, css: pressCss },
};

export const COLORS: { value: string; title: Localized }[] = [
  { value: '#1976D2', title: { fr: 'Bleu MUI', en: 'MUI blue' } },
  { value: '#C2185B', title: { fr: 'Framboise', en: 'Raspberry' } },
  { value: '#00796B', title: { fr: 'Sarcelle', en: 'Teal' } },
  { value: '#C2410C', title: { fr: 'Brique', en: 'Brick' } },
  { value: '#3A3A2E', title: { fr: 'Encre', en: 'Ink' } },
];

export const FONTS: Record<FontId, { title: Localized; family: string }> = {
  grotesk: {
    title: { fr: 'Schibsted Grotesk', en: 'Schibsted Grotesk' },
    family: "'Schibsted Grotesk', system-ui, sans-serif",
  },
  roboto: {
    title: { fr: 'Roboto', en: 'Roboto' },
    family: 'Roboto, Helvetica, Arial, sans-serif',
  },
  literata: {
    title: { fr: 'Literata', en: 'Literata' },
    family: 'Literata, Georgia, serif',
  },
  system: {
    title: { fr: 'Celle du système', en: 'System font' },
    family: 'system-ui, sans-serif',
  },
};
