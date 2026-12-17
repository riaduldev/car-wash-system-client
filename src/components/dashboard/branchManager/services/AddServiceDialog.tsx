"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Building, LoaderCircle, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { createService } from "@/lib/actions/services";
import type { Branch } from "@/lib/branches";

type ServiceFormValues = {
  name: string;
  image: string;
  description: string;
  price: string;
  duration: string;
  /** One feature per line. */
  features: string;
  /** Comma separated, optional. */
  slots: string;
};

type ServiceFormErrors = Partial<Record<keyof ServiceFormValues, string>>;

const INITIAL_VALUES: ServiceFormValues = {
  name: "",
  image: "",
  description: "",
  price: "",
  duration: "",
  features: "",
  slots: "",
};

/** "Exterior wash\nInterior vacuum" -> ["Exterior wash", "Interior vacuum"] */
function toLines(value: string): string[] {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

/** "09:00, 11:00" -> ["09:00", "11:00"] */
function toCommaList(value: string): string[] {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function validate(values: ServiceFormValues): ServiceFormErrors {
  const errors: ServiceFormErrors = {};

  if (!values.name.trim()) errors.name = "Service name is required.";
  if (!values.description.trim())
    errors.description = "Description is required.";
  if (!values.price || Number(values.price) <= 0)
    errors.price = "Enter a price greater than 0.";
  if (!values.duration || Number(values.duration) <= 0)
    errors.duration = "Enter a duration in minutes.";
  if (
    values.image.trim() &&
    !/^https?:\/\/\S+$/i.test(values.image.trim())
  ) {
    errors.image = "Image must be a valid http(s) URL.";
  }

  return errors;
}

/**
 * "Add service" button + shadcn dialog form.
 *
 * The branch is not part of the form: it always comes from the signed-in
 * manager's account (`branch` prop) and the server action re-reads it
 * from the session, so it cannot be changed from the browser.
 *
 * On submit it calls the `createService` server action, shows a toast
 * and refreshes the server-rendered table.
 */
export default function AddServiceDialog({ branch }: { branch: Branch | null }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<ServiceFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ServiceFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField<K extends keyof ServiceFormValues>(
    field: K,
    value: ServiceFormValues[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
    // Clear the error as soon as the user edits that field.
    setErrors((current) =>
      current[field] ? { ...current, [field]: undefined } : current,
    );
  }

  function handleOpenChange(nextOpen: boolean) {
    if (isSubmitting) return;
    setOpen(nextOpen);
    if (!nextOpen) setErrors({});
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      await createService({
        name: values.name.trim(),
        image: values.image.trim() || undefined,
        description: values.description.trim(),
        price: Number(values.price),
        duration: Number(values.duration),
        features: toLines(values.features),
        slots: toCommaList(values.slots),
      });

      toast.add({
        type: "success",
        title: "Service added",
        description: `${values.name.trim()} is now available.`,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast.add({
        type: "error",
        title: "Couldn't add the service",
        description:
          error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button />}>
        <Plus aria-hidden />
        Add service
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add a new service</DialogTitle>
          <DialogDescription>
            Create a wash service for your branch. It appears in your list
            right away.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            <Field data-invalid={errors.name ? true : undefined}>
              <FieldLabel htmlFor="service-name">Service name</FieldLabel>
              <Input
                id="service-name"
                name="name"
                placeholder="Premium exterior wash"
                value={values.name}
                onChange={(event) => updateField("name", event.target.value)}
                disabled={isSubmitting}
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "service-name-error" : undefined}
              />
              {errors.name && (
                <FieldError id="service-name-error">{errors.name}</FieldError>
              )}
            </Field>

            {/* Read-only: the branch comes from the manager's account. */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-muted/40 px-3 py-2">
              <span className="flex items-center gap-2 text-sm font-medium">
                <Building
                  className="size-4 text-muted-foreground"
                  aria-hidden
                />
                Branch
              </span>
              <Badge variant="secondary">{branch ?? "Not assigned"}</Badge>
            </div>
            {!branch && (
              <FieldDescription className="text-destructive">
                Your account has no branch assigned. Ask an admin to set your
                branch before adding services.
              </FieldDescription>
            )}

            <Field data-invalid={errors.image ? true : undefined}>
              <FieldLabel htmlFor="service-image">
                Image URL{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </FieldLabel>
              <Input
                id="service-image"
                name="image"
                type="url"
                placeholder="https://example.com/wash.jpg"
                value={values.image}
                onChange={(event) => updateField("image", event.target.value)}
                disabled={isSubmitting}
                aria-invalid={errors.image ? true : undefined}
                aria-describedby="service-image-description"
              />
              <FieldDescription id="service-image-description">
                Direct link to a photo of the service.
              </FieldDescription>
              {errors.image && (
                <FieldError id="service-image-error">{errors.image}</FieldError>
              )}
            </Field>

            <Field data-invalid={errors.description ? true : undefined}>
              <FieldLabel htmlFor="service-description">
                Description
              </FieldLabel>
              <Textarea
                id="service-description"
                name="description"
                rows={3}
                placeholder="What does this service include?"
                value={values.description}
                onChange={(event) =>
                  updateField("description", event.target.value)
                }
                disabled={isSubmitting}
                aria-invalid={errors.description ? true : undefined}
                aria-describedby={
                  errors.description ? "service-description-error" : undefined
                }
              />
              {errors.description && (
                <FieldError id="service-description-error">
                  {errors.description}
                </FieldError>
              )}
            </Field>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field data-invalid={errors.price ? true : undefined}>
                <FieldLabel htmlFor="service-price">Price (USD)</FieldLabel>
                <Input
                  id="service-price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  inputMode="decimal"
                  placeholder="25"
                  value={values.price}
                  onChange={(event) =>
                    updateField("price", event.target.value)
                  }
                  disabled={isSubmitting}
                  aria-invalid={errors.price ? true : undefined}
                  aria-describedby={
                    errors.price ? "service-price-error" : undefined
                  }
                />
                {errors.price && (
                  <FieldError id="service-price-error">
                    {errors.price}
                  </FieldError>
                )}
              </Field>

              <Field data-invalid={errors.duration ? true : undefined}>
                <FieldLabel htmlFor="service-duration">
                  Duration (minutes)
                </FieldLabel>
                <Input
                  id="service-duration"
                  name="duration"
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  placeholder="45"
                  value={values.duration}
                  onChange={(event) =>
                    updateField("duration", event.target.value)
                  }
                  disabled={isSubmitting}
                  aria-invalid={errors.duration ? true : undefined}
                  aria-describedby={
                    errors.duration ? "service-duration-error" : undefined
                  }
                />
                {errors.duration && (
                  <FieldError id="service-duration-error">
                    {errors.duration}
                  </FieldError>
                )}
              </Field>
            </div>

            <Field>
              <FieldLabel htmlFor="service-features">Key features</FieldLabel>
              <Textarea
                id="service-features"
                name="features"
                rows={3}
                placeholder={"Exterior wash\nInterior vacuum\nTire shine"}
                value={values.features}
                onChange={(event) =>
                  updateField("features", event.target.value)
                }
                disabled={isSubmitting}
                aria-describedby="service-features-description"
              />
              <FieldDescription id="service-features-description">
                One feature per line.
              </FieldDescription>
            </Field>

            <Field>
              <FieldLabel htmlFor="service-slots">
                Available slots{" "}
                <span className="font-normal text-muted-foreground">
                  (optional)
                </span>
              </FieldLabel>
              <Input
                id="service-slots"
                name="slots"
                placeholder="09:00, 11:00, 14:00"
                value={values.slots}
                onChange={(event) => updateField("slots", event.target.value)}
                disabled={isSubmitting}
                aria-describedby="service-slots-description"
              />
              <FieldDescription id="service-slots-description">
                Comma separated time slots.
              </FieldDescription>
            </Field>
          </FieldGroup>

          <DialogFooter className="mt-6">
            <DialogClose
              render={
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                />
              }
            >
              Cancel
            </DialogClose>
            <Button type="submit" disabled={isSubmitting || !branch}>
              {isSubmitting ? (
                <>
                  <LoaderCircle className="animate-spin" aria-hidden />
                  Saving…
                </>
              ) : (
                "Save service"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
