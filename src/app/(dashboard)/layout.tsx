import { Suspense, type ReactNode } from "react";
import DashboardSidebar from "@/components/dashboard/shared/DashboardSidebar";
import DashboardTopbar from "@/components/dashboard/shared/DashboardTopbar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { requireDashboardUser } from "@/lib/dashboard-session";


export const instant = false;

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <Suspense fallback={<DashboardShellFallback />}>
        <DashboardShell>{children}</DashboardShell>
      </Suspense>
    </SidebarProvider>
  );
}

async function DashboardShell({ children }: { children: ReactNode }) {
  const user = await requireDashboardUser();

  return (
    <>
      <DashboardSidebar role={user.role} />
      <SidebarInset className="min-w-0">
        <DashboardTopbar role={user.role} />
        <div className="flex flex-1 flex-col">{children}</div>
      </SidebarInset>
    </>
  );
}

function DashboardShellFallback() {
  return (
    <div className="flex min-h-svh flex-1 items-center justify-center text-sm text-muted-foreground">
      Loading dashboard…
    </div>
  );
}
