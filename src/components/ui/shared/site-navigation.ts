import {
  GitCompareArrows,
  Info,
  LayoutGrid,
  type LucideIcon,
} from "lucide-react";

/**
 * Single source of truth for header / navbar links and contact info.
 * Change a route or the phone number here and both components update.
 */

export const ROUTES = {
  home: "/",
  services: "/services",
  compare: "/compare",
  about: "/about",
  booking: "/booking",
  login: "/login",
  register: "/register",
  // Every role has its own dashboard (/dashboard/user, /dashboard/admin,
  // /dashboard/branch-manager) and this entry point redirects to it.
  dashboard: "/dashboard",
  forgotPassword: "/forgot-password",
  terms: "/terms",
  privacy: "/privacy",
} as const;

export const PHONE_NUMBER_DISPLAY = "+880170678-5160";
export const PHONE_NUMBER_HREF = "tel:+8801706785160";

export const WHATSAPP_URL =
  "https://wa.me/8801706785160?text=Hello%2C%20I%27d%20like%20to%20book%20a%20car%20wash.";

/** Routes where the profile icon in the header should show as active. */
export const PROFILE_ROUTES: readonly string[] = [
  ROUTES.login,
  ROUTES.register,
  "/sign-up",
  // Matches every role dashboard because it is a path prefix.
  ROUTES.dashboard,
  "/account",
];

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: ROUTES.services, icon: LayoutGrid },
  { label: "Compare", href: ROUTES.compare, icon: GitCompareArrows },
  { label: "About Us", href: ROUTES.about, icon: Info },
];

/**
 * True when `pathname` matches `href` exactly or is nested below it
 * (e.g. "/services" is active on "/services/car-wash").
 * Accepts a single href or a list of hrefs.
 */
export function isRouteActive(
  pathname: string | null,
  href: string | readonly string[],
): boolean {
  if (!pathname) return false;
  const hrefs = Array.isArray(href) ? href : [href];
  return hrefs.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}
