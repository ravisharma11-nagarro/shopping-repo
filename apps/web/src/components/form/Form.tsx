
"use client";

import { useActionState } from "react";
import SubmitButton from "./SubmitButton";

export type AuthState = {
  error?: string;
  success?: string;
};

interface FormProps {
  title: string;
  description: string;
  action: (
    state: AuthState,
    formData: FormData
  ) => Promise<AuthState>;
  submitLabel: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const initialState: AuthState = {};

export default function Form({
  title,
  description,
  action,
  submitLabel,
  children,
  footer,
}: FormProps) {
  const [state, formAction] = useActionState(
    action,
    initialState
  );

  return (
    <div className="w-full max-w-sm">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold">{title}</h1>
        <p className="mt-2 text-sm text-gray-500">
          {description}
        </p>
      </div>

      <form action={formAction} className="space-y-5">
        {children}

        {state.error && (
          <p role="alert" className="text-sm text-red-600">
            {state.error}
          </p>
        )}

        <SubmitButton label={submitLabel} />
      </form>

      {footer && (
        <div className="mt-6 text-center text-sm text-gray-500">
          {footer}
        </div>
      )}
    </div>
  );
}
