import { useLocale } from '../hooks/useLocale';

import type { PanelId } from '../types/demo.type';

const PANELS: PanelId[] = ['screens', 'tweaks', 'code'];

type Props = {
  panel: PanelId | null;
  onSelect: (panel: PanelId) => void;
};

const PanelTabs = ({ panel, onSelect }: Props) => {
  const { messages: { panels } } = useLocale();

  return (
    <span aria-label={panels.label} className="seg" role="group">
      {PANELS.map((value) => (
        <button
          key={value}
          aria-pressed={value === panel}
          className={`btn${value === panel ? ' on' : ''}`}
          data-panel={value}
          type="button"
          onClick={() => onSelect(value)}
        >
          {panels[value]}
        </button>
      ))}
    </span>
  );
};

export default PanelTabs;
