'use client';

import '../styles/index.css';

import { cx } from '@emotion/css';
import { ThemeProvider } from '@emotion/react';
import {
  FormHelperText, Stack, Tab, Tabs, Typography, useTheme,
} from '@mui/material';
import { EditorContent, EditorContext } from '@tiptap/react';
import { BubbleMenu, FloatingMenu } from '@tiptap/react/menus';
import { useCallback, useMemo, useState } from 'react';

import type { TextEditorProps } from '@/types/text-editor';
import type { IEditorToolbar } from '@/types/toolbar';
import type { Theme } from '@emotion/react';
import type { SyntheticEvent } from 'react';

import CharacterCounter from '@/components/CharacterCounter';
import { type ToCItemType } from '@/components/tableOfContent/ToC';
import TocBlock from '@/components/tableOfContent/TocBlock';
import Toolbar from '@/components/Toolbar';
import { useTextEditor } from '@/hooks/useTextEditor';
import { getBorderColor, getBorderRadius, getPalette } from '@/utils/app.utils';

const defaultMenuToolbar: IEditorToolbar[] = [
  'heading',
  'bold',
  'italic',
  'underline',
  'link',
  'bulletList',
];

const classes = {
  input: {
    paddingBottom: 0,
    borderTopRightRadius: 4,
    borderBottomRightRadius: 4,
    borderBottomLeftRadius: 4,
  },
  inputWithError: (theme: Theme) => ({
    border: `1px solid ${theme.palette.error.main} !important`,
  }),
  inputWithNoError: (theme: Theme) => ({
    border: `1px solid ${getBorderColor(theme)} !important`,
  }),
  label: (theme: Theme) => ({
    pointerEvents: 'none' as const,
    color: getPalette(theme).text.primary,
    fontStyle: 'normal',
    fontWeight: 400,
    lineHeight: 1,
    zIndex: 100,
    padding: '4px 3px',
    marginBottom: 6,
  }),
  tabs: {
    '& .MuiTabs-indicator': {
      display: 'flex',
      justifyContent: 'center',
      backgroundColor: 'transparent',
    },
    '& .MuiTabs-indicatorSpan': {
      maxWidth: 40,
      width: '100%',
      backgroundColor: 'transparent',
    },
  },
  tab: (theme: Theme) => ({
    textTransform: 'none' as const,
    fontWeight: 500,
    fontSize: 14,
    marginRight: theme.spacing(1),
    '&.Mui-selected': {
      color: theme.palette.mode === 'light' ? '#000' : '#fff',
      backgroundColor:
        theme.palette.mode === 'light'
          ? theme.palette.grey[100]
          : theme.palette.grey[800],
      borderTopLeftRadius: 2,
      borderTopRightRadius: 2,
    },
    '&.Mui-focusVisible': {
      backgroundColor: 'rgba(100, 95, 228, 0.32)',
    },
  }),
  menu: (theme: Theme) => ({
    border: `1px solid ${getPalette(theme).divider}`,
    paddingLeft: 4,
    paddingRight: 4,
    borderRadius: getBorderRadius(theme),
    width: 'max-content',
    maxWidth: 'calc(100vw - 32px)',
    boxSizing: 'border-box' as const,
    zIndex: 10,
    position: 'absolute' as const,
  }),
  bubbleMenu: (theme: Theme) => ({
    color: getPalette(theme).text.primary,
    backgroundColor: getPalette(theme).background.paper,
  }),
};

const TextEditor = ({
  placeholder,
  label,
  error,
  helperText,
  onChange,
  inputClassName,
  value,
  toolbarClassName,
  tabsClassName,
  tabClassName,
  rootClassName,
  toolbar,
  bubbleMenuToolbar,
  floatingMenuToolbar,
  errorClassName,
  tableOfContentsClassName,
  labelClassName,
  user,
  mentions,
  userPathname,
  labels,
  uploadFileOptions,
  id,
  editable = true,
  withFloatingMenu = false,
  withBubbleMenu = true,
  disableTabs = false,
  toolbarPosition = 'bottom',
  disableTableOfContents = true,
  tableOfContentPosition = 'right',
  icons,
  withCharacterCount = false,
  characterLimit,
  ...editorOptions
}: TextEditorProps) => {
  const [tab, setTab] = useState<'editor' | 'preview'>('editor');
  const [tableOfContents, setTableOfContents] = useState<ToCItemType[]>([]);
  // the default MUI theme when the application has no `ThemeProvider`
  const theme = useTheme();

  const handleTabChange = (_: SyntheticEvent, value: 'editor' | 'preview') =>
    setTab(value);

  // stable, otherwise the table of contents extension would be created again on every render
  const handleTableOfContentsChange = useCallback((contents: ToCItemType[] = []) => {
    setTableOfContents(contents);
  }, []);

  // a function replaces the theme of the parent, where an object would be merged into it
  const getTheme = useCallback(() => theme, [theme]);

  const editor = useTextEditor({
    placeholder,
    onChange,
    value,
    tab,
    editable,
    user,
    mentions,
    userPathname,
    uploadFileOptions,
    id,
    uploadFileLabels: labels?.upload,
    characterLimit,
    toolbarPosition,
    onChangeTableOfContents: disableTableOfContents ? undefined : handleTableOfContentsChange,
    ...editorOptions,
  });

  const providerValue = useMemo(() => ({ editor }), [editor]);

  // preview
  if (!editable) {
    return <EditorContent className={inputClassName} editor={editor} />;
  }

  // Memoize the provider value to avoid unnecessary re-renders
  return (
    <ThemeProvider theme={getTheme}>
      <EditorContext.Provider value={providerValue}>
        <Stack
          spacing={2}
          direction={{
            sm: 'column',
            md: tableOfContentPosition === 'top' ? 'column' : 'row',
          }}
        >
          <div className={rootClassName} css={{ position: 'relative' }}>
            {/* ---------------------------- */}
            {/* ----------- label ---------- */}
            {/* ---------------------------- */}
            {label && (
              <Typography className={labelClassName} css={classes.label}>
                {label}
              </Typography>
            )}
            {/* ---------------------------- */}
            {/* ------------ tabs ---------- */}
            {/* ---------------------------- */}
            {!disableTabs && (
              <Tabs
                aria-label="basic tabs example"
                className={tabsClassName}
                css={classes.tabs}
                value={tab}
                slotProps={{
                  indicator: {
                    children: <span className="MuiTabs-indicatorSpan" />,
                  },
                }}
                onChange={handleTabChange}
              >
                <Tab
                  className={tabClassName}
                  css={classes.tab}
                  data-testid="editor-tab"
                  label={labels?.editor?.editor || 'Editor'}
                  value="editor"
                />
                <Tab
                  className={tabClassName}
                  css={classes.tab}
                  data-testid="preview-tab"
                  label={labels?.editor?.preview || 'Preview'}
                />
              </Tabs>
            )}

            {/* ---------------------------- */}
            {/* ----------- Editor --------- */}
            {/* ---------------------------- */}
            {tab === 'editor' ? (
              <>
                <div
                  css={[classes.input, error ? classes.inputWithError : classes.inputWithNoError]}
                  data-testid="text-editor-input"
                  className={cx(
                    'positionRelative flexColumn tiptap',
                    inputClassName
                  )}
                >
                  <div className="positionRelative stretchSelf flexColumn">
                    {editor && withFloatingMenu && (
                      <FloatingMenu editor={editor}>
                        <Toolbar
                          css={[classes.menu, classes.bubbleMenu]}
                          icons={icons}
                          labels={labels}
                          toolbar={floatingMenuToolbar || defaultMenuToolbar}
                          type="floating"
                          uploadFileOptions={uploadFileOptions}
                        />
                      </FloatingMenu>
                    )}
                    {editor && withBubbleMenu && (
                      <BubbleMenu editor={editor}>
                        <Toolbar
                          css={[classes.menu, classes.bubbleMenu]}
                          icons={icons}
                          labels={labels}
                          toolbar={bubbleMenuToolbar || defaultMenuToolbar}
                          type="bubble"
                          uploadFileOptions={uploadFileOptions}
                        />
                      </BubbleMenu>
                    )}
                    {/* editor field */}
                    <EditorContent className="stretchSelf" editor={editor} />
                    {/* top or bottom toolbar */}
                    {editor && (
                      <Toolbar
                        className={cx('stretchSelf', toolbarClassName)}
                        colorId={id}
                        icons={icons}
                        labels={labels}
                        position={toolbarPosition}
                        toolbar={toolbar}
                        type="toolbar"
                        uploadFileOptions={uploadFileOptions}
                      />
                    )}
                  </div>
                </div>
                {editor && withCharacterCount && (
                  <CharacterCounter editor={editor} labels={labels?.characterCount} limit={characterLimit} />
                )}
                {helperText && !error && (
                  <FormHelperText css={{ marginTop: 5 }}>
                    {helperText}
                  </FormHelperText>
                )}
                {/* error message */}
                {error && (
                  <FormHelperText
                    error
                    className={errorClassName}
                    css={{ paddingTop: 4, paddingBottom: 4 }}
                  >
                    {error}
                  </FormHelperText>
                )}
              </>
            ) : (
              /*
               * ---------------------------- //
               * ----------- Preview -------- //
               * ---------------------------- //
               */
              (<EditorContent className={inputClassName} editor={editor} />)
            )}
          </div>
          {/*
           * ---------------------------- //
           * ---- Table of Contents ---- //
           * ---------------------------- //
           */}
          {!disableTableOfContents && (
            <TocBlock
              label={labels?.tableOfContent?.label}
              noContentLabel={labels?.tableOfContent?.noContentLabel}
              position={tableOfContentPosition}
              tableOfContents={tableOfContents}
              tableOfContentsClassName={tableOfContentsClassName}
            />
          )}
        </Stack>
      </EditorContext.Provider>
    </ThemeProvider>
  );
};

export default TextEditor;
