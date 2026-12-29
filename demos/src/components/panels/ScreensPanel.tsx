import {
  type KeyboardEvent, type MouseEvent, useState,
} from 'react';

import { SECTIONS } from '../../constants/screen/screens.constants';
import { useLocale } from '../../hooks/useLocale';
import { filterSections } from '../../utils/search.utils';

import type { Screen } from '../../types/demo.type';

type Props = {
  isOpen: boolean;
  currentId: string;
  onSelect: (screen: Screen) => void;
  onClose: () => void;
};

const ScreensPanel = ({ isOpen, currentId, onSelect, onClose }: Props) => {
  const { lang, messages: { search } } = useLocale();
  const [query, setQuery] = useState('');

  const sections = filterSections(SECTIONS, query, lang);
  const found = sections.flatMap((section) => section.screens);
  const count = found.length ? `${found.length} ${found.length > 1 ? search.many : search.one}` : search.none;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Enter' && found.length) onSelect(found[0]);
    if (event.key === 'Escape') {
      event.preventDefault();
      if (query) setQuery('');
      else onClose();
    }
  };

  const handleClick = (event: MouseEvent, screen: Screen) => {
    event.preventDefault();
    onSelect(screen);
  };

  return (
    <div className={`pane${isOpen ? ' cur' : ''}`}>
      <div className="search">
        <input
          aria-label={search.placeholder}
          autoComplete="off"
          enterKeyHint="go"
          placeholder={search.placeholder}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
        />
        <p role="status">{query.trim() && count}</p>
      </div>
      <nav className="list">
        {sections.map((section) => [
          <h3 key={section.title.en}>{section.title[lang]}</h3>,
          ...section.screens.map((screen) => (
            <a
              key={screen.id}
              className={screen.id === currentId ? 'cur' : undefined}
              href={`#${screen.id}`}
              onClick={(event) => handleClick(event, screen)}
            >
              {screen.title[lang]}
            </a>
          )),
        ])}
      </nav>
    </div>
  );
};

export default ScreensPanel;
