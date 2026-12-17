/**
 * Branches are hardcoded for this project (no branches collection).
 * Keep this list in sync with the backend.
 */
export const BRANCHES = ["Dhaka", "Chittagong", "Khulna", "Sylhet"] as const;

export type Branch = (typeof BRANCHES)[number];
