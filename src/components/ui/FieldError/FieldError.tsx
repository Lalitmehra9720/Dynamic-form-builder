type Props = {
  message?: string;
};

export function FieldError({ message }: Props) {
  if (!message) return null;

  return (
    <p className="text-sm text-red-600 mt-1" role="alert">
      {message}
    </p>
  );
}
