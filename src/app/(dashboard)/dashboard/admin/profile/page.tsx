import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function AdminProfilePage() {
  return (
    <DashboardSectionPage section={getDashboardSection("admin", "profile")} />
  );
}
