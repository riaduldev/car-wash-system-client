import { Suspense, type ReactNode } from "react";
import Header from "@/components/ui/shared/Header";
import Navbar from "@/components/ui/shared/Navbar";

/**
 * Layout for the site pages (everything except auth):
 * sticky navy header + navbar on top of the page content.
 *
 * Header/Navbar read the pathname (usePathname), so they sit in a
 * Suspense boundary (required pattern with cacheComponents/PPR).
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-50 shadow-sm">
        <Suspense fallback={null}>
          <Header />
          <Navbar />
        </Suspense>
      </header>
      {children}
    </>
  );
}
