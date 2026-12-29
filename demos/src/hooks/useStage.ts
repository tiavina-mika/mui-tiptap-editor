import { useEffect, useEffectEvent, useReducer } from 'react';

import { OVERVIEW_HASH } from '../constants/demo/demo.constants';
import { FIRST_SCREEN } from '../constants/screen/screens.constants';
import { createStageState, stageReducer } from '../reducers/stage.reducer';
import { findScreen } from '../utils/screen.utils';

import type { Lang } from '../types/demo.type';

const getHash = () => window.location.hash.slice(1);

const replaceHash = (hash: string) => {
  if (getHash() !== hash) window.history.replaceState(null, '', `#${hash}`);
};

/** The screen on the stage and what the reader does with it, the address following it. */
export const useStage = (lang: Lang) => {
  const [state, dispatch] = useReducer(stageReducer, null, () =>
    createStageState(findScreen(getHash()) ?? FIRST_SCREEN, lang, getHash() === OVERVIEW_HASH));

  const hash = state.isOverviewOpen ? OVERVIEW_HASH : state.screen.id;

  useEffect(() => replaceHash(hash), [hash]);

  const handleHashChange = useEffectEvent(() => {
    const target = getHash();
    const screen = findScreen(target);

    if (target === OVERVIEW_HASH) dispatch({ type: 'openOverview' });
    else if (screen && target !== hash) dispatch({ type: 'go', screen, lang });
  });

  useEffect(() => {
    const listener = () => handleHashChange();

    window.addEventListener('hashchange', listener);

    return () => window.removeEventListener('hashchange', listener);
  }, []);

  /** The table of contents writes the address of a heading: this puts back that of the screen. */
  const restoreHash = () => replaceHash(hash);

  return { state, dispatch, restoreHash };
};
