import { Suspense } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { normalizeUserRole } from "@/lib/roles";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import ProfileView from "@/components/dashboard/profile/ProfileView";

export default function UserProfilePage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <ProfileContent />
    </Suspense>
  );
}

async function ProfileContent() {
  const section = getDashboardSection("user", "profile");

  // Read fresh session (no cookie cache) so email/name changes show immediately.
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });

  const sessionUser = session?.user;
  if (!sessionUser) redirect(ROUTES.login);

  const role = normalizeUserRole(sessionUser.role);
  if (role !== "user") redirect(ROUTES.dashboard);

  const user = {
    id: sessionUser.id,
    name: sessionUser.name,
    email: sessionUser.email,
    image: sessionUser.image ?? null,
    role,
    branch: null,
  };

  return <ProfileView user={user} description={section.description} />;
}
