import { Suspense } from "react";
import Link from "next/link";
import { CircleAlert } from "lucide-react";
import ServiceCard from "@/components/services/ServiceCard";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getServices, type Service } from "@/lib/api/services";
import { BRANCHES, isBranch } from "@/lib/branches";
import { ROUTES } from "@/components/ui/shared/site-navigation";

export default function ServicesPage({ searchParams }: PageProps<"/services">) {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Our services
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Choose a wash package and book it at the branch that suits you.
        </p>
      </header>

      <div className="mt-8">
        <Suspense fallback={<ServicesGridSkeleton />}>
          <ServicesGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function ServicesGrid({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { branch: branchParam } = await searchParams;

  // ?branch can be repeated, so take the first value.
  const requestedBranch = Array.isArray(branchParam) ? branchParam[0] : branchParam;
  // Ignore unknown branches instead of showing an empty page.
  const activeBranch = isBranch(requestedBranch) ? requestedBranch : null;

  let services: Service[] = [];
  let error: string | null = null;

  try {
    services = await getServices();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Could not load services.";
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <CircleAlert aria-hidden />
        <AlertTitle>Couldn&apos;t load services</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  const filteredServices = activeBranch
    ? services.filter((service) => service.branch === activeBranch)
    : services;

  return (
    <div className="space-y-6">
      <nav aria-label="Filter services by branch" className="flex flex-wrap gap-2">
        <Button
          size="sm"
          variant={activeBranch ? "outline" : "default"}
          nativeButton={false}
          render={<Link href={ROUTES.services} />}
        >
          All branches
        </Button>
        {BRANCHES.map((branch) => (
          <Button
            key={branch}
            size="sm"
            variant={activeBranch === branch ? "default" : "outline"}
            nativeButton={false}
            render={<Link href={`${ROUTES.services}?branch=${branch}`} />}
          >
            {branch}
          </Button>
        ))}
      </nav>

      {filteredServices.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          {activeBranch
            ? `No services available in ${activeBranch} yet.`
            : "No services available yet. Please check back soon."}
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard key={service._id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}

function ServicesGridSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-7 w-20 rounded-lg" />
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="space-y-3 rounded-xl p-4 ring-1 ring-foreground/10"
          >
            <Skeleton className="aspect-video w-full rounded-lg" />
            <Skeleton className="h-5 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}
