
import FormInput from "./FormInput";

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
}

export default function FormField({
  label,
  name,
  type = "text",
  placeholder,
  required = true,
  minLength,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-2 block text-sm font-medium text-gray-800"
      >
        {label}
      </label>

      <FormInput
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        minLength={minLength}
      />
    </div>
  );
}
