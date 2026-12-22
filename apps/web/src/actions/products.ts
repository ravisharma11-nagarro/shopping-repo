"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const CART_API_URL = "http://localhost:8000/api/v1";

export async function addToCart(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");

  if (!productId) {
    throw new Error("Product ID is required.");
  }

  const cookieStore = await cookies();
  const token = cookieStore.get("access_token")?.value;

  if (!token) {
    throw new Error("Please login to add products to your cart.");
  }

  if (!CART_API_URL) {
    throw new Error("CART_API_URL is not configured.");
  }

  const response = await fetch(
    `${CART_API_URL}/carts/items`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        productId,
        quantity: 1,
      }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to add product to cart.");
  }

  revalidatePath("/products");
}