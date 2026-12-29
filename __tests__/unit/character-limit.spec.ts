import { Editor } from '@tiptap/core';
import { Document } from '@tiptap/extension-document';
import { Paragraph } from '@tiptap/extension-paragraph';
import { Text } from '@tiptap/extension-text';

import { getCharacterLimit, LOADED_CONTENT_META } from '../../src/extensions/CharacterLimit';

const toDoc = (text: string) => ({
  type: 'doc',
  content: [{ type: 'paragraph', content: text ? [{ type: 'text', text }] : [] }],
});

// no DOM element: the document and its transactions are enough to check the limit
const createEditor = (text: string, limit?: number) => {
  const editor = new Editor({
    element: null,
    extensions: [Document, Paragraph, Text, getCharacterLimit(limit)],
    content: toDoc(text),
  });

  // the editor only installs its plugins once mounted, and the limit is one of them
  editor.view.updateState(editor.state.reconfigure({ plugins: editor.extensionManager.plugins }));

  return editor;
};

const typeText = (editor: Editor, text: string) => {
  editor.view.dispatch(editor.state.tr.insertText(text, editor.state.doc.content.size - 1));
};

describe('character limit', () => {
  test('should count characters and words', () => {
    const { characterCount } = createEditor('Hello big world').storage;

    expect(characterCount.characters()).toBe(15);
    expect(characterCount.words()).toBe(3);
  });

  test('should accept any length when there is no limit', () => {
    const editor = createEditor('Hello');

    typeText(editor, ' world');
    expect(editor.getText()).toBe('Hello world');
  });

  test('should accept text up to the limit and reject text beyond it', () => {
    const editor = createEditor('Hello', 6);

    typeText(editor, '!');
    expect(editor.getText()).toBe('Hello!');

    typeText(editor, '?');
    expect(editor.getText()).toBe('Hello!');
  });

  test('should not truncate an initial content longer than the limit', () => {
    const editor = createEditor('Hello world', 5);

    // the original extension trims on the first transaction, whatever it is
    editor.view.dispatch(editor.state.tr.setMeta('anything', true));
    expect(editor.getText()).toBe('Hello world');
  });

  test('should keep a content longer than the limit when it is loaded afterwards', () => {
    const editor = createEditor('', 5);

    editor.chain().setMeta(LOADED_CONTENT_META, true).setContent(toDoc('Hello world')).run();
    expect(editor.getText()).toBe('Hello world');
  });
});
