import { TextInput } from "../../ui/Input/TextInput";

type Props = {
  field: any;
  value: string;
  error?: string;
  onChange: (val: string) => void;
};

export function FieldText({ field, value, error, onChange }: Props) {
  return (
    <TextInput
      label={field.label}
      value={value}
      required={field.required}
      placeholder={field.placeholder}
      error={error}
      onChange={onChange}
    />
  );
}
