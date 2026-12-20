import Link from "next/link";
import {
  Building2,
  CreditCard,
  KeyRound,
  Mail,
  MapPin,
  Shield,
  UserCog,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { BRANCHES } from "@/lib/branches";
import { USER_ROLE_LABELS } from "@/lib/roles";
import { getDashboardSection } from "@/lib/dashboard-navigation";

type AdminSettingsViewProps = {
  title: string;
  description: string;
};

const ROLE_ITEMS = Object.values(USER_ROLE_LABELS);

/** Admin settings page: read-only system info and quick account actions. */
export default function AdminSettingsView({
  title,
  description,
}: AdminSettingsViewProps) {
  const profileSection = getDashboardSection("admin", "profile");

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground">{description}</p>
      </header>

      <div className="grid gap-6 xl:grid-cols-2">
        {/* Account security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <KeyRound className="size-5 text-muted-foreground" aria-hidden />
              Account security
            </CardTitle>
            <CardDescription>
              Manage your admin account password and profile details.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border bg-muted/30 p-4">
              <p className="text-sm font-medium">Password</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Use a strong password and change it from your profile page.
              </p>
            </div>
            <Button
              nativeButton={false}
              variant="outline"
              render={<Link href={profileSection.href} />}
            >
              Go to profile
            </Button>
          </CardContent>
        </Card>

        {/* Branch configuration */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="size-5 text-muted-foreground" aria-hidden />
              Branch configuration
            </CardTitle>
            <CardDescription>
              Branches are fixed for this project and used across services and bookings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {BRANCHES.map((branch, index) => (
              <div key={branch}>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <MapPin className="size-4 text-muted-foreground" aria-hidden />
                    {branch}
                  </div>
                  <Badge variant="secondary">Active</Badge>
                </div>
                {index < BRANCHES.length - 1 ? <Separator className="mt-3" /> : null}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Roles & access */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="size-5 text-muted-foreground" aria-hidden />
              Roles and access
            </CardTitle>
            <CardDescription>
              The system uses role-based access for each dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {ROLE_ITEMS.map((label) => (
                <Badge key={label} variant="outline">
                  {label}
                </Badge>
              ))}
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Admin:</span> manages users, services, branches, and reports.
              </p>
              <p>
                <span className="font-medium text-foreground">Branch Manager:</span> manages services and bookings for their own branch.
              </p>
              <p>
                <span className="font-medium text-foreground">Customer:</span> browses services, books, and pays online.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Platform info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <UserCog className="size-5 text-muted-foreground" aria-hidden />
              Platform configuration
            </CardTitle>
            <CardDescription>
              Current platform setup used by this project.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <dl className="space-y-4 text-sm">
              <InfoRow
                icon={Shield}
                label="Authentication"
                value="Better Auth (email/password + Google)"
              />
              <Separator />
              <InfoRow
                icon={CreditCard}
                label="Payments"
                value="Stripe Checkout"
              />
              <Separator />
              <InfoRow
                icon={Mail}
                label="Booking updates"
                value="Email / account based"
              />
            </dl>
          </CardContent>
        </Card>
      </div>

      <p className="text-xs text-muted-foreground">
        This page shows the current project configuration. Branches and core roles are fixed in code for simplicity.
      </p>
    </div>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Shield;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" aria-hidden />
      <div>
        <dt className="font-medium text-foreground">{label}</dt>
        <dd className="mt-0.5 text-muted-foreground">{value}</dd>
      </div>
    </div>
  );
}
