import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function UserBookingsPage() {
  return (
    <DashboardSectionPage section={getDashboardSection("user", "bookings")} />
  );
}
