import Link from "next/link";
import { House, LayoutDashboard, SearchX } from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES } from "./site-navigation";

/**
 * Shared 404 view for unmatched URLs.
 *
 * Deliberately a Server Component with plain <Link>s: the root
 * `not-found.tsx` is shipped with every route, so it must not pull
 * client-side UI into every page bundle.
 *
 * Fully responsive: stacked actions on mobile, in a row from `sm` up.
 */

type NotFoundViewProps = {
  title?: string;
  description?: string;
};

// Mirrors the shadcn Button styles without importing the client Button.
const actionClass =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-transparent px-2.5 text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4";

export default function NotFoundView({
  title = "Page not found",
  description = "The page you are looking for doesn't exist or may have moved. Check the address, or head back to a known page.",
}: NotFoundViewProps) {
  return (
    <main className="flex flex-1 items-center justify-center px-4 py-16 sm:px-6 sm:py-24">
      <div className="w-full max-w-md text-center">
        <div className="relative mx-auto flex size-16 items-center justify-center rounded-2xl bg-navy text-brand shadow-lg shadow-navy/20 sm:size-20">
          <SearchX className="size-7 sm:size-9" strokeWidth={1.8} aria-hidden />
          <span
            aria-hidden
            className="absolute -right-1.5 -bottom-1.5 flex size-6 items-center justify-center rounded-full bg-brand text-[0.65rem] font-bold text-navy ring-2 ring-background"
          >
            404
          </span>
        </div>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          {title}
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href={ROUTES.home}
            className={cn(
              actionClass,
              "bg-primary text-primary-foreground hover:bg-primary/80",
            )}
          >
            <House aria-hidden />
            Back to home
          </Link>
          <Link
            href={ROUTES.dashboard}
            className={cn(
              actionClass,
              "border-border bg-background hover:bg-muted hover:text-foreground",
            )}
          >
            <LayoutDashboard aria-hidden />
            Go to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
