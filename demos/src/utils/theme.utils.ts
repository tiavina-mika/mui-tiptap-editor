import { FONTS } from '../constants/look/look.constants';
import { mixColors } from './color.utils';

import type { Look, ThemeMode } from '../types/demo.type';

/** The options of the MUI theme for a look, also displayed as code. */
export const getThemeOptions = (look: Look, mode: ThemeMode) => {
  const isDark = mode === 'dark';
  const paper = isDark ? '#1D1C16' : '#FFFFFF';

  return {
    cssVariables: true,
    palette: {
      mode,
      // lighter on a dark background, so that it stays readable
      primary: { main: isDark ? mixColors(look.color, '#FFFFFF', 0.45) : look.color },
      background: { paper, default: paper },
    },
    shape: { borderRadius: look.radius },
    typography: { fontFamily: FONTS[look.font].family },
  };
};
