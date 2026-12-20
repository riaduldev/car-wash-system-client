import { getInitials } from "@/lib/initials";
import { getUserRoleLabel } from "@/lib/roles";
import type { DashboardUser } from "@/lib/dashboard-session";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import UpdateNameForm from "./UpdateNameForm";
import UpdateEmailForm from "./UpdateEmailForm";
import ChangePasswordForm from "./ChangePasswordForm";

type ProfileViewProps = {
  user: DashboardUser;
  description: string;
};

export default function ProfileView({ user, description }: ProfileViewProps) {
  const initials = getInitials(user.name);

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">My profile</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </header>

      {/* Profile summary */}
      <Card>
        <CardHeader>
          <CardTitle>Profile information</CardTitle>
          <CardDescription>Your account details.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Avatar className="size-16">
              {user.image ? (
                <AvatarImage src={user.image} alt={user.name} />
              ) : null}
              <AvatarFallback className="text-lg font-semibold">
                {initials ?? "U"}
              </AvatarFallback>
            </Avatar>

            <div className="space-y-1">
              <p className="text-lg font-semibold">{user.name}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Badge variant="secondary">{getUserRoleLabel(user.role)}</Badge>
                {user.branch ? (
                  <Badge variant="outline">Branch: {user.branch}</Badge>
                ) : null}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <UpdateNameForm name={user.name} image={user.image} />
        <UpdateEmailForm email={user.email} />
      </div>

      <ChangePasswordForm />
    </div>
  );
}
