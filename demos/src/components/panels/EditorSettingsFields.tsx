import { DEFAULT_SETTINGS } from '../../constants/editor/settings.constants';
import { ALL_TOOLS, DEFAULT_TOOLS, TOOLBAR_PRESETS } from '../../constants/editor/toolbar.constants';
import { useLocale } from '../../hooks/useLocale';
import { removeSetting } from '../../utils/screen.utils';
import InputField from '../fields/InputField';
import RadioField from '../fields/RadioField';
import SwitchField from '../fields/SwitchField';

import type { EditorSettings, TextSetting } from '../../types/demo.type';
import type { IEditorToolbar } from 'mui-tiptap-editor';

type PresetId = keyof typeof TOOLBAR_PRESETS;

const PRESET_IDS = Object.keys(TOOLBAR_PRESETS) as PresetId[];
const TEXT_SETTINGS: TextSetting[] = ['label', 'placeholder', 'helperText', 'error'];

const findPreset = (tools: IEditorToolbar[]) =>
  PRESET_IDS.find((id) => {
    const preset = TOOLBAR_PRESETS[id];

    return preset.length === tools.length && preset.every((tool) => tools.includes(tool));
  }) ?? null;

type Props = {
  settings: EditorSettings;
  onChange: (settings: EditorSettings) => void;
};

const EditorSettingsFields = ({ settings, onChange }: Props) => {
  const { messages: { settings: texts } } = useLocale();
  const tools = settings.toolbar ?? DEFAULT_TOOLS;
  const hasTableOfContents = settings.disableTableOfContents === false;

  /** An empty or default value is removed, so that the code shows only what matters. */
  const change = <K extends keyof EditorSettings>(name: K, value: EditorSettings[K]) => {
    if (value !== undefined && value !== '' && value !== DEFAULT_SETTINGS[name]) {
      onChange({ ...settings, [name]: value });

      return;
    }

    onChange(removeSetting(settings, name));
  };

  const toggleTool = (tool: IEditorToolbar) => {
    const isKept = (item: IEditorToolbar) => (item === tool ? !tools.includes(tool) : tools.includes(item));

    onChange({ ...settings, toolbar: ALL_TOOLS.filter(isKept) });
  };

  return (
    <>
      <h3>{texts.toolbar}</h3>
      <RadioField
        isEven
        name="toolbarPosition"
        options={[{ value: 'top', label: texts.top }, { value: 'bottom', label: texts.bottom }]}
        title={texts.position}
        value={settings.toolbarPosition ?? 'bottom'}
        onChange={(value) => change('toolbarPosition', value)}
      />
      <RadioField
        isEven
        name="preset"
        options={PRESET_IDS.map((value) => ({ value, label: texts[value] }))}
        title={texts.preset}
        value={findPreset(tools)}
        onChange={(value) => onChange({ ...settings, toolbar: TOOLBAR_PRESETS[value] })}
      />
      <fieldset className="fld">
        <legend>{texts.buttons}</legend>
        <div className="pick tools">
          {ALL_TOOLS.map((tool) => (
            <label key={tool}>
              <input checked={tools.includes(tool)} type="checkbox" onChange={() => toggleTool(tool)} />
              <span>{tool}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <h3>{texts.options}</h3>
      <SwitchField
        isChecked={!settings.disableTabs}
        title={texts.tabs}
        onChange={(isChecked) => change('disableTabs', !isChecked)}
      />
      <SwitchField
        isChecked={settings.withBubbleMenu !== false}
        title={texts.bubbleMenu}
        onChange={(isChecked) => change('withBubbleMenu', isChecked)}
      />
      <SwitchField
        isChecked={!!settings.withFloatingMenu}
        title={texts.floatingMenu}
        onChange={(isChecked) => change('withFloatingMenu', isChecked)}
      />
      <SwitchField
        isChecked={!!settings.withCharacterCount}
        title={texts.characterCount}
        onChange={(isChecked) => change('withCharacterCount', isChecked)}
      />
      <InputField
        title={texts.characterLimit}
        type="number"
        value={settings.characterLimit}
        onChange={(value) => change('characterLimit', Number(value) || undefined)}
      />
      <SwitchField
        isChecked={hasTableOfContents}
        title={texts.tableOfContents}
        onChange={(isChecked) => change('disableTableOfContents', !isChecked)}
      />
      {hasTableOfContents && (
        <RadioField
          isEven
          name="tableOfContentPosition"
          title={texts.tableOfContentsPosition}
          value={settings.tableOfContentPosition ?? 'right'}
          options={[
            { value: 'left', label: texts.tableOfContentsLeft },
            { value: 'top', label: texts.tableOfContentsTop },
            { value: 'right', label: texts.tableOfContentsRight },
          ]}
          onChange={(value) => change('tableOfContentPosition', value)}
        />
      )}

      <h3>{texts.texts}</h3>
      {TEXT_SETTINGS.map((name) => (
        <InputField
          key={name}
          title={texts[name]}
          value={settings[name]}
          onChange={(value) => change(name, value)}
        />
      ))}
    </>
  );
};

export default EditorSettingsFields;
