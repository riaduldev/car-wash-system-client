import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { getDashboardHome } from "./dashboard-navigation";
import { isBranch, type Branch } from "./branches";
import { normalizeUserRole, type UserRole } from "./roles";
import { ROUTES } from "@/components/ui/shared/site-navigation";

/**
 * Server-side dashboard auth helpers.
 *
 * Server components only — these read the request headers and the
 * Better Auth session, so never import them from a "use client" file.
 */

export type DashboardUser = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: UserRole;
  /** Branch of a branch manager; null for every other role. */
  branch: Branch | null;
};

/**
 * Read the signed-in user once per request. `cache()` dedupes the
 * lookup when both the dashboard layout and a page call it.
 */
export const getDashboardUser = cache(
  async (): Promise<DashboardUser | null> => {
    const session = await auth.api.getSession({ headers: await headers() });
    const user = session?.user;
    if (!user) return null;

    // Stored roles could predate the role field — always normalise.
    const role = normalizeUserRole(user.role);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      image: user.image ?? null,
      role,
      // A branch only means something for a branch manager.
      branch:
        role === "branchManager" && isBranch(user.branch)
          ? user.branch
          : null,
    };
  },
);

/** Require a signed-in user, otherwise send them to the login page. */
export async function requireDashboardUser(): Promise<DashboardUser> {
  const user = await getDashboardUser();
  if (!user) redirect(ROUTES.login);
  return user;
}

/**
 * Require one of the allowed roles. Users without permission are sent
 * back to the home of their own dashboard.
 */
export async function requireDashboardRole(
  allowed: readonly UserRole[],
): Promise<DashboardUser> {
  const user = await requireDashboardUser();
  if (!allowed.includes(user.role)) redirect(getDashboardHome(user.role));
  return user;
}
