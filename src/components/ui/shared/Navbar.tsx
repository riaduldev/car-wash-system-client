"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  NAV_ITEMS,
  PHONE_NUMBER_DISPLAY,
  PHONE_NUMBER_HREF,
  ROUTES,
  isRouteActive,
  type NavItem,
} from "./site-navigation";

/* ------------------------------------------------------------------ */
/* Book Now — shadcn Button rendered as a Link                         */
/* Mobile: sits on the LEFT. Desktop: sits on the RIGHT.               */
/* (One element — the flex row in Navbar does the positioning.)        */
/* ------------------------------------------------------------------ */

function BookNowButton({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Button
      nativeButton={false}
      render={<Link href={ROUTES.services} onClick={onClick} />}
      className={cn(
        "h-10 rounded-lg bg-brand px-5 text-sm font-semibold text-zinc-900 shadow-sm transition-all",
        "hover:bg-brand-dark hover:shadow active:scale-[0.98]",
        "focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:ring-offset-2",
        "sm:h-11 sm:px-8 sm:text-[15px] lg:h-12 lg:px-10",
        className,
      )}
    >
      Book Now
    </Button>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop link — shadcn NavigationMenuLink + animated underline       */
/* (`active` is built into NavigationMenuLink and sets data-active)    */
/*                                                                     */
/* NOTE: uses the NAMED group `group/nav`, not a plain `group`.        */
/* shadcn's NavigationMenuList renders its <ul> with class `group`,    */
/* so a plain `group-hover:` here would fire when ANY link is          */
/* hovered (all three underlines would show at once).                  */
/* ------------------------------------------------------------------ */

function DesktopNavLink({ item, active }: { item: NavItem; active: boolean }) {
  const { label, href, icon: Icon } = item;

  return (
    <NavigationMenuItem className="h-full">
      <NavigationMenuLink
        href={href}
        active={active}
        aria-current={active ? "page" : undefined}
        className={cn(
          "group/nav relative h-full rounded-none bg-transparent p-0 text-[15px] font-medium whitespace-nowrap",
          "hover:bg-transparent focus:bg-transparent data-active:bg-transparent data-active:hover:bg-transparent",
          "focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:outline-none",
          active ? "text-brand-dark" : "text-zinc-800 hover:text-brand-dark",
        )}
      >
        <Icon
          className={cn(
            "size-[18px] transition-colors",
            active
              ? "text-brand-dark"
              : "text-zinc-500 group-hover/nav:text-brand-dark",
          )}
          strokeWidth={1.9}
          aria-hidden
        />
        {label}
        <span
          aria-hidden
          className={cn(
            "absolute bottom-0 left-0 h-[3px] w-full origin-left rounded-full bg-brand-dark transition-all duration-300",
            active
              ? "scale-x-100 opacity-100"
              : "scale-x-0 opacity-0 group-hover/nav:scale-x-100 group-hover/nav:opacity-100",
          )}
        />
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile link (inside the shadcn Sheet drawer)                        */
/* ------------------------------------------------------------------ */

function MobileNavLink({
  item,
  active,
  onSelect,
}: {
  item: NavItem;
  active: boolean;
  onSelect: () => void;
}) {
  const { label, href, icon: Icon } = item;

  return (
    <li>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        onClick={onSelect}
        className={cn(
          "flex items-center gap-2.5 rounded-lg px-3 py-3 text-[15px] font-medium transition-colors",
          "focus-visible:ring-2 focus-visible:ring-brand-dark focus-visible:outline-none",
          active
            ? "bg-brand/15 text-brand-dark"
            : "text-zinc-800 hover:bg-zinc-100",
        )}
      >
        <Icon className="size-[18px]" strokeWidth={1.9} aria-hidden />
        {label}
        <ChevronRight
          className={cn(
            "ml-auto size-4",
            active ? "text-brand-dark" : "text-zinc-400",
          )}
          aria-hidden
        />
      </Link>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar (white row under the navy header)                            */
/* — shadcn NavigationMenu (desktop) + Sheet drawer (mobile)           */
/*                                                                     */
/* Layout: single flex row with justify-between.                       */
/* - Mobile  (< lg): nav hidden → Book Now (left) + hamburger (right)  */
/* - Desktop (>= lg): nav (left) → Book Now (right), hamburger hidden  */
/*                                                                     */
/* The Sheet component handles Escape-to-close, overlay click, and     */
/* focus trapping — no custom effect/keyboard code needed here.        */
/* ------------------------------------------------------------------ */

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <div className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
        {/* Desktop links — shadcn NavigationMenu (hidden on mobile) */}
        <nav aria-label="Primary" className="hidden h-full lg:block">
          <NavigationMenu className="h-full max-w-none flex-none justify-start">
            <NavigationMenuList className="h-full items-stretch gap-9 xl:gap-10">
              {NAV_ITEMS.map((item) => (
                <DesktopNavLink
                  key={item.href}
                  item={item}
                  active={isRouteActive(pathname, item.href)}
                />
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Book Now — left on mobile, right on desktop (see note above) */}
        <BookNowButton />

        {/* Hamburger — right side on mobile/tablet, opens the Sheet */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Open menu"
                className={cn(
                  "size-11 rounded-xl text-zinc-800 hover:bg-zinc-50 active:bg-zinc-100",
                  "focus-visible:ring-2 focus-visible:ring-brand-dark lg:hidden",
                )}
              />
            }
          >
            <Menu className="size-6" aria-hidden />
          </SheetTrigger>

          <SheetContent side="right" className="w-[85vw] max-w-xs gap-0 p-0">
            <SheetHeader className="border-b px-5 py-4 text-left">
              <SheetTitle>Menu</SheetTitle>
              <SheetDescription className="sr-only">
                Primary navigation
              </SheetDescription>
            </SheetHeader>

            <nav aria-label="Mobile" className="px-3 py-3">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <MobileNavLink
                    key={item.href}
                    item={item}
                    active={isRouteActive(pathname, item.href)}
                    onSelect={closeMobileMenu}
                  />
                ))}
              </ul>
            </nav>

            <SheetFooter className="mt-auto border-t px-5 py-4">
              <BookNowButton className="w-full" onClick={closeMobileMenu} />
              <a
                href={PHONE_NUMBER_HREF}
                className="pt-1 text-center text-sm font-medium text-zinc-600 transition-colors hover:text-brand-dark"
              >
                Call us now: {PHONE_NUMBER_DISPLAY}
              </a>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
