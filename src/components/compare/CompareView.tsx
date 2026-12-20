"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { CarFront, Check, Clock, MapPin } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Service } from "@/lib/api/services";
import { BRANCHES } from "@/lib/branches";
import { ROUTES } from "@/components/ui/shared/site-navigation";

type CompareViewProps = {
  services: Service[];
  error: string | null;
};

const MAX_SELECTED = 3;

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export default function CompareView({ services, error }: CompareViewProps) {
  const [branchFilter, setBranchFilter] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    services.slice(0, 2).map((service) => service._id),
  );

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Could not load services</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (services.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-base font-medium">No services available to compare.</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Services will appear here once they are added.
          </p>
        </CardContent>
      </Card>
    );
  }

  const filteredServices =
    branchFilter === "all"
      ? services
      : services.filter((service) => service.branch === branchFilter);

  const selectedServices = services.filter((service) =>
    selectedIds.includes(service._id),
  );

  function toggleService(serviceId: string) {
    setSelectedIds((current) => {
      if (current.includes(serviceId)) {
        return current.filter((id) => id !== serviceId);
      }

      // Keep the comparison small and easy to read.
      if (current.length >= MAX_SELECTED) {
        return current;
      }

      return [...current, serviceId];
    });
  }

  return (
    <div className="space-y-8">
      {/* Branch filter */}
      <div className="space-y-3">
        <p className="text-sm font-medium">Filter by branch</p>
        <div className="flex flex-wrap gap-2">
          <FilterButton
            active={branchFilter === "all"}
            onClick={() => setBranchFilter("all")}
          >
            All branches
          </FilterButton>
          {BRANCHES.map((branch) => (
            <FilterButton
              key={branch}
              active={branchFilter === branch}
              onClick={() => setBranchFilter(branch)}
            >
              {branch}
            </FilterButton>
          ))}
        </div>
      </div>

      {/* Service selection */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-sm font-medium">Choose services to compare</p>
            <p className="text-sm text-muted-foreground">
              Select up to {MAX_SELECTED} services.
            </p>
          </div>
          {selectedIds.length > 0 ? (
            <Button variant="ghost" size="sm" onClick={() => setSelectedIds([])}>
              Clear selection
            </Button>
          ) : null}
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const isSelected = selectedIds.includes(service._id);
            const isDisabled = !isSelected && selectedIds.length >= MAX_SELECTED;

            return (
              <button
                key={service._id}
                type="button"
                onClick={() => toggleService(service._id)}
                disabled={isDisabled}
                className={[
                  "flex items-start gap-3 rounded-xl border p-4 text-left transition",
                  isSelected
                    ? "border-brand bg-brand/5 ring-1 ring-brand/40"
                    : "border-border bg-card hover:bg-muted/40",
                  isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                ].join(" ")}
              >
                <span
                  className={[
                    "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded border",
                    isSelected
                      ? "border-brand bg-brand text-zinc-900"
                      : "border-muted-foreground/30 bg-background",
                  ].join(" ")}
                  aria-hidden
                >
                  {isSelected ? <Check className="size-3.5" /> : null}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{service.name}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                    <span>{service.branch}</span>
                    <span>{priceFormatter.format(service.price)}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {filteredServices.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No services found for this branch.
          </p>
        ) : null}
      </div>

      {/* Comparison result */}
      <div className="space-y-3">
        <h2 className="text-xl font-semibold tracking-tight">Comparison</h2>

        {selectedServices.length < 2 ? (
          <Card>
            <CardContent className="py-10 text-center">
              <p className="text-base font-medium">Select at least 2 services</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Choose two or more services above to compare them side by side.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="overflow-x-auto rounded-xl border bg-card">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b bg-muted/40">
                  <th className="p-4 text-left font-semibold">Feature</th>
                  {selectedServices.map((service) => (
                    <th key={service._id} className="p-4 text-left font-semibold">
                      {service.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <CompareRow label="Image">
                  {selectedServices.map((service) => (
                    <td key={service._id} className="p-4 align-top">
                      <div className="relative h-28 w-full max-w-[220px] overflow-hidden rounded-lg bg-muted">
                        {service.image ? (
                          <Image
                            src={service.image}
                            alt={service.name}
                            fill
                            sizes="220px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-muted-foreground">
                            <CarFront className="size-8" aria-hidden />
                          </div>
                        )}
                      </div>
                    </td>
                  ))}
                </CompareRow>

                <CompareRow label="Branch">
                  {selectedServices.map((service) => (
                    <td key={service._id} className="p-4 align-top">
                      <Badge variant="secondary">
                        <MapPin aria-hidden />
                        {service.branch}
                      </Badge>
                    </td>
                  ))}
                </CompareRow>

                <CompareRow label="Price">
                  {selectedServices.map((service) => (
                    <td key={service._id} className="p-4 align-top font-semibold text-navy">
                      {priceFormatter.format(service.price)}
                    </td>
                  ))}
                </CompareRow>

                <CompareRow label="Duration">
                  {selectedServices.map((service) => (
                    <td key={service._id} className="p-4 align-top">
                      <span className="inline-flex items-center gap-2">
                        <Clock className="size-4 text-muted-foreground" aria-hidden />
                        {service.duration} min
                      </span>
                    </td>
                  ))}
                </CompareRow>

                <CompareRow label="Features">
                  {selectedServices.map((service) => (
                    <td key={service._id} className="p-4 align-top">
                      {service.features && service.features.length > 0 ? (
                        <ul className="space-y-2">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-2">
                              <Check className="mt-0.5 size-4 shrink-0 text-brand-dark" aria-hidden />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-muted-foreground">No features listed</span>
                      )}
                    </td>
                  ))}
                </CompareRow>

                <CompareRow label="Description">
                  {selectedServices.map((service) => (
                    <td key={service._id} className="p-4 align-top text-muted-foreground">
                      {service.description}
                    </td>
                  ))}
                </CompareRow>

                <CompareRow label="Action" last>
                  {selectedServices.map((service) => (
                    <td key={service._id} className="p-4 align-top">
                      <div className="flex flex-wrap gap-2">
                        <Button
                          nativeButton={false}
                          size="sm"
                          variant="outline"
                          render={<Link href={`${ROUTES.services}/${service._id}`} />}
                        >
                          View details
                        </Button>
                        <Button
                          nativeButton={false}
                          size="sm"
                          className="bg-brand font-semibold text-zinc-900 hover:bg-brand-dark"
                          render={<Link href={`${ROUTES.booking}/${service._id}`} />}
                        >
                          Book now
                        </Button>
                      </div>
                    </td>
                  ))}
                </CompareRow>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <Button
      type="button"
      variant={active ? "default" : "outline"}
      size="sm"
      onClick={onClick}
      className={active ? "bg-navy text-white hover:bg-navy-dark" : ""}
    >
      {children}
    </Button>
  );
}

function CompareRow({
  label,
  children,
  last = false,
}: {
  label: string;
  children: ReactNode;
  last?: boolean;
}) {
  return (
    <tr className={last ? "" : "border-b"}>
      <td className="p-4 align-top font-medium text-muted-foreground">{label}</td>
      {children}
    </tr>
  );
}
