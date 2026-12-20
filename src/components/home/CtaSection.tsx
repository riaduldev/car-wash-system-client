import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE_NUMBER_DISPLAY, PHONE_NUMBER_HREF, ROUTES } from "@/components/ui/shared/site-navigation";

export default function CtaSection() {
  return (
    <section className="bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand/10 px-6 py-10 text-center sm:px-10 sm:py-14">
          <p className="text-sm font-semibold tracking-wide text-brand-dark uppercase">
            Ready for a shine?
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Give your car the care it deserves
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-muted-foreground">
            Book your car wash today and enjoy a fast, professional service at
            your nearest branch.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              nativeButton={false}
              size="lg"
              className="bg-brand font-semibold text-zinc-900 hover:bg-brand-dark"
              render={<Link href={ROUTES.services} />}
            >
              Book a service
              <ArrowRight aria-hidden />
            </Button>

            <Button
              nativeButton={false}
              size="lg"
              variant="outline"
              render={<a href={PHONE_NUMBER_HREF} />}
            >
              <Phone aria-hidden />
              Call {PHONE_NUMBER_DISPLAY}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
