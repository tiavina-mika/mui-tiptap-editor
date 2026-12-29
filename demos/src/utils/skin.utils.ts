import { SKINS } from '../constants/look/look.constants';
import { SLOTS } from '../constants/editor/slots.constants';
import sharedCss from '../styles/skins/shared.css?raw';

import type { SkinId } from '../types/demo.type';

type Slot = (typeof SLOTS)[number];

/** The stylesheet of a skin: its own rules, then those every skin has under its own name. */
export const getSkinCss = (skin: SkinId) => {
  const { css } = SKINS[skin];

  return css ? `${css.trimEnd()}\n${sharedCss.trimEnd().replaceAll('NAME', skin)}` : '';
};

export const getSkinClass = (skin: SkinId, slot: Slot) => {
  if (skin === 'origin') return '';
  if (slot === 'root') return skin;

  return `${skin}-${slot === 'tableOfContents' ? 'toc' : slot}`;
};

/** The class props of the editor. The `at-*` classes are the marks that the anatomy looks for. */
export const getSlotProps = (skin: SkinId) =>
  Object.fromEntries(
    SLOTS.map((slot) => [`${slot}ClassName`, `at-${slot} ${getSkinClass(skin, slot)}`.trim()]),
  ) as Record<`${Slot}ClassName`, string>;
