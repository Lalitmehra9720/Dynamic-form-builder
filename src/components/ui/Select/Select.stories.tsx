import { useState } from "react";
import { Select } from "./Select";

export default {
  title: "UI/Select",
  component: Select,
};

export const Basic = () => {
  const [value, setValue] = useState("");

  return (
    <Select
      label="Employment Status"
      value={value}
      options={[
        { label: "Employed", value: "employed" },
        { label: "Student", value: "student" },
      ]}
      onChange={setValue}
    />
  );
};
