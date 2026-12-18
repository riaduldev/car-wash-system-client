import { CircleAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getServices, type Service } from "@/lib/api/services";
import { normalizeBranch } from "@/lib/branches";
import BranchFilter from "./BranchFilter";
import ServicesGrid from "./ServicesGrid";

type ServicesContentProps = {
  /** Next.js gives search params as a Promise on the server. */
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

/**
 * Loads the services, applies the ?branch filter and renders the list.
 * Server component - the fetch happens on the server.
 */
export default async function ServicesContent({
  searchParams,
}: ServicesContentProps) {
  const { branch } = await searchParams;
  const activeBranch = normalizeBranch(branch);

  let services: Service[] = [];
  let error: string | null = null;

  try {
    services = await getServices();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Could not load services.";
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <CircleAlert aria-hidden />
        <AlertTitle>Couldn&apos;t load services</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  const filteredServices = activeBranch
    ? services.filter((service) => service.branch === activeBranch)
    : services;

  return (
    <div className="space-y-6">
      <BranchFilter activeBranch={activeBranch} />

      {filteredServices.length === 0 ? (
        <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
          {activeBranch
            ? `No services available in ${activeBranch} yet.`
            : "No services available yet. Please check back soon."}
        </p>
      ) : (
        <ServicesGrid services={filteredServices} />
      )}
    </div>
  );
}
