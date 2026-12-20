import { Suspense } from "react";
import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getBookings, type Booking } from "@/lib/api/bookings";
import { getServices, type Service } from "@/lib/api/services";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import BranchManagerReportsView from "@/components/dashboard/branchManager/reports/BranchManagerReportsView";
import { buildReportStats } from "@/components/dashboard/admin/reports/report-stats";

export default function BranchManagerReportsPage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <ReportsContent />
    </Suspense>
  );
}

async function ReportsContent() {
  const user = await requireDashboardRole(["branchManager"]);
  const section = getDashboardSection("branchManager", "reports");

  let services: Service[] = [];
  let bookings: Booking[] = [];
  const errors: string[] = [];

  const [servicesResult, bookingsResult] = await Promise.allSettled([
    getServices(),
    getBookings(),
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

  // Reports should only show this manager's branch.
  const branch = user.branch;
  const branchServices = branch
    ? services.filter((service) => service.branch === branch)
    : [];
  const stats = buildReportStats(branchServices, bookings, branch ? [branch] : []);

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{section.label}</h1>
        <p className="text-sm text-muted-foreground">{section.description}</p>
        {branch ? (
          <p className="text-xs text-muted-foreground">Branch: {branch}</p>
        ) : null}
      </header>

      {!branch ? (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertTitle>No branch assigned</AlertTitle>
          <AlertDescription>
            Your account does not have a branch assigned yet. Ask an admin to assign your branch.
          </AlertDescription>
        </Alert>
      ) : null}

      <BranchManagerReportsView stats={stats} errors={errors} branch={branch} />
    </div>
  );
}
