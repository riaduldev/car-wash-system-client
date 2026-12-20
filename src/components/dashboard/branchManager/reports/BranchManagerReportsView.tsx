import { format } from "date-fns";
import {
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Wrench,
  XCircle,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import DashboardStatCard from "@/components/dashboard/shared/DashboardStatCard";
import type { ReportStats } from "@/components/dashboard/admin/reports/report-stats";

type BranchManagerReportsViewProps = {
  stats: ReportStats;
  errors: string[];
  branch: string | null;
};

export default function BranchManagerReportsView({
  stats,
  errors,
  branch,
}: BranchManagerReportsViewProps) {
  return (
    <div className="space-y-6">
      {errors.length > 0 ? (
        <Alert variant="destructive">
          <AlertTitle>Some report data could not be loaded</AlertTitle>
          <AlertDescription>
            <ul className="list-disc space-y-1 pl-5">
              {errors.map((error) => (
                <li key={error}>{error}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      ) : null}

      {/* Summary cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <DashboardStatCard
          label="Branch services"
          value={stats.totalServices}
          description={branch ? `Services in ${branch}` : "No branch assigned"}
          icon={Wrench}
        />
        <DashboardStatCard
          label="Total bookings"
          value={stats.totalBookings}
          description="Bookings for this branch"
          icon={CalendarCheck}
        />
        <DashboardStatCard
          label="Paid bookings"
          value={stats.paidBookings}
          description="Payment completed"
          icon={CheckCircle2}
        />
        <DashboardStatCard
          label="Pending bookings"
          value={stats.pendingBookings}
          description="Waiting for payment"
          icon={Clock3}
        />
        <DashboardStatCard
          label="Cancelled bookings"
          value={stats.cancelledBookings}
          description={`${stats.confirmedBookings} confirmed booking${stats.confirmedBookings === 1 ? "" : "s"}`}
          icon={XCircle}
        />
      </div>

      {/* Branch summary */}
      <Card>
        <CardHeader>
          <CardTitle>Branch summary</CardTitle>
          <CardDescription>
            {branch ? `Report for ${branch} branch.` : "No branch assigned."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {stats.branchRows.length === 0 ? (
            <p className="text-sm text-muted-foreground">No branch data to show.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Branch</TableHead>
                  <TableHead>Services</TableHead>
                  <TableHead>Bookings</TableHead>
                  <TableHead>Paid</TableHead>
                  <TableHead className="hidden sm:table-cell">Pending</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.branchRows.map((row) => (
                  <TableRow key={row.branch}>
                    <TableCell className="font-medium">{row.branch}</TableCell>
                    <TableCell>{row.services}</TableCell>
                    <TableCell>{row.bookings}</TableCell>
                    <TableCell>{row.paid}</TableCell>
                    <TableCell className="hidden sm:table-cell">{row.pending}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Recent bookings */}
      <Card>
        <CardHeader>
          <CardTitle>Recent bookings</CardTitle>
          <CardDescription>
            Latest {stats.recentBookings.length} booking{stats.recentBookings.length === 1 ? "" : "s"} for this branch.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {stats.recentBookings.length === 0 ? (
            <p className="text-sm text-muted-foreground">No bookings yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead className="hidden sm:table-cell">Customer</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead className="hidden md:table-cell">Status</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stats.recentBookings.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell className="max-w-56 font-medium">
                      <span className="block truncate">{booking.serviceName}</span>
                    </TableCell>
                    <TableCell className="hidden max-w-44 text-muted-foreground sm:table-cell">
                      <span className="block truncate">
                        {booking.userEmail ?? "Unknown"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <PaymentBadge status={booking.paymentStatus} />
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <Badge variant="outline">{booking.bookingStatus}</Badge>
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">
                      {booking.createdAt
                        ? format(new Date(booking.createdAt), "d MMM yyyy")
                        : "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function PaymentBadge({ status }: { status: "pending" | "paid" | "cancelled" }) {
  const variant =
    status === "paid"
      ? "default"
      : status === "cancelled"
        ? "destructive"
        : "outline";

  return <Badge variant={variant}>{status}</Badge>;
}
