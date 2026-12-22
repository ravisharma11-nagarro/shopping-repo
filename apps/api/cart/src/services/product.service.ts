export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const PRODUCT_API_URL = process.env.PRODUCT_API_URL || "http://localhost:8000";

export async function getProduct(
  productId: string
): Promise<Product> {
  if (!PRODUCT_API_URL) {
    throw new Error("PRODUCT_API_URL is not configured");
  }

  const response = await fetch(
    `${PRODUCT_API_URL}/api/v1/products/${encodeURIComponent(productId)}`
  );

  if (response.status === 404) {
    throw new Error("Product not found");
  }

  if (!response.ok) {
    throw new Error("Unable to fetch product details");
  }

  const product = (await response.json()) as Product;

  return product;
}