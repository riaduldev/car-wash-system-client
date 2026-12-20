"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CircleAlert, Image as ImageIcon, LoaderCircle, User } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { getInitials } from "@/lib/initials";

type UpdateNameFormProps = {
  name: string;
  image: string | null;
};

type FormErrors = {
  name?: string;
  image?: string;
};

function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function UpdateNameForm({ name, image }: UpdateNameFormProps) {
  const router = useRouter();
  const [nameValue, setNameValue] = useState(name);
  const [imageValue, setImageValue] = useState(image ?? "");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [imageLoadFailed, setImageLoadFailed] = useState(false);

  const trimmedName = nameValue.trim();
  const trimmedImage = imageValue.trim();
  const imageUrlIsValid = trimmedImage !== "" && isValidHttpUrl(trimmedImage);
  const initials = getInitials(nameValue);

  function validate(): FormErrors {
    const nextErrors: FormErrors = {};

    if (!trimmedName) {
      nextErrors.name = "Name is required.";
    } else if (trimmedName.length < 2) {
      nextErrors.name = "Name is too short.";
    }

    if (trimmedImage && !isValidHttpUrl(trimmedImage)) {
      nextErrors.image = "Enter a valid image URL starting with http:// or https://.";
    } else if (trimmedImage && imageLoadFailed) {
      nextErrors.image = "This image could not be loaded. Check the URL.";
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setSubmitError(null);

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSaving(true);

    try {
      const { error } = await authClient.updateUser({
        name: trimmedName,
        image: trimmedImage || null,
      });

      if (error) {
        setSubmitError(error.message || "Could not update your profile.");
        return;
      }

      setMessage("Profile updated successfully.");
      router.refresh();
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Update profile</CardTitle>
        <CardDescription>Change your name and profile photo.</CardDescription>
      </CardHeader>

      <CardContent>
        <form id="update-name-form" onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            {submitError ? (
              <Alert variant="destructive">
                <CircleAlert aria-hidden />
                <AlertTitle>Update failed</AlertTitle>
                <AlertDescription>{submitError}</AlertDescription>
              </Alert>
            ) : null}

            {message ? (
              <Alert>
                <AlertTitle>Saved</AlertTitle>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            ) : null}

            <Field data-invalid={errors.name ? true : undefined}>
              <FieldLabel htmlFor="profile-name">Full name</FieldLabel>
              <div className="relative">
                <User
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <Input
                  id="profile-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={nameValue}
                  onChange={(event) => {
                    setNameValue(event.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    setMessage(null);
                  }}
                  disabled={isSaving}
                  aria-invalid={errors.name ? true : undefined}
                  className="h-11 pl-10"
                />
              </div>
              {errors.name ? <FieldError>{errors.name}</FieldError> : null}
            </Field>

            <Field data-invalid={errors.image ? true : undefined}>
              <FieldLabel htmlFor="profile-image">
                Profile image URL <span className="text-muted-foreground">(optional)</span>
              </FieldLabel>
              <div className="flex items-center gap-3">
                <Avatar size="lg" className="shrink-0">
                  {imageUrlIsValid && !imageLoadFailed ? (
                    <AvatarImage
                      src={trimmedImage}
                      alt="Profile photo preview"
                      onLoadingStatusChange={(status) =>
                        setImageLoadFailed(status === "error")
                      }
                    />
                  ) : null}
                  <AvatarFallback>
                    {initials ?? <User className="size-4" aria-hidden />}
                  </AvatarFallback>
                </Avatar>

                <div className="relative flex-1">
                  <ImageIcon
                    className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden
                  />
                  <Input
                    id="profile-image"
                    name="image"
                    type="url"
                    inputMode="url"
                    autoComplete="photo"
                    placeholder="https://example.com/photo.jpg"
                    value={imageValue}
                    onChange={(event) => {
                      setImageValue(event.target.value);
                      setImageLoadFailed(false);
                      if (errors.image) setErrors((prev) => ({ ...prev, image: undefined }));
                      setMessage(null);
                    }}
                    disabled={isSaving}
                    aria-invalid={errors.image ? true : undefined}
                    className="h-11 pl-10"
                  />
                </div>
              </div>
              <FieldDescription>
                Paste a direct image link. Leave empty to remove the photo.
              </FieldDescription>
              {errors.image ? <FieldError>{errors.image}</FieldError> : null}
            </Field>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-end border-t">
        <Button type="submit" form="update-name-form" disabled={isSaving}>
          {isSaving ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden />
              Saving...
            </>
          ) : (
            "Save changes"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
