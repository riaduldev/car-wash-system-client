import DashboardOverview from "@/components/dashboard/shared/DashboardOverview";


/** Admin dashboard overview — its own route segment and guard. */
export default function AdminDashboardPage() {
  return <DashboardOverview role="admin" />;
}
