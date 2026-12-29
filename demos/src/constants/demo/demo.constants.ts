import type { Look } from '../../types/demo.type';

export const STORAGE_KEY = 'mui-tiptap-editor-demo';

export const DEFAULT_LANG = 'en';

export const DEFAULT_LOOK: Look = {
  skin: 'doc',
  color: '#1976D2',
  radius: 1,
  font: 'grotesk',
  device: 'desktop',
};

/** the address of the overview, next to those of the screens */
export const OVERVIEW_HASH = 'overview';

/** on a phone the editor fills the window and every tool is in the menu */
export const SMALL_SCREEN_QUERY = '(max-width: 520px)';

/** from this width the settings are open at the start */
export const WIDE_SCREEN_QUERY = '(min-width: 1100px)';

export const DARK_SCHEME_QUERY = '(prefers-color-scheme: dark)';

export const TOAST_DURATION = 2800;

/** how long the simulated API takes to give the initial value */
export const ASYNC_VALUE_DELAY = 1000;

/** the width an overview thumbnail is drawn at, before it is scaled down */
export const THUMBNAIL_WIDTH = 800;
