import { useState } from "react";

export function useFormState() {
  const [values, setValues] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  function setFieldValue(fieldId: string, value: any) {
    setValues((prev) => ({
      ...prev,
      [fieldId]: value,
    }));
  }

  function setFieldError(fieldId: string, message: string) {
    setErrors((prev) => ({
      ...prev,
      [fieldId]: message,
    }));
  }

  return {
    values,
    errors,
    setFieldValue,
    setFieldError,
  };
}
