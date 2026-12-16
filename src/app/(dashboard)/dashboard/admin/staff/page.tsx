import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function AdminStaffPage() {
  return (
    <DashboardSectionPage section={getDashboardSection("admin", "staff")} />
  );
}
