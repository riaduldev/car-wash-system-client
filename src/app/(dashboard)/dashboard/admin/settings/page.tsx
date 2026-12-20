import { Suspense } from "react";
import { requireDashboardRole } from "@/lib/dashboard-session";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import AdminSettingsView from "@/components/dashboard/admin/settings/AdminSettingsView";

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <SettingsContent />
    </Suspense>
  );
}

async function SettingsContent() {
  await requireDashboardRole(["admin"]);

  const section = getDashboardSection("admin", "settings");

  return <AdminSettingsView title={section.label} description={section.description} />;
}
