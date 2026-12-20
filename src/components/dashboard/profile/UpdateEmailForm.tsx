"use client";

import { useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { CircleAlert, LoaderCircle, Mail } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import { updateEmailAction } from "@/lib/actions/profile";

type UpdateEmailFormProps = {
  email: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function UpdateEmailForm({ email }: UpdateEmailFormProps) {
  const router = useRouter();
  const [emailValue, setEmailValue] = useState(email);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    const nextEmail = emailValue.trim().toLowerCase();

    if (!nextEmail) {
      setError("Email is required.");
      return;
    }

    if (!EMAIL_PATTERN.test(nextEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    if (nextEmail === email.toLowerCase()) {
      setError("This is already your current email.");
      return;
    }

    const formData = new FormData();
    formData.set("email", nextEmail);

    startTransition(async () => {
      const result = await updateEmailAction(formData);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      setMessage(result.message);
      router.refresh();
    });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Change email</CardTitle>
        <CardDescription>
          Update the email address used for your account.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form id="update-email-form" onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            {error ? (
              <Alert variant="destructive">
                <CircleAlert aria-hidden />
                <AlertTitle>Email update failed</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : null}

            {message ? (
              <Alert>
                <AlertTitle>Saved</AlertTitle>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            ) : null}

            <Field data-invalid={error ? true : undefined}>
              <FieldLabel htmlFor="profile-email">Email address</FieldLabel>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <Input
                  id="profile-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={emailValue}
                  onChange={(event) => {
                    setEmailValue(event.target.value);
                    setError(null);
                    setMessage(null);
                  }}
                  disabled={isPending}
                  aria-invalid={error ? true : undefined}
                  className="h-11 pl-10"
                />
              </div>
              <FieldDescription>
                Use an email address you can access.
              </FieldDescription>
              {error ? <FieldError>{error}</FieldError> : null}
            </Field>
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-end border-t">
        <Button type="submit" form="update-email-form" disabled={isPending}>
          {isPending ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden />
              Saving...
            </>
          ) : (
            "Update email"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
