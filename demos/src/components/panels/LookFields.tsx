import { COLORS, FONTS, SKINS } from '../../constants/look/look.constants';
import { useLocale } from '../../hooks/useLocale';
import RadioField from '../fields/RadioField';

import type { FontId, Look, SkinId } from '../../types/demo.type';
import type { CSSProperties } from 'react';

const SKIN_IDS = Object.keys(SKINS) as SkinId[];
const FONT_IDS = Object.keys(FONTS) as FontId[];

type Props = {
  look: Look;
  /** if true, the width of the frame can be chosen */
  withDevice: boolean;
  onChange: (change: Partial<Look>) => void;
};

const LookFields = ({ look, withDevice, onChange }: Props) => {
  const { lang, messages: { settings: texts } } = useLocale();

  return (
    <>
      <h3>{texts.appearance}</h3>
      <RadioField
        name="skin"
        options={SKIN_IDS.map((value) => ({ value, label: SKINS[value].title[lang] }))}
        title={texts.skin}
        value={look.skin}
        onChange={(skin) => onChange({ skin })}
      />
      <fieldset className="fld">
        <legend>{texts.color}</legend>
        <div className="pick dots">
          {COLORS.map(({ value, title }) => (
            <label key={value} title={title[lang]}>
              <input
                aria-label={title[lang]}
                checked={value === look.color}
                name="color"
                type="radio"
                value={value}
                onChange={() => onChange({ color: value })}
              />
              <span className="dot" style={{ '--c': value } as CSSProperties} />
            </label>
          ))}
        </div>
      </fieldset>
      <label className="fld">
        <span>
          {texts.radius}
          <output>{`${look.radius} px`}</output>
        </span>
        <input
          max={24}
          min={0}
          type="range"
          value={look.radius}
          onChange={(event) => onChange({ radius: Number(event.target.value) })}
        />
      </label>
      <label className="fld">
        <span>{texts.font}</span>
        <select value={look.font} onChange={(event) => onChange({ font: event.target.value as FontId })}>
          {FONT_IDS.map((value) => (
            <option key={value} value={value}>{FONTS[value].title[lang]}</option>
          ))}
        </select>
      </label>
      {withDevice && (
        <RadioField
          isEven
          name="device"
          title={texts.width}
          value={look.device}
          options={[
            { value: 'desktop', label: texts.desktop },
            { value: 'tablet', label: texts.tablet },
            { value: 'mobile', label: texts.mobile },
          ]}
          onChange={(device) => onChange({ device })}
        />
      )}
    </>
  );
};

export default LookFields;
