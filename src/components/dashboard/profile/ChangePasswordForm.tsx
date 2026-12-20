"use client";

import { useState, type FormEvent } from "react";
import { CircleAlert, LoaderCircle } from "lucide-react";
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
import { FieldGroup } from "@/components/ui/field";
import PasswordInput from "@/components/auth/PasswordInput";
import { authClient } from "@/lib/auth-client";

type PasswordErrors = {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
};

export default function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function validate(): PasswordErrors {
    const nextErrors: PasswordErrors = {};

    if (!currentPassword) {
      nextErrors.currentPassword = "Current password is required.";
    }

    if (!newPassword) {
      nextErrors.newPassword = "New password is required.";
    } else if (newPassword.length < 8) {
      nextErrors.newPassword = "Password must be at least 8 characters.";
    }

    if (!confirmPassword) {
      nextErrors.confirmPassword = "Please confirm your new password.";
    } else if (confirmPassword !== newPassword) {
      nextErrors.confirmPassword = "Passwords do not match.";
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
      const { error } = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: false,
      });

      if (error) {
        setSubmitError(error.message || "Could not change your password.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setMessage("Password changed successfully.");
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Change password</CardTitle>
        <CardDescription>
          Use a strong password with at least 8 characters.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form id="change-password-form" onSubmit={handleSubmit} noValidate>
          <FieldGroup>
            {submitError ? (
              <Alert variant="destructive">
                <CircleAlert aria-hidden />
                <AlertTitle>Password change failed</AlertTitle>
                <AlertDescription>{submitError}</AlertDescription>
              </Alert>
            ) : null}

            {message ? (
              <Alert>
                <AlertTitle>Saved</AlertTitle>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            ) : null}

            <PasswordInput
              id="current-password"
              label="Current password"
              value={currentPassword}
              onChange={(value) => {
                setCurrentPassword(value);
                if (errors.currentPassword) {
                  setErrors((prev) => ({ ...prev, currentPassword: undefined }));
                }
                setMessage(null);
              }}
              placeholder="Enter your current password"
              autoComplete="current-password"
              error={errors.currentPassword}
              disabled={isSaving}
            />

            <PasswordInput
              id="new-password"
              label="New password"
              value={newPassword}
              onChange={(value) => {
                setNewPassword(value);
                if (errors.newPassword) {
                  setErrors((prev) => ({ ...prev, newPassword: undefined }));
                }
                setMessage(null);
              }}
              placeholder="Enter a new password"
              autoComplete="new-password"
              description="At least 8 characters."
              error={errors.newPassword}
              disabled={isSaving}
            />

            <PasswordInput
              id="confirm-new-password"
              label="Confirm new password"
              value={confirmPassword}
              onChange={(value) => {
                setConfirmPassword(value);
                if (errors.confirmPassword) {
                  setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
                }
                setMessage(null);
              }}
              placeholder="Repeat your new password"
              autoComplete="new-password"
              error={errors.confirmPassword}
              disabled={isSaving}
            />
          </FieldGroup>
        </form>
      </CardContent>

      <CardFooter className="justify-end border-t">
        <Button type="submit" form="change-password-form" disabled={isSaving}>
          {isSaving ? (
            <>
              <LoaderCircle className="animate-spin" aria-hidden />
              Saving...
            </>
          ) : (
            "Change password"
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}
