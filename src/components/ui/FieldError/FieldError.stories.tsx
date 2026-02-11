import { FieldError } from "./FieldError";

export default {
  title: "UI/FieldError",
  component: FieldError,
};

export const Example = () => (
  <FieldError message="This field is required" />
);
