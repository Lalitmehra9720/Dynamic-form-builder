import { FormRenderer } from "./FormRenderer";
import { exampleSchema } from "../../../engine/schema/exampleSchema";

export default {
  title: "Form/FormRenderer",
  component: FormRenderer,
};

export const Basic = () => <FormRenderer schema={exampleSchema} />;
