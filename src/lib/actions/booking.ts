"use server";

import { getAuthToken } from "@/lib/api/auth-token";
import { apiFetch } from "@/lib/api/client";
import type { TCommonApiResponse } from "../../../types/type";

export type BookingCheckoutData = {
  checkoutUrl: string;
};

/**
 * Starts a Stripe Checkout session for a service.
 *
 * Server action: it runs on the server, gets the user's JWT and calls
 * POST /payments/create-checkout-session on the Express API.
 */
export async function createBooking(payload: {
  serviceId: string;
}): Promise<TCommonApiResponse<BookingCheckoutData>> {
  const token = await getAuthToken();

  if (!token) {
    return { success: false, message: "Please log in to continue." };
  }

  try {
    const data = await apiFetch<BookingCheckoutData>(
      "/payments/create-checkout-session",
      {
        method: "POST",
        body: JSON.stringify(payload),
      },
      token,
    );

    return { success: true, message: "Checkout session created", data };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Could not start checkout.",
    };
  }
}
