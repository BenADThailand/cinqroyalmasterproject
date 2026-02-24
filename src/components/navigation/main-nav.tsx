"use client";

import * as React from "react";
import { type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export interface NavItem {
  /** Display label */
  label: string;
  /** Route path */
  href: string;
  /** Optional lucide-react icon component */
  icon?: LucideIcon;
}

export interface MainNavProps {
  /** Navigation items to render */
  items: NavItem[];
  /** Currently active route — matched against item href */
  activeHref?: string;
  /** Additional class names for the outer <nav> */
  className?: string;
}

/**
 * Horizontal navigation bar used across portal and introducer layouts.
 * Active item receives a gold underline accent.
 */
export function MainNav({ items, activeHref, className }: MainNavProps) {
  return (
    <nav
      className={cn(
        "flex items-center gap-1 border-b border-charcoal-200 bg-ivory px-6",
        className,
      )}
      aria-label="Main navigation"
    >
      {items.map((item) => {
        const isActive = activeHref === item.href;
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative flex items-center gap-2 px-4 py-3 text-sm font-body font-medium tracking-wide",
              "transition-colors duration-200",
              "hover:text-noir",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
              isActive
                ? "text-noir"
                : "text-charcoal-500",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            {Icon && (
              <Icon
                size={16}
                className={cn(
                  "shrink-0",
                  isActive ? "text-gold-500" : "text-charcoal-400",
                )}
                aria-hidden="true"
              />
            )}
            <span>{item.label}</span>

            {/* Gold underline indicator */}
            {isActive && (
              <span
                className="absolute inset-x-0 -bottom-px h-0.5 bg-gold-500"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
