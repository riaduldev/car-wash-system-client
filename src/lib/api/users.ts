import { getAuthToken } from "./auth-token";
import { apiFetch } from "./client";
import type { Branch } from "@/lib/branches";
import type { UserRole } from "@/lib/roles";

/** A user as returned by GET /users (safe fields only). */
export type UserRecord = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: UserRole;
  branch: Branch | null;
  createdAt: string | null;
};

/** GET /users - admin only. */
export async function getUsers(): Promise<UserRecord[]> {
  const token = await getAuthToken();
  if (!token) return [];

  return apiFetch<UserRecord[]>("/users", undefined, token);
}
