import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import ServiceCard from "@/components/services/ServiceCard";
import { getServices } from "@/lib/api/services";
import { ROUTES } from "@/components/ui/shared/site-navigation";

export default function FeaturedServicesSection() {
  return (
    <section className="bg-muted/40 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-brand-dark uppercase">
              Our services
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Popular car wash services
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Pick the right service for your car and book it in minutes.
            </p>
          </div>

          <Button
            nativeButton={false}
            variant="outline"
            render={<Link href={ROUTES.services} />}
            className="w-fit"
          >
            View all services
            <ArrowRight aria-hidden />
          </Button>
        </div>

        <Suspense fallback={<ServicesSkeleton />}>
          <FeaturedServicesList />
        </Suspense>
      </div>
    </section>
  );
}

async function FeaturedServicesList() {
  let services: Awaited<ReturnType<typeof getServices>> = [];
  let hasError = false;

  try {
    services = await getServices();
  } catch {
    hasError = true;
  }

  const featured = services.slice(0, 3);

  if (featured.length === 0) {
    return (
      <div className="mt-10 rounded-xl border bg-background p-8 text-center">
        <p className="text-base font-medium">No services to show right now.</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {hasError
            ? "We could not load services at the moment. Please try again later."
            : "New services will appear here soon."}
        </p>
        <Button
          nativeButton={false}
          className="mt-4 bg-brand font-semibold text-zinc-900 hover:bg-brand-dark"
          render={<Link href={ROUTES.services} />}
        >
          Go to services
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {featured.map((service) => (
        <ServiceCard key={service._id} service={service} />
      ))}
    </div>
  );
}

function ServicesSkeleton() {
  return (
    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((item) => (
        <div key={item} className="overflow-hidden rounded-xl border bg-card">
          <Skeleton className="aspect-video w-full" />
          <div className="space-y-3 p-6">
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        </div>
      ))}
    </div>
  );
}
