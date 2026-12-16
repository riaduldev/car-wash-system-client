import DashboardSectionPage from "@/components/dashboard/shared/DashboardSectionPage";
import { getDashboardSection } from "@/lib/dashboard-navigation";

export default function UserProfilePage() {
  return (
    <DashboardSectionPage section={getDashboardSection("user", "profile")} />
  );
}
