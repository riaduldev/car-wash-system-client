import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function BranchManagerBookingsPage() {
  return (
    <DashboardSectionPage section={getDashboardSection("branchManager", "bookings")} />
  );
}
