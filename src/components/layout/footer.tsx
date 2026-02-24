import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

export interface FooterProps extends HTMLAttributes<HTMLElement> {
  /** Optional additional footer content (e.g., links, columns) */
  children?: React.ReactNode;
  /** Copyright text override */
  copyright?: string;
}

const Footer = forwardRef<HTMLElement, FooterProps>(
  ({ className, children, copyright, ...props }, ref) => {
    const year = new Date().getFullYear();

    return (
      <footer
        ref={ref}
        className={cn("bg-noir text-charcoal-400", className)}
        {...props}
      >
        {children && (
          <div className="mx-auto max-w-7xl border-b border-charcoal-800 px-4 py-12 sm:px-6 lg:px-8">
            {children}
          </div>
        )}
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="mb-3 font-heading text-lg tracking-[0.2em] text-gold-500">
              Cinq Royal
            </p>
            <div className="separator-gold mx-auto mb-4 max-w-[120px]" />
            <p className="text-xs text-charcoal-500">
              {copyright ?? `\u00A9 ${year} Cinq Royal. All rights reserved.`}
            </p>
          </div>
        </div>
      </footer>
    );
  }
);

Footer.displayName = "Footer";

export { Footer };
