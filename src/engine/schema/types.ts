export type FieldType =
  | "text"
  | "number"
  | "select"
  | "checkbox"
  | "radio"
  | "repeater";

export interface BaseField {
  id: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  condition?: ConditionRule;
}

export interface SelectField extends BaseField {
  type: "select";
  options?: { label: string; value: string }[];
  asyncOptionsKey?: string;
}

export interface TextField extends BaseField {
  type: "text" | "number";
}

export interface CheckboxField extends BaseField {
  type: "checkbox";
}

export interface RepeaterField extends BaseField {
  type: "repeater";
  fields: FieldSchema[];
}

export type FieldSchema =
  | TextField
  | SelectField
  | CheckboxField
  | RepeaterField;

export interface FormSchema {
  title: string;
  fields: FieldSchema[];
}

export interface ConditionRule {
  fieldId: string;
  equals: string | boolean;
}
