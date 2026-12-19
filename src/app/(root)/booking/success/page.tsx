import { Suspense } from "react";
import Link from "next/link";
import { CircleCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import type { Booking } from "@/lib/api/bookings";
import { verifyBookingPayment } from "@/lib/api/payments";

export default function BookingSuccessPage({
  searchParams,
}: PageProps<"/booking/success">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:py-24">
      <Suspense fallback={<Skeleton className="h-40 w-full rounded-xl" />}>
        <SuccessContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SuccessContent({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { session_id } = await searchParams;

  // Ask the API to check the Stripe session and sync the booking, so the
  // status is right even if the webhook has not arrived yet.
  const booking =
    typeof session_id === "string"
      ? await verifyBookingPayment(session_id)
      : null;

  return (
    <>
      <div className="flex size-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <CircleCheck className="size-8" aria-hidden />
      </div>

      <h1 className="mt-6 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
        Payment successful
      </h1>

      <BookingSummary booking={booking} />

      <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        <Button nativeButton={false} render={<Link href={ROUTES.dashboard} />}>
          View my bookings
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href={ROUTES.services} />}
        >
          Browse services
        </Button>
      </div>
    </>
  );
}

function BookingSummary({ booking }: { booking: Booking | null }) {
  if (!booking) {
    return (
      <p className="mt-3 text-muted-foreground">
        Your booking is confirmed. It can take a few seconds to appear in
        your bookings.
      </p>
    );
  }

  return (
    <div className="mt-3 space-y-3">
      <p className="text-muted-foreground">
        {booking.serviceName} · {booking.branch}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Badge
          variant={booking.paymentStatus === "paid" ? "default" : "outline"}
        >
          Payment: {booking.paymentStatus}
        </Badge>
        <Badge variant="outline">Booking: {booking.bookingStatus}</Badge>
      </div>
      {booking.paymentStatus !== "paid" && (
        <p className="text-xs text-muted-foreground">
          The payment is still being confirmed. Refresh this page in a
          moment.
        </p>
      )}
    </div>
  );
}
