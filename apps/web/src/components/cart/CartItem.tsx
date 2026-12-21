
import Image from "next/image";
import {
  removeFromCart,
  updateCartQuantity,
} from "../../actions/cart";

import type { Product } from "./ProductCard";

interface CartItemProps {
  product: Product;
  cartQuantity: number;
}

export default function CartItem({
  product,
  cartQuantity,
}: CartItemProps) {
  const total = product.price * cartQuantity;

  return (
    <div className="flex items-center gap-4 border-b border-gray-200 py-5">
      // eslint-disable-next-line @next/next/no-img-element
      <Image
        src={product.image}
        alt={product.name}
        className="size-20 rounded-md border border-gray-200 object-contain p-2"
      />

      <div className="min-w-0 flex-1">
        <h4 className="truncate font-medium">{product.name}</h4>

        <p className="mt-1 text-sm text-gray-500">
          ₹{product.price.toLocaleString("en-IN")} each
        </p>

        <p className="mt-2 font-semibold">
          ₹{total.toLocaleString("en-IN")}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <form
          action={updateCartQuantity.bind(
            null,
            product.id,
            cartQuantity - 1
          )}
        >
          <button
            type="submit"
            disabled={cartQuantity <= 1}
            aria-label="Decrease quantity"
            className="flex size-8 items-center justify-center rounded border border-gray-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            -
          </button>
        </form>

        <span className="w-6 text-center text-sm font-medium">
          {cartQuantity}
        </span>

        <form
          action={updateCartQuantity.bind(
            null,
            product.id,
            cartQuantity + 1
          )}
        >
          <button
            type="submit"
            disabled={cartQuantity >= product.quantity}
            aria-label="Increase quantity"
            className="flex size-8 items-center justify-center rounded border border-gray-300 disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>
        </form>

        <form action={removeFromCart.bind(null, product.id)}>
          <button
            type="submit"
            aria-label="Remove product"
            className="ml-2 text-xl text-gray-500 hover:text-red-600"
          >
            ×
          </button>
        </form>
      </div>
    </div>
  );
}
