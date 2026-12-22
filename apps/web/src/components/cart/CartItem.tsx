import Image from "next/image";
import { removeFromCart, updateCartQuantity } from "../../actions/cart";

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
  item: CartItemData;
}

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

export default function CartItem({ item }: CartItemProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-gray-200 py-6 sm:flex-row sm:items-center">
      <Image
        width={'96'}
        height={'96'}
        src={item.image}
        alt={item.name}
        className="h-24 w-24 rounded-lg object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900">
          {item.name}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {currency.format(item.price)} each
        </p>

        <p className="mt-2 font-semibold text-gray-900">
          {currency.format(item.subtotal)}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <form action={updateCartQuantity} className="flex items-center gap-2">
          <input
            type="hidden"
            name="productId"
            value={item.productId}
          />

          <input
            type="number"
            name="quantity"
            min="1"
            max="99"
            defaultValue={item.quantity}
            required
            className="w-16 rounded-lg border border-gray-300 px-2 py-2 text-center text-sm"
          />

          <button
            type="submit"
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-100"
          >
            Update
          </button>
        </form>

        <form action={removeFromCart}>
          <input
            type="hidden"
            name="productId"
            value={item.productId}
          />

          <button
            type="submit"
            className="text-sm font-medium text-red-600 hover:text-red-700"
          >
            Remove
          </button>
        </form>
      </div>
    </div>
  );
}
