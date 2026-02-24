"use client";

import { useState, useMemo } from "react";
import {
  Home,
  Building2,
  Calendar,
  Compass,
  KeyRound,
  Users,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { usePathname, Link } from "@/i18n/routing";
import { cn } from "@/lib/cn";

interface NavItem {
  key: string;
  href: string;
  icon: LucideIcon;
  label: string;
}

const baseNavItems: NavItem[] = [
  { key: "dashboard", href: "/portal/dashboard", icon: Home, label: "Dashboard" },
  { key: "residences", href: "/portal/residences", icon: Building2, label: "The Collection" },
  { key: "events", href: "/portal/events", icon: Calendar, label: "Events" },
  { key: "concierge", href: "/portal/concierge", icon: Compass, label: "Concierge" },
  { key: "passport", href: "/portal/my-passport", icon: KeyRound, label: "My Passport" },
];

const referralsItem: NavItem = { key: "referrals", href: "/portal/referrals", icon: Users, label: "Referrals" };
const settingsItem: NavItem = { key: "settings", href: "/portal/settings", icon: Settings, label: "Settings" };

export function FloatingNav() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const { data: session } = useSession();
  const role = (session?.user as { role?: string } | undefined)?.role;

  const navItems = useMemo(() => {
    const items = [...baseNavItems];
    if (role === "AGENT") items.push(referralsItem);
    items.push(settingsItem);
    return items;
  }, [role]);

  return (
    <nav
      className={cn(
        "fixed left-4 top-1/2 z-50 -translate-y-1/2",
        "hidden lg:flex flex-col items-start",
        "rounded-sm border border-charcoal-800",
        "bg-noir/90 backdrop-blur-md",
        "shadow-modal",
        "transition-[width] duration-300 ease-[var(--ease-cinq,cubic-bezier(0.16,1,0.3,1))]",
        "overflow-hidden",
        expanded ? "w-[200px]" : "w-[48px]"
      )}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      aria-label="Portal navigation"
    >
      {/* Logo */}
      <div className={cn(
        "flex items-center h-12 px-3 border-b border-charcoal-800 w-full",
        "overflow-hidden whitespace-nowrap"
      )}>
        <span className={cn(
          "font-heading text-xs tracking-[0.15em] text-gold-500 transition-opacity duration-300",
          expanded ? "opacity-100" : "opacity-0"
        )}>
          CINQ ROYAL
        </span>
      </div>

      {/* Nav items */}
      <div className="flex flex-col gap-1 py-2 w-full">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "relative flex items-center gap-3 h-10 px-3",
                "transition-colors duration-200",
                "overflow-hidden whitespace-nowrap",
                isActive
                  ? "text-gold-500"
                  : "text-charcoal-400 hover:text-ivory"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              <item.icon className="size-5 shrink-0" aria-hidden="true" />
              <span className={cn(
                "font-body text-sm transition-opacity duration-300",
                expanded ? "opacity-100" : "opacity-0"
              )}>
                {item.label}
              </span>
              {isActive && (
                <span
                  className="absolute left-1.5 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-gold-500"
                  aria-hidden="true"
                />
              )}
            </Link>
          );
        })}
      </div>

    </nav>
  );
}
