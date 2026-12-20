import Link from "next/link";
import { MapPin } from "lucide-react";
import { BRANCHES } from "@/lib/branches";
import { ROUTES } from "@/components/ui/shared/site-navigation";

export default function BranchesSection() {
  return (
    <section className="bg-navy py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">
            Our branches
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Find a branch near you
          </h2>
          <p className="mt-3 text-base text-white/75">
            We are available in four major cities. Pick your branch and see the
            services offered there.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BRANCHES.map((branch) => (
            <Link
              key={branch}
              href={`${ROUTES.services}?branch=${encodeURIComponent(branch)}`}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 text-center transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand/15 text-brand">
                <MapPin className="size-6" aria-hidden />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{branch}</h3>
              <p className="mt-1 text-sm text-white/70 group-hover:text-white/90">
                View services
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
