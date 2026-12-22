import ProductGrid from "../../../components/products/grid";
import { getProducts } from "../../../actions/product";
import { isUserLoggedin } from "../../../actions/auth";

export default async function ProductsPage() {
  const products = await getProducts();
  const isLoggedIn = await isUserLoggedin();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Our Products
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Explore our collection of products.
          </p>
        </div>

        <ProductGrid products={products} isUserLoggedIn= {isLoggedIn} />
      </div>
    </main>
  );
}