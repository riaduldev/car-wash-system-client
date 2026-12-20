import { Suspense } from "react";
import BranchManagerServicesView from "@/components/dashboard/branchManager/services/BranchManagerServicesView";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import { getServices, type Service } from "@/lib/api/services";
import {
  getDashboardRouteRoles,
  getDashboardSection,
} from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";

export default function BranchManagerServicesPage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <ServicesContent />
    </Suspense>
  );
}

async function ServicesContent() {
  const section = getDashboardSection("branchManager", "services");
  const user = await requireDashboardRole(getDashboardRouteRoles(section.href));

  let services: Service[] = [];
  let error: string | null = null;

  try {
    // Load all services for now. Backend middleware can scope this by branch later.
    services = await getServices();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Could not load services.";
  }

  return (
    <BranchManagerServicesView
      services={services}
      error={error}
      branch={user.branch}
    />
  );
}
