import { addToCart } from "../../actions/cart";

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  quantity: number;
}

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />
      </div>

      <div className="p-4">
        <h2 className="text-base font-semibold text-gray-900">
          {product.name}
        </h2>

        <p className="mt-2 line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="text-xs text-gray-500">
            {product.quantity > 0
              ? `${product.quantity} available`
              : "Out of stock"}
          </span>
        </div>

        <form action={addToCart} className="mt-4">
          <input
            type="hidden"
            name="productId"
            value={product.id}
          />

          <button
            type="submit"
            disabled={product.quantity <= 0}
            className="w-full rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Add to Cart
          </button>
        </form>
      </div>
    </div>
  );
}