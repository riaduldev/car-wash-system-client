import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function AdminBranchesPage() {
  return (
    <DashboardSectionPage section={getDashboardSection("admin", "branches")} />
  );
}
