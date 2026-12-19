import { headers } from "next/headers";
import { auth } from "@/lib/auth";

/**
 * JWT for the signed-in user (Better Auth JWT plugin).
 *
 * Server actions use it when they call the Express API, so the backend can
 * verify who is making the request. Returns null when nobody is signed in.
 */
export async function getAuthToken(): Promise<string | null> {
  try {
    const result = await auth.api.getToken({ headers: await headers() });
    return result?.token ?? null;
  } catch {
    return null;
  }
}
