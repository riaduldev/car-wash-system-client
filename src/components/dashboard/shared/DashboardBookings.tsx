import { Suspense } from "react";
import { format } from "date-fns";
import { CalendarX, CircleAlert } from "lucide-react";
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
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getBookings, type Booking } from "@/lib/api/bookings";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { requireDashboardRole } from "@/lib/dashboard-session";
import type { UserRole } from "@/lib/roles";
import DashboardSectionSkeleton from "./DashboardSectionSkeleton";

/**
 * Bookings page shared by all three dashboards.
 *
 * The API scopes the list by role (user = own, branchManager = own
 * branch, admin = all), so this component only renders what it gets.
 */
export default function DashboardBookings({ role }: { role: UserRole }) {
  return (
    <Suspense fallback={<DashboardSectionSkeleton />}>
      <BookingsContent role={role} />
    </Suspense>
  );
}

async function BookingsContent({ role }: { role: UserRole }) {
  await requireDashboardRole([role]);

  const section = getDashboardSection(role, "bookings");
  const showCustomer = role !== "user";

  let bookings: Booking[] = [];
  let error: string | null = null;

  try {
    bookings = await getBookings();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Could not load bookings.";
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">
          {section.label}
        </h1>
        <p className="text-sm text-muted-foreground">{section.description}</p>
      </header>

      {error && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertTitle>Couldn&apos;t load bookings</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Bookings</CardTitle>
          <CardDescription>
            {bookings.length === 0
              ? "Bookings will appear here after a customer pays."
              : `${bookings.length} booking${bookings.length === 1 ? "" : "s"}.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {bookings.length === 0 ? (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <CalendarX aria-hidden />
                </EmptyMedia>
                <EmptyTitle>No bookings yet</EmptyTitle>
                <EmptyDescription>
                  New bookings show up here as soon as they are paid.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Branch</TableHead>
                  {showCustomer && <TableHead>Customer</TableHead>}
                  <TableHead>Payment</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {bookings.map((booking) => (
                  <TableRow key={booking._id}>
                    <TableCell className="max-w-56 font-medium">
                      <span className="block truncate">
                        {booking.serviceName}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{booking.branch}</Badge>
                    </TableCell>
                    {showCustomer && (
                      <TableCell className="max-w-44 text-muted-foreground">
                        <span className="block truncate">
                          {booking.userEmail ?? "Unknown"}
                        </span>
                      </TableCell>
                    )}
                    <TableCell>
                      <PaymentBadge status={booking.paymentStatus} />
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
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

function PaymentBadge({ status }: { status: Booking["paymentStatus"] }) {
  const variant =
    status === "paid"
      ? "default"
      : status === "cancelled"
        ? "destructive"
        : "outline";

  return <Badge variant={variant}>{status}</Badge>;
}
