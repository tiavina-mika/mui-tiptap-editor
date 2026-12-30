import { Editor } from '@tiptap/core';
import { Document } from '@tiptap/extension-document';
import { Link } from '@tiptap/extension-link';
import { Paragraph } from '@tiptap/extension-paragraph';
import { Text } from '@tiptap/extension-text';

import { getCustomMention } from '../../src/extensions/CustomMention';

const createEditor = (attrs: Record<string, unknown>, pathname?: string) =>
  new Editor({
    element: null,
    extensions: [Document, Paragraph, Text, Link, getCustomMention({ pathname })],
    content: {
      type: 'doc',
      content: [{ type: 'paragraph', content: [{ type: 'mention', attrs }] }],
    },
  });

/** [tag, attributes, text] of the saved mention */
const getSavedMention = (editor: Editor) => {
  const node = editor.state.doc.firstChild!.firstChild!;

  return node.type.spec.toDOM!(node) as unknown as [string, Record<string, string>, string];
};

// there is no DOM in these tests: only what the parser reads from the element
const parseMention = (attributes: Record<string, string>, textContent: string) => {
  const [rule] = createEditor({ id: 'any' }).schema.nodes.mention.spec.parseDOM!;
  const element = { textContent, getAttribute: (name: string) => attributes[name] ?? null };

  return { rule, attrs: rule.getAttrs!(element as any) };
};

describe('mention', () => {
  test('should be saved as a link to the user, with its id', () => {
    const [tag, attributes, text] = getSavedMention(createEditor({ id: 'id1', label: 'Jane Austen' }, '/profile'));

    expect(tag).toBe('a');
    expect(attributes).toEqual({ 'data-id': 'id1', href: '/profile/id1', class: 'mention' });
    expect(text).toBe('Jane Austen');
  });

  test('should link to /users by default', () => {
    const [, attributes] = getSavedMention(createEditor({ id: 'id1', label: 'Jane Austen' }));

    expect(attributes.href).toBe('/users/id1');
  });

  test('should give back the same mention once loaded', () => {
    const [, attributes, text] = getSavedMention(createEditor({ id: 'id1', label: 'Jane Austen' }));

    expect(parseMention(attributes, text).attrs).toEqual({ id: 'id1', label: 'Jane Austen' });
  });

  test('should be recognized before the links', () => {
    const { rule } = parseMention({ 'data-id': 'id1' }, 'Jane Austen');
    const [linkRule] = createEditor({ id: 'any' }).schema.marks.link.spec.parseDOM!;

    expect(rule.tag).toBe('a.mention');
    // 50 is the priority of ProseMirror when a rule has none
    expect(rule.priority).toBeGreaterThan(linkRule.priority ?? 50);
  });

  test('should recover the id of the contents saved without it', () => {
    const { attrs } = parseMention({ 'data-id': '[object Object]', href: '/users/id1' }, 'Jane Austen');

    expect(attrs).toEqual({ id: 'id1', label: 'Jane Austen' });
  });

  test('should still display the JSON contents saved with the whole option as id', () => {
    const [, attributes, text] = getSavedMention(createEditor({ id: { label: 'Jane Austen', value: 'id1' } }));

    expect(attributes).toEqual({ 'data-id': 'id1', href: '/users/id1', class: 'mention' });
    expect(text).toBe('Jane Austen');
  });

  test('should be written with its trigger in plain text', () => {
    expect(createEditor({ id: 'id1', label: 'Jane Austen' }).getText()).toBe('@Jane Austen');
  });
});
