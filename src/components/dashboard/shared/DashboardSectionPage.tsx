import { Suspense } from "react";
import {
  getDashboardRouteRoles,
  type DashboardSection,
} from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";
import DashboardSectionPlaceholder from "./DashboardSectionPlaceholder";
import DashboardSectionSkeleton from "./DashboardSectionSkeleton";


export default function DashboardSectionPage({
  section,
}: {
  section: DashboardSection;
}) {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <DashboardSectionContent section={section} />
    </Suspense>
  );
}

async function DashboardSectionContent({
  section,
}: {
  section: DashboardSection;
}) {
  await requireDashboardRole(getDashboardRouteRoles(section.href));

  return (
    <DashboardSectionPlaceholder
      title={section.label}
      description={section.description}
      icon={section.icon}
    />
  );
}
