import { FALLBACK_SAMPLE } from '../constants/screen/screens.constants';
import { isEmptyHtml } from '../utils/html.utils';
import { getInitialSettings, getSample, translateSettings } from '../utils/screen.utils';

import type {
  Direction, EditorSettings, Lang, SceneProgress, Screen,
} from '../types/demo.type';

export type StageState = {
  screen: Screen;
  /** the screens to go back to, the last one first to come */
  history: Screen[];
  settings: EditorSettings;
  /** what was written on each screen */
  documents: Record<string, string>;
  progress: SceneProgress;
  /** part of the key of the editor: changing it creates the editor again with its current text */
  editorVersion: number;
  /** changing the id plays the animation of the direction */
  transition: { id: number; direction: Direction | null };
  isOverviewOpen: boolean;
};

export type StageAction =
  | { type: 'go'; screen: Screen; lang: Lang }
  | { type: 'back'; lang: Lang }
  | { type: 'restart'; lang: Lang }
  | { type: 'resume' }
  | { type: 'openOverview' }
  | { type: 'toggleContent'; lang: Lang }
  | { type: 'write'; screenId: string; html: string }
  | { type: 'changeSettings'; settings: EditorSettings }
  | { type: 'changeProgress'; progress: SceneProgress }
  | { type: 'post'; html: string }
  | { type: 'translate'; lang: Lang };

export const createStageState = (
  screen: Screen,
  lang: Lang,
  isOverviewOpen: boolean,
): StageState => ({
  screen,
  history: [],
  settings: getInitialSettings(screen, lang),
  documents: {},
  progress: {},
  editorVersion: 0,
  transition: { id: 0, direction: null },
  isOverviewOpen,
});

export const getContent = (
  documents: StageState['documents'],
  screen: Screen,
  lang: Lang,
) => documents[screen.id] ?? getSample(screen, lang);

const show = (
  state: StageState,
  screen: Screen,
  lang: Lang,
  direction: Direction,
): StageState => ({
  ...state,
  screen,
  settings: getInitialSettings(screen, lang),
  progress: {},
  editorVersion: state.editorVersion + 1,
  transition: { id: state.transition.id + 1, direction },
  isOverviewOpen: false,
});

/** Shows the current screen again as it was left. */
const resume = (state: StageState): StageState => ({
  ...state,
  editorVersion: state.editorVersion + 1,
  transition: { id: state.transition.id + 1, direction: null },
  isOverviewOpen: false,
});

const toggleContent = (state: StageState, lang: Lang): StageState => {
  const { screen, documents } = state;
  const html = isEmptyHtml(getContent(documents, screen, lang))
    ? getSample(screen, lang) || FALLBACK_SAMPLE[lang]
    : '';

  return {
    ...state,
    documents: { ...documents, [screen.id]: html },
    editorVersion: state.editorVersion + 1,
  };
};

export const stageReducer = (state: StageState, action: StageAction): StageState => {
  switch (action.type) {
    case 'go':
      if (action.screen.id === state.screen.id) return resume(state);

      return {
        ...show(state, action.screen, action.lang, 'forward'),
        history: [...state.history, state.screen],
      };
    case 'back': {
      const previous = state.history.at(-1);

      if (!previous) return state;

      return {
        ...show(state, previous, action.lang, 'back'),
        history: state.history.slice(0, -1),
      };
    }
    case 'restart': {
      const documents = Object.fromEntries(
        Object.entries(state.documents).filter(([id]) => id !== state.screen.id),
      );

      return { ...show(state, state.screen, action.lang, 'back'), documents };
    }
    case 'resume':
      return resume(state);
    case 'openOverview':
      return { ...state, isOverviewOpen: true };
    case 'toggleContent':
      return toggleContent(state, action.lang);
    case 'write':
      return {
        ...state,
        documents: { ...state.documents, [action.screenId]: action.html },
      };
    case 'changeSettings':
      return { ...state, settings: action.settings };
    case 'changeProgress':
      return { ...state, progress: { ...state.progress, ...action.progress } };
    case 'post':
      return {
        ...state,
        progress: { ...state.progress, posts: [...(state.progress.posts ?? []), action.html] },
        documents: { ...state.documents, [state.screen.id]: '' },
        editorVersion: state.editorVersion + 1,
      };
    case 'translate':
      return {
        ...state,
        settings: translateSettings(state.settings, state.screen, action.lang),
      };
  }
};
