import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { ArrowLeft, CarFront, Check, Clock, MapPin } from "lucide-react";
import PayButton from "@/components/booking/PayButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import { auth } from "@/lib/auth";
import { getBookings } from "@/lib/api/bookings";
import { getServiceById } from "@/lib/api/services";
import { getInitials } from "@/lib/initials";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function BookingPage({ params }: PageProps<"/booking/[id]">) {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={ROUTES.services}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to services
      </Link>

      <Suspense fallback={<BookingSkeleton />}>
        <BookingDetails params={params} />
      </Suspense>
    </main>
  );
}

async function BookingDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = await getServiceById(id);

  if (!service) notFound();

  // Who is booking? The session is read on the server.
  const session = await auth.api.getSession({ headers: await headers() });
  const user = session?.user ?? null;

  // Ek service er jonno ekbar i pay kora jabe - active booking ache kina.
  const existingBooking = user ? await findActiveBooking(service._id) : null;

  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      {/* Service summary */}
      <section className="space-y-4">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
          {service.image ? (
            <Image
              src={service.image}
              alt={service.name}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              <CarFront className="size-12" aria-hidden />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary">
              <MapPin aria-hidden />
              {service.branch}
            </Badge>
            <Badge variant="outline">
              <Clock aria-hidden />
              {service.duration} min
            </Badge>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-navy sm:text-3xl">
            {service.name}
          </h1>
          <p className="leading-relaxed text-muted-foreground">
            {service.description}
          </p>
        </div>

        {service.features?.length > 0 && (
          <div className="space-y-2">
            <h2 className="font-semibold">What&apos;s included</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-brand-dark"
                    aria-hidden
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Price, user info and payment */}
      <aside className="h-fit rounded-xl border p-4 sm:p-6 lg:sticky lg:top-24">
        <p className="text-sm text-muted-foreground">Total price</p>
        <p className="mt-1 text-3xl font-bold">
          {priceFormatter.format(service.price)}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          One-time payment · {service.duration} min wash
        </p>

        <Separator className="my-5" />

        <h2 className="text-sm font-semibold">Booking for</h2>
        {user ? (
          <div className="mt-3 flex items-center gap-3">
            <Avatar size="lg">
              {user.image && <AvatarImage src={user.image} alt="" />}
              <AvatarFallback>
                {getInitials(user.name) ?? "U"}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {user.email}
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            <p className="text-sm text-muted-foreground">
              Log in to your account so we can attach this booking to you.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                nativeButton={false}
                render={<Link href={ROUTES.login} />}
              >
                Log in
              </Button>
              <Button
                size="sm"
                variant="outline"
                nativeButton={false}
                render={<Link href={ROUTES.register} />}
              >
                Create account
              </Button>
            </div>
          </div>
        )}

        <div className="mt-5">
          {existingBooking ? (
            <div className="space-y-3 rounded-lg border bg-muted/40 p-3 text-sm">
              <p className="font-medium">
                You already have a booking for this service.
              </p>
              <p className="text-muted-foreground">
                Payment: {existingBooking.paymentStatus} · Booking:{" "}
                {existingBooking.bookingStatus}
              </p>
              <Button
                variant="outline"
                className="w-full"
                nativeButton={false}
                render={<Link href={ROUTES.dashboard} />}
              >
                View my bookings
              </Button>
            </div>
          ) : user ? (
            <PayButton serviceId={service._id} />
          ) : (
            <Button
              size="lg"
              className="w-full"
              nativeButton={false}
              render={<Link href={ROUTES.login} />}
            >
              Log in to pay
            </Button>
          )}
        </div>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          Your booking is confirmed after payment.
        </p>
      </aside>
    </div>
  );
}

/** The user's active (not cancelled) booking for a service, if any. */
async function findActiveBooking(serviceId: string) {
  try {
    const bookings = await getBookings();
    return (
      bookings.find(
        (booking) =>
          booking.serviceId === serviceId &&
          booking.paymentStatus !== "cancelled",
      ) ?? null
    );
  } catch {
    // If the list fails, let the payment page handle it - the API still
    // refuses a duplicate checkout.
    return null;
  }
}

function BookingSkeleton() {
  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="space-y-4">
        <Skeleton className="aspect-video w-full rounded-xl" />
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-8 w-2/3" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      <Skeleton className="h-72 w-full rounded-xl" />
    </div>
  );
}
