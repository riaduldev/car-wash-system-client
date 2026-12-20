import { Suspense } from "react";
import { getBookings, type Booking } from "@/lib/api/bookings";
import { getServices, type Service } from "@/lib/api/services";
import { getUsers, type UserRecord } from "@/lib/api/users";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import AdminReportsView from "@/components/dashboard/admin/reports/AdminReportsView";
import { buildReportStats } from "@/components/dashboard/admin/reports/report-stats";

export default function AdminReportsPage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <ReportsContent />
    </Suspense>
  );
}

async function ReportsContent() {
  await requireDashboardRole(["admin"]);

  const section = getDashboardSection("admin", "reports");

  let services: Service[] = [];
  let bookings: Booking[] = [];
  let users: UserRecord[] = [];
  const errors: string[] = [];

  const [servicesResult, bookingsResult, usersResult] = await Promise.allSettled([
    getServices(),
    getBookings(),
    getUsers(),
  ]);

  if (servicesResult.status === "fulfilled") {
    services = servicesResult.value;
  } else {
    errors.push(
      servicesResult.reason instanceof Error
        ? servicesResult.reason.message
        : "Could not load services.",
    );
  }

  if (bookingsResult.status === "fulfilled") {
    bookings = bookingsResult.value;
  } else {
    errors.push(
      bookingsResult.reason instanceof Error
        ? bookingsResult.reason.message
        : "Could not load bookings.",
    );
  }

  if (usersResult.status === "fulfilled") {
    users = usersResult.value;
  } else {
    errors.push(
      usersResult.reason instanceof Error
        ? usersResult.reason.message
        : "Could not load users.",
    );
  }

  const stats = buildReportStats(services, bookings);
  const usersCount = usersResult.status === "fulfilled" ? users.length : null;

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{section.label}</h1>
        <p className="text-sm text-muted-foreground">{section.description}</p>
      </header>

      <AdminReportsView stats={stats} usersCount={usersCount} errors={errors} />
    </div>
  );
}
