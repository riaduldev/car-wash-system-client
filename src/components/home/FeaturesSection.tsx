import { CalendarClock, MapPinned, Sparkles } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const FEATURES = [
  {
    icon: Sparkles,
    title: "Quality service",
    description:
      "From a quick exterior wash to a full detail, our team treats every car with care.",
  },
  {
    icon: CalendarClock,
    title: "Easy booking",
    description:
      "Choose a service, see the price, and book online in just a few clicks.",
  },
  {
    icon: MapPinned,
    title: "Multiple branches",
    description:
      "Find a Car Wash branch near you in Dhaka, Chittagong, Khulna, or Sylhet.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-dark uppercase">
            Why choose us
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Everything your car needs
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            We make car care simple, reliable, and convenient for you.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, description }) => (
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
  );
}
