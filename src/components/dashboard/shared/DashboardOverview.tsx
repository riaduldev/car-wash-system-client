import { Suspense } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getDashboardNav } from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";
import { getUserRoleLabel, USER_ROLE_DESCRIPTIONS, type UserRole } from "@/lib/roles";
import DashboardSectionSkeleton from "./DashboardSectionSkeleton";

/**
 * Overview of one role's dashboard.
 *
 * The role comes from the route segment (e.g. /dashboard/admin), and the
 * guard makes sure the signed-in user really owns that dashboard before
 * anything renders.
 */
export default function DashboardOverview({ role }: { role: UserRole }) {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <OverviewContent role={role} />
    </Suspense>
  );
}

async function OverviewContent({ role }: { role: UserRole }) {
  const user = await requireDashboardRole([role]);

  const sections = getDashboardNav(role)
    .flatMap((group) => group.items)
    .filter((section) => section.key !== "overview");

  const firstName = user.name.trim().split(/\s+/)[0] || "there";

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome back, {firstName}
          </h1>
          <p className="text-sm text-muted-foreground">
            {USER_ROLE_DESCRIPTIONS[role]}
          </p>
        </div>
        <Badge variant="secondary">{getUserRoleLabel(role)}</Badge>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map(({ key, label, href, description, icon: Icon }) => (
          <Link
            key={key}
            href={href}
            className="rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Card className="h-full transition hover:ring-brand/40">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  {label}
                </CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </section>
    </div>
  );
}
