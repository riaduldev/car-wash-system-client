"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  CalendarCheck,
  CarFront,
  LayoutDashboard,
  LoaderCircle,
  LogIn,
  LogOut,
  MessageCircle,
  Sparkles,
  UserPlus,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/initials";
import { authClient } from "@/lib/auth-client";
import { handleAuthSuccess } from "@/components/auth/auth-success";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/components/ui/toast";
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
/*                                                                     */
/* Session-aware:                                                      */
/* - No session  -> Log in / Create account                            */
/* - Has session -> avatar+name trigger; menu shows the user, links    */
/*   to profile/bookings/dashboard, and a working Sign out action.     */
/* - Session loading -> disabled spinner (no wrong-menu flash).        */
/* ------------------------------------------------------------------ */

type SessionUser = {
  name: string;
  email: string;
  image: string | null;
};

type AccountMenuItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const LOGGED_OUT_ITEMS: AccountMenuItem[] = [
  { label: "Log in", href: ROUTES.login, icon: LogIn },
  { label: "Create account", href: ROUTES.register, icon: UserPlus },
];

const LOGGED_IN_ITEMS: AccountMenuItem[] = [
  { label: "My profile", href: ROUTES.profile, icon: UserRound },
  { label: "My bookings", href: ROUTES.bookings, icon: CalendarCheck },
  { label: "Dashboard", href: ROUTES.dashboard, icon: LayoutDashboard },
];

/** User avatar: photo when present, initials fallback otherwise. */
function UserAvatar({
  user,
  dark = false,
}: {
  user: SessionUser;
  /** `dark` = rendered on the navy header (light fallback styling). */
  dark?: boolean;
}) {
  return (
    <Avatar className="size-8 shrink-0 ring-1 ring-white/25">
      {user.image && <AvatarImage src={user.image} alt="" />}
      <AvatarFallback
        className={cn(
          "text-xs font-semibold",
          dark ? "bg-white/15 text-white" : undefined,
        )}
      >
        {getInitials(user.name) ?? (
          <UserRound className="size-4" aria-hidden />
        )}
      </AvatarFallback>
    </Avatar>
  );
}

function AccountMenu({
  user,
  isPending,
  active,
  onSelect,
}: {
  user: SessionUser | null;
  isPending: boolean;
  active: boolean;
  onSelect: () => void;
}) {
  const router = useRouter();
  const [isSigningOut, setIsSigningOut] = useState(false);

  async function handleSignOut() {
    setIsSigningOut(true);
    try {
      const { error } = await authClient.signOut();
      if (error) throw error;
      // Lands on "/" (queues the toast first — see auth-success.ts).
      handleAuthSuccess(router, {
        title: "Signed out",
        description: "See you soon!",
      });
    } catch {
      toast.add({
        type: "error",
        title: "Couldn't sign out",
        description: "Please try again.",
      });
    } finally {
      setIsSigningOut(false);
    }
  }

  // Session still loading: show a neutral spinner, not a guessed menu.
  if (isPending) {
    return (
      <Button
        variant="ghost"
        size="icon"
        disabled
        aria-label="Loading account"
        className={headerIconButtonClass(active)}
      >
        <LoaderCircle className="size-4.5 animate-spin" aria-hidden />
      </Button>
    );
  }

  const displayName =
    user?.name.trim() || user?.email.split("@")[0] || "Account";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size={user ? "default" : "icon"}
            aria-label={
              user ? `Account menu for ${displayName}` : "Account menu"
            }
            aria-current={active ? "page" : undefined}
            onClick={onSelect}
            className={
              user
                ? cn(
                    headerIconButtonClass(active),
                    "size-auto gap-2 px-1.5 sm:px-2.5",
                  )
                : headerIconButtonClass(active)
            }
          />
        }
      >
        {user ? (
          <>
            <UserAvatar user={user} dark />
            <span className="hidden max-w-28 truncate text-sm font-medium min-[480px]:block">
              {displayName}
            </span>
          </>
        ) : (
          <UserRound className="size-5" strokeWidth={1.8} aria-hidden />
        )}
        <ActiveUnderline active={active} />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className={user ? "w-64" : "w-52"}>
        {user ? (
          <>
            {/* Base UI requires GroupLabel inside a Menu.Group */}
            <DropdownMenuGroup>
              <DropdownMenuLabel className="px-2 py-1.5">
                <span className="flex items-center gap-3">
                  <UserAvatar user={user} />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {displayName}
                    </span>
                    <span className="block truncate text-xs font-normal text-muted-foreground">
                      {user.email}
                    </span>
                  </span>
                </span>
              </DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {LOGGED_IN_ITEMS.map(({ label, href, icon: Icon }) => (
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
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => void handleSignOut()}
              disabled={isSigningOut}
              className="cursor-pointer px-2.5 py-2 text-destructive focus:bg-destructive/10 focus:text-destructive"
            >
              {isSigningOut ? (
                <LoaderCircle className="animate-spin" aria-hidden />
              ) : (
                <LogOut aria-hidden />
              )}
              {isSigningOut ? "Signing out…" : "Sign out"}
            </DropdownMenuItem>
        </>
        ) : (
          <DropdownMenuGroup>
            <DropdownMenuLabel>Account</DropdownMenuLabel>
            {LOGGED_OUT_ITEMS.map(({ label, href, icon: Icon }) => (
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
        )}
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
  const { data: session, isPending } = authClient.useSession();
  const sessionUser: SessionUser | null = session?.user
    ? {
        name: session.user.name,
        email: session.user.email,
        image: session.user.image ?? null,
      }
    : null;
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

          {/* Profile — session-aware shadcn DropdownMenu */}
          <AccountMenu
            user={sessionUser}
            isPending={isPending}
            active={profileActive}
            onSelect={() => selectIcon("profile")}
          />
        </div>
      </div>
    </div>
  );
}
