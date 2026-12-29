type Props = {
  title: string;
  isChecked: boolean;
  onChange: (isChecked: boolean) => void;
};

const SwitchField = ({ title, isChecked, onChange }: Props) => (
  <label className="sw">
    {title}
    <input
      checked={isChecked}
      role="switch"
      type="checkbox"
      onChange={(event) => onChange(event.target.checked)}
    />
  </label>
);

export default SwitchField;
