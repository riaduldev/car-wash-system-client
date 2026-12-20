"use server";

import { revalidatePath } from "next/cache";
import { ObjectId } from "mongodb";
import { db } from "@/lib/auth";
import { requireDashboardUser } from "@/lib/dashboard-session";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ActionResult = {
  ok: boolean;
  message: string;
};

export async function updateEmailAction(formData: FormData): Promise<ActionResult> {
  // Make sure the user is signed in.
  const currentUser = await requireDashboardUser();

  const newEmail = String(formData.get("email") ?? "").trim().toLowerCase();

  if (!newEmail) {
    return { ok: false, message: "Email is required." };
  }

  if (!EMAIL_PATTERN.test(newEmail)) {
    return { ok: false, message: "Enter a valid email address." };
  }

  if (newEmail === currentUser.email.toLowerCase()) {
    return { ok: false, message: "This is already your current email." };
  }

  // Check if another account is already using this email.
  const existingUser = await db.collection("user").findOne({ email: newEmail });
  if (existingUser && String(existingUser._id) !== currentUser.id) {
    return { ok: false, message: "This email is already in use." };
  }

  // Update the email in Better Auth's user collection.
  const userFilter = ObjectId.isValid(currentUser.id)
    ? { _id: new ObjectId(currentUser.id) }
    : { _id: currentUser.id };

  await db.collection("user").updateOne(userFilter as never, {
    $set: { email: newEmail, updatedAt: new Date() },
  });

  // Refresh cached dashboard pages so the new email shows up.
  revalidatePath("/dashboard", "layout");

  return { ok: true, message: "Email updated successfully." };
}
