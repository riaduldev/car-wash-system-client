import { format } from "date-fns";
import { Wrench } from "lucide-react";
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
import DeleteServiceButton from "@/components/dashboard/shared/DeleteServiceButton";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

type AdminServicesTableProps = {
  services: Service[];
};

/** List of all services for admin, with delete action. */
export default function AdminServicesTable({ services }: AdminServicesTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>All services</CardTitle>
        <CardDescription>
          {services.length === 0
            ? "Services created by branch managers will appear here."
            : `${services.length} service${services.length === 1 ? "" : "s"} across all branches.`}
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
                When branch managers add services, they will show up here.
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
                <TableHead className="hidden sm:table-cell">Duration</TableHead>
                <TableHead className="hidden md:table-cell">Created by</TableHead>
                <TableHead className="hidden lg:table-cell">Created</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {services.map((service) => (
                <TableRow key={service._id}>
                  <TableCell className="max-w-64 whitespace-normal">
                    <span className="block truncate font-medium">{service.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {service.description}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{service.branch}</Badge>
                  </TableCell>
                  <TableCell>{priceFormatter.format(service.price)}</TableCell>
                  <TableCell className="hidden sm:table-cell">
                    {service.duration} min
                  </TableCell>
                  <TableCell className="hidden max-w-44 text-muted-foreground md:table-cell">
                    <span className="block truncate">
                      {service.createdByEmail ?? service.createdBy}
                    </span>
                  </TableCell>
                  <TableCell className="hidden text-muted-foreground lg:table-cell">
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
  );
}
