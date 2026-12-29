import { useInsertionEffect } from 'react';

import { getSkinCss } from '../utils/skin.utils';

import type { SkinId } from '../types/demo.type';

/**
 * Created with the module, before anything is rendered: the skin then comes after the styles of the
 * library but before those of MUI, as the stylesheet of an application does.
 */
const skinElement = document.head.appendChild(document.createElement('style'));

export const useSkinStyle = (skin: SkinId) => {
  useInsertionEffect(() => {
    skinElement.textContent = getSkinCss(skin);
  }, [skin]);
};
