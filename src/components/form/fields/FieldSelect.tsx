import { Select } from "../../ui/Select/Select";

type Props = {
  field: any;
  value: string;
  error?: string;
  options: { label: string; value: string }[];
  onChange: (val: string) => void;
};

export function FieldSelect({
  field,
  value,
  error,
  options,
  onChange,
}: Props) {
  return (
    <Select
      label={field.label}
      value={value}
      required={field.required}
      error={error}
      options={options}
      onChange={onChange}
    />
  );
}
