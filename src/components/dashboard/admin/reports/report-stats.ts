import type { Booking } from "@/lib/api/bookings";
import type { Service } from "@/lib/api/services";
import { BRANCHES } from "@/lib/branches";

export type BranchReportRow = {
  branch: string;
  services: number;
  bookings: number;
  paid: number;
  pending: number;
};

export type ReportStats = {
  totalServices: number;
  totalBookings: number;
  paidBookings: number;
  pendingBookings: number;
  cancelledBookings: number;
  confirmedBookings: number;
  branchRows: BranchReportRow[];
  recentBookings: Booking[];
};

/** Build simple report numbers from already-loaded data. */
export function buildReportStats(
  services: Service[],
  bookings: Booking[],
  branches: readonly string[] = BRANCHES,
): ReportStats {
  const sortedBookings = [...bookings].sort((a, b) => {
    const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return bTime - aTime;
  });

  const branchRows: BranchReportRow[] = branches.map((branch) => {
    const branchBookings = bookings.filter((booking) => booking.branch === branch);

    return {
      branch,
      services: services.filter((service) => service.branch === branch).length,
      bookings: branchBookings.length,
      paid: branchBookings.filter((booking) => booking.paymentStatus === "paid").length,
      pending: branchBookings.filter((booking) => booking.paymentStatus === "pending").length,
    };
  });

  return {
    totalServices: services.length,
    totalBookings: bookings.length,
    paidBookings: bookings.filter((booking) => booking.paymentStatus === "paid").length,
    pendingBookings: bookings.filter((booking) => booking.paymentStatus === "pending").length,
    cancelledBookings: bookings.filter((booking) => booking.paymentStatus === "cancelled").length,
    confirmedBookings: bookings.filter((booking) => booking.bookingStatus === "confirmed").length,
    branchRows,
    recentBookings: sortedBookings.slice(0, 5),
  };
}
