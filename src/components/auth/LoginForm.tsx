"use client";

/**
 * Login form (static UI for now).
 *
 * handleSubmit() below is intentionally a stub: validate the values,
 * show a loading state, then — where marked TODO — call your real
 * auth API. Nothing here talks to a server yet.
 */

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, LoaderCircle, Mail } from "lucide-react";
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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import GoogleLoginButton from "./GoogleLoginButton";
import PasswordInput from "./PasswordInput";

/* ------------------------------------------------------------------ */
/* Types & validation                                                  */
/* ------------------------------------------------------------------ */

type LoginValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

type LoginErrors = Partial<Pick<LoginValues, "email" | "password">>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateLogin(values: LoginValues): LoginErrors {
  const errors: LoginErrors = {};

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  }

  return errors;
}

const INITIAL_VALUES: LoginValues = {
  email: "",
  password: "",
  rememberMe: false,
};

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

export default function LoginForm() {
  const [values, setValues] = useState<LoginValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Update one field and clear its error as soon as the user fixes it.
  function updateField<K extends keyof LoginValues>(
    field: K,
    value: LoginValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field as keyof LoginErrors];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateLogin(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitError(null);
    setIsSubmitted(false);
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));

      setIsSubmitted(true);
    } catch {
      setSubmitError("We couldn't sign you in right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleGoogleLogin() {
    setSubmitError(null);
    setIsSubmitted(true);
  }

  return (
    <Card className="shadow-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">Welcome back</CardTitle>
        <CardDescription>
          Log in to book a wash and track your appointments.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* noValidate: we validate in handleSubmit() and show FieldErrors */}
        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            {submitError && (
              <Alert variant="destructive">
                <CircleAlert aria-hidden />
                <AlertTitle>Login failed</AlertTitle>
                <AlertDescription>{submitError}</AlertDescription>
              </Alert>
            )}

            {isSubmitted && (
              <Alert>
                <CircleCheck aria-hidden />
                <AlertTitle>Demo only</AlertTitle>
                <AlertDescription>
                  This is a static demo UI. Connect your auth API inside
                  handleSubmit() and the Google button to make this real.
                </AlertDescription>
              </Alert>
            )}

            <Field data-invalid={errors.email ? true : undefined}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <div className="relative">
                <Mail
                  className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden
                />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  disabled={isSubmitting}
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="h-11 pl-10"
                />
              </div>
              {errors.email && (
                <FieldError id="email-error">{errors.email}</FieldError>
              )}
            </Field>

            <PasswordInput
              id="password"
              label="Password"
              value={values.password}
              onChange={(value) => updateField("password", value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              error={errors.password}
              disabled={isSubmitting}
            />

            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <Field orientation="horizontal" className="w-auto">
                <Checkbox
                  id="remember-me"
                  checked={values.rememberMe}
                  onCheckedChange={(checked) =>
                    updateField("rememberMe", checked === true)
                  }
                  disabled={isSubmitting}
                />
                <FieldContent>
                  <FieldLabel htmlFor="remember-me">Remember me</FieldLabel>
                </FieldContent>
              </Field>

              <Link
                href={ROUTES.forgotPassword}
                className="text-sm font-medium text-brand-dark underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:outline-none"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 w-full bg-brand text-[15px] font-semibold text-zinc-900 hover:bg-brand-dark"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="animate-spin" aria-hidden />
                  Signing in…
                </>
              ) : (
                "Log in"
              )}
            </Button>

            <FieldSeparator>or continue with</FieldSeparator>

            <GoogleLoginButton
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href={ROUTES.register}
            className="font-semibold text-brand-dark underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:outline-none"
          >
            Create account
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
