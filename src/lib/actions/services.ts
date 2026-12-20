"use server";

/**
 * Server actions = mutable API calls.
 *
 * These run on the server, so they can read the Better Auth session and
 * decide who is allowed to do what. Never trust ownership fields sent by
 * the browser: `createdBy` below comes from the session.
 */

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { apiFetch } from "@/lib/api/client";
import { getAuthToken } from "@/lib/api/auth-token";
import type { CreateServiceResult } from "@/lib/api/services";
import { auth } from "@/lib/auth";
import { isBranch } from "@/lib/branches";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { normalizeUserRole } from "@/lib/roles";

export type CreateServiceInput = {
  name: string;
  image?: string;
  description: string;
  /** Price in the same currency the UI shows (USD). */
  price: number;
  /** Minutes. */
  duration: number;
  features: string[];
  slots?: string[];
};

/** POST /services - create a service for the signed-in branch manager. */
export async function createService(
  input: CreateServiceInput,
): Promise<CreateServiceResult> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    throw new Error("You must be signed in to add a service.");
  }
  if (normalizeUserRole(session.user.role) !== "branchManager") {
    throw new Error("Only branch managers can add services.");
  }

  // The branch always comes from the account, never from the form.
  const branch = session.user.branch;
  if (!isBranch(branch)) {
    throw new Error(
      "Your account has no branch assigned. Please contact an admin.",
    );
  }

  const now = new Date().toISOString();

  // Build the document explicitly so the browser cannot override the
  // branch or the owner by sending extra fields.
  const service = {
    name: input.name,
    image: input.image,
    description: input.description,
    price: input.price,
    duration: input.duration,
    features: input.features,
    slots: input.slots,
    branch,
    createdBy: session.user.id,
    // Snapshot for the table. The backend will return the creator
    // properly once branch scoping is added.
    createdByEmail: session.user.email,
    createdAt: now,
    updatedAt: now,
  };

  const token = await getAuthToken();
  if (!token) {
    throw new Error("Your session expired. Please log in again.");
  }

  const result = await apiFetch<CreateServiceResult>(
    "/services",
    {
      method: "POST",
      body: JSON.stringify(service),
    },
    token,
  );

  // The services page is a server component - refresh its data.
  revalidatePath(getDashboardSection("branchManager", "services").href);

  return result;
}

/** DELETE /services/:id - admin or branch manager (server enforces branch rules). */
export async function deleteService(serviceId: string): Promise<void> {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session?.user) {
    throw new Error("You must be signed in.");
  }

  const role = normalizeUserRole(session.user.role);
  if (role !== "admin" && role !== "branchManager") {
    throw new Error("You do not have permission to delete services.");
  }

  const token = await getAuthToken();
  if (!token) {
    throw new Error("Your session expired. Please log in again.");
  }

  await apiFetch<{ _id: string }>(
    `/services/${serviceId}`,
    { method: "DELETE" },
    token,
  );

  // Refresh both dashboards where services are shown.
  revalidatePath(getDashboardSection("admin", "services").href);
  revalidatePath(getDashboardSection("branchManager", "services").href);
  revalidatePath("/services");
}
