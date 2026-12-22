import Link from "next/link";
import { isUserLoggedin } from "../../actions/auth";
import { getAllItems } from "../../actions/cart";
import { Product } from "../products/card";

export default async function Header() {
  const isLoggedIn = await isUserLoggedin();

  let cartItemCount = 0;

  if (isLoggedIn) {
    try {
      const cart = await getAllItems();

      cartItemCount = cart.items.reduce(
        (total: number, item: Product) => total + item.quantity,
        0
      );
    } catch {
      cartItemCount = 0;
    }
  }

  const hasCartItems = cartItemCount > 0;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-gray-900"
        >
          Shop<span className="text-blue-600">Store</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="text-sm font-medium text-gray-600 hover:text-blue-600"
          >
            Products
          </Link>

          {isLoggedIn && (
            <Link
              href="/cart"
              className={`relative flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${hasCartItems
                  ? "bg-blue-50 text-blue-700 ring-1 ring-blue-200"
                  : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                }`}
            >
              Cart

              {hasCartItems && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-bold text-white">
                  {cartItemCount}
                </span>
              )}
            </Link>
          )}
        </nav>

        {/* Authentication */}
        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <a
                href="/docs"
                target="_blank"
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Get Started (API)
              </a>

              <Link
                href="/logout"
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Logout
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-gray-700 hover:text-blue-600"
              >
                Login
              </Link>

              <Link
                href="/signup"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}