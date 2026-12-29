import { useLocale } from '../hooks/useLocale';

import type { PanelId } from '../types/demo.type';
import type { ReactNode } from 'react';

type Props = {
  panel: PanelId | null;
  tabs: ReactNode;
  /** the bar, that a phone shows here */
  bar: ReactNode;
  onClose: () => void;
  children: ReactNode;
};

const Drawer = ({ panel, tabs, bar, onClose, children }: Props) => {
  const { messages: { panels } } = useLocale();
  const title = panels[panel ?? 'screens'];

  return (
    <aside aria-label={title} className={`drawer${panel ? ' open' : ''}`} inert={!panel}>
      <header>
        <h2 className="sr">{title}</h2>
        {tabs}
        <button className="btn" type="button" onClick={onClose}>{panels.close}</button>
      </header>
      {bar}
      {children}
    </aside>
  );
};

export default Drawer;
