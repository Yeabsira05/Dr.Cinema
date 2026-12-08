import type { LoginCredentials, LoginResponse } from "@/types/auth";

export async function login(
  credentials: LoginCredentials,
): Promise<LoginResponse> {
  const apiKey = process.env.EXPO_PUBLIC_KVIKMYNDIR_KEY;

  if (!apiKey) {
    throw new Error("Missing API key");
  }

  // fetch sends an http request to a url
  const response = await fetch("https://kvikmyndir.is/api/v2/auth/login", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error(
      response.status === 401
        ? "Sign-in was rejected. Check your credentials."
        : `Sign-in failed (${response.status}). Please try again.`,
    );
  }

  const result: LoginResponse = await response.json();

  if (!result.data?.token || !result.data?.user) {
    throw new Error("The server returned an invalid login reponse.");
  }

  return result;
}
