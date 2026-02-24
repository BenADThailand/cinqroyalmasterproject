"use client";

import { useMemo } from "react";
import {
  Home,
  Building2,
  Calendar,
  KeyRound,
  Users,
  Settings,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { usePathname, Link } from "@/i18n/routing";
import { cn } from "@/lib/cn";

const buyerNavItems = [
  { key: "dashboard", href: "/portal/dashboard", icon: Home, label: "Home" },
  { key: "residences", href: "/portal/residences", icon: Building2, label: "Residences" },
  { key: "events", href: "/portal/events", icon: Calendar, label: "Events" },
  { key: "passport", href: "/portal/my-passport", icon: KeyRound, label: "Passport" },
  { key: "settings", href: "/portal/settings", icon: Settings, label: "Settings" },
] as const;

const agentNavItems = [
  { key: "dashboard", href: "/portal/dashboard", icon: Home, label: "Home" },
  { key: "residences", href: "/portal/residences", icon: Building2, label: "Residences" },
  { key: "events", href: "/portal/events", icon: Calendar, label: "Events" },
  { key: "passport", href: "/portal/my-passport", icon: KeyRound, label: "Passport" },
  { key: "referrals", href: "/portal/referrals", icon: Users, label: "Referrals" },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const role = (session?.user as { role?: string } | undefined)?.role;

  const navItems = useMemo(
    () => (role === "AGENT" ? agentNavItems : buyerNavItems),
    [role]
  );

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 lg:hidden h-16 bg-noir/95 backdrop-blur-md border-t border-charcoal-800"
      aria-label="Mobile navigation"
    >
      <div className="flex items-center justify-around h-full px-2">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 flex-1 h-full",
                "transition-colors duration-200",
                isActive ? "text-gold-500" : "text-charcoal-500"
              )}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <span
                  className="absolute top-1 h-0.5 w-4 rounded-full bg-gold-500"
                  aria-hidden="true"
                />
              )}
              <item.icon className="size-5" aria-hidden="true" />
              <span className="font-body text-[10px] tracking-wide">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
