
"use client";

import { useFormStatus } from "react-dom";

interface SubmitButtonProps {
  label: string;
}

export default function SubmitButton({
  label,
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-md bg-gray-900 py-2.5 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-60"
    >
      {pending ? "Please wait..." : label}
    </button>
  );
}
