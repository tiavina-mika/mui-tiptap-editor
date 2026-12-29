import {
  getMarkAttributes, isMarkActive, markInputRule, markPasteRule,
} from '@tiptap/core';
import { Highlight } from '@tiptap/extension-highlight';

/*
 * The delimiters must hug the text. The original rules also accept spaces next to them, so a typed or
 * pasted comparison like `x == 1 || y == 2` would lose its operators and be highlighted.
 */
export const HIGHLIGHT_INPUT_REGEX = /(?:^|\s)(==(?!\s)([^=]*[^=\s])==)$/;
export const HIGHLIGHT_PASTE_REGEX = /(?:^|\s)(==(?!\s)([^=]*[^=\s])==)(?!=)/g;

/**
 * Highlight replacing the background color of the text instead of being added to it: the `<mark>` tag
 * is rendered above the color, which would stay hidden in the content and come back unexpectedly once
 * the highlight is removed.
 */
export const CustomHighlight = Highlight.extend({
  addCommands() {
    return {
      ...this.parent?.(),
      toggleHighlight: (attributes) => ({
        state, chain, commands, dispatch,
      }) => {
        /*
         * Dry run (`editor.can()`), done by the toolbar on every transaction: cleaning the background
         * color walks through the whole selection, which is too slow on a long document.
         */
        if (!dispatch) return commands.setMark(this.name, attributes);

        if (isMarkActive(state, this.name, attributes)) {
          return chain().unsetHighlight().run();
        }

        const { backgroundColor } = getMarkAttributes(state, 'textStyle');

        /*
         * A selection can be partially colored, so it is always cleaned. Without selection, cleaning
         * for nothing would wrap the next typed text in an empty tag.
         */
        if (state.selection.empty && !backgroundColor) {
          return chain().setHighlight(attributes).run();
        }

        return chain().unsetBackgroundColor().setHighlight(attributes).run();
      },
    };
  },
  addInputRules() {
    return [markInputRule({ find: HIGHLIGHT_INPUT_REGEX, type: this.type })];
  },
  addPasteRules() {
    return [markPasteRule({ find: HIGHLIGHT_PASTE_REGEX, type: this.type })];
  },
});
