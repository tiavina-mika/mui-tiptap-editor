'use client';

import { cx } from '@emotion/css';
import { Editor, useCurrentEditor } from '@tiptap/react';
import { useState, useCallback, useMemo } from 'react';

import type { IEditorToolbar, ToolbarProps } from '@/types/toolbar';
import type { Theme } from '@emotion/react';
import type { MouseEvent } from 'react';

import {
  FONT_FAMILY_OPTIONS,
  FONT_SIZE_OPTIONS,
  LINE_HEIGHT_OPTIONS,
} from '@/constants/toolbar/text-style.constants';
import {
  checkIsValidUrl,
  defaultEditorToolbar,
  getBorderRadius,
  getPalette,
  showTextEditorToolbarMenu,
} from '@/utils/app.utils';

import BackgroundColorPicker from './BackgroundColorPicker';
import ColorPicker from './ColorPicker';
import Heading from './Heading';
import TableMenuDialog from './TableMenuDialog';
import TextStyleSelect from './TextStyleSelect';
import ToolBarIconButton from './ToolBarIconButton';
import * as Icons from './ToolbarIcons';
import ToolbarSeparator from './ToolbarSeparator';
import UploadFile from './UploadFile';
import YoutubeDialog from './YoutubeDialog';

// declared once so that the memoized buttons receive the same object on every render
const ALIGN_LEFT = { textAlign: 'left' };
const ALIGN_CENTER = { textAlign: 'center' };
const ALIGN_RIGHT = { textAlign: 'right' };
const ALIGN_JUSTIFY = { textAlign: 'justify' };

// one tinted bar, which stays in view while a long text scrolls
const toolbarRoot = (position: 'top' | 'bottom') => (theme: Theme) => {
  const { background, primary, text } = getPalette(theme);

  return {
    order: position === 'top' ? -1 : 0,
    /*
     * `:where` has no specificity, so any class given as `toolbarClassName` overrides these styles.
     * Without the leading `*`, emotion adds the class of the element in front of it.
     */
    '*:where(&)': {
      position: 'sticky' as const,
      [position]: 8,
      zIndex: 3,
      gap: 2,
      margin: 8,
      padding: '4px 8px',
      borderRadius: getBorderRadius(theme),
      color: text.primary,
      backgroundColor: `color-mix(in srgb, ${primary.main} 7%, ${background.paper})`,
    },
    // no button to display
    '&:empty': {
      display: 'none',
    },
  };
};

const classes = {
  topToolbar: toolbarRoot('top'),
  bottomToolbar: toolbarRoot('bottom'),
};

const Toolbar = ({
  // editor,
  className,
  labels,
  uploadFileOptions,
  position,
  colorId,
  icons,
  toolbar = defaultEditorToolbar,
  type = 'toolbar',
}: ToolbarProps) => {
  const [openYoutubeDialog, setOpenYoutubeDialog] = useState<boolean>(false);
  const { editor } = useCurrentEditor() as { editor: Editor };

  const [tableAnchorEl, setTableAnchorEl] = useState<null | HTMLElement>(null);

  const handleOpenTableMenu = useCallback((event: MouseEvent<HTMLElement>) => {
    setTableAnchorEl(event.currentTarget);
  }, []);

  const handleCloseTableMenu = () => {
    setTableAnchorEl(null);
  };

  const toggleYoutubeDialog = useCallback(
    () => setOpenYoutubeDialog((prevOpen) => !prevOpen),
    []
  );

  /*
   * Stable per `editor` identity (which never changes across re-renders), so these handlers
   * keep the same reference on every Toolbar re-render — required for the `React.memo` on
   * `ToolBarIconButton` to actually skip re-rendering buttons whose state hasn't changed.
   * Also simplified from `.can().chain().focus().X().run()` to `.can().X()` for the disabled
   * checks below: the chain/focus/run roundtrip was redundant for a dry-run check.
   */
  const commands = useMemo(
    () => ({
      toggleBold: () => editor.chain().focus().toggleBold().run(),
      toggleItalic: () => editor.chain().focus().toggleItalic().run(),
      toggleStrike: () => editor.chain().focus().toggleStrike().run(),
      toggleUnderline: () => editor.chain().focus().toggleUnderline().run(),
      setTextAlignLeft: () => editor.chain().focus().setTextAlign('left').run(),
      setTextAlignCenter: () => editor.chain().focus().setTextAlign('center').run(),
      setTextAlignRight: () => editor.chain().focus().setTextAlign('right').run(),
      setTextAlignJustify: () => editor.chain().focus().setTextAlign('justify').run(),
      toggleBulletList: () => editor.chain().focus().toggleBulletList().run(),
      toggleOrderedList: () => editor.chain().focus().toggleOrderedList().run(),
      toggleTaskList: () => editor.chain().focus().toggleTaskList().run(),
      toggleHighlight: () => editor.chain().focus().toggleHighlight().run(),
      insertMention: () => editor.chain().focus().insertContent('@').run(),
      toggleBlockquote: () => editor.chain().focus().toggleBlockquote().run(),
      setHorizontalRule: () => editor.chain().focus().setHorizontalRule().run(),
      toggleCodeBlock: () => editor.chain().focus().toggleCodeBlock().run(),
      toggleCode: () => editor.chain().focus().toggleCode().run(),
      undo: () => editor.chain().focus().undo().run(),
      redo: () => editor.chain().focus().redo().run(),
    }),
    [editor]
  );

  // set link
  const setLink = useCallback(() => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('URL', previousUrl);

    // cancelled
    if (url === null) return;

    // empty
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }

    const isValidUrl = checkIsValidUrl(url);

    if (!isValidUrl) {
      window.alert(labels?.link?.invalid || 'Invalid URL');
      return;
    }

    // update link
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  }, [editor, labels?.link?.invalid]);

  const isWithTooltip = useMemo(() => {
    return type === 'toolbar';
  }, [type]);

  const isTaskListDisplayed = showTextEditorToolbarMenu(toolbar, 'taskList');

  const defaultStyleLabel = labels?.textStyle?.default || 'Default';

  const hasAny = (...items: IEditorToolbar[]) =>
    items.some((item) => showTextEditorToolbarMenu(toolbar, item));

  return (
    <div
      className={cx(className, 'flexRow center', type ? `${type}-menu` : '')}
      css={
        position
          ? position === 'bottom'
            ? classes.bottomToolbar
            : classes.topToolbar
          : undefined
      }
    >
      {/* History */}
      <ToolBarIconButton
        disabled={!editor.can().undo()}
        display={showTextEditorToolbarMenu(toolbar, 'history')}
        icon={icons?.undo?.src || Icons.UndoIcon}
        iconSize={icons?.undo?.size}
        name="undo"
        tooltip={labels?.toolbar?.undo || 'Undo'}
        withTooltip={isWithTooltip}
        onClick={commands.undo}
      />

      <ToolBarIconButton
        disabled={!editor.can().redo()}
        display={showTextEditorToolbarMenu(toolbar, 'history')}
        icon={icons?.redo?.src || Icons.RedoIcon}
        iconSize={icons?.redo?.size}
        name="redo"
        tooltip={labels?.toolbar?.redo || 'Redo'}
        withTooltip={isWithTooltip}
        onClick={commands.redo}
      />
      {hasAny('history') && <ToolbarSeparator />}

      {showTextEditorToolbarMenu(toolbar, 'heading') && (
        <Heading editor={editor} headingLabels={labels?.headings} />
      )}

      {showTextEditorToolbarMenu(toolbar, 'fontFamily') && (
        <TextStyleSelect
          attribute="fontFamily"
          defaultLabel={defaultStyleLabel}
          editor={editor}
          label={labels?.toolbar?.fontFamily || 'Font'}
          options={FONT_FAMILY_OPTIONS}
          withTooltip={isWithTooltip}
        />
      )}

      {showTextEditorToolbarMenu(toolbar, 'fontSize') && (
        <TextStyleSelect
          attribute="fontSize"
          defaultLabel={defaultStyleLabel}
          editor={editor}
          label={labels?.toolbar?.fontSize || 'Font size'}
          options={FONT_SIZE_OPTIONS}
          withTooltip={isWithTooltip}
        />
      )}

      {showTextEditorToolbarMenu(toolbar, 'lineHeight') && (
        <TextStyleSelect
          attribute="lineHeight"
          defaultLabel={defaultStyleLabel}
          editor={editor}
          icon={icons?.lineHeight?.src || Icons.LineHeightIcon}
          iconSize={icons?.lineHeight?.size}
          label={labels?.toolbar?.lineHeight || 'Line height'}
          options={LINE_HEIGHT_OPTIONS}
          withTooltip={isWithTooltip}
        />
      )}

      {hasAny('heading', 'fontFamily', 'fontSize', 'lineHeight') && <ToolbarSeparator />}

      <ToolBarIconButton
        disabled={!editor.can().toggleBold()}
        display={showTextEditorToolbarMenu(toolbar, 'bold')}
        icon={icons?.bold?.src || Icons.BoldIcon}
        iconSize={icons?.bold?.size}
        name="bold"
        tooltip={labels?.toolbar?.bold || 'Bold'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleBold}
      />

      <ToolBarIconButton
        disabled={!editor.can().toggleItalic()}
        display={showTextEditorToolbarMenu(toolbar, 'italic')}
        icon={icons?.italic?.src || Icons.ItalicIcon}
        iconSize={icons?.italic?.size}
        name="italic"
        tooltip={labels?.toolbar?.italic || 'Italic'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleItalic}
      />

      <ToolBarIconButton
        disabled={!editor.can().toggleStrike()}
        display={showTextEditorToolbarMenu(toolbar, 'strike')}
        icon={icons?.strike?.src || Icons.StrikeIcon}
        iconSize={icons?.strike?.size}
        name="strike"
        tooltip={labels?.toolbar?.strike || 'Strike through'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleStrike}
      />

      <ToolBarIconButton
        disabled={!editor.can().toggleUnderline()}
        display={showTextEditorToolbarMenu(toolbar, 'underline')}
        icon={icons?.underline?.src || Icons.UnderlineIcon}
        iconSize={icons?.underline?.size}
        name="underline"
        tooltip={labels?.toolbar?.underline || 'Underline'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleUnderline}
      />

      <ToolBarIconButton
        display={showTextEditorToolbarMenu(toolbar, 'color')}
        icon={icons?.color?.src || Icons.TextColorIcon}
        iconSize={icons?.color?.size}
        id={colorId || 'color'}
        name="color"
        tooltip={labels?.toolbar?.color || 'Text Color'}
        withTooltip={isWithTooltip}
      >
        <ColorPicker editor={editor} id={colorId || 'color'} />
      </ToolBarIconButton>

      {showTextEditorToolbarMenu(toolbar, 'backgroundColor') && (
        <BackgroundColorPicker
          editor={editor}
          icon={icons?.backgroundColor?.src || Icons.BackgroundColorIcon}
          iconSize={icons?.backgroundColor?.size}
          label={labels?.toolbar?.backgroundColor || 'Background color'}
          noColorLabel={labels?.textStyle?.noColor || 'No color'}
          withTooltip={isWithTooltip}
        />
      )}

      {showTextEditorToolbarMenu(toolbar, 'highlight') && (
        <ToolBarIconButton
          display
          disabled={!editor.can().toggleHighlight()}
          icon={icons?.highlight?.src || Icons.HighlightIcon}
          iconSize={icons?.highlight?.size}
          name="highlight"
          tooltip={labels?.toolbar?.highlight || 'Highlight'}
          withTooltip={isWithTooltip}
          onClick={commands.toggleHighlight}
        />
      )}

      {hasAny(
        'bold',
        'italic',
        'strike',
        'underline',
        'color',
        'backgroundColor',
        'highlight'
      ) && <ToolbarSeparator />}

      <ToolBarIconButton
        active={ALIGN_LEFT}
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'align')}
        icon={icons?.alignLeft?.src || Icons.AlignLeftIcon}
        iconSize={icons?.alignLeft?.size}
        name="align-left"
        tooltip={labels?.toolbar?.alignLeft || 'Left align'}
        withTooltip={isWithTooltip}
        onClick={commands.setTextAlignLeft}
      />
      <ToolBarIconButton
        active={ALIGN_CENTER}
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'align')}
        icon={icons?.alignCenter?.src || Icons.AlignCenterIcon}
        iconSize={icons?.alignCenter?.size}
        name="align-center"
        tooltip={labels?.toolbar?.alignCenter || 'Center align'}
        withTooltip={isWithTooltip}
        onClick={commands.setTextAlignCenter}
      />
      <ToolBarIconButton
        active={ALIGN_RIGHT}
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'align')}
        icon={icons?.alignRight?.src || Icons.AlignRightIcon}
        iconSize={icons?.alignRight?.size}
        name="align-right"
        tooltip={labels?.toolbar?.alignRight || 'Right align'}
        withTooltip={isWithTooltip}
        onClick={commands.setTextAlignRight}
      />
      <ToolBarIconButton
        active={ALIGN_JUSTIFY}
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'align')}
        icon={icons?.alignJustify?.src || Icons.AlignJustifyIcon}
        iconSize={icons?.alignJustify?.size}
        name="align-justify"
        tooltip={labels?.toolbar?.alignJustify || 'Justify align'}
        withTooltip={isWithTooltip}
        onClick={commands.setTextAlignJustify}
      />

      {hasAny('align') && <ToolbarSeparator />}

      <ToolBarIconButton
        disabled={!editor.can().toggleBulletList()}
        display={showTextEditorToolbarMenu(toolbar, 'bulletList')}
        icon={icons?.bulletList?.src || Icons.BulletListIcon}
        iconSize={icons?.bulletList?.size}
        name="bulletList"
        tooltip={labels?.toolbar?.bulletList || 'Bullet list'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleBulletList}
      />

      <ToolBarIconButton
        disabled={!editor.can().toggleOrderedList()}
        display={showTextEditorToolbarMenu(toolbar, 'orderedList')}
        icon={icons?.orderedList?.src || Icons.OrderedListIcon}
        iconSize={icons?.orderedList?.size}
        name="orderedList"
        tooltip={labels?.toolbar?.orderedList || 'Ordered list'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleOrderedList}
      />

      {isTaskListDisplayed && (
        <ToolBarIconButton
          display
          disabled={!editor.can().toggleTaskList()}
          icon={icons?.taskList?.src || Icons.TaskListIcon}
          iconSize={icons?.taskList?.size}
          name="taskList"
          tooltip={labels?.toolbar?.taskList || 'Task list'}
          withTooltip={isWithTooltip}
          onClick={commands.toggleTaskList}
        />
      )}

      {hasAny('bulletList', 'orderedList', 'taskList') && <ToolbarSeparator />}

      <ToolBarIconButton
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'link')}
        icon={icons?.link?.src || Icons.LinkIcon}
        iconSize={icons?.link?.size}
        name="link"
        tooltip={labels?.toolbar?.link || 'Link'}
        withTooltip={isWithTooltip}
        onClick={setLink}
      />

      <ToolBarIconButton
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'image')}
        icon={icons?.upload?.src || Icons.PictureIcon}
        iconSize={icons?.upload?.size}
        id="upload"
        name="upload"
        tooltip={labels?.toolbar?.upload || 'Upload image'}
        withTooltip={isWithTooltip}
      >
        <UploadFile editor={editor} id="upload" {...uploadFileOptions} />
      </ToolBarIconButton>

      <ToolBarIconButton
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'mention')}
        icon={icons?.mention?.src || Icons.MentionIcon}
        iconSize={icons?.mention?.size}
        name="mention"
        tooltip={labels?.toolbar?.mention || 'Mention user'}
        withTooltip={isWithTooltip}
        onClick={commands.insertMention}
      />

      <ToolBarIconButton
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'table')}
        icon={icons?.table?.src || Icons.TableIcon}
        iconSize={icons?.table?.size}
        name="table"
        tooltip={labels?.table?.table || 'Table'}
        withTooltip={isWithTooltip}
        onClick={handleOpenTableMenu}
      />

      <ToolBarIconButton
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'blockquote')}
        icon={icons?.blockquote?.src || Icons.QuoteIcon}
        iconSize={icons?.blockquote?.size}
        name="blockquote"
        tooltip={labels?.toolbar?.blockquote || 'Block quote'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleBlockquote}
      />

      <ToolBarIconButton
        disabled={!editor.can().setHorizontalRule()}
        display={showTextEditorToolbarMenu(toolbar, 'horizontalRule')}
        icon={icons?.horizontalRule?.src || Icons.HorizontalRuleIcon}
        iconSize={icons?.horizontalRule?.size}
        name="horizontalRule"
        tooltip={labels?.toolbar?.horizontalRule || 'Horizontal rule'}
        withTooltip={isWithTooltip}
        onClick={commands.setHorizontalRule}
      />

      <ToolBarIconButton
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'codeBlock')}
        icon={icons?.codeBlock?.src || Icons.CodeBlockIcon}
        iconSize={icons?.codeBlock?.size}
        name="codeBlock"
        tooltip={labels?.toolbar?.codeBlock || 'Code block'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleCodeBlock}
      />

      <ToolBarIconButton
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'code')}
        icon={icons?.inlineCode?.src || Icons.CodeIcon}
        iconSize={icons?.inlineCode?.size}
        name="code"
        tooltip={labels?.toolbar?.inlineCode || 'Inline code'}
        withTooltip={isWithTooltip}
        onClick={commands.toggleCode}
      />

      <ToolBarIconButton
        disabled={false}
        display={showTextEditorToolbarMenu(toolbar, 'youtube')}
        icon={icons?.youtube?.src || Icons.YoutubeIcon}
        iconSize={icons?.youtube?.size}
        name="youtube"
        tooltip={labels?.toolbar?.youtube || 'Insert YouTube video'}
        withTooltip={isWithTooltip}
        onClick={toggleYoutubeDialog}
      />

      {showTextEditorToolbarMenu(toolbar, 'youtube') && (
        <YoutubeDialog
          editor={editor}
          labels={labels?.youtube}
          open={openYoutubeDialog}
          onClose={toggleYoutubeDialog}
        />
      )}
      {showTextEditorToolbarMenu(toolbar, 'table') && (
        <TableMenuDialog
          anchorEl={tableAnchorEl}
          editor={editor}
          labels={labels?.table}
          onClose={handleCloseTableMenu}
        />
      )}
    </div>
  );
};

export default Toolbar;
