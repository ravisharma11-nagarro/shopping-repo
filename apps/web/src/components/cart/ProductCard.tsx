
import Link from "next/link";
import { addToCart } from "../../actions/cart";
import Image from "next/image";
export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

interface ProductCardProps {
  product: Product;
  isLoggedIn: boolean;
}

export default function ProductCard({
  product,
  isLoggedIn,
}: ProductCardProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200">
      <div className="flex h-48 items-center justify-center bg-gray-50">
        <Image
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain p-4"
        />
      </div>

      <div className="p-5">
        <h3 className="font-semibold">{product.name}</h3>

        <p className="mt-2 text-lg font-semibold">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Available: {product.quantity}
        </p>

        {isLoggedIn ? (
          <form action={addToCart}>
            <input type="hidden" name="productId" value={product?.id ?? ''} />
            <button
              type="submit"
              disabled={product.quantity <= 0}
              className="mt-4 w-full rounded-md bg-black px-4 py-2.5 text-sm text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-400"
            >
              {product.quantity > 0 ? "Add to Cart" : "Out of Stock"}
            </button>
          </form>
        ) : (
          <Link
            href="/login"
            className="mt-4 block w-full rounded-md bg-black px-4 py-2.5 text-center text-sm text-white hover:bg-gray-800"
          >
            Login to Add to Cart
          </Link>
        )}
      </div>
    </div>
  );
}
