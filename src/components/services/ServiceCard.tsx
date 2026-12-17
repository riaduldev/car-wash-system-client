import Image from "next/image";
import Link from "next/link";
import { CarFront, Clock, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Service } from "@/lib/api/services";
import { ROUTES } from "@/components/ui/shared/site-navigation";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

/** One service in the public list. */
export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Card className="flex h-full flex-col">
      <div className="relative aspect-video overflow-hidden bg-muted">
        {service.image ? (
          <Image
            src={service.image}
            alt={service.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            <CarFront className="size-10" aria-hidden />
          </div>
        )}
      </div>

      <CardHeader>
        <CardTitle className="line-clamp-1">{service.name}</CardTitle>
        <CardDescription className="line-clamp-2">
          {service.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="flex flex-wrap items-center gap-3 text-sm">
        <Badge variant="secondary">
          <MapPin aria-hidden />
          {service.branch}
        </Badge>
        <span className="flex items-center gap-1 text-muted-foreground">
          <Clock className="size-4" aria-hidden />
          {service.duration} min
        </span>
      </CardContent>

      <CardFooter className="mt-auto justify-between gap-3">
        <span className="text-lg font-semibold">
          {priceFormatter.format(service.price)}
        </span>
        <Button
          nativeButton={false}
          render={<Link href={`${ROUTES.services}/${service._id}`} />}
        >
          View details
        </Button>
      </CardFooter>
    </Card>
  );
}
