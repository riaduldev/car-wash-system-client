import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function AdminSettingsPage() {
  return (
    <DashboardSectionPage section={getDashboardSection("admin", "settings")} />
  );
}
