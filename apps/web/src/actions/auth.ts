
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import setCookieParser from 'set-cookie-parser';

export type AuthState = {
  error?: string;
  success?: string;
};

const API_URL = "http://localhost:8000/api/v1/auth";

export async function loginAction(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Email and password are required." };
  }

  if (!API_URL) {
    return { error: "Authentication API is not configured." };
  }

  try {
    const response = await fetch(`${API_URL}/signin`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    if (!response.ok) {
      return { error: "Invalid email or password." };
    }

    const data = await response.json();
      
    const setCookieHeaders = response.headers.getSetCookie();
  
    if (setCookieHeaders.length > 0) {
      const parsedCookies = setCookieParser.parse(setCookieHeaders);
      const cookieStore = await cookies();

      for (const cookie of parsedCookies) {
        cookieStore.set(cookie.name, cookie.value, {
          httpOnly: cookie.httpOnly ?? true,
          secure: false,
          sameSite: (cookie.sameSite as 'lax' | 'strict' | 'none') ?? 'lax',
          path: cookie.path ?? '/',
          maxAge: cookie.maxAge,
          expires: cookie.expires,
        });
      }
    }
  } catch {
    return { error: "Unable to connect to authentication server." };
  }

  redirect("/");
}

export async function isUserLoggedin() {
    const cookieStore = await cookies();
    const isLoggedIn = !!cookieStore.get("session")?.value;
    return isLoggedIn;
}

export async function signupAction(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(
    formData.get("confirmPassword") ?? ""
  );

  if (!email || !password || !confirmPassword) {
    return { error: "All fields are required." };
  }

  if (password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match." };
  }

  if (!API_URL) {
    return { error: "Authentication Server is not configured." };
  }

  try {
    const response = await fetch(`${API_URL}/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    if (!response.ok) {
      return { error: "Unable to create account. Please try again." };
    }

  } catch {
    return { error: "Unable to connect to authentication server." };
  }

  redirect("/login?registered=true");
}

export async function logoutAction() {
  "use server";

  const cookieStore = await cookies();

  cookieStore.delete("session");

  redirect("/login");
}
