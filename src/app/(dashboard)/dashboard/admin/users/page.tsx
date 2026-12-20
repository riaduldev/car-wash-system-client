import { Suspense } from "react";
import { CircleAlert } from "lucide-react";
import AdminUsersTable from "@/components/dashboard/admin/users/AdminUsersTable";
import DashboardSectionSkeleton from "@/components/dashboard/shared/DashboardSectionSkeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getUsers, type UserRecord } from "@/lib/api/users";
import {
  getDashboardRouteRoles,
  getDashboardSection,
} from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <UsersContent />
    </Suspense>
  );
}

async function UsersContent() {
  const section = getDashboardSection("admin", "users");
  const admin = await requireDashboardRole(getDashboardRouteRoles(section.href));

  let users: UserRecord[] = [];
  let error: string | null = null;

  try {
    users = await getUsers();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Could not load users.";
  }

  const managers = users.filter((user) => user.role === "branchManager").length;
  const admins = users.filter((user) => user.role === "admin").length;

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          {section.label}
        </h1>
        <p className="text-sm text-muted-foreground">{section.description}</p>
        {!error && (
          <p className="text-xs text-muted-foreground">
            {users.length} users · {managers} branch manager
            {managers === 1 ? "" : "s"} · {admins} admin
            {admins === 1 ? "" : "s"}
          </p>
        )}
      </header>

      {error && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertTitle>Couldn&apos;t load users</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <AdminUsersTable users={users} currentUserId={admin.id} />
    </div>
  );
}
