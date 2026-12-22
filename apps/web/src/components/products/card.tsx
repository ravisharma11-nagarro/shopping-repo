
import Link from "next/link";
import Image from "next/image";
import { addToCart } from "../../actions/cart";

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  quantity: number;
}

interface ProductCardProps {
  product: Product;
  isUserLoggedIn: boolean;
}

export default function ProductCard({
  product,
  isUserLoggedIn,
}: ProductCardProps) {
  const isOutOfStock = product.quantity <= 0;

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg">
      <div className="relative aspect-4/3 overflow-hidden bg-gray-100">
        <Image
          fill
          src={product.image}
          alt={product.name}
          unoptimized={product.image.includes("placehold.co")}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-300 hover:scale-105"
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
            {isOutOfStock
              ? "Out of stock"
              : `${product.quantity} available`}
          </span>
        </div>

        {isUserLoggedIn ? (
          <form action={addToCart} className="mt-4">
            <input
              type="hidden"
              name="productId"
              value={product.id}
            />

            <button
              type="submit"
              disabled={isOutOfStock}
              className="w-full rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </button>
          </form>
        ) : (
          <Link
            href="/login"
            className="mt-4 block rounded-lg bg-black px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-800"
          >
            Login to Purchase
          </Link>
        )}
      </div>
    </div>
  );
}
