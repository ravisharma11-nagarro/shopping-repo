
import Link from "next/link";
import Form from "../../../components/form/Form";
import FormField from "../../../components/form/FormField";
import { loginAction } from "../../../actions/auth";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <Form
        title="Login"
        description="Welcome back! Please login to your account."
        action={loginAction}
        submitLabel="Login"
        footer={
          <>
            Don't have an account?{" "}
            <Link
              href="/register"
              className="font-medium text-gray-900 hover:underline"
            >
              Sign up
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
          placeholder="Enter your password"
        />
      </Form>
    </main>
  );
}
