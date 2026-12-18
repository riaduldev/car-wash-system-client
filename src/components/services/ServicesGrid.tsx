import type { Service } from "@/lib/api/services";
import ServiceCard from "./ServiceCard";

/** Responsive grid of service cards. */
export default function ServicesGrid({ services }: { services: Service[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service._id} service={service} />
      ))}
    </div>
  );
}
