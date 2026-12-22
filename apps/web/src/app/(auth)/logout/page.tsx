
import Link from "next/link";
import { logoutAction } from "../../../actions/auth";

export default function LogoutPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm">

        <h1 className="text-2xl font-semibold">
          Logout
        </h1>

        <p className="mt-2 mb-6 text-sm text-gray-500">
          Are you sure you want to logout from your account?
        </p>

        <form action={logoutAction}>
          <button
            type="submit"
            className="w-full rounded-md bg-gray-900 py-2.5 text-sm font-medium text-white hover:bg-gray-700"
          >
            Logout
          </button>
        </form>

        <Link
          href="/"
          className="mt-4 block text-center text-sm text-gray-500 hover:underline"
        >
          Cancel
        </Link>

      </div>
    </main>
  );
}
