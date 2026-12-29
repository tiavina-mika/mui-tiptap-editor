import { CharacterCount } from '@tiptap/extensions';
import { Plugin } from '@tiptap/pm/state';

/** transaction meta marking a content loaded by the application, not typed by the user */
export const LOADED_CONTENT_META = 'loadedContent';

/**
 * Count characters and words, and optionally limit the number of characters.
 *
 * The limit only applies to what the user types or pastes. The original extension also trims an
 * initial content which is too long, and silently rejects one set afterwards (e.g. fetched from an
 * API): both would lose existing data on the next save.
 */
export const getCharacterLimit = (limit?: number) =>
  CharacterCount.extend({
    addProseMirrorPlugins() {
      return (this.parent?.() ?? []).map((plugin: Plugin) => {
        const { filterTransaction } = plugin.spec;

        return new Plugin({
          ...plugin.spec,
          filterTransaction(transaction, state) {
            if (transaction.getMeta(LOADED_CONTENT_META)) return true;
            return filterTransaction?.call(this, transaction, state) ?? true;
          },
        });
      });
    },
  }).configure({ limit: limit ?? null, autoTrim: false });
