import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/components/ui/shared/site-navigation";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=1600&auto=format&fit=crop";

const HIGHLIGHTS = [
  { icon: CheckCircle2, label: "Easy online booking" },
  { icon: ShieldCheck, label: "Trusted service quality" },
  { icon: MapPin, label: "4 branches across Bangladesh" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      {/* Soft background glow */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-brand/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 bottom-0 size-80 rounded-full bg-cyan-400/10 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-20">
        {/* Left: text */}
        <div className="relative z-10 space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/90">
            <Star className="size-4 fill-brand text-brand" aria-hidden />
            Professional car care, made simple
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            A clean car,
            <span className="text-brand"> without the hassle.</span>
          </h1>

          <p className="max-w-xl text-base leading-7 text-white/80 sm:text-lg">
            Book your car wash in minutes. Choose a service, pick a branch, and
            let our team handle the rest.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button
              nativeButton={false}
              size="lg"
              className="bg-brand font-semibold text-zinc-900 hover:bg-brand-dark"
              render={<Link href={ROUTES.services} />}
            >
              Browse services
              <ArrowRight aria-hidden />
            </Button>

            <Button
              nativeButton={false}
              size="lg"
              variant="outline"
              className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
              render={<Link href={ROUTES.services} />}
            >
              Book a wash
            </Button>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
            {HIGHLIGHTS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-sm text-white/85"
              >
                <Icon className="size-4 text-brand" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: image */}
        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
            <Image
              src={HERO_IMAGE}
              alt="A clean car after a professional wash"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent" />
          </div>

          {/* Small floating card */}
          <div className="absolute -bottom-4 left-4 rounded-xl border bg-white p-4 text-foreground shadow-lg sm:-left-6 sm:bottom-6">
            <p className="text-sm font-semibold">Fast &amp; reliable</p>
            <p className="text-xs text-muted-foreground">
              Book online, pay securely
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
