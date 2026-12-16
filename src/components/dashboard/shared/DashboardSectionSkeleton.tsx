/** Skeleton shown while a dashboard page resolves its session guard. */
export default function DashboardSectionSkeleton() {
  return (
    <div
      className="flex flex-1 flex-col gap-6 p-4 sm:p-6"
      aria-busy="true"
      aria-live="polite"
    >
      <div className="space-y-2">
        <div className="h-7 w-48 animate-pulse rounded-md bg-muted" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded-md bg-muted" />
      </div>
      <div className="h-40 animate-pulse rounded-xl bg-muted" />
    </div>
  );
}
