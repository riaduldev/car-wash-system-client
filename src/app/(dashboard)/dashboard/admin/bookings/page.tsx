import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function AdminBookingsPage() {
  return (
    <DashboardSectionPage section={getDashboardSection("admin", "bookings")} />
  );
}
