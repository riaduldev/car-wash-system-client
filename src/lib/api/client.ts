/**
 * Tiny fetch wrapper for the Express API.
 *
 * Every backend response uses the same shape ({ success, message, data }),
 * so one helper can unwrap it and turn failures into a readable error.
 */

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

type ApiEnvelope<T> = {
  success: boolean;
  message: string;
  data: T;
};

/** Thrown when the API answers with an error (or cannot be reached). */
export class ApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/**
 * Call the API and return the unwrapped `data`.
 * Used by both server components (GET) and server actions (POST).
 * Pass `token` for routes that require a logged-in user.
 */
export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
  token?: string,
): Promise<T> {
  const headers = new Headers(init?.headers);
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
      // Dashboard data is always fresh - never serve a cached copy.
      cache: "no-store",
    });
  } catch (error) {
    const details = error instanceof Error ? error.message : String(error);
    throw new ApiError(
      `Unable to reach the car wash API at ${API_URL}. Check that the backend is running and NEXT_PUBLIC_API_URL points to it. Details: ${details}`,
      0,
    );
  }

  const body = (await response
    .json()
    .catch(() => null)) as ApiEnvelope<T> | null;

  if (!response.ok || !body?.success) {
    throw new ApiError(
      body?.message ?? `Request failed with status ${response.status}`,
      response.status,
    );
  }

  return body.data;
}
