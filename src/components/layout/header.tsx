"use client";

import { type HTMLAttributes, forwardRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface HeaderProps extends HTMLAttributes<HTMLElement> {
  /** Navigation slot (e.g., nav links) */
  navigation?: React.ReactNode;
  /** Language toggle slot */
  languageToggle?: React.ReactNode;
  /** Actions slot (e.g., user menu, CTA) */
  actions?: React.ReactNode;
  /** Logo click handler or href */
  onLogoClick?: () => void;
  /** Custom logo content (defaults to "Cinq Royal" text) */
  logo?: React.ReactNode;
  /** Whether header has a transparent initial state (e.g., over hero) */
  transparent?: boolean;
}

const Header = forwardRef<HTMLElement, HeaderProps>(
  (
    {
      className,
      navigation,
      languageToggle,
      actions,
      onLogoClick,
      logo,
      transparent = false,
      ...props
    },
    ref
  ) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
      <header
        ref={ref}
        className={cn(
          "sticky top-0 z-50 w-full",
          transparent ? "bg-noir/90 backdrop-blur-sm" : "bg-noir",
          "border-b border-charcoal-800",
          className
        )}
        {...props}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex-shrink-0">
              {logo ?? (
                <button
                  onClick={onLogoClick}
                  className="font-heading text-xl tracking-[0.15em] text-gold-500 transition-colors hover:text-gold-400"
                  type="button"
                >
                  Cinq Royal
                </button>
              )}
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
              {navigation}
            </nav>

            {/* Desktop Right Section */}
            <div className="hidden items-center gap-4 md:flex">
              {languageToggle}
              {actions}
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-sm p-2 text-charcoal-300 transition-colors hover:text-ivory md:hidden"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-charcoal-800 bg-noir md:hidden">
            <div className="space-y-1 px-4 pb-4 pt-3">
              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {navigation}
              </nav>
              <div className="mt-4 flex items-center gap-4 border-t border-charcoal-800 pt-4">
                {languageToggle}
                {actions}
              </div>
            </div>
          </div>
        )}
      </header>
    );
  }
);

Header.displayName = "Header";

export { Header };
