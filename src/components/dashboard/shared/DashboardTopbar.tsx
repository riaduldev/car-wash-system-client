"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { ROUTES } from "@/components/ui/shared/site-navigation";
import { getDashboardSectionByPath } from "@/lib/dashboard-navigation";
import { getUserRoleLabel, type UserRole } from "@/lib/roles";

/**
 * Dashboard top bar: sidebar toggle, current section title, a Home button
 * back to the public site (visible even on mobile, where the sidebar is a
 * closed sheet) and the signed-in user's role. Rendered inside the
 * layout's Suspense boundary because it reads the pathname.
 */
export default function DashboardTopbar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const section = getDashboardSectionByPath(pathname);

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur">
      <SidebarTrigger aria-label="Toggle dashboard navigation" />
      <span className="truncate text-sm font-semibold">
        {section?.label ?? "Dashboard"}
      </span>

      <Button
        variant="ghost"
        size="sm"
        nativeButton={false}
        render={<Link href={ROUTES.home} />}
        aria-label="Back to home"
        className="ml-auto shrink-0 gap-1.5"
      >
        <House className="size-4" aria-hidden />
        <span className="hidden sm:inline">Home</span>
      </Button>

      <Badge variant="secondary" className="shrink-0">
        {getUserRoleLabel(role)}
      </Badge>
    </header>
  );
}
