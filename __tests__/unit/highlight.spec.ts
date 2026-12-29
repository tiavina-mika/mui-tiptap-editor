import { Editor } from '@tiptap/core';
import { Document } from '@tiptap/extension-document';
import { Paragraph } from '@tiptap/extension-paragraph';
import { Text } from '@tiptap/extension-text';
import { TextStyleKit } from '@tiptap/extension-text-style';

import {
  CustomHighlight,
  HIGHLIGHT_INPUT_REGEX,
  HIGHLIGHT_PASTE_REGEX,
} from '../../src/extensions/CustomHighlight';

const createEditor = (textStyle?: Record<string, string>) =>
  new Editor({
    element: null,
    extensions: [Document, Paragraph, Text, TextStyleKit, CustomHighlight],
    content: {
      type: 'doc',
      content: [{
        type: 'paragraph',
        content: [
          { type: 'text', text: 'Hello ' },
          { type: 'text', text: 'world', marks: textStyle ? [{ type: 'textStyle', attrs: textStyle }] : [] },
        ],
      }],
    },
  });

const getMarks = (editor: Editor) => {
  const marks: { type: string; backgroundColor?: string; fontSize?: string }[] = [];

  editor.state.doc.descendants((node) => {
    node.marks.forEach((mark) => marks.push({ type: mark.type.name, ...mark.attrs }));
  });

  return marks;
};

describe('highlight', () => {
  test('should replace the background color, even on a partially colored selection', () => {
    const editor = createEditor({ backgroundColor: '#90caf9' });

    editor.chain().selectAll().toggleHighlight().run();

    expect(getMarks(editor)).toEqual([{ type: 'highlight' }]);
  });

  test('should keep the other text styles', () => {
    const editor = createEditor({ backgroundColor: '#90caf9', fontSize: '24px' });

    editor.chain().selectAll().toggleHighlight().run();

    const textStyle = getMarks(editor).find((mark) => mark.type === 'textStyle');

    expect(textStyle?.fontSize).toBe('24px');
    expect(textStyle?.backgroundColor).toBeNull();
  });

  test('should be removed when toggled twice', () => {
    const editor = createEditor();

    editor.chain().selectAll().toggleHighlight().run();
    editor.chain().selectAll().toggleHighlight().run();

    expect(getMarks(editor)).toEqual([]);
  });

  test('should be available without changing the document when only checked', () => {
    const editor = createEditor({ backgroundColor: '#90caf9' });

    editor.commands.selectAll();

    expect(editor.can().toggleHighlight()).toBe(true);
    expect(getMarks(editor).map((mark) => mark.type)).toEqual(['textStyle']);
  });

  test('should recognize the text between the delimiters', () => {
    expect('some ==big text=='.match(HIGHLIGHT_INPUT_REGEX)?.[2]).toBe('big text');
    expect([...'==a== and ==b c=='.matchAll(HIGHLIGHT_PASTE_REGEX)].map((match) => match[2])).toEqual(['a', 'b c']);
  });

  test('should ignore comparison operators', () => {
    expect('if x == 1 || y =='.match(HIGHLIGHT_INPUT_REGEX)).toBeNull();
    expect('if x == 1 || y == 2'.match(HIGHLIGHT_PASTE_REGEX)).toBeNull();
    expect('if x === 1 || y === 2'.match(HIGHLIGHT_PASTE_REGEX)).toBeNull();
  });
});
