import { DEFAULT_LANG, DEFAULT_LOOK, STORAGE_KEY } from '../constants/demo/demo.constants';

import type { Lang, Look, ThemeMode } from '../types/demo.type';

export type Preferences = {
  lang: Lang;
  /** null follows the system */
  themeMode: ThemeMode | null;
  look: Look;
};

export const loadPreferences = (): Preferences => {
  const defaults: Preferences = { lang: DEFAULT_LANG, themeMode: null, look: DEFAULT_LOOK };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');

    return { ...defaults, ...saved, look: { ...DEFAULT_LOOK, ...saved.look } };
  } catch {
    // the storage can be blocked, or hold something else: the demo then starts with its defaults
    return defaults;
  }
};

export const savePreferences = (preferences: Preferences) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  } catch {
    // the storage can be blocked: the preferences then last as long as the page
  }
};
