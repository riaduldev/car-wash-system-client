/**
 * Branches are hardcoded for this project (no branches collection).
 * Keep this list in sync with the backend.
 */
export const BRANCHES = ["Dhaka", "Chittagong", "Khulna", "Sylhet"] as const;

export type Branch = (typeof BRANCHES)[number];

/** Runtime guard for branch values coming from forms or the database. */
export function isBranch(value: unknown): value is Branch {
  return (
    typeof value === "string" &&
    (BRANCHES as readonly string[]).includes(value)
  );
}
