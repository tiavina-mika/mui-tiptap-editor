import { SCREENS } from '../constants/screen/screens.constants';

import type { EditorSettings, Lang, Localized, Screen, TextSetting } from '../types/demo.type';

const TEXT_SETTINGS: TextSetting[] = ['label', 'placeholder', 'helperText', 'error'];

const isLocalized = (value: unknown): value is Localized =>
  typeof value === 'object' && value !== null && 'fr' in value && 'en' in value;

export const findScreen = (id: string) => SCREENS.find((screen) => screen.id === id);

export const getSample = (screen: Screen, lang: Lang) => screen.sample?.[lang] ?? '';

/** The settings a screen starts with, its texts being in the chosen language. */
export const getInitialSettings = (screen: Screen, lang: Lang): EditorSettings =>
  Object.fromEntries(
    Object.entries(screen.settings).map(([name, value]) => [
      name,
      isLocalized(value) ? value[lang] : value,
    ]),
  );

export const removeSetting = (settings: EditorSettings, name: keyof EditorSettings): EditorSettings =>
  Object.fromEntries(Object.entries(settings).filter(([key]) => key !== name));

/** The samples follow the language, while the texts typed for another purpose stay as they are. */
export const translateSettings = (
  settings: EditorSettings,
  screen: Screen,
  lang: Lang,
): EditorSettings => {
  const initial = getInitialSettings(screen, lang);
  const names = TEXT_SETTINGS.filter((name) => settings[name] && initial[name]);

  return { ...settings, ...Object.fromEntries(names.map((name) => [name, initial[name]])) };
};
