import { Building2, CalendarCheck, CheckCircle2, Wrench } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Booking } from "@/lib/api/bookings";
import type { Service } from "@/lib/api/services";
import { BRANCHES } from "@/lib/branches";
import DashboardStatCard from "@/components/dashboard/shared/DashboardStatCard";

type AdminBranchesViewProps = {
  services: Service[];
  bookings: Booking[];
};

/** Shows all fixed branches with live service/booking counts. */
export default function AdminBranchesView({
  services,
  bookings,
}: AdminBranchesViewProps) {
  const totalPaid = bookings.filter((booking) => booking.paymentStatus === "paid").length;

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardStatCard
          label="Total branches"
          value={BRANCHES.length}
          description="Fixed branch locations"
          icon={Building2}
        />
        <DashboardStatCard
          label="Total services"
          value={services.length}
          description="Across all branches"
          icon={Wrench}
        />
        <DashboardStatCard
          label="Total bookings"
          value={bookings.length}
          description="All booking records"
          icon={CalendarCheck}
        />
        <DashboardStatCard
          label="Paid bookings"
          value={totalPaid}
          description="Successfully paid"
          icon={CheckCircle2}
        />
      </div>

      {/* Branch cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {BRANCHES.map((branch) => {
          const branchServices = services.filter((service) => service.branch === branch);
          const branchBookings = bookings.filter((booking) => booking.branch === branch);
          const paidBookings = branchBookings.filter(
            (booking) => booking.paymentStatus === "paid",
          ).length;
          const pendingBookings = branchBookings.filter(
            (booking) => booking.paymentStatus === "pending",
          ).length;

          return (
            <Card key={branch}>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <CardTitle className="text-xl">{branch}</CardTitle>
                    <CardDescription>Branch activity summary</CardDescription>
                  </div>
                  <Badge variant="secondary">Active</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <StatItem label="Services" value={branchServices.length} />
                  <StatItem label="Bookings" value={branchBookings.length} />
                  <StatItem label="Paid" value={paidBookings} />
                  <StatItem label="Pending" value={pendingBookings} />
                </dl>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <p className="text-xs text-muted-foreground">
        Branches are fixed for this project: {BRANCHES.join(", ")}.
      </p>
    </div>
  );
}

function StatItem({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-lg font-semibold">{value}</dd>
    </div>
  );
}
