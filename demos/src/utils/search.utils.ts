import type { Lang, Section } from '../types/demo.type';

/** Without accents, capitals or curly apostrophes, so that a search is easy to type. */
const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'").toLowerCase();

/** Keeps the screens whose section and title contain every word. */
export const filterSections = (sections: Section[], query: string, lang: Lang) => {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  return sections
    .map((section) => ({
      ...section,
      screens: section.screens.filter((screen) => {
        const text = normalize(`${section.title[lang]} ${screen.title[lang]}`);

        return words.every((word) => text.includes(word));
      }),
    }))
    .filter((section) => section.screens.length > 0);
};
