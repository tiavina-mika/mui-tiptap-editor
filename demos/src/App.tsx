import { createTheme, ThemeProvider } from '@mui/material/styles';
import {
  useCallback, useLayoutEffect, useMemo, useRef, useState,
} from 'react';

import Bar from './components/Bar';
import Drawer from './components/Drawer';
import LinkDialog from './components/LinkDialog';
import MenuButton from './components/MenuButton';
import Overview from './components/Overview';
import PanelTabs from './components/PanelTabs';
import Toast from './components/Toast';
import CodePanel from './components/panels/CodePanel';
import ScreensPanel from './components/panels/ScreensPanel';
import SettingsPanel from './components/panels/SettingsPanel';
import Stage from './components/stage/Stage';
import { SMALL_SCREEN_QUERY, WIDE_SCREEN_QUERY } from './constants/demo/demo.constants';
import { MESSAGES } from './constants/demo/messages.constants';
import { LocaleContext } from './contexts/LocaleContext';
import { useMediaQuery } from './hooks/useMediaQuery';
import { usePreferences } from './hooks/usePreferences';
import { useSkinStyle } from './hooks/useSkinStyle';
import { useStage } from './hooks/useStage';
import { useToast } from './hooks/useToast';
import { getContent } from './reducers/stage.reducer';
import { isEmptyHtml } from './utils/html.utils';
import { getThemeOptions } from './utils/theme.utils';

import type { Lang, PanelId, Screen } from './types/demo.type';
import type { Editor } from '@tiptap/core';

const App = () => {
  const { lang, look, mode, changeLang, toggleTheme, changeLook } = usePreferences();
  const { state, dispatch, restoreHash } = useStage(lang);
  const { toast, showToast } = useToast();
  const isSmall = useMediaQuery(SMALL_SCREEN_QUERY);
  const [panel, setPanel] = useState<PanelId | null>(() =>
    (window.matchMedia(WIDE_SCREEN_QUERY).matches ? 'tweaks' : null));
  const [hasAnatomy, setHasAnatomy] = useState(false);
  const editorRef = useRef<Editor | null>(null);
  const pressedTabRef = useRef<PanelId | null>(null);

  useSkinStyle(look.skin);

  const theme = useMemo(() => createTheme(getThemeOptions(look, mode)), [look, mode]);

  const { screen, settings, documents, isOverviewOpen } = state;
  const content = getContent(documents, screen, lang);
  const component = screen.component ?? 'TextEditor';
  const isPanelOpen = panel !== null;

  // the tabs move from the bar to the drawer when it opens: the focus moves with them
  useLayoutEffect(() => {
    if (!pressedTabRef.current) return;

    document.querySelector<HTMLElement>(`[data-panel=${pressedTabRef.current}]`)?.focus();
    pressedTabRef.current = null;
  }, [panel]);

  const getEditor = useCallback(() => editorRef.current, []);

  const handleEditorCreate = useCallback((editor: Editor) => {
    editorRef.current = editor;
  }, []);

  const handlePanelSelect = (value: PanelId) => {
    pressedTabRef.current = value;
    setPanel(value === panel && !isSmall ? null : value);
  };

  const handleLangChange = (value: Lang) => {
    changeLang(value);
    dispatch({ type: 'translate', lang: value });
  };

  const handleScreenSelect = (value: Screen) => {
    if (isSmall) setPanel(null);
    dispatch({ type: 'go', screen: value, lang });
  };

  /** On a phone the bar is in the drawer, which has to close to show what the button did. */
  const closeOnSmall = (action: () => void) => () => {
    if (isSmall) setPanel(null);
    action();
  };

  const bar = (
    <Bar
      canFill={component === 'TextEditor' && !state.progress.isDone}
      canGoBack={state.history.length > 0}
      hasAnatomy={hasAnatomy}
      isDark={mode === 'dark'}
      isEmpty={isEmptyHtml(content)}
      isOverviewOpen={isOverviewOpen}
      screenTitle={screen.title[lang]}
      onAnatomyToggle={closeOnSmall(() => setHasAnatomy(!hasAnatomy))}
      onBack={closeOnSmall(() => dispatch({ type: 'back', lang }))}
      onFillToggle={closeOnSmall(() => dispatch({ type: 'toggleContent', lang }))}
      onLangChange={handleLangChange}
      onOverviewToggle={closeOnSmall(() => dispatch({ type: isOverviewOpen ? 'resume' : 'openOverview' }))}
      onRestart={closeOnSmall(() => dispatch({ type: 'restart', lang }))}
      onThemeToggle={toggleTheme}
    >
      {!isPanelOpen && !isSmall && <PanelTabs panel={panel} onSelect={handlePanelSelect} />}
    </Bar>
  );

  const rootClassName = [
    'demo',
    isSmall && 'full',
    isPanelOpen && 'listed',
    isOverviewOpen && 'all',
  ].filter(Boolean).join(' ');

  return (
    <LocaleContext value={lang}>
      <div className={rootClassName}>
        <div className="app">
          {!isSmall && bar}
          <ThemeProvider theme={theme}>
            <Stage
              content={content}
              dispatch={dispatch}
              hasAnatomy={hasAnatomy && !isOverviewOpen}
              isSmall={isSmall}
              look={look}
              mode={mode}
              state={state}
              onEditorCreate={handleEditorCreate}
              onTableOfContentsClick={restoreHash}
              onToast={showToast}
            />
            <Overview
              documents={documents}
              isOpen={isOverviewOpen}
              look={look}
              mode={mode}
              onSelect={handleScreenSelect}
            />
          </ThemeProvider>
          <p className="tip">
            <b>{MESSAGES[lang].bar.tryIt}</b>
            {` ${screen.tip[lang]}`}
          </p>
        </div>

        <Drawer
          bar={isSmall && bar}
          panel={panel}
          tabs={(isPanelOpen || isSmall) && <PanelTabs panel={panel} onSelect={handlePanelSelect} />}
          onClose={() => setPanel(null)}
        >
          <ScreensPanel
            currentId={screen.id}
            isOpen={panel === 'screens'}
            onClose={() => setPanel(null)}
            onSelect={handleScreenSelect}
          />
          <SettingsPanel
            component={component}
            isOpen={panel === 'tweaks'}
            isOverviewOpen={isOverviewOpen}
            isSmall={isSmall}
            look={look}
            settings={settings}
            onLookChange={changeLook}
            onSettingsChange={(value) => dispatch({ type: 'changeSettings', settings: value })}
          />
          <CodePanel
            component={component}
            content={content}
            isFormField={screen.scene === 'form'}
            isOpen={panel === 'code'}
            look={look}
            mode={mode}
            settings={settings}
            onToast={showToast}
          />
        </Drawer>

        <MenuButton onClick={() => setPanel('screens')} />
        <LinkDialog getEditor={getEditor} />
        <Toast isVisible={toast.isVisible} message={toast.message} />
      </div>
    </LocaleContext>
  );
};

export default App;
