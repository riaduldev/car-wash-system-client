"use client";

/**
 * Register form (static UI for now).
 *
 * handleSubmit() below is intentionally a stub: validate the values,
 * show a loading state, then — where marked TODO — call your real
 * auth API. Nothing here talks to a server yet.
 */

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CircleAlert,
  CircleCheck,
  LoaderCircle,
  Mail,
  Phone,
  User,
} from "lucide-react";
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
  FieldDescription,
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

type RegisterValues = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
};

type RegisterErrors = Partial<Record<keyof RegisterValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegister(values: RegisterValues): RegisterErrors {
  const errors: RegisterErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  // Accept +880…, 880…, 01… — count digits only, ignore +, -, spaces.
  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!values.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (phoneDigits.length < 11 || phoneDigits.length > 15) {
    errors.phone = "Enter a valid phone number.";
  }

  if (!values.password) {
    errors.password = "Password is required.";
  } else if (values.password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "Please confirm your password.";
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match.";
  }

  if (!values.agreeToTerms) {
    errors.agreeToTerms = "You must agree to the terms to continue.";
  }

  return errors;
}

const INITIAL_VALUES: RegisterValues = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  agreeToTerms: false,
};

/* ------------------------------------------------------------------ */
/* Shared field icon                                                   */
/* ------------------------------------------------------------------ */

function FieldIcon({ icon: Icon }: { icon: typeof Mail }) {
  return (
    <Icon
      className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
      aria-hidden
    />
  );
}

/* ------------------------------------------------------------------ */
/* Form                                                                */
/* ------------------------------------------------------------------ */

export default function RegisterForm() {
  const [values, setValues] = useState<RegisterValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Update one field and clear its error as soon as the user fixes it.
  function updateField<K extends keyof RegisterValues>(
    field: K,
    value: RegisterValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateRegister(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitError(null);
    setIsSubmitted(false);
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));

      setIsSubmitted(true);
    } catch {
      setSubmitError("We couldn't create your account. Please try again.");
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
        <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
        <CardDescription>
          Join Car Wash to book services and manage your appointments.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {/* noValidate: we validate in handleSubmit() and show FieldErrors */}
        <form onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            {submitError && (
              <Alert variant="destructive">
                <CircleAlert aria-hidden />
                <AlertTitle>Registration failed</AlertTitle>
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

            <Field data-invalid={errors.fullName ? true : undefined}>
              <FieldLabel htmlFor="full-name">Full name</FieldLabel>
              <div className="relative">
                <FieldIcon icon={User} />
                <Input
                  id="full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.fullName}
                  onChange={(event) =>
                    updateField("fullName", event.target.value)
                  }
                  disabled={isSubmitting}
                  aria-invalid={errors.fullName ? true : undefined}
                  aria-describedby={errors.fullName ? "full-name-error" : undefined}
                  className="h-11 pl-10"
                />
              </div>
              {errors.fullName && (
                <FieldError id="full-name-error">{errors.fullName}</FieldError>
              )}
            </Field>

            <Field data-invalid={errors.email ? true : undefined}>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <div className="relative">
                <FieldIcon icon={Mail} />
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

            <Field data-invalid={errors.phone ? true : undefined}>
              <FieldLabel htmlFor="phone">Phone number</FieldLabel>
              <div className="relative">
                <FieldIcon icon={Phone} />
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="01XXX-XXXXXX"
                  value={values.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  disabled={isSubmitting}
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className="h-11 pl-10"
                />
              </div>
              {errors.phone && (
                <FieldError id="phone-error">{errors.phone}</FieldError>
              )}
            </Field>

            <PasswordInput
              id="password"
              label="Password"
              value={values.password}
              onChange={(value) => updateField("password", value)}
              placeholder="Create a password"
              autoComplete="new-password"
              description="At least 8 characters."
              error={errors.password}
              disabled={isSubmitting}
            />

            <PasswordInput
              id="confirm-password"
              label="Confirm password"
              value={values.confirmPassword}
              onChange={(value) => updateField("confirmPassword", value)}
              placeholder="Repeat your password"
              autoComplete="new-password"
              error={errors.confirmPassword}
              disabled={isSubmitting}
            />

            <Field
              orientation="horizontal"
              data-invalid={errors.agreeToTerms ? true : undefined}
            >
              <Checkbox
                id="agree-to-terms"
                checked={values.agreeToTerms}
                onCheckedChange={(checked) =>
                  updateField("agreeToTerms", checked === true)
                }
                disabled={isSubmitting}
                aria-invalid={errors.agreeToTerms ? true : undefined}
              />
              <FieldContent>
                <FieldLabel htmlFor="agree-to-terms" className="font-normal">
                  I agree to the{" "}
                  <Link
                    href={ROUTES.terms}
                    className="underline underline-offset-4 hover:text-brand-dark"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    href={ROUTES.privacy}
                    className="underline underline-offset-4 hover:text-brand-dark"
                  >
                    Privacy Policy
                  </Link>
                </FieldLabel>
                {errors.agreeToTerms && (
                  <FieldError>{errors.agreeToTerms}</FieldError>
                )}
              </FieldContent>
            </Field>

            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-11 w-full bg-brand text-[15px] font-semibold text-zinc-900 hover:bg-brand-dark"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="animate-spin" aria-hidden />
                  Creating account…
                </>
              ) : (
                "Create account"
              )}
            </Button>

            <FieldDescription className="text-center text-xs">
              By creating an account you agree to receive booking updates by
              SMS and email.
            </FieldDescription>

            <FieldSeparator>or continue with</FieldSeparator>

            <GoogleLoginButton
              label="Sign up with Google"
              onClick={handleGoogleLogin}
              disabled={isSubmitting}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            href={ROUTES.login}
            className="font-semibold text-brand-dark underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:outline-none"
          >
            Log in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
