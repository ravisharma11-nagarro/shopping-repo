import Link from "next/link";
import Image from "next/image";

import { addToCart } from "../../actions/cart";
import { getProducts } from "../../actions/product";
import { isUserLoggedin } from "../../actions/auth";

export default async function DashboardPage() {

  const products = await getProducts();
  const isLoggedIn = await isUserLoggedin();

  const currency = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });

  return (
    <main className="min-h-screen bg-white text-gray-900">

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="rounded-xl bg-gray-50 p-8">
          <h1 className="text-3xl font-bold">
            {isLoggedIn
              ? "Welcome back!"
              : "Welcome to ShopStore"}
          </h1>

          <p className="mt-3 max-w-xl text-sm text-gray-500">
            Discover our latest products and find everything you
            need at great prices.
          </p>

          <Link
            href="products"
            className="mt-6 inline-block rounded-lg bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800"
          >
            Explore Products
          </Link>
        </div>
      </section>

      <section
        id="products"
        className="mx-auto max-w-7xl px-6 pb-16"
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              Featured Products
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Explore our collection of products.
            </p>
          </div>

          <Link
            href="/products"
            className="text-sm font-medium underline underline-offset-4"
          >
            View All
          </Link>
        </div>

        {products.length === 0 ? (
          <p className="py-10 text-center text-gray-500">
            No products available.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <div
                key={product.id}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-md"
              >
                <div className="relative aspect-square bg-gray-50">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-4">
                  <h3 className="font-semibold">
                    {product.name}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold">
                      {currency.format(product.price)}
                    </span>

                    <span className="text-xs text-gray-500">
                      {product.quantity > 0
                        ? "In Stock"
                        : "Out of Stock"}
                    </span>
                  </div>

                  {isLoggedIn ? (
                    <form action={addToCart} className="mt-4">
                      <input
                        type="hidden"
                        name="productId"
                        value={product.id}
                      />

                      <button
                        type="submit"
                        disabled={product.quantity <= 0}
                        className="w-full rounded-lg bg-black px-4 py-3 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
                      >
                        Add to Cart
                      </button>
                    </form>
                  ) : (
                    <Link
                      href="/login"
                      className="mt-4 block rounded-lg bg-black px-4 py-3 text-center text-sm font-medium text-white hover:bg-gray-800"
                    >
                      Login to Purchase
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
