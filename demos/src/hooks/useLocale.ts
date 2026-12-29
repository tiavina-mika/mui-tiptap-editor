import { useContext } from 'react';

import { MESSAGES } from '../constants/demo/messages.constants';
import { LocaleContext } from '../contexts/LocaleContext';

/** The chosen language, with the texts of the demo in it. */
export const useLocale = () => {
  const lang = useContext(LocaleContext);

  return { lang, messages: MESSAGES[lang] };
};
