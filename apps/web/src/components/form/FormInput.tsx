
interface FormInputProps {
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
}

export default function FormInput({
  name,
  type = "text",
  placeholder,
  required = true,
  minLength,
}: FormInputProps) {
  return (
    <input
      id={name}
      name={name}
      type={type}
      placeholder={placeholder}
      required={required}
      minLength={minLength}
      className="w-full rounded-md border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-gray-700"
    />
  );
}
