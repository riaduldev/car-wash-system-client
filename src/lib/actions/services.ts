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
import type { CreateServiceResult } from "@/lib/api/services";
import { auth } from "@/lib/auth";
import type { Branch } from "@/lib/branches";
import { getDashboardSection } from "@/lib/dashboard-navigation";
import { normalizeUserRole } from "@/lib/roles";

export type CreateServiceInput = {
  name: string;
  branch: Branch;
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

  const now = new Date().toISOString();

  const result = await apiFetch<CreateServiceResult>("/services", {
    method: "POST",
    body: JSON.stringify({
      ...input,
      createdBy: session.user.id,
      createdAt: now,
      updatedAt: now,
    }),
  });

  // The services page is a server component - refresh its data.
  revalidatePath(getDashboardSection("branchManager", "services").href);

  return result;
}
