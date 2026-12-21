import ProductGrid from "../../components/products/grid";
import type { Product } from "../../components/products/card";

const API_URL = "http://localhost:3002";

async function getProducts(): Promise<Product[]> {
  if (!API_URL) {
    throw new Error("PRODUCT_API_URL is not configured.");
  }

  const response = await fetch(
    `${API_URL}/api/v1/products`,
    {
      method: "GET",
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products.");
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.products ?? [];
}

export default async function ProductsPage() {
  const products = await getProducts();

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

        <ProductGrid products={products} />
      </div>
    </main>
  );
}