"use client";

import { format } from "date-fns";
import { CircleAlert, Wrench } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Service } from "@/lib/api/services";
import type { Branch } from "@/lib/branches";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import AddServiceDialog from "./AddServiceDialog";
import DeleteServiceButton from "@/components/dashboard/shared/DeleteServiceButton";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

type BranchManagerServicesViewProps = {
  /** Services created by the signed-in manager. */
  services: Service[];
  /** Message shown when the API could not be reached. */
  error: string | null;
  /** The manager's own branch (from the account), used for new services. */
  branch: Branch | null;
};

/**
 * Services page for a branch manager: "Add service" on top and a table
 * of the services they created.
 */
export default function BranchManagerServicesView({
  services,
  error,
  branch,
}: BranchManagerServicesViewProps) {
  const section = getDashboardSection("branchManager", "services");

  return (
    <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            {section.label}
          </h1>
          <p className="text-sm text-muted-foreground">
            {section.description}
          </p>
        </div>
        <AddServiceDialog branch={branch} />
      </header>

      {error && (
        <Alert variant="destructive">
          <CircleAlert aria-hidden />
          <AlertTitle>Couldn&apos;t load services</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <Card>
        <CardHeader>
          <CardTitle>All services</CardTitle>
          <CardDescription>
            {services.length === 0
              ? "Services created by branch managers will be listed here."
              : `${services.length} service${services.length === 1 ? "" : "s"} in total. Branch filtering comes with the backend middleware.`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {services.length === 0 ? (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Wrench aria-hidden />
                </EmptyMedia>
                <EmptyTitle>No services yet</EmptyTitle>
                <EmptyDescription>
                  Add your first service to start taking bookings at your
                  branch.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Created by</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Duration
                  </TableHead>
                  <TableHead className="hidden md:table-cell">Created</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {services.map((service) => (
                  <TableRow key={service._id}>
                    <TableCell className="max-w-64 whitespace-normal">
                      <span className="block truncate font-medium">
                        {service.name}
                      </span>
                      <span className="block truncate text-xs text-muted-foreground">
                        {service.description}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{service.branch}</Badge>
                    </TableCell>
                    <TableCell>{priceFormatter.format(service.price)}</TableCell>
                    <TableCell className="max-w-44 text-muted-foreground">
                      <span className="block truncate">
                        {service.createdByEmail ?? service.createdBy}
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      {service.duration} min
                    </TableCell>
                    <TableCell className="hidden text-muted-foreground md:table-cell">
                      {service.createdAt
                        ? format(new Date(service.createdAt), "d MMM yyyy")
                        : "—"}
                    </TableCell>
                    <TableCell className="text-right">
                      <DeleteServiceButton
                        serviceId={service._id}
                        serviceName={service.name}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
