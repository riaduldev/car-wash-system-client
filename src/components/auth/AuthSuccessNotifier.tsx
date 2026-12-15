"use client";

/**
 * Shows the queued post-auth success toast once the user lands
 * on the home page. Mounted once in the root layout; renders nothing.
 * See auth-success.ts for why the toast goes through sessionStorage.
 *
 * Reacts to two triggers:
 * - arriving on "/" (effect re-runs when the pathname changes)
 * - AUTH_SUCCESS_QUEUED_EVENT (queued while already on "/",
 *   e.g. signing out from the home page itself)
 */

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import {
  AUTH_SUCCESS_QUEUED_EVENT,
  consumeAuthSuccessToast,
} from "./auth-success";

export default function AuthSuccessNotifier() {
  const pathname = usePathname();

  useEffect(() => {
    const showPendingToast = () => {
      if (pathname !== ROUTES.home) return;
      const pending = consumeAuthSuccessToast();
      if (pending) {
        toast.add({
          type: "success",
          title: pending.title,
          description: pending.description,
        });
      }
    };

    showPendingToast();
    window.addEventListener(AUTH_SUCCESS_QUEUED_EVENT, showPendingToast);
    return () =>
      window.removeEventListener(AUTH_SUCCESS_QUEUED_EVENT, showPendingToast);
  }, [pathname]);

  return null;
}
