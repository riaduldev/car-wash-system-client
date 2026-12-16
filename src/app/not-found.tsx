import type { Metadata } from "next";
import NotFoundView from "@/components/ui/shared/NotFoundView";

/**
 * 404 for every unmatched URL in the app (e.g. a mistyped dashboard
 * section or an old bookmark).
 */
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return <NotFoundView />;
}
