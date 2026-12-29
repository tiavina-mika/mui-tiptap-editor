import { useLocale } from '../../hooks/useLocale';
import EditorSettingsFields from './EditorSettingsFields';
import LookFields from './LookFields';

import type { EditorComponent, EditorSettings, Look } from '../../types/demo.type';

type Props = {
  isOpen: boolean;
  look: Look;
  settings: EditorSettings;
  isOverviewOpen: boolean;
  component: EditorComponent;
  isSmall: boolean;
  onLookChange: (change: Partial<Look>) => void;
  onSettingsChange: (settings: EditorSettings) => void;
};

const SettingsPanel = ({
  isOpen, look, settings, component, isOverviewOpen, isSmall, onLookChange, onSettingsChange,
}: Props) => {
  const { messages: { settings: texts } } = useLocale();

  return (
    <div className={`pane tweaks${isOpen ? ' cur' : ''}`}>
      <LookFields look={look} withDevice={!isSmall && !isOverviewOpen} onChange={onLookChange} />
      {!isOverviewOpen && component !== 'TextEditor' && (
        <>
          <h3>{texts.content}</h3>
          <p className="note">
            {`${texts.readOnlyNote} `}
            <code>{component === 'TiptapParser' ? 'content' : 'value'}</code>
            .
          </p>
        </>
      )}
      {!isOverviewOpen && component === 'TextEditor' && (
        <EditorSettingsFields settings={settings} onChange={onSettingsChange} />
      )}
    </div>
  );
};

export default SettingsPanel;
