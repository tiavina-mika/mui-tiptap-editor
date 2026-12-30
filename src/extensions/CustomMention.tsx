'use client';

import { mergeAttributes } from '@tiptap/core';
import { Mention } from '@tiptap/extension-mention';

import type { ITextEditorOption } from '@/types';

import getSuggestion from '@/components/mention/suggestions';
import { getMentionAttributes, parseMentionId } from '@/utils/mention.utils';


type Props = {
  // base pathname for the mention link
  pathname?: string;
  // List of user to mention
  mentions?: ITextEditorOption[];
};

type HTMLAttributesType = {
  'data-id'?: string;
};

/**
 * mention extension
 * mention user in the editor, and link to the select profile
 */
export const getCustomMention = ({ pathname = '/users', mentions }: Props) => {
  return Mention.extend({
    addAttributes: () => ({
      id: {
        default: null,
        parseHTML: parseMentionId,
        /*
         * Add the value of id as data-id attribute in the rendered HTML
         * so that we can retrieve it when parsing HTML
         */
        renderHTML: (attributes: any) => {
          const { id } = getMentionAttributes(attributes);

          return id ? { 'data-id': id } : {};
        },
      },
      label: {
        default: null,
        parseHTML: (element: HTMLElement) => element.textContent,
        // already the text of the link
        renderHTML: () => ({}),
      },
    }),
    // above the default priority (50), otherwise a saved mention would be loaded as an ordinary link
    parseHTML: () => [{ tag: 'a.mention', priority: 60 }],
    // Create a link to the user profile

    renderHTML: ({
      node,
      // eslint-disable-next-line @typescript-eslint/naming-convention
      HTMLAttributes,
    }: {
      node: any;
      HTMLAttributes: HTMLAttributesType;
    }) => {
      const { id, label } = getMentionAttributes(node.attrs);

      return [
        'a',
        // @example: <a href="/users/1" class="mention">user1</a>
        mergeAttributes(HTMLAttributes, {
          href: `${pathname}/${id}`,
          class: 'mention',
        }),
        // Text to be displayed in the editor
        `${label ?? id}`,
      ];
    },
  }).configure({
    HTMLAttributes: {
      class: 'mention',
    },
    renderText: ({ node, suggestion }) => {
      const { id, label } = getMentionAttributes(node.attrs);

      return `${suggestion?.char ?? '@'}${label ?? id}`;
    },
    suggestion: getSuggestion(mentions),
  });
};
