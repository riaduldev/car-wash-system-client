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

/**
 * GET /bookings/session/:sessionId - used by /booking/success.
 * Returns null when the booking is not found (or not visible to the user).
 */
export async function getBookingBySession(
  sessionId: string,
): Promise<Booking | null> {
  const token = await getAuthToken();
  if (!token) return null;

  try {
    return await apiFetch<Booking>(
      `/bookings/session/${encodeURIComponent(sessionId)}`,
      undefined,
      token,
    );
  } catch {
    return null;
  }
}
