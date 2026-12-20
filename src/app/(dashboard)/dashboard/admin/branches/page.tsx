import { Suspense } from "react";
import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getBookings, type Booking } from "@/lib/api/bookings";
import { getServices, type Service } from "@/lib/api/services";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import AdminBranchesView from "@/components/dashboard/admin/branches/AdminBranchesView";

export default function AdminBranchesPage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <BranchesContent />
    </Suspense>
  );
}

async function BranchesContent() {
  await requireDashboardRole(["admin"]);

  const section = getDashboardSection("admin", "branches");

  let services: Service[] = [];
  let bookings: Booking[] = [];
  let servicesError: string | null = null;
  let bookingsError: string | null = null;

  const [servicesResult, bookingsResult] = await Promise.allSettled([
    getServices(),
    getBookings(),
  ]);

  if (servicesResult.status === "fulfilled") {
    services = servicesResult.value;
  } else {
    servicesError =
      servicesResult.reason instanceof Error
        ? servicesResult.reason.message
        : "Could not load services.";
  }

  if (bookingsResult.status === "fulfilled") {
    bookings = bookingsResult.value;
  } else {
    bookingsError =
      bookingsResult.reason instanceof Error
        ? bookingsResult.reason.message
        : "Could not load bookings.";
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{section.label}</h1>
        <p className="text-sm text-muted-foreground">{section.description}</p>
      </header>

      {servicesError ? (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertTitle>Couldn&apos;t load services</AlertTitle>
          <AlertDescription>{servicesError}</AlertDescription>
        </Alert>
      ) : null}

      {bookingsError ? (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertTitle>Couldn&apos;t load bookings</AlertTitle>
          <AlertDescription>{bookingsError}</AlertDescription>
        </Alert>
      ) : null}

      <AdminBranchesView services={services} bookings={bookings} />
    </div>
  );
}
