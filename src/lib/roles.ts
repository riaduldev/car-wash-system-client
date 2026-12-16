/**
 * Application roles.
 *
 * Keep these values in sync with the `role` additional field in
 * `src/lib/auth.ts` — Better Auth stores the role on the user document
 * and only server-side code may change it (`input: false`).
 */
export const USER_ROLES = ["user", "branchManager", "admin"] as const;

export type UserRole = (typeof USER_ROLES)[number];

/** Fallback used when a stored role is missing or unrecognised. */
export const DEFAULT_USER_ROLE: UserRole = "user";

/** Human-readable labels for badges, menus and the dashboard. */
export const USER_ROLE_LABELS: Record<UserRole, string> = {
  user: "Customer",
  branchManager: "Branch Manager",
  admin: "Admin",
};

/** One-line description of what each role can do (shown on the overview). */
export const USER_ROLE_DESCRIPTIONS: Record<UserRole, string> = {
  user: "Book washes and keep track of your appointments.",
  branchManager: "Run the day-to-day operations of your branch.",
  admin: "Manage the entire car wash system.",
};

/** Runtime guard for values coming from the session or the database. */
export function isUserRole(value: unknown): value is UserRole {
  return (
    typeof value === "string" &&
    (USER_ROLES as readonly string[]).includes(value)
  );
}

/** Normalise any stored value into a known role (never throws). */
export function normalizeUserRole(value: unknown): UserRole {
  return isUserRole(value) ? value : DEFAULT_USER_ROLE;
}

/** Display label for a possibly-unknown stored role. */
export function getUserRoleLabel(value: unknown): string {
  return USER_ROLE_LABELS[normalizeUserRole(value)];
}
