import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { isBranch } from "@/lib/branches";
import { normalizeUserRole, type UserRole } from "@/lib/roles";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";
import DashboardSectionSkeleton from "../DashboardSectionSkeleton";
import ProfileView from "@/components/dashboard/profile/ProfileView";

/**
 * Reusable profile page for any dashboard role.
 * Loads a fresh session so name/email changes show immediately.
 */
export default function DashboardProfile({ role }: { role: UserRole }) {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <ProfileContent role={role} />
    </Suspense>
  );
}

async function ProfileContent({ role }: { role: UserRole }) {
  await requireDashboardRole([role]);
  const section = getDashboardSection(role, "profile");

  // Read fresh session (no cookie cache) so updates show right away.
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });

  const sessionUser = session?.user;
  if (!sessionUser) redirect(ROUTES.login);

  const normalizedRole = normalizeUserRole(sessionUser.role);

  const user = {
    id: sessionUser.id,
    name: sessionUser.name,
    email: sessionUser.email,
    image: sessionUser.image ?? null,
    role: normalizedRole,
    branch:
      normalizedRole === "branchManager" && isBranch(sessionUser.branch)
        ? sessionUser.branch
        : null,
  };

  return <ProfileView user={user} description={section.description} />;
}
