import { Suspense } from "react";
import Link from "next/link";
import { CircleX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import { cancelBookingPayment } from "@/lib/api/payments";

/** Shown when the user leaves Stripe checkout without paying. */
export default function BookingCancelPage({
  searchParams,
}: PageProps<"/booking/cancel">) {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-16 text-center sm:py-24">
      <div className="flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <CircleX className="size-8" aria-hidden />
      </div>

      <h1 className="mt-6 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
        Payment cancelled
      </h1>
      <p className="mt-3 text-muted-foreground">
        No money was taken. You can try again whenever you are ready.
      </p>

      {/* Marks the pending booking as cancelled (needs the session id). */}
      <Suspense fallback={null}>
        <CancelStatus searchParams={searchParams} />
      </Suspense>

      <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
        <Button nativeButton={false} render={<Link href={ROUTES.services} />}>
          Back to services
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href={ROUTES.home} />}
        >
          Go to home
        </Button>
      </div>
    </main>
  );
}

async function CancelStatus({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { session_id } = await searchParams;
  if (typeof session_id !== "string") return null;

  const booking = await cancelBookingPayment(session_id);
  if (!booking) return null;

  return (
    <p className="mt-2 text-xs text-muted-foreground">
      {booking.serviceName} booking is now {booking.bookingStatus}.
    </p>
  );
}
