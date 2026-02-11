import { FieldText } from "../fields/FieldText";
import { FieldSelect } from "../fields/FieldSelect";
import { FieldCheckbox } from "../fields/FieldCheckbox";

export function renderField({
  field,
  value,
  error,
  onChange,
}: any) {
  switch (field.type) {
    case "text":
      return (
        <FieldText
          field={field}
          value={value ?? ""}
          error={error}
          onChange={onChange}
        />
      );

    case "select":
      return (
        <FieldSelect
          field={field}
          value={value ?? ""}
          error={error}
          options={field.options ?? []}
          onChange={onChange}
        />
      );

    case "checkbox":
      return (
        <FieldCheckbox
          field={field}
          value={value ?? false}
          onChange={onChange}
        />
      );

    default:
      return <p>Unsupported field: {field.type}</p>;
  }
}
