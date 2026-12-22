"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

async function getAccessToken() {
  const cookieStore = await cookies();
  return cookieStore.getAll().map((c) => `${c.name}=${c.value}`).join("; ");;
}

async function cartRequest(
  endpoint: string,
  method: string,
  body?: Record<string, unknown>,
  validate?: boolean
) {
  const cookie = await getAccessToken();

  if (!cookie) {
    throw new Error("Please login to manage your cart.");
  }

  if (!API_URL) {
    throw new Error("CART is not configured.");
  }

  const response = await fetch(`${API_URL}/carts${endpoint}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      Cookie: cookie,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    cache: "no-store",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Cart request failed.");
  }

  validate && revalidatePath("/cart");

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
    { productId, quantity: 1 },
    true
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
    { quantity },
    true
  );
}

export async function removeFromCart(formData: FormData) {
  const productId = String(formData.get("productId") ?? "");

  if (!productId) {
    throw new Error("Invalid product.");
  }

  await cartRequest(
    `/items/${encodeURIComponent(productId)}`,
    "DELETE",
    {},
    true
  );
}

export async function getAllItems() {
  const products = await cartRequest(
    `/items`,
    "GET"
  );

  return products;
}