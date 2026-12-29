import {
  type RefObject, useEffect, useState,
} from 'react';

import { ANATOMY_PARTS } from '../../constants/editor/slots.constants';

import type { Look } from '../../types/demo.type';

type Mark = {
  name: string;
  isNameBelow?: boolean;
  left: number;
  top: number;
  width: number;
  height: number;
};

/** the space the name takes when it sits below a part */
const NAME_HEIGHT = 20;

const measureMarks = (mount: HTMLElement, scroller: HTMLElement): Mark[] => {
  const base = scroller.getBoundingClientRect();

  return ANATOMY_PARTS.flatMap(({ selector, name, isNameBelow, offset = 0 }) => {
    const rect = mount.querySelector(selector)?.getBoundingClientRect();

    if (!rect) return [];

    return [{
      name,
      isNameBelow,
      left: rect.left - base.left - offset,
      top: rect.top - base.top + scroller.scrollTop - offset,
      width: rect.width + 2 * offset,
      height: rect.height + offset + (offset ? NAME_HEIGHT : 0),
    }];
  });
};

type Props = {
  mountRef: RefObject<HTMLElement | null>;
  scrollRef: RefObject<HTMLElement | null>;
  look: Look;
};

/** Outlines each part of the editor with the name of the prop that styles it. */
const AnatomyMarks = ({ mountRef, scrollRef, look }: Props) => {
  const [marks, setMarks] = useState<Mark[]>([]);

  // a look moves the parts without always resizing or changing the elements: it measures again
  useEffect(() => {
    const mount = mountRef.current!;
    const scroller = scrollRef.current!;
    let frame = 0;

    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setMarks(measureMarks(mount, scroller)));
    };

    const resizeObserver = new ResizeObserver(measure);
    const mutationObserver = new MutationObserver(measure);

    resizeObserver.observe(mount);
    mutationObserver.observe(mount, {
      attributes: true, characterData: true, childList: true, subtree: true,
    });
    // at the end of the entrance of a screen, which slides
    mount.addEventListener('animationend', measure);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      mount.removeEventListener('animationend', measure);
    };
  }, [mountRef, scrollRef, look]);

  return (
    <div aria-hidden="true" className="marks">
      {marks.map(({ name, isNameBelow, ...position }) => (
        <div key={name} className={isNameBelow ? 'b' : undefined} style={position}>
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
};

export default AnatomyMarks;
