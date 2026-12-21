
import Link from "next/link";
import { cookies } from "next/headers";

const stats = [
  { label: "Total Users", value: "1,250" },
  { label: "Active Users", value: "890" },
  { label: "Revenue", value: "$24,500" },
  { label: "Pending Orders", value: "32" },
];

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const isLoggedIn = !!cookieStore.get("access_token")?.value;

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="flex items-center justify-between border-b border-gray-200 px-6 py-5">
        <Link href="/dashboard" className="text-xl font-semibold">
          My Dashboard
        </Link>

        <nav className="flex items-center gap-5 text-sm">
          <Link href="/dashboard">Home</Link>

          {isLoggedIn ? (
            <>
              <Link href="/dashboard/settings">Settings</Link>
              <Link href="/logout">Logout</Link>
            </>
          ) : (
            <>
              <Link href="/login">Login</Link>
              <Link
                href="/register"
                className="rounded-md bg-black px-4 py-2 text-white"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <h1 className="text-2xl font-semibold">Dashboard Overview</h1>

        <p className="mt-2 text-sm text-gray-500">
          {isLoggedIn
            ? "Welcome back! Here is your account overview."
            : "Welcome! Explore the dashboard and its features."}
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg border border-gray-200 p-5"
            >
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="mt-3 text-2xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </div>

        {!isLoggedIn && (
          <div className="mt-10 border-t border-gray-200 pt-6">
            <p className="text-sm text-gray-600">
              Sign in to access your account-specific features.
            </p>
            <Link
              href="/login"
              className="mt-4 inline-block rounded-md bg-black px-5 py-2.5 text-sm text-white"
            >
              Login to your account
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
