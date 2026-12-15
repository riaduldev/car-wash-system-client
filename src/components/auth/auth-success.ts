import { useRouter } from "next/navigation";
import { ROUTES } from "@/components/ui/shared/site-navigation";

/** The router instance returned by `useRouter()` (no public type export). */
type AppRouter = ReturnType<typeof useRouter>;

/**
 * Shared "authentication succeeded" helpers for login, register
 * and Google sign-in.
 *
 * Why a sessionStorage queue?
 * - Email flows finish on the client, so we can toast + navigate.
 * - Google OAuth leaves the site and comes back to "/" via a full
 *   page load — any in-memory toast would be lost on the way.
 *
 * So every success path first QUEUES the toast message here, then
 * navigates (client-side or via OAuth redirect). <AuthSuccessNotifier />
 * (mounted in the root layout) consumes the queue when the user lands
 * on the home page and shows the toast there.
 */

type AuthSuccessToast = {
  title: string;
  description?: string;
};

const STORAGE_KEY = "car-wash:auth-success-toast";

/** Window event fired whenever a toast is queued (same-tab signalling). */
export const AUTH_SUCCESS_QUEUED_EVENT = "car-wash:auth-success-queued";

/** Save a success toast to show on the home page. */
export function queueAuthSuccessToast(message: AuthSuccessToast): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(message));
    // Notify <AuthSuccessNotifier /> in this tab — needed when the user
    // is ALREADY on the home page (no navigation for it to react to).
    window.dispatchEvent(new Event(AUTH_SUCCESS_QUEUED_EVENT));
  } catch {
    // sessionStorage unavailable (private mode, SSR) — toast is best-effort.
  }
}

/** Remove a queued toast without showing it (e.g. OAuth failed). */
export function clearQueuedAuthSuccessToast(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore — see queueAuthSuccessToast.
  }
}

/** Read + clear the queued toast. Returns null when there is none. */
export function consumeAuthSuccessToast(): AuthSuccessToast | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    sessionStorage.removeItem(STORAGE_KEY);

    const parsed = JSON.parse(raw) as Partial<AuthSuccessToast>;
    if (typeof parsed.title !== "string" || !parsed.title) return null;
    return {
      title: parsed.title,
      description:
        typeof parsed.description === "string" ? parsed.description : undefined,
    };
  } catch {
    return null;
  }
}

/**
 * Email/password success: queue the toast, then land on the home page.
 * (Google sign-in queues the toast, then lets Better Auth redirect.)
 */
export function handleAuthSuccess(
  router: AppRouter,
  message: AuthSuccessToast,
): void {
  queueAuthSuccessToast(message);
  router.push(ROUTES.home);
}
