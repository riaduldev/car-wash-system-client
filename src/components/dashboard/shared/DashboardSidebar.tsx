"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CarFront, House, type LucideIcon } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { ROUTES, isRouteActive } from "@/components/ui/shared/site-navigation";
import {
  getDashboardNav,
  type DashboardSection,
} from "@/lib/dashboard-navigation";
import { getUserRoleLabel, type UserRole } from "@/lib/roles";

type SidebarLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  /** Match only the exact path (see isRouteActive). */
  exact?: boolean;
};

function NavigationItems({
  items,
  pathname,
}: {
  items: readonly (SidebarLink | DashboardSection)[];
  pathname: string | null;
}) {
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenu>
      {items.map(({ label, href, icon: Icon, exact }) => {
        // The overview lives at the role's home, which is a prefix of
        // every other section, so it only matches exactly.
        const isActive = exact
          ? pathname === href
          : isRouteActive(pathname, href);

        return (
          <SidebarMenuItem key={href}>
            <SidebarMenuButton
              render={
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpenMobile(false)}
                />
              }
              isActive={isActive}
              tooltip={label}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}

/** Always-visible link back to the public site, on every dashboard. */
const SITE_HOME_ITEMS: readonly SidebarLink[] = [
  { label: "Home", href: ROUTES.home, icon: House },
];

export default function DashboardSidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const groups = getDashboardNav(role);

  return (
    <Sidebar collapsible="icon" variant="inset">
      <SidebarHeader className="p-3">
        <Link
          href={ROUTES.home}
          aria-label="Car Wash home"
          className="flex min-h-10 items-center gap-3 rounded-md px-1 text-sidebar-foreground outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
            <CarFront className="size-5" aria-hidden="true" />
          </span>
          <span className="truncate text-sm font-semibold group-data-[collapsible=icon]:hidden">
            Car Wash
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {/* Same "Home" button on every dashboard, whatever the role. */}
        <SidebarGroup className="pb-0">
          <SidebarGroupContent>
            <NavigationItems items={SITE_HOME_ITEMS} pathname={pathname} />
          </SidebarGroupContent>
        </SidebarGroup>

        {groups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <NavigationItems items={group.items} pathname={pathname} />
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-3">
        <p className="truncate px-1 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
          Signed in as {getUserRoleLabel(role)}
        </p>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
