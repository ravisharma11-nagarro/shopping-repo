import Image from "next/image";
import {
  removeFromCart,
  updateCartQuantity
} from "../../actions/cart";

export interface CartItemData {
  cartItemId: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  subtotal: number;
}

interface CartItemProps {
  key: string;
  product: CartItemData;
  cartQuantity?: Number;
}

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export default function CartItem({ key, cartQuantity, product }: CartItemProps) {
  const isMinimumQuantity = product.quantity <= 1;
  const isMaximumQuantity = product.quantity >= 99;

  return (
    <div className="flex flex-col gap-4 border-b border-gray-200 py-6 sm:flex-row sm:items-center">
      <Image
        width={96}
        height={96}
        src={product.image}
        alt={product.name}
        unoptimized={product.image.includes("placehold.co")}
        className="h-24 w-24 rounded-lg object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900">
          {product.name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {currency.format(product.price)} each
        </p>

        <p className="mt-2 font-semibold text-gray-900">
          {currency.format(product.subtotal)}
        </p>
      </div>

      <div className="flex items-center gap-2">
        <form action={updateCartQuantity}>
          <input type="hidden" name="productId" value={product.productId} />
          <input
            type="hidden"
            name="quantity"
            value={product.quantity - 1}
          />

          <button
            type="submit"
            disabled={isMinimumQuantity}
            aria-label="Decrease quantity"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-lg font-medium hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            −
          </button>
        </form>

        <span className="min-w-8 text-center text-sm font-semibold text-gray-900">
          {product.quantity}
        </span>

        <form action={updateCartQuantity}>
          <input type="hidden" name="productId" value={product.productId} />
          <input
            type="hidden"
            name="quantity"
            value={product.quantity + 1}
          />

          <button
            type="submit"
            disabled={isMaximumQuantity}
            aria-label="Increase quantity"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 text-lg font-medium hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            +
          </button>
        </form>
      </div>

      <form action={removeFromCart}>
        <input type="hidden" name="productId" value={product.productId} />

        <button
          type="submit"
          aria-label={`Remove ${product.name} from cart`}
          title="Remove item"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 hover:text-red-700"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18" />
            <path d="M8 6V4h8v2" />
            <path d="m19 6-1 14H6L5 6" />
            <path d="M10 11v5M14 11v5" />
          </svg>
        </button>
      </form>
    </div>
  );
}