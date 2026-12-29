/* eslint-disable import/no-named-as-default */
'use client';
import { cx } from '@emotion/css';
import Code from '@tiptap/extension-code';
import Document from '@tiptap/extension-document';
import Heading from '@tiptap/extension-heading';
import Link from '@tiptap/extension-link';
import { TaskItem, TaskList } from '@tiptap/extension-list';
import ListItem from '@tiptap/extension-list-item';
import Paragraph from '@tiptap/extension-paragraph';
import { TableKit } from '@tiptap/extension-table';
import {
  getHierarchicalIndexes,
  TableOfContents,
} from '@tiptap/extension-table-of-contents';
import Text from '@tiptap/extension-text';
import TextAlign from '@tiptap/extension-text-align';
import { TextStyleKit } from '@tiptap/extension-text-style';
import TipTapTypography from '@tiptap/extension-typography';
import Underline from '@tiptap/extension-underline';
import Youtube from '@tiptap/extension-youtube';
import { Placeholder, Gapcursor } from '@tiptap/extensions';
import { useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { useEffect, useMemo } from 'react';

import type { ILabels } from '@/types/labels';
import type { ITextEditorOption } from '@/types/text-editor';
import type {
  CodeBlockWithCopyProps,
  ImageUploadOptions,
} from '@/types/toolbar';
import type { EditorProps } from '@tiptap/pm/view';
import type { AnyExtension, EditorOptions, EditorEvents } from '@tiptap/react';

import { type ToCItemType } from '@/components/tableOfContent/ToC';
import { STICKY_TOOLBAR_SPACE } from '@/constants/toolbar/toolbar.constants';
import { getCharacterLimit, LOADED_CONTENT_META } from '@/extensions/CharacterLimit';
import { getCodeBlockWithCopy } from '@/extensions/CodeBlockWithCopy';
import { CustomHighlight } from '@/extensions/CustomHighlight';
import getCustomImage from '@/extensions/CustomImage';
import { getCustomMention } from '@/extensions/CustomMention';
import { clipboardTextParser } from '@/utils/paste.utils';

const extensions = [
  TextStyleKit.configure({ types: [ListItem.name] } as any),
  Document,
  Paragraph,
  Text,
  TipTapTypography,
  Underline,
  Code.configure({
    HTMLAttributes: {
      class: 'inline-code',
    },
  }),
  Link.configure({
    openOnClick: false,
    protocols: [
      'https',
      'mailto',
      {
        scheme: 'tel',
        optionalSlashes: true,
      },
    ],
    HTMLAttributes: {
      /*
       * Change rel to different value
       * Allow search engines to follow links(remove nofollow)
       */
      rel: 'noopener noreferrer',
      // Remove target entirely so links open in current tab
      target: null,
    },
  }),
  StarterKit.configure({
    bulletList: {
      keepMarks: true,
      keepAttributes: false, // TODO : Making this as `false` because marks are not preserved when I try to preserve attrs, awaiting a bit of help
    },
    orderedList: {
      keepMarks: true,
      keepAttributes: false, // TODO : Making this as `false` because marks are not preserved when I try to preserve attrs, awaiting a bit of help
    },
    // disable the following nodes, since we already have our own
    codeBlock: false,
    code: false,
    paragraph: false,
    document: false,
    gapcursor: false,
    heading: false,
    text: false,
    underline: false,
    link: false,
  }),
  Heading.configure({
    HTMLAttributes: {
      class: 'custom-heading',
    },
    levels: [1, 2, 3, 3, 4, 5, 6],
  }),
  TableKit.configure({
    table: { resizable: true },
  }),
  /*
   * Always loaded, even when their toolbar buttons are not displayed: without them, the highlights
   * and the checkboxes of an existing content would be lost, including in read-only mode.
   */
  CustomHighlight,
  TaskList,
  TaskItem.configure({ nested: true }),
  Gapcursor,
  Youtube,
  TextAlign.configure({
    types: ['heading', 'paragraph', 'table', 'image'],
  }),
  /*
   * BubbleMenu.configure(typeof document !== 'undefined' && {
   *   element: document.querySelector('.bubble-menu'),
   * } as any),
   */
];

/**
 * Merge the props required by the editor with the ones of the consumer.
 * `Editor.setOptions` replaces `editorProps` wholesale rather than merging it, so everything the
 * editor needs (HTML-paste support, class of the field) has to be in this single object.
 */
const getEditorProps = (
  className: string,
  toolbarPosition: 'top' | 'bottom',
  consumerProps?: EditorProps
): EditorProps => {
  const consumerAttributes = consumerProps?.attributes;
  const withClassName = (attributes: Record<string, string | undefined> = {}) => ({
    ...attributes,
    class: cx(className, attributes.class),
  });

  // the text would otherwise be typed behind the sticky toolbar
  const getScrollSpace = (space: number) => ({
    top: space, right: space, bottom: space, left: space, [toolbarPosition]: STICKY_TOOLBAR_SPACE,
  });

  return {
    scrollThreshold: getScrollSpace(0),
    scrollMargin: getScrollSpace(5),
    clipboardTextParser: clipboardTextParser as EditorProps['clipboardTextParser'],
    ...consumerProps,
    attributes: typeof consumerAttributes === 'function'
      ? (state) => withClassName(consumerAttributes(state))
      : withClassName(consumerAttributes),
  };
};

export type TextEditorProps = {
  /**
   * input placeholder
   * @default ''
   */
  placeholder?: string;
  /**
   * when the editor content changes
   * @type {(value: string) => void}
   * @default undefined
   * @param value
   * @returns
   */
  onChange?: (value: string) => void;
  /**
   * value of the editor
   * @default '''
   * @type {string}
   * @example '<p>Some text</p>'
   */
  value?: string;
  /**
   * tabs to show in the editor
   * or the preview tab
   * @default 'editor'
   */
  tab: 'editor' | 'preview';
  /**
   * current user
   * @default undefined
   * @type {ITextEditorOption}
   * @example { label: 'John Doe', value: 'some_user_id' }
   */
  user?: ITextEditorOption;
  /**
   * list of users used for mentions
   * @default undefined
   * @type {ITextEditorOption[]}
   * @example [{ label: 'John Doe', value: 'some_user_id' }, { label: 'James Smith ', value: 'some_user_id_2' }]
   */
  mentions?: ITextEditorOption[];
  /**
   * user profile pathname
   * @default '/profile'
   */
  userPathname?: string;
  /**
   * options for uploading images
   * @default undefined
   * @type {ImageUploadOptions}
   */
  uploadFileOptions?: Omit<ImageUploadOptions, 'type'>;
  /**
   * override the default labels
   * @default undefined
   * @type {ILabels}
   */
  uploadFileLabels?: ILabels['upload'];
  /**
   * if using multiple editors on the same page, add unique id
   * @default 'color'
   * @type {string}
   */
  id?: string;
  /**
   * props for the block code extension
   */
  codeBlock?: CodeBlockWithCopyProps;

  /**
   * maximum number of characters the user can type or paste
   * @default undefined
   */
  characterLimit?: number;

  /**
   * side of the field covered by the sticky toolbar
   * @default 'bottom'
   */
  toolbarPosition?: 'top' | 'bottom';

  onChangeTableOfContents?: (items: ToCItemType[]) => void;
} & Partial<EditorOptions>;

export const useTextEditor = ({
  placeholder,
  onChange,
  value,
  tab,
  user,
  mentions,
  uploadFileOptions,
  uploadFileLabels,
  userPathname,
  editable = true,
  codeBlock,
  id,
  characterLimit,
  toolbarPosition = 'bottom',
  onChangeTableOfContents,
  editorProps: consumerEditorProps,
  ...editorOptions
}: TextEditorProps) => {
  /*
   * Each of these dynamic extensions is memoized on its real inputs so the composed
   * `extensions` array below only changes reference when something it depends on actually
   * changes. `useEditor`'s `compareOptions` compares `extensions` by reference element-by-
   * element, so without this, every one of these factories re-running on every render would
   * force `editor.setOptions()` (and a full `view.updateState()`) on every keystroke.
   */
  const placeholderExtension = useMemo(
    () => Placeholder.configure({ placeholder }),
    [placeholder]
  );
  const mentionExtension = useMemo(
    () => getCustomMention({ pathname: userPathname, mentions }),
    [userPathname, mentions]
  );
  const imageExtension = useMemo(
    () =>
      getCustomImage(
        uploadFileOptions,
        uploadFileLabels,
        uploadFileOptions?.maxMediaLegendLength
      ),
    [uploadFileOptions, uploadFileLabels]
  );
  const codeBlockExtension = useMemo(
    () => getCodeBlockWithCopy(codeBlock),
    [codeBlock]
  );
  const tableOfContentsExtension = useMemo(
    () =>
      onChangeTableOfContents
        ? TableOfContents.configure({
          getIndex: getHierarchicalIndexes,
          onUpdate: (contents: ToCItemType[]) => {
            onChangeTableOfContents(contents);
          },
        })
        : null,
    [onChangeTableOfContents]
  );

  const characterLimitExtension = useMemo(
    () => getCharacterLimit(characterLimit),
    [characterLimit]
  );

  const dynamicExtensions = useMemo(
    () =>
      [
        // placeholder extension
        placeholderExtension,
        // user mentions editing extension
        mentionExtension,
        // upload image extension
        imageExtension,
        codeBlockExtension,
        tableOfContentsExtension,
        characterLimitExtension,
        // default extensions
        ...extensions,
      ] as AnyExtension[],
    [
      placeholderExtension,
      mentionExtension,
      imageExtension,
      codeBlockExtension,
      tableOfContentsExtension,
      characterLimitExtension,
    ]
  );

  const isEditing = editable && tab === 'editor';

  /*
   * Given to `useEditor` instead of being set afterwards with `setOptions`: `useEditor` compares its
   * options with the ones of the editor on every render, and puts its own back when they differ. The
   * class would then be lost, with the padding and the minimum height of the field, on the first keystroke.
   */
  const editorProps = useMemo(
    () => getEditorProps(
      isEditing ? 'mui-tiptap-input' : 'mui-tiptap-input mui-tiptap-input-preview',
      toolbarPosition,
      consumerEditorProps
    ),
    [isEditing, toolbarPosition, consumerEditorProps]
  );

  const editor = useEditor({
    content: value,
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    autofocus: false,
    extensions: dynamicExtensions,
    editorProps,
    /*
     * The `onUpdate` function in the `useTextEditor` hook is a callback that is triggered whenever the
     * editor content is updated. Here's a breakdown of what it does:
     */
    onUpdate: ({ editor }: EditorEvents['update']) => {
      // serializing the document is real work — skip it entirely when nobody is listening
      if (!onChange) return;

      onChange(editor.getHTML());
    },
    ...editorOptions,
  });

  /**
   * EDITABLE = true
   * this updates the editor content on every value change
   * set initial value for edition even if it's already set (below)
   */
  useEffect(() => {
    if (!editor) return;
    // if (editor.isDestroyed) return;
    if (!(value && editor.isEmpty)) return;

    editor.chain().setMeta(LOADED_CONTENT_META, true).setContent(value).run();
  }, [editor, value]);

  /**
   * EDITABLE = false
   * this updates the editor content on every value change for readonly mode
   * it's useful for content that changed externally
   * @example tab change
   */
  /*
   * Risky change: `editable` and `tab` were previously missing from the dependency array below
   * (stale-closure bug — this effect wouldn't fire on a tab/editable change alone). Added them
   * to fix it, but this makes the effect run more often (e.g. on every tab switch), so double
   * check this doesn't cause unwanted `setContent` calls if something looks off later.
   */
  useEffect(() => {
    if (!editor) return;
    if (value && !editable && tab === 'preview') {
      editor.chain().setMeta(LOADED_CONTENT_META, true).setContent(value).run();
    }
  }, [editor, value, editable, tab]);

  /**
   * change the editable state of the editor on the fly, for every tab change:
   * `useEditor` always keeps the current state of the editor instead of the one of its options
   */
  useEffect(() => {
    editor?.setOptions({ editable: isEditing });
  }, [editor, isEditing]);

  return editor;
};
