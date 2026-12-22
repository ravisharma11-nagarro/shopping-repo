
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  quantity: number;
}


export async function getProducts(): Promise<Product[]> {

  const response = await fetch(`${API_URL}/products`,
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