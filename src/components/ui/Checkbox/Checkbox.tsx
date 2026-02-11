type Props = {
  label: string;
  checked: boolean;
  onChange: (val: boolean) => void;
};

export function Checkbox({ label, checked, onChange }: Props) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="w-4 h-4 accent-blue-600"
      />

      <span className="text-sm">{label}</span>
    </label>
  );
}
