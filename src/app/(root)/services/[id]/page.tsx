import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CarFront, Check, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import { getServiceById } from "@/lib/api/services";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function ServiceDetailsPage({
  params,
}: PageProps<"/services/[id]">) {
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={ROUTES.services}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden />
        Back to services
      </Link>

      <Suspense fallback={<ServiceDetailsSkeleton />}>
        <ServiceDetails params={params} />
      </Suspense>
    </main>
  );
}

async function ServiceDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = await getServiceById(id);

  if (!service) notFound();

  const slots = service.slots ?? [];

  return (
    <article className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-muted lg:aspect-square">
        {service.image ? (
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <CarFront className="size-12" aria-hidden />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5">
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
          <h1 className="text-3xl font-bold tracking-tight text-navy">
            {service.name}
          </h1>
          <p className="text-2xl font-semibold">
            {priceFormatter.format(service.price)}
          </p>
        </div>

        <p className="leading-relaxed text-muted-foreground">
          {service.description}
        </p>

        {service.features?.length > 0 && (
          <section className="space-y-2">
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
          </section>
        )}

        {slots.length > 0 && (
          <section className="space-y-2">
            <h2 className="font-semibold">Available slots</h2>
            <div className="flex flex-wrap gap-2">
              {slots.map((slot) => (
                <Badge key={slot} variant="outline">
                  {slot}
                </Badge>
              ))}
            </div>
          </section>
        )}

        <Button
          size="lg"
          className="w-full sm:w-auto"
          nativeButton={false}
          render={
            <Link href={`${ROUTES.booking}?service=${service._id}`} />
          }
        >
          Book now
        </Button>
      </div>
    </article>
  );
}

function ServiceDetailsSkeleton() {
  return (
    <div className="mt-6 grid gap-8 lg:grid-cols-2">
      <Skeleton className="aspect-video w-full rounded-xl lg:aspect-square" />
      <div className="space-y-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-9 w-3/4" />
        <Skeleton className="h-7 w-24" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-9 w-full sm:w-32" />
      </div>
    </div>
  );
}
