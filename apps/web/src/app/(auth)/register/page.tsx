
import Link from "next/link";
import Form from "../../../components/form/Form";
import { signupAction } from "../../../actions/auth";
import FormField from "../../../components/form/FormField";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <Form
        title="Create Account"
        description="Create an account to get started."
        action={signupAction}
        submitLabel="Create Account"
        footer={
          <>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-gray-900 hover:underline"
            >
              Login
            </Link>
          </>
        }
      >
        <FormField
          label="Email Address"
          name="email"
          type="email"
          placeholder="Enter your email"
        />

        <FormField
          label="Password"
          name="password"
          type="password"
          placeholder="Create a password"
          minLength={8}
        />

        <FormField
          label="Confirm Password"
          name="confirmPassword"
          type="password"
          placeholder="Confirm your password"
          minLength={8}
        />
      </Form>
    </main>
  );
}
