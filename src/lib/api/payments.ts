import { getAuthToken } from "./auth-token";
import type { Booking } from "./bookings";
import { apiFetch } from "./client";

/**
 * POST /payments/verify-session - asks the API to check the Stripe
 * session and sync the booking (paid / cancelled / still pending).
 * Used by /booking/success.
 */
export async function verifyBookingPayment(
  sessionId: string,
): Promise<Booking | null> {
  return postSession("/payments/verify-session", sessionId);
}

/**
 * POST /payments/cancel-session - marks a pending booking as cancelled.
 * Used by /booking/cancel.
 */
export async function cancelBookingPayment(
  sessionId: string,
): Promise<Booking | null> {
  return postSession("/payments/cancel-session", sessionId);
}

/** Shared fetch for both endpoints; null when it can't be done. */
async function postSession(
  path: string,
  sessionId: string,
): Promise<Booking | null> {
  const token = await getAuthToken();
  if (!token) return null;

  try {
    return await apiFetch<Booking>(
      path,
      {
        method: "POST",
        body: JSON.stringify({ sessionId }),
      },
      token,
    );
  } catch {
    return null;
  }
}
