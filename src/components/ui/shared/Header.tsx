"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck,
  CarFront,
  LayoutDashboard,
  LogIn,
  MessageCircle,
  Sparkles,
  UserPlus,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  PHONE_NUMBER_DISPLAY,
  PHONE_NUMBER_HREF,
  PROFILE_ROUTES,
  ROUTES,
  WHATSAPP_URL,
  isRouteActive,
} from "./site-navigation";

/* ------------------------------------------------------------------ */
/* Logo                                                                */
/* ------------------------------------------------------------------ */

function Logo() {
  return (
    <Link
      href={ROUTES.home}
      aria-label="Car Wash — home"
      className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-navy-dark ring-1 ring-white/15 transition hover:ring-brand/60 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none sm:size-11"
    >
      <CarFront className="size-6 text-brand" strokeWidth={1.8} aria-hidden />
      <Sparkles
        className="absolute top-1.5 right-1.5 size-3 text-cyan-300"
        aria-hidden
      />
      <span
        className="absolute top-2.5 left-2 size-1.5 rounded-full bg-sky-300/70"
        aria-hidden
      />
      <span
        className="absolute bottom-1.5 left-2.5 size-1 rounded-full bg-cyan-300/80"
        aria-hidden
      />
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Animated underline for the header icon buttons                      */
/* Always visible on the ACTIVE icon; animates in on hover/focus       */
/* for the others. Parent button needs the `group` class.              */
/* ------------------------------------------------------------------ */

function ActiveUnderline({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-brand transition-all duration-300",
        active
          ? "scale-x-100 opacity-100"
          : "scale-x-50 opacity-0 group-hover:scale-x-100 group-hover:opacity-100 group-focus-visible:scale-x-100 group-focus-visible:opacity-100",
      )}
    />
  );
}

/** Shared styling for the round icon buttons (shadcn ghost variant). */
const headerIconButtonClass = (
  active: boolean,
): string =>
  cn(
    "group relative size-10 rounded-full text-white hover:bg-white/10 hover:text-brand focus-visible:ring-2 focus-visible:ring-brand sm:size-11",
    active && "text-brand",
  );

/* ------------------------------------------------------------------ */
/* Account (profile) dropdown — shadcn DropdownMenu                    */
/* ------------------------------------------------------------------ */

type AccountMenuItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const ACCOUNT_MENU_ITEMS: AccountMenuItem[] = [
  { label: "Log in", href: ROUTES.login, icon: LogIn },
  { label: "Create account", href: ROUTES.register, icon: UserPlus },
  { label: "My profile", href: ROUTES.profile, icon: UserRound },
  { label: "My bookings", href: ROUTES.dashboard, icon: CalendarCheck },
  { label: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboard },
];

function AccountMenu({
  active,
  onSelect,
}: {
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            aria-label="Account menu"
            aria-current={active ? "page" : undefined}
            onClick={onSelect}
            className={headerIconButtonClass(active)}
          />
        }
      >
        <UserRound className="size-5" strokeWidth={1.8} aria-hidden />
        <ActiveUnderline active={active} />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          {ACCOUNT_MENU_ITEMS.map(({ label, href, icon: Icon }) => (
            <DropdownMenuItem
              key={label}
              render={<Link href={href} />}
              className="cursor-pointer px-2.5 py-2"
            >
              <Icon aria-hidden />
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ------------------------------------------------------------------ */
/* Header (navy top bar) — built on shadcn Button + DropdownMenu       */
/*                                                                     */
/* Active icon rule: exactly one underline at a time.                  */
/* - On profile routes (/login, /account, ...) the profile icon wins.  */
/* - Clicking WhatsApp marks it active until the next navigation,      */
/*   after which the active state is derived from the route again.     */
/*   (Selection is stored with the pathname it was made on — no        */
/*   effect needed to reset it.)                                       */
/* ------------------------------------------------------------------ */

type HeaderIconId = "whatsapp" | "profile";

export default function Header() {
  const pathname = usePathname();
  const [selection, setSelection] = useState<{
    icon: HeaderIconId;
    pathname: string | null;
  } | null>(null);

  const profileRouteActive = isRouteActive(pathname, PROFILE_ROUTES);

  const activeIcon: HeaderIconId | null =
    selection?.pathname === pathname
      ? selection.icon
      : profileRouteActive
        ? "profile"
        : null;

  const selectIcon = (icon: HeaderIconId) =>
    setSelection({ icon, pathname });

  const whatsappActive = activeIcon === "whatsapp";
  const profileActive = activeIcon === "profile";

  return (
    <div className="bg-navy text-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        <Logo />

        <div className="flex items-center gap-1 min-[430px]:gap-2 sm:gap-5">
          <a
            href={PHONE_NUMBER_HREF}
            className="rounded-md px-1 text-[13px] font-semibold whitespace-nowrap transition-colors hover:text-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none sm:text-[15px]"
          >
            <span className="hidden min-[430px]:inline">Call us now: </span>
            {PHONE_NUMBER_DISPLAY}
          </a>

          {/* WhatsApp — shadcn Button rendered as a real link */}
          <Button
            variant="ghost"
            size="icon"
            nativeButton={false}
            render={
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                aria-current={whatsappActive ? "true" : undefined}
                onClick={() => selectIcon("whatsapp")}
              />
            }
            className={headerIconButtonClass(whatsappActive)}
          >
            <MessageCircle className="size-5" strokeWidth={1.8} aria-hidden />
            <ActiveUnderline active={whatsappActive} />
          </Button>

          {/* Profile — shadcn DropdownMenu */}
          <AccountMenu
            active={profileActive}
            onSelect={() => selectIcon("profile")}
          />
        </div>
      </div>
    </div>
  );
}
