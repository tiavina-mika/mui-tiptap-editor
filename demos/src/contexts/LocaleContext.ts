import { createContext } from 'react';

import { DEFAULT_LANG } from '../constants/demo/demo.constants';

import type { Lang } from '../types/demo.type';

export const LocaleContext = createContext<Lang>(DEFAULT_LANG);
