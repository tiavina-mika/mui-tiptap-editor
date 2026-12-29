import {
  type RefObject, useEffect, useLayoutEffect, useRef, useState,
} from 'react';

import { THUMBNAIL_WIDTH } from '../constants/demo/demo.constants';
import { FONTS } from '../constants/look/look.constants';
import { useLocale } from '../hooks/useLocale';
import { getInitialSettings } from '../utils/screen.utils';
import ScreenView from './stage/ScreenView';

import type { Look, Screen, ThemeMode } from '../types/demo.type';

type Props = {
  screen: Screen;
  content: string;
  look: Look;
  mode: ThemeMode;
  scrollRef: RefObject<HTMLElement | null>;
  onSelect: () => void;
};

const Thumbnail = ({ screen, content, look, mode, scrollRef, onSelect }: Props) => {
  const { lang, messages: { bar } } = useLocale();
  const thumbRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [isSeen, setIsSeen] = useState(false);

  useLayoutEffect(() => {
    const thumb = thumbRef.current!;
    const observer = new ResizeObserver(() => setScale(thumb.clientWidth / THUMBNAIL_WIDTH));

    observer.observe(thumb);

    return () => observer.disconnect();
  }, []);

  // an editor is created only when its thumbnail comes close to the visible part
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      setIsSeen(true);
      observer.disconnect();
    }, { root: scrollRef.current, rootMargin: '200px' });

    observer.observe(thumbRef.current!);

    return () => observer.disconnect();
  }, [scrollRef]);

  const title = screen.title[lang];

  return (
    <div className="card">
      <div className="caption">
        {title}
        <button aria-label={`${bar.play} : ${title}`} className="play" type="button" onClick={onSelect}>
          ▶
        </button>
      </div>
      {/* the button above does the same for the keyboard */}
      <div
        ref={thumbRef}
        className="thumb"
        data-dark={mode === 'dark' ? '' : undefined}
        style={{ fontFamily: FONTS[look.font].family }}
        onClick={onSelect}
      >
        <div inert className="mini" style={{ transform: `scale(${scale})` }}>
          {isSeen && (
            <ScreenView
              content={content}
              editorVersion={0}
              progress={{}}
              screen={screen}
              settings={getInitialSettings(screen, lang)}
              skin={look.skin}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Thumbnail;
