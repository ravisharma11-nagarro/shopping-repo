import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="text-2xl font-bold text-gray-900"
            >
              Shop<span className="text-blue-600">Store</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-6 text-gray-500">
              Your one-stop destination for quality products
              and a seamless online shopping experience.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-500">
              <li>
                <Link href="/" className="hover:text-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-blue-600">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-blue-600">
                  Shopping Cart
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-500">
              <li>
                <Link href="/contact" className="hover:text-blue-600">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-blue-600">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-blue-600">
                  Shipping Information
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Legal
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-gray-500">
              <li>
                <Link href="/privacy" className="hover:text-blue-600">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-blue-600">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/refund" className="hover:text-blue-600">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-200 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} ShopStore. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}