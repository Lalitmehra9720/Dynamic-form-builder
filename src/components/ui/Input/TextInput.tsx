import { FieldError } from "../FieldError/FieldError";

type Props = {
  label: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  onChange: (val: string) => void;
};

export function TextInput({
  label,
  value,
  placeholder,
  required,
  error,
  onChange,
}: Props) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      <input
        className="
          border rounded-lg px-3 py-2
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
      />

      <FieldError message={error} />
    </div>
  );
}
