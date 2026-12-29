import { useRef } from 'react';

import { SECTIONS } from '../constants/screen/screens.constants';
import { useLocale } from '../hooks/useLocale';
import { getContent } from '../reducers/stage.reducer';
import Thumbnail from './Thumbnail';

import type { Look, Screen, ThemeMode } from '../types/demo.type';

type Props = {
  isOpen: boolean;
  documents: Record<string, string>;
  look: Look;
  mode: ThemeMode;
  onSelect: (screen: Screen) => void;
};

/** Every screen, drawn by the editor itself. */
const Overview = ({ isOpen, documents, look, mode, onSelect }: Props) => {
  const { lang } = useLocale();
  const overviewRef = useRef<HTMLElement>(null);

  return (
    <section ref={overviewRef} className="overview">
      {isOpen && SECTIONS.map((section) => [
        <h2 key={`${section.title.en}-title`}>{section.title[lang]}</h2>,
        <div key={section.title.en} className="cards">
          {section.screens.map((screen) => (
            <Thumbnail
              key={screen.id}
              content={getContent(documents, screen, lang)}
              look={look}
              mode={mode}
              screen={screen}
              scrollRef={overviewRef}
              onSelect={() => onSelect(screen)}
            />
          ))}
        </div>,
      ])}
    </section>
  );
};

export default Overview;
