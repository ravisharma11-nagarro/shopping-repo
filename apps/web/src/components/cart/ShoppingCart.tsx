
import CartItem, { CartItemData } from "./CartItem";
import type { Product } from "./ProductCard";

export interface CartEntry {
  product: CartItemData;
  quantity: number;
}

interface ShoppingCartProps {
  items: CartEntry[];
}

export default function ShoppingCart({
  items,
}: ShoppingCartProps) {
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <section className="rounded-lg border border-gray-200 p-5">
      <h2 className="text-xl font-semibold">
        Shopping Cart ({totalItems})
      </h2>

      {items.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-gray-500">Your cart is empty.</p>
        </div>
      ) : (
        <>
          <div className="mt-4">
            {items.map((item) => (
              <CartItem
                key={item.product.cartItemId}
                product={item.product}
                cartQuantity={item.quantity}
              />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-5">
            <span className="text-lg font-semibold">
              Total Price
            </span>

            <span className="text-xl font-bold">
              ₹{total.toLocaleString("en-IN")}
            </span>
          </div>
        </>
      )}
    </section>
  );
}
