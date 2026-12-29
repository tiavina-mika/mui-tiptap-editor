import { useEffect, useState } from 'react';

import { DARK_SCHEME_QUERY } from '../constants/demo/demo.constants';
import { loadPreferences, type Preferences, savePreferences } from '../utils/preferences.utils';
import { useMediaQuery } from './useMediaQuery';

import type { Lang, Look, ThemeMode } from '../types/demo.type';

/** The language, the theme and the look, kept between two visits. */
export const usePreferences = () => {
  const [preferences, setPreferences] = useState(loadPreferences);
  const isSystemDark = useMediaQuery(DARK_SCHEME_QUERY);

  const { lang, look, themeMode } = preferences;
  const mode: ThemeMode = themeMode ?? (isSystemDark ? 'dark' : 'light');

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
  }, [mode]);

  // saved only once something is chosen: until then a visitor follows the defaults
  const change = (value: Partial<Preferences>) => {
    const next = { ...preferences, ...value };

    setPreferences(next);
    savePreferences(next);
  };

  const changeLang = (value: Lang) => change({ lang: value });

  const toggleTheme = () => change({ themeMode: mode === 'dark' ? 'light' : 'dark' });

  const changeLook = (value: Partial<Look>) => change({ look: { ...look, ...value } });

  return { lang, look, mode, changeLang, toggleTheme, changeLook };
};
