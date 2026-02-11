import { FormRenderer } from "./FormRenderer";
import { exampleSchema } from "../../../engine/schema/exampleSchema";

export default {
  title: "Form/FormRenderer",
  component: FormRenderer,
};

export const DynamicSchemaForm = () => (
  <FormRenderer schema={exampleSchema} />
);
