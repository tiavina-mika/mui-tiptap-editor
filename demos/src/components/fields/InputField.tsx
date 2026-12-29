type Props = {
  title: string;
  value?: string | number;
  type?: 'text' | 'number';
  onChange: (value: string) => void;
};

const InputField = ({ title, value = '', type = 'text', onChange }: Props) => (
  <label className="fld">
    <span>{title}</span>
    <input
      min={type === 'number' ? 1 : undefined}
      step={type === 'number' ? 10 : undefined}
      type={type}
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  </label>
);

export default InputField;
