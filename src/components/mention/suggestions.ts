'use client';

import {
  computePosition, flip, offset, shift,
} from '@floating-ui/dom';
import { posToDOMRect } from '@tiptap/core';
import { Editor, ReactRenderer } from '@tiptap/react';


import type { ITextEditorOption } from '../../types';
import type { MentionOptions } from '@tiptap/extension-mention';

import Mentions from './Mentions';

const updatePosition = (editor: Editor, element: HTMLElement) => {
  const virtualElement = {
    getBoundingClientRect: () => {
      return posToDOMRect(
        editor.view,
        editor.state.selection.from,
        editor.state.selection.to
      );
    },
  };

  computePosition(virtualElement, element, {
    placement: 'bottom-start',
    strategy: 'absolute',
    middleware: [offset(4), shift(), flip()],
  }).then(({ x, y, strategy }) => {
    element.style.width = 'max-content';
    element.style.position = strategy;
    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
  });
};

/**
 * Get suggestion for mention
 */

const getSuggestion = (
  options: ITextEditorOption[] = []
): MentionOptions['suggestion'] => {
  // lower-cased once per `mentions` change instead of on every keystroke of the mention query
  const lowerCasedOptions = options.map((option) => ({
    option,
    lowerLabel: option.label.toLowerCase(),
  }));

  return {
    items: ({ query }: { query: string }) => {
      const lowerQuery = query.toLowerCase();

      return lowerCasedOptions
        .filter(({ lowerLabel }) => lowerLabel.startsWith(lowerQuery))
        .slice(0, 5)
        .map(({ option }) => option);
    },

    render: () => {
      let component: any;
      // let popup: any;

      return {
        onStart: (props: Record<string, any>) => {
          component = new ReactRenderer(Mentions, {
            props,
            editor: props.editor,
          });

          if (!props.clientRect) {
            return;
          }

          if (!component) return;
          if (typeof document === 'undefined') {
            return;
          }

          component.element.style.position = 'absolute';

          document.body.appendChild(component.element);

          updatePosition(props.editor, component.element);
          /*
           * popup = tippy('body', {
           *   getReferenceClientRect: props.clientRect,
           *   appendTo: () => document.body,
           *   content: component.element,
           *   showOnCreate: true,
           *   interactive: true,
           *   trigger: 'manual',
           *   placement: 'bottom-start',
           * } as any);
           */
        },

        onUpdate: (props: Record<string, any>) => {
          if (!component) return;
          component.updateProps(props);

          if (!props.clientRect) {
            return;
          }

          /*
           * popup[0].setProps({
           *   getReferenceClientRect: props.clientRect,
           * });
           */

          updatePosition(props.editor, component.element);
        },

        onKeyDown: (props: Record<string, any>) => {
          if (props.event.key === 'Escape') {
            // popup[0].hide();
            component.destroy();

            return true;
          }

          return component.ref?.onKeyDown(props);
        },

        onExit: () => {
          component.element.remove();
          component.destroy();
        },
      };
    },
  };
};

export default getSuggestion;
