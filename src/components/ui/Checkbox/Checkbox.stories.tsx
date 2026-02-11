import { useState } from "react";
import { Checkbox } from "./Checkbox";

export default {
  title: "UI/Checkbox",
  component: Checkbox,
};

export const Basic = () => {
  const [checked, setChecked] = useState(false);

  return (
    <Checkbox
      label="I agree to the terms"
      checked={checked}
      onChange={setChecked}
    />
  );
};
