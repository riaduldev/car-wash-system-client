import { Suspense } from "react";
import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getServices, type Service } from "@/lib/api/services";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import AdminServicesTable from "@/components/dashboard/admin/services/AdminServicesTable";

export default function AdminServicesPage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <ServicesContent />
    </Suspense>
  );
}

async function ServicesContent() {
  await requireDashboardRole(["admin"]);

  const section = getDashboardSection("admin", "services");

  let services: Service[] = [];
  let error: string | null = null;

  try {
    services = await getServices();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Could not load services.";
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{section.label}</h1>
        <p className="text-sm text-muted-foreground">{section.description}</p>
      </header>

      {error ? (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertTitle>Couldn&apos;t load services</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <AdminServicesTable services={services} />
    </div>
  );
}
