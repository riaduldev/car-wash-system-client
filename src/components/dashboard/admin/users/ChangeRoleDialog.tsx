"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, ShieldCheck } from "lucide-react";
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
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { toast } from "@/components/ui/toast";
import { updateUserRole } from "@/lib/actions/users";
import type { UserRecord } from "@/lib/api/users";
import { BRANCHES, type Branch } from "@/lib/branches";
import { USER_ROLES, USER_ROLE_LABELS, type UserRole } from "@/lib/roles";

/**
 * "Change role" button + dialog.
 * Picking Branch Manager shows the branch select (required by the API).
 */
export default function ChangeRoleDialog({ user }: { user: UserRecord }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [role, setRole] = useState<UserRole>(user.role);
  const [branch, setBranch] = useState<Branch>(user.branch ?? "Dhaka");
  const [isSaving, setIsSaving] = useState(false);

  function handleOpenChange(nextOpen: boolean) {
    if (isSaving) return;
    setOpen(nextOpen);
    if (nextOpen) {
      // Start from the current values every time the dialog opens.
      setRole(user.role);
      setBranch(user.branch ?? "Dhaka");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSaving(true);

    try {
      await updateUserRole({
        userId: user.id,
        role,
        branch: role === "branchManager" ? branch : undefined,
      });

      toast.add({
        type: "success",
        title: "Role updated",
        description: `${user.name} is now ${USER_ROLE_LABELS[role]}.`,
      });
      setOpen(false);
      router.refresh();
    } catch (error) {
      toast.add({
        type: "error",
        title: "Couldn't update the role",
        description: error instanceof Error ? error.message : "Please try again.",
      });
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger render={<Button variant="outline" size="sm" />}>
        <ShieldCheck aria-hidden />
        Change role
      </DialogTrigger>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Change role</DialogTitle>
          <DialogDescription>
            {user.name} ({user.email})
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor={`role-${user.id}`}>Role</FieldLabel>
              <NativeSelect
                id={`role-${user.id}`}
                className="w-full"
                value={role}
                onChange={(event) => setRole(event.target.value as UserRole)}
                disabled={isSaving}
              >
                {USER_ROLES.map((value) => (
                  <NativeSelectOption key={value} value={value}>
                    {USER_ROLE_LABELS[value]}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
            </Field>

            {role === "branchManager" && (
              <Field>
                <FieldLabel htmlFor={`branch-${user.id}`}>Branch</FieldLabel>
                <NativeSelect
                  id={`branch-${user.id}`}
                  className="w-full"
                  value={branch}
                  onChange={(event) =>
                    setBranch(event.target.value as Branch)
                  }
                  disabled={isSaving}
                >
                  {BRANCHES.map((value) => (
                    <NativeSelectOption key={value} value={value}>
                      {value}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                <FieldDescription>
                  A branch manager can only manage this branch.
                </FieldDescription>
              </Field>
            )}
          </FieldGroup>

          <DialogFooter className="mt-6">
            <DialogClose
              render={
                <Button type="button" variant="outline" disabled={isSaving} />
              }
            >
              Cancel
            </DialogClose>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? (
                <>
                  <LoaderCircle className="animate-spin" aria-hidden />
                  Saving…
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
