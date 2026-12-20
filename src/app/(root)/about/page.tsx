import Image from "next/image";
import { Clock, HeartHandshake, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { BRANCHES } from "@/lib/branches";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import CtaSection from "@/components/home/CtaSection";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=1600&auto=format&fit=crop";

const VALUES = [
  {
    icon: Sparkles,
    title: "Quality care",
    description:
      "We treat every car like our own and focus on a clean, careful finish every time.",
  },
  {
    icon: HeartHandshake,
    title: "Honest service",
    description:
      "Clear pricing, simple packages, and friendly support you can trust.",
  },
  {
    icon: Clock,
    title: "Convenience first",
    description:
      "Book online, choose your branch, and save time with a smooth experience.",
  },
];

const STATS = [
  { value: `${BRANCHES.length}+`, label: "Branches" },
  { value: "Easy", label: "Online booking" },
  { value: "Secure", label: "Online payment" },
  { value: "Friendly", label: "Customer support" },
];

export default function AboutPage() {
  return (
    <main>
      {/* Page hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">
            About us
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            We make car care simple and reliable.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Car Wash is a modern car wash booking platform. Our goal is to help
            you keep your car clean without wasting your time.
          </p>
        </div>
      </section>

      {/* Story / mission */}
      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-muted">
            <Image
              src={ABOUT_IMAGE}
              alt="Car being washed by a professional team"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold tracking-wide text-brand-dark uppercase">
              Our mission
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Clean cars, happy drivers
            </h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              We started Car Wash with one simple idea: getting your car washed
              should be easy. Instead of waiting in line or making phone calls,
              you can browse services, compare options, and book the right wash
              for your car online.
            </p>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              With branches in {BRANCHES.join(", ")}, we are working to bring
              trusted car care closer to you.
            </p>

            <ul className="mt-6 space-y-3">
              {[
                "Simple online booking",
                "Clear service details and pricing",
                "Trusted branch-based service",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <ShieldCheck className="size-5 text-brand-dark" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/40 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-brand-dark uppercase">
              Our values
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              What we care about
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              The principles that guide every wash we deliver.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="border-border/70">
                <CardHeader>
                  <div className="mb-2 flex size-12 items-center justify-center rounded-xl bg-brand/15 text-brand-dark">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <CardTitle className="text-xl">{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm leading-6">
                    {description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats / branches */}
      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 rounded-3xl border bg-card p-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-navy">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <p className="text-sm font-semibold tracking-wide text-brand-dark uppercase">
              Where we serve
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              {BRANCHES.map((branch) => (
                <span
                  key={branch}
                  className="inline-flex items-center gap-2 rounded-full border bg-muted/40 px-4 py-2 text-sm font-medium"
                >
                  <MapPin className="size-4 text-brand-dark" aria-hidden />
                  {branch}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </main>
  );
}
