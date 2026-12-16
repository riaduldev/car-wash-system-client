import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function BranchManagerReportsPage() {
  return (
    <DashboardSectionPage section={getDashboardSection("branchManager", "reports")} />
  );
}
