"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { getAuthToken } from "@/lib/api/auth-token";
import { apiFetch } from "@/lib/api/client";
import type { UserRecord } from "@/lib/api/users";
import { auth } from "@/lib/auth";
import type { Branch } from "@/lib/branches";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { normalizeUserRole, type UserRole } from "@/lib/roles";

export type UpdateUserRoleInput = {
  userId: string;
  role: UserRole;
  /** Required when the role is branchManager. */
  branch?: Branch;
};

/** PATCH /users/:id/role - admin only. */
export async function updateUserRole(
  input: UpdateUserRoleInput,
): Promise<UserRecord> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    throw new Error("You must be signed in.");
  }
  if (normalizeUserRole(session.user.role) !== "admin") {
    throw new Error("Only an admin can change roles.");
  }

  const token = await getAuthToken();
  if (!token) {
    throw new Error("Your session expired. Please log in again.");
  }

  const updated = await apiFetch<UserRecord>(
    `/users/${input.userId}/role`,
    {
      method: "PATCH",
      body: JSON.stringify({
        role: input.role,
        branch: input.branch,
      }),
    },
    token,
  );

  // The admin users page is a server component - refresh its data.
  revalidatePath(getDashboardSection("admin", "users").href);

  return updated;
}
