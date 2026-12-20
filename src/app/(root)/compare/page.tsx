import { Suspense } from "react";
import CompareContent from "@/components/compare/CompareContent";
import CompareSkeleton from "@/components/compare/CompareSkeleton";

export default function ComparePage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <header className="space-y-2">
        <p className="text-sm font-semibold tracking-wide text-brand-dark uppercase">
          Compare services
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
          Find the right wash for your car
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Compare services side by side by price, duration, branch, and features.
        </p>
      </header>

      <div className="mt-8">
        <Suspense fallback={<CompareSkeleton />}>
          <CompareContent />
        </Suspense>
      </div>
    </main>
  );
}
