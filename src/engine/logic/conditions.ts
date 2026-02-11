import { ConditionRule } from "../schema/types";

export function shouldRenderField(
  condition: ConditionRule | undefined,
  values: Record<string, any>
) {
  if (!condition) return true;

  const currentValue = values[condition.fieldId];

  return currentValue === condition.equals;
}
