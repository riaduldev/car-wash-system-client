import {
  Building,
  CalendarCheck,
  ChartColumn,
  LayoutDashboard,
  Settings,
  UserCog,
  UserRound,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { USER_ROLES, type UserRole } from "./roles";



/** Home of each role's dashboard — the dashboard "overview". */
export const DASHBOARD_HOME_BY_ROLE: Record<UserRole, string> = {
  user: "/dashboard/user",
  branchManager: "/dashboard/branch-manager",
  admin: "/dashboard/admin",
};

export type DashboardSectionKey =
  | "overview"
  | "bookings"
  | "services"
  | "staff"
  | "users"
  | "branches"
  | "reports"
  | "settings"
  | "profile";

type SectionMeta = {
  label: string;
  /** Path below the role's home. Omitted for the overview. */
  segment?: string;
  icon: LucideIcon;
  description: string;
};

const SECTION_META: Record<DashboardSectionKey, SectionMeta> = {
  overview: {
    label: "Overview",
    icon: LayoutDashboard,
    description: "A quick summary of your account and activity.",
  },
  bookings: {
    label: "Bookings",
    segment: "bookings",
    icon: CalendarCheck,
    description: "See and manage wash appointments.",
  },
  services: {
    label: "Services",
    segment: "services",
    icon: Wrench,
    description: "Manage the wash services offered at your branch.",
  },
  staff: {
    label: "Staff",
    segment: "staff",
    icon: Users,
    description: "Manage the team working at your branch.",
  },
  users: {
    label: "Users",
    segment: "users",
    icon: UserCog,
    description: "Manage all customer and staff accounts.",
  },
  branches: {
    label: "Branches",
    segment: "branches",
    icon: Building,
    description: "Manage branch locations and their details.",
  },
  reports: {
    label: "Reports",
    segment: "reports",
    icon: ChartColumn,
    description: "Track revenue, bookings and branch performance.",
  },
  settings: {
    label: "Settings",
    segment: "settings",
    icon: Settings,
    description: "Configure system-wide preferences.",
  },
  profile: {
    label: "My profile",
    segment: "profile",
    icon: UserRound,
    description: "Keep your personal details up to date.",
  },
};

export type DashboardSection = {
  key: DashboardSectionKey;
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
  /**
   * Match only the exact path. The overview lives at the role's home,
   * which is a prefix of every other section, so it must be exact.
   */
  exact?: boolean;
};

export type DashboardNavGroup = {
  label: string;
  items: readonly DashboardSection[];
};

/** The role's dashboard home, e.g. "/dashboard/admin". */
export function getDashboardHome(role: UserRole): string {
  return DASHBOARD_HOME_BY_ROLE[role];
}

/** Resolve one section for a role into a real, role-scoped href. */
export function getDashboardSection(
  role: UserRole,
  key: DashboardSectionKey,
): DashboardSection {
  const meta = SECTION_META[key];
  const home = getDashboardHome(role);

  return {
    key,
    label: meta.label,
    href: meta.segment ? `${home}/${meta.segment}` : home,
    icon: meta.icon,
    description: meta.description,
    exact: key === "overview" ? true : undefined,
  };
}


const NAV_BY_ROLE: Record<
  UserRole,
  readonly { label: string; items: readonly DashboardSectionKey[] }[]
> = {
  user: [
    {
      label: "My account",
      items: ["overview", "bookings", "profile"],
    },
  ],
  branchManager: [
    {
      label: "Branch",
      items: ["overview", "bookings", "services", "staff"],
    },
    { label: "Insights", items: ["reports"] },
    { label: "Account", items: ["profile"] },
  ],
  admin: [
    {
      label: "Operations",
      items: ["overview", "bookings", "services", "staff"],
    },
    { label: "Management", items: ["users", "branches"] },
    { label: "Insights", items: ["reports"] },
    { label: "Account", items: ["profile"] },
    { label: "System", items: ["settings"] },
  ],
};

/** The role's sidebar groups with real hrefs — this is what the UI maps. */
export function getDashboardNav(role: UserRole): readonly DashboardNavGroup[] {
  return NAV_BY_ROLE[role].map((group) => ({
    label: group.label,
    items: group.items.map((key) => getDashboardSection(role, key)),
  }));
}

/** Flattened menu items for a role (used by the overview quick links). */
export function getDashboardNavItems(
  role: UserRole,
): readonly DashboardSection[] {
  return getDashboardNav(role).flatMap((group) => group.items);
}


export function getDashboardRouteRoles(href: string): readonly UserRole[] {
  return USER_ROLES.filter((role) =>
    getDashboardNavItems(role).some((section) => section.href === href),
  );
}

/** Every section of every role (used for pathname lookups). */
function getAllSections(): DashboardSection[] {
  return USER_ROLES.flatMap((role) =>
    NAV_BY_ROLE[role].flatMap((group) =>
      group.items.map((key) => getDashboardSection(role, key)),
    ),
  );
}

/** Find the section for a pathname (topbar title / breadcrumbs). */
export function getDashboardSectionByPath(
  pathname: string | null,
): DashboardSection | null {
  if (!pathname) return null;

  const sections = getAllSections();

  const exactMatch = sections.find((section) => section.href === pathname);
  if (exactMatch) return exactMatch;


  const nestedMatch = sections
    .filter((section) => pathname.startsWith(`${section.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0];

  return nestedMatch ?? null;
}
