"use client";


import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CircleAlert,
  Image as ImageIcon,
  LoaderCircle,
  Mail,
  Phone,
  User,
} from "lucide-react";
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
import {
  clearQueuedAuthSuccessToast,
  handleAuthSuccess,
  queueAuthSuccessToast,
} from "./auth-success";
import { authClient } from "@/lib/auth-client";
import { getInitials } from "@/lib/initials";

/* ------------------------------------------------------------------ */
/* Types & validation                                                  */
/* ------------------------------------------------------------------ */

type RegisterValues = {
  name: string;
  image?:string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
  
};

type RegisterErrors = Partial<Record<keyof RegisterValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** True only for absolute http(s) URLs — the only kinds we accept as images. */
function isValidHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateRegister(
  values: RegisterValues,
  imageLoadFailed = false,
): RegisterErrors {
  const errors: RegisterErrors = {};

  if (!values.name.trim()) {
    errors.name = "Full name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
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

  // Profile image is optional — but if given, it must be a loadable URL.
  const imageUrl = values.image?.trim() ?? "";
  if (imageUrl) {
    if (!isValidHttpUrl(imageUrl)) {
      errors.image =
        "Enter a valid image URL starting with http:// or https://.";
    } else if (imageLoadFailed) {
      errors.image = "We couldn't load that image. Check the URL and retry.";
    }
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
  name: "",
  image:"",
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
  const router = useRouter();
  const [values, setValues] = useState<RegisterValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Becomes true when the profile-image preview fails to load.
  const [imageLoadFailed, setImageLoadFailed] = useState(false);

  // Update one field and clear its error as soon as the user fixes it.
  function updateField<K extends keyof RegisterValues>(
    field: K,
    value: RegisterValues[K],
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    // A new image URL deserves a fresh load attempt.
    if (field === "image") setImageLoadFailed(false);
    setErrors((prev) => {
      if (!(field in prev)) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateRegister(values, imageLoadFailed);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const { error } = await authClient.signUp.email({
        name: values.name.trim(),
        email: values.email.trim(),
        password: values.password,
        // Empty string -> undefined, so users without a photo stay null.
        image: values.image?.trim() || undefined,
        
      });

      if (error) {
        setSubmitError(error.message || "Registration failed.");
        return;
      }

      const firstName = values.name.trim().split(/\s+/)[0];
      handleAuthSuccess(router, {
        title: firstName ? `Welcome, ${firstName}!` : "Welcome to Car Wash!",
        description: "Your account has been created.",
      });
    } catch {
      setSubmitError("We couldn't create your account. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleGoogleLogin() {
    setSubmitError(null);
    setIsSubmitting(true);

    // Queue the toast BEFORE leaving for Google — OAuth returns to "/"
    // with a full reload, and <AuthSuccessNotifier /> shows it there.
    queueAuthSuccessToast({
      title: "Welcome to Car Wash!",
      description: "Your Google account is ready.",
    });

    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: ROUTES.home,
      });
    } catch {
      clearQueuedAuthSuccessToast();
      setSubmitError("Google sign-up failed. Please try again.");
      setIsSubmitting(false);
    }
  }

  // --- Profile image preview state (derived from the URL field) ---
  const imageUrl = values.image?.trim() ?? "";
  const imageUrlIsValid = imageUrl !== "" && isValidHttpUrl(imageUrl);
  const imageFieldError =
    errors.image ??
    (imageLoadFailed && imageUrlIsValid
      ? "We couldn't load that image. Check the URL and retry."
      : undefined);
  const initials = getInitials(values.name);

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

            <Field data-invalid={errors.name ? true : undefined}>
              <FieldLabel htmlFor="full-name">Full name</FieldLabel>
              <div className="relative">
                <FieldIcon icon={User} />
                <Input
                  id="full-name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={(event) =>
                    updateField("name", event.target.value)
                  }
                  disabled={isSubmitting}
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={errors.name ? "full-name-error" : undefined}
                  className="h-11 pl-10"
                />
              </div>
              {errors.name && (
                <FieldError id="full-name-error">{errors.name}</FieldError>
              )}
            </Field>

            <Field data-invalid={imageFieldError ? true : undefined}>
              <FieldLabel htmlFor="image">
                Profile image URL <span className="text-muted-foreground">(optional)</span>
              </FieldLabel>
              <div className="flex items-center gap-3">
                <Avatar size="lg" className="shrink-0">
                  {imageUrlIsValid && !imageLoadFailed && (
                    <AvatarImage
                      src={imageUrl}
                      alt="Profile photo preview"
                      onLoadingStatusChange={(status) =>
                        setImageLoadFailed(status === "error")
                      }
                    />
                  )}
                  <AvatarFallback>
                    {initials ?? <User className="size-4" aria-hidden />}
                  </AvatarFallback>
                </Avatar>
                <div className="relative flex-1">
                  <FieldIcon icon={ImageIcon} />
                  <Input
                    id="image"
                    name="image"
                    type="url"
                    inputMode="url"
                    autoComplete="photo"
                    placeholder="https://example.com/profile.jpg"
                    value={values.image}
                    onChange={(event) =>
                      updateField("image", event.target.value)
                    }
                    disabled={isSubmitting}
                    aria-invalid={imageFieldError ? true : undefined}
                    aria-describedby={
                      imageFieldError
                        ? "image-description image-error"
                        : "image-description"
                    }
                    className="h-11 pl-10"
                  />
                </div>
              </div>
              <FieldDescription id="image-description">
                Paste a direct link to a photo — a preview appears
                automatically.
              </FieldDescription>
              {imageFieldError && (
                <FieldError id="image-error">{imageFieldError}</FieldError>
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
