import { getAuthToken } from "./auth-token";
import { apiFetch } from "./client";

/** A booking stored in the `bookings` collection. */
export type Booking = {
  _id: string;
  userId: string | null;
  userEmail: string | null;
  serviceId: string;
  serviceName: string;
  branch: string;
  bookingDate: string | null;
  slot: string | null;
  paymentStatus: "pending" | "paid" | "cancelled";
  bookingStatus: "pending" | "confirmed" | "cancelled";
  stripeSessionId: string | null;
  stripePaymentIntentId: string | null;
  createdAt?: string;
  updatedAt?: string;
};

/**
 * GET /bookings - the API scopes the result by role:
 * user = own, branchManager = own branch, admin = all.
 */
export async function getBookings(): Promise<Booking[]> {
  const token = await getAuthToken();
  if (!token) return [];

  return apiFetch<Booking[]>("/bookings", undefined, token);
}
