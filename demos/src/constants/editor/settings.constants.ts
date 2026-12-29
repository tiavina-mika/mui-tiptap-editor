import type { EditorSettings } from '../../types/demo.type';

/** the default values of the editor: a setting put back to its default is not passed at all */
export const DEFAULT_SETTINGS: EditorSettings = {
  withBubbleMenu: true,
  disableTabs: false,
  withFloatingMenu: false,
  withCharacterCount: false,
  disableTableOfContents: true,
  toolbarPosition: 'bottom',
  tableOfContentPosition: 'right',
};
