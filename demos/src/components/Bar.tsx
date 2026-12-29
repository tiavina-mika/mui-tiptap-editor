import { SCREENS } from '../constants/screen/screens.constants';
import { useLocale } from '../hooks/useLocale';
import ThemeIcon from './ThemeIcon';

import type { Lang } from '../types/demo.type';
import type { ReactNode } from 'react';

const LANGS: Lang[] = ['fr', 'en'];

type Props = {
  screenTitle: string;
  isOverviewOpen: boolean;
  isEmpty: boolean;
  isDark: boolean;
  hasAnatomy: boolean;
  canGoBack: boolean;
  canFill: boolean;
  onOverviewToggle: () => void;
  onBack: () => void;
  onRestart: () => void;
  onFillToggle: () => void;
  onAnatomyToggle: () => void;
  onThemeToggle: () => void;
  onLangChange: (lang: Lang) => void;
  /** the tabs of the panels, when the drawer is closed */
  children?: ReactNode;
};

const Bar = ({
  screenTitle, isOverviewOpen, isEmpty, isDark, hasAnatomy, canGoBack, canFill, onOverviewToggle,
  onBack, onRestart, onFillToggle, onAnatomyToggle, onThemeToggle, onLangChange, children,
}: Props) => {
  const { lang, messages: { bar } } = useLocale();

  return (
    <div className="bar">
      <div className="brand">
        <b>mui-tiptap-editor</b>
        <span>{isOverviewOpen ? `${SCREENS.length} ${bar.screens}` : screenTitle}</span>
      </div>
      <button className="btn" type="button" onClick={onOverviewToggle}>
        {isOverviewOpen ? bar.editor : bar.overview}
      </button>
      {!isOverviewOpen && (
        <>
          <button className="btn" disabled={!canGoBack} type="button" onClick={onBack}>
            {bar.back}
          </button>
          <button className="btn" type="button" onClick={onRestart}>{bar.restart}</button>
          <button className="btn" disabled={!canFill} type="button" onClick={onFillToggle}>
            {isEmpty ? bar.fill : bar.clear}
          </button>
          <button
            aria-pressed={hasAnatomy}
            className={`btn${hasAnatomy ? ' on' : ''}`}
            title={bar.anatomyTitle}
            type="button"
            onClick={onAnatomyToggle}
          >
            {bar.anatomy}
          </button>
        </>
      )}
      <button
        aria-label={bar.darkTheme}
        aria-pressed={isDark}
        className="btn icon"
        title={bar.darkTheme}
        type="button"
        onClick={onThemeToggle}
      >
        <ThemeIcon isDark={isDark} />
      </button>
      <span aria-label="Langue / Language" className="seg" role="group">
        {LANGS.map((value) => (
          <button
            key={value}
            aria-pressed={value === lang}
            className={`btn${value === lang ? ' on' : ''}`}
            type="button"
            onClick={() => onLangChange(value)}
          >
            {value.toUpperCase()}
          </button>
        ))}
      </span>
      {children}
    </div>
  );
};

export default Bar;
