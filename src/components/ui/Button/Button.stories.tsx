import { Button } from "./Button";

export default {
  title: "UI/Button",
  component: Button,
};

export const Primary = () => <Button>Save & Continue</Button>;

export const Disabled = () => <Button disabled>Disabled</Button>;
