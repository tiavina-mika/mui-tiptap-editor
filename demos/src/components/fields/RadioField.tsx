type Props<T extends string> = {
  name: string;
  title: string;
  options: { value: T; label: string }[];
  value: T | null;
  /** if true, the options share the whole width */
  isEven?: boolean;
  onChange: (value: T) => void;
};

const RadioField = <T extends string>({
  name, title, options, value, isEven, onChange,
}: Props<T>) => (
  <fieldset className="fld">
    <legend>{title}</legend>
    <div className={`pick${isEven ? ' even' : ''}`}>
      {options.map((option) => (
        <label key={option.value}>
          <input
            checked={option.value === value}
            name={name}
            type="radio"
            value={option.value}
            onChange={() => onChange(option.value)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

export default RadioField;
