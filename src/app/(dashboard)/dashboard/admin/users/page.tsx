import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function AdminUsersPage() {
  return (
    <DashboardSectionPage section={getDashboardSection("admin", "users")} />
  );
}
