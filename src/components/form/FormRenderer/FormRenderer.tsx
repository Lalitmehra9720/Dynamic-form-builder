import { FormSchema } from "../../../engine/schema/types";
import { useFormState } from "../../../hooks/useFormState";
import { renderField } from "../helpers/renderField";
import { shouldRenderField } from "../../../engine/logic/conditions";
import { Button } from "../../ui/Button/Button";

type Props = {
  schema: FormSchema;
};

export function FormRenderer({ schema }: Props) {
  const { values, errors, setFieldValue } = useFormState();

  return (
    <form className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow space-y-6">
      <h1 className="text-2xl font-bold">{schema.title}</h1>

      {schema.fields.map((field) => {
        const visible = shouldRenderField(field.condition, values);

        if (!visible) return null;

        return (
          <div key={field.id}>
            {renderField({
              field,
              value: values[field.id],
              error: errors[field.id],
              onChange: (val: any) => setFieldValue(field.id, val),
            })}
          </div>
        );
      })}

      <Button type="submit">Save & Continue</Button>
    </form>
  );
}
