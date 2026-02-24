"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export interface MobileNavItem {
  /** Display label */
  label: string;
  /** Route path */
  href: string;
  /** Optional lucide-react icon component */
  icon?: LucideIcon;
}

export interface MobileNavProps {
  /** Navigation items to render */
  items: MobileNavItem[];
  /** Currently active route — matched against item href */
  activeHref?: string;
  /** Additional class names for the trigger button */
  triggerClassName?: string;
}

/**
 * Slide-out mobile navigation panel.
 * Full-height noir background with gold accent on active item.
 * Uses Radix Dialog for accessibility (focus trap, escape to close).
 */
export function MobileNav({ items, activeHref, triggerClassName }: MobileNavProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {/* Hamburger trigger */}
      <Dialog.Trigger asChild>
        <button
          className={cn(
            "inline-flex items-center justify-center p-2",
            "rounded-[var(--radius-md)] text-charcoal-700",
            "hover:bg-pearl transition-colors duration-200",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
            triggerClassName,
          )}
          aria-label="Open navigation menu"
        >
          <Menu size={24} aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        {/* Backdrop */}
        <Dialog.Overlay
          className={cn(
            "fixed inset-0 z-40 bg-noir/60 backdrop-blur-sm",
            "data-[state=open]:animate-fade-in",
          )}
        />

        {/* Slide-out panel */}
        <Dialog.Content
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-[300px] max-w-[85vw]",
            "bg-noir text-ivory shadow-modal",
            "flex flex-col",
            "data-[state=open]:animate-slide-in",
            "focus:outline-none",
          )}
          aria-label="Navigation menu"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-charcoal-800">
            <Dialog.Title className="font-heading text-lg tracking-wide text-gold-500">
              Cinq Royal
            </Dialog.Title>

            <Dialog.Close asChild>
              <button
                className={cn(
                  "inline-flex items-center justify-center p-1.5",
                  "rounded-[var(--radius-sm)] text-charcoal-400",
                  "hover:text-ivory hover:bg-charcoal-800 transition-colors duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                )}
                aria-label="Close navigation menu"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </Dialog.Close>
          </div>

          {/* Nav items */}
          <nav className="flex-1 overflow-y-auto py-4" aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1 px-3" role="list">
              {items.map((item) => {
                const isActive = activeHref === item.href;
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 text-sm font-body font-medium tracking-wide",
                        "rounded-[var(--radius-md)] transition-colors duration-200",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
                        isActive
                          ? "bg-charcoal-900 text-gold-500"
                          : "text-charcoal-300 hover:bg-charcoal-900 hover:text-ivory",
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {Icon && (
                        <Icon
                          size={18}
                          className={cn(
                            "shrink-0",
                            isActive ? "text-gold-500" : "text-charcoal-500",
                          )}
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>

                      {/* Gold left-edge indicator for active item */}
                      {isActive && (
                        <span
                          className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 bg-gold-500 rounded-full"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-charcoal-800">
            <p className="text-xs text-charcoal-500 tracking-wider uppercase">
              Cinq Royal Portal
            </p>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
