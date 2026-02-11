import { Checkbox } from "../../ui/Checkbox/Checkbox";

type Props = {
  field: any;
  value: boolean;
  onChange: (val: boolean) => void;
};

export function FieldCheckbox({ field, value, onChange }: Props) {
  return (
    <Checkbox
      label={field.label}
      checked={value ?? false}
      onChange={onChange}
    />
  );
}
