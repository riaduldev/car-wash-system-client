import type { ReactNode } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  CalendarCheck,
  CarFront,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "@/components/ui/shared/site-navigation";

/**
 * Shared layout for the auth pages (/login, /register).
 *
 * Desktop: split screen — navy branding panel on the left,
 * the form card on the right.
 * Mobile/tablet: branding panel hidden, form card centered full-width.
 */

type Perk = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const PERKS: Perk[] = [
  {
    icon: CalendarCheck,
    title: "Book in seconds",
    description: "Pick a service and a time slot — no phone calls, no queues.",
  },
  {
    icon: BadgeCheck,
    title: "Choose your wash",
    description: "Compare packages side by side and pick what your car needs.",
  },
  {
    icon: ShieldCheck,
    title: "Safe & secure",
    description: "Your bookings and payment details stay protected, always.",
  },
];

function BrandMark({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="relative flex size-11 items-center justify-center overflow-hidden rounded-full bg-navy-dark ring-1 ring-white/15">
        <CarFront className="size-6 text-brand" strokeWidth={1.8} aria-hidden />
        <Sparkles
          className="absolute top-1.5 right-1.5 size-3 text-cyan-300"
          aria-hidden
        />
      </span>
      <span
        className={`text-lg font-bold tracking-tight ${onDark ? "text-white" : "text-navy"}`}
      >
        Car Wash
      </span>
    </span>
  );
}

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex flex-1">
      {/* Branding panel — desktop only */}
      <aside className="relative hidden w-[42%] max-w-xl flex-col justify-between overflow-hidden bg-navy p-10 text-white lg:flex xl:p-14">
        {/* Decorative glow */}
        <div
          aria-hidden
          className="absolute -top-24 -left-24 size-72 rounded-full bg-brand/15 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -right-24 -bottom-24 size-72 rounded-full bg-sky-400/10 blur-3xl"
        />

        <div className="relative">
          <Link
            href={ROUTES.home}
            aria-label="Car Wash — home"
            className="inline-flex rounded-full focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
          >
            <BrandMark onDark />
          </Link>
        </div>

        <div className="relative max-w-md">
          <h2 className="text-3xl leading-tight font-bold xl:text-4xl">
            Your car, sparkling clean —{" "}
            <span className="text-brand">without the queue.</span>
          </h2>

          <ul className="mt-10 space-y-6">
            {PERKS.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Icon className="size-5 text-brand" aria-hidden />
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-white/70">
                    {description}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-white/50">
          Premium wash &amp; detailing, at your doorstep.
        </p>
      </aside>

      {/* Form side */}
      <section className="flex flex-1 items-center justify-center bg-zinc-50 px-4 py-10 sm:px-6 sm:py-14 lg:px-10">
        <div className="w-full max-w-md">
          {/* Small brand mark on mobile/tablet (panel is hidden there) */}
          <div className="mb-6 flex justify-center lg:hidden">
            <Link
              href={ROUTES.home}
              aria-label="Car Wash — home"
              className="inline-flex rounded-full focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:outline-none"
            >
              <BrandMark />
            </Link>
          </div>

          {children}
        </div>
      </section>
    </main>
  );
}
