"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const API_URL = "http://localhost:3002/api/v1";

async function getAccessToken() {
  const cookieStore = await cookies();
  return cookieStore.get("session")?.value;
}

async function cartRequest(
  endpoint: string,
  method: string,
  body?: Record<string, unknown>
) {
  const token = await getAccessToken();

  if (!token) {
    throw new Error("Please login to manage your cart.");
  }

  if (!API_URL) {
    throw new Error("CART_API_URL is not configured.");
  }

  const response = await fetch(`${API_URL}/api/v1/cart`, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Cart request failed.");
  }

  revalidatePath("/products");

  return response.status === 204 ? null : response.json();
}

export async function addToCart(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");

  if (!productId) {
    throw new Error("Invalid product.");
  }

  await cartRequest(
    "/items",
    "POST",
    { productId, quantity: 1 }
  );
}

export async function updateCartQuantity(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");
  const quantity = Number(formData.get("quantity"));

  if (!productId || !Number.isInteger(quantity) || quantity < 1) {
    throw new Error("Invalid cart item.");
  }

  await cartRequest(
    `/items/${encodeURIComponent(productId)}`,
    "PATCH",
    { quantity }
  );
}

export async function removeFromCart(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");

  if (!productId) {
    throw new Error("Invalid product.");
  }

  await cartRequest(
    `/items/${encodeURIComponent(productId)}`,
    "DELETE"
  );
}