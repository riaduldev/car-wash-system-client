"use client";

import { useState } from "react";
import { CreditCard, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { createBooking } from "@/lib/actions/booking";

/**
 * Starts Stripe Checkout for a service and sends the browser to the
 * hosted payment page.
 */
export default function PayButton({ serviceId }: { serviceId: string }) {
  const [isPaying, setIsPaying] = useState(false);

  async function handlePay() {
    setIsPaying(true);

    const result = await createBooking({ serviceId });

    if (!result.success || !result.data?.checkoutUrl) {
      toast.add({
        type: "error",
        title: "Payment could not start",
        description: result.message || "Please try again.",
      });
      setIsPaying(false);
      return;
    }

    // Leave the app for Stripe's hosted checkout page.
    window.location.href = result.data.checkoutUrl;
  }

  return (
    <Button
      size="lg"
      className="w-full"
      onClick={() => void handlePay()}
      disabled={isPaying}
    >
      {isPaying ? (
        <>
          <LoaderCircle className="animate-spin" aria-hidden />
          Starting checkout…
        </>
      ) : (
        <>
          <CreditCard aria-hidden />
          Pay Now
        </>
      )}
    </Button>
  );
}
