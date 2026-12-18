import { Skeleton } from "@/components/ui/skeleton";

/** Shown while ServicesContent loads (see the Suspense in the page). */
export default function ServicesSkeleton() {
  return (
    <div className="space-y-6">
      {/* Branch filter chips */}
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-7 w-20 rounded-lg" />
        ))}
      </div>

      {/* Service cards */}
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
