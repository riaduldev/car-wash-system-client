import { Suspense } from "react";
import ServicesContent from "@/components/services/ServicesContent";
import ServicesSkeleton from "@/components/services/ServicesSkeleton";

/**
 * Public services page.
 *
 * This file only builds the page shell. The data-driven part lives in
 * ServicesContent (inside Suspense), so the header shows instantly while
 * services load.
 */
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
        <Suspense fallback={<ServicesSkeleton />}>
          <ServicesContent searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
