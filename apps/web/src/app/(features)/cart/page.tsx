import Link from "next/link";
import { redirect } from "next/navigation";
import { getAllItems } from "../../../actions/cart";
import CartItem, { CartItemData } from "../../../components/cart/CartItem";

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export default async function CartPage() {
  let cart: {
    cartId?: string;
    items: CartItemData[];
    total: number;
  };

  try {
    cart = await getAllItems();
  } catch {
    redirect("/login?redirect=/cart");
  }

  const totalItems = cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-500">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        {cart.items.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white px-6 py-16 text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              Explore our products and add something to your cart.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-block rounded-lg bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <section className="rounded-xl border border-gray-200 bg-white px-5 lg:col-span-2">
              {cart.items.map((item) => (
                <CartItem key={item.cartItemId} product={item} />
              ))}
            </section>

            <aside className="h-fit rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-6 flex justify-between text-sm text-gray-600">
                <span>Items ({totalItems})</span>
                <span>{currency.format(cart.total)}</span>
              </div>

              <div className="mt-3 flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="my-5 border-t border-gray-200" />

              <div className="flex justify-between font-semibold text-gray-900">
                <span>Total</span>
                <span>{currency.format(cart.total)}</span>
              </div>

              <button
                type="button"
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-lg bg-gray-300 px-5 py-3 font-medium text-gray-600"
              >
                Checkout coming soon
              </button>

              <Link
                href="/products"
                className="mt-4 block text-center text-sm text-gray-600 hover:text-black"
              >
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}