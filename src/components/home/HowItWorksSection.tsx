import { CalendarCheck, Car, CreditCard } from "lucide-react";

const STEPS = [
  {
    icon: Car,
    title: "Choose a service",
    description: "Browse our services and pick the one that fits your car.",
  },
  {
    icon: CalendarCheck,
    title: "Book your slot",
    description: "Select your branch and confirm your booking details.",
  },
  {
    icon: CreditCard,
    title: "Pay & relax",
    description: "Pay securely online and let our team take care of the rest.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-dark uppercase">
            How it works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Book a wash in 3 simple steps
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            No phone calls, no waiting. Just a clean car.
          </p>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {STEPS.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className="relative rounded-2xl border bg-card p-6 text-center shadow-sm"
            >
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-navy text-brand">
                <Icon className="size-7" aria-hidden />
              </div>
              <p className="mt-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase">
                Step {index + 1}
              </p>
              <h3 className="mt-2 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
