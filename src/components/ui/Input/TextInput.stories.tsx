import { useState } from "react";
import { TextInput } from "./TextInput";

export default {
  title: "UI/TextInput",
  component: TextInput,
};

export const Basic = () => {
  const [value, setValue] = useState("");

  return (
    <TextInput
      label="Full Name"
      value={value}
      placeholder="Enter your name"
      onChange={setValue}
    />
  );
};

export const WithError = () => (
  <TextInput
    label="Email"
    value=""
    required
    error="Email is required"
    onChange={() => {}}
  />
);
