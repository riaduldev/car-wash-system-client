import { Suspense } from "react";
import { redirect } from "next/navigation";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import { getDashboardHome } from "@/lib/dashboard-navigation";
import { requireDashboardUser } from "@/lib/dashboard-session";

/**
 * Entry point of the dashboard.
 *
 * Every role has its own dashboard (/dashboard/user,
 * /dashboard/branch-manager, /dashboard/admin), so this route only
 * forwards the signed-in user to the home of their own dashboard.
 * Old bookmarks and the header's "Dashboard" link keep working.
 */
export default function DashboardIndexPage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <RedirectToRoleDashboard />
    </Suspense>
  );
}

async function RedirectToRoleDashboard(): Promise<never> {
  const user = await requireDashboardUser();
  return redirect(getDashboardHome(user.role));
}
