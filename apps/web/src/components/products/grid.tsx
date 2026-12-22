import ProductCard, { type Product } from "./card";

export default function ProductGrid({
  products,
  isUserLoggedIn
}: {
  products: Product[];
  isUserLoggedIn: any
}) {
  if (!products.length) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-lg font-semibold text-gray-900">
          No products available
        </h2>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard isUserLoggedIn={isUserLoggedIn} key={product.id} product={product} />
      ))}
    </div>
  );
}