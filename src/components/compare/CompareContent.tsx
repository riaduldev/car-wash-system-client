import { getServices } from "@/lib/api/services";
import CompareView from "./CompareView";

export default async function CompareContent() {
  let services: Awaited<ReturnType<typeof getServices>> = [];
  let error: string | null = null;

  try {
    services = await getServices();
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Could not load services.";
  }

  return <CompareView services={services} error={error} />;
}
