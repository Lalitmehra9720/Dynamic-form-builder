import { FieldError } from "../FieldError/FieldError";

type Option = {
  label: string;
  value: string;
};

type Props = {
  label: string;
  value: string;
  options: Option[];
  required?: boolean;
  error?: string;
  onChange: (val: string) => void;
};

export function Select({
  label,
  value,
  options,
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

      <select
        className="
          border rounded-lg px-3 py-2
          focus:outline-none focus:ring-2 focus:ring-blue-500
        "
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Select...</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      <FieldError message={error} />
    </div>
  );
}
